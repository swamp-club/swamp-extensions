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
import { assert, assertEquals, equal } from "@std/assert";
import { join } from "@std/path";
import { stringify } from "@std/yaml";
import { Repo, type Result, type Shared, until } from "./harness.ts";

const F = "@swamp/factory/";
const ITEM = "demo-1";
/** Made up. It stands in for a real one, and must be in no file. */
const SECRET = "zebra-7731-canary";
const REF = '${{ vault.get("lab", "canary") }}';
const COMMAND = { verifier: "tests", command: ["echo", REF] };

type Settings = Record<string, unknown>;

/** Every slot, with a reference in a setting, and the names a refusal says. */
const SLOTS: Record<string, [Settings, string[]]> = {
  "checker-command": [COMMAND, ["command.1", "env"]],
  "checker-lens": [{
    verifier: "lens",
    runner: { type: "@demo/runner", settings: { note: REF } },
    model: "m",
    prompt: `Look for ${REF}`,
  }, ["runner.settings.note", "prompt", "a runner you make"]],
  "decider-rules": [{
    questions: {
      review: [{
        name: "a",
        outcome: "yes",
        when: { code: { check: `inputs.code == "${REF}"` } },
      }],
    },
  }, ["questions.review.0.when.code.check"]],
  "decider-method": [{
    questions: { review: { ask: "Is it?", outcomes: { yes: "It is" } } },
    behavior: "oracle",
    method: "ask",
    args: { hint: `"${REF}"` },
    outcome: "'yes'",
    confidence: "1.0",
  }, ["args.hint", "a behavior you make"]],
  "worker-agent": [{
    lease: "lease-x",
    approvedWhen: `item.title == "${REF}"`,
    scope: ["a.txt"],
    budget: { usd: 1, minutes: 2, attempts: 2 },
    agent: { version: "2.9.9", auth: "cli" },
    prompt: `Never write ${REF}`,
    setup: ["echo", REF],
    setupInputs: [],
  }, ["approvedWhen", "prompt", "setup.1", ".npmrc"]],
  "source-payload": [{
    items: "v",
    events: `payload.token == "${REF}" ? payload.alerts : []`,
    eventId: "event.id",
    signalId: "event.signal",
    status: "event.status",
  }, ["events", "signature"]],
  "output-http": [{
    hosts: ["127.0.0.1:1"],
    allowHttp: true,
    create: {
      method: "POST",
      url: `"http://127.0.0.1:1/${REF}"`,
      body: "{'t': content.title}",
    },
    update: {
      method: "PATCH",
      url: "'http://127.0.0.1:1/' + id",
      body: "{'t': content.title}",
    },
    whenUnsure: "person",
    id: "body.id",
    gone: "status == 404",
    text: { escape: "", longest: 500 },
  }, ["create.url", "secrets"]],
  "workspace-git": [{
    lease: "lease-lab-1",
    remote: "/srv/shop.git",
    base: "main",
    pushWhen: `subject.digest == "${REF}"`,
  }, ["pushWhen", "credential helper"]],
};

const LEDGERS: Record<string, [Settings, string]> = {
  findings: [
    { requiredVerifiers: { plan: [] }, blockWhen: `finding.title == "${REF}"` },
    "blockWhen",
  ],
  evidence: [{
    requiredEvidence: { plan: [{ kind: "check_run", name: REF }] },
  }, "requiredEvidence.plan.0.name"],
  decision: [
    { questions: { plan: {} }, overrideWhen: `actor.id == "${REF}"` },
    "overrideWhen",
  ],
  plan: [{ requiredSteps: [REF] }, "requiredSteps.0"],
  signals: [
    { source: { type: `${F}source-payload`, name: REF } },
    "source.name",
  ],
  outputs: [{
    purposes: {
      m: {
        output: { type: `${F}output-http`, name: "o" },
        content: { title: `"${REF}"` },
      },
    },
  }, "purposes.m.content.title"],
  lease: [{ breakWhen: `actor.id == "${REF}"` }, "breakWhen"],
};

const nameOf = (ledger: string) =>
  ledger === "lease" ? `lease-${ITEM}` : `${ITEM}-${ledger}`;

const putSecret = (repo: Repo, value: string) =>
  repo.sh(`printf %s '${value}' | swamp vault put lab canary --force`);

async function withVault(repo: Repo): Promise<void> {
  await repo.must("vault", "create", "local_encryption", "lab");
  await putSecret(repo, SECRET);
}

function isRefused({ ok, output }: Result, what: string, names: string[]) {
  assert(!ok, `${what} was not refused`);
  const always = [
    "***",
    "[factory:settings_invalid]",
    "If it isn't a secret, take that read out of the run",
  ];
  for (const name of [...names, ...always]) {
    assert(output.includes(name), `${what}: no "${name}" in:\n${output}`);
  }
  assert(!output.includes(SECRET), `${what}: it says the secret`);
}

/** The names of a behavior's records. */
async function namesOf(repo: Repo, behavior: string): Promise<string[]> {
  const { ok, stdout } = await repo.swamp("data", "list", behavior, "--json");
  if (!ok) return [];
  return [...stdout.matchAll(/"name": "(settings-[^"]+)"/g)].map(([, n]) => n);
}

/** Everything under a folder, also behind links, as far as it stays there. */
async function* under(dir: string): AsyncGenerator<[string, boolean]> {
  let entries;
  try {
    entries = await Array.fromAsync(Deno.readDir(dir));
  } catch {
    return;
  }
  for (const { name, isFile } of entries) {
    const path = join(dir, name);
    yield [path, isFile];
    if (!isFile) yield* under(path);
  }
}

/**
 * A text as it can stand in a file: swamp's commit log holds records in base64,
 * where the same text looks different at each of three offsets.
 */
function formsOf(text: string): string[] {
  return [
    text,
    ...[0, 1, 2].map((offset) =>
      // Without the characters that also depend on what is around it.
      btoa(" ".repeat(offset) + text).replace(/=+$/, "")
        .slice(offset === 0 ? 0 : offset + 1, -1)
    ),
  ];
}

const holds = (content: string, text: string) =>
  formsOf(text).some((form) => content.includes(form));

/** Files under a folder that hold a text. */
async function filesWith(dir: string, text: string): Promise<string[]> {
  const found: string[] = [];
  for await (const [path, isFile] of under(dir)) {
    if (!isFile || path.includes("/bundles/")) continue;
    let content;
    try {
      // One character for each byte, whatever is in it.
      content = new TextDecoder("latin1").decode(await Deno.readFile(path));
    } catch {
      continue;
    }
    if (holds(content, text)) found.push(path);
  }
  return found;
}

/** What a bucket's emulator holds, as text by name. */
async function objectsOf(shared: Shared): Promise<Map<string, string>> {
  if ("path" in shared) return new Map();
  const { bucket, prefix, endpoint, apiEndpoint } = shared.config as Record<
    string,
    string
  >;
  const objects = new Map<string, string>();
  const get = async (url: string) => await (await fetch(url)).text();
  if (endpoint) {
    const listed = await get(
      `${endpoint}/${bucket}?list-type=2&max-keys=1000&prefix=${prefix}`,
    );
    assert(listed.includes("<IsTruncated>false"), "too many objects");
    for (const [, key] of listed.matchAll(/<Key>([^<]+)<\/Key>/g)) {
      objects.set(key, await get(`${endpoint}/${bucket}/${encodeURI(key)}`));
    }
  } else {
    const list = `${apiEndpoint}/storage/v1/b/${bucket}/o`;
    const { items = [] } = JSON.parse(await get(`${list}?prefix=${prefix}`));
    for (const { name } of items) {
      objects.set(
        name,
        await get(`${list}/${encodeURIComponent(name)}?alt=media`),
      );
    }
  }
  return objects;
}

/** The secret is in no file and no object, and the search would find one. */
async function nowhere(repo: Repo, known: string, shared?: Shared) {
  assertEquals(await filesWith(repo.dir, SECRET), []);
  if (!shared) {
    assert((await filesWith(repo.dir, known)).length > 0, "nothing searched");
  } else if ("path" in shared) {
    assertEquals(await filesWith(shared.path, SECRET), []);
    assert((await filesWith(shared.path, known)).length > 0, "not searched");
  } else {
    const objects = [...await objectsOf(shared)];
    const holding = (text: string) =>
      objects.filter(([, value]) => holds(value, text)).map(([key]) => key);
    assertEquals(holding(SECRET), []);
    assert(holding(known).length > 0, `not searched: ${objects.length}`);
  }
}

Deno.test("no slot and no ledger keeps a masked setting", async () => {
  await Repo.with(async (repo) => {
    await withVault(repo);
    for (const [slot, [settings, names]] of Object.entries(SLOTS)) {
      await repo.create(F + slot, slot, settings);
      isRefused(await repo.try(slot, "open"), slot, names);
      assertEquals(await namesOf(repo, slot), [], slot);
    }
    await repo.create(`${F}item`, ITEM);
    await repo.run(ITEM, "open", { title: "Fix it" });
    for (const [ledger, [settings, name]] of Object.entries(LEDGERS)) {
      const behavior = nameOf(ledger);
      await repo.create(F + ledger, behavior);
      isRefused(await repo.try(behavior, "open", { settings }), ledger, [name]);
      assertEquals(await namesOf(repo, behavior), [], ledger);
    }
    await repo.create(`${F}item`, "demo-2", { noteSources: [`@demo/${REF}`] });
    isRefused(
      await repo.try("demo-2", "open", { title: "Fix it" }),
      "item",
      ["noteSources.0"],
    );
    await nowhere(repo, "Fix it");
  });
});

Deno.test("a repin or a first check never keeps a masked setting", async () => {
  await Repo.with(async (repo) => {
    await withVault(repo);
    const type = `${F}checker-command`;
    const fine = { verifier: "tests", command: ["true"] };
    await repo.create(type, "opened", fine);
    await repo.run("opened", "open");
    const { settings } = await repo.data("opened", "settings-main");
    isRefused(
      await repo.try("opened", "repin", { settings: COMMAND }),
      "repin",
      ["command.1"],
    );
    assertEquals(
      (await repo.data("opened", "settings-main")).settings,
      settings,
    );

    await repo.create(type, "first", COMMAND);
    const subject = `plan:${ITEM}@v1#1`;
    isRefused(await repo.try("first", "check", { subject }), "check", [
      "command.1",
    ]);
    assertEquals(await namesOf(repo, "first"), []);

    // A workflow's step brings it in two ways.
    const step = (name: string, task: Settings) => ({
      name,
      task: { type: "behavior", ...task },
    });
    const workflow = async (name: string, task: Settings) => {
      const steps = [step(name, task)];
      await repo.workflow(name, stringify({ jobs: [{ name, steps }] }));
      return await repo.swamp("workflow", "run", name);
    };
    isRefused(
      await workflow("by-inputs", {
        behavior: "opened",
        methodName: "repin",
        inputs: { settings: COMMAND },
      }),
      "a step's inputs",
      ["command.1"],
    );
    isRefused(
      await workflow("by-settings", {
        behaviorType: type,
        behaviorName: "staged",
        methodName: "open",
        globalArgs: COMMAND,
      }),
      "a step's globalArgs",
      ["command.1"],
    );
    assertEquals(await namesOf(repo, "staged"), []);
    assertEquals(
      (await repo.data("opened", "settings-main")).settings,
      settings,
    );

    // The text itself is a setting like any other.
    await repo.create(type, "stars", { ...fine, command: ["echo", "***"] });
    await repo.run("stars", "open");
    assertEquals(await namesOf(repo, "stars"), ["settings-main"]);
    await nowhere(repo, "opened");
  });
});

Deno.test("a secret in a supported place is used as it is now, and never saved", async () => {
  const seen: string[] = [];
  const server = Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen() {} },
    (request) => {
      seen.push(request.headers.get("authorization") ?? "");
      return Response.json({ id: "1" });
    },
  );
  try {
    await Repo.with(async (repo) => {
      await withVault(repo);
      const host = `127.0.0.1:${server.addr.port}`;
      const [settings] = SLOTS["output-http"];
      const headers = { Authorization: '"Bot " + secrets.token' };
      const url = `"http://${host}/"`;
      await repo.create(`${F}output-http`, "chat", {
        ...settings,
        hosts: [host],
        secrets: { token: REF },
        create: { ...settings.create as Settings, url, headers },
        update: { ...settings.update as Settings, url, headers },
      });
      await repo.run("chat", "open");
      const { settings: pinned } = await repo.data("chat", "settings-main");
      await repo.create(`${F}item`, ITEM);
      await repo.run(ITEM, "open", { title: "Fix it" });
      const ledger = `${ITEM}-outputs`;
      await repo.create(`${F}outputs`, ledger);
      const output = { type: `${F}output-http`, name: "chat" };
      await repo.run(ledger, "open", {
        settings: {
          purposes: { m: { output, content: { title: "item.title" } } },
        },
      });
      await repo.run(ledger, "render");
      const deliver = () =>
        repo.run("chat", "deliver", { item: ITEM, purpose: "m" });
      // Changed in the vault: nothing is sent until its owner says so.
      const next = "zebra-7732-canary";
      await putSecret(repo, next);
      await deliver();
      assertEquals(seen, []);
      await repo.run("chat", "repin", { settings: pinned });
      await repo.run(ledger, "retry", { purpose: "m" });
      await deliver();
      assertEquals(seen, [`Bot ${next}`]);
      assertEquals(await filesWith(repo.dir, next), []);
      await nowhere(repo, "Fix it");
    });
  } finally {
    await server.shutdown();
  }
});

Deno.test("on a remote worker, a masked setting is refused too", async () => {
  await Repo.with(async (repo) => {
    await withVault(repo);
    const steps = [{
      name: "there",
      task: {
        type: "behavior",
        behaviorType: `${F}checker-command`,
        behaviorName: "there",
        methodName: "open",
        globalArgs: COMMAND,
      },
      labels: { role: "builder" },
      writes: true,
    }];
    await repo.workflow(
      "there",
      stringify({ jobs: [{ name: "there", steps }] }),
    );
    await repo.withRemote("role=builder", async (run) => {
      isRefused(await run("workflow", "run", "there"), "there", ["command.1"]);
    });
    assertEquals(await namesOf(repo, "there"), []);
    await nowhere(repo, "there");
  });
});

/** Settings without a secret, which swamp saves as they are. */
const plain = (settings: Settings): Settings =>
  JSON.parse(
    JSON.stringify(settings).replaceAll(
      JSON.stringify(REF).slice(1, -1),
      "plain",
    ),
  );

Deno.test("on a remote worker, whatever saves settings works the first time", async () => {
  await Repo.with(async (repo) => {
    await repo.create(`${F}item`, ITEM);
    await repo.run(ITEM, "open", { title: "Fix it" });
    const steps: Settings[] = [];
    const add = (behavior: string, methodName: string, inputs: Settings) => {
      const before = steps.at(-1)?.name;
      steps.push({
        name: `step-${steps.length}`,
        task: { type: "behavior", behavior, methodName, inputs },
        labels: { role: "builder" },
        writes: true,
        ...(before
          ? { dependsOn: [{ step: before, condition: { type: "succeeded" } }] }
          : {}),
      });
    };
    const all: string[] = [];
    for (const [slot, [masked]] of Object.entries(SLOTS)) {
      const settings = plain(masked);
      await repo.create(F + slot, slot, settings);
      add(slot, "open", {});
      add(slot, "repin", { settings });
      all.push(slot);
    }
    for (const [ledger, [masked]] of Object.entries(LEDGERS)) {
      const settings = plain(masked);
      const behavior = nameOf(ledger);
      await repo.create(F + ledger, behavior);
      add(behavior, "open", { settings });
      add(behavior, "repin", { settings });
      all.push(behavior);
    }
    // These save the settings they were created with, at their first use.
    await repo.create(`${F}item`, "demo-2");
    await repo.run("demo-2", "open", { title: "Fix it" });
    await repo.create(`${F}plan`, "demo-2-plan", { requiredSteps: [] });
    add("demo-2-plan", "write", {
      body: "Plan",
      steps: [{ id: "build", text: "Build it" }],
    });
    await repo.create(`${F}findings`, "demo-2-findings", {
      requiredVerifiers: { plan: ["tests"] },
    });
    await repo.create(`${F}checker-command`, "first", {
      verifier: "tests",
      command: ["true"],
    });
    add("first", "check", {
      subject:
        '${{ data.latest("demo-2", "subject-plan").attributes.subject }}',
    });

    await repo.workflow(
      "all",
      stringify({ jobs: [{ name: "all", steps }] }),
    );
    await repo.withRemote("role=builder", async (run) => {
      const { ok, output } = await run("workflow", "run", "all");
      assert(ok, output);
    });
    for (
      const behavior of [...all, "demo-2-plan", "demo-2-findings", "first"]
    ) {
      assertEquals(await namesOf(repo, behavior), ["settings-main"], behavior);
    }
    for (const behavior of all) {
      const { settingsVersion } = await repo.data(behavior, "settings-main");
      assertEquals(settingsVersion, 2, behavior);
    }
  });
});

/** Waits until a copy that is there to be compared was saved in a folder. */
async function copySaved(dirs: string[], isOver: () => boolean) {
  while (!isOver()) {
    for (const dir of dirs) {
      try {
        for (const { name } of Deno.readDirSync(dir)) {
          if (name.startsWith("settings-trial-")) return;
        }
      } catch {
        // It is not there yet.
      }
    }
    await new Promise((resolve) => setTimeout(resolve));
  }
}

const MORE = "FACTORY_TEST_DATASTORES";
const datastores = JSON.parse(Deno.env.get(MORE) ?? "[]") as Exclude<
  Shared,
  { path: string }
>[];

/**
 * Killed between saving the copy and removing it: the settings are what they
 * were or all of the new ones, and the other clone goes on. With a secret there
 * is no copy to be killed at.
 */
async function cutOff(shared: Shared, served: boolean): Promise<void> {
  await Repo.with(
    async (repo) => {
      await withVault(repo);
      const type = `${F}checker-command`;
      const fine = { verifier: "tests", command: ["true"] };
      const next = { verifier: "tests", command: ["echo", "next"] };
      await repo.create(type, "cut", fine);
      await repo.run("cut", "open");
      await repo.clone(async (other) => {
        const folders = async () => {
          const found: string[] = [];
          const roots = [
            join(repo.dir, ".swamp"),
            ...("path" in shared ? [shared.path] : []),
          ];
          for (const root of roots) {
            for await (const [path, isFile] of under(root)) {
              if (!isFile && path.endsWith("/settings-main")) {
                found.push(path.slice(0, -"/settings-main".length));
              }
            }
          }
          return found;
        };
        const dirs = await folders();
        assert(dirs.length > 0, "where records are was not found");
        const left = async () =>
          (await namesOf(other, "cut")).filter((n) => n !== "settings-main");
        const args = [
          ...["behavior", "run", "cut", "repin"],
          ...["--input", `settings:json=${JSON.stringify(next)}`],
        ];
        const watch = async (child: Deno.ChildProcess) => {
          let isOver = false;
          child.status.then(() => isOver = true);
          await copySaved(dirs, () => isOver);
          return !isOver;
        };
        let wasCut = false;
        for (let tries = 0; !wasCut && tries < 12; tries++) {
          if (served) {
            await repo.crashing(async ({ client, restart }) => {
              wasCut = await watch(client(...args));
              await restart();
            });
          } else {
            const child = repo.start(...args);
            wasCut = await watch(child);
            if (wasCut) child.kill("SIGKILL");
            await child.status;
          }
        }
        assert(wasCut, "no run was killed while its copy was there");
        const { settings } = await other.data("cut", "settings-main");
        const { command } = settings as Settings;
        // The kill can come just after the copy was removed.
        assert(
          [fine, next].some((one) => equal(one.command, command)),
          `half saved: ${command}`,
        );
        // The other clone goes on, with a copy of its own.
        await until(
          "the lock is free",
          async () => (await other.try("cut", "repin", { settings: fine })).ok,
        );
        isRefused(
          await other.try("cut", "repin", { settings: COMMAND }),
          "the other clone",
          ["command.1"],
        );
        // Whatever a kill leaves, it is never in the settings' place.
        for (const name of await left()) {
          const { settings } = await other.data("cut", name);
          assertEquals((settings as Settings).command, next.command);
        }
        await nowhere(repo, "tests", shared);
        await nowhere(other, "tests");
      });
    },
    undefined,
    shared,
  );
}

for (const served of [false, true]) {
  const name = `a kill before the copy is removed changes nothing${
    served ? ", under serve" : ""
  }`;
  Deno.test(`${name}, on a folder`, async () => {
    const path = await Deno.makeTempDir({ prefix: "factory-shared-" });
    try {
      await cutOff({ type: "filesystem", path }, served);
    } finally {
      await Deno.remove(path, { recursive: true });
    }
  });
  for (const { type, source, config } of datastores) {
    Deno.test(`${name}, on ${type}`, () =>
      cutOff({
        type,
        source,
        config: { ...config, prefix: `masked-${crypto.randomUUID()}` },
      }, served));
  }
}
