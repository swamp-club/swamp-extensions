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

import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import bash from "highlight.js/lib/languages/bash";
import diff from "highlight.js/lib/languages/diff";
import go from "highlight.js/lib/languages/go";
import ini from "highlight.js/lib/languages/ini";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import sql from "highlight.js/lib/languages/sql";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";
import { createLowlight } from "lowlight";
import type { ReactNode } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";

const LANGUAGES = {
  bash,
  diff,
  go,
  ini,
  json,
  python,
  sql,
  typescript,
  xml,
  yaml,
};
const MAX_CHARS = 50_000;
const MAX_DEPTH = 50;

const lowlight = createLowlight(LANGUAGES);

interface Tree {
  children?: readonly unknown[];
}

/** Whether it nests no deeper than React can draw. */
function isShallow(tree: Tree): boolean {
  let level: readonly unknown[] = [tree];
  for (let depth = 0; depth < MAX_DEPTH; depth++) {
    level = level.flatMap((node) => (node as Tree).children ?? []);
    if (level.length === 0) return true;
  }
  return false;
}

/** Code in colour, as text and class names; as it is in any other language. */
export function highlighted(code: string, language?: string): ReactNode {
  if (
    language === undefined || code.length > MAX_CHARS ||
    !lowlight.registered(language)
  ) return code;
  const tree = lowlight.highlight(language, code);
  return isShallow(tree) ? toJsxRuntime(tree, { Fragment, jsx, jsxs }) : code;
}
