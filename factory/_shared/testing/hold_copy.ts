// Copyright (C) 2026 Elder Swamp Club, Inc.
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

/** Makes a copy as a check does, says where, and holds it until it is killed. */

import { CommitCopy } from "../slot_lib/commit_copy.ts";

const [workspace, commit, place] = Deno.args;
const { dir } = await CommitCopy.make(workspace, commit, { place });
console.log(dir);
await new Promise((resolve) => setTimeout(resolve, 60_000));
