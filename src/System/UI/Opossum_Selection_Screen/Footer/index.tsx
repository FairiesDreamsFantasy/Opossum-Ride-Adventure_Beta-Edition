import React from "react";
import { VersionRegistry } from "../../../Registry/Version";
import { OPOSSUM_UI_CONSTANTS } from "../General";

export const OpossumSelectionFooter: React.FC = () => {
  return (
    <footer className="mt-8 pt-4 pb-2 border-t border-green-900/60 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-500 tabular-nums">
      <div>{VersionRegistry.engine} · {VersionRegistry.stage} v{VersionRegistry.current}</div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        <span>Max Rider: {OPOSSUM_UI_CONSTANTS.MAX_RIDER_TOTAL_INCHES} in</span>
        <span>Grid: {OPOSSUM_UI_CONSTANTS.GRID_SPACING} px</span>
      </div>
      <div>© 2026 Fairies Dreams Fantasy</div>
    </footer>
  );
};
