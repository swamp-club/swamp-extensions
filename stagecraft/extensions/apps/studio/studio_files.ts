// Copyright (C) 2026 System Initiative, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// The studio's own stylesheet and fonts, shipped beside the page under fixed
// names: studio.css, unchanged, which names its fonts as fonts/<file>.woff2,
// and those font files from stagecraft/studio/fonts. The page links
// ./studio.css itself, so the look is the studio's, not a bundle's.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { IncomingMessage, ServerResponse } from "node:http";

const STUDIO = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "..",
  "studio",
);
/** The module the app's entry imports the studio page through. */
export const STUDIO_ENTRY = join(STUDIO, "src", "app_entry.ts");

/** Each shipped file by its served name, with where it is read from. */
export function studioFileList(): Map<string, string> {
  const files = new Map<string, string>([
    ["studio.css", join(STUDIO, "src", "studio.css")],
  ]);
  for (const name of readdirSync(join(STUDIO, "fonts")).sort()) {
    if (name.endsWith(".woff2")) {
      files.set(`fonts/${name}`, join(STUDIO, "fonts", name));
    }
  }
  return files;
}

interface EmitContext {
  emitFile(file: { type: "asset"; fileName: string; source: Uint8Array }): void;
}

export function studioFiles() {
  return {
    name: "stagecraft-studio-files",
    generateBundle(this: EmitContext) {
      for (const [fileName, from] of studioFileList()) {
        this.emitFile({ type: "asset", fileName, source: readFileSync(from) });
      }
    },
    configureServer(server: {
      middlewares: {
        use(
          handler: (
            req: IncomingMessage,
            res: ServerResponse,
            next: () => void,
          ) => void,
        ): void;
      };
    }) {
      server.middlewares.use((req, res, next) => {
        const name = (req.url ?? "").split("?")[0].replace(
          /^.*?\/(?=studio\.css$|fonts\/)/,
          "",
        );
        const from = studioFileList().get(name);
        if (from === undefined) return next();
        res.setHeader(
          "content-type",
          name.endsWith(".css") ? "text/css; charset=utf-8" : "font/woff2",
        );
        res.end(readFileSync(from));
      });
    },
  };
}
