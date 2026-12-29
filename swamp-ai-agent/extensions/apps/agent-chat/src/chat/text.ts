// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// an emoji can be several joined by U+200D; anywhere else it only hides
const JOINS_EMOJI =
  /(?<=\p{Extended_Pictographic}[\uFE0F\u{1F3FB}-\u{1F3FF}]?)\u200D(?=\p{Extended_Pictographic})/u
    .source;
const HIDDEN = new RegExp(
  `(?!${JOINS_EMOJI})(?![\\n\\t])[\\p{Cc}\\p{Cf}\\u2028\\u2029]`,
  "gu",
);
const CONTROL = /(?![\n\t])\p{Cc}/gu;

const hex = (code: number) => code.toString(16).toUpperCase().padStart(4, "0");

/**
 * Text with its hidden characters named, as `[U+202E]`. They can make code or
 * data look like something it is not.
 */
export function showHidden(text: string): string {
  return text.replaceAll("\r\n", "\n").replaceAll(
    HIDDEN,
    (character) => `[U+${hex(character.codePointAt(0)!)}]`,
  );
}

export interface Copy {
  text: string;
  /** How many characters were left out. */
  removed: number;
}

/**
 * Text for the clipboard, without its control characters: pasted into a
 * terminal, they can act as keys.
 */
export function copyOf(text: string): Copy {
  const lines = text.replaceAll("\r\n", "\n");
  const kept = lines.replaceAll(CONTROL, "");
  return { text: kept, removed: lines.length - kept.length };
}

/** A code block's copy: its last line break would run a pasted command. */
export const codeCopyOf = (text: string): Copy =>
  copyOf(text.replace(/\r?\n$/, ""));

/** JSON for the clipboard: every hidden character is written as an escape. */
export function jsonCopyOf(value: unknown): Copy {
  const text = JSON.stringify(value, null, 2) ?? "";
  return {
    text: text.replaceAll(
      HIDDEN,
      (character) =>
        character.split("").map((unit) =>
          `\\u${hex(unit.charCodeAt(0)).toLowerCase()}`
        ).join(""),
    ),
    removed: 0,
  };
}
