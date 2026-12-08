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

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// swamp writes .swamp-platform on app init, dev and build
import { PLATFORM_MODULES, swampApp } from "./.swamp-platform/app-sdk/vite.ts";
import { denoResolve } from "./deno_resolve.ts";
import { STUDIO_ENTRY, studioFiles } from "./studio_files.ts";

export default defineConfig({
  plugins: [
    denoResolve(PLATFORM_MODULES, [
      "studio/src/app_entry.ts",
      "studio/src/browser_path.ts",
    ]),
    react(),
    swampApp(),
    studioFiles(),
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
    // The engine's modules use top-level await.
    target: "es2022",
  },
});
