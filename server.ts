import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Fullstack Gemini Proxy Endpoint for Player-Provided or Server-Injected API Keys
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { apiKey, model, contents, systemInstruction } = req.body;
      const keyToUse = apiKey || process.env.GEMINI_API_KEY;
      if (!keyToUse) {
        return res.status(400).json({ error: "Missing API Key (neither request body nor GEMINI_API_KEY environment variable provided)." });
      }

      const targetModel = model || "gemini-flash-latest";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${keyToUse}`;

      const payload: any = {
        contents: contents || []
      };

      if (systemInstruction) {
        payload.systemInstruction = {
          parts: [{ text: systemInstruction }]
        };
      }

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "aistudio-build"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(response.status).json({ error: `Gemini API Error: ${errText}` });
      }

      const data = await response.json();
      return res.json(data);
    } catch (error: any) {
      console.error("[Fullstack Gemini Proxy Error]:", error);
      return res.status(500).json({ error: error.message || "Fullstack Gemini Proxy internal error." });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Serve Beta Edition downloadable ZIP bundles in both dev and production modes
  const betaArchiveFiles = [
    "Beta_Edition_Of_Opossum_Ride_Adventure.zip",
    "Beta_Edition_Of_Opossum_Ride_Adventure_Ad_Free_Source.zip"
  ];
  for (const archiveName of betaArchiveFiles) {
    app.get(`/${archiveName}`, (_req, res, next) => {
      const distArchivePath = path.join(__dirname, "dist", archiveName);
      if (fs.existsSync(distArchivePath)) {
        return res.download(distArchivePath, archiveName);
      }
      return next();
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
