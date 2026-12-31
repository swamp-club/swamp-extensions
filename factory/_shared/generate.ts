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
 * be published alone, and from `factory/_shared/slot_lib/` into each slot's
 * fillers the files of that slot, so a change to one slot touches no other
 * extension. With `--check` it writes nothing and fails when a copy was edited,
 * is missing or should not be there.
 *
 * A worker also gets agent-runner's own code. A behavior that a method on a
 * remote worker calls runs on the orchestrator, so agent-runner called that way
 * would start the agent on the wrong machine.
 *
 *   deno task generate
 *   deno task generate:check
 */

import { dirname, fromFileUrl, join } from "@std/path";

const header = (source: string) =>
  `// Generated from factory/_shared/${source}/ - do not edit this copy.
// Change the source, then run \`deno task generate\` in factory/_shared/.

`;

/** Where the copies live inside an extension. The generator owns all of it. */
export const COPY_DIR = "extensions/models/_lib/factory";
export const SLOT_COPY_DIR = "extensions/models/_lib/factory_slot";
export const RUNNER_COPY_DIR = "extensions/models/_lib/agent_runner";

/** agent-runner's code, from `factory/`, and what running an agent needs of it. */
const RUNNER = "../agent-runner/extensions/models/_lib";
const RUNNER_FILES: Readonly<Record<string, readonly string[]>> = {
  ".": [
    "auth.ts",
    "capacity.ts",
    "dirs.ts",
    "download.ts",
    "git_dirs.ts",
    "platform.ts",
    "provider_config.ts",
    "reads_check.ts",
    "runner.ts",
    "schemas.ts",
    "supervise.ts",
    "tracing.ts",
    "types.ts",
    "usage.ts",
    "versions.ts",
  ],
  providers: ["claude.ts", "codex.ts", "registry.ts"],
};

/** The files each slot's fillers get; `slots/<slot>-<name>` fills `<slot>`. */
const SLOT_FILES: Readonly<Record<string, readonly string[]>> = {
  checker: [
    "binding.ts",
    "checker.ts",
    "commit_copy.ts",
    "git_view.ts",
    "own_folder.ts",
  ],
  decider: ["decider.ts"],
  learner: ["learner.ts"],
  output: ["expressions.ts", "output.ts"],
  source: ["expressions.ts", "source.ts"],
  worker: ["git_view.ts", "own_folder.ts", "worker.ts"],
  workspace: ["git_view.ts", "own_folder.ts", "workspace.ts"],
};

/** What only a filler that runs an agent itself gets, with agent-runner's code. */
const AGENT_FILES = ["agent_cli.ts"];
const runsAgent = (extension: string) =>
  extension.startsWith("slots/worker-") || extension === "slots/checker-lens";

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

/** The files of one source folder, as they read in an extension. */
async function sources(
  factoryDir: string,
  source: "lib" | "slot_lib",
): Promise<Map<string, string>> {
  const dir = join(factoryDir, "_shared", source);
  const copies = new Map<string, string>();
  for (const name of await names(dir, "file")) {
    if (!name.endsWith(".ts") || name.endsWith("_test.ts")) continue;
    const text = await Deno.readTextFile(join(dir, name));
    copies.set(
      name,
      header(source) +
        text.replaceAll('from "../lib/', 'from "../factory/')
          .replaceAll(`from "../../${RUNNER}/`, 'from "../agent_runner/'),
    );
  }
  if (copies.size === 0) throw new Error(`No shared source in ${dir}`);
  return copies;
}

/** The shared files one filler gets. */
function slotFiles(
  extension: string,
  all: ReadonlyMap<string, string>,
): Map<string, string> {
  const slot = extension.slice("slots/".length).split("-")[0];
  if (!Object.hasOwn(SLOT_FILES, slot)) {
    throw new Error(`SLOT_FILES has no "${slot}", which ${extension} fills`);
  }
  const wanted = [
    ...SLOT_FILES[slot],
    ...(runsAgent(extension) ? AGENT_FILES : []),
  ];
  return new Map(
    wanted.flatMap((name) => {
      const text = all.get(name);
      return text === undefined ? [] : [[name, text] as const];
    }),
  );
}

/** agent-runner's files, by the folder in it that they are in. */
async function runnerFiles(
  factoryDir: string,
): Promise<Map<string, Map<string, string>>> {
  const folders = new Map<string, Map<string, string>>();
  for (const [folder, files] of Object.entries(RUNNER_FILES)) {
    const copies = new Map<string, string>();
    for (const name of files) {
      const text = await Deno.readTextFile(
        join(factoryDir, RUNNER, folder, name),
      );
      copies.set(
        name,
        `// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run \`deno task generate\` in factory/_shared/.

${text}`,
      );
    }
    folders.set(join(RUNNER_COPY_DIR, folder), copies);
  }
  return folders;
}

/** What each folder of copies should hold, by its path under `factory/`. */
async function expected(
  factoryDir: string,
): Promise<Map<string, Map<string, string>>> {
  const lib = await sources(factoryDir, "lib");
  const extensions = await factoryExtensions(factoryDir);
  const slotLib = extensions.some((extension) => extension.startsWith("slots/"))
    ? await sources(factoryDir, "slot_lib")
    : new Map<string, string>();
  const claimed = [...Object.values(SLOT_FILES).flat(), ...AGENT_FILES];
  for (const name of slotLib.keys()) {
    if (!claimed.includes(name)) {
      throw new Error(`SLOT_FILES gives ${name} to no slot`);
    }
  }
  const folders = new Map<string, Map<string, string>>();
  for (const extension of extensions) {
    folders.set(`${extension}/${COPY_DIR}`, lib);
    folders.set(
      `${extension}/${SLOT_COPY_DIR}`,
      extension.startsWith("slots/")
        ? slotFiles(extension, slotLib)
        : new Map(),
    );
    if (runsAgent(extension)) {
      for (const [folder, copies] of await runnerFiles(factoryDir)) {
        folders.set(`${extension}/${folder}`, copies);
      }
    }
  }
  return folders;
}

/** Every way the copies differ from the source, in a stable order. */
export async function findDrift(factoryDir: string): Promise<Drift[]> {
  const drift: Drift[] = [];
  const folders = await expected(factoryDir);
  for (const [folder, copies] of folders) {
    const dir = join(factoryDir, folder);
    const present = new Set(await names(dir, "file"));
    const others = (await names(dir, "other")).filter((name) =>
      !folders.has(`${folder}/${name}`)
    );
    for (const [name, text] of copies) {
      const path = `${folder}/${name}`;
      if (others.includes(name)) drift.push({ path, problem: "unexpected" });
      if (!present.has(name)) drift.push({ path, problem: "missing" });
      else if (await Deno.readTextFile(join(dir, name)) !== text) {
        drift.push({ path, problem: "edited" });
      }
    }
    for (const name of [...present, ...others]) {
      if (!copies.has(name)) {
        drift.push({ path: `${folder}/${name}`, problem: "unexpected" });
      }
    }
  }
  return drift;
}

/** Brings every copy in line with the source and returns what it changed. */
export async function generate(factoryDir: string): Promise<Drift[]> {
  const folders = await expected(factoryDir);
  const drift = await findDrift(factoryDir);
  for (const { path, problem } of drift) {
    const target = join(factoryDir, path);
    if (problem === "unexpected") {
      await Deno.remove(target, { recursive: true });
      continue;
    }
    await Deno.mkdir(dirname(target), { recursive: true });
    const slash = path.lastIndexOf("/");
    const text = folders.get(path.slice(0, slash))!.get(path.slice(slash + 1))!;
    await Deno.writeTextFile(target, text);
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
      "Copies of the code in factory/_shared differ from it. Run `deno task generate` in factory/_shared/.",
    );
    Deno.exit(1);
  }
  console.log(`Shared code is current in ${count} factory extension(s).`);
}
