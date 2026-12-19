// Package URLs (https://github.com/package-url/purl-spec) for what an
// instance holds. purl-spec defines no jsr or swamp extension type, so both are
// `pkg:generic/...`; bom-refs follow purls, so changing that changes every ref.

/** a purl segment: '@' and every other reserved character percent-encoded */
function segment(value: string): string {
  return encodeURIComponent(value);
}

/** `@scope/name` keeps its slash as the namespace separator */
function scopedPath(name: string): string {
  return name.split("/").map(segment).join("/");
}

export function npmPurl(name: string, version: string): string {
  return `pkg:npm/${scopedPath(name)}@${segment(version)}`;
}

/** `@std/path` becomes `pkg:generic/jsr/std/path@<version>` */
export function jsrPurl(name: string, version: string): string {
  const bare = name.startsWith("@") ? name.slice(1) : name;
  return `pkg:generic/jsr/${scopedPath(bare)}@${segment(version)}`;
}

/** `@swamp/serve-hub` becomes `pkg:generic/swamp/swamp/serve-hub@<version>` */
export function extensionPurl(name: string, version: string): string {
  const bare = name.startsWith("@") ? name.slice(1) : name;
  return `pkg:generic/swamp/${scopedPath(bare)}@${segment(version)}`;
}

export function swampPurl(version: string): string {
  return `pkg:generic/swamp-club/swamp@${segment(version)}`;
}

/** Deno's GitHub release tags carry a v: `v2.9.9` */
export function denoPurl(version: string): string {
  return `pkg:github/denoland/deno@${segment(`v${version}`)}`;
}

/** NVD's name for Deno, so scanners matching on CPE find it */
export function denoCpe(version: string): string {
  return `cpe:2.3:a:deno:deno:${cpeValue(version)}:*:*:*:*:*:*:*`;
}

/** CPE 2.3 formatted-string quoting: anything but letters, digits, '.', '_' and '-' is escaped */
function cpeValue(value: string): string {
  return value.replace(/[^A-Za-z0-9._-]/g, (c) => `\\${c}`);
}

export function packagePurl(
  registry: string,
  name: string,
  version: string,
): string | null {
  if (registry === "npm") return npmPurl(name, version);
  if (registry === "jsr") return jsrPurl(name, version);
  return null;
}
