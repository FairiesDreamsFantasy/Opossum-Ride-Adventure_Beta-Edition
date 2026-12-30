import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_MODEL = "gemini-4-hydrogen";
const ALLOWED_API_VERSIONS = new Set(["v1", "v1beta"]);
const MODEL_NAME_PATTERN = /^[a-zA-Z0-9._-]+$/;
const TRANSIENT_STATUS_CODES = new Set([429, 502, 503, 504]);

function normalizeContents(rawContents: unknown): any[] {
  if (typeof rawContents === "string") {
    return [{ role: "user", parts: [{ text: rawContents }] }];
  }
  if (Array.isArray(rawContents)) {
    return rawContents.map((item) => {
      if (typeof item === "string") {
        return { role: "user", parts: [{ text: item }] };
      }
      return item;
    });
  }
  if (rawContents && typeof rawContents === "object") {
    return [rawContents];
  }
  return [];
}

function buildGeminiRestPayload(params: {
  contents: unknown;
  systemInstruction?: unknown;
  config?: Record<string, any>;
}): Record<string, any> {
  const payload: Record<string, any> = {
    contents: normalizeContents(params.contents)
  };

  const rawConfig =
    params.config && typeof params.config === "object" ? { ...params.config } : {};

  const sysInstruction = rawConfig.systemInstruction ?? params.systemInstruction;
  delete rawConfig.systemInstruction;

  if (sysInstruction) {
    payload.systemInstruction =
      typeof sysInstruction === "string"
        ? { parts: [{ text: sysInstruction }] }
        : sysInstruction;
  }

  if (Object.keys(rawConfig).length > 0) {
    payload.generationConfig = rawConfig;
  }

  return payload;
}

function parseUpstreamError(errText: string, statusCode: number): {
  error: string;
  reason?: string;
} {
  try {
    const parsed = JSON.parse(errText);
    const message = parsed?.error?.message || parsed?.message || errText;
    const details = Array.isArray(parsed?.error?.details) ? parsed.error.details : [];
    const reasonDetail = details.find((d: any) => typeof d?.reason === "string");
    return {
      error: message || `Gemini API Error (HTTP ${statusCode})`,
      reason: reasonDetail?.reason
    };
  } catch {
    return {
      error: errText || `Gemini API Error (HTTP ${statusCode})`
    };
  }
}

function extractCandidateText(data: any): string {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts
    .filter((p: any) => typeof p?.text === "string" && !p?.thought)
    .map((p: any) => p.text)
    .join("");
}

function writeNdjsonEvent(res: express.Response, event: Record<string, unknown>): void {
  if (!res.writableEnded && !res.destroyed) {
    res.write(`${JSON.stringify(event)}\n`);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Fullstack Gemini Proxy Endpoint aligned with ProxyClient.ts (player-provided or server-injected API keys)
  app.post("/api/gemini/generate", async (req, res) => {
    const startedAt = Date.now();
    try {
      const headerKeyRaw = req.headers["x-gemini-api-key"];
      const headerKey =
        typeof headerKeyRaw === "string"
          ? headerKeyRaw.trim()
          : Array.isArray(headerKeyRaw)
          ? String(headerKeyRaw[0] || "").trim()
          : "";

      const bodyKey = typeof req.body?.apiKey === "string" ? req.body.apiKey.trim() : "";
      const keyToUse = headerKey || bodyKey || (process.env.GEMINI_API_KEY || "").trim();

      if (!keyToUse) {
        return res.status(400).json({
          error: "Missing API Key (provide x-gemini-api-key header, request body apiKey, or GEMINI_API_KEY environment variable)."
        });
      }

      const rawModel = typeof req.body?.model === "string" ? req.body.model.trim() : "";
      const targetModel = rawModel || DEFAULT_MODEL;
      if (!MODEL_NAME_PATTERN.test(targetModel)) {
        return res.status(400).json({
          error: "Invalid Gemini model identifier."
        });
      }

      const rawVersion = typeof req.body?.apiVersion === "string" ? req.body.apiVersion.trim() : "";
      const hasAudioOrTts =
        targetModel.includes("-tts") ||
        Boolean(req.body?.config?.speechConfig) ||
        (Array.isArray(req.body?.config?.responseModalities) &&
          req.body.config.responseModalities.includes("AUDIO"));
      const apiVersion = ALLOWED_API_VERSIONS.has(rawVersion)
        ? rawVersion
        : hasAudioOrTts
        ? "v1beta"
        : "v1";

      const useStream = Boolean(req.body?.stream);
      const payload = buildGeminiRestPayload({
        contents: req.body?.contents,
        systemInstruction: req.body?.systemInstruction,
        config: req.body?.config
      });

      if (payload.contents.length === 0) {
        return res.status(400).json({
          error: "Missing contents payload for Gemini request."
        });
      }

      if (useStream) {
        res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache, no-transform");
        res.setHeader("Connection", "keep-alive");
        if (typeof (res as any).flushHeaders === "function") {
          (res as any).flushHeaders();
        }

        const abortController = new AbortController();
        res.on("close", () => {
          if (!res.writableEnded) {
            abortController.abort();
          }
        });

        const heartbeat = setInterval(() => {
          writeNdjsonEvent(res, {
            type: "heartbeat",
            phase: "waiting",
            model: targetModel,
            elapsedMs: Date.now() - startedAt
          });
        }, 10000);

        try {
          writeNdjsonEvent(res, {
            type: "progress",
            phase: "connecting",
            model: targetModel,
            elapsedMs: Date.now() - startedAt
          });

          const maxAttempts = 2;
          let streamSucceeded = false;

          for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
            const upstreamUrl = `https://generativelanguage.googleapis.com/${apiVersion}/models/${encodeURIComponent(targetModel)}:streamGenerateContent?alt=sse`;
            const upstreamRes = await fetch(upstreamUrl, {
              method: "POST",
              signal: abortController.signal,
              headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": keyToUse,
                "User-Agent": "aistudio-build"
              },
              body: JSON.stringify(payload)
            });

            if (!upstreamRes.ok) {
              const errText = await upstreamRes.text();
              const parsedErr = parseUpstreamError(errText, upstreamRes.status);
              if (TRANSIENT_STATUS_CODES.has(upstreamRes.status) && attempt < maxAttempts) {
                const delayMs = 1500;
                writeNdjsonEvent(res, {
                  type: "retry",
                  model: targetModel,
                  nextModel: targetModel,
                  attempt,
                  maxAttempts,
                  delayMs,
                  statusCode: upstreamRes.status,
                  message: parsedErr.error
                });
                await new Promise((r) => setTimeout(r, delayMs));
                continue;
              }
              writeNdjsonEvent(res, {
                type: "error",
                statusCode: upstreamRes.status,
                reason: parsedErr.reason,
                error: parsedErr.error,
                modelUsed: targetModel
              });
              streamSucceeded = true;
              break;
            }

            if (!upstreamRes.body) {
              writeNdjsonEvent(res, {
                type: "error",
                statusCode: 502,
                error: "Upstream Gemini stream body was empty.",
                modelUsed: targetModel
              });
              streamSucceeded = true;
              break;
            }

            const reader = upstreamRes.body.getReader();
            const decoder = new TextDecoder();
            let sseBuffer = "";
            let aggregatedText = "";
            let lastUsage: any = null;
            let lastFinishReason: string | null = null;
            let lastCandidate: any = null;

            const processSseLine = (line: string) => {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) return;
              const jsonStr = trimmed.slice(5).trim();
              if (!jsonStr || jsonStr === "[DONE]") return;
              let chunk: any;
              try {
                chunk = JSON.parse(jsonStr);
              } catch {
                return;
              }
              const deltaText = extractCandidateText(chunk);
              if (deltaText) {
                aggregatedText += deltaText;
                writeNdjsonEvent(res, {
                  type: "chunk",
                  phase: "streaming",
                  model: targetModel,
                  chars: aggregatedText.length,
                  elapsedMs: Date.now() - startedAt
                });
              }
              if (chunk?.usageMetadata) {
                lastUsage = chunk.usageMetadata;
              }
              const cand = chunk?.candidates?.[0];
              if (cand) {
                lastCandidate = cand;
                if (typeof cand.finishReason === "string") {
                  lastFinishReason = cand.finishReason;
                }
              }
            };

            while (true) {
              const { done, value } = await reader.read();
              if (value) {
                sseBuffer += decoder.decode(value, { stream: true });
                let newlineIdx = sseBuffer.indexOf("\n");
                while (newlineIdx !== -1) {
                  const line = sseBuffer.slice(0, newlineIdx);
                  sseBuffer = sseBuffer.slice(newlineIdx + 1);
                  processSseLine(line);
                  newlineIdx = sseBuffer.indexOf("\n");
                }
              }
              if (done) {
                sseBuffer += decoder.decode();
                if (sseBuffer.trim()) {
                  processSseLine(sseBuffer);
                }
                break;
              }
            }

            writeNdjsonEvent(res, {
              type: "done",
              text: aggregatedText,
              candidates: lastCandidate
                ? [
                    {
                      ...lastCandidate,
                      content: {
                        role: "model",
                        parts: [{ text: aggregatedText }]
                      }
                    }
                  ]
                : [],
              finishReason: lastFinishReason,
              usageMetadata: lastUsage,
              modelUsed: targetModel
            });
            streamSucceeded = true;
            break;
          }

          if (!streamSucceeded) {
            writeNdjsonEvent(res, {
              type: "error",
              statusCode: 503,
              error: "Gemini stream failed after retry attempts.",
              modelUsed: targetModel
            });
          }
        } catch (streamErr: any) {
          if (streamErr?.name !== "AbortError") {
            console.error("[Fullstack Gemini Stream Error]:", streamErr?.message || streamErr);
            writeNdjsonEvent(res, {
              type: "error",
              statusCode: 502,
              error: streamErr?.message || "Fullstack Gemini streaming proxy error.",
              modelUsed: targetModel
            });
          }
        } finally {
          clearInterval(heartbeat);
          if (!res.writableEnded) {
            res.end();
          }
        }
        return;
      }

      // Standard non-streaming request
      const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${encodeURIComponent(targetModel)}:generateContent`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": keyToUse,
          "User-Agent": "aistudio-build"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errText = await response.text();
        const parsedErr = parseUpstreamError(errText, response.status);
        return res.status(response.status).json({
          error: parsedErr.error,
          reason: parsedErr.reason,
          statusCode: response.status
        });
      }

      const data = await response.json();
      return res.json({
        ...data,
        modelUsed: targetModel
      });
    } catch (error: any) {
      console.error("[Fullstack Gemini Proxy Error]:", error?.message || error);
      return res.status(500).json({ error: error?.message || "Fullstack Gemini Proxy internal error." });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Serve verified, fresh Beta Edition downloadable ZIP bundles in both dev and production modes.
  // Never call next() on these routes, otherwise Vite/SPA fallback returns index.html as a corrupted .zip file.
  const betaArchiveSpecs = [
    {
      fileName: "Beta_Edition_Of_Opossum_Ride_Adventure.zip",
      manifestKey: "readyToPlay" as const,
      buildFlag: "--ready-only"
    },
    {
      fileName: "Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip",
      manifestKey: "adFreeSource" as const,
      buildFlag: "--source-only"
    }
  ];
  const distDir = path.join(__dirname, "dist");
  const bundleManifestPath = path.join(distDir, ".beta-bundles-manifest.json");
  const packagerScriptPath = path.join(__dirname, "scripts", "build-beta-bundles.mjs");
  const inFlightArchiveBuilds = new Map<string, Promise<void>>();

  const hasValidZipMagic = (filePath: string): boolean => {
    let fd: number | null = null;
    try {
      const stat = fs.statSync(filePath);
      if (stat.size < 22) return false;
      fd = fs.openSync(filePath, "r");
      const header = Buffer.alloc(4);
      const bytesRead = fs.readSync(fd, header, 0, 4, 0);
      if (bytesRead < 4) return false;
      const sig = header.readUInt32LE(0);
      return sig === 0x04034b50 || sig === 0x06054b50;
    } catch {
      return false;
    } finally {
      if (fd !== null) {
        try {
          fs.closeSync(fd);
        } catch {
          // ignore close errors
        }
      }
    }
  };

  const readBundleManifest = (): any => {
    try {
      if (fs.existsSync(bundleManifestPath)) {
        return JSON.parse(fs.readFileSync(bundleManifestPath, "utf8"));
      }
    } catch {
      return null;
    }
    return null;
  };

  const computeCurrentFingerprint = async (): Promise<string | null> => {
    try {
      const mod = await import("./scripts/build-beta-bundles.mjs");
      if (typeof mod.computeSourceFingerprint === "function") {
        return mod.computeSourceFingerprint();
      }
    } catch {
      return null;
    }
    return null;
  };

  const runPackagerFlag = (buildFlag: string): Promise<void> => {
    const existing = inFlightArchiveBuilds.get(buildFlag);
    if (existing) return existing;

    const promise = new Promise<void>((resolve, reject) => {
      import("child_process")
        .then(({ execFile }) => {
          execFile(
            process.execPath,
            [packagerScriptPath, buildFlag],
            { cwd: __dirname, maxBuffer: 16 * 1024 * 1024 },
            (error, _stdout, stderr) => {
              if (error) {
                reject(new Error(stderr?.trim() || error.message));
              } else {
                resolve();
              }
            }
          );
        })
        .catch(reject);
    }).finally(() => {
      inFlightArchiveBuilds.delete(buildFlag);
    });

    inFlightArchiveBuilds.set(buildFlag, promise);
    return promise;
  };

  for (const spec of betaArchiveSpecs) {
    app.get(`/${spec.fileName}`, async (_req, res) => {
      const distArchivePath = path.join(distDir, spec.fileName);
      try {
        const manifest = readBundleManifest();
        const entry = manifest?.[spec.manifestKey];
        const currentFingerprint = await computeCurrentFingerprint();

        const REQUIRED_ARCHIVE_FORMAT_VERSION = 3;
        let needsBuild = !fs.existsSync(distArchivePath) || !hasValidZipMagic(distArchivePath);
        if (!needsBuild) {
          const stat = fs.statSync(distArchivePath);
          if (
            !entry ||
            entry.archiveFormatVersion !== REQUIRED_ARCHIVE_FORMAT_VERSION ||
            entry.size !== stat.size
          ) {
            needsBuild = true;
          } else if (currentFingerprint && entry.sourceFingerprint !== currentFingerprint) {
            needsBuild = true;
          }
        }

        if (needsBuild) {
          await runPackagerFlag(spec.buildFlag);
        }

        if (!fs.existsSync(distArchivePath) || !hasValidZipMagic(distArchivePath)) {
          return res.status(503).json({
            error: `Archive ${spec.fileName} is unavailable after verification.`
          });
        }

        const freshManifest = readBundleManifest();
        const freshEntry = freshManifest?.[spec.manifestKey];
        const responseHeaders: Record<string, string> = {
          "Content-Type": "application/zip",
          "Content-Disposition": `attachment; filename="${spec.fileName}"`,
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Pragma": "no-cache",
          "X-Content-Type-Options": "nosniff"
        };
        if (freshEntry?.sha256) {
          responseHeaders["ETag"] = `"${freshEntry.sha256}"`;
        }

        return res.sendFile(distArchivePath, {
          acceptRanges: false,
          etag: false,
          dotfiles: "allow",
          headers: responseHeaders
        });
      } catch (err: any) {
        console.error(`[Beta Archive Download Error] ${spec.fileName}:`, err?.message || err);
        return res.status(503).json({
          error: `Failed to prepare ${spec.fileName}: ${err?.message || "unknown error"}`
        });
      }
    });
  }

  // Mount Vite development middleware in non-production environments
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: PORT, allowedHosts: true, hmr: false },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fullstack Opossum Ride Adventure Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
