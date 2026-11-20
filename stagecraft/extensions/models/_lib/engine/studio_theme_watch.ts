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

// ---------------------------------------------------------------------------
// The theme serve holds: read once at startup, and again when the theme file
// or one of its fonts changes, so an edit shows without restarting serve.
// It runs in both serve modes; a studio reading a remote serve watches
// nothing else, but its theme is still this repo's.
// ---------------------------------------------------------------------------

import { dirname, join } from "jsr:@std/path@1.1.4";
import type { RepoFiles } from "./studio_files.ts";
import { type LoadedTheme, loadTheme, reportLines } from "./studio_theme.ts";

/** The current theme, and how to stop watching it. */
export interface ThemeSource {
  current(): LoadedTheme;
  close(): void;
}

export interface ThemeSourceOptions {
  files: RepoFiles;
  repoDir: string;
  /** The studio's theme argument: a repo-relative path. */
  path?: string;
  /** The built-in stylesheet, for the built-in values. */
  builtinCss: string;
  log(line: string): void;
  /** Told when the theme the page gets has changed. */
  onChange(): void;
  /** Off in tests that drive reload themselves. */
  watch?: boolean;
  debounceMs?: number;
}

/** A theme source that can also be told to read again (tests, watch). */
export interface ReloadableThemeSource extends ThemeSource {
  reload(): Promise<void>;
}

export async function themeSource(
  options: ThemeSourceOptions,
): Promise<ReloadableThemeSource> {
  const { files, repoDir, path, builtinCss } = options;
  let theme = await loadTheme(files, repoDir, path, builtinCss);
  reportLines(theme.report).forEach(options.log);
  let watchers: Deno.FsWatcher[] = [];
  let closed = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let reading: Promise<void> = Promise.resolve();

  async function reload(): Promise<void> {
    const next = await loadTheme(files, repoDir, path, builtinCss);
    if (closed) return;
    // Armed again after every reading, even an unchanged one: a folder the
    // theme names may have appeared, and is then watched itself.
    const changed = next.digest !== theme.digest;
    theme = next;
    arm();
    if (!changed) return;
    reportLines(theme.report).forEach(options.log);
    options.onChange();
  }

  // The folders of the theme file and of every font it names.
  function folders(): string[] {
    if (path === undefined || path === "") return [];
    return [
      ...new Set(theme.sources.map((p) => join(repoDir, dirname(p)))),
    ];
  }

  // A watcher whose loop ended on an error is already closed, and closing it
  // again throws; that must never stop the next reading.
  function closeAll(): void {
    for (const w of watchers) {
      try {
        w.close();
      } catch {
        // Already closed.
      }
    }
    watchers = [];
  }

  function arm(): void {
    if (options.watch === false || closed) return;
    closeAll();
    for (const dir of folders()) {
      // A folder not there yet: its nearest existing parent in the repo, so
      // its creation is seen, and the next reading watches it itself.
      let watcher: Deno.FsWatcher | null = null;
      for (let at = dir;; at = dirname(at)) {
        try {
          watcher = Deno.watchFs(at, { recursive: false });
          break;
        } catch {
          if (at === repoDir || dirname(at) === at) break;
        }
      }
      if (watcher === null) continue;
      watchers.push(watcher);
      (async () => {
        for await (const _ of watcher) {
          clearTimeout(timer);
          timer = setTimeout(() => {
            reading = reading.then(reload).catch((e) =>
              options.log(`studio theme: could not read it again: ${e}`)
            );
          }, options.debounceMs ?? 150);
        }
      })().catch(() => {
        // Closed, or its folder went; the next reload arms again.
      });
    }
  }

  arm();
  return {
    current: () => theme,
    reload() {
      // The caller sees a failure; the chain the watch uses does not keep it.
      const run = reading.then(reload);
      reading = run.catch(() => {});
      return run;
    },
    close() {
      closed = true;
      clearTimeout(timer);
      closeAll();
    },
  };
}
