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
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  applePlatformBlocker,
  buildBuildArgv,
  buildBuildxArgv,
  buildExportArgv,
  buildInspectArgv,
  buildLoginArgv,
  buildPodmanManifestPushArgv,
  buildPresenceArgv,
  buildPushArgv,
  buildRunArgv,
  type ExecRequest,
  type ExecResult,
  parseAppleInspectDigest,
  parseDigest,
  parseDockerPushDigest,
  readDigestFile,
  readMetadataDigest,
  resetCommandExecutor,
  runBuildxCommand,
  runInspectCommand,
  runPushCommand,
  setCommandExecutor,
} from "./runner.ts";

// ---------------------------------------------------------------------------
// Build argv
// ---------------------------------------------------------------------------

Deno.test("buildBuildArgv - docker minimal", () => {
  const argv = buildBuildArgv("docker", {
    context: ".",
    noCache: false,
    pull: false,
  });
  assertEquals(argv, ["docker", "build", "."]);
});

Deno.test("buildBuildArgv - docker full", () => {
  const argv = buildBuildArgv("docker", {
    context: "./app",
    tag: "myapp:latest",
    dockerfile: "Dockerfile.prod",
    target: "release",
    noCache: true,
    pull: true,
    buildArgs: { NODE_ENV: "production" },
    labels: { version: "1.0" },
  });
  assertEquals(argv, [
    "docker",
    "build",
    "-t",
    "myapp:latest",
    "-f",
    "Dockerfile.prod",
    "--target",
    "release",
    "--no-cache",
    "--pull",
    "--build-arg",
    "NODE_ENV=production",
    "--label",
    "version=1.0",
    "./app",
  ]);
});

Deno.test("buildBuildArgv - podman uses same subcommand", () => {
  const argv = buildBuildArgv("podman", {
    context: ".",
    noCache: false,
    pull: false,
  });
  assertEquals(argv, ["podman", "build", "."]);
});

Deno.test("buildBuildArgv - container (Apple) uses same subcommand", () => {
  const argv = buildBuildArgv("container", {
    context: ".",
    noCache: false,
    pull: false,
  });
  assertEquals(argv, ["container", "build", "."]);
});

for (const binary of ["docker", "podman", "container"] as const) {
  Deno.test(`buildBuildArgv - ${binary} passes --platform when set`, () => {
    const argv = buildBuildArgv(binary, {
      context: ".",
      tag: "app:amd64",
      noCache: false,
      pull: false,
      platform: "linux/amd64",
    });
    assertEquals(argv, [
      binary,
      "build",
      "-t",
      "app:amd64",
      "--platform",
      "linux/amd64",
      ".",
    ]);
  });
}

for (const binary of ["docker", "podman", "container"] as const) {
  Deno.test(`buildBuildArgv - ${binary} passes --pull only when set`, () => {
    const pulled = buildBuildArgv(binary, {
      context: ".",
      noCache: false,
      pull: true,
    });
    assertEquals(pulled, [binary, "build", "--pull", "."]);

    const unpulled = buildBuildArgv(binary, {
      context: ".",
      noCache: false,
      pull: false,
    });
    assertEquals(unpulled.includes("--pull"), false);
  });
}

// ---------------------------------------------------------------------------
// Run argv
// ---------------------------------------------------------------------------

Deno.test("buildRunArgv - docker minimal", () => {
  const argv = buildRunArgv("docker", { image: "alpine:latest" });
  assertEquals(argv, ["docker", "run", "--rm", "alpine:latest"]);
});

Deno.test("buildRunArgv - docker full", () => {
  const argv = buildRunArgv("docker", {
    image: "myapp:latest",
    command: ["echo", "hello"],
    entrypoint: "/bin/sh",
    network: "host",
    env: { FOO: "bar" },
    volumes: ["/data:/data"],
    ports: ["8080:80"],
  });
  assertEquals(argv, [
    "docker",
    "run",
    "--rm",
    "--entrypoint",
    "/bin/sh",
    "--network",
    "host",
    "-e",
    "FOO=bar",
    "-v",
    "/data:/data",
    "-p",
    "8080:80",
    "myapp:latest",
    "echo",
    "hello",
  ]);
});

Deno.test("buildRunArgv - podman uses same subcommand", () => {
  const argv = buildRunArgv("podman", { image: "alpine" });
  assertEquals(argv, ["podman", "run", "--rm", "alpine"]);
});

Deno.test("buildRunArgv - container (Apple) uses same subcommand", () => {
  const argv = buildRunArgv("container", { image: "alpine" });
  assertEquals(argv, ["container", "run", "--rm", "alpine"]);
});

Deno.test("buildRunArgv - privileged flag", () => {
  const argv = buildRunArgv("docker", {
    image: "alpine",
    privileged: true,
  });
  assertEquals(argv, ["docker", "run", "--rm", "--privileged", "alpine"]);
});

Deno.test("buildRunArgv - privileged false omits flag", () => {
  const argv = buildRunArgv("docker", {
    image: "alpine",
    privileged: false,
  });
  assertEquals(argv, ["docker", "run", "--rm", "alpine"]);
});

Deno.test("buildRunArgv - extraArgs before image", () => {
  const argv = buildRunArgv("docker", {
    image: "alpine",
    extraArgs: ["--cap-add", "SYS_ADMIN", "--device", "/dev/loop0"],
  });
  assertEquals(argv, [
    "docker",
    "run",
    "--rm",
    "--cap-add",
    "SYS_ADMIN",
    "--device",
    "/dev/loop0",
    "alpine",
  ]);
});

Deno.test("buildRunArgv - privileged and extraArgs together", () => {
  const argv = buildRunArgv("docker", {
    image: "builder:latest",
    privileged: true,
    extraArgs: ["--device", "/dev/loop0"],
    command: ["bash", "-c", "losetup /dev/loop0 disk.img"],
  });
  assertEquals(argv, [
    "docker",
    "run",
    "--rm",
    "--privileged",
    "--device",
    "/dev/loop0",
    "builder:latest",
    "bash",
    "-c",
    "losetup /dev/loop0 disk.img",
  ]);
});

Deno.test("buildRunArgv - extraArgs with podman", () => {
  const argv = buildRunArgv("podman", {
    image: "alpine",
    extraArgs: ["--security-opt", "label=disable"],
  });
  assertEquals(argv, [
    "podman",
    "run",
    "--rm",
    "--security-opt",
    "label=disable",
    "alpine",
  ]);
});

for (const binary of ["docker", "podman", "container"] as const) {
  Deno.test(`buildRunArgv - ${binary} isolation flags before extraArgs`, () => {
    const argv = buildRunArgv(binary, {
      image: "alpine",
      name: "restore-check",
      readOnly: true,
      memory: "512m",
      cpus: "2",
      extraArgs: ["--cap-drop", "ALL"],
    });
    assertEquals(argv, [
      binary,
      "run",
      "--rm",
      "--name",
      "restore-check",
      "--read-only",
      "--memory",
      "512m",
      "--cpus",
      "2",
      "--cap-drop",
      "ALL",
      "alpine",
    ]);
  });
}

Deno.test("buildRunArgv - readOnly false omits flag", () => {
  const argv = buildRunArgv("docker", { image: "alpine", readOnly: false });
  assertEquals(argv, ["docker", "run", "--rm", "alpine"]);
});

// ---------------------------------------------------------------------------
// Inspect
// ---------------------------------------------------------------------------

Deno.test("buildPresenceArgv - docker lists all with a name filter", () => {
  assertEquals(buildPresenceArgv("docker", "db"), [
    "docker",
    "ps",
    "--all",
    "--filter",
    "name=db",
    "--format",
    "{{.Names}}",
  ]);
});

Deno.test("buildPresenceArgv - podman also lists external containers", () => {
  assertEquals(buildPresenceArgv("podman", "db"), [
    "podman",
    "ps",
    "--all",
    "--external",
    "--filter",
    "name=db",
    "--format",
    "{{.Names}}",
  ]);
});

Deno.test("buildPresenceArgv - Apple Containers lists all as JSON", () => {
  assertEquals(buildPresenceArgv("container", "db"), [
    "container",
    "list",
    "--all",
    "--format",
    "json",
  ]);
});

Deno.test("buildInspectArgv - container inspect by name", () => {
  assertEquals(buildInspectArgv("podman", "db"), [
    "podman",
    "container",
    "inspect",
    "db",
  ]);
});

function scripted(
  responses: ExecResult[],
  seen: ExecRequest[],
): void {
  setCommandExecutor((req) => {
    seen.push(req);
    const next = responses.shift();
    if (!next) throw new Error(`unexpected call: ${req.bin} ${req.args}`);
    return Promise.resolve(next);
  });
}

const OK = (stdout: string): ExecResult => ({
  exitCode: 0,
  stdout,
  stderr: "",
});

Deno.test("runInspectCommand - a longer name from the filter is not a match", async () => {
  const seen: ExecRequest[] = [];
  scripted([OK("db-old\ndb-replica\n")], seen);
  try {
    assertEquals(await runInspectCommand("docker", "db"), { exists: false });
  } finally {
    resetCommandExecutor();
  }
  assertEquals(seen.length, 1, "no inspect call for an absent container");
});

Deno.test("runInspectCommand - list failure throws instead of reporting absent", async () => {
  scripted([{
    exitCode: 1,
    stdout: "",
    stderr: "Cannot connect to the Docker daemon\n",
  }], []);
  try {
    const err = await assertRejects(() => runInspectCommand("docker", "db"));
    assertStringIncludes(String(err), "could not list containers");
    assertStringIncludes(String(err), "Cannot connect to the Docker daemon");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runInspectCommand - container gone before inspect is absent", async () => {
  const seen: ExecRequest[] = [];
  scripted([
    OK("db\n"),
    { exitCode: 125, stdout: "", stderr: "no such container db" },
    OK(""),
  ], seen);
  try {
    assertEquals(await runInspectCommand("podman", "db"), { exists: false });
  } finally {
    resetCommandExecutor();
  }
  assertEquals(seen.map((r) => r.args[0]), ["ps", "container", "ps"]);
});

Deno.test("runInspectCommand - inspect failure on a present container throws", async () => {
  scripted([
    OK("db\n"),
    { exitCode: 125, stdout: "", stderr: "permission denied" },
    OK("db\n"),
  ], []);
  try {
    const err = await assertRejects(() => runInspectCommand("podman", "db"));
    assertStringIncludes(String(err), "permission denied");
  } finally {
    resetCommandExecutor();
  }
});

for (const stdout of ["", "[]", "not json", "WARN: something\n[]"]) {
  Deno.test(`runInspectCommand - unreadable inspect output throws (${JSON.stringify(stdout)})`, async () => {
    scripted([OK("db\n"), OK(stdout)], []);
    try {
      const err = await assertRejects(() => runInspectCommand("docker", "db"));
      assertStringIncludes(String(err), "not a JSON array");
    } finally {
      resetCommandExecutor();
    }
  });
}

Deno.test("runInspectCommand - an ID-prefix match on another container after removal is absent", async () => {
  const seen: ExecRequest[] = [];
  scripted([
    OK("abc123\n"),
    // abc123 was removed; inspect resolved the name as an ID prefix.
    OK('[{"Id":"abc123ff","Name":"/web","State":{"Status":"running"}}]'),
    OK(""),
  ], seen);
  try {
    assertEquals(await runInspectCommand("docker", "abc123"), {
      exists: false,
    });
  } finally {
    resetCommandExecutor();
  }
  assertEquals(seen.length, 3, "re-listed after the name mismatch");
});

Deno.test("runInspectCommand - a name mismatch while still listed throws", async () => {
  scripted([
    OK("abc123\n"),
    OK('[{"Id":"abc123ff","Name":"web"}]'),
    OK("abc123\n"),
  ], []);
  try {
    const err = await assertRejects(() =>
      runInspectCommand("podman", "abc123")
    );
    assertStringIncludes(String(err), "returned container web");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runInspectCommand - matching name with Docker's slash is present", async () => {
  scripted([
    OK("db\n"),
    OK('[{"Id":"1","Name":"/db","State":{"Status":"running","Running":true}}]'),
  ], []);
  try {
    const outcome = await runInspectCommand("docker", "db");
    assertEquals(outcome.exists, true);
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runInspectCommand - inspect and re-list both failing keep both messages", async () => {
  scripted([
    OK("db\n"),
    { exitCode: 125, stdout: "", stderr: "permission denied" },
    { exitCode: 1, stdout: "", stderr: "daemon went away" },
  ], []);
  try {
    const err = await assertRejects(() => runInspectCommand("podman", "db"));
    assertStringIncludes(String(err), "permission denied");
    assertStringIncludes(String(err), "daemon went away");
  } finally {
    resetCommandExecutor();
  }
});

Deno.test("runInspectCommand - Apple list failure throws", async () => {
  scripted([{
    exitCode: 1,
    stdout: "",
    stderr: "XPC connection error: Connection invalid",
  }], []);
  try {
    const err = await assertRejects(() => runInspectCommand("container", "db"));
    assertStringIncludes(String(err), "XPC connection error");
  } finally {
    resetCommandExecutor();
  }
});

// ---------------------------------------------------------------------------
// Login argv
// ---------------------------------------------------------------------------

Deno.test("buildLoginArgv - docker with server", () => {
  const argv = buildLoginArgv("docker", {
    username: "user",
    password: "secret",
    server: "ghcr.io",
    tlsVerify: true,
  });
  assertEquals(argv, [
    "docker",
    "login",
    "--password-stdin",
    "-u",
    "user",
    "ghcr.io",
  ]);
});

Deno.test("buildLoginArgv - password never appears in argv", () => {
  const argv = buildLoginArgv("docker", {
    username: "user",
    password: "supersecret",
    tlsVerify: true,
  });
  for (const arg of argv) {
    assertEquals(arg.includes("supersecret"), false);
  }
});

Deno.test("buildLoginArgv - podman uses same subcommand", () => {
  const argv = buildLoginArgv("podman", {
    username: "user",
    password: "secret",
    tlsVerify: true,
  });
  assertEquals(argv[0], "podman");
  assertEquals(argv[1], "login");
  assertEquals(argv[2], "--password-stdin");
});

Deno.test("buildLoginArgv - podman tlsVerify=false", () => {
  const argv = buildLoginArgv("podman", {
    username: "user",
    password: "secret",
    server: "localhost:5050",
    tlsVerify: false,
  });
  assertEquals(argv.includes("--tls-verify=false"), true);
});

Deno.test("buildLoginArgv - Apple Containers uses 'registry login'", () => {
  const argv = buildLoginArgv("container", {
    username: "user",
    password: "secret",
    server: "ghcr.io",
    tlsVerify: true,
  });
  assertEquals(argv[0], "container");
  assertEquals(argv[1], "registry");
  assertEquals(argv[2], "login");
  assertEquals(argv[3], "--password-stdin");
  assertEquals(argv.includes("-u"), true);
  assertEquals(argv.includes("ghcr.io"), true);
});

Deno.test("buildLoginArgv - Apple Containers tlsVerify=false uses --scheme http", () => {
  const argv = buildLoginArgv("container", {
    username: "user",
    password: "secret",
    server: "localhost:5050",
    tlsVerify: false,
  });
  assertEquals(argv.includes("--scheme"), true);
  assertEquals(argv.includes("http"), true);
});

// ---------------------------------------------------------------------------
// Push argv
// ---------------------------------------------------------------------------

Deno.test("buildPushArgv - docker uses 'push'", () => {
  const argv = buildPushArgv("docker", {
    image: "app:latest",
    tlsVerify: true,
  });
  assertEquals(argv, ["docker", "push", "app:latest"]);
});

Deno.test("buildPushArgv - podman uses 'push'", () => {
  const argv = buildPushArgv("podman", {
    image: "app:latest",
    tlsVerify: true,
  });
  assertEquals(argv, ["podman", "push", "app:latest"]);
});

Deno.test("buildPushArgv - podman tlsVerify=false", () => {
  const argv = buildPushArgv("podman", {
    image: "app:latest",
    tlsVerify: false,
  });
  assertEquals(argv, ["podman", "push", "--tls-verify=false", "app:latest"]);
});

Deno.test("buildPushArgv - podman --digestfile goes before the image ref", () => {
  const argv = buildPushArgv("podman", {
    image: "app:latest",
    tlsVerify: false,
  }, "/tmp/digest.txt");
  assertEquals(argv, [
    "podman",
    "push",
    "--tls-verify=false",
    "--digestfile",
    "/tmp/digest.txt",
    "app:latest",
  ]);
});

Deno.test("buildPushArgv - docker ignores digestFile", () => {
  const argv = buildPushArgv("docker", {
    image: "app:latest",
    tlsVerify: true,
  }, "/tmp/digest.txt");
  assertEquals(argv, ["docker", "push", "app:latest"]);
});

Deno.test("buildPushArgv - Apple Containers uses 'image push'", () => {
  const argv = buildPushArgv("container", {
    image: "app:latest",
    tlsVerify: true,
  });
  assertEquals(argv, ["container", "image", "push", "app:latest"]);
});

Deno.test("buildPushArgv - Apple Containers tlsVerify=false uses --scheme http", () => {
  const argv = buildPushArgv("container", {
    image: "app:latest",
    tlsVerify: false,
  });
  assertEquals(argv, [
    "container",
    "image",
    "push",
    "--scheme",
    "http",
    "app:latest",
  ]);
});

// ---------------------------------------------------------------------------
// Buildx build argv
// ---------------------------------------------------------------------------

Deno.test("buildBuildxArgv - docker uses buildx subcommand", () => {
  const argv = buildBuildxArgv("docker", {
    context: ".",
    platforms: ["linux/amd64", "linux/arm64"],
    tags: ["registry.example.com/app:latest"],
    push: true,
    pull: false,
  });
  assertEquals(argv, [
    "docker",
    "buildx",
    "build",
    "--platform",
    "linux/amd64,linux/arm64",
    "-t",
    "registry.example.com/app:latest",
    "--push",
    ".",
  ]);
});

Deno.test("buildBuildxArgv - docker without push", () => {
  const argv = buildBuildxArgv("docker", {
    context: ".",
    platforms: ["linux/amd64"],
    tags: ["app:latest"],
    push: false,
    pull: false,
  });
  assertEquals(argv.includes("--push"), false);
});

Deno.test("buildBuildxArgv - docker with cache flags", () => {
  const argv = buildBuildxArgv("docker", {
    context: ".",
    platforms: ["linux/amd64"],
    tags: ["app:latest"],
    push: true,
    pull: false,
    cacheFrom: ["type=registry,ref=app:cache"],
    cacheTo: ["type=inline"],
  });
  assertEquals(argv.includes("--cache-from"), true);
  assertEquals(argv.includes("--cache-to"), true);
});

Deno.test("buildBuildxArgv - podman maps to build --platform + --manifest", () => {
  const argv = buildBuildxArgv("podman", {
    context: ".",
    platforms: ["linux/amd64", "linux/arm64"],
    tags: ["registry.example.com/app:latest"],
    push: true,
    pull: false,
  });
  assertEquals(argv[0], "podman");
  assertEquals(argv[1], "build");
  assertEquals(argv.includes("buildx"), false);
  assertEquals(argv.includes("--platform"), true);
  assertEquals(argv.includes("--manifest"), true);
  assertEquals(argv.includes("--push"), false);
  assertEquals(argv.includes("-t"), false);
});

Deno.test("buildBuildxArgv - container repeats --platform and -t", () => {
  const argv = buildBuildxArgv("container", {
    context: "./app",
    dockerfile: "Containerfile",
    platforms: ["linux/amd64", "linux/arm64"],
    tags: ["registry.example.com/app:latest", "registry.example.com/app:1.0"],
    push: true,
    pull: false,
    buildArgs: { VERSION: "1.0" },
    labels: { team: "infra" },
  });
  assertEquals(argv, [
    "container",
    "build",
    "--platform",
    "linux/amd64",
    "--platform",
    "linux/arm64",
    "-t",
    "registry.example.com/app:latest",
    "-t",
    "registry.example.com/app:1.0",
    "-f",
    "Containerfile",
    "--build-arg",
    "VERSION=1.0",
    "--label",
    "team=infra",
    "./app",
  ]);
});

for (const binary of ["docker", "podman", "container"] as const) {
  Deno.test(`buildBuildxArgv - ${binary} passes --pull only when set`, () => {
    const base = {
      context: ".",
      platforms: ["linux/amd64", "linux/arm64"],
      tags: ["app:latest"],
      push: false,
    };
    const pulled = buildBuildxArgv(binary, { ...base, pull: true });
    assertEquals(pulled.filter((a) => a === "--pull").length, 1);
    assertEquals(pulled[pulled.length - 1], ".");

    const unpulled = buildBuildxArgv(binary, { ...base, pull: false });
    assertEquals(unpulled.includes("--pull"), false);
  });
}

Deno.test("buildBuildxArgv - docker passes --annotation for every key", () => {
  const argv = buildBuildxArgv("docker", {
    context: ".",
    platforms: ["linux/amd64", "linux/arm64"],
    tags: ["app:latest"],
    push: true,
    pull: false,
    annotations: {
      "index:org.opencontainers.image.base.name": "alpine:3.20",
      "manifest[linux/arm64]:fingerprint": "abc",
      "org.example.plain": "yes",
    },
  });
  assertEquals(argv, [
    "docker",
    "buildx",
    "build",
    "--platform",
    "linux/amd64,linux/arm64",
    "-t",
    "app:latest",
    "--push",
    "--annotation",
    "index:org.opencontainers.image.base.name=alpine:3.20",
    "--annotation",
    "manifest[linux/arm64]:fingerprint=abc",
    "--annotation",
    "org.example.plain=yes",
    ".",
  ]);
});

Deno.test("buildBuildxArgv - docker passes --metadata-file before context", () => {
  const argv = buildBuildxArgv(
    "docker",
    {
      context: "./app",
      platforms: ["linux/amd64"],
      tags: ["app:latest"],
      push: false,
      pull: false,
    },
    "/tmp/meta.json",
  );
  assertEquals(argv.slice(-3), ["--metadata-file", "/tmp/meta.json", "./app"]);
});

Deno.test("buildBuildxArgv - podman passes --annotation", () => {
  const argv = buildBuildxArgv("podman", {
    context: ".",
    platforms: ["linux/amd64"],
    tags: ["app:latest"],
    push: false,
    pull: false,
    annotations: { "org.example.plain": "yes" },
  });
  assertEquals(argv, [
    "podman",
    "build",
    "--platform",
    "linux/amd64",
    "--manifest",
    "app:latest",
    "--annotation",
    "org.example.plain=yes",
    ".",
  ]);
});

Deno.test("buildPodmanManifestPushArgv - --digestfile goes before the tag", () => {
  const argv = buildPodmanManifestPushArgv("app:latest", "/tmp/digest.txt");
  assertEquals(argv, [
    "podman",
    "manifest",
    "push",
    "--digestfile",
    "/tmp/digest.txt",
    "app:latest",
  ]);
});

Deno.test("buildPodmanManifestPushArgv - correct shape", () => {
  const argv = buildPodmanManifestPushArgv("registry.example.com/app:latest");
  assertEquals(argv, [
    "podman",
    "manifest",
    "push",
    "registry.example.com/app:latest",
  ]);
});

// ---------------------------------------------------------------------------
// Digest parser
// ---------------------------------------------------------------------------

Deno.test("parseDigest - extracts sha256 digest from output", () => {
  const output =
    "pushing manifest for registry.example.com/app:latest@sha256:abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789";
  const digest = parseDigest(output);
  assertEquals(
    digest,
    "sha256:abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
  );
});

Deno.test("parseDigest - returns undefined when no digest", () => {
  assertEquals(parseDigest("build complete"), undefined);
});

Deno.test("parseDigest - extracts from multiline output", () => {
  const output = `Step 1/3 : FROM alpine
Step 2/3 : RUN echo hello
Successfully built abc123
sha256:abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789
`;
  const digest = parseDigest(output);
  assertEquals(
    digest,
    "sha256:abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
  );
});

// ---------------------------------------------------------------------------
// Export argv
// ---------------------------------------------------------------------------

Deno.test("buildExportArgv - docker oci uses buildx re-export", () => {
  const argv = buildExportArgv("docker", "app:latest", "oci", "/tmp/out.tar");
  assertEquals(argv, [
    "docker",
    "buildx",
    "build",
    "--output",
    "type=oci,dest=/tmp/out.tar",
    "-",
  ]);
});

Deno.test("buildExportArgv - docker oci passes --platform when set", () => {
  const argv = buildExportArgv(
    "docker",
    "app:amd64",
    "oci",
    "/tmp/out.tar",
    "linux/amd64",
  );
  assertEquals(argv, [
    "docker",
    "buildx",
    "build",
    "--platform",
    "linux/amd64",
    "--output",
    "type=oci,dest=/tmp/out.tar",
    "-",
  ]);
});

Deno.test("buildExportArgv - docker docker-format uses save", () => {
  const argv = buildExportArgv(
    "docker",
    "app:latest",
    "docker",
    "/tmp/out.tar",
  );
  assertEquals(argv, ["docker", "save", "-o", "/tmp/out.tar", "app:latest"]);
});

Deno.test("buildExportArgv - podman oci uses save oci-archive", () => {
  const argv = buildExportArgv("podman", "app:latest", "oci", "/tmp/out.tar");
  assertEquals(argv, [
    "podman",
    "save",
    "--format",
    "oci-archive",
    "-o",
    "/tmp/out.tar",
    "app:latest",
  ]);
});

Deno.test("buildExportArgv - podman docker uses save docker-archive", () => {
  const argv = buildExportArgv(
    "podman",
    "app:latest",
    "docker",
    "/tmp/out.tar",
  );
  assertEquals(argv, [
    "podman",
    "save",
    "--format",
    "docker-archive",
    "-o",
    "/tmp/out.tar",
    "app:latest",
  ]);
});

Deno.test("buildExportArgv - Apple Containers uses image save", () => {
  const argv = buildExportArgv(
    "container",
    "app:latest",
    "oci",
    "/tmp/out.tar",
  );
  assertEquals(argv, [
    "container",
    "image",
    "save",
    "-o",
    "/tmp/out.tar",
    "app:latest",
  ]);
});

// ---------------------------------------------------------------------------
// Buildx metadata-file digest
// ---------------------------------------------------------------------------

const INDEX_DIGEST =
  "sha256:1111111111111111111111111111111111111111111111111111111111111111";
const OUTPUT_DIGEST =
  "sha256:2222222222222222222222222222222222222222222222222222222222222222";

const dockerBuildxArgs = {
  context: ".",
  platforms: ["linux/amd64", "linux/arm64"],
  tags: ["registry.example.com/app:latest"],
  push: true,
  pull: false,
};

/**
 * Mock buildx: optionally writes `metadata` to the --metadata-file path,
 * and records that path so the test can check it was removed.
 */
function installMetadataExecutor(
  opts: { exitCode: number; metadata?: string; throws?: boolean },
): { paths: string[] } {
  const paths: string[] = [];
  setCommandExecutor(async (req: ExecRequest) => {
    const i = req.args.indexOf("--metadata-file");
    const path = req.args[i + 1];
    paths.push(path);
    if (opts.metadata !== undefined) {
      await Deno.writeTextFile(path, opts.metadata);
    }
    if (opts.throws) throw new Error("spawn failed");
    return {
      exitCode: opts.exitCode,
      stdout: `pushed ${OUTPUT_DIGEST}`,
      stderr: "",
    };
  });
  return { paths };
}

async function assertRemoved(path: string): Promise<void> {
  await assertRejects(() => Deno.stat(path), Deno.errors.NotFound);
}

Deno.test("runBuildxCommand - docker digest comes from --metadata-file", async () => {
  const { paths } = installMetadataExecutor({
    exitCode: 0,
    metadata: JSON.stringify({ "containerimage.digest": INDEX_DIGEST }),
  });
  try {
    const result = await runBuildxCommand("docker", dockerBuildxArgs);
    assertEquals(result.digest, INDEX_DIGEST);
  } finally {
    resetCommandExecutor();
  }
  assertEquals(paths.length, 1);
  await assertRemoved(paths[0]);
});

for (
  const [label, metadata] of [
    ["empty", ""],
    ["not JSON", "{not json"],
    ["no digest key", JSON.stringify({ "image.name": "app" })],
  ] as const
) {
  Deno.test(`runBuildxCommand - docker falls back to output when metadata is ${label}`, async () => {
    const { paths } = installMetadataExecutor({ exitCode: 0, metadata });
    try {
      const result = await runBuildxCommand("docker", dockerBuildxArgs);
      assertEquals(result.digest, OUTPUT_DIGEST);
    } finally {
      resetCommandExecutor();
    }
    await assertRemoved(paths[0]);
  });
}

Deno.test("runBuildxCommand - docker removes metadata file on non-zero exit", async () => {
  const { paths } = installMetadataExecutor({
    exitCode: 1,
    metadata: JSON.stringify({ "containerimage.digest": INDEX_DIGEST }),
  });
  try {
    const result = await runBuildxCommand("docker", dockerBuildxArgs);
    assertEquals(result.exitCode, 1);
    assertEquals("digest" in result, false);
  } finally {
    resetCommandExecutor();
  }
  await assertRemoved(paths[0]);
});

Deno.test("runBuildxCommand - docker removes metadata file when exec throws", async () => {
  const { paths } = installMetadataExecutor({ exitCode: 0, throws: true });
  try {
    await assertRejects(
      () => runBuildxCommand("docker", dockerBuildxArgs),
      Error,
      "spawn failed",
    );
  } finally {
    resetCommandExecutor();
  }
  await assertRemoved(paths[0]);
});

Deno.test("runBuildxCommand - docker falls back to output when no temp file can be made", async () => {
  const requests: ExecRequest[] = [];
  setCommandExecutor((req: ExecRequest) => {
    requests.push(req);
    return Promise.resolve({
      exitCode: 0,
      stdout: `pushed ${OUTPUT_DIGEST}`,
      stderr: "",
    });
  });
  const saved = Deno.env.get("TMPDIR");
  Deno.env.set("TMPDIR", "/nonexistent/swamp-container-image-test");
  try {
    const result = await runBuildxCommand("docker", dockerBuildxArgs);
    assertEquals(result.digest, OUTPUT_DIGEST);
  } finally {
    if (saved === undefined) Deno.env.delete("TMPDIR");
    else Deno.env.set("TMPDIR", saved);
    resetCommandExecutor();
  }
  assertEquals(requests.length, 1);
  assertEquals(requests[0].args.includes("--metadata-file"), false);
});

Deno.test("readMetadataDigest - missing file returns undefined", async () => {
  assertEquals(
    await readMetadataDigest("/nonexistent/buildx-metadata.json"),
    undefined,
  );
});

// ---------------------------------------------------------------------------
// Push manifest digest (swamp-club #5189)
// ---------------------------------------------------------------------------

const PUSH_MANIFEST =
  "sha256:3333333333333333333333333333333333333333333333333333333333333333";
const PUSH_LAYER =
  "sha256:4444444444444444444444444444444444444444444444444444444444444444";

Deno.test("parseDockerPushDigest - reads the tag digest line, not an earlier sha256", () => {
  const output = `The push refers to repository [localhost:5000/app]
${PUSH_LAYER}: Layer already exists
5f70bf18a086: Pushed
v1: digest: ${PUSH_MANIFEST} size: 1234
`;
  assertEquals(parseDockerPushDigest(output), PUSH_MANIFEST);
});

Deno.test("parseDockerPushDigest - takes the last digest line", () => {
  const output =
    `a: digest: ${PUSH_LAYER} size: 1\nb: digest: ${PUSH_MANIFEST} size: 2\n`;
  assertEquals(parseDockerPushDigest(output), PUSH_MANIFEST);
});

Deno.test("parseDockerPushDigest - no digest line returns undefined", () => {
  assertEquals(parseDockerPushDigest(`pushed ${PUSH_LAYER}`), undefined);
});

Deno.test("readDigestFile - trims a trailing newline", async () => {
  const path = await Deno.makeTempFile();
  try {
    await Deno.writeTextFile(path, `${PUSH_MANIFEST}\n`);
    assertEquals(await readDigestFile(path), PUSH_MANIFEST);
  } finally {
    await Deno.remove(path);
  }
});

Deno.test("readDigestFile - empty, malformed, or missing returns undefined", async () => {
  const path = await Deno.makeTempFile();
  try {
    assertEquals(await readDigestFile(path), undefined);
    await Deno.writeTextFile(path, "not a digest");
    assertEquals(await readDigestFile(path), undefined);
  } finally {
    await Deno.remove(path);
  }
  assertEquals(await readDigestFile("/nonexistent/digest.txt"), undefined);
});

Deno.test("runPushCommand - podman with no digestfile written returns no digest", async () => {
  setCommandExecutor(() =>
    Promise.resolve({
      exitCode: 0,
      stdout: "",
      stderr: `Copying blob ${PUSH_LAYER}\n`,
    })
  );
  try {
    const result = await runPushCommand("podman", {
      image: "app:latest",
      tlsVerify: true,
    });
    assertEquals(result.exitCode, 0);
    assertEquals(result.digest, undefined);
  } finally {
    resetCommandExecutor();
  }
});

/** Run fn with CONTAINER_DEFAULT_PLATFORM set to value (or unset), then restore. */
async function withAppleDefaultPlatform(
  value: string | undefined,
  fn: () => Promise<void>,
): Promise<void> {
  const saved = Deno.env.get("CONTAINER_DEFAULT_PLATFORM");
  if (value === undefined) Deno.env.delete("CONTAINER_DEFAULT_PLATFORM");
  else Deno.env.set("CONTAINER_DEFAULT_PLATFORM", value);
  try {
    await fn();
  } finally {
    if (saved === undefined) Deno.env.delete("CONTAINER_DEFAULT_PLATFORM");
    else Deno.env.set("CONTAINER_DEFAULT_PLATFORM", saved);
  }
}

/** Mock Apple push and inspect; returns the requests it saw. */
function installAppleExecutor(
  opts: { pushExit?: number; inspect: ExecResult },
): ExecRequest[] {
  const requests: ExecRequest[] = [];
  setCommandExecutor((req: ExecRequest) => {
    requests.push(req);
    if (req.args[1] === "inspect") return Promise.resolve(opts.inspect);
    return Promise.resolve({
      exitCode: opts.pushExit ?? 0,
      stdout: `Pushing image app:latest ${PUSH_LAYER}\n`,
      stderr: "",
    });
  });
  return requests;
}

function appleInspect(digest: unknown): string {
  return JSON.stringify([{
    id: "x",
    configuration: { name: "app:latest", descriptor: { digest } },
    variants: [],
  }]);
}

Deno.test("runPushCommand - Apple Containers digest is the inspected index digest", () =>
  withAppleDefaultPlatform(undefined, async () => {
    const requests = installAppleExecutor({
      inspect: { exitCode: 0, stdout: appleInspect(PUSH_MANIFEST), stderr: "" },
    });
    try {
      const result = await runPushCommand("container", {
        image: "app:latest",
        tlsVerify: true,
      });
      assertEquals(result.digest, PUSH_MANIFEST);
    } finally {
      resetCommandExecutor();
    }
    assertEquals(
      requests.map((r) => r.args.join(" ")),
      [
        "image inspect app:latest",
        "image push app:latest",
        "image inspect app:latest",
      ],
    );
  }));

Deno.test("runPushCommand - Apple Containers inspect failure or bad JSON gives no digest", () =>
  withAppleDefaultPlatform(undefined, async () => {
    for (
      const inspect of [
        { exitCode: 1, stdout: "", stderr: "not found" },
        { exitCode: 0, stdout: "not json", stderr: "" },
        { exitCode: 0, stdout: appleInspect("sha256:short"), stderr: "" },
      ]
    ) {
      installAppleExecutor({ inspect });
      try {
        const result = await runPushCommand("container", {
          image: "app:latest",
          tlsVerify: true,
        });
        assertEquals(result.exitCode, 0);
        assertEquals(result.digest, undefined);
      } finally {
        resetCommandExecutor();
      }
    }
  }));

Deno.test("runPushCommand - Apple Containers push failure skips the second inspect", () =>
  withAppleDefaultPlatform(undefined, async () => {
    const requests = installAppleExecutor({
      pushExit: 1,
      inspect: { exitCode: 0, stdout: appleInspect(PUSH_MANIFEST), stderr: "" },
    });
    try {
      const result = await runPushCommand("container", {
        image: "app:latest",
        tlsVerify: true,
      });
      assertEquals(result.exitCode, 1);
      assertEquals(result.digest, undefined);
      assertEquals(result.noDigestReason, undefined);
    } finally {
      resetCommandExecutor();
    }
    assertEquals(requests.map((r) => r.args[1]), ["inspect", "push"]);
  }));

Deno.test("runPushCommand - Apple Containers rethrows a cancellation during inspect", () =>
  withAppleDefaultPlatform(undefined, async () => {
    const controller = new AbortController();
    setCommandExecutor((req: ExecRequest) => {
      if (req.args[1] === "push") {
        controller.abort();
        return Promise.resolve({ exitCode: 0, stdout: "", stderr: "" });
      }
      if (controller.signal.aborted) {
        return Promise.reject(new DOMException("aborted", "AbortError"));
      }
      return Promise.resolve({
        exitCode: 0,
        stdout: appleInspect(PUSH_MANIFEST),
        stderr: "",
      });
    });
    try {
      await assertRejects(
        () =>
          runPushCommand(
            "container",
            { image: "app:latest", tlsVerify: true },
            controller.signal,
          ),
        DOMException,
        "aborted",
      );
    } finally {
      resetCommandExecutor();
    }
  }));

Deno.test("runPushCommand - Apple Containers inspect that throws without a cancel gives no digest", () =>
  withAppleDefaultPlatform(undefined, async () => {
    setCommandExecutor((req: ExecRequest) =>
      req.args[1] === "inspect"
        ? Promise.reject(new Error("spawn failed"))
        : Promise.resolve({ exitCode: 0, stdout: "", stderr: "" })
    );
    try {
      const result = await runPushCommand("container", {
        image: "app:latest",
        tlsVerify: true,
      });
      assertEquals(result.digest, undefined);
      assertEquals(
        result.noDigestReason,
        "container image inspect gave no index digest for app:latest",
      );
    } finally {
      resetCommandExecutor();
    }
  }));

Deno.test("applePlatformBlocker - unset, set, and unreadable", () => {
  assertEquals(applePlatformBlocker(() => undefined), undefined);
  assertEquals(applePlatformBlocker(() => ""), undefined);
  assertEquals(
    applePlatformBlocker(() => "linux/arm64")?.startsWith(
      "CONTAINER_DEFAULT_PLATFORM=linux/arm64 limits the push",
    ),
    true,
  );
  // The child still inherits the variable, so an unreadable value must
  // rule the digest out rather than count as unset.
  assertEquals(
    applePlatformBlocker(() => {
      throw new Deno.errors.NotCapable("env access denied");
    })?.includes("could not be read"),
    true,
  );
});

Deno.test("runPushCommand - Apple Containers with CONTAINER_DEFAULT_PLATFORM skips inspect", () =>
  withAppleDefaultPlatform("linux/arm64", async () => {
    const requests = installAppleExecutor({
      inspect: { exitCode: 0, stdout: appleInspect(PUSH_MANIFEST), stderr: "" },
    });
    try {
      const result = await runPushCommand("container", {
        image: "app:latest",
        tlsVerify: true,
      });
      assertEquals(result.digest, undefined);
    } finally {
      resetCommandExecutor();
    }
    assertEquals(requests.length, 1);
  }));

Deno.test("parseAppleInspectDigest - reads configuration.descriptor.digest only", () => {
  assertEquals(
    parseAppleInspectDigest(appleInspect(PUSH_MANIFEST)),
    PUSH_MANIFEST,
  );
  assertEquals(parseAppleInspectDigest("{}"), undefined);
  assertEquals(parseAppleInspectDigest("[]"), undefined);
  assertEquals(parseAppleInspectDigest("[null]"), undefined);
  assertEquals(parseAppleInspectDigest(appleInspect(42)), undefined);
  assertEquals(
    parseAppleInspectDigest(
      JSON.stringify([{ index: { digest: PUSH_MANIFEST } }]),
    ),
    undefined,
  );
});

Deno.test("runPushCommand - podman without a writable temp dir pushes without --digestfile", async () => {
  const requests: ExecRequest[] = [];
  setCommandExecutor((req: ExecRequest) => {
    requests.push(req);
    return Promise.resolve({ exitCode: 0, stdout: "", stderr: "" });
  });
  const saved = Deno.env.get("TMPDIR");
  Deno.env.set("TMPDIR", "/nonexistent/swamp-container-image-test");
  try {
    const result = await runPushCommand("podman", {
      image: "app:latest",
      tlsVerify: true,
    });
    assertEquals(result.digest, undefined);
  } finally {
    if (saved === undefined) Deno.env.delete("TMPDIR");
    else Deno.env.set("TMPDIR", saved);
    resetCommandExecutor();
  }
  assertEquals(requests[0].args, ["push", "app:latest"]);
});
