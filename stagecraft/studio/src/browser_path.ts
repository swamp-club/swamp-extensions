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

// In the browser the page's paths are always POSIX (the repo sits at /repo,
// broker_source.ts), but @std/path picks Windows rules when the browser
// says it runs on Windows. The app's builds (deno_resolve.ts) therefore
// give the page @std/path's posix module wherever the engine imports
// @std/path; this module puts that one in the build's graph.

export * from "jsr:@std/path@1.1.4/posix";
