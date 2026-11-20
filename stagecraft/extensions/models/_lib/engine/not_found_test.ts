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

import { assertEquals } from "@std/assert";
import {
  editDistance,
  noWorkItemRefusal,
  SIMILAR_KEYS_MAX,
  similarKeys,
} from "./not_found.ts";

Deno.test("not found: names the repository when the method's directory is one", async () => {
  assertEquals(
    await noWorkItemRefusal(
      "/home/me/factory",
      "cue-9",
      () => Promise.resolve(["cue-90", "blog-1"]),
      () => Promise.resolve(null),
      () => Promise.resolve("repo"),
    ),
    "no work item 'cue-9' in this repository (/home/me/factory). It may be " +
      "in another one: run the command from that repository, or pass " +
      "--repo-dir <path>. Work items here with a similar key: cue-90.",
  );
});

Deno.test("not found: an enrolled worker's dispatch directory is not named, and a failed key list is left out", async () => {
  const message = await noWorkItemRefusal(
    "/tmp/dispatch-1",
    "cue-9",
    () => Promise.reject(new Error("query down")),
    () => Promise.reject(new Error("query down")),
    () => Promise.resolve("none"),
  );
  assertEquals(
    message,
    "no work item 'cue-9' in this repository. It may be in another one: " +
      "run the command from that repository, or pass --repo-dir <path>.",
  );
});

Deno.test("not found: a key a tracker's ticket has claimed points at the start command claim printed", async () => {
  assertEquals(
    await noWorkItemRefusal(
      "/home/me/factory",
      "cue-15",
      () => Promise.resolve(["cue-15-cue-board"]),
      () => Promise.resolve({ tracker: "cue-board", display: "cue-15" }),
      () => Promise.resolve("repo"),
    ),
    "work item 'cue-15' has not started: it is claimed as 'cue-15' by " +
      "tracker 'cue-board' (ticket cue-15); run the start command claim " +
      "printed, or claim the ticket again to print it",
  );
});

Deno.test("similar keys: never more than the cap, nearest kept", () => {
  const keys = Array.from({ length: 7 }, (_, i) => `cue-15-${i + 2}`);
  const found = similarKeys("cue-15", [...keys, "cue-16", "cue-1"]);
  assertEquals(found.length, SIMILAR_KEYS_MAX);
  assertEquals(SIMILAR_KEYS_MAX, 5);
  // The '-' extensions rank first, by name.
  assertEquals(found, keys.slice(0, 5).sort());
});

Deno.test("similar keys: an extension at a '-' first, then by edit distance, at most the cap", () => {
  assertEquals(
    similarKeys("cue-15", [
      "cue-15",
      "cue-16",
      "cue-15-cue-board",
      "cue-1",
      "cue-51",
      "blog-15",
      "cue-15-2",
      "cue-150",
    ]),
    ["cue-15-2", "cue-15-cue-board", "cue-1", "cue-150", "cue-16"].slice(
      0,
      SIMILAR_KEYS_MAX,
    ),
  );
  // The key asked for may be the longer one.
  assertEquals(similarKeys("cue-15-cue-board", ["cue-15"]), ["cue-15"]);
  assertEquals(similarKeys("abc-1", ["zzz-999"]), []);
});

Deno.test("edit distance: insertions, substitutions and adjacent swaps", () => {
  assertEquals(editDistance("cue-15", "cue-15"), 0);
  assertEquals(editDistance("cue-15", "cue-51"), 1);
  assertEquals(editDistance("cue-15", "cue-150"), 1);
  assertEquals(editDistance("cue-15", "cue-1"), 1);
  assertEquals(editDistance("abc", "xyz"), 3);
});
