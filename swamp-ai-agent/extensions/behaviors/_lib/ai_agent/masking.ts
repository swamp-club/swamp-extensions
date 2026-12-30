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

/** the release whose redactor also knows what a method reads from a vault itself */
export const MASKS_SINCE = "20261229.165459.0";

const MAX_LEVELS = 8;

/** text without the vault values in it, or undefined if that can't be made sure */
export type Mask = (text: string) => string | undefined;

type Redact = (text: string) => string;

const ESCAPED: Readonly<Record<string, string>> = {
  n: "\n",
  r: "\r",
  t: "\t",
  b: "\b",
  f: "\f",
};

const unescaped = (text: string) =>
  text.replace(
    /\\(?:u([0-9a-fA-F]{4})|([^]))/g,
    (_, code?: string, one = "") =>
      code === undefined
        ? ESCAPED[one] ?? one
        : String.fromCharCode(parseInt(code, 16)),
  );

/**
 * Whether nothing would still be masked however often the text was put inside
 * JSON. swamp knows a value as it is and escaped once, and no deeper
 */
function isClean(text: string, redact: Redact): boolean {
  let level = text;
  for (let i = 0; i <= MAX_LEVELS; i++) {
    if (redact(level) !== level) return false;
    const next = unescaped(level);
    if (next === level) return true;
    level = next;
  }
  return false;
}

const JSON_STRING = /"[^"\\]*(?:\\[^][^"\\]*)*"/g;

/**
 * masks a string, and the strings of any JSON in it. The rest of that JSON
 * stays as it is written, as reading a long number would change it
 */
function maskedText(
  text: string,
  redact: Redact,
  depth = 0,
): string | undefined {
  const masked = redact(text);
  if (isClean(masked, redact)) return masked;
  if (depth === MAX_LEVELS) return undefined;
  try {
    JSON.parse(text);
  } catch {
    return undefined;
  }
  const inside = text.replace(JSON_STRING, (written) => {
    const one: string = JSON.parse(written);
    const safe = maskedText(one, redact, depth + 1);
    // one that is not safe stays, and is found below
    return safe === undefined || safe === one ? written : JSON.stringify(safe);
  });
  const again = redact(inside);
  return isClean(again, redact) ? again : undefined;
}

/** undefined on a swamp that can't say all it should mask */
export function maskOf(redactor: unknown): Mask | undefined {
  const one = redactor as
    | { redactLog?: unknown; addShownSecret?: unknown }
    | undefined;
  if (
    typeof one?.redactLog !== "function" ||
    typeof one.addShownSecret !== "function"
  ) return undefined;
  const { redactLog } = one;
  const redact: Redact = (text) => String(redactLog.call(one, text));
  return (text) => maskedText(text, redact);
}
