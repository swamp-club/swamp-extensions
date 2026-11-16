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

// Runs in <head>, before the first paint: a light or dark theme a person
// picked shows from the first frame, not only once app.js has run. A classic
// script, not bundled, which the CSP allows (default-src 'self'). state.ts
// owns the setting after that; the key is its THEME_KEY.
try {
  const v = localStorage.getItem("stagecraft-studio.theme");
  if (v === "light" || v === "dark") document.documentElement.dataset.theme = v;
} catch {
  // Storage is blocked: the system's scheme shows until app.js runs.
}
