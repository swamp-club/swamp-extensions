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
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import {
  assertOutputConformance,
  OutputHost,
  Outside,
} from "../../../../_shared/testing/output_conformance.ts";
import type { LedgerModel } from "../../../../_shared/testing/ledger_host.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model as typed } from "./output_http.ts";

const model = typed as unknown as LedgerModel;

type Handler = (request: Request) => Response | Promise<Response>;

/** Serves on a free port while `test` runs. */
async function serving(
  handler: Handler,
  test: (host: string) => Promise<void>,
): Promise<void> {
  const server = Deno.serve(
    {
      port: 0,
      hostname: "127.0.0.1",
      onListen() {},
      // A reply that breaks off on purpose is no news.
      onError: () => new Response(null, { status: 500 }),
    },
    handler,
  );
  try {
    await test(`127.0.0.1:${server.addr.port}`);
  } finally {
    await server.shutdown();
  }
}

/** A reply that breaks off before it is complete. */
const brokenOff = () =>
  new Response(
    new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('{"id":'));
      },
      pull(controller) {
        controller.error(new Error("broken off"));
      },
    }),
  );

const SETTINGS = {
  allowHttp: true,
  create: {
    method: "POST",
    url: 'secrets.hook + "?wait=true"',
    body: '{"text": content.text, "marker": marker}',
  },
  update: {
    method: "PATCH",
    url: 'secrets.hook + "/" + id',
    body: '{"text": content.text}',
  },
  id: "body.id",
  gone: "status == 404",
  whenUnsure: "resend",
  text: { escape: "*@<`", longest: 100 },
};
const FIND = {
  method: "GET",
  url: 'secrets.hook + "?marker=" + marker',
  found: "body.found",
};
const to = (host: string, more: Record<string, unknown> = {}) => ({
  ...SETTINGS,
  hosts: [host],
  secrets: { hook: `http://${host}/hook-SECRET` },
  ...more,
});

/** An output about to deliver, to a server that answers like this. */
async function ready(
  settings: Record<string, unknown>,
  title = "one",
  content?: Record<string, string>,
): Promise<OutputHost> {
  const host = new OutputHost(
    model,
    settings,
    content && {
      message: { output: { type: typed.type, name: "chat" }, content },
    },
  );
  await host.run("open");
  await host.openItem(title);
  await host.want(title);
  return host;
}

Deno.test("output-http: passes output@1", async () => {
  const outsides = new Map<string, Outside>();
  await serving(async (request) => {
    const url = new URL(request.url);
    const [, key, id] = url.pathname.split("/");
    const outside = outsides.get(key)!;
    const asked = ({ POST: "create", PATCH: "update", GET: "find" } as const)[
      request.method as "POST" | "PATCH" | "GET"
    ];
    const given = asked === "find"
      ? { marker: url.searchParams.get("marker")! }
      : await request.json();
    const reply = await outside.handle(asked, { ...given, id });
    if (reply.isLost) return brokenOff();
    return Response.json(
      asked === "find" ? { found: reply.id ?? null } : { id: reply.id },
      {
        status: reply.status,
        headers: reply.seconds ? { "retry-after": String(reply.seconds) } : {},
      },
    );
  }, async (host) => {
    const own = (outside: Outside, more: Record<string, unknown>) => {
      const key = crypto.randomUUID();
      outsides.set(key, outside);
      return to(host, { secrets: { hook: `http://${host}/${key}` }, ...more });
    };
    // The first settings bring the first outside; the same case, other secret.
    await assertOutputConformance({
      forSecrets: ["secrets"],
      model,
      settings: (outside, whenUnsure) =>
        whenUnsure === "find"
          ? own(outside, { whenUnsure: undefined, find: FIND })
          : own(outside, { whenUnsure }),
      otherSettings: (outside) => own(outside, { timeoutSeconds: 3 }),
      badSettings: [
        {},
        to(host, { hosts: [] }),
        to(host, { whenUnsure: undefined }),
        to(host, { id: "body." }),
        to(host, { id: "nothing.id" }),
        to(host, { create: { ...SETTINGS.create, body: "secrets.hook" } }),
        to(host, { create: { ...SETTINGS.create, url: "id" } }),
        to(host, { timeoutSeconds: 60 }),
        to(host, { token: "abc" }),
      ],
    });
  });
});

Deno.test("output-http: other secrets send nothing, until its owner repins", async () => {
  const asked: string[] = [];
  await serving((request) => {
    asked.push(new URL(request.url).pathname);
    return Response.json({ id: "1" });
  }, async (server) => {
    const own = to(server);
    const host = await ready(own);
    for (
      const secrets of [
        { hook: `http://${server}/hook-THEIRS` },
        { hook: own.secrets.hook, extra: "x" },
        {},
      ]
    ) {
      host.settings = { ...own, secrets };
      const { result, reason } = await host.deliver();
      assertEquals([result, asked], ["refused", []]);
      assert(reason?.includes("not the ones it was opened with"), reason);
      assertEquals(host.note().state, "stuck");
      const error = await assertRejects(() => host.run("open"), Error);
      assertEquals(errorCodeOf(error.message), "already_open");
      await host.outputs.run({
        method: "retry",
        arguments: { purpose: "message" },
      });
    }
    // Changed on purpose, so the owner says so.
    host.settings = { ...own, secrets: { hook: `http://${server}/rotated` } };
    const { secrets: _, ...settings } = own;
    await host.run("repin", { settings });
    assertEquals((await host.deliver()).result, "created");
    assertEquals(asked, ["/rotated"]);
    // The last secret does not work any more either.
    await host.want("two");
    host.settings = own;
    assertEquals((await host.deliver()).result, "refused");
    assertEquals(asked, ["/rotated"]);
    const saved = JSON.stringify([...host.records, ...host.outputs.data]);
    assert(!/SECRET|THEIRS|rotated/.test(saved), "a secret was saved");
  });
});

Deno.test("output-http: a kill while opening leaves no way in for other secrets", async () => {
  await serving(() => Response.json({ id: "1" }), async (server) => {
    // The first record it saves is only there to be compared.
    for (let after = 2; after <= 3; after++) {
      const host = new OutputHost(model, to(server));
      host.killIn(after);
      await assertRejects(() => host.run("open"));
      host.killAfter = Infinity;
      host.isDead = false;
      host.settings = to(server, { secrets: { hook: `http://${server}/x` } });
      await assertRejects(() => host.run("open"), Error, "other secrets");
      host.settings = to(server);
      await host.run("open");
    }
  });
});

Deno.test("output-http: a repin that is cut off sends nothing", async () => {
  let asked = 0;
  await serving(() => {
    asked++;
    return Response.json({ id: "1" });
  }, async (server) => {
    const own = to(server);
    const changed = { ...own, secrets: { hook: `http://${server}/new` } };
    const { secrets: _, ...settings } = own;
    // The first record it saves is only there to be compared.
    for (let after = 2; after <= 3; after++) {
      const host = await ready(own);
      host.settings = changed;
      host.killIn(after);
      await assertRejects(() => host.run("repin", { settings }));
      host.killAfter = Infinity;
      host.isDead = false;
      for (const either of [own, changed]) {
        host.settings = either;
        assertEquals((await host.deliver()).result !== "created", true);
      }
      assertEquals(asked, 0);
      host.settings = changed;
      await host.run("repin", { settings });
      await host.outputs.run({
        method: "retry",
        arguments: { purpose: "message" },
      });
      assertEquals((await host.deliver()).result, "created");
      asked = 0;
    }
  });
});

Deno.test("output-http: text from outside is never markup, wherever it stands", async () => {
  const bodies: Record<string, unknown>[] = [];
  const paths: string[] = [];
  await serving(async (request) => {
    bodies.push(await request.json());
    paths.push(new URL(request.url).pathname);
    return Response.json({ id: "1" });
  }, async (server) => {
    const title = "@everyone *hi* <@1> \u202egnp.exe \u0000end";
    const host = await ready(
      to(server, {
        create: {
          method: "POST",
          url: 'secrets.hook + "/" + content.text',
          body:
            '{"text": "**" + content.text + "**", "deep": content.deep, "keys": content.deep.map(k, k)}',
        },
      }),
      title,
      { text: "item.title", deep: '{"a @b": ["*x*", 1, true, null]}' },
    );
    assertEquals((await host.deliver()).result, "created");
    const safe = "\\@everyone \\*hi\\* \\<\\@1> gnp.exe end";
    assertEquals(bodies, [{
      text: `**${safe}**`,
      deep: { a__b: ["\\*x\\*", 1, true, null] },
      keys: ["a__b"],
    }]);
    assertEquals(paths, [`/hook-SECRET/${encodeURIComponent(safe)}`]);
  });
});

Deno.test("output-http: a long text is cut, and never inside an escape", async () => {
  const texts: string[] = [];
  await serving(async (request) => {
    texts.push((await request.json()).text);
    return Response.json({ id: "1" });
  }, async (server) => {
    for (
      const title of [
        "\\*x",
        "*".repeat(80),
        `a${"*".repeat(80)}`,
        "😀".repeat(80),
      ]
    ) {
      const host = await ready(
        to(server, { text: { escape: "*", longest: 20 } }),
        title,
      );
      assertEquals((await host.deliver()).result, "created");
    }
    assertEquals(texts, [
      // Its own backslash cannot free the star.
      "\\\\\\*x",
      `${"\\*".repeat(9)}…`,
      `a${"\\*".repeat(9)}…`,
      `${"😀".repeat(9)}…`,
    ]);
  });
});

Deno.test("output-http: it sends only where the settings allow", async () => {
  let asked = 0;
  await serving(() => {
    asked++;
    return Response.json({ id: "1" });
  }, async (server) => {
    const refused = async (more: Record<string, unknown>, reason: string) => {
      const host = await ready(to(server, more));
      const delivery = await host.deliver();
      assertEquals(delivery.result, "refused");
      assert(delivery.reason?.includes(reason), delivery.reason);
    };
    await refused({ allowHttp: false }, "must be https");
    const url = (url: string) => ({
      create: { ...SETTINGS.create, url: JSON.stringify(url) },
      update: { ...SETTINGS.update, url: JSON.stringify(url) },
    });
    // Only the content tells where this one leads.
    const late = (url: string) => ({
      create: { ...SETTINGS.create, url: `content.text != "" ? ${url} : ""` },
      update: { ...SETTINGS.update, url: `content.text != "" ? ${url} : ""` },
    });
    await refused(
      late('"https://chat.example.com:8443/x"'),
      'create.url leads to "chat.example.com:8443", which is not in hosts',
    );
    await refused(
      {
        ...late('"https://" + secrets.team + ".example.com/x"'),
        secrets: { team: "TEAM-SECRET" },
      },
      "create.url leads to a host, which is not in hosts",
    );
    await refused({
      hosts: ["example.com"],
      ...url("http://example.com/"),
    }, "must be https");
    await refused(url(`http://a:b@${server}/`), "must not hold a login");
    // The usual port may be named. These tests may not reach this host, so it
    // fails after the hosts were compared, and sends nothing.
    const usual = await ready(
      to(server, { hosts: ["localhost:80"], ...url("http://localhost/") }),
    );
    const { reason } = await usual.deliver();
    assert(reason && !reason.includes("not in hosts"), reason);
    await refused(url("nowhere"), "gives no URL");
    await refused(url("file:///etc/passwd"), "must be https");
    assertEquals(asked, 0);
  });
});

Deno.test("output-http: open and repin refuse hosts that cannot match", async () => {
  const opened = async (hosts: string[], hook: string) => {
    const settings = to("example.com", { hosts, secrets: { hook } });
    const host = new OutputHost(model, settings);
    const { secrets: _, ...own } = settings;
    const message = (run: Promise<unknown>) =>
      run.then(() => "", (error: Error) => error.message);
    const open = await message(host.run("open"));
    const repin = await message(host.run("repin", { settings: own }));
    assertEquals(open, repin);
    return open;
  };
  const hook = "https://example.com/hook";
  for (
    const [host, url] of [
      ["example.com", hook],
      ["example.com:443", hook],
      ["example.com", "https://example.com:443/hook"],
      ["example.com:8443", "https://example.com:8443/hook"],
    ]
  ) assertEquals(await opened([host], url), "", host);

  for (
    const [host, why] of [
      ["256.1.1.1", "no URL can have it"],
      ["example.com:99999", "no URL can have it"],
      ["example..com", "no URL can have it"],
      [".example.com", "no URL can have it"],
      ["127.1", 'a URL has it as "127.0.0.1"'],
    ]
  ) {
    assertStringIncludes(
      await opened(["example.com", host], hook),
      `"${host}" in hosts can never match, since ${why}`,
    );
  }
  assertStringIncludes(
    await opened(["example.com"], "https://example.com:8443/hook"),
    'create.url leads to "example.com:8443", which is not in hosts',
  );
});

Deno.test("output-http: with person, only an attempt without the target's answer needs one", async () => {
  let reply: Handler = () => Response.json({ id: "1" });
  let asked = 0;
  await serving((request) => {
    asked++;
    return reply(request);
  }, async (server) => {
    const twice = async (answer: Handler) => {
      asked = 0;
      reply = answer;
      const host = await ready(
        to(server, { whenUnsure: "person", timeoutSeconds: 0.3 }),
      );
      await host.deliver();
      assertEquals(host.note().state, "behind");
      reply = () => Response.json({ id: "1" });
      host.wait();
      const { result, reason } = await host.deliver();
      return { result, reason, asked, state: host.note().state };
    };
    const status = (status: number) => () => new Response(null, { status });
    for (const answered of [500, 503, 408]) {
      assertEquals(await twice(status(answered)), {
        result: "created",
        reason: undefined,
        asked: 2,
        state: "delivered",
      }, String(answered));
    }
    const unsure: [Handler, string][] = [
      ...[502, 504, 520, 524].map((
        code,
      ): [Handler, string] => [status(code), `create: status ${code}`]),
      [brokenOff, "create: the reply was cut off"],
      [async () => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return new Response();
      }, "create: no reply within 0.3 seconds"],
    ];
    for (const [answer, why] of unsure) {
      const { reason, ...rest } = await twice(answer);
      assertEquals(rest, { result: "refused", asked: 1, state: "stuck" }, why);
      assertStringIncludes(String(reason), `${why}, so there may be an object`);
    }
  });
});

Deno.test("output-http: a redirect is not followed", async () => {
  const paths: string[] = [];
  await serving((request) => {
    const { pathname } = new URL(request.url);
    paths.push(pathname);
    return pathname === "/elsewhere"
      ? Response.json({ id: "1" })
      : new Response(null, {
        status: 307,
        headers: { location: "/elsewhere" },
      });
  }, async (server) => {
    const host = await ready(to(server));
    const { result, reason } = await host.deliver();
    assertEquals([result, reason], ["refused", "create: status 307"]);
    assertEquals(paths, ["/hook-SECRET"]);
  });
});

Deno.test("output-http: how each reply is taken", async () => {
  let reply: Handler = () => Response.json({ id: "1" });
  await serving((request) => reply(request), async (server) => {
    const first = async (
      answer: Handler,
      more = {},
    ): Promise<Record<string, unknown>> => {
      reply = answer;
      const host = await ready(to(server, { timeoutSeconds: 0.3, ...more }));
      const { result, reason } = await host.deliver();
      const { state, unsure, nextAt } = host.note();
      const wait = nextAt
        ? Math.round((+new Date(String(nextAt)) - Date.now()) / 1000)
        : null;
      return { result, reason, state, unsure, wait };
    };
    const later = { result: "failed", state: "behind" };
    const over = { result: "refused", state: "stuck", wait: null };
    const status = (status: number, headers = {}, body: unknown = {}) => () =>
      Response.json(body, { status, headers });

    assertEquals(await first(status(500)), {
      ...later,
      reason: "create: status 500",
      unsure: true,
      wait: 60,
    });
    assertEquals(await first(status(401, {}, { message: "bad" })), {
      ...over,
      reason: "create: status 401",
      unsure: false,
    });
    assertEquals(
      await first(status(400, {}, { message: "too long" }), {
        reason: "body.message",
      }),
      { ...over, reason: "create: status 400, too long", unsure: false },
    );
    // A bad reply where the settings expect more says no less.
    assertEquals(
      (await first(status(400), { reason: "body.message" })).reason,
      "create: status 400",
    );
    const limited = { ...later, reason: "create: status 429", unsure: false };
    assertEquals(await first(status(429, { "retry-after": "90" })), {
      ...limited,
      wait: 90,
    });
    assertEquals(
      await first(status(429, {}, { retry_after: 64.6 }), {
        retryAfter: "body.retry_after",
      }),
      { ...limited, wait: 65 },
    );
    assertEquals(
      (await first(
        status(429, {
          "retry-after": new Date(Date.now() + 120_000).toUTCString(),
        }),
      )).wait as number > 110,
      true,
    );
    for (const bad of ["-5", "soon", ""]) {
      assertEquals(await first(status(429, { "retry-after": bad })), {
        ...limited,
        wait: 60,
      });
    }
    assertEquals(await first(status(429, { "retry-after": "99999999" })), {
      ...limited,
      wait: 86_400,
    });
    assertEquals(
      await first(() => new Response("<html>made</html>")),
      {
        ...over,
        reason: "the target made an object and its answer has no id",
        unsure: true,
      },
    );
    assertEquals(await first(brokenOff), {
      ...later,
      reason: "create: the reply was cut off",
      unsure: true,
      wait: 60,
    });
    assertEquals(
      await first(() => new Response("x".repeat(1_100_000))),
      {
        ...later,
        reason: "create: the reply was cut off",
        unsure: true,
        wait: 60,
      },
    );
    assertEquals(
      await first(async () => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return Response.json({ id: "1" });
      }),
      {
        ...later,
        reason: "create: no reply within 0.3 seconds",
        unsure: true,
        wait: 60,
      },
    );
  });
});

Deno.test("output-http: a target that cannot be reached got nothing", async () => {
  const free = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const { port } = free.addr;
  free.close();
  const host = await ready(
    to(`127.0.0.1:${port}`, { whenUnsure: "person" }),
  );
  const { result, reason } = await host.deliver();
  assertEquals([result, reason], [
    "failed",
    "create: the target cannot be reached",
  ]);
  assertEquals([host.note().state, host.note().unsure], ["behind", false]);
  // So nobody is asked when it comes back.
  host.wait();
  assertEquals((await host.deliver()).result, "failed");
});

Deno.test("output-http: an answer to find that cannot be read makes nothing", async () => {
  const asked: string[] = [];
  let found: unknown = { found: null };
  await serving((request) => {
    asked.push(request.method);
    return request.method === "GET" ? Response.json(found) : brokenOff();
  }, async (server) => {
    for (const bad of [{}, { found: "" }, { found: ["1"] }, "text"]) {
      const from = async () =>
        await ready(to(server, { whenUnsure: undefined, find: FIND }));
      found = { found: null };
      asked.length = 0;
      const host = await from();
      await host.deliver();
      found = bad;
      host.wait();
      assertEquals((await host.deliver()).result, "refused");
      assertEquals([asked, host.note().unsure], [["GET", "POST", "GET"], true]);
      // Nor does it the first time, when there is nothing to be unsure about.
      asked.length = 0;
      const first = await from();
      assertEquals((await first.deliver()).result, "refused");
      assertEquals([asked, first.note().unsure], [["GET"], false]);
    }
  });
});

Deno.test("output-http: one limit holds back every item for a while", async () => {
  let asked = 0;
  await serving(() => {
    asked++;
    return Response.json({}, { status: 429, headers: { "retry-after": "60" } });
  }, async (server) => {
    const host = await ready(to(server), "one", { text: "item.title" });
    await host.deliver();
    const { result, reason } = await host.deliver("message");
    assertEquals([result, asked], ["nothing", 1]);
    assert(reason?.includes("not asked before"), reason);
  });
});

const READ = {
  method: "GET",
  url: 'secrets.hook + "/" + id',
  same: "body.text == content.text",
};

/** A chat that shows one message to edit, read, delete and break. */
async function chat(
  test: (chat: {
    host: OutputHost;
    asked: string[];
    texts: Map<string, string>;
    /** Instead of the next replies to a read. */
    replies: Handler[];
    /** What reconcile said, after a run that only read. */
    reconcile(): Promise<Record<string, unknown>>;
    state(): Record<string, unknown>;
  }) => Promise<void>,
  more: Record<string, unknown> = {},
): Promise<void> {
  const asked: string[] = [];
  const texts = new Map<string, string>();
  const replies: Handler[] = [];
  await serving(async (request) => {
    asked.push(request.method);
    const id = new URL(request.url).pathname.split("/")[2];
    if (request.method === "GET") {
      const reply = replies.shift();
      if (reply) return reply(request);
    }
    if (request.method === "POST") {
      const made = String(texts.size + 1);
      texts.set(made, (await request.json()).text);
      return Response.json({ id: made });
    }
    if (!texts.has(id)) return Response.json({}, { status: 404 });
    if (request.method === "PATCH") texts.set(id, (await request.json()).text);
    return Response.json({ text: texts.get(id) });
  }, async (server) => {
    const host = await ready(
      to(server, { read: READ, timeoutSeconds: 0.3, ...more }),
    );
    await host.deliver();
    const state = () => structuredClone(host.outputs.data.get("state-main")!);
    await test({
      host,
      asked,
      texts,
      replies,
      state,
      reconcile: async () => {
        const before = asked.length;
        await host.run("reconcile", {
          item: host.item.name,
          purpose: "message",
        });
        for (const method of asked.slice(before)) assertEquals(method, "GET");
        return host.outputs.data.get("reconciled-message")!;
      },
    });
  });
}

const RESTORE = { reconcile: { restore: true } };

Deno.test("output-http: reconcile reports what somebody changed, and leaves it", async () => {
  await chat(async ({ host, texts, reconcile, state }) => {
    const before = state();
    const same = await reconcile();
    assertEquals([same.found, same.did, same.item], [
      "same",
      "nothing",
      host.item.name,
    ]);
    texts.set("1", "mine");
    const { found, did, state: after } = await reconcile();
    assertEquals([found, did, after], ["different", "nothing", "delivered"]);
    assertEquals(state(), before);
    assertEquals((await host.deliver()).result, "nothing");
    assertEquals([...texts], [["1", "mine"]]);
  });
});

Deno.test("output-http: with restore it puts the content back once", async () => {
  await chat(async ({ host, texts, reconcile }) => {
    texts.set("1", "mine");
    assertEquals((await reconcile()).did, "will_edit");
    assertEquals(host.note().state, "behind");
    assertEquals((await host.deliver()).result, "updated");
    assertEquals([...texts], [["1", "one"]]);
    // Also after a run that found nothing wrong.
    assertEquals((await reconcile()).found, "same");
    texts.set("1", "mine again");
    const again = await reconcile();
    assertEquals([again.did, again.state], ["needs_person", "stuck"]);
    assertEquals((await host.deliver()).result, "nothing");
    assertEquals([...texts], [["1", "mine again"]]);
    // A person decides, and then it may once more.
    await host.outputs.run({
      method: "retry",
      arguments: { purpose: "message" },
    });
    await host.deliver();
    texts.set("1", "mine");
    assertEquals((await reconcile()).did, "will_edit");
  }, RESTORE);
});

Deno.test("output-http: what is gone goes to a person, with restore too", async () => {
  for (const more of [{}, RESTORE]) {
    await chat(async ({ host, texts, reconcile }) => {
      texts.clear();
      const { found, did, state } = await reconcile();
      assertEquals([found, did, state], ["gone", "needs_person", "stuck"]);
      assertEquals((await host.deliver()).result, "nothing");
      assertEquals(texts.size, 0);
      const next = await reconcile();
      assertEquals([next.found, next.did], ["not_asked", "needs_person"]);
      await host.outputs.run({
        method: "retry",
        arguments: { purpose: "message" },
      });
      assertEquals((await host.deliver()).result, "recreated");
    }, more);
  }
});

Deno.test("output-http: what reconcile cannot tell changes nothing", async () => {
  const unknown: Record<string, Handler> = {
    "status 503": () => Response.json({}, { status: 503 }),
    "status 403": () => Response.json({}, { status: 403 }),
    "neither true nor false": () => Response.json({}),
    "no reply within": () =>
      new Promise((done) => setTimeout(() => done(new Response()), 500)),
    "cut off": brokenOff,
  };
  await chat(async ({ host, texts, reconcile, replies, state, asked }) => {
    texts.set("1", "mine");
    const before = state();
    const note = host.note();
    for (const [why, reply] of Object.entries(unknown)) {
      replies.push(reply);
      const { found, did, reason } = await reconcile();
      assertEquals([found, did], ["unknown", "nothing"], why);
      assertStringIncludes(String(reason), why);
    }
    // After a 429 it is not asked again too soon.
    replies.push(() =>
      Response.json({}, { status: 429, headers: { "retry-after": "60" } })
    );
    assertStringIncludes(String((await reconcile()).reason), "status 429");
    const count = asked.length;
    assertStringIncludes(String((await reconcile()).reason), "is not asked");
    assertEquals(asked.length, count);
    assertEquals([state(), host.note()], [before, note]);
  }, RESTORE);
  await chat(async ({ reconcile, asked, state }) => {
    const before = state();
    assertStringIncludes(String((await reconcile()).reason), "no read");
    assertEquals([asked, state()], [["POST"], before]);
  }, { read: undefined });
});

Deno.test("output-http: reconcile says nothing of what changed meanwhile", async () => {
  await chat(async ({ host, texts, reconcile, replies }) => {
    texts.set("1", "mine");
    replies.push(async () => {
      await host.want("two");
      return Response.json({ text: "mine" });
    });
    const { found, did } = await reconcile();
    assertEquals([found, did], ["unknown", "nothing"]);
    // What is behind is delivered as usual, and not asked about.
    assertEquals((await reconcile()).found, "not_asked");
    assertEquals((await host.deliver()).result, "updated");
    assertEquals([...texts], [["1", "two"]]);
  }, RESTORE);
});

Deno.test("output-http: read only reads, and restore needs it", async () => {
  for (
    const more of [
      { read: { ...READ, method: "POST" } },
      { read: { ...READ, body: "{}" } },
      { read: undefined, ...RESTORE },
    ]
  ) {
    const host = new OutputHost(model, to("127.0.0.1:1", more));
    await assertRejects(async () => await host.run("open"));
  }
});

/** A target that says 200 whatever it did, as Slack does. */
const MEANT = {
  replyStatus:
    'body.ok ? 200 : body.error == "limited" ? 429 : body.error == "busy" ? 408 : body.error == "broken" ? 500 : 400',
  gone: 'body.error == "not_found"',
  reason: "body.error",
};
const no = (error: string, init?: ResponseInit) => () =>
  Response.json({ ok: false, error }, init);

Deno.test("output-http: with replyStatus, a create that said 200 is what it meant", async () => {
  let reply: Handler;
  let asked = 0;
  await serving((request) => {
    asked++;
    return reply(request);
  }, async (server) => {
    const first = async (
      answer: Handler,
      more = {},
    ): Promise<Record<string, unknown>> => {
      reply = answer;
      asked = 0;
      const host = await ready(to(server, { ...MEANT, ...more }));
      const { result, reason } = await host.deliver();
      const { state, unsure, nextAt } = host.note();
      const wait = nextAt
        ? Math.round((+new Date(String(nextAt)) - Date.now()) / 1000)
        : null;
      return { result, reason, state, unsure, wait };
    };
    const later = { result: "failed", state: "behind", wait: 60 };
    const taken = (as: number, why: string) => ({
      reason: `create: status 200, taken as ${as}, ${why}`,
    });
    assertEquals(await first(() => Response.json({ ok: true, id: "1" })), {
      ...{ result: "created", reason: undefined, state: "delivered" },
      ...{ unsure: false, wait: null },
    });
    assertEquals(await first(no("bad_channel")), {
      ...{ result: "refused", state: "stuck", wait: null, unsure: false },
      ...taken(400, "bad_channel"),
    });
    assertEquals(
      await first(no("limited", { headers: { "retry-after": "90" } })),
      { ...later, ...taken(429, "limited"), unsure: false, wait: 90 },
    );
    for (const [error, as] of [["busy", 408], ["broken", 500]] as const) {
      const expected = { ...later, ...taken(as, error) };
      assertEquals(await first(no(error)), { ...expected, unsure: true });
      // The target answered, so with person nobody has to look.
      assertEquals(
        await first(no(error), { whenUnsure: "person" }),
        { ...expected, unsure: false },
      );
    }
    // What HTTP itself refuses is not looked at again.
    assertEquals(
      (await first(() => Response.json({ ok: true }, { status: 403 }))).reason,
      "create: status 403",
    );
    // Without the setting, 200 is done, as it always was.
    assertEquals(
      (await first(no("bad_channel"), { replyStatus: undefined })).reason,
      "the target made an object and its answer has no id",
    );
  });
});

Deno.test("output-http: a create whose replyStatus gives no status is not sent again", async () => {
  let asked = 0;
  await serving(() => {
    asked++;
    return Response.json({ ok: true, id: "1", text: "x" });
  }, async (server) => {
    const nothing = [
      ...["body.nothing", "body.text", "null", "true", '"200"'],
      ...["100", "199", "600", "200.5", "-200"],
    ];
    for (const replyStatus of nothing) {
      for (const whenUnsure of ["resend", "person"]) {
        asked = 0;
        const host = await ready(to(server, { replyStatus, whenUnsure }));
        const { result, reason } = await host.deliver();
        assertEquals([result, reason], [
          "refused",
          "create: replyStatus gives no status for this reply, so there may be an object",
        ], replyStatus);
        const { state, unsure } = host.note();
        assertEquals([state, unsure], ["stuck", true]);
        host.wait();
        await host.deliver();
        assertEquals(asked, 1, `${replyStatus}, ${whenUnsure}`);
      }
    }
    for (const replyStatus of ["200", "200.0", "299"]) {
      const host = await ready(to(server, { replyStatus }));
      assertEquals((await host.deliver()).result, "created", replyStatus);
    }
  });
});

Deno.test("output-http: with replyStatus, an update that said 200 is what it meant", async () => {
  const replies: Handler[] = [];
  const asked: string[] = [];
  await serving((request) => {
    asked.push(request.method);
    const reply = replies.shift();
    return reply ? reply(request) : Response.json({ ok: true, id: "1" });
  }, async (server) => {
    const second = async (reply: Handler) => {
      const host = await ready(to(server, MEANT));
      await host.deliver();
      await host.want("two");
      asked.length = 0;
      replies.push(reply);
      const { result, reason } = await host.deliver();
      return { host, result, reason, state: host.note().state };
    };
    for (
      const [reply, result, state, why] of [
        [no("denied"), "refused", "stuck", "status 200, taken as 400, denied"],
        [no("limited"), "failed", "behind", "taken as 429, limited"],
        [no("broken"), "failed", "behind", "taken as 500, broken"],
        [
          () => new Response("<html>"),
          "failed",
          "behind",
          "update: replyStatus gives no status",
        ],
      ] as [Handler, string, string, string][]
    ) {
      const { host, ...was } = await second(reply);
      assertEquals([was.result, was.state], [result, state], why);
      assertStringIncludes(String(was.reason), why);
      assertEquals(asked, ["PATCH"]);
      if (state !== "behind") continue;
      host.wait();
      assertEquals((await host.deliver()).result, "updated");
    }
    // Gone makes another, and is asked for only when the reply is no success.
    assertEquals((await second(no("not_found"))).result, "recreated");
    assertEquals(asked, ["PATCH", "POST"]);
    const fine = () => Response.json({ ok: true, error: "not_found" });
    assertEquals((await second(fine)).result, "updated");
    assertEquals(asked, ["PATCH"]);
  });
});

Deno.test("output-http: with replyStatus, a find that said 200 and meant no makes nothing", async () => {
  const asked: string[] = [];
  let reply: Handler;
  await serving((request) => {
    asked.push(request.method);
    return request.method === "GET"
      ? reply(request)
      : Response.json({ ok: true, id: "1" });
  }, async (server) => {
    for (
      const [answer, result] of [
        // Each looks like "there is none" to found.
        [
          () => Response.json({ ok: false, error: "x", found: null }),
          "refused",
        ],
        [
          () => Response.json({ ok: false, error: "limited", found: null }),
          "failed",
        ],
        [() => Response.json({ found: null }), "failed"],
      ] as [Handler, string][]
    ) {
      asked.length = 0;
      reply = answer;
      const host = await ready(
        to(server, { ...MEANT, whenUnsure: undefined, find: FIND }),
      );
      assertEquals((await host.deliver()).result, result);
      assertEquals(asked, ["GET"]);
    }
  });
});

Deno.test("output-http: with replyStatus, a read that said 200 and meant no is unknown or gone", async () => {
  // The chat's own replies have no `ok`.
  const settings = {
    ...MEANT,
    replyStatus:
      "has(body.ok) ? (body.ok ? 200 : 400) : has(body.id) || has(body.text) ? 200 : body.nothing",
  };
  await chat(async ({ reconcile, replies }) => {
    // It has the text, so read.same alone would call it the same.
    replies.push(() =>
      Response.json({ ok: false, error: "denied", text: "one" })
    );
    const denied = await reconcile();
    assertEquals([denied.found, denied.did], ["unknown", "nothing"]);
    assertStringIncludes(String(denied.reason), "taken as 400, denied");
    replies.push(() => new Response("<html>"));
    const unread = await reconcile();
    assertEquals([unread.found, unread.did], ["unknown", "nothing"]);
    assertStringIncludes(String(unread.reason), "gives no status");
    replies.push(no("not_found"));
    assertEquals((await reconcile()).found, "gone");
  }, settings);
});

Deno.test("output-http: open refuses a replyStatus that does not parse or reads too much", async () => {
  for (const replyStatus of ["body.", "content.text", "secrets.hook", ""]) {
    const host = new OutputHost(model, to("127.0.0.1:1", { replyStatus }));
    await assertRejects(async () => await host.run("open"));
  }
});
