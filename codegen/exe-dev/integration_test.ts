// Integration tests: run the generated exe.dev models against a stateful fake
// of the API. No test talks to exe.dev.

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "@std/assert";
import {
  generateExeDevModel,
  type ModelName,
} from "./extensionModelGenerator.ts";
import { type FakeExeDev, lex, startFakeExeDev } from "./fakeServer.ts";
import { generateExeDevLibFile, LIB_FILES } from "./libGenerator.ts";
import { MODELS } from "./resources.ts";
import { commandLine, flagWords, quote, redact } from "./runtime/exe_dev.ts";
import { domainName } from "./runtime/domain.ts";
import { parseAttachment } from "./runtime/integration.ts";
import { publicKeyBody } from "./runtime/keys.ts";
import { userChanges } from "./runtime/share.ts";
import { parseSize } from "./runtime/vm.ts";
import { fixtureSchema } from "./testFixtures.ts";

// deno-lint-ignore no-explicit-any
type Json = any;

const dir = await Deno.makeTempDir();
await Deno.mkdir(`${dir}/_lib`);
for (const name of LIB_FILES) {
  await Deno.writeTextFile(`${dir}/_lib/${name}`, generateExeDevLibFile(name));
}
const models: Record<string, Json> = {};
for (const model of Object.keys(MODELS) as ModelName[]) {
  await Deno.writeTextFile(
    `${dir}/${model}.ts`,
    generateExeDevModel({ model, schema: fixtureSchema(), version: "1" }),
  );
  models[model] = (await import(`file://${dir}/${model}.ts`)).model;
}
// The generated copy has its own module state, separate from ./runtime.
const { timing } = await import(`file://${dir}/_lib/exe_dev.ts`);
Object.assign(timing, {
  retryDelayMs: 1,
  settleDelayMs: 1,
  settleAttempts: 3,
  unreachableDelayMs: 1,
  backupPollMs: 1,
  settleForMs: {},
});
await Deno.remove(dir, { recursive: true });

interface Harness {
  fake: FakeExeDev;
  written: Map<string, Json>;
  /** Records whose latest version is marked as deleted, by name */
  marked(): string[];
  warnings: string[];
  warningProps: unknown[];
  call: (
    model: ModelName,
    method: string,
    globalArgs: Json,
    args?: Json,
  ) => Promise<unknown>;
}

function withFake(name: string, body: (h: Harness) => Promise<void>) {
  Deno.test(name, async () => {
    const saved = Deno.env.get("EXE_TOKEN");
    const fake = startFakeExeDev();
    const written = new Map<string, Json>();
    const marked = new Set<string>();
    const warnings: string[] = [];
    const warningProps: unknown[] = [];
    try {
      Deno.env.delete("EXE_TOKEN");
      await body({
        fake,
        written,
        marked: () => [...marked].sort(),
        warnings,
        warningProps,
        call(model, method, globalArgs, args = {}) {
          const def = models[model];
          const schema = def.methods[method].arguments;
          // Like swamp: a method argument that was not given takes the global
          // argument of the same name.
          const all = { token: fake.token, baseUrl: fake.url, ...globalArgs };
          const filled = Object.fromEntries(
            Object.entries(all).filter(([key]) => key in schema.shape),
          );
          return def.methods[method].execute(
            schema.parse({ ...filled, ...args }),
            {
              globalArgs: def.globalArguments.parse({
                token: fake.token,
                baseUrl: fake.url,
                ...globalArgs,
              }),
              logger: {
                warning: (text: string, props?: unknown) => {
                  warnings.push(text);
                  warningProps.push(props);
                },
              },
              readResource(name: string) {
                const entry = [...written].find(([key]) =>
                  key.split("/")[1] === name
                );
                return Promise.resolve(entry?.[1] ?? null);
              },
              writeResource(
                spec: string,
                name: string,
                data: unknown,
                options?: { lifecycle?: string },
              ) {
                def.resources[spec].schema.parse(data);
                // Like swamp, refuse a name another resource already uses.
                for (const key of written.keys()) {
                  const [otherSpec, otherName] = key.split("/");
                  assert(
                    otherName !== name || otherSpec === spec,
                    `duplicate instance name ${name}`,
                  );
                }
                written.set(`${spec}/${name}`, data);
                if (options?.lifecycle === "deleted") marked.add(name);
                else marked.delete(name);
                return Promise.resolve({ name });
              },
            },
          );
        },
      });
    } finally {
      await fake.close();
      if (saved === undefined) Deno.env.delete("EXE_TOKEN");
      else Deno.env.set("EXE_TOKEN", saved);
    }
  });
}

const count = (fake: FakeExeDev, command: string) =>
  fake.lines.filter((l) => l === command || l.startsWith(`${command} `)).length;

// --- Command lines ---

Deno.test("quoting survives the server's shell-style parser", () => {
  for (
    const value of [
      "plain",
      "",
      "two words",
      "it's",
      `"double" and $HOME and \`id\``,
      "a; rm -rf / && b | c > d",
      "line\nbreak\\n",
      "'''",
      "naïve ☃",
      "*",
    ]
  ) {
    assertEquals(lex(quote(value)), [value]);
    assertEquals(
      lex(commandLine({ path: "comment", args: ["web", value] })),
      ["comment", "web", value],
    );
  }
  assertThrows(() => quote("a\0b"), Error, "null byte");
});

Deno.test("a value that looks like a flag stays an argument", () => {
  assertEquals(
    commandLine({ path: "tag", args: ["web", "-d"] }),
    "tag -- web -d",
  );
});

Deno.test("a command over the server's limit is refused before sending", () => {
  assertThrows(
    () => commandLine({ path: "ssh", args: ["web", "x".repeat(70_000)] }),
    Error,
    "at most 65536",
  );
});

Deno.test("flagWords writes each kind of flag", () => {
  assertEquals(
    flagWords(
      {
        a: true,
        b: false,
        n: 4,
        t: ["x", "y z"],
        e: { K: "v w" },
        u: undefined,
      },
      [
        { arg: "a", flag: "a", kind: "bool" },
        { arg: "b", flag: "b", kind: "bool" },
        { arg: "n", flag: "cpu", kind: "number" },
        { arg: "t", flag: "tag", kind: "repeated" },
        { arg: "e", flag: "env", kind: "env" },
        { arg: "u", flag: "u", kind: "string" },
      ],
    ),
    ["--a", "--b=false", "--cpu=4", "--tag=x", "--tag='y z'", "--env='K=v w'"],
  );
  assertThrows(
    () =>
      flagWords({ e: { "A B": "1" } }, [{
        arg: "e",
        flag: "env",
        kind: "env",
      }]),
    Error,
    "Invalid environment variable name",
  );
});

Deno.test("redact removes raw and quoted forms, longest first", () => {
  assertEquals(
    redact("bad pa'ss and 'pa'\"'\"'ss'", ["pa'ss"]),
    "bad *** and ***",
  );
  assertEquals(redact("abcdef", ["abc", "abcdef"]), "***");
});

Deno.test("parseSize reads exe.dev's size forms", () => {
  assertEquals(parseSize("8"), 8 * 1024 ** 3);
  assertEquals(parseSize("8GB"), 8 * 1024 ** 3);
  assertEquals(parseSize("8g"), 8 * 1024 ** 3);
  assertEquals(parseSize("512MB"), 512 * 1024 ** 2);
  assertEquals(parseSize("lots"), null);
});

// --- vm ---

withFake("vm create sends the arguments and stores the VM", async (h) => {
  await h.call("vm", "create", {
    name: "web",
    cpu: 4,
    egress: "integrations",
    env: { GREETING: "it's me; $HOME" },
    tags: ["prod", "blue team"],
    setupScript: "#!/bin/sh\necho 'hi'",
  });
  const vm = h.fake.vms.get("web")!;
  assertEquals(vm.created.env, ["GREETING=it's me; $HOME"]);
  assertEquals(vm.created["setup-script"], ["#!/bin/sh\necho 'hi'"]);
  assertEquals(vm.tags, ["prod", "blue team"]);
  const state = h.written.get("state/web");
  assertEquals(state.allocated_cpus, 4);
  assertEquals(state.egress_policy, "integrations");
  assert(!JSON.stringify([...h.written]).includes("$HOME"), "env in state");
});

withFake("vm create refuses a taken name and a missing one", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await assertRejects(
    () => h.call("vm", "create", { name: "web" }),
    Error,
    "already exists",
  );
  await assertRejects(() => h.call("vm", "create", {}), Error, "No VM named");
  assertEquals(count(h.fake, "new"), 1);
});

withFake("vm create finds the VM after a lost response", async (h) => {
  h.fake.intercept = (words) => words[0] === "new" ? "drop" : undefined;
  await h.call("vm", "create", { name: "web" });
  assertEquals(count(h.fake, "new"), 1);
  assertEquals(h.written.get("state/web").status, "running");
  assertStringIncludes(h.warnings[0], "was lost");
});

withFake(
  "vm create never repeats a request it cannot account for",
  async (h) => {
    h.fake.intercept = (words) =>
      words[0] === "new" ? new Response("oops", { status: 502 }) : undefined;
    const error = await assertRejects(
      () => h.call("vm", "create", { name: "web" }),
      Error,
      "run list to check",
    );
    assertStringIncludes(error.message, "No VM named");
    assertEquals(count(h.fake, "new"), 1);
    assertEquals(h.written.size, 0);
  },
);

withFake("vm create stores a VM whose setup step failed", async (h) => {
  h.fake.intercept = (words) => {
    if (words[0] !== "new") return undefined;
    return Response.json({
      vm_name: "web",
      status: "x",
      error: "prompt failed",
    });
  };
  await h.call("vm", "create", { name: "web" });
  assertEquals(h.written.get("state/web").create_error, "prompt failed");
  assertEquals(h.warnings.length, 1);
});

withFake("errors carry the server's text without secrets", async (h) => {
  h.fake.intercept = (words, line) =>
    words[0] === "new"
      ? Response.json({ error: `bad command: ${line} exe1.TESTTOKEN` }, {
        status: 422,
      })
      : undefined;
  const error = await assertRejects(() =>
    h.call("vm", "create", {
      name: "web",
      registryAuth: "octocat:hunter2 x",
      env: { KEY: "s3cr3t" },
    }), Error);
  assertStringIncludes(error.message, "exe.dev new failed (422): bad command");
  for (const secret of ["hunter2", "s3cr3t", "TESTTOKEN"]) {
    assert(!error.message.includes(secret), error.message);
  }
});

withFake("a refused command says what the token needs", async (h) => {
  h.fake.intercept = () =>
    Response.json({ error: "command not allowed by token permissions" }, {
      status: 403,
    });
  await assertRejects(
    () => h.call("vm", "list", {}),
    Error,
    `--cmds must include "ls"`,
  );
});

withFake("429 is retried, other failures are not", async (h) => {
  let refusals = 2;
  h.fake.intercept = () =>
    refusals-- > 0
      ? new Response("slow down", {
        status: 429,
        headers: { "Retry-After": "0" },
      })
      : undefined;
  await h.call("vm", "list", {});
  assertEquals(h.fake.lines.length, 3);
});

withFake("a missing token is explained", async (h) => {
  await assertRejects(
    () => h.call("vm", "list", { token: undefined }),
    Error,
    "No exe.dev API token",
  );
});

withFake("vm get and list store VMs; sync records a missing one", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await h.call("vm", "create", { name: "web-2" });
  h.written.clear();
  await h.call("vm", "get", {}, { name: "web" });
  assertEquals([...h.written.keys()], ["state/web"]);
  await h.call("vm", "list", {}, { pattern: "web*" });
  assertEquals([...h.written.keys()], ["state/web", "state/web-2"]);
  await h.call("vm", "sync", { name: "gone" });
  assertEquals(h.written.get("state/gone").status, "not_found");
  await assertRejects(
    () => h.call("vm", "get", { name: "gone" }),
    Error,
    "not found",
  );
});

withFake("a pattern is never taken for a VM name", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await assertRejects(
    () => h.call("vm", "delete", {}, { name: "*" }),
    Error,
    "Invalid VM name",
  );
  assertEquals(h.fake.vms.size, 1);
});

withFake("vm update sends only what differs", async (h) => {
  const g = {
    name: "web",
    cpu: 2,
    memory: "4GB",
    disk: "20",
    egress: "all",
    tags: ["a", "b"],
  };
  await h.call("vm", "create", g);
  h.fake.lines.length = 0;
  await h.call("vm", "update", g);
  assertEquals(h.fake.lines, ["ls -l web", "ls -l web"]);

  await h.call("vm", "update", {
    ...g,
    memory: "8GB",
    egress: "integrations",
    comment: "brand new",
    tags: ["b", "c"],
  });
  const vm = h.fake.vms.get("web")!;
  assertEquals(vm.memory, 8 * 1024 ** 3);
  assertEquals(vm.egress, "integrations");
  assertEquals(vm.comment, "brand new");
  assertEquals(vm.tags, ["b", "c"]);
  assert(h.fake.lines.includes("resize --memory=8GB web"));
  assertEquals(h.written.get("resize/web.resize").restart_required, true);
  assertStringIncludes(h.warnings[0], "must restart");
  assertEquals(count(h.fake, "restart"), 0);
});

withFake("vm update restarts when asked, and clears a comment", async (h) => {
  await h.call("vm", "create", { name: "web", comment: "old" });
  await h.call(
    "vm",
    "update",
    { name: "web", memory: "8", comment: "" },
    { restart: true },
  );
  assertEquals(count(h.fake, "restart"), 1);
  assertEquals(h.fake.vms.get("web")!.comment, "");
  assertEquals(h.warnings, []);
});

withFake("vm update refuses to shrink a disk", async (h) => {
  await h.call("vm", "create", { name: "web", disk: "50" });
  await assertRejects(
    () =>
      h.call("vm", "update", {
        name: "web",
        disk: "20GB",
        egress: "integrations",
      }),
    Error,
    "can only grow",
  );
  assertEquals(h.fake.vms.get("web")!.egress, "all");
});

withFake(
  "vm delete is safe to repeat and survives a lost response",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    h.fake.intercept = (words) => words[0] === "rm" ? "drop" : undefined;
    await h.call("vm", "delete", { name: "web" });
    const record = h.written.get("state/web");
    assertEquals([record.status, record.existed], ["deleted", true]);
    assertEquals(record.region, "lon", "the last known details are kept");
    // Kind "delete" would make older swamp mark every other VM's record too.
    assertEquals(models.vm.methods.delete.kind, "action");
    await h.call("vm", "delete", { name: "web" });
    assertEquals(h.written.get("state/web").status, "not_found");
    assertEquals(count(h.fake, "rm"), 1);
  },
);

withFake("vm delete reports a VM that is still there", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.fake.intercept = (words) =>
    words[0] === "rm"
      ? Response.json({
        deleted: [],
        failed: ["web"],
        errors: { web: "host is down" },
      })
      : undefined;
  await assertRejects(
    () => h.call("vm", "delete", { name: "web" }),
    Error,
    "host is down",
  );
});

withFake("vm copy, rename, pause and resume", async (h) => {
  await h.call("vm", "create", { name: "web", tags: ["prod"] });
  await h.call("vm", "copy", { name: "web" }, {
    newName: "web-copy",
    copyTags: false,
  });
  assertEquals(h.fake.vms.get("web-copy")!.tags, []);
  assertEquals(h.written.get("state/web-copy").vm_name, "web-copy");
  await assertRejects(
    () => h.call("vm", "rename", { name: "web" }, { newName: "web-copy" }),
    Error,
    "already exists",
  );
  await h.call("vm", "rename", { name: "web" }, { newName: "site" });
  assertEquals(h.written.get("state/web").renamedTo, "site");
  assertEquals(h.written.get("state/site").vm_name, "site");
  await h.call("vm", "pause", {}, { name: "site" });
  assertEquals(h.written.get("state/site").status, "paused");
  await h.call("vm", "resume", {}, { name: "site" });
  assertEquals(h.written.get("state/site").status, "running");
  assert(h.warnings.some((w) => w.includes("booted from disk")));
});

withFake("vm stat stores samples beside the VM's state", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await h.call("vm", "stat", { name: "web" }, { range: "7d" });
  assertEquals(h.written.get("stat/web.stat").range, "7d");
});

withFake("vm exec passes the command through both parsers", async (h) => {
  await h.call("vm", "create", { name: "web" });
  const command = `echo "it's" | grep -c '$x' > /tmp/out; exit 0`;
  await h.call("vm", "exec", { name: "web" }, { command });
  const result = h.written.get("exec/web.exec");
  assertEquals(result.stdout, `ran: ${command}\n`);
  assertEquals(result.exitCode, 0);
  assertEquals(result.truncated, false);
});

withFake("vm exec stores output, then fails on a bad exit code", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.fake.shell = () => ({ stdout: "héllo", stderr: "oops", exit: 3 });
  const exec = (args: Json) =>
    h.call("vm", "exec", { name: "web" }, { command: "x", ...args });
  await assertRejects(() => exec({}), Error, "exited 3");
  assertEquals(h.written.get("exec/web.exec").stderr, "oops");
  await exec({ okExitCodes: [0, 3] });
  await exec({ okExitCodes: "any", maxOutputBytes: 1 });
  const cut = h.written.get("exec/web.exec");
  assertEquals([cut.stdout, cut.stderr, cut.truncated], ["h", "o", true]);
});

withFake(
  "vm exec waits for a booting VM and retries nothing else",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    let booting = 2;
    h.fake.intercept = (words) =>
      words[0] === "ssh" && booting-- > 0
        ? Response.json({ error: "cannot reach VM", code: "vm_unreachable" }, {
          status: 422,
        })
        : undefined;
    const exec = (args = {}) =>
      h.call("vm", "exec", { name: "web" }, { command: "true", ...args });
    await exec();
    assertEquals(count(h.fake, "ssh"), 3);

    booting = 1;
    await assertRejects(
      () => exec({ waitSeconds: 0 }),
      Error,
      "cannot reach VM",
    );

    h.fake.lines.length = 0;
    h.fake.intercept = () =>
      new Response('{"stdout":"aGk="}\n', {
        headers: { "Content-Type": "application/x-ndjson" },
      });
    await assertRejects(() => exec(), Error, "is unknown");
    assertEquals(h.fake.lines.length, 1);
  },
);

// --- share ---

Deno.test("userChanges removes access before granting it", () => {
  assertEquals(
    userChanges(
      [
        { email: "a@x.io", level: "web" },
        { email: "b@x.io", level: "root" },
        { email: "C@x.io", level: "web" },
      ],
      [
        { email: "b@x.io", level: "web" },
        { email: "c@x.io", level: "web" },
        { email: "d@x.io", level: "root" },
      ],
    ),
    [
      { path: "share remove", email: "a@x.io", root: false },
      { path: "share remove", email: "b@x.io", root: true },
      { path: "share add", email: "d@x.io", root: true },
    ],
  );
});

withFake(
  "share applies settings once, and leaves unset ones alone",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    h.fake.vms.get("web")!.users.set("old@x.io", "web");
    h.written.clear();
    await h.call("share", "create", { vm: "web", port: 3000 });
    assertEquals([...h.fake.vms.get("web")!.users.keys()], ["old@x.io"]);

    const g = {
      vm: "web",
      visibility: "public",
      users: [{ email: "new@x.io", level: "root" }],
      team: "web",
      message: "come and see",
    };
    await h.call("share", "update", g);
    const vm = h.fake.vms.get("web")!;
    assertEquals([...vm.users], [["new@x.io", "root"]]);
    assertEquals([vm.public, vm.teamWeb, vm.port], [true, true, 3000]);
    assert(
      h.fake.lines.includes(
        "share add --root --message='come and see' web new@x.io",
      ),
    );
    // Opening the VM up comes last.
    assertEquals(
      h.fake.lines.filter((l) => !l.startsWith("share show")).at(-1),
      "share set-public web",
    );
    h.fake.lines.length = 0;
    await h.call("share", "update", g);
    assertEquals(h.fake.lines, ["share show web", "share show web"]);
  },
);

withFake("share moves the team between levels", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.written.clear();
  const vm = h.fake.vms.get("web")!;
  const levels = [];
  for (const team of ["root", "web", "root", "none"]) {
    await h.call("share", "update", { vm: "web", team });
    levels.push([vm.teamSsh && vm.teamShelley, vm.teamWeb]);
  }
  assertEquals(levels, [
    [true, false],
    [false, true],
    [true, true],
    [false, false],
  ]);
});

withFake("share links: tokens stay out of state", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.written.clear();
  await h.call("share", "add_link", { vm: "web" });
  await h.call("share", "add_link", { vm: "web" });
  assertEquals(h.written.get("link/web.link").token, "LINKTOKEN2");
  assert(!JSON.stringify(h.written.get("state/web")).includes("LINKTOKEN"));
  const remove = (args: Json) =>
    h.call("share", "remove_links", { vm: "web" }, args);
  await assertRejects(() => remove({}), Error, "Pass either");
  const error = await assertRejects(
    () => remove({ linkToken: "WRONGTOKEN" }),
    Error,
  );
  assert(!error.message.includes("WRONGTOKEN"));
  await remove({ linkToken: "LINKTOKEN1" });
  assertEquals(h.fake.vms.get("web")!.links, ["LINKTOKEN2"]);
  await remove({ all: true });
  assertEquals(h.fake.vms.get("web")!.links, []);
});

withFake("share delete takes back every way in", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.written.clear();
  await h.call("share", "create", {
    vm: "web",
    visibility: "public",
    users: [{ email: "a@x.io" }],
    team: "root",
  });
  await h.call("share", "add_link", { vm: "web" });
  await h.call("share", "delete", { vm: "web" });
  const vm = h.fake.vms.get("web")!;
  assertEquals(
    [vm.public, vm.users.size, vm.links.length, vm.teamSsh, vm.teamWeb],
    [false, 0, 0, false, false],
  );
  assertEquals(h.written.get("state/web").status, "deleted");
  h.fake.vms.clear();
  await h.call("share", "sync", { vm: "web" });
  assertEquals(h.written.get("state/web").status, "not_found");
  await h.call("share", "delete", { vm: "web" });
});

withFake("share set_receive_email writes its own record", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.written.clear();
  await h.call("share", "set_receive_email", { vm: "web" }, {
    enabled: true,
    replyPolicy: "known",
  });
  assertEquals(h.written.get("email/web.email").email_enabled, true);
  assert(
    h.fake.lines.includes("share receive-email --reply-policy=known web on"),
  );
});

withFake("vm state never holds share link tokens", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.fake.vms.get("web")!.links.push("LINKTOKEN9");
  for (const method of ["get", "list", "sync", "pause", "restart", "delete"]) {
    await h.call("vm", method, { name: "web" });
    const stored = JSON.stringify([...h.written]);
    assert(!stored.includes("LINKTOKEN"), method);
  }
  assertEquals(h.written.get("state/web").share_link_count, 1);
});

withFake(
  "the token can come from EXE_TOKEN, and the argument wins",
  async (h) => {
    Deno.env.set("EXE_TOKEN", h.fake.token);
    await h.call("vm", "list", { token: undefined });
    Deno.env.set("EXE_TOKEN", "wrong");
    await h.call("vm", "list", {});
    await assertRejects(
      () => h.call("vm", "list", { token: undefined }),
      Error,
      "401",
    );
  },
);

Deno.test("no method argument is filled with the API token", () => {
  for (const [name, model] of Object.entries(models)) {
    for (const [method, def] of Object.entries<Json>(model.methods)) {
      for (const arg of ["token", "baseUrl"]) {
        assert(!(arg in def.arguments.shape), `${name}.${method} takes ${arg}`);
      }
    }
  }
});

/** Runs the VM's commands for real, in a temporary directory. */
async function withShell(h: Harness, body: (dir: string) => Promise<void>) {
  const dir = await Deno.makeTempDir();
  h.fake.shell = (_vm, command) => {
    const out = new Deno.Command("sh", { args: ["-c", command], cwd: dir })
      .outputSync();
    return { stdout: out.stdout, stderr: out.stderr, exit: out.code };
  };
  try {
    await body(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

withFake("vm upload and download carry any bytes, in chunks", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await withShell(h, async (dir) => {
    const content = crypto.getRandomValues(new Uint8Array(60_000));
    const bytes = new Uint8Array([...content, 0, 10, 39, ...content]);
    await Deno.writeFile(`${dir}/local`, bytes);
    const name = "it's $HOME; -n.bin";
    await h.call("vm", "upload", { name: "web" }, {
      source: `${dir}/local`,
      destination: name,
      mode: "750",
    });
    assertEquals(count(h.fake, "ssh"), 6); // prepare, 4 chunks, finish
    assertEquals(await Deno.readFile(`${dir}/${name}`), bytes);
    const mode = async () => (await Deno.stat(`${dir}/${name}`)).mode! & 0o777;
    assertEquals(await mode(), 0o750);
    assertEquals(h.written.get("file/web.file").size, bytes.length);

    await h.call("vm", "download", { name: "web" }, {
      source: name,
      destination: `${dir}/back`,
    });
    assertEquals(await Deno.readFile(`${dir}/back`), bytes);

    // Replacing keeps the mode; an empty file works.
    await Deno.writeTextFile(`${dir}/local`, "");
    await h.call("vm", "upload", { name: "web" }, {
      source: `${dir}/local`,
      destination: name,
    });
    assertEquals((await Deno.readFile(`${dir}/${name}`)).length, 0);
    assertEquals(await mode(), 0o750);
  });
});

withFake(
  "a failed upload leaves the old file and no temporary one",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    await withShell(h, async (dir) => {
      await Deno.mkdir(`${dir}/remote`);
      await Deno.writeTextFile(`${dir}/remote/app`, "old");
      await Deno.writeFile(`${dir}/local`, new Uint8Array(100_000));
      const upload = (destination: string) =>
        h.call("vm", "upload", { name: "web" }, {
          source: `${dir}/local`,
          destination,
        });
      let chunks = 0;
      h.fake.intercept = (_words, line) =>
        line.includes("base64 -d") && ++chunks === 2
          ? new Response("bad gateway", { status: 502 })
          : undefined;
      await assertRejects(() => upload("remote/app"), Error);
      assertEquals(chunks, 2, "a chunk is never sent twice");
      h.fake.intercept = undefined;
      assertEquals(await Deno.readTextFile(`${dir}/remote/app`), "old");
      assertEquals([...Deno.readDirSync(`${dir}/remote`)].length, 1);

      await assertRejects(() => upload("remote"), Error, "is a directory");
      await assertRejects(() => upload("~/x"), Error, "not expanded");
      await assertRejects(() => upload("missing/x"), Error, "failed");
      await assertRejects(
        () =>
          h.call("vm", "download", { name: "web" }, {
            source: "nope",
            destination: `${dir}/out`,
          }),
        Error,
        "is not a file",
      );
    });
  },
);

withFake("vm install_shelley stores what it did", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await h.call("vm", "install_shelley", { name: "web" });
  assertEquals(h.written.get("shelley/web.shelley").status, "installed");
});

withFake("a failed setup step is reported without secrets", async (h) => {
  h.fake.intercept = (words, line) =>
    words[0] === "new"
      ? Response.json({
        vm_name: "web",
        status: "running",
        error: `setup failed: ${line} exe1.TESTTOKEN`,
      })
      : undefined;
  await h.call("vm", "create", {
    name: "web",
    env: { KEY: "s3cr3t" },
    registryAuth: "octocat:hunter2",
    setupScript: "curl -H 'Auth: abc123'",
  });
  const seen = JSON.stringify([...h.written]) + h.warnings.join() +
    JSON.stringify(h.warningProps);
  assertStringIncludes(seen, "setup failed");
  for (const secret of ["s3cr3t", "hunter2", "abc123", "TESTTOKEN"]) {
    assert(!seen.includes(secret), secret);
  }
});

withFake(
  "share completes a team's partial root access, or removes it",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    h.written.clear();
    const vm = h.fake.vms.get("web")!;
    vm.teamSsh = true;
    await h.call("share", "update", { vm: "web", team: "root" });
    assertEquals([vm.teamSsh, vm.teamShelley], [true, true]);
    vm.teamSsh = false;
    await h.call("share", "update", { vm: "web", team: "none" });
    assertEquals([vm.teamSsh, vm.teamShelley], [false, false]);
  },
);

withFake("a download keeps modes and is not cut short by stderr", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await withShell(h, async (dir) => {
    const shell = h.fake.shell;
    h.fake.shell = (vm, command) => ({
      ...shell(vm, command),
      stderr: "a login banner ".repeat(500),
    });
    await Deno.writeTextFile(`${dir}/tool`, "#!/bin/sh\n");
    await Deno.chmod(`${dir}/tool`, 0o775);
    const download = () =>
      h.call("vm", "download", { name: "web" }, {
        source: "tool",
        destination: `${dir}/local`,
      });
    const mode = async () => (await Deno.stat(`${dir}/local`)).mode! & 0o777;
    await download();
    // The VM's mode, but never writable by others.
    assertEquals(await mode() & 0o722, 0o700);
    await Deno.chmod(`${dir}/local`, 0o640);
    await download();
    assertEquals(await mode(), 0o640);
  });
});

withFake("a long wait after a 429 is not an unknown outcome", async (h) => {
  timing.commandTimeoutMs = 300;
  try {
    let refusals = 1;
    h.fake.intercept = () =>
      refusals-- > 0
        ? new Response("slow down", {
          status: 429,
          headers: { "Retry-After": "0.5" },
        })
        : undefined;
    await h.call("vm", "list", {});
    assertEquals(h.fake.lines.length, 2);
  } finally {
    timing.commandTimeoutMs = 45_000;
  }
});

withFake("exec reads combined lines and skips unknown ones", async (h) => {
  await h.call("vm", "create", { name: "web" });
  const reply = (...lines: string[]) => {
    h.fake.intercept = (words) =>
      words[0] === "ssh"
        ? new Response(lines.join("\n"), {
          headers: { "Content-Type": "application/x-ndjson" },
        })
        : undefined;
    return h.call("vm", "exec", { name: "web" }, { command: "x" });
  };
  await reply(
    '{"progress":1}',
    '{"stdout":"aGk=","stderr":"eQ==","exit_code":0}',
  );
  const { stdout, stderr, exitCode } = h.written.get("exec/web.exec");
  assertEquals([stdout, stderr, exitCode], ["hi", "y", 0]);
  await assertRejects(
    () => reply('{"stdout":"aGk="}', '{"error":"host went away"}'),
    Error,
    "host went away",
  );
  await assertRejects(() => reply('{"progress":1}'), Error, "is unknown");
  await assertRejects(() => reply("<html>"), Error, "could not be read");
  await assertRejects(
    () => reply('{"stdout":"%%%"}'),
    Error,
    "could not be read",
  );
});

withFake(
  "create keeps looking for as long as the server may take",
  async (h) => {
    try {
      timing.settleForMs = { new: 5_000 };
      // The VM appears only after the minimum number of checks.
      let checks = 0;
      h.fake.intercept = (words) => {
        if (words[0] === "new") return new Response("oops", { status: 502 });
        if (words[0] === "ls" && ++checks > 8) {
          return Response.json({
            vms: [{ vm_name: "web", status: "running" }],
          });
        }
      };
      await h.call("vm", "create", { name: "web" });
      assertEquals(h.written.get("state/web").status, "running");
      assertStringIncludes(h.warnings[0], "looking for it");
    } finally {
      timing.settleForMs = {};
    }
  },
);

withFake("copying through a link replaces the file it points to", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await withShell(h, async (dir) => {
    await Deno.mkdir(`${dir}/real`);
    await Deno.writeTextFile(`${dir}/real/file`, "old");
    await Deno.symlink(`${dir}/real/file`, `${dir}/link`);
    await Deno.writeTextFile(`${dir}/new`, "new content");
    const copy = (method: string) =>
      h.call("vm", method, { name: "web" }, {
        source: method === "upload" ? `${dir}/new` : "new",
        destination: method === "upload" ? "link" : `${dir}/link`,
      });
    for (const method of ["upload", "download"]) {
      await Deno.writeTextFile(`${dir}/real/file`, "old");
      await copy(method);
      assert((await Deno.lstat(`${dir}/link`)).isSymlink, method);
      assertEquals(await Deno.readTextFile(`${dir}/real/file`), "new content");
      const left = [...Deno.readDirSync(`${dir}/real`)].map((e) => e.name);
      assertEquals(left, ["file"], method);
    }
  });
});

withFake("a blank Retry-After falls back to the usual wait", async (h) => {
  timing.retryDelayMs = 100;
  try {
    let refusals = 1;
    h.fake.intercept = () =>
      refusals-- > 0
        ? new Response("", { status: 429, headers: { "Retry-After": "" } })
        : undefined;
    const start = Date.now();
    await h.call("vm", "list", {});
    assert(Date.now() - start >= 95);
  } finally {
    timing.retryDelayMs = 1;
  }
});

// --- Integrations ---

Deno.test("parseAttachment splits off the time access lapses", () => {
  assertEquals(parseAttachment("vm:web"), { spec: "vm:web" });
  assertEquals(parseAttachment("tag:a@2026-12-27T17:40:42Z"), {
    spec: "tag:a",
    until: "2026-12-27T17:40:42Z",
  });
});

const API = {
  name: "api",
  type: "http-proxy",
  target: "https://api.example.com",
};

withFake(
  "integration create sends every setting, and get reads it",
  async (h) => {
    await h.call("integration", "create", {
      ...API,
      headers: ["X-Auth:it's secret"],
      comment: "one",
      attachments: ["tag:web", "auto:all"],
      options: { region: "auto", "path-style": true },
      secretOptions: { "app-key": "k3y" },
    });
    const { flags } = h.fake.integrations.get("api")!;
    assertEquals(flags.header, ["X-Auth:it's secret"]);
    assertEquals(
      [flags.region, flags["path-style"], flags["app-key"]],
      [["auto"], ["true"], ["k3y"]],
    );
    const state = h.written.get("state/api");
    assertEquals(state.status, "active");
    assertEquals(state.attachments, ["tag:web", "auto:all"]);
    await assertRejects(
      () => h.call("integration", "create", API),
      Error,
      "already exists",
    );
  },
);

withFake("integration errors hold no secrets", async (h) => {
  h.fake.intercept = (words, line) =>
    words[1] === "add"
      ? Response.json({ error: `bad: ${line} / hdrpart / pa:55` }, {
        status: 422,
      })
      : undefined;
  const error = await assertRejects(
    () =>
      h.call("integration", "create", {
        ...API,
        target: "https://bob:pa%3A55@api.example.com",
        bearer: "b3arer",
        headers: ["X-Auth: hdrpart"],
        secretOptions: { "app-key": "k3y" },
      }),
    Error,
    "bad:",
  );
  for (const secret of ["pa:55", "pa%3A55", "b3arer", "hdrpart", "k3y"]) {
    assert(!error.message.includes(secret), secret);
  }
});

withFake(
  "integration records hold no credentials from the target",
  async (h) => {
    for (
      const target of [
        "https://t0kenvalue@api.example.com",
        "https://t0kenvalue:@api.example.com",
        "https://bob:t0kenvalue@api.example.com",
        "https://t0kenvalue:x-oauth-basic@api.example.com",
        "https://api.example.com?key=t0kenvalue",
        "https://api.example.com?t0kenvalue",
      ]
    ) {
      const args = { ...API, target, comment: "see https://x.test/?id=5" };
      await h.call("integration", "create", args);
      for (const method of ["get", "list", "sync", "update", "delete"]) {
        if (method !== "get") h.written.clear();
        await h.call("integration", method, args);
        const state = h.written.get("state/api");
        const text = JSON.stringify(state);
        assert(!text.includes("t0kenvalue"), `${method} ${target}: ${text}`);
        assert(text.includes("***"), `${method} ${target}: ${text}`);
        assertEquals(state.comment, "see https://x.test/?id=5");
      }
    }
  },
);

withFake(
  "integration errors hold no credentials from the target",
  async (h) => {
    for (
      const [target, quoted] of [
        ["https://t0kenvalue@h.example", "bad user t0kenvalue"],
        ["https://t0ken%40value@h.example", "bad user t0ken@value"],
        ["https://t0ken@value@h.example", "at https://t0ken%40value@h.example"],
        ["https://t0ken/value@h.example", "bad path t0ken/value"],
        ["https://h.example?key=t0kenvalue", "bad key t0kenvalue"],
      ]
    ) {
      h.fake.intercept = (words, line) =>
        words[1] === "add"
          ? Response.json({ error: `bad: ${line} / ${quoted}` }, {
            status: 422,
          })
          : undefined;
      const error = await assertRejects(
        () => h.call("integration", "create", { ...API, target }),
        Error,
        "bad:",
      );
      assert(!/t0ken/.test(error.message), error.message);
      assert(error.message.includes("name=api"), error.message);
    }
  },
);

withFake(
  "integration options cannot repeat or replace an argument",
  async (h) => {
    for (
      const [options, message] of [
        [{ target: "x" }, "has its own argument"],
        [{ team: true }, "has its own argument"],
        [{ "--region": "x" }, "without dashes"],
        [{ "a b": "x" }, "without dashes"],
        [{ twice: "x" }, "both"],
      ] as const
    ) {
      await assertRejects(
        () =>
          h.call("integration", "create", {
            ...API,
            options,
            secretOptions: { twice: "y" },
          }),
        Error,
        message,
      );
    }
    assertEquals(count(h.fake, "integrations add"), 0);
  },
);

withFake(
  "integration update makes attachments exact, detaching first",
  async (h) => {
    await h.call("integration", "create", {
      ...API,
      attachments: ["tag:old", "tag:keep"],
    });
    await h.call("integration", "attach", API, {
      to: "tag:timed",
      duration: "2h",
    });
    h.fake.lines.length = 0;
    await h.call("integration", "update", {
      ...API,
      comment: "two",
      attachments: ["tag:keep", "tag:timed", "tag:new", "tag:new"],
    });
    const changes = h.fake.lines.filter((l) =>
      !l.startsWith("integrations show")
    );
    assertEquals(changes.map((l) => l.split(" ").slice(0, 2).join(" ")), [
      "integrations detach",
      "integrations edit",
      "integrations attach",
      "integrations attach",
    ]);
    const live = h.fake.integrations.get("api")!;
    // The time limit is gone: the model declares the attachment.
    assertEquals([...live.attachments], [
      ["tag:keep", ""],
      ["tag:timed", ""],
      ["tag:new", ""],
    ]);
    assertEquals(live.comment, "two");
    // Attachments that are not set are left alone.
    await h.call("integration", "update", { name: "api" });
    assertEquals(live.attachments.size, 3);
    await assertRejects(
      () => h.call("integration", "update", { ...API, type: "s3" }),
      Error,
      "cannot be changed",
    );
  },
);

withFake("integration attach and detach can run again", async (h) => {
  await h.call("integration", "create", API);
  for (let i = 0; i < 2; i++) {
    await h.call("integration", "attach", API, { to: "auto:all" });
  }
  assertEquals(count(h.fake, "integrations attach"), 1);
  for (let i = 0; i < 2; i++) {
    await h.call("integration", "detach", API, { from: "auto:all" });
  }
  assertEquals(h.written.get("state/api").attachments, []);
  await assertRejects(
    () =>
      h.call("integration", "attach", API, {
        to: "auto:all",
        duration: "1h",
        until: "2027-01-01T00:00:00Z",
      }),
    Error,
    "not both",
  );
  assertThrows(() => h.call("integration", "attach", API, { to: "web" }));
});

withFake("integration list, rename, sync and delete", async (h) => {
  await h.call("integration", "create", API);
  await h.call("integration", "list", {});
  assertEquals(h.written.get("state/api").type, "http-proxy");
  await h.call("integration", "rename", API, { newName: "api2" });
  assertEquals(h.written.get("state/api").renamedTo, "api2");
  assertEquals(h.warnings.length, 1);
  await h.call("integration", "sync", API);
  assertEquals(h.written.get("state/api").status, "not_found");
  for (const status of ["deleted", "not_found"]) {
    await h.call("integration", "delete", { name: "api2" });
    assertEquals(h.written.get("state/api2").status, status);
  }
});

withFake("integration changes whose response is lost run once", async (h) => {
  h.fake.intercept = (words) =>
    ["add", "rename", "remove"].includes(words[1]) ? "drop" : undefined;
  await h.call("integration", "create", API);
  await h.call("integration", "rename", API, { newName: "api2" });
  await h.call("integration", "delete", { name: "api2" });
  for (const command of ["add", "rename", "remove"]) {
    assertEquals(count(h.fake, `integrations ${command}`), 1, command);
  }
  assertEquals(h.fake.integrations.size, 0);
});

// --- Keys ---

Deno.test("publicKeyBody takes one public key and never quotes a bad one", () => {
  assertEquals(publicKeyBody("ssh-ed25519 AAAA me@host\n"), "ssh-ed25519 AAAA");
  assertEquals(
    publicKeyBody("sk-ssh-ed25519@openssh.com AAAA=="),
    "sk-ssh-ed25519@openssh.com AAAA==",
  );
  assertEquals(
    publicKeyBody("ecdsa-sha2-nistp256 AAAA"),
    "ecdsa-sha2-nistp256 AAAA",
  );
  for (
    const bad of [
      undefined,
      "SECRETTEXT",
      "-----BEGIN OPENSSH PRIVATE KEY-----\nSECRETTEXT",
      "ssh-ed25519 AAAA a\nssh-ed25519 SECRETTEXT b",
    ]
  ) {
    const error = assertThrows(() => publicKeyBody(bad), Error, "publicKey");
    assert(!error.message.includes("SECRETTEXT"));
  }
});

const LAPTOP = { name: "laptop", publicKey: "ssh-ed25519 AAAA someone@host" };

withFake(
  "ssh-key create names the key and keeps its permissions",
  async (h) => {
    await h.call("ssh-key", "create", { ...LAPTOP, tag: "web" });
    assertEquals(h.fake.keys[0].name, "laptop");
    const state = h.written.get("state/laptop");
    assertEquals(state.permissions, { cmds: ["ls"], tag: "web" });
    assertEquals(state.status, "active");
    await assertRejects(
      () => h.call("ssh-key", "create", LAPTOP),
      Error,
      "already exists",
    );
    await assertRejects(
      () => h.call("ssh-key", "create", { ...LAPTOP, name: "a b" }),
      Error,
      "Invalid key name",
    );
  },
);

withFake("ssh-key delete picks one key, and never a guess", async (h) => {
  await h.call("ssh-key", "create", LAPTOP);
  const [key] = h.fake.keys;
  // An API key may have the same name; it is not this model's.
  h.fake.keys.push({
    ...key,
    fingerprint: "SHA256:api",
    public_key: "ssh-ed25519 BBBB",
    api_key_source: "api-key",
  });
  await h.call("ssh-key", "delete", LAPTOP);
  assertEquals(h.fake.keys.map((k) => k.fingerprint), ["SHA256:api"]);
  assertEquals(h.written.get("state/laptop").status, "deleted");
  await h.call("ssh-key", "delete", LAPTOP);
  assertEquals(h.written.get("state/laptop").status, "not_found");

  h.fake.keys.push(key, { ...key, fingerprint: "SHA256:twin" });
  await assertRejects(
    () => h.call("ssh-key", "delete", LAPTOP),
    Error,
    "2 keys are named",
  );
  await h.call("ssh-key", "list", {});
  assertEquals(h.written.get("state/laptop.SHA256twin").name, "laptop");
});

withFake("ssh-key rename", async (h) => {
  await h.call("ssh-key", "create", LAPTOP);
  // An API key of the same name must not be renamed instead.
  h.fake.keys.unshift({
    ...h.fake.keys[0],
    fingerprint: "SHA256:api",
    api_key_source: "api-key",
  });
  await h.call("ssh-key", "rename", LAPTOP, { newName: "desk" });
  assertEquals(h.fake.keys.map((k) => k.name), ["laptop", "desk"]);
  assertEquals(h.written.get("state/laptop").renamedTo, "desk");
  await h.call("ssh-key", "sync", LAPTOP);
  assertEquals(h.written.get("state/laptop").status, "not_found");
});

withFake("api-key create keeps the token out of plain state", async (h) => {
  await h.call("api-key", "create", { name: "ci", cmds: "ls,ssh", exp: "30d" });
  assertStringIncludes(h.fake.lines.join("\n"), "--cmds=ls,ssh --exp=30d");
  assertEquals(h.written.get("key/ci.key").token, "exe1.NEWKEYTOKEN");
  assert(!JSON.stringify(h.written.get("state/ci")).includes("NEWKEYTOKEN"));
  const { schema } = models["api-key"].resources.key;
  assertEquals(schema.shape.token.meta(), { sensitive: true });
  await h.call("api-key", "list", {});
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.fake.keys, []);
});

withFake("api-key create says so when the token was lost", async (h) => {
  h.fake.intercept = (words) =>
    words[1] === "generate-api-key" ? "drop" : undefined;
  await assertRejects(
    () => h.call("api-key", "create", { name: "ci" }),
    Error,
    "Run delete, then create again",
  );
  assertEquals(count(h.fake, "ssh-key generate-api-key"), 1);
});

withFake("api-key delete refuses the key it signs in with", async (h) => {
  await h.call("api-key", "create", { name: "ci" });
  h.fake.keys[0].current = true;
  await assertRejects(
    () => h.call("api-key", "delete", { name: "ci" }),
    Error,
    "signs in with",
  );
  assertEquals(h.fake.keys.length, 1);
});

withFake(
  "integration list accepts null, and refuses other shapes",
  async (h) => {
    let body = "null";
    h.fake.intercept = () => new Response(body);
    await h.call("integration", "list", {});
    assertEquals(h.written.size, 0);
    body = "{}";
    await assertRejects(
      () => h.call("integration", "list", {}),
      Error,
      "returned no list",
    );
  },
);

withFake(
  "copying refuses a broken link and leaves nothing behind",
  async (h) => {
    await h.call("vm", "create", { name: "web" });
    await withShell(h, async (dir) => {
      await Deno.writeTextFile(`${dir}/new`, "x");
      for (const target of ["missing", "missing/file"]) {
        await Deno.symlink(`${dir}/${target}`, `${dir}/link`);
        for (
          const [method, source, destination] of [
            ["upload", `${dir}/new`, "link"],
            ["download", "new", `${dir}/link`],
          ]
        ) {
          await assertRejects(
            () =>
              h.call("vm", method, { name: "web" }, { source, destination }),
            Error,
            "broken link",
          );
        }
        await Deno.remove(`${dir}/link`);
      }
      assertEquals([...Deno.readDirSync(dir)].map((e) => e.name), ["new"]);
    });
  },
);

// --- Records marked as deleted ---

withFake("vm delete marks that VM's state and nothing else", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await h.call("vm", "create", { name: "db" });
  await h.call("vm", "exec", { name: "web" }, { command: "true" });
  await h.call("vm", "delete", { name: "web" });
  // The output is still read after a throwaway VM is gone.
  assert(h.written.has("exec/web.exec"));
  assertEquals(h.marked(), ["web"]);
  await h.call("vm", "delete", {}, { name: "web" });
  assertEquals(h.marked(), ["web"]);
  await h.call("vm", "create", { name: "web" });
  assertEquals(h.marked(), []);
  h.fake.vms.delete("web");
  await h.call("vm", "sync", { name: "web" });
  assertEquals(h.marked(), ["web"]);
});

withFake("a delete that fails marks nothing", async (h) => {
  await h.call("vm", "create", { name: "web" });
  h.fake.intercept = (words) =>
    words[0] === "rm"
      ? Response.json({ deleted: [], failed: ["web"], errors: { web: "no" } })
      : undefined;
  await assertRejects(() => h.call("vm", "delete", { name: "web" }));
  assertEquals(h.marked(), []);
});

withFake("integration delete and sync mark the one that is gone", async (h) => {
  await h.call("integration", "create", API);
  await h.call("integration", "create", { ...API, name: "other" });
  await h.call("integration", "delete", API);
  assertEquals(h.marked(), ["api"]);
  h.fake.integrations.delete("other");
  await h.call("integration", "sync", { name: "other" });
  assertEquals(h.marked(), ["api", "other"]);
});

withFake("api-key delete marks its state and its token", async (h) => {
  await h.call("api-key", "create", { name: "ci" });
  await h.call("api-key", "create", { name: "other" });
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.marked(), ["ci", "ci.key"]);
  assertEquals("token" in h.written.get("key/ci.key"), false);
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.marked(), ["ci", "ci.key"]);
});

withFake("a renamed api-key keeps its token's record", async (h) => {
  await h.call("api-key", "create", { name: "ci" });
  const { token } = h.written.get("key/ci.key");
  await h.call("api-key", "rename", { name: "ci" }, { newName: "ci2" });
  for (const method of ["sync", "delete"]) {
    await h.call("api-key", method, { name: "ci" });
    assertEquals(h.marked(), ["ci"], method);
    assertEquals(h.written.get("key/ci.key").token, token);
  }
});

withFake("ssh-key delete marks the record of a second key", async (h) => {
  await h.call("ssh-key", "create", LAPTOP);
  h.fake.keys.push({ ...h.fake.keys[0], fingerprint: "SHA256:twin" });
  await h.call("ssh-key", "list", {});
  h.fake.keys.shift();
  await h.call("ssh-key", "delete", LAPTOP);
  assertEquals(h.marked(), ["laptop", "laptop.SHA256twin"]);
});

withFake("a token without a fingerprint is never dropped", async (h) => {
  await h.call("api-key", "create", { name: "ci" });
  delete h.written.get("key/ci.key").fingerprint;
  await h.call("api-key", "rename", { name: "ci" }, { newName: "ci2" });
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.marked(), ["ci"]);
  assert(h.written.get("key/ci.key").token);
});

withFake("api-key delete succeeds when the token check fails", async (h) => {
  await h.call("api-key", "create", { name: "ci" });
  let removed = false;
  h.fake.intercept = (words) => {
    if (words[1] === "remove") removed = true;
    else if (removed && words[1] === "list") {
      return new Response("down", { status: 500 });
    }
    return undefined;
  };
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.fake.keys, []);
  assertEquals(h.marked(), ["ci"]);
  assertStringIncludes(h.warnings.join(), "run delete again");
  h.fake.intercept = undefined;
  await h.call("api-key", "delete", { name: "ci" });
  assertEquals(h.marked(), ["ci", "ci.key"]);
});

// --- Domains ---

const APP = { vm: "web", domain: "app.example.com" };

withFake("a domain needs its DNS first, and says which record", async (h) => {
  await h.call("vm", "create", { name: "web" });
  const error = await assertRejects(
    () => h.call("domain", "create", APP),
    Error,
    "does not point to web.exe.xyz",
  );
  assertStringIncludes(
    (error as Error).message,
    "app.example.com CNAME web.exe.xyz",
  );
  const record = {
    type: "CNAME",
    name: "app.example.com",
    value: "web.exe.xyz",
  };
  assertEquals(h.written.get("dns/app.example.com.dns").records, [record]);
  assert(!h.written.has("state/app.example.com"), "it is not registered");

  h.fake.dns.set(record.name, record.value);
  await h.call("domain", "create", APP);
  const state = h.written.get("state/app.example.com");
  assertEquals([state.status, state.vm_name], ["active", "web"]);
  await assertRejects(
    () => h.call("domain", "create", APP),
    Error,
    "already on VM",
  );
  assertEquals(h.marked(), []);

  await h.call("domain", "delete", APP);
  assertEquals(h.fake.domains, []);
  assertEquals(h.marked(), ["app.example.com", "app.example.com.dns"]);
  assertEquals(h.written.get("state/app.example.com").status, "deleted");
  await h.call("domain", "delete", APP);
  assertEquals(h.written.get("state/app.example.com").status, "not_found");
});

withFake("a wildcard names the certificate's DNS record too", async (h) => {
  await h.call("vm", "create", { name: "web" });
  const args = { vm: "web", domain: "*.App.example.com." };
  h.fake.dns.set("*.app.example.com", "web.exe.xyz");
  await assertRejects(
    () => h.call("domain", "create", args),
    Error,
    "_acme-challenge.app.example.com CNAME app.example.com.acme.exe.xyz",
  );
  h.fake.dns.set(
    "_acme-challenge.app.example.com",
    "app.example.com.acme.exe.xyz",
  );
  await h.call("domain", "create", args);
  assertEquals(
    h.written.get("state/_wildcard.app.example.com").domain,
    "*.app.example.com",
  );
});

withFake("domains: lost responses, other domains and a gone VM", async (h) => {
  await h.call("vm", "create", { name: "web" });
  await h.call("vm", "create", { name: "api" });
  h.fake.dns.set("app.example.com", "web.exe.xyz");
  h.fake.domains.push({
    vm_name: "api",
    domain: "api.example.com",
    wildcard: false,
  });
  // One that domainName would refuse does not stop the others.
  h.fake.domains.push({ vm_name: "web", domain: "é.example", wildcard: false });
  h.fake.intercept = (words) =>
    ["add", "rm"].includes(words[1]) ? "drop" : undefined;
  await h.call("domain", "create", APP);
  assertEquals(count(h.fake, "domain add"), 1);
  await h.call("domain", "list", APP);
  assertEquals(h.written.get("state/api.example.com").vm_name, "api");
  await h.call("domain", "delete", APP);
  assertEquals(count(h.fake, "domain rm"), 1);
  assertEquals(h.marked(), ["app.example.com"]);

  await assertRejects(
    () => h.call("domain", "get", APP, { domain: "api.example.com" }),
    Error,
    'is not on VM "web"',
  );
  h.fake.vms.delete("web");
  await h.call("domain", "sync", APP);
  assertEquals(h.written.get("state/app.example.com").status, "not_found");
});

Deno.test("domainName normalises names and refuses anything else", () => {
  assertEquals(domainName("App.Example.com."), "app.example.com");
  assertEquals(domainName("*.example.com"), "*.example.com");
  for (
    const bad of [
      "",
      "https://a.com",
      "localhost",
      "a.*.com",
      "a b.com",
      "-a.com",
      "é.com",
    ]
  ) assertThrows(() => domainName(bad), Error);
});

// --- Backups ---

const BACKUP = { vm: "web", bucket: "b/p", integration: "backups" };

function withBackups(name: string, body: (h: Harness) => Promise<void>) {
  withFake(name, async (h) => {
    await h.call("vm", "create", { name: "web" });
    await h.call("vm", "create", { name: "api" });
    await h.call("integration", "create", { name: "backups", type: "s3" });
    await body(h);
  });
}

withBackups(
  "create waits for the backup; restore uses the newest",
  async (h) => {
    await h.call("backup", "create", { ...BACKUP, freeze: true });
    assertStringIncludes(
      h.fake.lines.find((l) => l.startsWith("backup new"))!,
      "backup new --bucket=b/p --integration=backups --freeze web",
    );
    const first = h.written.get("state/web-20261228-1011");
    assertEquals([first.status, first.state], ["active", "done"]);
    await h.call("backup", "create", BACKUP, { vm: "api" });
    await h.call("backup", "create", BACKUP);
    // A failed one is newer, but there is nothing in it to restore.
    h.fake.job.ends = { state: "failed", error: "https://k:s@s3.test?sig=1" };
    const error = await assertRejects(
      () => h.call("backup", "create", BACKUP),
      Error,
      "failed",
    );
    assert(!(error as Error).message.includes("k:s"));
    assertEquals(h.written.get("state/web-20261228-1014").state, "failed");
    h.fake.job.ends = {};

    await h.call("backup", "restore", BACKUP, { newName: "web2" });
    assertStringIncludes(
      h.fake.lines.join("\n"),
      "backup restore web-20261228-1013 web2",
    );
    assertEquals(h.written.get("restore/web2.restore").state, "done");
    await assertRejects(
      () => h.call("backup", "restore", BACKUP, { newName: "web2" }),
      Error,
      "not available",
    );
    // Without a start time or an ID it is still a backup, and not the newest.
    h.fake.backups.push({
      name: "web-odd",
      vm_name: "web",
      state: "failed",
      looks: 0,
    });
    await h.call("backup", "sync", BACKUP);
    assertEquals(h.written.get("state/web-odd").state, "failed");
    // `get` keeps the three kinds of job apart.
    await h.call("backup", "get", BACKUP, { name: "web2" });
    await h.call("backup", "get", BACKUP);
    assertEquals(h.fake.lines.at(-1), "backup status web-20261228-1014");
  },
);

withBackups(
  "waiting stops at its limit, and can be taken up again",
  async (h) => {
    h.fake.job.looks = 1e9;
    await h.call("backup", "create", BACKUP, { waitSeconds: 0 });
    assertEquals(h.written.get("state/web-20261228-1011").state, "started");
    await assertRejects(
      () => h.call("backup", "get", BACKUP, { waitSeconds: 0.05 }),
      Error,
      "still running",
    );
    assertEquals(h.written.get("state/web-20261228-1011").state, "running");
    h.fake.job.looks = Number(h.fake.backups[0].looks) + 2;
    // Failed looks do not end the wait.
    let looked = 0;
    let failures = 2;
    h.fake.intercept = (words) =>
      words[1] === "status" && looked++ > 0 && failures-- > 0
        ? new Response("bad gateway", { status: 502 })
        : undefined;
    await h.call("backup", "get", BACKUP, { waitSeconds: 60 });
    assertEquals(failures, -1);
    assertEquals(h.written.get("state/web-20261228-1011").state, "done");
  },
);

withBackups("a lost response never starts a second job", async (h) => {
  await h.call("backup", "create", BACKUP);
  h.fake.intercept = (words) =>
    ["new", "restore"].includes(words[1]) ? "drop" : undefined;
  await h.call("backup", "create", BACKUP);
  assertEquals(count(h.fake, "backup new"), 2);
  assertEquals(h.written.get("state/web-20261228-1012").state, "done");
  await h.call("backup", "restore", BACKUP, { newName: "web2" });
  // The name was restored to before; that older restore is not this one.
  h.fake.vms.delete("web2");
  await h.call("backup", "restore", BACKUP, { newName: "web2" });
  assertEquals(count(h.fake, "backup restore"), 2);
  assertEquals(
    h.written.get("restore/web2.restore").restore_id,
    h.fake.jobs.get("web2")!.restore_id,
  );
});

withBackups("vacuum marks the stored backups that it deleted", async (h) => {
  for (let i = 0; i < 2; i++) await h.call("backup", "create", BACKUP);
  for (let i = 0; i < 2; i++) {
    await h.call("backup", "create", BACKUP, { vm: "api" });
  }
  h.written.delete("state/api-20261228-1013");
  await h.call("backup", "vacuum", BACKUP, { keepDays: 7, dryRun: true });
  assertEquals(h.marked(), []);
  await h.call("backup", "vacuum", BACKUP, { keepDays: 7 });
  assertStringIncludes(
    h.fake.lines.join("\n"),
    "backup vacuum --bucket=b/p --integration=backups --keep-days=7\n",
  );
  // The other VM's was deleted too, but was never stored here.
  assertEquals(h.marked(), ["web-20261228-1011"]);
  assertEquals(h.written.get("state/web-20261228-1011").status, "deleted");
  await h.call("backup", "sync", BACKUP);
  assertEquals(h.marked(), ["web-20261228-1011"]);
  assertThrows(() => h.call("backup", "vacuum", BACKUP, { keepDays: 6 }));
});
