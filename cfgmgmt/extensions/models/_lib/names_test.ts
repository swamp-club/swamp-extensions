// Copyright (C) 2026 Adam Jacob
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
import { assertEquals, assertThrows } from "@std/assert";
import {
  assertCreatableName,
  creatableNameProblem,
  listedNameProblem,
  ownershipFormat,
  sameOwner,
} from "./names.ts";

Deno.test("creatableNameProblem accepts what Debian's and Fedora's useradd accept", () => {
  for (
    const name of [
      "ops",
      "_apt",
      "www-data",
      "first.last",
      "Jane.Doe",
      "JSmith",
      "1abc",
      "svc_01",
      "host$",
      "a".repeat(32),
    ]
  ) {
    assertEquals(creatableNameProblem(name), null, name);
  }
});

Deno.test("creatableNameProblem refuses what they refuse", () => {
  for (
    const name of [
      "",
      "ops$(id)",
      "ops;id",
      "ops user",
      "jdoe@corp.example.com",
      "CORP\\jdoe",
      "ops:root",
      "ops,root",
      "ops/x",
      "-ops",
      "a$b",
      "1000",
      ".",
      "..",
      "a".repeat(33),
    ]
  ) {
    assertEquals(typeof creatableNameProblem(name), "string", name);
  }
});

Deno.test("assertCreatableName names the kind and the reason", () => {
  assertThrows(
    () => assertCreatableName("ops$(id)", "user"),
    Error,
    'refusing to create user "ops$(id)"',
  );
  assertCreatableName("JSmith", "group");
});

Deno.test("listedNameProblem accepts names an existing account can have", () => {
  for (
    const name of [
      "docker",
      "JSmith",
      "jdoe@corp.example.com",
      "CORP\\jdoe",
      "CORP+devs",
      "corp/devs",
      "R&D",
      "domain users",
      "Users (EU)",
      "Director's office",
      "host$",
      "$D31000-ABC",
      "01000",
      "a".repeat(64),
    ]
  ) {
    assertEquals(listedNameProblem(name), null, name);
  }
});

Deno.test("listedNameProblem refuses separators, shell syntax and control characters", () => {
  for (
    const name of [
      "",
      "docker,sudo",
      "docker,",
      "docker:sudo",
      "sudo;id",
      "sudo|id",
      "sudo>x",
      "sudo<x",
      "sudo*",
      "sudo?",
      'sudo"',
      "sudo`id`",
      "sudo$(id)",
      "sudo${IFS}",
      "docker\nsudo",
      "docker\n",
      "docker\tsudo",
      "docker\0",
      "docker\x7f",
    ]
  ) {
    assertEquals(
      typeof listedNameProblem(name),
      "string",
      JSON.stringify(name),
    );
  }
});

Deno.test("ownershipFormat reads ids back as ids and names as names", () => {
  assertEquals(ownershipFormat(), "%U|%G");
  assertEquals(ownershipFormat("root", "wheel"), "%U|%G");
  assertEquals(ownershipFormat("1000", "1000"), "%u|%g");
  assertEquals(ownershipFormat("root", "0"), "%U|%g");
  assertEquals(ownershipFormat(undefined, "50"), "%U|%g");
});

Deno.test("sameOwner compares ids as numbers and names exactly", () => {
  assertEquals(sameOwner("1000", "01000"), true);
  assertEquals(sameOwner("0", "000"), true);
  assertEquals(sameOwner("1000", "1001"), false);
  assertEquals(sameOwner("root", "root"), true);
  assertEquals(sameOwner("root", "Root"), false);
  assertEquals(sameOwner(null, "1000"), false);
  assertEquals(sameOwner("alice", "1000"), false);
});
