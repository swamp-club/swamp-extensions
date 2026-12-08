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

// The studio page for studio serve: the same page as the app, with React
// bundled from this folder's node_modules (production build, pinned to the
// versions the app platform serves) instead of loaded from the platform.
// One script, app.js, which deno task build:studio embeds in the serve
// method beside studio/src/index.html, studio.css and the fonts.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { denoResolve } from "./deno_resolve.ts";
import { STUDIO_ENTRY } from "./studio_files.ts";

export default defineConfig({
  plugins: [
    // No platform modules: React and ReactDOM resolve from node_modules.
    denoResolve({}, [
      "studio/src/app_entry.ts",
      "studio/src/browser_path.ts",
    ]),
    react(),
  ],
  resolve: {
    alias: [
      { find: /^@stagecraft\/studio$/, replacement: STUDIO_ENTRY },
      {
        find: /^@stagecraft\/studio\/studio\.css\?raw$/,
        replacement: `${
          STUDIO_ENTRY.replace(/app_entry\.ts$/, "studio.css")
        }?raw`,
      },
    ],
  },
  build: {
    target: "es2022",
    outDir: process.env.STUDIO_SERVE_OUT ?? "dist-serve",
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      input: "src/serve_main.ts",
      output: {
        entryFileNames: "app.js",
        inlineDynamicImports: true,
      },
    },
  },
});
