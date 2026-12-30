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

import { assert, assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import { ModelCallError } from "../provider.ts";
import { addressProblem, checkAddress, isThisMachine } from "./address.ts";

const problem = async (
  url: string,
  reach: "anywhere" | "private",
  addresses?: string[],
) => {
  const error = await checkAddress(
    url,
    reach,
    () =>
      addresses === undefined
        ? Promise.reject(new Error("no such name"))
        : Promise.resolve(addresses),
  ).then(() => undefined, (error: unknown) => error);
  if (error === undefined) return undefined;
  if (!(error instanceof ModelCallError)) throw error;
  assertEquals([error.failure, error.free], ["rejected", true]);
  return error.message;
};

const REFUSED = [
  "169.254.169.254",
  "169.254.0.1",
  "100.100.100.200",
  "168.63.129.16",
  "192.0.0.192",
  "0.0.0.0",
  "::",
  "fe80::1",
  "febf::1",
  "fd00:ec2::254",
  "::ffff:169.254.169.254",
  "::ffff:0.0.0.0",
  "::ffff:100.100.100.200",
  "64:ff9b::a9fe:a9fe",
  "64:ff9b::100.100.100.200",
  "64:ff9b::0.0.0.0",
  "64:ff9b:1::1.2.3.4",
  "64:ff9b:1:ffff::1",
];
const PRIVATE = [
  "127.0.0.1",
  "10.1.2.3",
  "172.16.0.1",
  "172.31.255.255",
  "192.168.1.1",
  "100.64.0.1",
  "::1",
  "fd12:3456::1",
  "::ffff:10.0.0.1",
];
const PUBLIC = [
  "1.1.1.1",
  "169.253.0.1",
  "169.255.0.1",
  "172.32.0.1",
  "192.169.0.1",
  "100.128.0.1",
  "168.63.129.17",
  "2606:4700::1111",
  "64:ff9c::1",
  "64:ff9b::1.1.1.1",
  // private to the network that translates it, which may be anybody's
  "64:ff9b::10.0.0.1",
  "::ffff:1.1.1.1",
];

const urlOf = (address: string) =>
  `http://${address.includes(":") ? `[${address}]` : address}/v1`;

Deno.test("addresses: what no model may have is refused as written and by name", async () => {
  for (const reach of ["anywhere", "private"] as const) {
    for (const address of REFUSED) {
      assertEquals(
        addressProblem(urlOf(address), reach) !== undefined,
        true,
        address,
      );
      assertEquals(
        await problem(urlOf(address), reach) !== undefined,
        true,
        address,
      );
      // one of several is enough
      assertEquals(
        await problem("https://a.example/v1", reach, ["10.0.0.1", address]) !==
          undefined,
        true,
        address,
      );
    }
  }
  // a lookup adds the interface
  assertEquals(
    await problem("http://a.example", "anywhere", ["fe80::1%en0"]) !==
      undefined,
    true,
  );
  // other ways to write 0.0.0.0 and 169.254.169.254
  for (
    const host of [
      "0",
      "0x0",
      "2852039166",
      "0xa9fea9fe",
      "0251.0376.0251.0376",
    ]
  ) {
    assertEquals(
      addressProblem(`http://${host}/v1`, "anywhere") !== undefined,
      true,
      host,
    );
  }
});

Deno.test("addresses: a link-local one is refused as that, not as a cloud's", async () => {
  for (
    const said of [
      addressProblem("http://[fe80::1]/v1", "anywhere"),
      await problem("http://a.example", "private", ["fe80::1%en0"]),
    ]
  ) {
    assert(said?.includes("link-local") && !said.includes("cloud"), said);
  }
  const cloud = addressProblem("http://169.254.169.254/v1", "anywhere");
  assert(cloud?.includes("cloud"), cloud);
});

Deno.test("addresses: any other may be used, and a free model's only near by", async () => {
  for (const address of [...PRIVATE, ...PUBLIC]) {
    const near = PRIVATE.includes(address);
    for (const reach of ["anywhere", "private"] as const) {
      const right = near || reach === "anywhere";
      assertEquals(
        addressProblem(urlOf(address), reach) === undefined,
        right,
        `${address} ${reach}`,
      );
      assertEquals(
        await problem("http://a.example", reach, [address]) === undefined,
        right,
        `${address} ${reach} by name`,
      );
    }
  }
});

Deno.test("addresses: a name that can't be looked up may be a proxy's, but never a free model's", async () => {
  assertEquals(await problem("https://a.example", "anywhere"), undefined);
  assertEquals(
    (await problem("https://a.example", "private"))?.includes("looked up"),
    true,
  );
  assertEquals(addressProblem("https://a.example", "private"), undefined);
  await assertRejects(
    () =>
      checkAddress(
        "https://a.example",
        "private",
        () => Promise.resolve(["8.8.8.8"]),
      ),
    ModelCallError,
    "must be on this machine or a private network",
  );
});

Deno.test("addresses: this machine is known by three names", () => {
  for (const host of ["localhost", "127.0.0.1", "[::1]", "LOCALHOST."]) {
    assertEquals(isThisMachine(`http://${host}:1/v1`), true, host);
  }
  for (const host of ["localhost.example.com", "127.0.0.2", "0.0.0.0"]) {
    assertEquals(isThisMachine(`http://${host}:1/v1`), false, host);
  }
});
