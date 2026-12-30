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

import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  type Access,
  feed,
  filesWith,
  type Result,
  type Values,
  withRepo,
} from "./harness.ts";

const ROUTER_KEY = "made-up-router-key-Wm4";
const TEAM = "made-up-team-Hx9";
const GATEWAY_KEY = "made-up-gateway-key-Rt2";
const ECHO = "made-up-echo-Lk3";
const LISTED = "anthropic/claude-test-1";
const PRICE = {
  "model.price.inputUsdPerMillion": 1,
  "model.price.outputUsdPerMillion": 100,
  "model.price.cacheWriteUsdPerMillion": 1,
};
const LIST = {
  data: [{
    id: LISTED,
    type: "language",
    tags: ["tool-use"],
    max_tokens: 8000,
    pricing: { input: "0.000003", output: "0.000015" },
  }],
};

interface Seen {
  /** as it is on the request's first line: a proxy gets a whole address */
  readonly url: string;
  readonly headers: Record<string, string>;
  readonly body: string;
}

/** a gateway, a router and a price list in one, that looks one host up and then answers */
class Router implements AsyncDisposable {
  readonly seen: Seen[] = [];
  readonly #server = Deno.serve(
    { port: 0, hostname: "127.0.0.1", onListen: () => {} },
    async (request) => {
      const { pathname, origin } = new URL(request.url);
      const body = await request.text();
      if (pathname === "/list") return Response.json(LIST);
      if (pathname === "/v1/chat/completions" && body.includes('"seed":7')) {
        return Response.json({ error: { message: `No seed ${ECHO}` } }, {
          status: 400,
        });
      }
      if (pathname === "/moved/chat/completions") {
        return new Response(null, {
          status: 307,
          headers: { location: `${origin}/v1/chat/completions` },
        });
      }
      this.seen.push({
        url: request.url,
        headers: Object.fromEntries(request.headers),
        body,
      });
      const looked = body.includes("MARK-7");
      return Response.json(
        pathname.endsWith("/language-model")
          ? {
            content: [
              looked ? { type: "text", text: "It is up." } : {
                type: "tool-call",
                toolCallId: "t1",
                toolName: "look",
                input: '{"host":"a"}',
              },
            ],
            finishReason: { unified: looked ? "stop" : "tool-calls" },
            usage: {
              inputTokens: { total: 100, cacheWrite: 0 },
              outputTokens: { total: 10 },
            },
            providerMetadata: {
              gateway: { routing: { finalProvider: "anthropic" } },
            },
          }
          : {
            choices: [{
              message: looked ? { role: "assistant", content: "It is up." } : {
                role: "assistant",
                content: null,
                tool_calls: [{
                  id: "t1",
                  type: "function",
                  function: { name: "look", arguments: '{"host":"a"}' },
                }],
              },
              finish_reason: looked ? "stop" : "tool_calls",
            }],
            usage: {
              prompt_tokens: 1000,
              completion_tokens: 10,
              prompt_tokens_details: { cache_write_tokens: 0 },
            },
          },
      );
    },
  );

  get url(): string {
    return `http://127.0.0.1:${this.#server.addr.port}`;
  }

  async [Symbol.asyncDispose](): Promise<void> {
    await this.#server.shutdown();
  }
}

/** an agent with one tool, on this model */
async function agent(
  repo: Access,
  router: Router,
  name: string,
  model: Values,
): Promise<void> {
  await repo.create("@swamp/swamp-ai-agent", name, {
    instructions: "Answer from what the tools return.",
    tools: [{ name: "look", behavior: "web", method: "look_up" }],
    "model.priceList": `${router.url}/list`,
    ...model,
  });
}

async function withRouter(
  test: (repo: Access, router: Router) => Promise<void>,
): Promise<void> {
  await using router = new Router();
  await withRepo(async (repo) => {
    await repo.create("@probe/web", "web", { mark: "MARK-7" });
    for (
      const [name, secret] of [
        ["router-key", ROUTER_KEY],
        ["team", TEAM],
        ["gateway-key", GATEWAY_KEY],
      ]
    ) await feed(repo.dir, secret, "vault", "put", "default", name);
    await test(repo, router);
  });
}

/** the saved records of an agent's questions */
async function answersOf(repo: Access, name: string): Promise<Values[]> {
  const text = await repo.must(
    ...["data", "query", `modelName == "${name}" && specName == "answer"`],
    ...["--select", "attributes", "--json"],
  );
  return JSON.parse(text.slice(0, text.lastIndexOf("}") + 1)).results;
}

const from = (secret: string) => `\${{ vault.get("default", "${secret}") }}`;
const assertSecret = async (repo: Access, results: Result[]) => {
  const secrets = [ROUTER_KEY, TEAM, GATEWAY_KEY];
  assertEquals(
    await filesWith(repo.dir, ...secrets, ...secrets.map((one) => btoa(one))),
    [],
  );
  for (const { output } of results) {
    for (const secret of secrets) assert(!output.includes(secret), output);
  }
};

Deno.test("a router's agent answers with its tools, and its key and headers stay secret", async () => {
  await withRouter(async (repo, router) => {
    await agent(repo, router, "routed", {
      "model.provider": "openai-compatible",
      "model.id": "some-maker/some-model",
      "model.baseURL": `${router.url}/v1`,
      "model.apiKey": from("router-key"),
      "model.headers": { "x-team": from("team") },
      "model.maxOutputTokens": 4000,
      ...PRICE,
    });
    const said = await repo.ask("routed", "Is a up?");
    assert(said.ok, said.output);
    assertStringIncludes(said.output, "It is up.");
    assertEquals(
      router.seen.map(({ headers }) => [
        headers.authorization,
        headers["x-team"],
      ]),
      Array(2).fill([`Bearer ${ROUTER_KEY}`, TEAM]),
    );
    const [answer] = await answersOf(repo, "routed");
    assertEquals(
      [answer.costUsd, answer.priceFrom, answer.servedBy, answer.estimated],
      [0.004, "setting", "127.0.0.1", false],
    );

    // a redirect is not followed, with the key or without it
    await agent(repo, router, "moved", {
      "model.provider": "openai-compatible",
      "model.id": "m",
      "model.baseURL": `${router.url}/moved`,
      "model.apiKey": from("router-key"),
      "model.maxOutputTokens": 4000,
      ...PRICE,
    });
    const before = router.seen.length;
    const moved = await repo.ask("moved", "Q");
    assertEquals([moved.ok, router.seen.length], [false, before]);

    await assertSecret(repo, [
      said,
      moved,
      await repo.swamp("behavior", "get", "routed", "--json"),
      await repo.swamp("behavior", "get", "routed"),
    ]);
  });
});

Deno.test("the gateway's agent sends nothing of the machine it runs on", async () => {
  await withRouter(async (repo, router) => {
    await agent(repo, router, "gated", {
      "model.provider": "gateway",
      "model.id": LISTED,
      "model.baseURL": `${router.url}/v4/ai`,
      "model.apiKey": from("gateway-key"),
    });
    const machine = repo.having({
      VERCEL: "1",
      VERCEL_ENV: "MACHINE-env",
      VERCEL_REGION: "MACHINE-region",
      VERCEL_PROJECT_ID: "MACHINE-project",
      VERCEL_DEPLOYMENT_ID: "MACHINE-deployment",
      VERCEL_OIDC_TOKEN: "MACHINE-token",
      AI_GATEWAY_API_KEY: "MACHINE-key",
    });
    const said = await machine.ask("gated", "Is a up?");
    assert(said.ok, said.output);
    assertEquals(router.seen.length, 2);
    for (const { headers, body } of router.seen) {
      assertEquals(headers.authorization, `Bearer ${GATEWAY_KEY}`);
      assertEquals(JSON.stringify([headers, body]).includes("MACHINE"), false);
      assertEquals(
        Object.keys(headers).filter((name) => /^(ai-|x-)/.test(name)).sort(),
        [
          "ai-gateway-auth-method",
          "ai-gateway-protocol-version",
          "ai-language-model-id",
          "ai-language-model-specification-version",
          "ai-language-model-streaming",
        ],
      );
    }
    const [answer] = await answersOf(repo, "gated");
    assertEquals([answer.costUsd, answer.priceFrom, answer.servedBy], [
      0.0009,
      "list",
      "127.0.0.1 (anthropic)",
    ]);
    await assertSecret(repo, [said]);
  });
});

Deno.test("a free model of one's own needs no key and no price list", async () => {
  await withRouter(async (repo, router) => {
    await agent(repo, router, "own", {
      "model.provider": "openai-compatible",
      "model.id": "some-model",
      "model.baseURL": `${router.url}/v1`,
      "model.priceList": "http://127.0.0.1:1/none",
      "model.price": "free",
      "model.maxOutputTokens": 4000,
    });
    const said = await repo.ask("own", "Is a up?");
    assert(said.ok, said.output);
    assertEquals(
      router.seen.some(({ headers }) => "authorization" in headers),
      false,
    );
    const [answer] = await answersOf(repo, "own");
    assertEquals([answer.costUsd, answer.priceFrom], [0, "free"]);
  });
});

Deno.test("settings that can't be right are refused before anybody asks, with what to do", async () => {
  await withRouter(async (repo, router) => {
    let tried = 0;
    const model = {
      "model.provider": "openai-compatible",
      "model.id": "m",
      "model.baseURL": "https://router.example/v1",
      "model.maxOutputTokens": 4000,
    };
    for (
      const [over, says] of [
        [
          { ...PRICE, "model.price.inputUsdPerMillion": 0.000001 },
          "per million tokens",
        ],
        [
          {
            "model.price.inputUsdPerMillion": 1,
            "model.price.outputUsdPerMillion": 1,
          },
          "give the input price",
        ],
        [
          { ...PRICE, "model.baseURL": "http://169.254.169.254/v1" },
          "metadata",
        ],
        [
          { ...PRICE, "model.headers": { Authorization: from("team") } },
          "can't set Authorization",
        ],
        // one that has nothing to do with these providers
        [{ ...PRICE, "limits.costUsd": -1 }, "limits.costUsd: Too small"],
        [
          {
            "model.provider": "gateway",
            "model.apiKey": from("gateway-key"),
            "model.effort": "low",
          },
          "provider: anthropic",
        ],
      ] as [Values, string][]
    ) {
      const name = `wrong-${tried++}`;
      const refused = await agent(repo, router, name, { ...model, ...over })
        .then(() => undefined, (error: Error) => error.message);
      if (refused !== undefined) {
        assertStringIncludes(refused, says);
        continue;
      }
      // what swamp can't check before the vault is read, or one by one
      const results = await Promise.all([
        repo.ask(name, "Q"),
        repo.swamp("behavior", "validate", name),
      ]);
      for (const { ok, output } of results) {
        assertEquals(ok, false, output);
        assertStringIncludes(output, says);
      }
    }
    assertEquals(router.seen, []);
  });
});

Deno.test("a proxy in the environment gets the requests, as it does for all of swamp", async () => {
  await using proxy = new Router();
  await withRouter(async (repo, router) => {
    await agent(repo, router, "routed", {
      "model.provider": "openai-compatible",
      "model.id": "some-model",
      "model.baseURL": `${router.url}/v1`,
      "model.apiKey": from("router-key"),
      "model.maxOutputTokens": 4000,
      ...PRICE,
    });
    const proxied = { HTTP_PROXY: proxy.url, HTTPS_PROXY: proxy.url };
    const said = await repo.having(proxied).ask("routed", "Is a up?");
    assert(said.ok, said.output);
    // even those for this machine
    const asked = ({ url, body }: Seen) => [url, body.includes("Is a up?")];
    const own = [`${router.url}/v1/chat/completions`, true];
    assertEquals([proxy.seen.map(asked), router.seen], [[own, own], []]);
    const direct = await repo.having({ ...proxied, NO_PROXY: "127.0.0.1" })
      .ask("routed", "Is a up again?");
    assert(direct.ok, direct.output);
    assertEquals([proxy.seen.length, router.seen.length], [2, 2]);
  });
});

Deno.test("settings for how much answers vary: a refused one is left out, and the record says so", async () => {
  await withRouter(async (repo, router) => {
    await agent(repo, router, "varied", {
      "model.provider": "openai-compatible",
      "model.id": "some-model",
      "model.baseURL": `${router.url}/v1`,
      "model.price": "free",
      "model.maxOutputTokens": 4000,
      "model.temperature": 0.2,
      "model.topP": 0.9,
      "model.seed": 7,
    });
    const said = await repo.ask("varied", "Is a up?");
    assert(said.ok, said.output);
    assertStringIncludes(said.output, "Not used for all of this answer: seed.");
    const [answer] = await answersOf(repo, "varied");
    assertEquals(
      [answer.sampling, answer.samplingUnused, answer.modelCalls],
      [{ temperature: 0.2, topP: 0.9, seed: 7 }, ["seed"], 3],
    );
    assertEquals(
      router.seen.map(({ body }) => {
        const { temperature, top_p, seed } = JSON.parse(body);
        return [temperature, top_p, seed];
      }),
      Array(2).fill([0.2, 0.9, undefined]),
    );
    // the server's own words
    assert(!said.output.includes(ECHO), said.output);
    assertEquals(await filesWith(repo.dir, ECHO), []);
  });
});
