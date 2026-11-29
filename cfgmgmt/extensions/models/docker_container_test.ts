// Copyright (C) 2026 Adam Jacob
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

import { assertEquals, assertRejects } from "@std/assert";
import { model } from "./docker_container.ts";
import { fakeContext, withFakeSsh } from "./_lib/fake_ssh.ts";

const base = {
  nodeHost: "docker-1",
  name: "web",
  image: "nginx:1.25",
  ensure: "running",
};

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({ ...base, ...overrides });
}

const INSPECT = JSON.stringify([{
  State: { Status: "running" },
  Image: "sha256:abc",
  Config: { Image: "nginx:1.25", Env: ["PATH=/usr/bin"] },
  HostConfig: {
    PortBindings: {
      "80/tcp": [{ HostIp: "127.0.0.1", HostPort: "8080" }],
      "53/udp": [{ HostIp: "", HostPort: "5353" }],
    },
    RestartPolicy: { Name: "always" },
  },
  Mounts: [
    {
      Type: "volume",
      Name: "data",
      Source: "/var/lib/docker/volumes/data/_data",
      Destination: "/data",
      RW: true,
    },
    { Type: "bind", Source: "/etc/web", Destination: "/conf", RW: false },
  ],
}]);

Deno.test("docker_container check: empty inspect array means not existing", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: "[]\n" },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, [
      "create container",
      "start container",
    ]);
  });
});

Deno.test("docker_container check: host IP ports and named volumes are compliant", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: INSPECT },
  ], async () => {
    const ctx = fakeContext(args({
      ports: ["127.0.0.1:8080:80", "5353:53/udp"],
      volumes: ["data:/data", "/etc/web:/conf:ro"],
      restart: "always",
    }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, []);
    assertEquals(ctx.writes[0].data.status, "compliant");
  });
});

Deno.test("docker_container check: a different host IP or volume is drift", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: INSPECT },
  ], async () => {
    const ctx = fakeContext(args({
      ports: ["8080:80", "5353:53/udp"],
      volumes: ["other:/data", "/etc/web:/conf:ro"],
    }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "ports changed",
      "volumes changed",
      "recreate container",
    ]);
  });
});

Deno.test("docker_container logs: a failure is recorded and rethrown", async () => {
  await withFakeSsh([
    {
      match: "docker logs",
      exitCode: 1,
      stdout: "Error: No such container: web",
    },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.logs.execute({ lines: 10 }, ctx),
      Error,
      "No such container",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].specName, "logs");
    assertEquals(ctx.writes[0].data.output, null);
    assertEquals(
      String(ctx.writes[0].data.error).includes("No such container"),
      true,
    );
  });
});

Deno.test("docker_container logs: output is recorded", async () => {
  await withFakeSsh([
    { match: "docker logs", stdout: "hello\n" },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.logs.execute({ lines: 10 }, ctx);
    assertEquals(ctx.writes[0].data.output, "hello\n");
    assertEquals(ctx.writes[0].data.error, null);
  });
});

Deno.test("docker_container restart: the detailed failed state is kept", async () => {
  await withFakeSsh([
    { match: "docker restart", exitCode: 1 },
    { match: "docker inspect", stdout: INSPECT },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(() => model.methods.restart.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, ["restart container"]);
    const current = ctx.writes[0].data.current as { containerExists: boolean };
    assertEquals(current.containerExists, true);
  });
});

Deno.test("docker_container apply: a failed removal records failed", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: INSPECT },
    { match: "docker rm -f", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
  });
});

const SECRET = "hunter2-docker-container";

function logText(ctx: ReturnType<typeof fakeContext>): string {
  return ctx.logs.map((l) => l.message + JSON.stringify(l.props ?? {})).join(
    "\n",
  );
}

Deno.test("docker_container apply: creates and starts a missing container, logging no secrets", async () => {
  await withFakeSsh([
    { match: "docker inspect", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({
      environment: [`DB_PASSWORD=${SECRET}-env`],
      become: true,
      becomePassword: SECRET,
    }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    assertEquals(ctx.writes[0].data.changes, [
      "create container",
      "start container",
    ]);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("docker create")), true);
    assertEquals(cmds.some((c) => c.includes("docker start")), true);
    const logs = logText(ctx);
    assertEquals(logs.includes("Applying container"), true);
    assertEquals(logs.includes("Applied {changes}"), true);
    assertEquals(logs.includes(SECRET), false);
  });
});

Deno.test("docker_container apply: a failed recreate keeps the gathered state", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: INSPECT },
    { match: "docker rm", exitCode: 1, stdout: "container is running\n" },
  ], async (fake) => {
    const ctx = fakeContext(args({ image: "nginx:1.27" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "docker rm failed with exit code 1",
    );
    assertEquals(ctx.writes.length, 1);
    const data = ctx.writes[0].data;
    assertEquals(data.status, "failed");
    assertEquals(data.changes, [
      "image: nginx:1.25 -> nginx:1.27",
      "recreate container",
    ]);
    assertEquals(
      (data.current as { containerExists: boolean }).containerExists,
      true,
    );
    assertEquals(
      (await fake.commands()).some((c) => c.includes("docker create")),
      false,
    );
    assertEquals(ctx.logs.some((l) => l.level === "error"), true);
  });
});

Deno.test("docker_container logs: lines must be a positive integer", () => {
  const schema = model.methods.logs.arguments;
  assertEquals(schema.safeParse({ lines: 0 }).success, false);
  assertEquals(schema.safeParse({ lines: 1.5 }).success, false);
  assertEquals(schema.safeParse({}).success, true);
});

// An image's own VOLUME (mysql's /var/lib/mysql, say) shows up as an
// anonymous volume. It must not count as drift: recreating the container
// would give it a fresh, empty volume on every apply.
const WITH_ANONYMOUS_VOLUME = JSON.stringify(
  JSON.parse(INSPECT).map((c: { Mounts: unknown[] }) => ({
    ...c,
    Mounts: [
      ...c.Mounts,
      {
        Type: "volume",
        Name: "3f".repeat(32),
        Source: `/var/lib/docker/volumes/${"3f".repeat(32)}/_data`,
        Destination: "/var/lib/mysql",
        RW: true,
      },
    ],
  })),
);

Deno.test("docker_container: an image's anonymous volume is not drift", async () => {
  await withFakeSsh([
    { match: "docker inspect", stdout: WITH_ANONYMOUS_VOLUME },
  ], async (fake) => {
    const desired = args({
      ports: ["127.0.0.1:8080:80", "5353:53/udp"],
      volumes: ["data:/data", "/etc/web:/conf:ro"],
      restart: "always",
    });
    const check = fakeContext(desired);
    await model.methods.check.execute({}, check);
    assertEquals(check.writes[0].data.status, "compliant");
    const apply = fakeContext(desired);
    await model.methods.apply.execute({}, apply);
    assertEquals(apply.writes[0].data.status, "compliant");
    assertEquals(
      (await fake.commands()).some((c) => /docker (rm|create|stop)/.test(c)),
      false,
    );
  });
});

// --- init, extraArgs, command and network (swamp-club #5188, #5203) ---

interface InspectPatch {
  Config?: Record<string, unknown>;
  HostConfig?: Record<string, unknown>;
  NetworkSettings?: Record<string, unknown>;
  Mounts?: unknown[];
}

/** The INSPECT fixture with some of its sections overridden or extended. */
function inspectWith(patch: InspectPatch): string {
  const [c] = JSON.parse(INSPECT);
  return JSON.stringify([{
    ...c,
    Config: { ...c.Config, ...patch.Config },
    HostConfig: { ...c.HostConfig, ...patch.HostConfig },
    NetworkSettings: patch.NetworkSettings ?? c.NetworkSettings,
    Mounts: patch.Mounts ?? c.Mounts,
  }]);
}

async function sha256(args: string[]): Promise<string> {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(args)),
  );
  return Array.from(
    new Uint8Array(hash),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
}

function labelled(digest: string): string {
  return inspectWith({
    Config: { Labels: { "swamp.cfgmgmt.extra-args": digest } },
  });
}

async function checkChanges(
  inspect: string,
  overrides: Record<string, unknown>,
): Promise<string[]> {
  let changes: string[] = [];
  await withFakeSsh(
    [{ match: "docker inspect", stdout: inspect }],
    async () => {
      const ctx = fakeContext(args(overrides));
      await model.methods.check.execute({}, ctx);
      changes = ctx.writes[0].data.changes as string[];
    },
  );
  return changes;
}

async function createCommand(overrides: Record<string, unknown>) {
  let create = "";
  await withFakeSsh([
    { match: "docker inspect", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args(overrides));
    await model.methods.apply.execute({}, ctx);
    create = (await fake.commands()).find((c) => c.includes("docker create")) ??
      "";
  });
  return create;
}

/** Asserts each part appears in `text`, in this order. */
function assertInOrder(text: string, parts: string[]) {
  let from = 0;
  for (const part of parts) {
    const at = text.indexOf(part, from);
    assertEquals(at >= 0, true, `missing or out of order: ${part}\n${text}`);
    from = at + part.length;
  }
}

Deno.test("docker_container apply: init, extraArgs, the digest label and command words reach docker create in order", async () => {
  const extraArgs = ["--cap-add", "NET_ADMIN", "--label=a; touch /tmp/x"];
  const create = await createCommand({
    init: true,
    extraArgs,
    command: "tini -- myapp --flag",
  });
  assertInOrder(create, [
    "--init",
    "'--cap-add' 'NET_ADMIN' '--label=a; touch /tmp/x'",
    `--label 'swamp.cfgmgmt.extra-args=${await sha256(extraArgs)}'`,
    "'nginx:1.25'",
    "'tini' '--' 'myapp' '--flag'",
  ]);
});

Deno.test("docker_container apply: init false turns init off, and an array command keeps each element whole", async () => {
  const create = await createCommand({
    init: false,
    command: ["sh", "-c", "echo hi"],
  });
  assertInOrder(create, [
    "--init=false",
    "'nginx:1.25'",
    "'sh' '-c' 'echo hi'",
  ]);
  assertEquals(create.includes("swamp.cfgmgmt.extra-args"), false);
});

Deno.test("docker_container check: extraArgs matching the label is compliant, different is drift", async () => {
  const extraArgs = ["--cap-add", "NET_ADMIN"];
  const inspect = labelled(await sha256(extraArgs));
  assertEquals(await checkChanges(inspect, { extraArgs }), []);
  assertEquals(
    await checkChanges(inspect, { extraArgs: ["--cap-add", "SYS_ADMIN"] }),
    ["extraArgs changed", "recreate container"],
  );
});

Deno.test("docker_container check: unset extraArgs is unmanaged, an empty list clears them", async () => {
  const inspect = labelled(await sha256(["--cap-add", "NET_ADMIN"]));
  assertEquals(await checkChanges(inspect, {}), []);
  assertEquals(await checkChanges(inspect, { extraArgs: [] }), [
    "extraArgs changed",
    "recreate container",
  ]);
  assertEquals(await checkChanges(INSPECT, { extraArgs: [] }), []);
});

Deno.test("docker_container check: an existing container lacking the label is drift once extraArgs is set", async () => {
  assertEquals(
    await checkChanges(INSPECT, { extraArgs: ["--cap-add", "NET_ADMIN"] }),
    [
      "extraArgs changed",
      "recreate container",
    ],
  );
});

Deno.test("docker_container check: init is compared with HostConfig.Init only when set", async () => {
  const off = inspectWith({ HostConfig: { Init: null } });
  const on = inspectWith({ HostConfig: { Init: true } });
  assertEquals(await checkChanges(off, { init: true }), [
    "init: false -> true",
    "recreate container",
  ]);
  assertEquals(await checkChanges(on, { init: true }), []);
  assertEquals(await checkChanges(on, {}), []);
  assertEquals(await checkChanges(on, { init: false }), [
    "init: true -> false",
    "recreate container",
  ]);
});

Deno.test("docker_container check: command is compared with Config.Cmd only when set", async () => {
  const inspect = inspectWith({ Config: { Cmd: ["tini", "--", "myapp"] } });
  assertEquals(
    await checkChanges(inspect, { command: "tini  --   myapp" }),
    [],
  );
  assertEquals(
    await checkChanges(inspect, { command: ["tini", "--", "myapp"] }),
    [],
  );
  assertEquals(await checkChanges(inspect, { command: "myapp" }), [
    "command changed",
    "recreate container",
  ]);
  assertEquals(await checkChanges(inspect, {}), []);
});

Deno.test("docker_container check: an existing single-word command stays compliant", async () => {
  const inspect = inspectWith({ Config: { Cmd: ["nginx"] } });
  assertEquals(await checkChanges(inspect, { command: "nginx" }), []);
});

Deno.test("docker_container check: network matches docker's NetworkMode or podman's Networks", async () => {
  const docker = inspectWith({
    HostConfig: { NetworkMode: "appnet" },
    NetworkSettings: { Networks: { appnet: {} } },
  });
  const podman = inspectWith({
    HostConfig: { NetworkMode: "bridge" },
    NetworkSettings: { Networks: { appnet: {} } },
  });
  const dockerDefault = inspectWith({
    HostConfig: { NetworkMode: "bridge" },
    NetworkSettings: { Networks: { bridge: {} } },
  });
  assertEquals(await checkChanges(docker, { network: "appnet" }), []);
  assertEquals(await checkChanges(podman, { network: "appnet" }), []);
  assertEquals(await checkChanges(dockerDefault, { network: "bridge" }), []);
  assertEquals(await checkChanges(dockerDefault, { network: "appnet" }), [
    "network: bridge -> appnet",
    "recreate container",
  ]);
  assertEquals(await checkChanges(dockerDefault, {}), []);
});

Deno.test("docker_container check: a container: network is not compared", async () => {
  const inspect = inspectWith({
    HostConfig: { NetworkMode: `container:${"ab".repeat(32)}` },
    NetworkSettings: { Networks: {} },
  });
  assertEquals(await checkChanges(inspect, { network: "container:db" }), []);
});

Deno.test("docker_container check: an extra mount is not drift while volumes is unset", async () => {
  const extraArgs = ["--mount", "type=bind,src=/a,dst=/b"];
  const [c] = JSON.parse(INSPECT);
  const inspect = inspectWith({
    Config: { Labels: { "swamp.cfgmgmt.extra-args": await sha256(extraArgs) } },
    Mounts: [
      ...c.Mounts,
      { Type: "bind", Source: "/a", Destination: "/b", RW: true },
    ],
  });
  assertEquals(await checkChanges(inspect, { extraArgs }), []);
});

function accepts(overrides: Record<string, unknown>): boolean {
  return model.globalArguments.safeParse({ ...base, ...overrides }).success;
}

Deno.test("docker_container: extraArgs refuses flags the model manages, in every spelling", () => {
  for (
    const flags of [
      ["--name", "x"],
      ["--publish=1:1"],
      ["-p", "8080:80"],
      ["-p8080:80"],
      ["-eFOO=bar"],
      ["--env", "FOO=bar"],
      ["-v/a:/b"],
      ["--volume=/a:/b"],
      ["--restart=always"],
      ["--network", "host"],
      ["--net=host"],
      ["--rm"],
      ["--init"],
      ["--cap-add", "NET_ADMIN\nX"],
      ["--cap-add\u0000"],
    ]
  ) {
    assertEquals(accepts({ extraArgs: flags }), false, flags.join(" "));
  }
  for (
    const flags of [
      ["--cap-add", "NET_ADMIN"],
      ["-P"],
      ["--env-file", "/etc/app.env"],
      ["--network-alias", "web"],
      ["--volume-driver", "local"],
      ["--sysctl", "net.ipv4.ip_forward=1"],
    ]
  ) {
    assertEquals(accepts({ extraArgs: flags }), true, flags.join(" "));
  }
});

Deno.test("docker_container: --mount and --volumes-from are refused only alongside volumes", () => {
  const mounts = [
    ["--mount", "type=bind,src=/a,dst=/b"],
    ["--mount=type=bind,src=/a,dst=/b"],
    ["--volumes-from=other"],
  ];
  for (const extraArgs of mounts) {
    assertEquals(accepts({ extraArgs }), true, extraArgs.join(" "));
    assertEquals(
      accepts({ extraArgs, volumes: ["/c:/d"] }),
      false,
      extraArgs.join(" "),
    );
    assertEquals(
      accepts({ extraArgs, volumes: [] }),
      false,
      extraArgs.join(" "),
    );
  }
});

Deno.test("docker_container: command must be a non-empty string without quotes, or a non-empty list", () => {
  assertEquals(accepts({ command: "tini -- myapp" }), true);
  assertEquals(accepts({ command: ["sh", "-c", "echo 'hi'"] }), true);
  assertEquals(accepts({ command: "sh -c 'echo hi'" }), false);
  assertEquals(accepts({ command: 'echo "hi"' }), false);
  assertEquals(accepts({ command: "a\\ b" }), false);
  assertEquals(accepts({ command: "" }), false);
  assertEquals(accepts({ command: "   " }), false);
  assertEquals(accepts({ command: [] }), false);
  assertEquals(accepts({ command: ["a\nb"] }), false);
});

Deno.test("docker_container upgrade to 2026.11.29.1: a command the new rules refuse keeps its old argument", () => {
  const upgrade = model.upgrades.find((u) => u.toVersion === "2026.11.29.1");
  if (!upgrade) throw new Error("no 2026.11.29.1 upgrade");
  const up = upgrade.upgradeAttributes;
  assertEquals(up({ ...base, command: "sh -c 'echo hi'" }), {
    ...base,
    command: ["sh -c 'echo hi'"],
  });
  assertEquals(up({ ...base, command: "a\\ b" }), {
    ...base,
    command: ["a\\ b"],
  });
  assertEquals(up({ ...base, command: "" }), { ...base });
  assertEquals(up({ ...base, command: "  " }), { ...base });
  assertEquals(up({ ...base, command: "tini -- myapp" }), {
    ...base,
    command: "tini -- myapp",
  });
  assertEquals(up({ ...base }), { ...base });
  for (const command of ["sh -c 'echo hi'", "", "tini -- myapp"]) {
    assertEquals(accepts(up({ ...base, command })), true, command);
  }
});

Deno.test("docker_container check: a network with options is compared by its name, and an empty one is not managed", async () => {
  const docker = inspectWith({
    HostConfig: { NetworkMode: "appnet" },
    NetworkSettings: { Networks: { appnet: {} } },
  });
  const podman = inspectWith({
    HostConfig: { NetworkMode: "bridge" },
    NetworkSettings: { Networks: { appnet: {} } },
  });
  const pasta = inspectWith({
    HostConfig: { NetworkMode: "pasta" },
    NetworkSettings: { Networks: {} },
  });
  for (
    const network of [
      "name=appnet,alias=web",
      "name=appnet,ip6=2001:db8::1",
    ]
  ) {
    assertEquals(await checkChanges(docker, { network }), [], network);
  }
  assertEquals(
    await checkChanges(podman, { network: "appnet:ip=10.88.0.10" }),
    [],
  );
  assertEquals(await checkChanges(pasta, { network: "pasta:-T,8080" }), []);
  assertEquals(await checkChanges(docker, { network: "" }), []);
  assertEquals(await checkChanges(docker, { network: "alias=web" }), []);
  assertEquals(
    await checkChanges(docker, { network: "name=other,alias=web" }),
    ["network: appnet -> name=other,alias=web", "recreate container"],
  );
});

Deno.test("docker_container: extraArgs refuses a managed short flag inside combined short flags", () => {
  for (
    const flags of [["-tv", "/a:/b"], ["-itp", "8080:80"], ["-ite", "A=b"]]
  ) {
    assertEquals(accepts({ extraArgs: flags }), false, flags.join(" "));
  }
  for (const flags of [["-it"], ["-lfoo=p"], ["-Pi"], ["-u", "1000"]]) {
    assertEquals(accepts({ extraArgs: flags }), true, flags.join(" "));
  }
});

Deno.test("docker_container check: podman's ns:, private and default networks are not compared", async () => {
  const inspect = inspectWith({
    HostConfig: { NetworkMode: "ns:/proc/123/ns/net" },
    NetworkSettings: { Networks: {} },
  });
  const pasta = inspectWith({
    HostConfig: { NetworkMode: "pasta" },
    NetworkSettings: { Networks: { podman: {} } },
  });
  assertEquals(
    await checkChanges(inspect, { network: "ns:/proc/123/ns/net" }),
    [],
  );
  assertEquals(await checkChanges(pasta, { network: "private" }), []);
  assertEquals(await checkChanges(pasta, { network: "default" }), []);
});

Deno.test("docker_container check: a command that now splits warns without logging the command", async () => {
  const command = "echo hi && sleep 10";
  await withFakeSsh([
    {
      match: "docker inspect",
      stdout: inspectWith({ Config: { Cmd: [command] } }),
    },
  ], async () => {
    const ctx = fakeContext(args({ command }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "command changed",
      "recreate container",
    ]);
    const warnings = ctx.logs.filter((l) => l.level === "warn");
    assertEquals(warnings.length, 1);
    assertEquals(warnings[0].message.includes("split into words"), true);
    assertEquals(logText(ctx).includes("sleep 10"), false);
  });
  await withFakeSsh([
    {
      match: "docker inspect",
      stdout: inspectWith({ Config: { Cmd: ["other"] } }),
    },
  ], async () => {
    const ctx = fakeContext(args({ command }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.logs.filter((l) => l.level === "warn").length, 0);
  });
});

Deno.test("docker_container check: a podman network list needs every name, and an id or unmappable value is not compared", async () => {
  const podman = inspectWith({
    HostConfig: { NetworkMode: "bridge" },
    NetworkSettings: { Networks: { net1: {}, net2: {} } },
  });
  assertEquals(await checkChanges(podman, { network: "net1,net2" }), []);
  assertEquals(await checkChanges(podman, { network: "net1,net3" }), [
    "network: bridge -> net1,net3",
    "recreate container",
  ]);
  for (
    const network of [
      "0123456789ab",
      "a".repeat(64),
      "net1,net2:ip=10.0.0.2",
      "name=bad name",
    ]
  ) {
    assertEquals(await checkChanges(podman, { network }), [], network);
  }
});

Deno.test("docker_container check: no split-command warning when the container is to be removed", async () => {
  const command = "echo hi && sleep 10";
  await withFakeSsh([
    {
      match: "docker inspect",
      stdout: inspectWith({ Config: { Cmd: [command] } }),
    },
  ], async () => {
    const ctx = fakeContext(args({ command, ensure: "absent" }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, ["remove container"]);
    assertEquals(ctx.logs.filter((l) => l.level === "warn").length, 0);
  });
});
