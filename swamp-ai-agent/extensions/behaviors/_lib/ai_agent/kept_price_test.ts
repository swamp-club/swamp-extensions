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

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { type KeptPriceDeps, termsOf } from "./kept_price.ts";
import type { ListedModel } from "./price_list.ts";

const HOUR = 60 * 60 * 1000;
const START = Date.parse("2026-12-29T00:00:00.000Z");
const PROVIDER = { name: "acme", modelName: (listed: string) => listed };

const at = (input: number): ListedModel => ({
  pricing: { input, output: 10, cacheRead: 1, cacheWrite: 1 },
  maxOutputTokens: 1000,
});

/** one agent's kept record, and the public list as each case sets it */
function agent(listed: ListedModel | "down" | undefined) {
  const state = {
    listed,
    record: null as unknown,
    fetches: 0,
    warnings: [] as string[],
  };
  const ask = async (hours: number, over: Partial<KeptPriceDeps> = {}) => {
    const priced = await termsOf(PROVIDER, "m", {
      load: () => Promise.resolve(state.record),
      save: (record) => {
        state.record = structuredClone(record);
        return Promise.resolve();
      },
      warn: (message) => state.warnings.push(message),
      signal: new AbortController().signal,
      now: () => new Date(START + hours * HOUR),
      fetchCatalog: () => {
        state.fetches++;
        if (state.listed === "down") return Promise.reject(new Error("DOWN"));
        return Promise.resolve(
          new Map([
            ["acme/other", at(99)],
            ...(state.listed === undefined
              ? []
              : [["acme/m", state.listed] as const]),
          ]),
        );
      },
      ...over,
    });
    return priced.ok ? priced.terms.pricing.input : priced.problem;
  };
  return { state, ask };
}

Deno.test("termsOf: reads the list once an hour, and keeps only its own model", async () => {
  const { state, ask } = agent(at(2));
  assertEquals([await ask(0), await ask(1), state.fetches], [2, 2, 1]);
  const { models } = state.record as { models: Record<string, unknown> };
  assertEquals(Object.keys(models), ["acme/m"]);
  state.listed = at(3);
  assertEquals([await ask(1.1), state.fetches], [3, 2]);
});

Deno.test("termsOf: without the list a kept price lasts a day, then three at half as much again", async () => {
  const { state, ask } = agent(at(2));
  await ask(0);
  state.listed = "down";
  assertEquals(
    [await ask(24), await ask(25), await ask(72), await ask(73)],
    [2, 3, 3, "expired"],
  );
  assert(state.warnings.some((w) => w.includes("half as much again")));
});

Deno.test("termsOf: a price that falls counts a day later", async () => {
  const { state, ask } = agent(at(4));
  await ask(0);
  state.listed = at(1);
  assertEquals([await ask(2), await ask(25), await ask(27)], [4, 4, 1]);
});

Deno.test("termsOf: a model that was just listed needs no hour's wait", async () => {
  const { state, ask } = agent(undefined);
  assertEquals(await ask(0), "not_listed");
  state.listed = at(2);
  assertEquals(await ask(0.1), 2);
});

Deno.test("termsOf: no price at all when neither the list nor a kept one can be read", async () => {
  const { state, ask } = agent("down");
  assertEquals(await ask(0), "expired");
  state.record = { formatVersion: 1, odd: true };
  assertEquals(await ask(0), "expired");
  state.listed = at(2);
  assertEquals(await ask(0), 2);
});

Deno.test("termsOf: a copy from the future has no age, and one that can't be kept still counts", async () => {
  const { state, ask } = agent(at(2));
  await ask(5);
  state.listed = "down";
  assertEquals(await ask(0), "expired");
  state.listed = at(2);
  assertEquals(
    await ask(0, { save: () => Promise.reject(new Error("full")) }),
    2,
  );
  assert(state.warnings.some((w) => w.includes("could not be kept")));
});
