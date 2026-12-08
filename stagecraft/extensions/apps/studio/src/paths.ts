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

// The app's files are served under a launch path (/app-files/<token>/, or
// the Vite root under swamp app dev). The studio's views sit below it, so
// a view's address in the frame is that path plus the view's own path.

/** The path the app's files are served under, without a trailing slash. */
export function appBase(baseUri: string): string {
  return new URL(".", baseUri).pathname.replace(/\/$/, "");
}

/** A frame address as the view's own path: "/" for the base itself. */
export function belowBase(pathname: string, base: string): string {
  if (pathname === base) return "/";
  return pathname.startsWith(`${base}/`)
    ? pathname.slice(base.length)
    : pathname;
}
