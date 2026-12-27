// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { dirname, join } from "jsr:@std/path@1.1.4";

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.lstat(path);
    return true;
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return false;
    throw error;
  }
}

/** The nearest .git at or above a directory. */
async function dotGit(dir: string): Promise<string | undefined> {
  for (let at = await Deno.realPath(dir);; at = dirname(at)) {
    if (await exists(join(at, ".git"))) return join(at, ".git");
    if (dirname(at) === at) return undefined;
  }
}

/**
 * Everything a directory's git repository is kept in. In a linked worktree
 * that is its .git file, its own git folder and the one it shares, which is
 * outside the directory. Throws when it cannot tell.
 */
export async function gitDirs(dir: string): Promise<string[]> {
  const found = await dotGit(dir);
  if (!found) return [];
  const env = Object.fromEntries(
    Object.entries(Deno.env.toObject()).filter(([name]) =>
      !name.startsWith("GIT_")
    ),
  );
  const result = await new Deno.Command("git", {
    args: ["rev-parse", "--absolute-git-dir", "--git-common-dir"],
    // --git-common-dir can be relative to where git runs.
    cwd: dirname(found),
    env,
    clearEnv: true,
    stdin: "null",
  }).output();
  if (!result.success) {
    throw new Error(
      `Cannot find the git folder of ${dir}, so it cannot be protected: ${
        new TextDecoder().decode(result.stderr).trim()
      }`,
    );
  }
  const paths = new TextDecoder().decode(result.stdout).trimEnd().split("\n");
  const real = await Promise.all(
    paths.map((path) =>
      Deno.realPath(path.startsWith("/") ? path : join(dirname(found), path))
    ),
  );
  return [...new Set([found, ...real])];
}
