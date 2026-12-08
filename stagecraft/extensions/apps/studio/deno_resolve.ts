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

// The studio page and the engine it runs are Deno code: they import npm
// packages as `npm:<name>@<version>`, the standard library as `jsr:@std/...`
// (or `@std/...` through stagecraft's deno.json), and bare packages through
// that import map. This Vite plugin lets the app bundle them unchanged:
//
// - `npm:<name>@<version>[/<sub>]` resolves to the app's own node_modules,
//   where package.json pins the same versions, so push audits what ships;
// - `jsr:` and `@std/` resolve to the files Deno cached for stagecraft's
//   deno.lock, as `deno info` reports them, so the page bundles exactly the
//   standard library it runs under Deno; @std/path's root module becomes its
//   posix module, since the page's paths are POSIX in every browser
//   (studio/src/browser_path.ts);
// - any other bare import from outside the app folder resolves from the app
//   folder, except the modules the swamp app platform serves, which the
//   swampApp plugin keeps out of the bundle.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const APP = dirname(fileURLToPath(import.meta.url));
/** The stagecraft extension folder, whose deno.json and deno.lock apply. */
const STAGECRAFT = join(APP, "..", "..", "..");
const APP_INDEX = join(APP, "index.html");
/** Ids for cached standard-library files, which carry no extension on disk. */
const JSR_PREFIX = "/@deno-jsr/";

interface DenoInfo {
  modules: { specifier: string; local?: string }[];
  redirects: Record<string, string>;
}

/** What the plugin needs from the bundler's plugin context. */
interface ResolveContext {
  resolve(
    id: string,
    importer: string,
    options: { skipSelf: boolean },
  ): Promise<unknown>;
}

/** The parts of a Vite plugin used here. */
export interface DenoResolvePlugin {
  name: string;
  enforce: "pre";
  buildStart(): void;
  resolveId(
    this: ResolveContext,
    id: string,
    importer?: string,
  ): Promise<unknown> | string | null;
  load(id: string): string | null;
}

/** `npm:<name>@<version>[/<sub>]` as the bare `<name>[/<sub>]`, else null. */
export function npmBare(id: string): string | null {
  const m = /^npm:(@[^@/]+\/[^@/]+|[^@/]+)@[^/]+(\/.*)?$/.exec(id);
  return m === null ? null : m[1] + (m[2] ?? "");
}

/** The package a bare specifier names: `@scope/name` or `name`. */
export function packageOf(id: string): string {
  const parts = id.split("/");
  return id.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

/**
 * The jsr: specifier a standard-library import resolves to, from the
 * redirects `deno info` reports: `jsr:@std/yaml@1.0.10` stays as written,
 * and `@std/yaml` (the import map's name) finds the one locked version.
 */
export function jsrSpecifier(
  id: string,
  redirects: Readonly<Record<string, string>>,
): string | null {
  if (id.startsWith("jsr:")) return Object.hasOwn(redirects, id) ? id : null;
  if (!id.startsWith("@std/")) return null;
  const [scope, name, ...rest] = id.split("/");
  const sub = rest.map((p) => `/${p}`).join("");
  const found = Object.keys(redirects).filter((k) => {
    if (!k.startsWith(`jsr:${scope}/${name}@`)) return false;
    const tail = k.slice(`jsr:${scope}/${name}@`.length);
    const slash = tail.indexOf("/");
    const version = slash === -1 ? tail : tail.slice(0, slash);
    return version !== "" && tail.slice(version.length) === sub;
  });
  return found.length === 1 ? found[0] : null;
}

/** @std/path's root module as its posix module; any other URL as it is. */
export function posixPath(url: string): string {
  return url.replace(
    /^(https:\/\/jsr\.io\/@std\/path\/[^/]+)\/mod\.ts$/,
    "$1/posix/mod.ts",
  );
}

export function denoResolve(
  platformModules: Readonly<Record<string, string>>,
  entries: readonly string[],
): DenoResolvePlugin {
  let redirects: Record<string, string> = {};
  const localOf = new Map<string, string>();
  const read = () => {
    // deno info takes one root at a time.
    for (const entry of entries) {
      const out = execFileSync(
        "deno",
        ["info", "--json", join(STAGECRAFT, entry)],
        { cwd: STAGECRAFT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
      );
      const info = JSON.parse(out) as DenoInfo;
      redirects = { ...redirects, ...info.redirects };
      for (const m of info.modules) {
        if (
          m.local !== undefined && m.specifier.startsWith("https://jsr.io/")
        ) {
          localOf.set(m.specifier, m.local);
        }
      }
    }
  };
  const jsrId = (url: string) =>
    JSR_PREFIX + posixPath(url).slice("https://".length);
  const urlOf = (id: string) => "https://" + id.slice(JSR_PREFIX.length);
  return {
    name: "stagecraft-deno-resolve",
    enforce: "pre",
    buildStart() {
      read();
    },
    async resolveId(id, importer) {
      if (localOf.size === 0) read();
      if (importer?.startsWith(JSR_PREFIX)) {
        if (id.startsWith(".") || id.startsWith("/")) {
          return jsrId(new URL(id, urlOf(importer)).href);
        }
      }
      const jsr = jsrSpecifier(id, redirects);
      if (jsr !== null) return jsrId(redirects[jsr]);
      if (id.startsWith("https://jsr.io/")) return jsrId(id);
      const bare = npmBare(id);
      if (bare !== null) {
        return await this.resolve(bare, APP_INDEX, { skipSelf: true });
      }
      if (
        importer !== undefined && !importer.startsWith(JSR_PREFIX) &&
        !importer.startsWith("\0") && /^[@a-z]/.test(id) &&
        !Object.hasOwn(platformModules, id) &&
        relative(APP, importer).startsWith(`..${sep}`)
      ) {
        return await this.resolve(id, APP_INDEX, { skipSelf: true });
      }
      return null;
    },
    load(id) {
      if (!id.startsWith(JSR_PREFIX)) return null;
      const local = localOf.get(urlOf(id));
      if (local === undefined) {
        throw new Error(
          `${
            urlOf(id)
          } is not in Deno's cache; run deno install in stagecraft/`,
        );
      }
      return readFileSync(local, "utf8");
    },
  };
}
