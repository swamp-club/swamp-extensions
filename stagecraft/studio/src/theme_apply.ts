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

// The repo theme in the page: the stylesheet the studio wrote from what it
// accepted of the theme file (studio_theme.ts), as a constructed stylesheet
// (studio serve's CSP refuses inline style elements; CSSOM is allowed), and its
// fonts registered from their bytes. A swamp app may load fonts only from
// its own files, so the theme's @font-face rules, which name font URLs, are
// left out and each face is added as a FontFace instead, under the same
// family name the stylesheet uses.

import {
  type LoadedTheme,
  themeFamily,
} from "../../extensions/models/_lib/engine/studio_theme.ts";

let sheet: CSSStyleSheet | null = null;

/** The theme's stylesheet without its @font-face rules. */
export function withoutFontFaces(css: string): string {
  return css.replace(/@font-face\s*\{[^}]*\}\s*/g, "");
}

let added: FontFace[] = [];

/** Puts a loaded theme in the page, replacing the one before. */
export function applyTheme(theme: LoadedTheme): void {
  if (typeof document === "undefined") return;
  if (sheet === null) {
    sheet = new CSSStyleSheet();
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  }
  sheet.replaceSync(withoutFontFaces(theme.css));
  for (const face of added) document.fonts.delete(face);
  added = [];
  for (const font of theme.fonts) {
    try {
      const face = new FontFace(
        themeFamily(font.family),
        font.bytes as Uint8Array<ArrayBuffer>,
        { weight: font.weight, style: font.style, display: "swap" },
      );
      document.fonts.add(face);
      added.push(face);
      void face.load().catch(() => {
        // A face the browser will not take: the stylesheet falls back to
        // the built-in family it names after the theme's.
      });
    } catch {
      // As above.
    }
  }
}
