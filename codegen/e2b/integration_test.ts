// Runs the generated models against the stand-in server.
//
// The models are generated from a small document in the shape of E2B's
// (testFixtures.ts), type-checked and imported from a temporary folder, so
// these tests cover what users run.

import { assert, assertEquals, assertRejects } from "@std/assert";
import { FakeE2b } from "./fakeServer.ts";
import {
  generateE2bLibFile,
  generateE2bModel,
  LIB_FILES,
  MODEL_NAMES,
  type ModelName,
} from "./generator.ts";
import { FIXTURE_SCHEMA } from "./testFixtures.ts";

type Doc = Record<string, unknown>;

interface Loaded {
  model: {
    globalArguments: { parse(value: unknown): Doc };
    resources: Record<string, { schema: { parse(value: unknown): Doc } }>;
    methods: Record<string, {
      arguments: { parse(value: unknown): Doc };
      execute(args: Doc, context: unknown): Promise<{ dataHandles: Doc[] }>;
    }>;
  };
}

const dir = await Deno.makeTempDir({ prefix: "e2b-models-" });
await Deno.mkdir(`${dir}/_lib`);
for (const name of LIB_FILES) {
  await Deno.writeTextFile(`${dir}/_lib/${name}`, generateE2bLibFile(name));
}
for (const model of MODEL_NAMES) {
  await Deno.writeTextFile(
    `${dir}/${model}.ts`,
    generateE2bModel({
      schema: FIXTURE_SCHEMA,
      model,
      version: "2026.01.01.1",
    }),
  );
}
const load = async (model: ModelName) =>
  (await import(`file://${dir}/${model}.ts`) as Loaded).model;
const MODELS = {
  sandbox: await load("sandbox"),
  snapshot: await load("snapshot"),
  template: await load("template"),
  secret: await load("secret"),
  volume: await load("volume"),
};
const { timing } = await import(`file://${dir}/_lib/e2b.ts`) as {
  timing: Record<string, number>;
};
Object.assign(timing, {
  retryDelayMs: 1,
  pollMs: 5,
  reconnectDelayMs: 1,
  extendCheckMs: 10,
});
globalThis.addEventListener(
  "unload",
  () => Deno.removeSync(dir, { recursive: true }),
);

interface Written {
  spec: string;
  name: string;
  data: Doc;
  deleted: boolean;
}

class Harness {
  readonly fake = new FakeE2b();
  readonly written: Written[] = [];
  readonly warnings: string[] = [];

  async run(
    model: ModelName,
    method: string,
    globals: Doc = {},
    args: Doc = {},
  ): Promise<Written[]> {
    const { globalArguments, methods, resources } = MODELS[model];
    const before = this.written.length;
    const given: Doc = {
      apiKey: "test-key",
      ...(model === "sandbox" ? { name: "box" } : {}),
      ...globals,
    };
    // swamp fills an input that is left out from the global argument of the
    // same name.
    const inputs = methods[method].arguments.parse({ ...given, ...args });
    await methods[method].execute(inputs, {
      globalArgs: globalArguments.parse(given),
      logger: {
        warning: (message: string, props: Doc = {}) =>
          this.warnings.push(
            message.replace(/\{(\w+)\}/g, (_m, key) => String(props[key])),
          ),
      },
      readResource: (name: string) =>
        Promise.resolve(
          this.written.findLast((record) => record.name === name)?.data ?? null,
        ),
      writeResource: (
        spec: string,
        name: string,
        data: Doc,
        options?: { lifecycle: string },
      ) => {
        // As swamp does, so a record that breaks its schema fails here.
        resources[spec].schema.parse(data);
        const written = {
          spec,
          name,
          data,
          deleted: options?.lifecycle === "deleted",
        };
        this.written.push(written);
        return Promise.resolve(written);
      },
    });
    return this.written.slice(before);
  }

  async exec(command: string, args: Doc = {}, globals: Doc = {}) {
    const [{ data }] = await this.run("sandbox", "exec", globals, {
      command,
      ...args,
    });
    return data;
  }

  get last(): Doc {
    return this.written.at(-1)!.data;
  }
}

/** A test against a fresh server, with one sandbox unless told otherwise. */
function scenario(
  name: string,
  body: (h: Harness) => Promise<void>,
  options: { create?: Doc | false } = {},
): void {
  Deno.test({
    name,
    // fetch keeps connections to the server open between requests.
    sanitizeResources: false,
    sanitizeOps: false,
    async fn() {
      const h = new Harness();
      const saved = Deno.env.toObject();
      Deno.env.set("E2B_API_URL", h.fake.url);
      Deno.env.set("E2B_SANDBOX_URL", h.fake.url);
      Deno.env.set("E2B_VOLUME_API_URL", h.fake.url);
      Deno.env.delete("E2B_API_KEY");
      try {
        if (options.create !== false) {
          await h.run("sandbox", "create", options.create ?? {});
          h.fake.requests.length = 0;
        }
        await body(h);
      } finally {
        for (const name of Object.keys(Deno.env.toObject())) {
          if (!(name in saved)) Deno.env.delete(name);
        }
        for (const [name, value] of Object.entries(saved)) {
          Deno.env.set(name, value);
        }
        await h.fake.close();
      }
    },
  });
}

/** Resolves to the message of the error that a method fails with. */
async function failure(run: Promise<unknown>): Promise<string> {
  return (await assertRejects(() => run, Error)).message;
}

// --- Creating ---

scenario("create sends the settings and keeps the name", async (h) => {
  const [state] = await h.run("sandbox", "create", {
    envVars: { KEY: "secret-value" },
    metadata: { team: "a" },
    network: {
      rules: {
        "a.com": [{ transform: { headers: { "X-Key": "header-value" } } }],
      },
    },
  });
  const sent = h.fake.requests.find(({ method }) => method === "POST")!;
  assertEquals(sent.path, "/v2/sandboxes");
  assertEquals(sent.body, {
    autoPause: true,
    envVars: { KEY: "secret-value" },
    metadata: { team: "a", "swamp-name": "box" },
    network: {
      rules: {
        "a.com": [{ transform: { headers: { "X-Key": "header-value" } } }],
      },
    },
    pausedRetentionSeconds: 604800,
    templateID: "base",
    timeout: 300,
  });
  assertEquals([state.spec, state.name], ["state", "box"]);
  assertEquals([state.data.name, state.data.state], ["box", "running"]);
  const stored = JSON.stringify(state.data);
  for (const secret of ["secret-value", "header-value", "token"]) {
    assert(!stored.includes(secret), secret);
  }
}, { create: false });

scenario("create refuses a name that is taken", async (h) => {
  assert(
    (await failure(h.run("sandbox", "create"))).includes("already exists"),
  );
  // From another machine too, where swamp has no record of it.
  h.written.length = 0;
  assert(
    (await failure(h.run("sandbox", "create"))).includes("already exists"),
  );
  assertEquals(h.fake.calls(/POST/), []);
});

scenario("create refuses the metadata keys it uses itself", async (h) => {
  const message = await failure(
    h.run("sandbox", "create", { metadata: { "swamp-name": "x" } }),
  );
  assert(message.includes("swamp-name"));
  assertEquals(h.fake.calls(/POST/), []);
}, { create: false });

scenario("a lost answer never makes a second sandbox", async (h) => {
  h.fake.faults.push({ match: /POST \/v2\/sandboxes$/, lose: true });
  await h.run("sandbox", "create");
  assertEquals(h.fake.sandboxes.size, 1);
}, { create: false });

scenario("a create that never answers is settled by its name", async (h) => {
  h.fake.faults.push(
    { match: /POST \/v2\/sandboxes$/, lose: true },
    { match: /POST \/v2\/sandboxes$/, status: 503, times: 99 },
  );
  const [state] = await h.run("sandbox", "create");
  assertEquals(state.data.sandboxID, h.fake.named("box").sandboxID);
  assert(h.warnings[0].includes("was lost"));
}, { create: false });

scenario("retries stop when E2B says so", async (h) => {
  h.fake.faults.push({
    match: /POST \/v2\/sandboxes$/,
    status: 500,
    headers: { "Should-Retry": "false" },
    times: 99,
  });
  await failure(h.run("sandbox", "create"));
  assertEquals(h.fake.calls(/POST/).length, 1);
}, { create: false });

scenario("rate limits and passing failures are waited out", async (h) => {
  h.fake.faults.push(
    { match: /GET/, status: 429, headers: { "Retry-After": "0" } },
    { match: /POST/, status: 409, code: "idempotency_in_progress" },
  );
  await h.run("sandbox", "create");
  assertEquals(h.fake.sandboxes.size, 1);
}, { create: false });

scenario("errors do not show secrets", async (h) => {
  const message = await failure(
    h.run("sandbox", "create", {
      templateID: "secret-value",
      envVars: { KEY: "secret-value", ON: "1" },
    }),
  );
  assert(message.includes("template '***' not found"), message);
  assert(message.includes("404"), message);
}, { create: false });

scenario("a missing or wrong key is explained", async (h) => {
  assert(
    (await failure(h.run("sandbox", "get", { apiKey: undefined })))
      .includes("E2B_API_KEY"),
  );
  assert(
    (await failure(h.run("sandbox", "get", { apiKey: "wrong-key" })))
      .includes("Check the API key"),
  );
});

// --- Finding ---

scenario("a sandbox is found without a record, by name or ID", async (h) => {
  const { sandboxID } = h.fake.named("box");
  h.written.length = 0;
  const [byName] = await h.run("sandbox", "get");
  h.written.length = 0;
  const [byId] = await h.run("sandbox", "get", {}, { name: sandboxID });
  assertEquals(byName.data, byId.data);
  assertEquals(byId.name, "box");
});

scenario("a sandbox that is not listed yet is found by record", async (h) => {
  h.fake.faults.push({ match: /GET \/v2\/sandboxes$/, status: 400, times: 99 });
  await h.run("sandbox", "get");
});

scenario("two sandboxes with one name are told apart", async (h) => {
  const twin = h.fake.add({ metadata: { "swamp-name": "box" } });
  const own = h.last.sandboxID;
  // The record says which one is meant.
  const [state] = await h.run("sandbox", "get");
  assertEquals(state.data.sandboxID, own);
  const all = await h.run("sandbox", "list");
  assertEquals(all.map(({ name }) => name), ["box", twin.sandboxID]);
  assert(h.warnings[0].includes(String(twin.sandboxID)));
  h.written.length = 0;
  const message = await failure(h.run("sandbox", "delete"));
  assert(message.includes(String(twin.sandboxID)), message);
  assertEquals(h.fake.sandboxes.size, 2);
});

scenario("list reads every page and sandboxes without a name", async (h) => {
  for (let i = 0; i < 4; i++) h.fake.add({});
  h.fake.add({ metadata: { "swamp-name": "../odd" } });
  const all = await h.run("sandbox", "list");
  assertEquals(all.length, 6);
  assert(all.slice(1).every(({ name, data }) => name === data.sandboxID));
  assertEquals(await h.run("sandbox", "list", {}, { state: "paused" }), []);
  const some = await h.run("sandbox", "list", {}, {
    withMetadata: { "swamp-name": "box" },
  });
  assertEquals(some.length, 1);
});

scenario("list refuses metadata under its old name", async (h) => {
  const own = { metadata: { team: "a" } };
  assertEquals((await h.run("sandbox", "list", own)).length, 1);
  h.fake.requests.length = 0;
  for (const globals of [{}, own]) {
    const list = h.run("sandbox", "list", globals, { metadata: { team: "b" } });
    assertEquals(
      await failure(list),
      "The input metadata is now called withMetadata",
    );
  }
  assertEquals(h.fake.requests, []);
});

scenario("sync records a sandbox that is gone", async (h) => {
  await h.run("sandbox", "sync");
  h.fake.sandboxes.clear();
  const [gone] = await h.run("sandbox", "sync");
  assertEquals([gone.data.state, gone.data.existed], ["not_found", false]);
  assert(gone.deleted);
  assert((await failure(h.run("sandbox", "get"))).includes("not found"));
});

scenario("names are checked before they reach a path", async (h) => {
  for (const name of ["../x", "a/b", "a.b", ""]) {
    await failure(h.run("sandbox", "get", {}, { name }));
  }
  assertEquals(h.fake.requests, []);
});

// --- Commands ---

scenario("exec stores output and exit code, and cleans up", async (h) => {
  const data = await h.exec("echo out; echo err >&2; echo $A$B", {
    env: { B: "2" },
  }, { envVars: { A: "1", B: "1" } });
  assertEquals(
    [data.stdout, data.stderr, data.exitCode, data.truncated, data.timedOut],
    ["out\n12\n", "err\n", 0, false, false],
  );
  const id = h.fake.requests.map(({ body }) => body?.tag).find(Boolean);
  await assertRejects(() => Deno.stat(`/tmp/.swamp-exec-${id}`));
});

scenario(
  "exec on another sandbox leaves the definition's env out",
  async (h) => {
    h.fake.add({ metadata: { "swamp-name": "other" } });
    const data = await h.exec('echo "[$A]"', { name: "other" }, {
      envVars: { A: "1" },
    });
    assertEquals(data.stdout, "[]\n");
  },
);

scenario("a failing command fails, with its output stored", async (h) => {
  const message = await failure(h.exec("echo no; exit 3"));
  assert(message.includes("exited 3"));
  assertEquals([h.last.stdout, h.last.exitCode], ["no\n", 3]);
  assertEquals((await h.exec("exit 3", { okExitCodes: [3] })).exitCode, 3);
  assertEquals((await h.exec("exit 4", { okExitCodes: "any" })).exitCode, 4);
  assertEquals(
    (await h.exec("kill -9 $PPID", { okExitCodes: "any" })).exitCode,
    137,
  );
});

scenario("a command that takes too long is killed", async (h) => {
  const message = await failure(
    h.exec("echo so far; sleep 3", { timeoutSeconds: 0.3, okExitCodes: "any" }),
  );
  assert(message.includes("stopped after 0.3 seconds"), message);
  assertEquals([h.last.stdout, h.last.timedOut], ["so far\n", true]);
  const kill = h.fake.requests.find(({ body }) =>
    JSON.stringify(body ?? {}).includes("SWAMP_EXEC_ID=")
  )!;
  assertEquals(kill.headers.get("authorization"), "Basic cm9vdDo=");
});

scenario("a timeout is reported even if the kill fails", async (h) => {
  h.fake.faults.push(
    { match: /Process\/Start/, cut: false, times: 1 },
    { match: /Process\/Start/, status: 503, times: 2 },
  );
  const slow = (args: Doc = {}) =>
    failure(h.exec("echo so far; sleep 1", { timeoutSeconds: 0.3, ...args }));
  let message = await slow();
  assert(message.includes("stopped after"), message);
  assert(!message.includes("However"), "the third try worked");

  h.fake.faults.push(
    { match: /Process\/Start/, cut: false, times: 1 },
    { match: /Process\/Start/, status: 503, times: 3 },
  );
  message = await slow();
  assert(message.includes("may still run"), message);
  assertEquals([h.last.stdout, h.last.timedOut], ["so far\n", true]);
  assert(!("problem" in h.last));

  h.fake.faults.push({ match: /GET \/files/, status: 400, times: 2 });
  message = await slow();
  assert(message.includes("could not be read"), message);
  assertEquals([h.last.stdout, h.last.timedOut], ["", true]);
});

scenario("exec does not wait for a rate limit to end", async (h) => {
  h.fake.faults.push({
    match: /GET \/sandboxes\/[^/]+$/,
    status: 429,
    headers: { "Retry-After": "20" },
    times: 0,
  });
  const running = h.exec("sleep 0.3");
  await new Promise((resolve) => setTimeout(resolve, 100));
  h.fake.faults[0].times = 99;
  const before = Date.now();
  await running;
  assert(Date.now() - before < 5_000);
});

scenario("an error inside a stream does not show the token", async (h) => {
  const token = String(h.fake.named("box").envdAccessToken);
  h.fake.streamError = `bad token ${token}`;
  const message = await failure(h.exec("echo a"));
  assert(message.includes("bad token ***"), message);
});

scenario("output past the limit is dropped", async (h) => {
  const data = await h.exec("printf 'ab\\303\\251cd'; printf xyz >&2", {
    maxOutputBytes: 3,
  });
  // The limit falls inside a character, which is left out whole.
  assertEquals([data.stdout, data.stderr, data.truncated], ["ab", "xyz", true]);
});

scenario("a background process does not hold exec up", async (h) => {
  const before = Date.now();
  assertEquals((await h.exec("sleep 3 & echo started")).stdout, "started\n");
  assert(Date.now() - before < 2_500);
});

scenario("a command survives lost connections", async (h) => {
  h.fake.faults.push(
    { match: /Process\/Start/, cut: true },
    { match: /Process\/Connect/, cut: true },
    { match: /Process\/Connect/, status: 503 },
    { match: /GET \/files/, cut: true },
  );
  const data = await h.exec("echo a; sleep 0.3; echo b; exit 5", {
    okExitCodes: [5],
  });
  assertEquals([data.stdout, data.exitCode], ["a\nb\n", 5]);
  assertEquals(
    h.fake.requests.filter(({ body }) =>
      JSON.stringify(body ?? {}).includes("echo a;")
    ).length,
    1,
    "started once",
  );
});

scenario("a command that E2B forgot leaves its exit code", async (h) => {
  h.fake.forgetful = true;
  h.fake.faults.push({ match: /Process\/Start/, cut: true });
  timing.reconnectDelayMs = 200;
  try {
    const data = await h.exec("echo a; exit 6", { okExitCodes: [6] });
    assertEquals([data.stdout, data.exitCode], ["a\n", 6]);
  } finally {
    timing.reconnectDelayMs = 1;
  }
});

scenario("a command that never started is an error", async (h) => {
  h.fake.faults.push({ match: /Process\/Start/, status: 503 });
  assert((await failure(h.exec("echo a"))).includes("did not start"));
  assert(
    (await failure(h.exec("echo a", { cwd: "/nope" })))
      .includes("cwd '/nope' does not exist"),
  );
});

scenario("a pause during a command is explained", async (h) => {
  const pause = () =>
    Object.assign(h.fake.named("box"), { state: "paused", pauseMode: "full" });
  const failing = async (command: string) => {
    const failed = failure(h.exec(command));
    await new Promise((resolve) => setTimeout(resolve, 150));
    pause();
    const message = await failed;
    assert(message.includes("the sandbox was paused"), message);
    await h.run("sandbox", "resume");
  };
  // Noticed while the output is read, and when the connection is lost.
  await failing("sleep 0.4");
  h.fake.faults.push({ match: /Process\/Start/, cut: true });
  timing.reconnectDelayMs = 300;
  try {
    await failing("sleep 1");
  } finally {
    timing.reconnectDelayMs = 1;
  }
});

scenario("a sandbox gets more time while a command runs", async (h) => {
  const doc = h.fake.named("box");
  const before = Date.parse(String(doc.endAt));
  await h.exec("sleep 0.2");
  assertEquals(Date.parse(String(doc.endAt)), before, "it had enough");
  doc.endAt = new Date(Date.now() + 5_000).toISOString();
  await h.exec("sleep 0.2");
  assert(Date.parse(String(doc.endAt)) > Date.now() + 200_000);
  assertEquals(h.fake.calls(/\/timeout/).length, 1);
});

scenario("exec resumes a paused sandbox", async (h) => {
  h.fake.pausesAfterReads = 3;
  await h.run("sandbox", "pause");
  assertEquals((await h.exec("echo hi", {}, { timeout: 77 })).stdout, "hi\n");
  const connect = h.fake.requests.find(({ path }) => path.endsWith("/connect"));
  assertEquals(connect!.body, { timeout: 77 });
});

// --- Files ---

scenario("files are copied both ways", async (h) => {
  const local = `${h.fake.home}/local`;
  const content = crypto.getRandomValues(new Uint8Array(50_000));
  await Deno.writeFile(local, content);
  const [up] = await h.run("sandbox", "upload", {}, {
    source: local,
    destination: "it's here",
    mode: "750",
  });
  assertEquals([up.name, up.data.size], ["box.file", 50_000]);
  const sent = `${h.fake.home}/it's here`;
  assertEquals(await Deno.readFile(sent), content);
  assertEquals((await Deno.stat(sent)).mode! & 0o777, 0o750);

  const back = `${h.fake.home}/back`;
  h.fake.faults.push({ match: /GET \/files/, cut: true });
  const [down] = await h.run("sandbox", "download", {}, {
    source: "it's here",
    destination: back,
  });
  assertEquals(down.data.sha256, up.data.sha256);
  await h.run("sandbox", "download", {}, {
    source: "it's here",
    destination: back,
    sudo: true,
  });
  assertEquals(
    h.fake.requests.findLast(({ query }) => query.path?.endsWith("it's here"))!
      .query.username,
    "root",
  );
  assertEquals(await Deno.readFile(back), content);
  // Nothing temporary stays, on either side.
  const names = [...Deno.readDirSync(h.fake.home)].map(({ name }) => name);
  assertEquals(names.sort(), ["back", "it's here", "local"]);
});

scenario("a replaced file keeps its mode, and links stay links", async (h) => {
  const { home } = h.fake;
  await Deno.writeTextFile(`${home}/local`, "new");
  await Deno.writeTextFile(`${home}/real`, "old", { mode: 0o640 });
  await Deno.symlink(`${home}/real`, `${home}/link`);
  await h.run("sandbox", "upload", {}, {
    source: `${home}/local`,
    destination: "link",
  });
  assertEquals(await Deno.readTextFile(`${home}/real`), "new");
  assertEquals((await Deno.stat(`${home}/real`)).mode! & 0o777, 0o640);
  assert((await Deno.lstat(`${home}/link`)).isSymlink);
});

scenario("copies that cannot work are refused", async (h) => {
  const { home } = h.fake;
  await Deno.writeTextFile(`${home}/local`, "x");
  await Deno.writeTextFile(`${home}/locked`, "x", { mode: 0o000 });
  const up = (destination: string) =>
    failure(h.run("sandbox", "upload", {}, {
      source: `${home}/local`,
      destination,
    }));
  const down = (source: string) =>
    failure(h.run("sandbox", "download", {}, {
      source,
      destination: `${home}/new`,
    }));
  assert((await up("~/x")).includes("~ is not expanded"));
  assert((await up("dir/")).includes("must name a file"));
  assert((await up(home)).includes("is a directory"));
  assert((await up("no/such/dir")).includes("failed"));
  assert((await down("nope")).includes("is not a file"));
  if (Deno.uid() !== 0) {
    // E2B's file API would hand both over regardless.
    assert((await up("locked")).includes("not writable"));
    assert((await down("locked")).includes("not readable"));
  }
});

// --- Pause, resume and time ---

scenario("pause waits until the sandbox is saved", async (h) => {
  h.fake.pausesAfterReads = 2;
  const [state] = await h.run("sandbox", "pause", {}, { memory: false });
  assertEquals([state.data.state, state.data.pauseMode], [
    "paused",
    "filesystem",
  ]);
  h.fake.requests.length = 0;
  await h.run("sandbox", "pause");
  assertEquals(h.fake.calls(/POST/), [], "it was paused already");
  const [resumed] = await h.run("sandbox", "resume");
  assertEquals(resumed.data.state, "running");
});

scenario("a pause that takes too long is reported", async (h) => {
  h.fake.pausesAfterReads = 99;
  const message = await failure(
    h.run("sandbox", "pause", {}, { waitSeconds: 0.05 }),
  );
  assert(message.includes("still pausing"));
});

scenario("set_timeout says when the plan allows less", async (h) => {
  await h.run("sandbox", "set_timeout", {}, { timeout: 600 });
  assertEquals(h.warnings, []);
  await h.run("sandbox", "set_timeout", {}, { timeout: 7_200 });
  assert(h.warnings[0].includes("less time than asked"));
  await h.run("sandbox", "pause");
  assert(
    (await failure(h.run("sandbox", "set_timeout", {}, { timeout: 60 })))
      .includes("not running"),
  );
});

scenario("set_retention works on a paused sandbox", async (h) => {
  await h.run("sandbox", "pause");
  for (const pausedRetentionSeconds of [3_600, null]) {
    const [state] = await h.run("sandbox", "set_retention", {}, {
      pausedRetentionSeconds,
    });
    assertEquals(
      state.data.pausedRetentionSeconds,
      pausedRetentionSeconds,
    );
  }
});

scenario("update_network replaces every rule", async (h) => {
  const network = {
    allowPublicTraffic: true,
    allowOut: ["a.com"],
    egressProxy: { address: "p:1", username: "me", password: "proxy-pass" },
  };
  const [state] = await h.run("sandbox", "update_network", {
    network,
    allow_internet_access: false,
  });
  // allowPublicTraffic cannot change, and E2B's call does not take it.
  assertEquals(h.fake.requests.find(({ method }) => method === "PUT")!.body, {
    allowOut: ["a.com"],
    egressProxy: network.egressProxy,
    allow_internet_access: false,
  });
  assertEquals((state.data.network as Doc).egressProxy, { address: "p:1" });
  assert(
    (await failure(h.run("sandbox", "update_network"))).includes("Set network"),
  );
  await h.run("sandbox", "pause");
  assert(
    (await failure(h.run("sandbox", "update_network", { network })))
      .includes("not running"),
  );
});

Deno.test("a misspelled network rule is refused", () => {
  const { globalArguments } = MODELS.sandbox;
  assertRejects(() =>
    Promise.resolve().then(() =>
      globalArguments.parse({ network: { denyout: ["0.0.0.0/0"] } })
    )
  );
});

// --- Snapshots and forks ---

scenario("a snapshot can start another sandbox", async (h) => {
  const [taken] = await h.run("sandbox", "snapshot", {}, { snapshotName: "s" });
  assertEquals([taken.name, taken.data.snapshotID], [
    "box.snapshot",
    "team/s:default",
  ]);
  await h.run("sandbox", "create", {
    name: "two",
    templateID: "team/s:default",
  });
  const [state] = await h.run("snapshot", "sync", { snapshotId: "s" });
  assertEquals(state.name, "team.s.default");
  assert(
    (await failure(
      h.run("snapshot", "delete", { snapshotId: "team/s:default" }),
    )).includes("using it"),
  );
});

scenario("a lost answer never takes a second snapshot", async (h) => {
  h.fake.faults.push({ match: /\/snapshots$/, lose: true });
  await h.run("sandbox", "snapshot");
  assertEquals(h.fake.snapshots.size, 1);
});

scenario("a fork has its own name and the same limits", async (h) => {
  const rules = {
    "a.com": [{ transform: { headers: { "X-Key": "header-value" } } }],
  };
  // Changed since it was created, so the definition is no guide.
  const live = h.fake.named("box");
  live.network = { allowPublicTraffic: false, denyOut: ["0.0.0.0/0"], rules };
  live.allowInternetAccess = false;
  const [state] = await h.run("sandbox", "fork", {
    envVars: { A: "1" },
    cpuCount: 2,
  }, { newName: "copy" });
  const sent = h.fake.requests.findLast(({ path, method }) =>
    path === "/v2/sandboxes" && method === "POST"
  )!.body!;
  const [snapshot] = h.fake.snapshots.keys();
  assertEquals(sent, {
    autoPause: true,
    envVars: { A: "1" },
    pausedRetentionSeconds: 604800,
    timeout: 300,
    templateID: snapshot,
    network: live.network,
    allow_internet_access: false,
    metadata: { "swamp-name": "copy", "swamp-fork-snapshot": snapshot },
  });
  assertEquals(state.name, "copy");
  assert(!JSON.stringify(state.data).includes("header-value"));

  // The snapshot goes with the copy, and the original stays.
  await h.run("sandbox", "delete", {}, { name: "copy" });
  assertEquals(h.fake.snapshots.size, 0);
  assertEquals(h.fake.sandboxes.size, 1);
});

scenario("a fork of another sandbox leaves the definition out", async (h) => {
  h.fake.add({ metadata: { "swamp-name": "other" } });
  await h.run(
    "sandbox",
    "fork",
    { envVars: { A: "1" }, metadata: { b: "2" } },
    {
      name: "other",
      newName: "copy",
    },
  );
  const sent = h.fake.requests.findLast(({ path, method }) =>
    path === "/v2/sandboxes" && method === "POST"
  )!.body!;
  assert(!("envVars" in sent));
  assertEquals(Object.keys(sent.metadata as Doc).sort(), [
    "swamp-fork-snapshot",
    "swamp-name",
  ]);
});

scenario("a fork that fails leaves no snapshot", async (h) => {
  h.fake.faults.push({ match: /POST \/v2\/sandboxes$/, status: 400 });
  await failure(h.run("sandbox", "fork", {}, { newName: "copy" }));
  assertEquals(h.fake.snapshots.size, 0);
  assert(
    (await failure(h.run("sandbox", "fork", {}, { newName: "box" })))
      .includes("already exists"),
  );
});

scenario("a fork does without a proxy it cannot use", async (h) => {
  const live = h.fake.named("box");
  live.network = { egressProxy: { address: "p:1", username: "me" } };
  const message = await failure(
    h.run("sandbox", "fork", {}, { newName: "copy" }),
  );
  assert(message.includes("proxy"));
  assertEquals(h.fake.snapshots.size, 0);
});

// --- Deleting ---

scenario("delete works twice, and marks only its own record", async (h) => {
  await h.run("sandbox", "snapshot");
  await h.exec("echo kept");
  const [gone, ...others] = await h.run("sandbox", "delete");
  assertEquals([gone.name, gone.deleted, gone.data.existed], [
    "box",
    true,
    true,
  ]);
  assertEquals(others, []);
  assertEquals(h.fake.snapshots.size, 1, "kept unless asked");
  const [again] = await h.run("sandbox", "delete");
  assertEquals(again.data.existed, false);
  await h.run("sandbox", "create");
});

scenario("a lost answer to a delete is no failure", async (h) => {
  h.fake.faults.push({ match: /DELETE/, lose: true });
  await h.run("sandbox", "delete");
  assertEquals(h.fake.sandboxes.size, 0);
});

scenario("delete takes the snapshots along when asked", async (h) => {
  for (let i = 0; i < 3; i++) await h.run("sandbox", "snapshot");
  const used = String(h.last.snapshotID);
  h.fake.add({ templateID: used });
  const message = await failure(
    h.run("sandbox", "delete", {}, { deleteSnapshots: true }),
  );
  assert(message.includes("not all its snapshots"), message);
  assertEquals([...h.fake.snapshots.keys()], [used]);
  assert(h.written.at(-1)!.deleted, "the sandbox itself is gone");
});

scenario("metadata cannot make delete remove a template", async (h) => {
  h.fake.add({
    metadata: { "swamp-name": "trap", "swamp-fork-snapshot": "base" },
  });
  await h.run("sandbox", "delete", {}, { name: "trap" });
  // Nor a snapshot that the sandbox was not made from.
  await h.run("sandbox", "snapshot");
  h.fake.add({
    metadata: {
      "swamp-name": "trap",
      "swamp-fork-snapshot": h.last.snapshotID,
    },
  });
  await h.run("sandbox", "delete", {}, { name: "trap" });
  assertEquals(h.fake.calls(/DELETE \/templates/), []);
});

scenario("the snapshot model reads, lists and deletes", async (h) => {
  for (let i = 0; i < 3; i++) await h.run("sandbox", "snapshot");
  const id = String(h.last.snapshotID);
  assertEquals((await h.run("snapshot", "list")).length, 3);
  for (const sandbox of ["box", String(h.fake.named("box").sandboxID)]) {
    assertEquals(
      (await h.run("snapshot", "list", {}, { sandbox })).length,
      3,
    );
  }
  await h.run("snapshot", "get", {}, { id: id.replace(":default", "") });
  const [gone] = await h.run("snapshot", "delete", {}, { id });
  assertEquals([gone.deleted, gone.data.status], [true, "deleted"]);
  const [again] = await h.run("snapshot", "delete", {}, { id });
  assertEquals(again.data.status, "not_found");
  assert(
    (await failure(h.run("snapshot", "get", {}, { id }))).includes("not found"),
  );
  const [synced] = await h.run("snapshot", "sync", { snapshotId: id });
  assertEquals(synced.data.existed, false);
  // A template is not a snapshot, though the same call deletes both.
  h.fake.requests.length = 0;
  await h.run("snapshot", "delete", {}, { id: "base" });
  assertEquals(h.fake.calls(/DELETE/), []);
  await failure(h.run("snapshot", "get", {}, { id: "../x" }));
});

// --- Secrets ---

const SECRET = { name: "My-Key", value: "secret-value" };

scenario("a secret is created, changed and deleted", async (h) => {
  const [made] = await h.run("secret", "create", {
    ...SECRET,
    metadata: { owner: "me" },
  });
  assertEquals([made.name, made.data.placeholder], [
    "my-key",
    "${e2b.secrets.my-key}",
  ]);
  assert(
    (await failure(h.run("secret", "create", SECRET))).includes("Run update"),
  );
  const [changed] = await h.run("secret", "update", {
    ...SECRET,
    value: "another-value",
  });
  assertEquals(changed.data.currentVersion, 2);
  assertEquals(changed.data.placeholder, made.data.placeholder);
  assertEquals(changed.data.metadata, { owner: "me" });
  assertEquals((await h.run("secret", "list")).length, 1);
  await h.run("secret", "get", {}, { name: String(made.data.secretID) });
  assert(!JSON.stringify(h.written).includes("-value"));

  const [gone] = await h.run("secret", "delete", {}, { name: "My-Key" });
  assertEquals([gone.deleted, gone.name, gone.data.status], [
    true,
    "my-key",
    "deleted",
  ]);
  const [again] = await h.run("secret", "sync", SECRET);
  assertEquals([again.name, again.data.status], ["my-key", "not_found"]);
  for (const method of ["get", "update"]) {
    const message = await failure(h.run("secret", method, SECRET));
    assert(message.includes("not found"), message);
  }
});

scenario("a secret's value stays out of errors", async (h) => {
  const message = await failure(
    h.run("secret", "create", { name: "a", value: "refused" }),
  );
  assert(message.includes("bad value ***"), message);
  assert(
    (await failure(h.run("secret", "create", { name: "a" }))).includes(
      "Set value",
    ),
  );
});

scenario("a lost answer does not make a second secret", async (h) => {
  h.fake.faults.push({ match: /POST \/secrets/, lose: true });
  await h.run("secret", "create", SECRET);
  assertEquals(h.fake.secrets.size, 1);
});

scenario("a randomized placeholder is kept as a credential", async (h) => {
  const own = { ...SECRET, randomizedPlaceholder: true };
  const [made] = await h.run("secret", "create", own);
  assertEquals(made.data.placeholder, undefined);
  const placeholder = made.data.randomPlaceholder;
  assertEquals(placeholder, "${e2b.secrets.v2.random}");

  const network = {
    rules: {
      "a.example": [{ transform: { headers: { Key: placeholder } } }],
      "b.example": [{
        transform: { headers: { Plain: "x", Key: placeholder } },
      }],
    },
  };
  await h.run("sandbox", "create", { name: "one", network });
  // A rule that is newer than the definition is kept.
  const live = h.fake.named("one").network as { rules: Doc };
  const added = { "c.example": [{ transform: { headers: { New: "y" } } }] };
  live.rules = { ...live.rules, ...added };
  await h.run("sandbox", "fork", { name: "one", network }, { newName: "two" });
  const sent = () =>
    h.fake.requests.findLast(({ method, path }) =>
      method === "POST" && path === "/v2/sandboxes"
    )!.body!.network as Doc;
  assertEquals(sent().rules, { ...network.rules, ...added });
  assert(h.warnings[0].includes("two may lack"), "of the newer rule");

  // Without it, and with the rules of one address the other way round.
  const plain = { transform: { headers: { Plain: "x" } } };
  const both = { transform: { headers: { Other: "z", Key: placeholder } } };
  const ordered = { rules: { "a.example": [plain, both] } };
  const turned = { rules: { "a.example": [both, plain] } };
  await h.run("sandbox", "create", { name: "four", network: ordered });
  h.warnings.length = 0;
  await h.run("sandbox", "fork", { name: "four", network: turned }, {
    newName: "five",
  });
  assertEquals(sent().rules, ordered.rules);
  assertEquals(h.warnings, []);
  // A header next to a plain one is missed by nobody but swamp.
  await h.run("sandbox", "fork", {}, { name: "four", newName: "six" });
  assertEquals(h.warnings.length, 1);

  h.fake.secrets.get(String(made.data.secretID))!.placeholder = null;
  const [listed] = await h.run("secret", "list");
  assert(!("randomPlaceholder" in listed.data));

  const [gone] = await h.run("secret", "delete", own);
  assert(!("randomPlaceholder" in gone.data));
}, { create: false });

// --- Templates ---

const TEMPLATE = { name: "tools", fromImage: "debian" };

/** The step that a build was started with. */
const started = (h: Harness) =>
  h.fake.requests.findLast(({ path }) => /\/builds\/[^/]+$/.test(path))!.body!;

scenario("a template is built from steps and files", async (h) => {
  const files = `${h.fake.home}/my app`;
  await Deno.mkdir(`${files}/sub/node_modules`, { recursive: true });
  await Deno.writeTextFile(`${files}/run.sh`, "echo hi");
  await Deno.chmod(`${files}/run.sh`, 0o755);
  await Deno.writeTextFile(`${files}/sub/node_modules/x`, "x");
  await Deno.writeTextFile(`${files}/sub/a.log`, "x");
  await Deno.writeTextFile(`${files}/sub/${"é".repeat(70)}`, "long");
  await Deno.symlink("run.sh", `${files}/link`);
  const globals = {
    ...TEMPLATE,
    tags: ["default", "v1"],
    cpuCount: 2,
    startCmd: "serve",
    fromImageRegistry: { type: "registry", username: "u", password: "hidden" },
    steps: [
      { env: { A: "1", B: "2" } },
      { run: "make", user: "root" },
      { copy: files, to: "/srv", exclude: ["node_modules/", "sub/*.log"] },
      { copy: `${files}/run.sh`, to: "/bin/run", user: "root", mode: "755" },
      { workdir: "/srv" },
      { user: "app" },
    ],
  };
  const written = await h.run("template", "build", globals);
  assertEquals(written.map(({ spec, name }) => [spec, name]), [
    ["build", "tools.build"],
    ["build", "tools.build"],
    ["state", "tools"],
  ]);
  const [early, build, state] = written.map(({ data }) => data);
  assertEquals([early.status, early.buildID], ["waiting", build.buildID]);
  assertEquals(build.status, "ready");
  assert(String(build.log).endsWith("oh no"), "the log is read to its end");
  assertEquals((state.tags as Doc[]).map(({ tag }) => tag), ["default", "v1"]);
  assert(!JSON.stringify(h.written).includes("example.com"), "who made it");
  assert(!JSON.stringify(h.written).includes("hidden"));

  const { steps, ...rest } = started(h);
  const [, , directory, file] = steps as { filesHash: string }[];
  assertEquals(steps, [
    { type: "ENV", args: ["A", "1", "B", "2"] },
    { type: "RUN", args: ["make", "root"] },
    {
      type: "COPY",
      args: ["my app", "/srv", "", ""],
      filesHash: directory.filesHash,
    },
    {
      type: "COPY",
      args: ["run.sh", "/bin/run", "root", "0755"],
      filesHash: file.filesHash,
    },
    { type: "WORKDIR", args: ["/srv"] },
    { type: "USER", args: ["app"] },
  ]);
  assertEquals(rest, {
    fromImage: "debian",
    fromImageRegistry: globals.fromImageRegistry,
    startCmd: "serve",
    force: false,
  });

  // The system's own tar can read what was packed.
  const out = `${h.fake.home}/out`;
  await Deno.mkdir(out);
  await Deno.writeFile(
    `${out}.tgz`,
    h.fake.uploads.get(directory.filesHash)!,
  );
  const tar = await new Deno.Command("tar", {
    args: ["-xzf", `${out}.tgz`, "-C", out],
  }).output();
  assert(tar.success, new TextDecoder().decode(tar.stderr));
  assertEquals(await Deno.readTextFile(`${out}/my app/run.sh`), "echo hi");
  assertEquals((await Deno.stat(`${out}/my app/run.sh`)).mode! & 0o777, 0o755);
  assertEquals(await Deno.readLink(`${out}/my app/link`), "run.sh");
  assertEquals(
    (await Array.fromAsync(Deno.readDir(`${out}/my app/sub`)))
      .map(({ name }) => name.normalize("NFC")),
    ["é".repeat(70)],
  );

  // The same files are not sent again, and a new date does not change them.
  await Deno.utime(`${files}/run.sh`, 1, 1);
  h.fake.requests.length = 0;
  await h.run("template", "build", globals, { skipCache: true });
  assertEquals(h.fake.calls(/PUT/), []);
  assertEquals(started(h).force, true);
  assertEquals(h.fake.templates.size, 1);
}, { create: false });

scenario("a build that fails says why", async (h) => {
  h.fake.buildEnds = "exit status 3";
  const message = await failure(h.run("template", "build", TEMPLATE));
  assert(message.includes("exit status 3 oh no."), message);
  assert(message.includes('"tools.build"'), message);
  assertEquals(h.written.map(({ data }) => data.status ?? data.buildStatus), [
    "waiting",
    "error",
    "error",
  ]);
}, { create: false });

scenario("a build that swamp loses sight of keeps its record", async (h) => {
  // The first look works, the second does not.
  h.fake.faults.push({ match: /\/status$/ }, {
    match: /\/status$/,
    status: 400,
  });
  const message = await failure(h.run("template", "build", TEMPLATE));
  assert(message.includes("may still be building"), message);
  const { status, buildID, log } = h.last;
  assertEquals([status, typeof buildID], ["unknown", "string"]);
  assert(String(log).includes("FROM"), "the log so far");
  h.fake.faults[0].times = 0;
  h.fake.faults[1].times = 1;
  assert(
    (await failure(h.run("template", "build", TEMPLATE))).includes(
      "may still be building",
    ),
    "refused at the first look",
  );

  h.fake.faults.push({ match: /POST .*\/builds\//, status: 400 });
  assert(
    (await failure(h.run("template", "build", TEMPLATE))).includes(
      "did not start",
    ),
  );
  assertEquals(h.last.status, "not_started");
}, { create: false });

scenario("a build that takes too long goes on", async (h) => {
  h.fake.buildEnds = "never";
  const message = await failure(
    h.run("template", "build", TEMPLATE, { timeoutSeconds: 0.05 }),
  );
  assert(message.includes("E2B goes on with it"), message);
  assertEquals(h.written[1].data.status, "building");
}, { create: false });

scenario("lost answers do not start a second build", async (h) => {
  h.fake.faults.push(
    { match: /POST \/v3\/templates/, lose: true },
    { match: /POST .*\/builds\//, lose: true },
  );
  const [, { data }] = await h.run("template", "build", TEMPLATE);
  assertEquals(data.status, "ready");
  assertEquals(h.fake.calls(/POST \/v3/).length, 2);
}, { create: false });

scenario("a build refuses what cannot work before it starts", async (h) => {
  const cases: [Doc, string][] = [
    [{ fromImage: undefined }, "either fromImage"],
    [{ fromTemplate: "base" }, "either fromImage"],
    [{ steps: [{ copy: "/no/such/file", to: "/" }] }, "Cannot read"],
    [{
      fromImage: undefined,
      fromTemplate: "base",
      fromImageRegistry: { type: "gcp", serviceAccountJson: "{}" },
    }, "needs fromImage"],
  ];
  for (const [change, text] of cases) {
    const message = await failure(
      h.run("template", "build", { ...TEMPLATE, ...change }),
    );
    assert(message.includes(text), message);
  }
  const large = `${h.fake.home}/large`;
  await Deno.writeTextFile(large, "");
  await Deno.truncate(large, 101 * 1024 * 1024);
  const tooLarge = await failure(
    h.run("template", "build", {
      ...TEMPLATE,
      steps: [{ copy: large, to: "/" }],
    }),
  );
  assert(tooLarge.includes("with exclude"), tooLarge);
  for (const step of [{ rum: "x" }, { copy: "x" }, { run: "x", to: "y" }]) {
    await failure(h.run("template", "build", { ...TEMPLATE, steps: [step] }));
  }
  assertEquals(h.fake.requests, []);
}, { create: false });

scenario("a failed upload does not show its address", async (h) => {
  const file = `${h.fake.home}/f`;
  await Deno.writeTextFile(file, "x");
  h.fake.faults.push({ match: /PUT \/store/, status: 403 });
  const message = await failure(
    h.run("template", "build", {
      ...TEMPLATE,
      steps: [{ copy: file, to: "/" }],
    }),
  );
  assert(message.includes('the files of "f": the store answered 403'), message);
  assert(!message.includes("sign"), message);
  assertEquals(h.last.status, "not_started");
}, { create: false });

scenario("templates are tagged, shared and listed", async (h) => {
  await h.run("template", "build", TEMPLATE);
  const tags = ([{ data }]: Written[]) =>
    (data.tags as Doc[]).map(({ tag }) => tag);
  assertEquals(
    tags(
      await h.run("template", "add_tags", TEMPLATE, { tags: ["v1", "v2"] }),
    ),
    ["default", "v1", "v2"],
  );
  assertEquals(
    tags(await h.run("template", "remove_tags", TEMPLATE, { tags: ["v1"] })),
    ["default", "v2"],
  );
  const [open] = await h.run("template", "set_public", TEMPLATE, {
    public: true,
  });
  assertEquals(open.data.public, true);
  for (const name of ["b", "c"]) h.fake.addTemplate(name);
  assertEquals(
    (await h.run("template", "list")).map(({ name }) => name),
    ["tools", "b", "c"],
  );
}, { create: false });

scenario("deleting a template leaves snapshots alone", async (h) => {
  await h.run("sandbox", "snapshot");
  const id = String(h.last.snapshotID).split(":")[0];
  const message = await failure(
    h.run("template", "delete", {}, { name: id }),
  );
  assert(message.includes("use the snapshot model"), message);
  assertEquals(h.fake.snapshots.size, 1);

  h.fake.addTemplate("tools");
  const [gone] = await h.run("template", "delete", TEMPLATE);
  assertEquals([gone.deleted, gone.data.status], [true, "deleted"]);
  const [again] = await h.run("template", "sync", TEMPLATE);
  assertEquals([again.deleted, again.data.status], [true, "not_found"]);
  for (const name of ["tools", "a:b", "../x"]) {
    await failure(h.run("template", "get", {}, { name }));
  }
});

// --- Volumes ---

const VOLUME = { name: "cache" };

scenario("a volume is created, listed and deleted", async (h) => {
  const [made] = await h.run("volume", "create", VOLUME);
  assertEquals([made.name, Object.keys(made.data)], [
    "cache",
    ["volumeID", "name"],
  ]);
  assert(
    (await failure(h.run("volume", "create", VOLUME))).includes("exists"),
  );
  await h.run("volume", "create", { name: "other" });
  assertEquals((await h.run("volume", "list")).length, 2);
  const id = String(made.data.volumeID);
  assertEquals(
    (await h.run("volume", "get", {}, { name: id }))[0].name,
    "cache",
  );
  const [gone] = await h.run("volume", "delete", VOLUME);
  assertEquals([gone.deleted, gone.data.status], [true, "deleted"]);
  const [again] = await h.run("volume", "sync", VOLUME);
  assertEquals([again.deleted, again.data.status], [true, "not_found"]);
  await failure(h.run("volume", "get", VOLUME));
  assertEquals(h.fake.volumes.size, 1);
  assert(!JSON.stringify(h.written).includes("token-"));
}, { create: false });

scenario("a lost answer still gives the volume that was made", async (h) => {
  h.fake.faults.push({ match: /POST \/volumes/, lose: true });
  await h.run("volume", "create", VOLUME);
  assertEquals(h.last.name, "cache");
  assertEquals(h.fake.calls(/POST \/volumes/).length, 1);
  // One that was not made is an error.
  h.fake.faults.push({ match: /POST \/volumes/, status: 500 });
  await failure(h.run("volume", "create", { name: "other" }));
}, { create: false });

scenario("a volume in use is only deleted when forced", async (h) => {
  await h.run("volume", "create", VOLUME);
  const volumeMounts = [{ name: "cache", path: "/mnt" }];
  await h.run("sandbox", "create", { name: "user", volumeMounts });
  // A copy needs the mounts too, whichever definition makes it.
  await h.run("sandbox", "fork", {}, { name: "user", newName: "copy" });
  assertEquals(h.fake.named("copy").volumeMounts, volumeMounts);
  await h.run("sandbox", "pause", {}, { name: "copy" });
  const message = await failure(h.run("volume", "delete", VOLUME));
  assert(message.includes("in use by user, copy."), message);
  assertEquals(h.fake.volumes.size, 1);
  await h.run("volume", "delete", VOLUME, { force: true });
  assertEquals(h.fake.volumes.size, 0);
}, { create: false });

scenario("files go to and from a volume", async (h) => {
  await h.run("volume", "create", VOLUME);
  const local = `${h.fake.home}/local`;
  const back = `${h.fake.home}/back`;
  await Deno.writeTextFile(local, "some content");
  const [up] = await h.run("volume", "upload", VOLUME, {
    source: local,
    destination: "/a b/é#?.txt",
    mode: "755",
  });
  assertEquals([up.name, up.data.size], ["cache.file", 12]);
  assertEquals(
    h.fake.requests.findLast(({ method }) => method === "PUT")!.query.mode,
    "493",
  );
  h.fake.faults.push({ match: /GET .*\/file$/, lose: true });
  const [down] = await h.run("volume", "download", VOLUME, {
    source: "/a b/é#?.txt",
    destination: back,
  });
  assertEquals(await Deno.readTextFile(back), "some content");
  assertEquals(down.data.sha256, up.data.sha256);
  assertEquals((await Deno.stat(back)).mode! & 0o022, 0);

  const paths = async (args: Doc) =>
    ((await h.run("volume", "list_files", VOLUME, args))[0].data.files as Doc[])
      .map(({ path }) => path);
  assertEquals(await paths({}), ["/a b"]);
  assertEquals(await paths({ depth: 2 }), ["/a b", "/a b/é#?.txt"]);

  const refused = async (method: string, args: Doc, text: string) => {
    const message = await failure(h.run("volume", method, VOLUME, args));
    assert(message.includes(text), message);
    assert(!message.includes("token-"));
  };
  await refused("download", { source: "/a b", destination: back }, "directory");
  await refused("download", { source: "/no", destination: back }, "no such");
  await refused("upload", { source: h.fake.home, destination: "/x" }, "not a");
  await refused("upload", { source: local, destination: "/x/" }, "not a dir");
  for (let i = 0; i < 2; i++) {
    await h.run("volume", "delete_path", VOLUME, { path: "/a b" });
  }
  assertEquals(h.fake.content.size, 0);
}, { create: false });

scenario("list is not limited by the definition's metadata", async (h) => {
  await h.run("sandbox", "create", { name: "other" });
  const listed = await h.run("sandbox", "list", { metadata: { team: "a" } });
  assertEquals(listed.length, 2);
});
