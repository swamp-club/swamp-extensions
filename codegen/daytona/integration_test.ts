// Runs the generated models against the stand-in server.
//
// The models are generated from a small document in the shape of Daytona's
// (testFixtures.ts), type-checked and imported from a temporary folder, so
// these tests cover what users run.

import { assert, assertEquals, assertRejects } from "@std/assert";
import { FakeDaytona } from "./fakeServer.ts";
import {
  generateDaytonaLibFile,
  generateDaytonaModel,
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

const dir = await Deno.makeTempDir({ prefix: "daytona-models-" });
await Deno.mkdir(`${dir}/_lib`);
for (const name of LIB_FILES) {
  await Deno.writeTextFile(`${dir}/_lib/${name}`, generateDaytonaLibFile(name));
}
for (const model of MODEL_NAMES) {
  await Deno.writeTextFile(
    `${dir}/${model}.ts`,
    generateDaytonaModel({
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
  image: await load("image"),
  secret: await load("secret"),
  volume: await load("volume"),
  registry: await load("registry"),
};
const { timing } = await import(`file://${dir}/_lib/daytona.ts`) as {
  timing: Record<string, number>;
};
Object.assign(timing, {
  retryDelayMs: 1,
  pollMs: 5,
  lostStartMs: 20,
  busyMs: 200,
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
  readonly fake = new FakeDaytona();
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
      Deno.env.set("DAYTONA_V2_API_URL", h.fake.url);
      Deno.env.delete("DAYTONA_API_KEY");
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

scenario("create sends the settings and records the sandbox", async (h) => {
  const written = await h.run("sandbox", "create", {
    env: { KEY: "secret-value" },
    labels: { team: "a" },
    lifecycle_policy: { timeout_seconds: 900 },
  });
  const sent = h.fake.requests.find(({ method }) => method === "POST")!;
  assertEquals(sent.path, "/sandboxes");
  const { idempotency_key, ...body } = sent.body!;
  assert(idempotency_key);
  assertEquals(body, {
    create_timeout_seconds: 300,
    env: { KEY: "secret-value" },
    labels: { team: "a" },
    lifecycle_policy: { timeout_seconds: 900 },
    name: "box",
    persistent: true,
  });
  assertEquals(written.at(-1)!.name, "box");
  assertEquals(h.last.status, "running");
  assert(!JSON.stringify(written).includes("secret-token"), "token is stored");
}, { create: false });

scenario("create waits until the sandbox runs", async (h) => {
  h.fake.slowness = 3;
  const written = await h.run("sandbox", "create");
  assertEquals(written.map(({ data }) => data.status), ["queued", "running"]);
}, { create: false });

scenario("create refuses a name that is taken", async (h) => {
  const message = await failure(h.run("sandbox", "create"));
  assert(message.includes('"box" already exists'), message);
  assertEquals(h.fake.sandboxes.size, 1);
});

scenario("a repeated create makes one sandbox", async (h) => {
  h.fake.faults.push({ match: /^POST \/sandboxes$/, lose: true });
  await h.run("sandbox", "create");
  assertEquals(h.fake.calls(/^POST/).length, 2);
  assertEquals(h.fake.sandboxes.size, 1);
}, { create: false });

scenario("a create whose answers are all lost is found again", async (h) => {
  h.fake.faults.push({ match: /^POST \/sandboxes$/, lose: true, times: 99 });
  await h.run("sandbox", "create");
  assertEquals(h.last.id, h.fake.named("box").id);
  assert(h.warnings[0].includes("was lost"));
}, { create: false });

scenario("a sandbox that fails to start is deleted again", async (h) => {
  h.fake.startsAs = "failed";
  const message = await failure(h.run("sandbox", "create"));
  assert(message.includes("failed: queue_timed_out. It was deleted"), message);
  assertEquals(h.fake.named("box").status, "deleted");
  assert(h.written.at(-1)!.deleted);
  h.fake.startsAs = "running";
  await h.run("sandbox", "create");
  assertEquals(h.last.status, "running");
}, { create: false });

scenario("errors do not show secrets", async (h) => {
  h.fake.faults.push({
    match: /^POST \/sandboxes$/,
    status: 400,
    code: "BAD_REQUEST",
    message: "bad value secret-value for key test-key",
  });
  const message = await failure(
    h.run("sandbox", "create", { env: { KEY: "secret-value" } }),
  );
  assert(message.includes("BAD_REQUEST: bad value *** for key ***"), message);
}, { create: false });

scenario("a missing or bad key is explained", async (h) => {
  const missing = await failure(
    h.run("sandbox", "list", { apiKey: undefined }),
  );
  assert(missing.includes("DAYTONA_API_KEY"), missing);
  const bad = await failure(h.run("sandbox", "list", { apiKey: "wrong-key" }));
  assert(bad.includes("Check the API key") && !bad.includes("wrong-key"), bad);
  Deno.env.set("DAYTONA_API_KEY", "test-key");
  await h.run("sandbox", "list", { apiKey: undefined });
});

scenario("limits are waited for", async (h) => {
  h.fake.faults.push({
    match: /search/,
    status: 429,
    headers: { "Retry-After": "0" },
    times: 2,
  });
  await h.run("sandbox", "list");
  assertEquals(h.fake.calls(/search/).length, 3);
});

scenario("an answer that is no object is not repeated", async (h) => {
  h.fake.faults.push({ match: /labels$/, text: "[]", times: 9 });
  const message = await failure(
    h.run("sandbox", "set_labels", {}, { labels: {} }),
  );
  assert(message.includes("returned no object"), message);
  assertEquals(h.fake.calls(/labels$/).length, 1);
});

// --- Finding ---

scenario("a sandbox is found by record, name and ID", async (h) => {
  h.fake.unindexed.add("box");
  await h.run("sandbox", "get");
  assertEquals(h.fake.calls(/search/), [], "the record has its ID");
  const other = h.fake.add({ name: "other" });
  await h.run("sandbox", "get", {}, { name: "other" });
  assertEquals(h.last.id, other.id);
  h.fake.add({ name: "with.dot" });
  const { id } = h.fake.named("with.dot");
  await h.run("sandbox", "get", {}, { name: id });
  assertEquals(h.written.at(-1)!.name, id);
});

scenario("a prefix of a name is not that name", async (h) => {
  h.fake.add({ name: "other-1" });
  assert(
    (await failure(h.run("sandbox", "get", {}, { name: "other" })))
      .includes('"other" not found'),
  );
});

scenario("two sandboxes with one name are told apart by ID", async (h) => {
  const ids = [
    h.fake.add({ name: "twin" }).id,
    h.fake.add({ name: "twin" }).id,
  ];
  const message = await failure(
    h.run("sandbox", "delete", {}, { name: "twin" }),
  );
  assert(ids.every((id) => message.includes(String(id))), message);
  assert(h.fake.named("twin").status === "running");
});

scenario("list reads every page and leaves out what is gone", async (h) => {
  for (const name of ["a", "b", "c"]) h.fake.add({ name, labels: { t: "1" } });
  h.fake.add({ name: "gone" }).status = "deleted";
  assertEquals(
    (await h.run("sandbox", "list")).map(({ name }) => name),
    ["box", "a", "b", "c"],
  );
  await h.run("sandbox", "list", {}, {
    withLabels: { t: "1" },
    status: "running",
  });
  const { query } = h.fake.requests.at(-1)!;
  assertEquals([query.labels, query.status], ['{"t":"1"}', "running"]);
});

scenario("sync and delete record what is gone", async (h) => {
  await h.run("sandbox", "delete");
  assertEquals([h.last.status, h.last.existed], ["deleted", true]);
  assert(h.written.at(-1)!.deleted);
  await h.run("sandbox", "delete");
  assertEquals([h.last.status, h.last.existed], ["not_found", false]);
  await h.run("sandbox", "sync");
  assertEquals(h.last.status, "not_found");
  assert((await failure(h.run("sandbox", "get"))).includes("not found"));
});

// --- Commands ---

scenario("exec stores what a command prints", async (h) => {
  const data = await h.exec('echo out; echo "$KEY" >&2', {
    commandEnv: { KEY: "value" },
    runAs: "someone",
  });
  assertEquals(
    [data.stdout, data.stderr, data.exitCode, data.truncated, data.timedOut],
    ["out\n", "value\n", 0, false, false],
  );
  assertEquals(h.written.at(-1)!.name, "box.exec");
  const start = h.fake.requests.find(({ path, method }) =>
    method === "POST" && path.endsWith("/processes")
  )!;
  assertEquals(start.body!.user, "someone");
  assert(!start.headers.get("Authorization")!.includes("test-key"));
  assertEquals(h.fake.commands, [], "its record is deleted");
});

scenario("exit codes fail the method unless accepted", async (h) => {
  const message = await failure(h.exec("echo why; exit 3"));
  assert(message.includes("exited 3"), message);
  assertEquals(h.last.stdout, "why\n");
  await h.exec("exit 3", { okExitCodes: [0, 3] });
  await h.exec("exit 9", { okExitCodes: "any" });
});

scenario("a command that takes too long is stopped", async (h) => {
  const message = await failure(
    h.exec("echo early; exec sleep 30", {
      timeoutSeconds: 0.3,
      okExitCodes: "any",
    }),
  );
  assert(message.includes("stopped after 0.3 seconds"), message);
  assertEquals([h.last.stdout, h.last.exitCode, h.last.timedOut], [
    "early\n",
    124,
    true,
  ]);
});

scenario("a command outlasts one wait", async (h) => {
  timing.holdMs = 30;
  try {
    assertEquals((await h.exec("sleep 0.3; echo done")).stdout, "done\n");
    assert(h.fake.calls(/\/wait$/).length > 2);
  } finally {
    timing.holdMs = 50_000;
  }
});

scenario("output is cut at a whole character", async (h) => {
  const data = await h.exec("printf 'aéé'", { maxOutputBytes: 4 });
  assertEquals([data.stdout, data.truncated], ["aé", true]);
  h.fake.truncatedHead = true;
  assertEquals((await h.exec("echo a")).truncated, true);
});

scenario("a command whose start got no answer runs once", async (h) => {
  h.fake.faults.push({ match: /^POST .*\/processes$/, lose: true });
  await h.exec("echo x >> count; cat count");
  assertEquals(h.last.stdout, "x\n");
  assertEquals(h.fake.calls(/^POST .*\/processes$/).length, 1);
});

scenario("a command that never started is not repeated", async (h) => {
  h.fake.faults.push({ match: /^POST .*\/processes$/, status: 502 });
  const message = await failure(h.exec("echo x >> count"));
  assert(message.includes("did not start"), message);
  assertEquals(h.fake.calls(/^POST .*\/processes$/).length, 1);
  const refused = await failure(h.exec("true", { cwd: "/missing" }));
  assert(refused.includes('cwd "/missing" does not exist'), refused);
});

scenario("a sandbox gets more time while a command runs", async (h) => {
  const policy = h.fake.named("box").lifecycle_policy as Doc;
  policy.timeout_at = new Date(Date.now() + 1000).toISOString();
  await h.exec("sleep 0.2");
  const sent = h.fake.requests.filter(({ method }) => method === "PATCH");
  assertEquals(sent.map(({ body }) => body), [{ timeout_seconds: 300 }]);
});

scenario("a finished command does not wait for a slow check", async (h) => {
  // The first read finds the sandbox, and the second is the check.
  const { id } = h.fake.named("box");
  const slow = { match: /^$/, delayMs: 3000 };
  h.fake.faults.push(slow);
  const { push } = h.fake.requests;
  h.fake.requests.push = function (...items) {
    if (items[0].path.endsWith("/access-token")) {
      slow.match = new RegExp(`^GET /sandboxes/${id}$`);
    }
    return push.apply(this, items);
  };
  timing.extendCheckMs = 1;
  const started = Date.now();
  try {
    await h.exec("sleep 0.2");
  } finally {
    timing.extendCheckMs = 10;
  }
  assertEquals(slow.match.source === "^$", false);
  assert(Date.now() - started < 2000, "it waited");
});

scenario("exec says when the sandbox went away", async (h) => {
  const running = h.exec("sleep 5");
  while (!h.fake.calls(/\/wait$/).length) {
    await new Promise((done) => setTimeout(done, 5));
  }
  h.fake.named("box").status = "deleted";
  h.fake.faults.push({ match: /\/wait$/, status: 500, times: 99 });
  const message = await failure(running);
  assert(message.includes("the sandbox was deleted"), message);
});

// --- Files ---

scenario("files are the same after going both ways", async (h) => {
  const local = await Deno.makeTempDir();
  try {
    const bytes = crypto.getRandomValues(new Uint8Array(50_000));
    await Deno.writeFile(`${local}/in`, bytes);
    const [{ name, data }] = await h.run("sandbox", "upload", {}, {
      source: `${local}/in`,
      destination: "/new dir/é.bin",
      mode: "700",
    });
    assertEquals([name, data.size], ["box.file", 50_000]);
    await h.run("sandbox", "download", {}, {
      source: "/new dir/é.bin",
      destination: `${local}/out`,
    });
    assertEquals(await Deno.readFile(`${local}/out`), bytes);
    assertEquals((await Deno.stat(`${local}/out`)).mode! & 0o777, 0o700);
    assertEquals(h.last.sha256, data.sha256);
    const wrong = await failure(h.run("sandbox", "download", {}, {
      source: "/new dir",
      destination: `${local}/out`,
    }));
    assert(wrong.includes("is a directory"), wrong);
    assertEquals([...Deno.readDirSync(local)].length, 2, "nothing left over");
  } finally {
    await Deno.remove(local, { recursive: true });
  }
});

// --- Pause, stop, start ---

scenario("pause, stop and start wait for the result", async (h) => {
  h.fake.slowness = 2;
  await h.run("sandbox", "pause");
  assertEquals(h.last.status, "paused");
  await h.run("sandbox", "pause");
  assertEquals(h.fake.calls(/\/pause$/).length, 1, "it was paused already");
  const message = await failure(h.run("sandbox", "stop"));
  assert(message.includes("is paused; run start first"), message);
  await h.run("sandbox", "start");
  assertEquals(h.last.status, "running");
  await h.run("sandbox", "stop");
  assertEquals(h.last.status, "stopped");
  await h.run("sandbox", "start");
  assertEquals(
    h.fake.calls(/\/(resume|start)$/).map((c) => c.split("/").at(-1)),
    [
      "resume",
      "start",
    ],
  );
});

scenario("pause and stop go on when their answer was lost", async (h) => {
  h.fake.slowness = 3;
  for (const [how, status] of [["pause", "paused"], ["stop", "stopped"]]) {
    h.fake.faults.push({ match: new RegExp(`/${how}$`), lose: true });
    await h.run("sandbox", how);
    assertEquals(h.last.status, status);
    assertEquals(h.fake.calls(new RegExp(`/${how}$`)).length, 2);
    await h.run("sandbox", "start");
  }
  // A refusal for any other reason stays one.
  h.fake.faults.push({ match: /\/pause$/, status: 409, message: "not now" });
  const message = await failure(h.run("sandbox", "pause"));
  assert(message.includes("not now"), message);
});

scenario("exec resumes a paused sandbox", async (h) => {
  await h.run("sandbox", "pause");
  assertEquals((await h.exec("echo hi")).stdout, "hi\n");
});

scenario("a sandbox that is not persistent says so", async (h) => {
  for (
    const [method, args] of [["pause", {}], ["stop", {}], ["fork", {
      newName: "copy",
    }]] as const
  ) {
    const message = await failure(h.run("sandbox", method, {}, args));
    assert(message.includes("is not persistent"), message);
  }
}, { create: { persistent: false } });

// --- Changing ---

scenario("set_lifecycle and set_labels change a sandbox", async (h) => {
  await h.run("sandbox", "set_lifecycle", {}, { timeout_seconds: 60 });
  assertEquals((h.last.lifecycle_policy as Doc).timeout_seconds, 60);
  assertEquals((h.last.lifecycle_policy as Doc).on_timeout, "pause");
  const message = await failure(h.run("sandbox", "set_lifecycle"));
  assert(message.includes("at least one of"), message);
  await h.run("sandbox", "set_labels", {}, { labels: { b: "2" } });
  assertEquals(h.last.labels, { b: "2" });
});

scenario("update_network replaces the rules it has read", async (h) => {
  const rules = { allow_domains: ["a.com"] };
  h.fake.faults.push({ match: /^PUT .*network-policy$/, status: 412 });
  await h.run("sandbox", "update_network", { network_policy: rules });
  assertEquals(h.last.network_policy, rules);
  // Its answer is lost, so the repeat has an old version.
  h.fake.faults.push({ match: /^PUT .*network-policy$/, lose: true });
  await h.run("sandbox", "update_network", { network_policy: {} });
  assertEquals(h.fake.named("box").network_policy, null);
  h.fake.faults.push({
    match: /^PUT .*network-policy$/,
    status: 412,
    code: "STALE",
    times: 9,
  });
  const stale = await failure(
    h.run("sandbox", "update_network", { network_policy: rules }),
  );
  assert(stale.includes("STALE"), stale);
  const unset = await failure(h.run("sandbox", "update_network"));
  assert(unset.includes("Set network_policy"), unset);
});

scenario("ports are opened and closed", async (h) => {
  const [open] = await h.run("sandbox", "expose_port", {}, { port: 8000 });
  assertEquals([open.name, open.data.public], ["box.port-8000", false]);
  assert(String(open.data.url).startsWith("https://8000-"));
  const [closed] = await h.run("sandbox", "close_port", {}, { port: 8000 });
  assertEquals([closed.name, closed.deleted], ["box.port-8000", true]);
});

// --- Snapshots and forks ---

scenario("a snapshot is waited for and restored", async (h) => {
  await h.run("sandbox", "pause");
  const [{ name, data }] = await h.run("sandbox", "snapshot", {}, {
    snapshotName: "prepared",
  });
  assertEquals([name, data.name, data.status], [
    "box.snapshot",
    "prepared",
    "ready",
  ]);
  await h.run("sandbox", "create", { name: "copy", snapshot: "prepared" });
  const sent = h.fake.requests.find(({ path }) =>
    path === "/sandboxes/from-snapshot"
  )!;
  assertEquals(Object.keys(sent.body!).sort(), [
    "create_timeout_seconds",
    "idempotency_key",
    "name",
    "snapshot",
  ]);
  const message = await failure(
    h.run("sandbox", "create", { name: "c", snapshot: "prepared", cpu: 1 }),
  );
  assert(message.includes("takes cpu from the snapshot"), message);
  const taken = await failure(
    h.run("sandbox", "snapshot", {}, { snapshotName: "prepared" }),
  );
  assert(taken.includes("already exists"), taken);
});

scenario("a snapshot whose answer is lost is found", async (h) => {
  h.fake.faults.push({ match: /^POST .*\/snapshots$/, lose: true });
  await h.run("sandbox", "snapshot", {}, { snapshotName: "prepared" });
  assertEquals(h.last.status, "ready");
  assertEquals(h.fake.calls(/^POST .*\/snapshots$/).length, 1);
});

scenario("snapshots are read, listed and deleted", async (h) => {
  for (const snapshotName of ["a", "b", "c"]) {
    await h.run("sandbox", "snapshot", {}, { snapshotName });
  }
  h.fake.snapshots.set("d", {
    id: "snap_d",
    name: "d",
    status: "ready",
    sandbox_id: "sbx_x",
  });
  assertEquals((await h.run("snapshot", "list")).length, 4);
  assertEquals(
    (await h.run("snapshot", "list", {}, { sandbox: "box" })).length,
    3,
  );
  await h.run("snapshot", "get", {}, { name: "snap_d" });
  assertEquals(h.written.at(-1)!.name, "d");
  h.fake.faults.push({
    match: /^DELETE \/snapshots/,
    status: 409,
    code: "SANDBOX_TRANSITION_IN_PROGRESS",
    times: 2,
  });
  await h.run("snapshot", "delete", { name: "a" });
  assertEquals([h.last.status, h.last.existed], ["deleted", true]);
  h.fake.faults.push({
    match: /^DELETE \/snapshots/,
    status: 409,
    code: "CONFLICT",
    message: "1 sandbox(es) still reference this snapshot",
  });
  const used = await failure(h.run("snapshot", "delete", { name: "b" }));
  assert(used.includes("still reference"), used);
  await h.run("snapshot", "sync", { name: "a" });
  assertEquals(h.last.status, "not_found");
});

scenario(
  "a fork keeps the labels, and the state of a paused one",
  async (h) => {
    h.fake.slowness = 2;
    await h.run("sandbox", "fork", {}, { newName: "copy" });
    assertEquals([h.last.name, h.last.status, h.last.labels], [
      "copy",
      "running",
      { team: "a" },
    ]);
    await h.run("sandbox", "pause");
    await h.run("sandbox", "fork", {}, { newName: "copy2" });
    assertEquals(h.last.status, "paused");
    const taken = await failure(
      h.run("sandbox", "fork", {}, { newName: "copy" }),
    );
    assert(taken.includes("already exists"), taken);
  },
  { create: { labels: { team: "a" } } },
);

// --- Images ---

const ALPINE = {
  name: "tools-1.0",
  source: { type: "registry", ref: "alpine:3.20" },
};

scenario("an image is imported once and waited for", async (h) => {
  const written = await h.run("image", "create", ALPINE);
  assertEquals(written.map(({ name, data }) => [name, data.status]), [
    ["tools-1.0", "pending"],
    ["tools-1.0", "ready"],
  ]);
  const { id } = h.last;
  await h.run("image", "create", ALPINE);
  assertEquals(h.last.id, id, "the same again changes nothing");
  assertEquals(h.fake.requests.find(({ method }) => method === "POST")!.body, {
    name: ALPINE.name,
    source: ALPINE.source,
  });
  const other = await failure(
    h.run("image", "create", {
      ...ALPINE,
      source: { type: "registry", ref: "alpine:3.19" },
    }),
  );
  assert(other.includes("cannot be changed"), other);
  assertEquals(h.fake.images.get("tools-1.0")!.id, id, "it is still there");
}, { create: false });

scenario("a failed build shows its log and can be corrected", async (h) => {
  const image = { name: "tools", dockerfile: "FROM alpine\nRUN exit 3\n" };
  const message = await failure(h.run("image", "create", image));
  assert(message.includes("error: exit code: 3"), message);
  assert(message.length < 600, message);
  assertEquals(h.last.status, "failed");
  assert(String(h.last.error).length > 900, "the record has the whole log");
  await h.run("image", "create", { name: "tools", dockerfile: "FROM alpine" });
  assertEquals(h.last.status, "ready");
}, { create: false });

scenario("a directory is sent as a tar for the build", async (h) => {
  const dir = await Deno.makeTempDir();
  try {
    const long = `${"d".repeat(60)}/${"é".repeat(40)}.txt`;
    await Deno.mkdir(`${dir}/${"d".repeat(60)}`);
    await Deno.mkdir(`${dir}/node_modules`);
    await Deno.writeTextFile(`${dir}/node_modules/big`, "no");
    await Deno.writeTextFile(`${dir}/Dockerfile`, "FROM alpine");
    await Deno.writeTextFile(`${dir}/${long}`, "content");
    await Deno.chmod(`${dir}/Dockerfile`, 0o640);
    await Deno.symlink("Dockerfile", `${dir}/link`);
    const image = {
      name: "app",
      context: dir,
      dockerfile: "Dockerfile",
      exclude: ["node_modules"],
    };
    await h.run("image", "create", image);
    const sent = h.fake.requests.find(({ file }) => file)!;
    assertEquals(sent.body, { name: "app", dockerfile: "Dockerfile" });
    // Read by a tar that is not this one.
    const out = `${dir}-out`;
    await Deno.mkdir(out);
    await Deno.writeFile(`${out}/a.tar`, sent.file!);
    const { success } = await new Deno.Command("tar", {
      args: ["-xf", `${out}/a.tar`, "-C", out],
    }).output();
    assert(success);
    assertEquals(await Deno.readTextFile(`${out}/${long}`), "content");
    assertEquals(await Deno.readLink(`${out}/link`), "Dockerfile");
    assertEquals((await Deno.stat(`${out}/Dockerfile`)).mode! & 0o777, 0o640);
    assertEquals(
      await Deno.stat(`${out}/node_modules`).catch(() => null),
      null,
    );
    await Deno.remove(out, { recursive: true });
    // The same files give the same tar, so Daytona sees that nothing changed.
    await Deno.utime(`${dir}/Dockerfile`, 1, 1);
    await h.run("image", "create", image);
    assertEquals(h.fake.images.size, 1);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
  const missing = await failure(
    h.run("image", "create", { name: "app", context: "/nowhere" }),
  );
  assert(missing.startsWith('Cannot pack "/nowhere"'), missing);
}, { create: false });

scenario("an image needs one source", async (h) => {
  for (const extra of [{}, { ...ALPINE, dockerfile: "FROM alpine" }]) {
    const message = await failure(
      h.run("image", "create", { name: "x", ...extra }),
    );
    assert(message.includes("Set either source"), message);
  }
  assertEquals(h.fake.requests.length, 0);
}, { create: false });

scenario("images are read, listed and deleted", async (h) => {
  h.fake.images.set("base", { id: "img_b", name: "base", platform: true });
  for (const name of ["a", "b", "c"]) {
    await h.run("image", "create", { ...ALPINE, name });
  }
  assertEquals((await h.run("image", "list")).length, 3);
  const own = await failure(h.run("image", "delete", { name: "base" }));
  assert(own.includes("an image of Daytona's"), own);
  h.fake.faults.push({
    match: /^DELETE \/images/,
    status: 409,
    code: "SANDBOX_TRANSITION_IN_PROGRESS",
  });
  await h.run("image", "delete", {}, { name: "a" });
  assertEquals([h.last.status, h.last.existed], ["deleted", true]);
  assert(h.written.at(-1)!.deleted);
  await h.run("image", "sync", { name: "a" });
  assertEquals(h.last.status, "not_found");
}, { create: false });

scenario("a sandbox is saved as an image", async (h) => {
  h.fake.faults.push({ match: /^POST .*\/images$/, lose: true });
  const [{ name, data }] = await h.run("sandbox", "capture_image", {}, {
    imageName: "from.box",
  });
  assertEquals([name, data.name, data.status], [
    "box.image",
    "from.box",
    "ready",
  ]);
  assertEquals(h.fake.calls(/^POST .*\/images$/).length, 1);
  const taken = await failure(
    h.run("sandbox", "capture_image", {}, { imageName: "from.box" }),
  );
  assert(taken.includes("already exists"), taken);
});

// --- Secrets ---

const SECRET = {
  name: "API_KEY",
  value: "secret-value",
  allowed_domains: ["example.com"],
};

scenario("a secret is created and updated, and never stored", async (h) => {
  await h.run("secret", "create", { ...SECRET, description: "mine" });
  const sent = h.fake.requests.at(-1)!;
  assertEquals([sent.method, sent.headers.get("If-None-Match")], ["PUT", "*"]);
  assertEquals(sent.body, {
    allowed_domains: ["example.com"],
    description: "mine",
    value: "secret-value",
  });
  const taken = await failure(h.run("secret", "create", SECRET));
  assert(taken.includes("Run update"), taken);
  await h.run("secret", "update", {
    name: "API_KEY",
    allowed_domains: ["a.example.com"],
  });
  assertEquals(h.fake.requests.at(-1)!.body, {
    allowed_domains: ["a.example.com"],
  });
  assertEquals([h.last.description, h.last.allowed_domains], [
    "mine",
    ["a.example.com"],
  ]);
  assert(!JSON.stringify(h.written).includes("secret-value"));
  const missing = await failure(
    h.run("secret", "update", { ...SECRET, name: "OTHER" }),
  );
  assert(missing.includes('Secret "OTHER" not found'), missing);
}, { create: false });

scenario("a secret whose answer is lost is made once", async (h) => {
  h.fake.faults.push({ match: /^PUT \/secrets/, lose: true });
  await h.run("secret", "create", SECRET);
  assertEquals(h.last.name, "API_KEY");
  assertEquals(h.fake.calls(/^PUT/).length, 1);
}, { create: false });

scenario("a secret says what it lacks, and errors hide it", async (h) => {
  const pair = {
    access_key_id: "AKIA0123456789ABCDEF",
    secret_access_key: "pair-secret",
  };
  for (
    const [globals, text] of [
      [{ ...SECRET, value: undefined }, "Set value"],
      [{ ...SECRET, allowed_domains: undefined }, "Set allowed_domains"],
      [{ ...SECRET, aws: pair }, "not both"],
      [{ ...SECRET, name: undefined }, "Set name"],
    ] as [Doc, string][]
  ) {
    const message = await failure(h.run("secret", "create", globals));
    assert(message.includes(text), message);
  }
  h.fake.faults.push({
    match: /^PUT \/secrets/,
    status: 400,
    message: "bad secret-value",
  }, { match: /^PUT \/secrets/, status: 400, message: "bad pair-secret" });
  for (const globals of [{}, { value: undefined, aws: pair }]) {
    const message = await failure(
      h.run("secret", "create", { ...SECRET, ...globals }),
    );
    assert(message.includes("bad ***"), message);
  }
}, { create: false });

scenario("a secret is deleted once its sandbox lets go", async (h) => {
  await h.run("secret", "create", SECRET);
  await h.run("secret", "list");
  assertEquals(h.last.name, "API_KEY");
  const held = {
    match: /^DELETE \/secrets/,
    status: 409,
    code: "CONFLICT",
    message: "secret is still referenced by 1 sandbox(es)",
  };
  h.fake.faults.push({ ...held });
  const message = await failure(
    h.run("secret", "delete", { name: "API_KEY" }, { waitSeconds: 0 }),
  );
  assert(message.includes("still referenced"), message);
  h.fake.faults.push({ ...held, times: 3 });
  await h.run("secret", "delete", { name: "API_KEY" });
  assertEquals(h.last.status, "deleted");
  await h.run("secret", "delete", { name: "API_KEY" });
  assertEquals(h.last.status, "not_found");
}, { create: false });

scenario("set_secrets replaces the secrets of a sandbox", async (h) => {
  await h.run("secret", "create", SECRET);
  h.fake.faults.push({ match: /^PUT .*\/secrets$/, status: 412 });
  const secrets = [{ name: "API_KEY", env: "KEY" }];
  // Without the input it takes the definition's.
  await h.run("sandbox", "set_secrets", { secrets });
  assertEquals(h.written.at(-1)!.name, "box.secrets");
  assertEquals([h.last.status, h.last.bindings], ["applied", secrets]);
  await h.run("sandbox", "pause");
  await h.run("sandbox", "set_secrets", {}, { secrets: [] });
  assertEquals([h.last.status, h.last.secrets], ["pending", []]);
  const unknown = await failure(
    h.run("sandbox", "set_secrets", {}, { secrets: ["NOPE"] }),
  );
  assert(unknown.includes("unknown secret"), unknown);
});

// --- Volumes and registries ---

scenario("a volume is created once, listed and deleted", async (h) => {
  const volume = { name: "data", type: "bucket", bucket: { name: "mine" } };
  const disk = await failure(h.run("volume", "create", { name: "data" }));
  assert(disk.includes("Set type to bucket"), disk);
  h.fake.faults.push({ match: /^POST \/volumes/, lose: true });
  await h.run("volume", "create", volume);
  assertEquals(h.fake.requests.findLast(({ body }) => body)!.body, volume);
  assertEquals(h.fake.volumes.size, 1);
  const taken = await failure(h.run("volume", "create", volume));
  assert(taken.includes("already exists"), taken);
  assertEquals((await h.run("volume", "list")).length, 1);
  h.fake.faults.push({
    match: /^DELETE \/volumes/,
    status: 409,
    code: "BUCKET_NOT_EMPTY",
    message: "bucket is not empty",
  });
  const full = await failure(h.run("volume", "delete", volume));
  assert(full.includes("Delete its files first"), full);
  h.fake.faults.push({
    match: /^DELETE \/volumes/,
    status: 409,
    code: "CONFLICT",
  });
  await h.run("volume", "delete", volume);
  assertEquals([h.last.name, h.last.status], ["data", "deleted"]);
  // Daytona still shows it, but it counts as gone.
  await h.run("volume", "sync", volume);
  assertEquals(h.last.status, "not_found");
  assertEquals((await h.run("volume", "list")).length, 0);
}, { create: false });

scenario("a registry's login is set, replaced and deleted", async (h) => {
  const registry = {
    host: "registry.test:5000",
    username: "me",
    password: "secret-value",
  };
  const missing = await failure(
    h.run("registry", "set", { ...registry, password: undefined }),
  );
  assert(missing.includes("Set password"), missing);
  await h.run("registry", "set", registry);
  assertEquals(h.fake.requests.at(-1)!.body, {
    username: "me",
    password: "secret-value",
  });
  await h.run("registry", "set", { ...registry, username: "you" });
  await h.run("registry", "list");
  assertEquals([h.written.at(-1)!.name, h.last.username], [
    "registry.test_5000",
    "you",
  ]);
  await h.run("registry", "delete", { host: registry.host });
  assertEquals([h.last.host, h.last.status], [registry.host, "deleted"]);
  await h.run("registry", "sync", { host: registry.host });
  assertEquals(h.last.status, "not_found");
  assert(!JSON.stringify(h.written).includes("secret-value"));
}, { create: false });
