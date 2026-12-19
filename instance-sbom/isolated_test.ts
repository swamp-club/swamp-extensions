// Runs the app's bun tests in a temporary copy of the app.
//
// verify-build runs a target's commands concurrently in one checkout, and the
// tests need node_modules/ and .swamp-platform/, which only an install and a
// build write. Doing that here, in a copy, keeps this command from racing
// the `check` command's own install and build over the same files.

import { copy } from "@std/fs/copy";
import { fromFileUrl } from "@std/path/from-file-url";
import { join } from "@std/path/join";

const APP = fromFileUrl(
  new URL("./extensions/apps/instance-sbom/", import.meta.url),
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

const dir = await Deno.makeTempDir({ prefix: "instance-sbom-test-" });
try {
  for (const name of SOURCES) await copy(join(APP, name), join(dir, name));
  // a new directory's mise.toml is untrusted until named here
  const env = {
    MISE_TRUSTED_CONFIG_PATHS: dir,
    SWAMP_EXPERIMENTAL_FEDERATION: "1",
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
