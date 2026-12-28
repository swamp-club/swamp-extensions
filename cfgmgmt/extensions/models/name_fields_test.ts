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
// Fields that refer to an account that already exists accept any name the
// host can have, including directory-service and uppercase names, exactly as
// before. The user and group models hold a name to the strict rule only when
// they are about to create it, and the lists of existing accounts refuse only
// separators, shell syntax and control characters. This guards against a
// stricter rule breaking working definitions.

import { assertEquals } from "@std/assert";
import type { z } from "zod";
import { model as archive } from "./archive.ts";
import { model as authorizedKey } from "./authorized_key.ts";
import { model as certificate } from "./certificate.ts";
import { model as copyFile } from "./copy_file.ts";
import { model as cron } from "./cron.ts";
import { model as directory } from "./directory.ts";
import { model as fetch } from "./fetch.ts";
import { model as file } from "./file.ts";
import { model as git } from "./git.ts";
import { model as group } from "./group.ts";
import { model as link } from "./link.ts";
import { model as template } from "./template.ts";
import { model as user } from "./user.ts";

type Shape = Record<string, z.ZodType>;
const shape = (m: { globalArguments: { shape: unknown } }) =>
  m.globalArguments.shape as Shape;

/** Names real hosts have, which earlier definitions may use. */
const EXISTING = [
  "alice",
  "JSmith",
  "Jane.Doe",
  "jdoe@corp.example.com",
  "CORP\\jdoe",
  "1abc",
  "R&D",
  "domain users",
  "01000",
];

const NAME_FIELDS: [string, Shape, string][] = [
  ["user", shape(user), "username"],
  ["group", shape(group), "groupname"],
  ["authorized_key", shape(authorizedKey), "user"],
  ["cron", shape(cron), "user"],
  ...[
    archive,
    certificate,
    copyFile,
    directory,
    fetch,
    file,
    git,
    link,
    template,
  ]
    .flatMap((m) => [
      [m.type, shape(m), "owner"] as [string, Shape, string],
      [m.type, shape(m), "group"] as [string, Shape, string],
    ]),
];

const LIST_FIELDS: [string, Shape, string][] = [
  ["user", shape(user), "groups"],
  ["group", shape(group), "members"],
];

Deno.test("account name fields accept every name an existing host can have", () => {
  for (const [model, s, field] of NAME_FIELDS) {
    for (const name of EXISTING) {
      assertEquals(
        s[field].safeParse(name).success,
        true,
        `${model}.${field}: ${name}`,
      );
    }
  }
  for (const [model, s, field] of LIST_FIELDS) {
    assertEquals(
      s[field].safeParse(EXISTING).success,
      true,
      `${model}.${field}`,
    );
  }
});
