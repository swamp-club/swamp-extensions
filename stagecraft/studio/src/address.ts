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

// Where the page keeps the view it shows. Served by studio serve, that is
// the browser's address bar and history. As a swamp app the page runs in the
// dashboard's sandboxed frame, where WebKit refuses a change to the frame's
// path (swamp-club #5583): there the view is kept in memory, and the
// dashboard is told each move so its own address follows.

/** The place the page reads and writes the view it shows. */
export interface Address {
  /** The path the address names now, as parseRoute reads it. */
  current(): string;
  /**
   * Show a route's address: href is its full path in the browser, path the
   * view's own path. Push adds a history entry; replace changes the current.
   */
  write(href: string, path: string, how: "push" | "replace"): void;
  /** Call moved when something outside the page changes the address. */
  follow(moved: () => void): void;
}

/** The browser's address bar and history: the studio served on its own. */
export function browserAddress(): Address {
  return {
    current: () => typeof location === "undefined" ? "/" : location.pathname,
    write(href, _path, how) {
      // Outside a browser (the unit tests) there is no address to write.
      if (typeof location === "undefined" || typeof history === "undefined") {
        return;
      }
      if (href === location.pathname) return;
      if (how === "push") history.pushState(null, "", href);
      else history.replaceState(null, "", href);
    },
    follow(moved) {
      addEventListener("popstate", moved);
    },
  };
}

/** An address kept in memory, which the host is told about and can move. */
export interface MemoryAddress extends Address {
  /** The host moved the address (its back or forward): show that view. */
  moved(path: string): void;
}

/**
 * The view kept in memory, starting at start. Each write the page makes is
 * passed to tell; a move the host reports is not passed back.
 */
export function memoryAddress(
  start: string,
  tell: (path: string) => void,
): MemoryAddress {
  let path = start === "" ? "/" : start;
  const listeners: Array<() => void> = [];
  return {
    current: () => path,
    write(_href, next) {
      if (next === path) return;
      path = next;
      tell(next);
    },
    follow(moved) {
      listeners.push(moved);
    },
    moved(next) {
      const to = next === "" ? "/" : next;
      if (to === path) return;
      path = to;
      for (const listener of listeners) listener();
    },
  };
}
