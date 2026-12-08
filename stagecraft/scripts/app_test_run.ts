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

// Runs the studio app's bun tests (deno task app:test) in a temporary copy
// of the app. verify-build runs a target's commands at once in one checkout,
// and the tests need node_modules/, which an install writes: a copy keeps
// this from racing app:check's own install over the same files.

const APP = new URL("../extensions/apps/studio/", import.meta.url);
/** What the tests read; never node_modules, dist or .swamp-platform. */
const SOURCES = [
  "package.json",
  "bun.lock",
  "mise.toml",
  "tsconfig.json",
  "deno_resolve.ts",
  "deno_resolve.test.ts",
  "studio_files.ts",
  "src",
];

async function copy(from: URL, to: string) {
  const info = await Deno.stat(from);
  if (!info.isDirectory) {
    await Deno.copyFile(from, to);
    return;
  }
  await Deno.mkdir(to, { recursive: true });
  for await (const entry of Deno.readDir(from)) {
    await copy(
      new URL(entry.isDirectory ? `${entry.name}/` : entry.name, from),
      `${to}/${entry.name}`,
    );
  }
}

async function run(cwd: string, cmd: string[], env: Record<string, string>) {
  const { code } = await new Deno.Command(cmd[0], {
    args: cmd.slice(1),
    cwd,
    env,
    stdout: "inherit",
    stderr: "inherit",
  }).output();
  if (code !== 0) throw new Error(`${cmd.join(" ")} exited ${code}`);
}

const dir = await Deno.makeTempDir({ prefix: "stagecraft-studio-app-test-" });
try {
  for (const name of SOURCES) {
    const isDir = (await Deno.stat(new URL(name, APP))).isDirectory;
    await copy(new URL(isDir ? `${name}/` : name, APP), `${dir}/${name}`);
  }
  // A new folder's mise.toml is untrusted until named here.
  const env = { MISE_TRUSTED_CONFIG_PATHS: dir };
  await run(
    dir,
    ["mise", "exec", "--", "bun", "install", "--frozen-lockfile"],
    env,
  );
  await run(dir, ["mise", "exec", "--", "bun", "test"], env);
} finally {
  await Deno.remove(dir, { recursive: true });
}
