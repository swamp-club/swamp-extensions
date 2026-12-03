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

/**
 * Compare two OBS scene collection exports (Scene Collection > Export),
 * for the round-trip check: export, add-stage, remove-stage, export again,
 * then
 *
 *     deno run --allow-read compare_export.ts before.json after.json
 *
 * Prints every difference as a JSON path and exits 1, or says the two match
 * and exits 0. Ignored, because OBS changes them by itself: the collection's
 * name, and each scene's `id_counter` (the next scene item id, which never
 * goes back down). Sources are compared by name, not by their order in the
 * file.
 *
 * @module
 */

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

function isObject(value: Json): value is { [key: string]: Json } {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** An export with what OBS changes by itself taken out. */
export function normalizeExport(exported: Json): Json {
  if (!isObject(exported)) return exported;
  const out: { [key: string]: Json } = { ...exported };
  delete out.name;
  if (Array.isArray(out.sources)) {
    // No prototype: a source named __proto__ is a key like any other.
    const sources: { [key: string]: Json } = Object.create(null);
    for (const source of out.sources) {
      if (!isObject(source)) continue;
      const copy = { ...source };
      if (isObject(copy.settings)) {
        const settings = { ...copy.settings };
        delete settings.id_counter;
        copy.settings = settings;
      }
      sources[String(copy.name)] = copy;
    }
    out.sources = sources;
  }
  return out;
}

/** The JSON paths where two values differ. */
export function differences(a: Json, b: Json, path = "$"): string[] {
  if (Array.isArray(a) && Array.isArray(b)) {
    const out: string[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      if (i >= a.length) out.push(`${path}[${i}]: only after`);
      else if (i >= b.length) out.push(`${path}[${i}]: only before`);
      else out.push(...differences(a[i], b[i], `${path}[${i}]`));
    }
    return out;
  }
  if (isObject(a) && isObject(b)) {
    const out: string[] = [];
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const at = `${path}${
        /^[A-Za-z_][\w]*$/.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`
      }`;
      if (!(key in b)) out.push(`${at}: only before`);
      else if (!(key in a)) out.push(`${at}: only after`);
      else out.push(...differences(a[key], b[key], at));
    }
    return out;
  }
  return Object.is(a, b)
    ? []
    : [`${path}: ${JSON.stringify(a)} before, ${JSON.stringify(b)} after`];
}

/** Differences between two parsed exports, as JSON paths. */
export function compareExports(before: unknown, after: unknown): string[] {
  return differences(
    normalizeExport(JSON.parse(JSON.stringify(before)) as Json),
    normalizeExport(JSON.parse(JSON.stringify(after)) as Json),
  );
}

if (import.meta.main) {
  const [beforePath, afterPath] = Deno.args;
  if (!beforePath || !afterPath) {
    console.error("usage: compare_export.ts <before.json> <after.json>");
    Deno.exit(2);
  }
  const read = async (path: string) =>
    JSON.parse(await Deno.readTextFile(path)) as Json;
  const found = compareExports(await read(beforePath), await read(afterPath));
  if (found.length === 0) {
    console.log(
      "the two exports match (ignoring the collection name and scene id counters)",
    );
  } else {
    console.log(`${found.length} difference(s):`);
    for (const line of found) console.log(`  ${line}`);
    Deno.exit(1);
  }
}
