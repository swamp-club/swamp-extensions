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
 * Copies `factory/_shared/lib/` into every factory extension, so each one can
 * be published alone. With `--check` it writes nothing and fails when a copy
 * was edited, is missing or should not be there.
 *
 *   deno task generate
 *   deno task generate:check
 */

import { dirname, fromFileUrl, join } from "@std/path";

const HEADER = `// Generated from factory/_shared/lib/ - do not edit this copy.
// Change the source, then run \`deno task generate\` in factory/_shared/.

`;

/** Where the copies live inside an extension. The generator owns all of it. */
export const COPY_DIR = "extensions/models/_lib/factory";

/** The folders whose children are extensions; `workflows` is one itself. */
const GROUPS = ["ledgers", "slots", "reference"];

export interface Drift {
  path: string;
  problem: "edited" | "missing" | "unexpected";
}

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.stat(path);
    return true;
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return false;
    throw error;
  }
}

/** Plain files, or everything else: folders and links. */
async function names(path: string, kind: "file" | "other"): Promise<string[]> {
  if (!await exists(path)) return [];
  const found: string[] = [];
  for await (const entry of Deno.readDir(path)) {
    if (entry.isFile === (kind === "file")) {
      found.push(entry.name);
    }
  }
  return found.sort();
}

/** Extensions under `factory/` that hold models, as paths relative to it. */
export async function factoryExtensions(factoryDir: string): Promise<string[]> {
  const candidates = ["workflows"];
  for (const group of GROUPS) {
    for (const name of await names(join(factoryDir, group), "other")) {
      candidates.push(`${group}/${name}`);
    }
  }
  const found: string[] = [];
  for (const dir of candidates) {
    if (
      await exists(join(factoryDir, dir, "manifest.yaml")) &&
      await exists(join(factoryDir, dir, "extensions/models"))
    ) found.push(dir);
  }
  return found.sort();
}

async function sources(factoryDir: string): Promise<Map<string, string>> {
  const lib = join(factoryDir, "_shared/lib");
  const copies = new Map<string, string>();
  for (const name of await names(lib, "file")) {
    if (!name.endsWith(".ts") || name.endsWith("_test.ts")) continue;
    copies.set(name, HEADER + await Deno.readTextFile(join(lib, name)));
  }
  if (copies.size === 0) throw new Error(`No shared source in ${lib}`);
  return copies;
}

/** Every way the copies differ from the source, in a stable order. */
export async function findDrift(factoryDir: string): Promise<Drift[]> {
  const copies = await sources(factoryDir);
  const drift: Drift[] = [];
  for (const extension of await factoryExtensions(factoryDir)) {
    const dir = join(factoryDir, extension, COPY_DIR);
    const present = new Set(await names(dir, "file"));
    const others = await names(dir, "other");
    for (const [name, text] of copies) {
      const path = `${extension}/${COPY_DIR}/${name}`;
      if (others.includes(name)) drift.push({ path, problem: "unexpected" });
      if (!present.has(name)) drift.push({ path, problem: "missing" });
      else if (await Deno.readTextFile(join(dir, name)) !== text) {
        drift.push({ path, problem: "edited" });
      }
    }
    for (const name of [...present, ...others]) {
      if (!copies.has(name)) {
        drift.push({
          path: `${extension}/${COPY_DIR}/${name}`,
          problem: "unexpected",
        });
      }
    }
  }
  return drift;
}

/** Brings every copy in line with the source and returns what it changed. */
export async function generate(factoryDir: string): Promise<Drift[]> {
  const copies = await sources(factoryDir);
  const drift = await findDrift(factoryDir);
  for (const { path, problem } of drift) {
    const target = join(factoryDir, path);
    if (problem === "unexpected") {
      await Deno.remove(target, { recursive: true });
      continue;
    }
    await Deno.mkdir(dirname(target), { recursive: true });
    const name = path.slice(path.lastIndexOf("/") + 1);
    await Deno.writeTextFile(target, copies.get(name)!);
  }
  return drift;
}

if (import.meta.main) {
  const factoryDir = dirname(dirname(fromFileUrl(import.meta.url)));
  const checking = Deno.args.includes("--check");
  const count = (await factoryExtensions(factoryDir)).length;
  const drift = await (checking ? findDrift : generate)(factoryDir);
  for (const { path, problem } of drift) {
    console.log(
      `${checking ? problem : `fixed (${problem})`}: factory/${path}`,
    );
  }
  if (checking && drift.length > 0) {
    console.error(
      "Copies of factory/_shared/lib differ from it. Run `deno task generate` in factory/_shared/.",
    );
    Deno.exit(1);
  }
  console.log(`Shared code is current in ${count} factory extension(s).`);
}
