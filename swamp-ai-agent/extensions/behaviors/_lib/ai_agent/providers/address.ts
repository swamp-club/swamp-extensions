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

import { lookup as dnsLookup } from "node:dns/promises";
import { ModelCallError } from "../provider.ts";

/** every address of a name, as text */
export type Lookup = (name: string) => Promise<readonly string[]>;

const lookupAll: Lookup = async (name) =>
  (await dnsLookup(name, { all: true })).map(({ address }) => address);

/** `free` is said to cost nothing, so it may not be somebody else's server */
export type Reach = "anywhere" | "private";

type Range = readonly [address: string, bits: number];

/** what hands out a cloud machine's own credentials, and other names for this machine */
const REFUSED: readonly Range[] = [
  ["169.254.0.0", 16],
  ["100.100.100.200", 32],
  ["168.63.129.16", 32],
  ["192.0.0.192", 32],
  ["0.0.0.0", 32],
  ["fd00:ec2::254", 128],
  ["::", 128],
  // IPv4 addresses in a form of the network's own, so which can't be told
  ["64:ff9b:1::", 48],
];

const LINK_LOCAL: readonly Range[] = [["fe80::", 10]];

const PRIVATE: readonly Range[] = [
  ["127.0.0.0", 8],
  ["10.0.0.0", 8],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
  // shared address space, which private networks such as Tailscale use
  ["100.64.0.0", 10],
  ["::1", 128],
  ["fc00::", 7],
];

/** an IPv4 address inside IPv6, which is the address it holds */
const MAPPED = "0".repeat(80) + "1".repeat(16);

const bitsOf = (numbers: readonly number[], size: number) =>
  numbers.map((n) => n.toString(2).padStart(size, "0")).join("");

/** 32 or 128 bits; undefined for a name */
function addressBits(text: string): string | undefined {
  const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(text);
  if (v4 !== null) return bitsOf(v4.slice(1).map(Number), 8);
  // without the interface that a lookup may add
  const url = `http://[${text.replace(/%.*$/, "")}]`;
  if (!text.includes(":") || !URL.canParse(url)) return undefined;
  const [head, tail] = new URL(url).hostname.slice(1, -1).split("::")
    .map((side) =>
      side.split(":").filter((part) => part !== "")
        .map((part) => parseInt(part, 16))
    );
  const zeros = tail === undefined ? 0 : 8 - head.length - tail.length;
  const bits = bitsOf(
    [...head, ...Array<number>(zeros).fill(0), ...tail ?? []],
    16,
  );
  return bits.startsWith(MAPPED) ? bits.slice(MAPPED.length) : bits;
}

const isIn = (ranges: readonly Range[], bits: string) =>
  ranges.some(([start, length]) => {
    const range = addressBits(start)!;
    return range.length === bits.length &&
      range.slice(0, length) === bits.slice(0, length);
  });

/** what a network with only IPv6 puts before the IPv4 address it goes on to */
const TRANSLATED = addressBits("64:ff9b::")!.slice(0, 96);

/** a URL's host, as an address without brackets or as a name */
const hostOf = (url: string) =>
  new URL(url).hostname.replace(/^\[(.*)\]$/, "$1").replace(/\.$/, "");

const isAddress = (host: string) => addressBits(host) !== undefined;

export const isThisMachine = (url: string) =>
  ["127.0.0.1", "::1", "localhost"].includes(hostOf(url));

/** what is wrong with an address as it is written, before any name is looked up */
export function addressProblem(url: string, reach: Reach): string | undefined {
  const host = hostOf(url);
  return isAddress(host) ? problemOf(host, reach) : undefined;
}

function problemOf(address: string, reach: Reach): string | undefined {
  const bits = addressBits(address);
  if (bits === undefined) return undefined;
  if (isIn(LINK_LOCAL, bits)) {
    return "is a link-local one, which can't be used. Give another address of that machine";
  }
  if (
    isIn(REFUSED, bits) ||
    bits.startsWith(TRANSLATED) && isIn(REFUSED, bits.slice(96))
  ) {
    return "is one that no model may have, such as a cloud's metadata service";
  }
  return reach === "private" && !isIn(PRIVATE, bits)
    ? "must be on this machine or a private network when the price is free"
    : undefined;
}

/**
 * Guards against a mistake in the settings. It does not stop a name that
 * changes its address between this and the request
 */
export async function checkAddress(
  url: string,
  reach: Reach,
  lookup: Lookup = lookupAll,
): Promise<void> {
  const host = hostOf(url);
  // a proxy may know a name that this machine does not
  const found = isAddress(host)
    ? [host]
    : await lookup(host).catch(() => [] as string[]);
  const problem = found.length === 0 && reach === "private"
    ? "could not be looked up, and a free model must be on this machine or a private network"
    : found.map((address) => problemOf(address, reach)).find((one) =>
      one !== undefined
    );
  if (problem !== undefined) {
    throw new ModelCallError("rejected", `The model's address ${problem}`, {
      free: true,
    });
  }
}
