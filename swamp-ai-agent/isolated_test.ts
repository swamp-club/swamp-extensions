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

// Runs the app's bun tests in a temporary copy of the app.
//
// verify-build runs a target's commands concurrently in one checkout, and the
// tests need node_modules/ and .swamp-platform/, which only an install and a
// build write. Doing that here, in a copy, keeps this command from racing
// the `check` command's own install and build over the same files.

import { copy } from "jsr:@std/fs@1.0.24/copy";
import { fromFileUrl, join } from "jsr:@std/path@1.1.6";

const APP = fromFileUrl(
  new URL("./extensions/apps/agent-chat/", import.meta.url),
);
/** What the build and tests read; never node_modules, dist or .swamp-platform. */
const SOURCES = [
  "app.yaml",
  "index.html",
  "mise.toml",
  "package.json",
  "bun.lock",
  "tsconfig.json",
  "vite.config.ts",
  "src",
];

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

const dir = await Deno.makeTempDir({ prefix: "agent-chat-test-" });
try {
  for (const name of SOURCES) await copy(join(APP, name), join(dir, name));
  // a new directory's mise.toml is untrusted until named here
  const env = {
    MISE_TRUSTED_CONFIG_PATHS: dir,
  };
  await run(
    dir,
    ["mise", "exec", "--", "bun", "install", "--frozen-lockfile"],
    env,
  );
  // writes .swamp-platform/, which the tests resolve the SDK from
  await run(dir, ["swamp", "app", "build"], env);
  await run(dir, ["mise", "exec", "--", "bun", "test"], env);
} finally {
  await Deno.remove(dir, { recursive: true });
}
