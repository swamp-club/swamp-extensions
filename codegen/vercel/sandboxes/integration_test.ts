// Runs the generated models against the stand-in server.
//
// The models are generated from a small document in the shape of Vercel's
// (testFixtures.ts), type-checked and imported from a temporary folder, so
// these tests cover what users run.

import { assert, assertEquals, assertRejects } from "@std/assert";
import { FakeVercel } from "./fakeServer.ts";
import { FIXTURE_SPEC } from "./testFixtures.ts";
import {
  generateSandboxLibFile,
  generateSandboxModel,
  LIB_FILES,
  MODEL_NAMES,
  type ModelName,
} from "./generator.ts";

type Doc = Record<string, unknown>;

interface Loaded {
  model: {
    version: string;
    globalArguments: { parse(value: unknown): Doc };
    resources: Record<string, { schema: { parse(value: unknown): Doc } }>;
    methods: Record<string, {
      kind?: string;
      arguments: { parse(value: unknown): Doc };
      execute(args: Doc, context: unknown): Promise<{ dataHandles: Doc[] }>;
    }>;
  };
}

const dir = await Deno.makeTempDir({ prefix: "sandbox-models-" });
await Deno.mkdir(`${dir}/_lib`);
for (const name of LIB_FILES) {
  await Deno.writeTextFile(`${dir}/_lib/${name}`, generateSandboxLibFile(name));
}
for (const model of MODEL_NAMES) {
  await Deno.writeTextFile(
    `${dir}/${model}.ts`,
    generateSandboxModel({
      spec: FIXTURE_SPEC,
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
};
const { timing } = await import(`file://${dir}/_lib/sandbox_api.ts`) as {
  timing: Record<string, number>;
};
Object.assign(timing, {
  retryDelayMs: 1,
  pollMs: 5,
  settleDelayMs: 1,
  settleAttempts: 5,
  killAfterMs: 100,
  commandGraceMs: 300,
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
  readonly fake = new FakeVercel();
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
      token: "test-token",
      teamId: "team_1",
      projectId: "prj_1",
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
      Deno.env.set("VERCEL_API_BASE", h.fake.url);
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

// --- Creating ---

scenario("create sends the settings and stores the sandbox", async (h) => {
  const [state] = await h.run("sandbox", "create", {
    env: { KEY: "secret-value" },
    ports: [3000],
    timeout: 600_000,
    keepLastSnapshots: null,
  });
  const sent = h.fake.requests.find(({ method }) => method === "POST")!;
  assertEquals(sent.path, "/v4/sandboxes");
  assertEquals(sent.query, { teamId: "team_1" });
  assertEquals(sent.body, {
    env: { KEY: "secret-value" },
    ports: [3000],
    timeout: 600_000,
    keepLastSnapshots: null,
    name: "box",
    projectId: "prj_1",
  });
  assertEquals([state.spec, state.name], ["state", "box"]);
  assertEquals(state.data.status, "running");
  assertEquals(
    (state.data.routes as Doc[])[0].url,
    "https://sb-3000.vercel.run",
  );
  assert(!JSON.stringify(state.data).includes("secret-value"));
}, { create: false });

scenario("create refuses a name that is taken", async (h) => {
  await assertRejects(
    () => h.run("sandbox", "create"),
    Error,
    "already exists",
  );
  assertEquals(h.fake.calls(/POST/), []);
});

scenario(
  "create never makes a second sandbox after a lost answer",
  async (h) => {
    h.fake.faults.push({ match: /POST \/v4/, lose: true });
    const [state] = await h.run("sandbox", "create");
    assertEquals(state.data.name, "box");
    assertEquals(h.fake.calls(/POST/).length, 1);
  },
  { create: false },
);

scenario("create reports a server failure that made nothing", async (h) => {
  h.fake.faults.push({ match: /POST \/v4/, status: 500, message: "oops" });
  await assertRejects(() => h.run("sandbox", "create"), Error, "oops");
  assertEquals(h.fake.calls(/POST/).length, 1);
}, { create: false });

scenario("errors hide every secret that was sent", async (h) => {
  const secrets = ["env-s3cret", "git-s3cret", "header-s3cret", "test-token"];
  h.fake.faults.push({
    match: /POST \/v4/,
    status: 400,
    message: `bad ${secrets.join(" ")} https://me:pw@host/x?sig=abc`,
  });
  const error = await assertRejects(() =>
    h.run("sandbox", "create", {
      env: { A: secrets[0] },
      source: { type: "git", url: "https://x.test/r", password: secrets[1] },
      networkPolicy: {
        allow: { "a.test": [{ transform: [{ headers: { K: secrets[2] } }] }] },
      },
    }), Error);
  assertEquals(
    error.message.split("returned ")[1],
    "400: failed: bad *** *** *** *** https://***@host/x?***",
  );
}, { create: false });

// --- Settings and names ---

Deno.test("a misspelled network rule is refused, not dropped", () => {
  const { globalArguments } = MODELS.sandbox;
  const parse = (networkPolicy: Doc) => () =>
    globalArguments.parse({ networkPolicy });
  parse({ mode: "deny-all" })();
  parse({ allow: ["a.test"], subnets: { deny: ["10.0.0.0/8"] } })();
  for (
    const policy of [
      { mode: "custom", allowedDomain: ["a.test"] },
      { mode: "custom", allow: ["a.test"] },
      {},
    ]
  ) {
    let refused = false;
    try {
      parse(policy)();
    } catch {
      refused = true;
    }
    assert(refused, JSON.stringify(policy));
  }
});

scenario("names that address other parts of the API are refused", async (h) => {
  for (const name of ["snapshots", "sessions", "drives", "a/b", ""]) {
    await assertRejects(
      () => h.run("sandbox", "delete", {}, { name }),
      Error,
      "name",
    );
  }
  assertEquals(h.fake.requests, []);
}, { create: false });

scenario("connection settings come from the environment too", async (h) => {
  Deno.env.set("VERCEL_TOKEN", "test-token");
  Deno.env.set("VERCEL_ORG_ID", "team_env");
  Deno.env.set("VERCEL_PROJECT_ID", "prj_1");
  Deno.env.delete("VERCEL_TEAM_ID");
  await h.run("sandbox", "get", {
    token: undefined,
    teamId: undefined,
    projectId: undefined,
  });
  assertEquals(h.fake.requests[0].query, {
    projectId: "prj_1",
    teamId: "team_env",
  });
});

scenario("a missing token or project is explained", async (h) => {
  for (const name of ["VERCEL_TOKEN", "VERCEL_PROJECT_ID"]) {
    Deno.env.delete(name);
  }
  await assertRejects(
    () => h.run("sandbox", "get", { token: undefined }),
    Error,
    "credentials not set",
  );
  await assertRejects(
    () => h.run("sandbox", "get", { projectId: undefined }),
    Error,
    "projectId",
  );
});

Deno.test("source takes the settings of its own type only", () => {
  const ok = (source: Doc) => {
    try {
      MODELS.sandbox.globalArguments.parse({ name: "one", source });
      return true;
    } catch {
      return false;
    }
  };
  assert(ok({ type: "git", url: "https://x.test/r", depth: 1 }));
  assert(ok({ type: "tarball", url: "https://x.test/t.tgz" }));
  assert(ok({ type: "snapshot", snapshotId: "snap_1" }));
  assert(!ok({ type: "git" }));
  assert(!ok({ type: "snapshot", url: "https://x.test/r" }));
  assert(!ok({ type: "tarball", url: "https://x.test/t.tgz", depth: 1 }));
});

scenario("a wrong project is an error, not a missing sandbox", async (h) => {
  const written = h.written.length;
  for (const method of ["create", "get", "sync", "list", "delete", "stop"]) {
    await assertRejects(
      () => h.run("sandbox", method, { projectId: "other" }),
      Error,
      "Check projectId",
    );
  }
  assertEquals(h.written.length, written);
  assertEquals(h.fake.calls(/POST|DELETE/), []);
});

// --- Reading ---

scenario(
  "get stores without starting; sync records a missing one",
  async (h) => {
    h.fake.endSession("box");
    const [state] = await h.run("sandbox", "get");
    assertEquals(state.data.status, "stopped");
    await assertRejects(
      () => h.run("sandbox", "get", {}, { name: "other" }),
      Error,
      "not found",
    );
    const [gone] = await h.run("sandbox", "sync", { name: "other" });
    assertEquals([gone.data.status, gone.deleted], ["not_found", true]);
  },
);

scenario("reads are retried when Vercel fails or limits them", async (h) => {
  h.fake.faults.push(
    { match: /GET/, status: 503 },
    { match: /GET/, status: 429 },
  );
  await h.run("sandbox", "get");
  assertEquals(h.fake.calls().length, 3);
});

scenario("list skips a name that is unsafe to store", async (h) => {
  h.fake.sandboxes.set("a/b", {
    ...h.fake.sandboxes.get("box")!,
    name: "a/b",
  });
  const listed = await h.run("sandbox", "list");
  assertEquals(listed.map(({ name }) => name), ["box"]);
  assertEquals(h.warnings, ["Skipped a sandbox with an unusual name: a/b"]);
});

scenario("list follows every page and filters by status", async (h) => {
  for (const name of ["box-2", "box-3", "zed"]) {
    await h.run("sandbox", "create", { name });
  }
  h.fake.endSession("box-2");
  const all = await h.run("sandbox", "list");
  assertEquals(all.map(({ name }) => name), ["box", "box-2", "box-3", "zed"]);
  const some = await h.run("sandbox", "list", {}, {
    namePrefix: "box",
    status: "running",
  });
  assertEquals(some.map(({ name }) => name), ["box", "box-3"]);
});

// --- Changing ---

scenario(
  "update applies the policy to the running session first",
  async (h) => {
    const networkPolicy = { mode: "deny-all" };
    await h.run("sandbox", "update", {
      networkPolicy,
      tags: { a: "b" },
      image: "not-changeable",
    }, { currentSnapshotId: "snap_9" });
    assertEquals(h.fake.calls(/POST|PATCH/), [
      "POST /v2/sandboxes/sessions/sbx_1/network-policy",
      "PATCH /v2/sandboxes/box",
    ]);
    const patch = h.fake.requests.find(({ method }) => method === "PATCH")!;
    assertEquals(patch.body, {
      networkPolicy,
      tags: { a: "b" },
      currentSnapshotId: "snap_9",
    });
  },
);

scenario("update leaves a stopped sandbox stopped", async (h) => {
  h.fake.endSession("box");
  const [state] = await h.run("sandbox", "update", {
    networkPolicy: { mode: "deny-all" },
  });
  assertEquals(state.data.status, "stopped");
  assertEquals(h.fake.calls(/POST/), []);
});

scenario("update stops when the running policy is refused", async (h) => {
  h.fake.faults.push({ match: /network-policy/, status: 400, message: "no" });
  await assertRejects(
    () =>
      h.run("sandbox", "update", {
        networkPolicy: { mode: "deny-all" },
        tags: { a: "b" },
      }),
    Error,
    "no",
  );
  assertEquals(h.fake.calls(/PATCH/), []);
});

// --- Deleting ---

scenario("delete marks only the sandbox's state", async (h) => {
  const [gone, ...rest] = await h.run("sandbox", "delete");
  assertEquals(rest, []);
  assertEquals([gone.name, gone.deleted], ["box", true]);
  assertEquals([gone.data.status, gone.data.existed], ["deleted", true]);
  assertEquals(MODELS.sandbox.methods.delete.kind, "action");
  const [again] = await h.run("sandbox", "delete");
  assertEquals(again.data.status, "not_found");
});

scenario("delete keeps snapshots unless asked", async (h) => {
  await h.run("sandbox", "delete");
  assertEquals(h.fake.requests.at(-1)!.query.deleteOrphanSnapshots, undefined);
  await h.run("sandbox", "create");
  await h.run("sandbox", "delete", {}, { deleteSnapshots: true });
  assertEquals(h.fake.requests.at(-1)!.query.deleteOrphanSnapshots, "true");
});

scenario("delete settles a lost answer by looking", async (h) => {
  h.fake.faults.push({ match: /DELETE/, lose: true });
  const [gone] = await h.run("sandbox", "delete");
  assertEquals(gone.data.status, "deleted");
  assertEquals(h.fake.calls(/DELETE/).length, 1);
});

// --- Commands ---

scenario(
  "exec stores output, exit code and nothing it was given",
  async (h) => {
    const [exec] = await h.run("sandbox", "exec", {}, {
      command: 'echo "out $KEY"; echo err >&2',
      commandEnv: { KEY: "value" },
    });
    assertEquals(exec.name, "box.exec");
    assertEquals(exec.data.stdout, "out value\n");
    assertEquals(exec.data.stderr, "err\n");
    assertEquals(exec.data.exitCode, 0);
    assertEquals([exec.data.truncated, exec.data.timedOut], [false, false]);
  },
);

scenario(
  "exec fails on other exit codes, with the output stored",
  async (h) => {
    const command = "echo before; exit 3";
    await assertRejects(
      () => h.run("sandbox", "exec", {}, { command }),
      Error,
      "exited 3",
    );
    assertEquals(h.written.at(-1)!.data.stdout, "before\n");
    for (const okExitCodes of [[3], "any"]) {
      await h.run("sandbox", "exec", {}, { command, okExitCodes });
    }
  },
);

scenario("exec starts a stopped sandbox", async (h) => {
  h.fake.endSession("box");
  const [exec] = await h.run("sandbox", "exec", {}, { command: "echo hi" });
  assertEquals(exec.data.stdout, "hi\n");
  assertEquals(h.fake.sessions.size, 2);
});

scenario("exec waits for a sandbox that is stopping", async (h) => {
  h.fake.stopsAfterReads = 3;
  await h.run("sandbox", "stop", {}, { waitSeconds: 0 }).catch(() => {});
  assertEquals(h.fake.sandboxes.get("box")!.status, "stopping");
  await h.run("sandbox", "exec", {}, { command: "true" });
  assertEquals(h.fake.sessions.size, 2);
});

scenario("exec repeats a command refused by an ended session", async (h) => {
  h.fake.faults.push({ match: /POST .*cmd$/, status: 410 });
  await h.run("sandbox", "exec", {}, { command: "echo x >> ran" });
  assertEquals(await Deno.readTextFile(`${h.fake.cwd}/ran`), "x\n");
});

scenario("exec explains a sandbox that cannot run again", async (h) => {
  h.fake.endSession("box");
  await assertRejects(
    () => h.run("sandbox", "exec", {}, { command: "true" }),
    Error,
    "not persistent cannot run again",
  );
}, { create: { persistent: false } });

scenario("exec never repeats a command whose start was lost", async (h) => {
  h.fake.faults.push({ match: /POST .*cmd$/, lose: true });
  await assertRejects(
    () => h.run("sandbox", "exec", {}, { command: "true" }),
    Error,
    "whether it took effect is unknown",
  );
  assertEquals(h.fake.calls(/POST .*cmd$/).length, 1);
});

scenario("exec picks up output where the connection broke", async (h) => {
  // Falls inside the second frame, after the first was used.
  h.fake.faults.push(
    { match: /logs$/, cutAfter: 70 },
    { match: /cmd\/cmd_\d+$/, lose: true },
  );
  const [exec] = await h.run("sandbox", "exec", {}, {
    command: "printf 'abcdefghijklmnopqrstuvwxyz0123456789'",
  });
  assertEquals(exec.data.stdout, "abcdefghijklmnopqrstuvwxyz0123456789");
  assertEquals(h.fake.calls(/logs$/).length, 2);
  assertEquals(h.fake.calls(/POST .*cmd$/).length, 1);
});

scenario("exec cuts long output without breaking a character", async (h) => {
  const [exec] = await h.run("sandbox", "exec", {}, {
    command: "printf 'aé€é'; printf ok >&2",
    maxOutputBytes: 4,
  });
  assertEquals(exec.data.stdout, "aé");
  assertEquals(exec.data.stderr, "ok");
  assertEquals(exec.data.truncated, true);
});

scenario("exec fails when the time is up, whatever is accepted", async (h) => {
  await assertRejects(
    () =>
      h.run("sandbox", "exec", {}, {
        command: "echo start; exec sleep 5",
        timeoutSeconds: 1,
        okExitCodes: "any",
      }),
    Error,
    "stopped after 1 seconds",
  );
  const { data } = h.written.at(-1)!;
  assertEquals([data.stdout, data.timedOut], ["start\n", true]);
});

scenario("exec ends on time whatever holds the output open", async (h) => {
  const startedAt = Date.now();
  await assertRejects(
    () =>
      h.run("sandbox", "exec", {}, {
        // Killing the shell does not kill the sleep.
        command: "sleep 6; echo never",
        timeoutSeconds: 1,
      }),
    Error,
    "stopped after 1 seconds",
  );
  assert(Date.now() - startedAt < 4_000);
  const { data } = h.written.at(-1)!;
  assertEquals([data.exitCode, data.timedOut], [137, true]);
});

scenario("exec reports a sandbox that stopped under it", async (h) => {
  // Watched from the start: it can fail before stop is done.
  const failed = assertRejects(
    () => h.run("sandbox", "exec", {}, { command: "exec sleep 5" }),
    Error,
    "the sandbox stopped",
  );
  await new Promise((resolve) => setTimeout(resolve, 200));
  await h.run("sandbox", "stop");
  await failed;
});

scenario("exec extends a session that would end first", async (h) => {
  await h.run("sandbox", "exec", {}, { command: "sleep 0.2" });
  const extended = h.fake.requests.filter(({ path }) =>
    path.endsWith("extend-timeout")
  );
  assertEquals(extended.map(({ body }) => body), [{ duration: 300_000 }]);
}, { create: { timeout: 30_000 } });

scenario("exec leaves a session alone that has time left", async (h) => {
  await h.run("sandbox", "exec", {}, { command: "true" });
  assertEquals(h.fake.calls(/extend/), []);
});

scenario("exec goes on when the plan allows no more time", async (h) => {
  h.fake.maxSessionMs = 30_000;
  const [exec] = await h.run("sandbox", "exec", {}, { command: "sleep 0.2" });
  assertEquals(exec.data.exitCode, 0);
  assertEquals(h.warnings.length, 1);
  assert(h.warnings[0].includes("Longer than the plan allows"));
}, { create: { timeout: 30_000 } });

// --- Files ---

scenario("a file survives the trip there and back", async (h) => {
  const dir = await Deno.makeTempDir();
  try {
    const content = crypto.getRandomValues(new Uint8Array(60_001));
    await Deno.writeFile(`${dir}/in`, content);
    const long = `${"n".repeat(120)} it's.bin`;
    const [up] = await h.run("sandbox", "upload", {}, {
      source: `${dir}/in`,
      destination: long,
      mode: "750",
    });
    assertEquals([up.name, up.data.size], ["box.file", 60_001]);
    const [down] = await h.run("sandbox", "download", {}, {
      source: long,
      destination: `${dir}/out`,
    });
    assertEquals(down.data.sha256, up.data.sha256);
    assertEquals(await Deno.readFile(`${dir}/out`), content);
    assertEquals((await Deno.stat(`${dir}/out`)).mode! & 0o777, 0o750);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

scenario("upload does not start a session to clean up", async (h) => {
  const source = await Deno.makeTempFile();
  try {
    await h.run("sandbox", "upload", {}, { source, destination: "x" });
  } finally {
    await Deno.remove(source);
  }
  const resumes = h.fake.requests.filter(({ query }) =>
    query.resume === "true"
  );
  assertEquals(resumes.length, 2); // To send the file and to move it.
  const last = h.fake.requests.filter(({ path }) => path.endsWith("/cmd"))
    .at(-1)!.body as { args: string[] };
  assert(last.args[1].startsWith("rm -f '/tmp/swamp-"));
});

scenario("upload keeps the mode of the file it replaces", async (h) => {
  const file = `${h.fake.cwd}/script`;
  await Deno.writeTextFile(file, "old");
  await Deno.chmod(file, 0o700);
  const source = await Deno.makeTempFile();
  try {
    await h.run("sandbox", "upload", {}, { source, destination: "script" });
    assertEquals(await Deno.readTextFile(file), "");
    assertEquals((await Deno.stat(file)).mode! & 0o777, 0o700);
  } finally {
    await Deno.remove(source);
  }
});

scenario("a failed upload leaves nothing behind", async (h) => {
  const source = await Deno.makeTempFile();
  try {
    await Deno.mkdir(`${h.fake.cwd}/dir`);
    for (
      const [destination, message] of [
        ["dir", "is a directory"],
        ["missing/file", "failed"],
        ["dir/", "must name a file"],
        ["~/file", "not expanded"],
      ]
    ) {
      await assertRejects(
        () => h.run("sandbox", "upload", {}, { source, destination }),
        Error,
        message,
      );
    }
    assertEquals([...Deno.readDirSync(h.fake.cwd)].map((e) => e.name), ["dir"]);
    const sent = h.fake.requests.flatMap(({ body }) =>
      JSON.stringify(body ?? {}).match(/\/tmp\/swamp-[0-9a-f-]+/g) ?? []
    );
    assert(sent.length > 0);
    for (const path of sent) {
      await assertRejects(() => Deno.stat(path), Deno.errors.NotFound);
    }
  } finally {
    await Deno.remove(source);
  }
});

scenario(
  "download refuses what is missing and keeps the old file",
  async (h) => {
    const destination = await Deno.makeTempFile();
    try {
      await Deno.writeTextFile(destination, "old");
      await assertRejects(
        () => h.run("sandbox", "download", {}, { source: "nope", destination }),
        Error,
        "is not a file",
      );
      assertEquals(await Deno.readTextFile(destination), "old");
    } finally {
      await Deno.remove(destination);
    }
  },
);

// --- Sessions ---

scenario("stop waits for a sandbox that is still starting", async (h) => {
  const box = h.fake.sandboxes.get("box")!;
  box.status = "pending";
  await assertRejects(
    () => h.run("sandbox", "stop", {}, { waitSeconds: 0 }),
    Error,
    "was not stopped; run stop again",
  );
  setTimeout(() => box.status = "running", 30);
  const [state] = await h.run("sandbox", "stop");
  assertEquals(state.data.status, "stopped");
  assertEquals(h.fake.calls(/stop$/).length, 1);
});

scenario("stop waits until it has stopped, and can be repeated", async (h) => {
  h.fake.stopsAfterReads = 3;
  const [state] = await h.run("sandbox", "stop");
  assertEquals(state.data.status, "stopped");
  await h.run("sandbox", "stop");
  assertEquals(h.fake.calls(/stop$/).length, 1);
});

scenario("resume starts a stopped sandbox once", async (h) => {
  h.fake.endSession("box");
  const [state] = await h.run("sandbox", "resume");
  assertEquals(state.data.status, "running");
  await h.run("sandbox", "resume");
  assertEquals(h.fake.sessions.size, 2);
});

scenario("extend_timeout adds time, but only to a running one", async (h) => {
  const [state] = await h.run("sandbox", "extend_timeout", {}, {
    duration: 60_000,
  });
  assertEquals((state.data.session as Doc).timeout, 360_000);
  h.fake.endSession("box");
  await assertRejects(
    () => h.run("sandbox", "extend_timeout", {}, { duration: 60_000 }),
    Error,
    "not running",
  );
  assertEquals(h.fake.sessions.size, 1);
});

// --- Snapshots and forks ---

scenario("snapshot stores it and the stopped sandbox", async (h) => {
  const [snapshot, state] = await h.run("sandbox", "snapshot", {}, {
    expiration: 0,
  });
  assertEquals(
    h.fake.requests.find(({ path }) => path.endsWith("/snapshot"))!.body,
    { expiration: 0 },
  );
  assertEquals([snapshot.spec, snapshot.name], ["snapshot", "box.snapshot"]);
  assertEquals(state.data.currentSnapshotId, snapshot.data.id);
  assertEquals(state.data.status, "stopped");
});

scenario("snapshot finds the one whose answer was lost", async (h) => {
  h.fake.faults.push({ match: /POST .*\/snapshot$/, lose: true });
  const [snapshot] = await h.run("sandbox", "snapshot");
  assertEquals(snapshot.data.creationMethod, "manual");
  assertEquals(h.fake.snapshots.size, 1);
});

scenario("fork makes a new sandbox with the changed settings", async (h) => {
  const [state] = await h.run("sandbox", "fork", {}, {
    newName: "copy",
    settings: { tags: { from: "box" } },
  });
  const sent = h.fake.requests.find(({ method }) => method === "POST")!;
  assertEquals(sent.path, "/v3/sandboxes/box/fork");
  assertEquals(sent.body, { name: "copy", tags: { from: "box" } });
  assertEquals(state.name, "copy");
});

scenario("the snapshot model reads, lists and deletes", async (h) => {
  const [{ data: { id } }] = await h.run("sandbox", "snapshot");
  await h.run("sandbox", "create", { name: "other" });
  await h.run("sandbox", "snapshot", { name: "other" });
  const [state] = await h.run("snapshot", "get", {}, { id });
  assertEquals([state.name, state.data.status], [id, "created"]);
  assertEquals((await h.run("snapshot", "list")).length, 2);
  const listed = await h.run("snapshot", "list", {}, { sandbox: "box" });
  assertEquals(listed.map(({ name }) => name), [id]);

  const [gone] = await h.run("snapshot", "delete", { snapshotId: id });
  assertEquals([gone.data.status, gone.deleted], ["deleted", true]);
  // Vercel still answers for it, with the status "deleted".
  const [synced] = await h.run("snapshot", "sync", { snapshotId: id });
  assertEquals([synced.data.status, synced.deleted], ["not_found", true]);
  await assertRejects(
    () => h.run("snapshot", "get", {}, { id }),
    Error,
    "not found",
  );
  assertEquals((await h.run("snapshot", "list")).length, 1);
});

scenario("a snapshot ID that is not one is refused", async (h) => {
  for (const id of ["../x", "a b"]) {
    await assertRejects(
      () => h.run("snapshot", "delete", {}, { id }),
      Error,
      "ID of a snapshot",
    );
  }
  assertEquals(h.fake.requests, []);
}, { create: false });

scenario("another sandbox does not get this one's settings", async (h) => {
  await h.run("sandbox", "create", { name: "other" });
  h.fake.requests.length = 0;
  const own = { env: { KEY: "own-secret" }, tags: { mine: "1" } };
  await h.run("sandbox", "exec", own, { name: "other", command: "true" });
  await h.run("sandbox", "fork", own, { name: "other", newName: "copy" });
  assert(!JSON.stringify(h.fake.requests).includes("own-secret"));
  const sent = h.fake.requests.find(({ path }) => path.endsWith("/fork"))!;
  assertEquals(sent.body, { name: "copy" });
});

scenario("the order of keys in the definition does not matter", async (h) => {
  const own = {
    keepLastSnapshots: { deleteEvicted: false, count: 2 },
    networkPolicy: { allowedDomains: ["a.com"], mode: "custom" },
  };
  await h.run("sandbox", "fork", own, { newName: "copy" });
  const swapped = h.run("sandbox", "fork", own, {
    newName: "copy2",
    keepLastSnapshots: { deleteEvicted: false, count: 3 },
  });
  await assertRejects(() => swapped, Error, "settings.keepLastSnapshots");
});

scenario("an input under its old name is refused, unread", async (h) => {
  h.fake.requests.length = 0;
  const own = { env: { KEY: "own" }, timeout: 600000 };
  const old = { env: { KEY: "from-caller" } };
  for (const globals of [{}, own]) {
    const exec = h.run("sandbox", "exec", globals, { command: "true", ...old });
    await assertRejects(
      () => exec,
      Error,
      "The input env is now called commandEnv",
    );
    for (const [input, value] of Object.entries({ ...old, timeout: 1000 })) {
      const fork = h.run("sandbox", "fork", globals, {
        newName: "copy",
        [input]: value,
      });
      await assertRejects(
        () => fork,
        Error,
        `The input ${input} is now called settings.${input}`,
      );
    }
  }
  assertEquals(h.fake.requests, []);
});
