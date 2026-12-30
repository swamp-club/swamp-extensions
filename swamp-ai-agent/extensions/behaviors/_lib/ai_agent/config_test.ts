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

import { assertEquals, assertStringIncludes } from "jsr:@std/assert@1.0.19";
import { settingsProblems, SettingsSchema } from "./config.ts";

const PRICE = {
  inputUsdPerMillion: 1,
  outputUsdPerMillion: 2,
  cacheWriteUsdPerMillion: 1,
};
const GATEWAY = { provider: "gateway", id: "anthropic/m", apiKey: "SECRETK" };
const COMPATIBLE = {
  provider: "openai-compatible",
  id: "m",
  baseURL: "https://a.example/v1",
};
const LOCAL = {
  ...COMPATIBLE,
  baseURL: "http://localhost:11434/v1",
  price: "free",
  maxOutputTokens: 4000,
};

/** where it is wrong and why, or nothing */
function wrong(model: Record<string, unknown>): string {
  const read = SettingsSchema.safeParse({ model, instructions: "I" });
  const said = read.success
    ? settingsProblems(read.data).join("\n")
    : read.error.issues.map(({ path, message }) =>
      `${path.join(".")} ${message}`
    ).join("\n");
  assertEquals(said.includes("SECRET"), false, "it quotes no secret");
  return said;
}

const assertWrong = (model: Record<string, unknown>, ...parts: string[]) => {
  for (const part of parts) assertStringIncludes(wrong(model), part);
};

Deno.test("model settings: the README's kinds of agent are taken as they are", () => {
  for (
    const model of [
      GATEWAY,
      { ...GATEWAY, price: PRICE, gatewayProviders: ["bedrock", "vertex"] },
      { ...GATEWAY, id: "openai/m", effort: "low" },
      { ...COMPATIBLE, apiKey: "K", price: PRICE, maxOutputTokens: 1 },
      { ...COMPATIBLE, price: PRICE, headers: { "X-Team": "SECRET a" } },
      {
        ...COMPATIBLE,
        baseURL: "http://vllm.internal/v1",
        allowHttp: true,
        price: PRICE,
      },
      LOCAL,
      { ...LOCAL, baseURL: "http://192.168.1.5/v1", allowHttp: true },
      { ...COMPATIBLE, baseURL: "http://127.0.0.1:4000", apiKey: "K" },
    ]
  ) assertEquals(wrong(model), "", JSON.stringify(model));
  // and nothing is filled in, or an older version would refuse every agent
  assertEquals(
    SettingsSchema.parse({ model: GATEWAY, instructions: "I" }).model,
    GATEWAY as never,
  );
});

Deno.test("model settings: a key is needed everywhere but at an address of one's own", () => {
  for (const provider of ["anthropic", "openai", "gateway"]) {
    assertWrong({ provider, id: "m" }, "model.apiKey is needed");
  }
  for (const apiKey of [" ", "\t\n"]) {
    assertWrong({ ...GATEWAY, apiKey }, "model.apiKey is blank");
    assertWrong({ ...COMPATIBLE, apiKey }, "model.apiKey is blank");
  }
  assertWrong({ ...COMPATIBLE, baseURL: undefined }, "model.baseURL is needed");
});

Deno.test("model settings: each is only for the providers it has a meaning for", () => {
  for (const provider of ["anthropic", "openai"]) {
    const model = { provider, id: "m", apiKey: "K" };
    assertWrong({ ...model, price: PRICE }, "model.price is not for");
    assertWrong({ ...model, price: "free" }, "model.price is not for");
    assertWrong(
      { ...model, headers: { a: "SECRET" } },
      "model.headers is only",
    );
    assertWrong({ ...model, allowHttp: true }, "model.allowHttp is only");
    assertWrong(
      { ...model, gatewayProviders: ["a"] },
      "model.gatewayProviders is only",
    );
  }
  assertWrong({ ...GATEWAY, headers: { a: "b" } }, "model.headers is only");
  assertWrong({ ...GATEWAY, allowHttp: true }, "model.allowHttp is only");
  assertWrong({ ...GATEWAY, effort: "low" }, "provider: anthropic");
  assertWrong(
    { ...GATEWAY, gatewayProviders: ["bedrock"] },
    "model.price is needed with gatewayProviders",
  );
});

Deno.test("model settings: prices are for a million tokens, and cache writes must be said", () => {
  const priced = (over: Record<string, unknown>) => ({
    ...COMPATIBLE,
    price: { ...PRICE, ...over },
  });
  for (
    const name of [
      "inputUsdPerMillion",
      "outputUsdPerMillion",
      "cacheWriteUsdPerMillion",
    ]
  ) {
    for (const cost of [0, -1, 0.000003, 0.009, 1001, NaN, Infinity]) {
      assertWrong(priced({ [name]: cost }), "per million tokens");
    }
    assertEquals(wrong(priced({ [name]: 0.01 })), "");
    assertWrong(priced({ [name]: undefined }), `model.price ${name} `);
  }
  assertWrong(
    priced({ cacheWriteUsdPerMillion: undefined }),
    "charges nothing extra",
    "give the input price",
  );
  assertWrong(priced({ cacheReadUsdPerMillion: 0.0000003 }), "per million");
  assertEquals(wrong(priced({ cacheReadUsdPerMillion: 0.001 })), "");
});

Deno.test("model settings: free is for a model of one's own", () => {
  assertWrong({ ...LOCAL, apiKey: "K" }, "model.price can be free only");
  // a paid server may take its key in one
  assertWrong(
    { ...LOCAL, headers: { "x-api-key": "SECRET" } },
    "model.price can be free only",
  );
  assertWrong({ ...GATEWAY, price: "free" }, "model.price can be free only");
  assertWrong(
    { ...LOCAL, baseURL: "https://8.8.8.8/v1" },
    "must be on this machine or a private network",
  );
  assertWrong({ ...LOCAL, maxOutputTokens: undefined }, "maxOutputTokens");
});

Deno.test("model settings: no secret goes in the clear, and no model is at a cloud's metadata address", () => {
  const far = { ...COMPATIBLE, baseURL: "http://a.example/v1", price: PRICE };
  assertWrong(far, "set allowHttp: true");
  for (const secret of [{ apiKey: "SECRETK" }, { headers: { a: "SECRET" } }]) {
    assertWrong(
      { ...far, allowHttp: true, ...secret },
      "model.allowHttp can't be used with",
    );
  }
  assertWrong({ ...GATEWAY, baseURL: "http://a.example" }, "https address");
  for (
    const baseURL of [
      "http://169.254.169.254/v1",
      "https://[::ffff:169.254.169.254]/v1",
      "http://0/v1",
    ]
  ) {
    assertWrong({ ...COMPATIBLE, baseURL, allowHttp: true }, "metadata");
    assertWrong({ ...GATEWAY, baseURL }, "model.baseURL");
  }
});

Deno.test("model settings: headers can't take the place of the request's own", () => {
  for (
    const name of [
      "Authorization",
      "HOST",
      "cookie",
      "Metadata",
      "metadata-Flavor",
      "X-aws-ec2-Metadata-Token",
      "Content-Type",
      "User-Agent",
    ]
  ) {
    assertWrong(
      { ...COMPATIBLE, headers: { [name]: "SECRET" } },
      `can't set ${name}`,
    );
  }
  for (const name of ["", "a b", "a:b", "a\nb"]) {
    assertWrong(
      { ...COMPATIBLE, headers: { [name]: "x" } },
      "has a name that is not one",
    );
  }
  for (const value of ["", "SECRET\nHost: b", " SECRET", "SECRET\u00e9"]) {
    assertWrong({ ...COMPATIBLE, headers: { a: value } }, "can't have");
  }
});

Deno.test("model settings: how much answers vary has limits, and Claude's is lower", () => {
  const CLAUDE = { provider: "anthropic", id: "m", apiKey: "SECRETK" };
  const right = (model: Record<string, unknown>) =>
    settingsProblems(SettingsSchema.parse({ model, instructions: "I" }));
  for (
    const base of [COMPATIBLE, GATEWAY, CLAUDE, {
      ...CLAUDE,
      provider: "openai",
    }]
  ) {
    for (
      const over of [
        { temperature: 0, topP: 0.01, seed: 0 },
        { temperature: 1, topP: 1, seed: 2_147_483_647 },
      ]
    ) assertEquals(right({ ...base, ...over }), []);
    assertWrong({ ...base, temperature: -0.1 }, "temperature");
    assertWrong({ ...base, temperature: 2.1 }, "temperature");
    assertWrong({ ...base, topP: 0 }, "topP");
    assertWrong({ ...base, topP: 1.1 }, "topP");
    for (const seed of [-1, 1.5, 2_147_483_648]) {
      assertWrong({ ...base, seed }, "seed");
    }
  }
  assertEquals(right({ ...COMPATIBLE, temperature: 2 }), []);
  assertWrong({ ...CLAUDE, temperature: 1.1 }, "temperature can be at most 1");
});
