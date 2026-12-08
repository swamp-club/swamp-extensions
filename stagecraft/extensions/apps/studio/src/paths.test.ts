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

import { expect, test } from "bun:test";
import { appBase, belowBase } from "./paths.ts";

test("the app's base is its launch folder, without a trailing slash", () => {
  expect(appBase("http://h/w/ws/app-files/tok/index.html")).toBe(
    "/w/ws/app-files/tok",
  );
  expect(appBase("http://h/app-files/tok/")).toBe("/app-files/tok");
  expect(appBase("http://localhost:5173/")).toBe("");
});

test("a frame address is the view's own path below the base", () => {
  expect(belowBase("/app-files/tok/w/eng-1", "/app-files/tok")).toBe(
    "/w/eng-1",
  );
  expect(belowBase("/app-files/tok", "/app-files/tok")).toBe("/");
  expect(belowBase("/f/team/board", "")).toBe("/f/team/board");
});
