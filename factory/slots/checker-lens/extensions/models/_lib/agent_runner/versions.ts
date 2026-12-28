// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

/**
 * Whether a CLI's version is older than another. One that is not three numbers
 * counts as older, so nothing is promised about it.
 */
export function olderThan(version: string, minimum: string): boolean {
  const parts = version.split(".").map(Number);
  for (const [i, least] of minimum.split(".").map(Number).entries()) {
    const part = parts[i];
    if (part !== least) return !(part > least);
  }
  return false;
}
