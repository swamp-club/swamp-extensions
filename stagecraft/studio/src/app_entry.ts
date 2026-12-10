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

// What the studio app's entry (extensions/apps/studio/src/main.tsx) takes
// from the studio page, by the name @stagecraft/studio: the app's Vite build
// resolves that name to this module, and its tsc reads the declarations in
// extensions/apps/studio/src/studio.d.ts, which mirror these exports.

export { startStudio } from "./app.tsx";
export { BrokerSource } from "./broker_source.ts";
export { memoryAddress } from "./address.ts";
export { setConnected, setHostTheme } from "./state.ts";
