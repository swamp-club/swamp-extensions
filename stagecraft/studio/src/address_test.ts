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
import { memoryAddress } from "./address.ts";

Deno.test("address: a memory address starts where the host's address names, / for none", () => {
  assertEquals(
    memoryAddress("/f/team/board", () => {}).current(),
    "/f/team/board",
  );
  assertEquals(memoryAddress("", () => {}).current(), "/");
});

Deno.test("address: the page's moves are kept and passed to the host, once each", () => {
  const told: string[] = [];
  const address = memoryAddress("/", (path) => told.push(path));
  address.write("/app-files/tok/f/team/board", "/f/team/board", "push");
  address.write("/app-files/tok/f/team/board", "/f/team/board", "replace");
  address.write("/app-files/tok/w/eng-1", "/w/eng-1", "replace");
  assertEquals(address.current(), "/w/eng-1");
  assertEquals(told, ["/f/team/board", "/w/eng-1"]);
});

Deno.test("address: a move the host reports is shown, and not passed back to it", () => {
  const told: string[] = [];
  let followed = 0;
  const address = memoryAddress("/f/team/board", (path) => told.push(path));
  address.follow(() => followed++);
  address.moved("/w/eng-1");
  assertEquals([address.current(), followed], ["/w/eng-1", 1]);
  // The address it already shows is no move.
  address.moved("/w/eng-1");
  address.moved("");
  assertEquals([address.current(), followed], ["/", 2]);
  assertEquals(told, []);
});
