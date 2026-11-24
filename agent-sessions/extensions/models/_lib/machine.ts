/**
 * Which machine an import runs on, as a short hash, so machines that share a
 * datastore each keep their own import index (swamp-club#5006).
 *
 * @module
 */

import { join, resolve } from "jsr:@std/path@1.1.4";

/** The environment the lookup reads; `Deno.env` fits. */
export interface EnvReader {
  get(key: string): string | undefined;
}

// Salts the key, so the stored hash cannot be matched against a raw id alone.
const MACHINE_KEY_LABEL = "@swamp/agent-sessions:import-index";

/**
 * Swamp's config directory, in the order swamp itself looks: SWAMP_CONFIG_DIR,
 * SWAMP_HOME/config, XDG_CONFIG_HOME/swamp, then the home directory's
 * .config/swamp.
 */
function swampConfigDir(env: EnvReader): string | undefined {
  const configDir = env.get("SWAMP_CONFIG_DIR");
  if (configDir) return configDir;
  const swampHome = env.get("SWAMP_HOME");
  if (swampHome) return join(swampHome, "config");
  const xdg = env.get("XDG_CONFIG_HOME");
  if (xdg) return join(xdg, "swamp");
  const home = env.get("HOME") ?? env.get("USERPROFILE");
  return home ? join(home, ".config", "swamp") : undefined;
}

/**
 * Swamp's install id: the random `userId` swamp keeps in identity.json, made
 * once per install. Read only, never created; anything unreadable is
 * undefined.
 */
export async function installId(env: EnvReader): Promise<string | undefined> {
  try {
    const dir = swampConfigDir(env);
    if (!dir) return undefined;
    const data: unknown = JSON.parse(
      await Deno.readTextFile(join(dir, "identity.json")),
    );
    const userId = typeof data === "object" && data !== null
      ? (data as Record<string, unknown>).userId
      : undefined;
    return typeof userId === "string" && userId.length > 0 ? userId : undefined;
  } catch {
    return undefined;
  }
}

function hostname(): string | undefined {
  try {
    return Deno.hostname();
  } catch {
    // No --allow-sys: the roots alone key the index.
    return undefined;
  }
}

/**
 * This machine's key for its transcript roots: 16 hex characters of a hash of
 * the install id (or, without one, the hostname) and the roots, resolved so
 * one folder spelled two ways is one key. Only the hash is ever stored.
 */
export async function machineKey(
  id: string | undefined,
  projectsDir: string,
  codexDir: string | undefined,
  host: () => string | undefined = hostname,
): Promise<string> {
  const machine = id ?? `host:${host() ?? ""}`;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(
      JSON.stringify([
        MACHINE_KEY_LABEL,
        machine,
        resolve(projectsDir),
        codexDir === undefined ? null : resolve(codexDir),
      ]),
    ),
  );
  return Array.from(
    new Uint8Array(digest).slice(0, 8),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
}
