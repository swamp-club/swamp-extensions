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
import { watchConnection } from "./connection.ts";

test("a session that starts connected is ready at once", async () => {
  const watch = watchConnection();
  watch.settle(true);
  expect(await watch.ready(10_000)).toBe(true);
});

test("a session that starts disconnected is ready when the socket opens", async () => {
  const watch = watchConnection();
  watch.settle(false);
  let done = false;
  const ready = watch.ready(10_000).then((up) => {
    done = true;
    return up;
  });
  await Promise.resolve();
  expect(done).toBe(false);
  watch.update(true);
  expect(await ready).toBe(true);
  expect(watch.connected).toBe(true);
});

test("an event heard before the session is read wins over it", async () => {
  const watch = watchConnection();
  watch.update(true);
  // The init message was posted before the socket opened.
  watch.settle(false);
  expect(watch.connected).toBe(true);
  expect(await watch.ready(10_000)).toBe(true);

  const dropped = watchConnection();
  dropped.update(false);
  dropped.settle(true);
  expect(dropped.connected).toBe(false);
});

test("a socket that never opens lets the page start, still disconnected", async () => {
  const watch = watchConnection();
  watch.settle(false);
  expect(await watch.ready(5)).toBe(false);
  // A connection after the wait ran out finds no one left waiting.
  watch.update(true);
  expect(watch.connected).toBe(true);
});
