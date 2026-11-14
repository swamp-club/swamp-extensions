/**
 * The probe's walk of one root: every file's relative path, size and mtime,
 * without reading content, bounded so a huge history stays fast. Symlinks are
 * followed once; a loop, a dangling link, a link out of the root and a link
 * to a credential are skipped. Credentials and
 * memories are never listed (see `NEVER_OPEN` and `NEVER_ENTER`).
 *
 * @module
 */

import { join, relative, SEPARATOR as SEP } from "jsr:@std/path@1.1.4";
import { NEVER_OPEN, neverEnter } from "./roots.ts";

/** The most files one root lists; beyond it the layout says it was cut. */
export const MAX_FILES_LISTED = 50_000;
const MAX_DEPTH = 12;

/** One file under a root. */
export interface WalkedFile {
  readonly path: string;
  /** Relative to the root, with `/` separators. */
  readonly rel: string;
  readonly size: number;
  readonly mtimeMs: number;
}

/** What a walk found. */
export interface Walk {
  readonly files: WalkedFile[];
  /** Whether the walk stopped at {@link MAX_FILES_LISTED}. */
  readonly truncated: boolean;
}

/** Whether a root exists as a folder, or as one file (a single database). */
export async function rootKind(
  path: string,
): Promise<"directory" | "file" | "missing"> {
  try {
    const info = await Deno.stat(path);
    return info.isDirectory ? "directory" : info.isFile ? "file" : "missing";
  } catch {
    return "missing";
  }
}

/** Lists a root's files, depth-first in name order, so a walk is stable. */
export async function walkRoot(root: string): Promise<Walk> {
  const files: WalkedFile[] = [];
  const seenDirs = new Set<string>();
  let truncated = false;
  const kind = await rootKind(root);
  if (kind === "file") {
    const info = await Deno.stat(root);
    const name = root.replaceAll("\\", "/").split("/").at(-1) ?? root;
    // A root that links to a credential under another name is judged by its
    // target too.
    const real = await Deno.realPath(root);
    const realName = real.replaceAll("\\", "/").split("/").at(-1) ?? real;
    if (!NEVER_OPEN.has(name) && !NEVER_OPEN.has(realName)) {
      files.push({
        path: root,
        rel: name,
        size: info.size,
        mtimeMs: info.mtime?.getTime() ?? 0,
      });
    }
    return { files, truncated };
  }
  if (kind === "missing") return { files, truncated };
  const realRoot = await Deno.realPath(root);
  const inside = (real: string) =>
    real === realRoot || real.startsWith(realRoot + SEP) ||
    real.startsWith(realRoot + "/");

  const visit = async (dir: string, depth: number): Promise<void> => {
    if (truncated || depth > MAX_DEPTH) return;
    let real: string;
    try {
      real = await Deno.realPath(dir);
    } catch {
      return;
    }
    // A folder is judged by where it really is: never out of the root, never
    // a memories or rules folder under another name.
    if (!inside(real) || (depth > 0 && neverEnter(real))) return;
    if (seenDirs.has(real)) return;
    seenDirs.add(real);
    let entries: Deno.DirEntry[];
    try {
      entries = await Array.fromAsync(Deno.readDir(dir));
    } catch {
      return;
    }
    entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
    for (const entry of entries) {
      if (truncated) return;
      const path = join(dir, entry.name);
      let info: Deno.FileInfo;
      try {
        info = await Deno.stat(path);
      } catch {
        continue;
      }
      if (info.isDirectory) {
        if (!neverEnter(path)) await visit(path, depth + 1);
        continue;
      }
      if (!info.isFile || NEVER_OPEN.has(entry.name)) continue;
      // A link is judged by its target: never a credential, never outside
      // the root.
      if (entry.isSymlink) {
        let real: string;
        try {
          real = await Deno.realPath(path);
        } catch {
          continue;
        }
        const parts = real.replaceAll("\\", "/").split("/");
        const name = parts.at(-1) ?? "";
        // Nor a file inside a folder the walk never enters.
        const hidden = parts.slice(0, -1).some((_, i, all) =>
          neverEnter(all.slice(0, i + 1).join("/"))
        );
        if (NEVER_OPEN.has(name) || !inside(real) || hidden) continue;
      }
      if (files.length >= MAX_FILES_LISTED) {
        truncated = true;
        return;
      }
      files.push({
        path,
        rel: relative(root, path).replaceAll("\\", "/"),
        size: info.size,
        mtimeMs: info.mtime?.getTime() ?? 0,
      });
    }
  };
  await visit(root, 0);
  return { files, truncated };
}
