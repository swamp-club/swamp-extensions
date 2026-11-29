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

/**
 * Argv assembly + process spawning for container image operations.
 *
 * Runtime matrix:
 *   docker   → docker build, docker run, docker login, docker buildx build
 *   podman   → podman build, podman run, podman login, podman build --platform
 *              + podman manifest push
 *   container → container build, container run (Apple Containers, macOS only)
 *               login supported via 'registry login'; multi-platform-build
 *               via repeated --platform + container image push per tag.
 *
 * Every spawn goes through `Deno.Command(bin, { args })` — never `sh -c`.
 * Option values are guarded against newlines/NUL at schema time.
 *
 * @module
 */

import type {
  Binary,
  BuildArgs,
  BuildxBuildArgs,
  ExportFormat,
  InspectDetails,
  LoginArgs,
  PushArgs,
  RunArgs,
} from "./schemas.ts";
import {
  findAppleContainer,
  firstInspectEntry,
  inspectEntryName,
  parseAppleContainer,
  parseDockerInspect,
  parsePsNames,
} from "./inspect.ts";

// ---------------------------------------------------------------------------
// Command executor seam (same pattern as @swamp/ssh)
// ---------------------------------------------------------------------------

export interface ExecRequest {
  bin: string;
  args: string[];
  stdin?: string;
  signal?: AbortSignal;
}

export interface ExecResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export type CommandExecutor = (req: ExecRequest) => Promise<ExecResult>;

let currentExecutor: CommandExecutor | null = null;

export function setCommandExecutor(executor: CommandExecutor): void {
  currentExecutor = executor;
}

export function resetCommandExecutor(): void {
  currentExecutor = null;
}

async function exec(req: ExecRequest): Promise<ExecResult> {
  if (currentExecutor) return currentExecutor(req);

  const cmd = new Deno.Command(req.bin, {
    args: req.args,
    stdin: req.stdin !== undefined ? "piped" : "null",
    stdout: "piped",
    stderr: "piped",
    signal: req.signal,
  });

  const child = cmd.spawn();

  if (req.stdin !== undefined) {
    const writer = child.stdin.getWriter();
    await writer.write(new TextEncoder().encode(req.stdin));
    await writer.close();
  }

  const output = await child.output();
  const decoder = new TextDecoder();

  return {
    exitCode: output.code,
    stdout: decoder.decode(output.stdout),
    stderr: decoder.decode(output.stderr),
  };
}

// ---------------------------------------------------------------------------
// Argv builders
// ---------------------------------------------------------------------------

function buildArgFlags(buildArgs?: Record<string, string>): string[] {
  if (!buildArgs) return [];
  return Object.entries(buildArgs).flatMap((
    [k, v],
  ) => ["--build-arg", `${k}=${v}`]);
}

function labelFlags(labels?: Record<string, string>): string[] {
  if (!labels) return [];
  return Object.entries(labels).flatMap(([k, v]) => ["--label", `${k}=${v}`]);
}

function annotationFlags(annotations?: Record<string, string>): string[] {
  if (!annotations) return [];
  return Object.entries(annotations).flatMap((
    [k, v],
  ) => ["--annotation", `${k}=${v}`]);
}

// ---------------------------------------------------------------------------
// Build
// ---------------------------------------------------------------------------

export function buildBuildArgv(binary: Binary, args: BuildArgs): string[] {
  const argv: string[] = [binary, "build"];
  if (args.tag) argv.push("-t", args.tag);
  if (args.dockerfile) argv.push("-f", args.dockerfile);
  if (args.target) argv.push("--target", args.target);
  if (args.noCache) argv.push("--no-cache");
  if (args.pull) argv.push("--pull");
  if (args.platform) argv.push("--platform", args.platform);
  argv.push(...buildArgFlags(args.buildArgs));
  argv.push(...labelFlags(args.labels));
  argv.push(args.context);
  return argv;
}

export function runBuildCommand(
  binary: Binary,
  args: BuildArgs,
  signal?: AbortSignal,
): Promise<ExecResult> {
  const argv = buildBuildArgv(binary, args);
  const [bin, ...rest] = argv;
  return exec({ bin, args: rest, signal });
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

export function buildRunArgv(binary: Binary, args: RunArgs): string[] {
  const argv: string[] = [binary, "run", "--rm"];
  if (args.privileged) argv.push("--privileged");
  if (args.name) argv.push("--name", args.name);
  if (args.readOnly) argv.push("--read-only");
  if (args.memory) argv.push("--memory", args.memory);
  if (args.cpus) argv.push("--cpus", args.cpus);
  if (args.entrypoint) argv.push("--entrypoint", args.entrypoint);
  if (args.network) argv.push("--network", args.network);
  if (args.env) {
    for (const [k, v] of Object.entries(args.env)) {
      argv.push("-e", `${k}=${v}`);
    }
  }
  if (args.volumes) {
    for (const vol of args.volumes) {
      argv.push("-v", vol);
    }
  }
  if (args.ports) {
    for (const port of args.ports) {
      argv.push("-p", port);
    }
  }
  if (args.extraArgs) argv.push(...args.extraArgs);
  argv.push(args.image);
  if (args.command) argv.push(...args.command);
  return argv;
}

export function runRunCommand(
  binary: Binary,
  args: RunArgs,
  signal?: AbortSignal,
): Promise<ExecResult> {
  const argv = buildRunArgv(binary, args);
  const [bin, ...rest] = argv;
  return exec({ bin, args: rest, signal });
}

// ---------------------------------------------------------------------------
// Inspect
// ---------------------------------------------------------------------------

/**
 * Lists containers (running or not) to decide presence. Docker and Podman
 * pre-filter by name; the filter is an unanchored regex, so the caller
 * still compares names exactly. Podman also lists containers created
 * outside libpod (e.g. buildah), which `container inspect` can resolve.
 */
export function buildPresenceArgv(binary: Binary, name: string): string[] {
  if (binary === "container") {
    return ["container", "list", "--all", "--format", "json"];
  }
  return [
    binary,
    "ps",
    "--all",
    ...(binary === "podman" ? ["--external"] : []),
    "--filter",
    `name=${name}`,
    "--format",
    "{{.Names}}",
  ];
}

export function buildInspectArgv(binary: Binary, name: string): string[] {
  return [binary, "container", "inspect", name];
}

export type InspectOutcome =
  | { exists: false }
  | { exists: true; details: InspectDetails };

/**
 * Whether the container exists, and its details when it does. A missing
 * container is a result, not an error; a runtime that cannot list
 * containers (daemon down, permission denied) throws, so an unreachable
 * runtime is never reported as an absent container.
 */
export async function runInspectCommand(
  binary: Binary,
  name: string,
  signal?: AbortSignal,
): Promise<InspectOutcome> {
  if (binary === "container") {
    // `container list` carries the same document as `container inspect`,
    // so one call decides presence and reads details.
    const entry = await listApple(name, signal);
    return entry === undefined
      ? { exists: false }
      : { exists: true, details: parseAppleContainer(entry) };
  }

  if (!(await psHasName(binary, name, signal))) return { exists: false };

  const [bin, ...rest] = buildInspectArgv(binary, name);
  const result = await exec({ bin, args: rest, signal });
  if (result.exitCode !== 0) {
    // The container may have gone between the two calls (e.g. --rm).
    return await goneOrThrow(
      binary,
      name,
      `${binary} container inspect ${name} failed (exit ${result.exitCode}): ` +
        result.stderr.trim(),
      signal,
    );
  }
  // A container that exists but cannot be read is an error, not a present
  // container with no settings: an audit must not see empty fields.
  const entry = firstInspectEntry(result.stdout);
  if (entry === undefined) {
    throw new Error(
      `${binary} container inspect ${name} returned output that is not a ` +
        "JSON array of container documents",
    );
  }
  // inspect resolves its argument by ID prefix when no name matches, so a
  // container removed after the listing can resolve to another container.
  const entryName = inspectEntryName(entry);
  if (entryName !== undefined && entryName !== name) {
    return await goneOrThrow(
      binary,
      name,
      `${binary} container inspect ${name} returned container ${entryName}`,
      signal,
    );
  }
  return { exists: true, details: parseDockerInspect(entry) };
}

/**
 * After an inspect that did not return the named container: absent when a
 * fresh listing no longer has it, otherwise throw `problem`. A listing that
 * also fails throws with both messages.
 */
async function goneOrThrow(
  binary: Binary,
  name: string,
  problem: string,
  signal?: AbortSignal,
): Promise<InspectOutcome> {
  let present: boolean;
  try {
    present = await psHasName(binary, name, signal);
  } catch (error) {
    if (signal?.aborted) throw error;
    const listing = error instanceof Error ? error.message : String(error);
    throw new Error(`${problem}; then ${listing}`);
  }
  if (!present) return { exists: false };
  throw new Error(problem);
}

async function psHasName(
  binary: Binary,
  name: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const [bin, ...rest] = buildPresenceArgv(binary, name);
  const result = await exec({ bin, args: rest, signal });
  if (result.exitCode !== 0) {
    throw new Error(
      `${binary} could not list containers (exit ${result.exitCode}): ` +
        result.stderr.trim(),
    );
  }
  return parsePsNames(result.stdout).includes(name);
}

async function listApple(
  name: string,
  signal?: AbortSignal,
): Promise<unknown> {
  const [bin, ...rest] = buildPresenceArgv("container", name);
  const result = await exec({ bin, args: rest, signal });
  if (result.exitCode !== 0) {
    throw new Error(
      `container could not list containers (exit ${result.exitCode}): ` +
        result.stderr.trim(),
    );
  }
  return findAppleContainer(result.stdout, name);
}

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------

export function buildLoginArgv(
  binary: Binary,
  args: LoginArgs,
): string[] {
  // Apple Containers uses 'container registry login', not 'container login'
  const argv: string[] = binary === "container"
    ? [binary, "registry", "login", "--password-stdin"]
    : [binary, "login", "--password-stdin"];
  if (!args.tlsVerify) {
    if (binary === "podman") argv.push("--tls-verify=false");
    if (binary === "container") argv.push("--scheme", "http");
  }
  if (args.username) argv.push("-u", args.username);
  if (args.server) argv.push(args.server);
  return argv;
}

export function runLoginCommand(
  binary: Binary,
  args: LoginArgs,
  signal?: AbortSignal,
): Promise<ExecResult> {
  const argv = buildLoginArgv(binary, args);
  const [bin, ...rest] = argv;
  return exec({ bin, args: rest, stdin: args.password, signal });
}

// ---------------------------------------------------------------------------
// Buildx build
// ---------------------------------------------------------------------------

export function buildBuildxArgv(
  binary: Binary,
  args: BuildxBuildArgs,
  metadataFile?: string,
): string[] {
  const platformStr = args.platforms.join(",");

  if (binary === "podman") {
    // Podman multi-platform: use --manifest (not -t) to build into a
    // manifest list. -t and --manifest conflict because -t creates a
    // regular image that --manifest then can't treat as a manifest list.
    const argv: string[] = ["podman", "build", "--platform", platformStr];
    argv.push("--manifest", args.tags[0]);
    if (args.dockerfile) argv.push("-f", args.dockerfile);
    if (args.pull) argv.push("--pull");
    argv.push(...buildArgFlags(args.buildArgs));
    argv.push(...labelFlags(args.labels));
    argv.push(...annotationFlags(args.annotations));
    if (args.cacheFrom) {
      for (const cf of args.cacheFrom) argv.push("--cache-from", cf);
    }
    if (args.cacheTo) {
      for (const ct of args.cacheTo) argv.push("--cache-to", ct);
    }
    argv.push(args.context);
    return argv;
  }

  if (binary === "container") {
    // Apple Containers: one --platform per target builds a single image
    // index. Pushing is a separate 'container image push' per tag.
    const argv: string[] = ["container", "build"];
    for (const platform of args.platforms) argv.push("--platform", platform);
    for (const tag of args.tags) argv.push("-t", tag);
    if (args.dockerfile) argv.push("-f", args.dockerfile);
    if (args.pull) argv.push("--pull");
    argv.push(...buildArgFlags(args.buildArgs));
    argv.push(...labelFlags(args.labels));
    argv.push(args.context);
    return argv;
  }

  // docker (and any future runtime that uses buildx)
  const argv: string[] = [binary, "buildx", "build", "--platform", platformStr];
  for (const tag of args.tags) argv.push("-t", tag);
  if (args.dockerfile) argv.push("-f", args.dockerfile);
  if (args.push) argv.push("--push");
  if (args.pull) argv.push("--pull");
  argv.push(...buildArgFlags(args.buildArgs));
  argv.push(...labelFlags(args.labels));
  argv.push(...annotationFlags(args.annotations));
  if (args.cacheFrom) {
    for (const cf of args.cacheFrom) argv.push("--cache-from", cf);
  }
  if (args.cacheTo) {
    for (const ct of args.cacheTo) argv.push("--cache-to", ct);
  }
  if (metadataFile) argv.push("--metadata-file", metadataFile);
  argv.push(args.context);
  return argv;
}

/**
 * Read `containerimage.digest` from a buildx `--metadata-file`. Returns
 * undefined when the file is missing, empty, not JSON, or has no digest.
 */
export async function readMetadataDigest(
  path: string,
): Promise<string | undefined> {
  try {
    const parsed: unknown = JSON.parse(await Deno.readTextFile(path));
    if (typeof parsed !== "object" || parsed === null) return undefined;
    const digest = (parsed as Record<string, unknown>)["containerimage.digest"];
    return typeof digest === "string" ? parseDigest(digest) : undefined;
  } catch {
    return undefined;
  }
}

export function buildPodmanManifestPushArgv(
  tag: string,
  digestFile?: string,
): string[] {
  const argv = ["podman", "manifest", "push"];
  if (digestFile) argv.push("--digestfile", digestFile);
  argv.push(tag);
  return argv;
}

export async function runBuildxCommand(
  binary: Binary,
  args: BuildxBuildArgs,
  signal?: AbortSignal,
): Promise<ExecResult & PushDigest> {
  // Podman's --manifest flag fails if the tag already exists as a regular
  // image (not a manifest list). Remove any stale image or manifest first.
  if (binary === "podman") {
    await exec({
      bin: "podman",
      args: ["rmi", "--force", args.tags[0]],
      signal,
    }).catch(() => {});
    await exec({
      bin: "podman",
      args: ["manifest", "rm", args.tags[0]],
      signal,
    }).catch(() => {});
  }

  // buildx writes the pushed index digest to --metadata-file, which is
  // more reliable than the first sha256 in the build output. Without a
  // writable temp dir, fall through to the output parse below.
  const metadataFile = binary === "docker"
    ? await Deno.makeTempFile({ prefix: "buildx-metadata-", suffix: ".json" })
      .catch(() => undefined)
    : undefined;
  if (metadataFile) {
    try {
      const [bin, ...rest] = buildBuildxArgv(binary, args, metadataFile);
      const result = await exec({ bin, args: rest, signal });
      if (result.exitCode !== 0) return result;
      const digest = await readMetadataDigest(metadataFile) ??
        parseDigest(result.stdout + result.stderr);
      return { ...result, digest };
    } finally {
      await Deno.remove(metadataFile).catch(() => {});
    }
  }

  const argv = buildBuildxArgv(binary, args);
  const [bin, ...rest] = argv;
  const result = await exec({ bin, args: rest, signal });

  if (result.exitCode !== 0) return result;

  if (binary === "podman" && args.push) {
    // The copy output lists per-platform image digests before the list
    // itself, so the index digest comes from --digestfile only.
    const digestFile = await makeDigestFile();
    try {
      const pushArgv = buildPodmanManifestPushArgv(args.tags[0], digestFile);
      const [pushBin, ...pushRest] = pushArgv;
      const pushResult = await exec({ bin: pushBin, args: pushRest, signal });
      if (pushResult.exitCode !== 0) {
        return {
          exitCode: pushResult.exitCode,
          stdout: result.stdout + pushResult.stdout,
          stderr: result.stderr + pushResult.stderr,
        };
      }
      return {
        ...result,
        stdout: result.stdout + pushResult.stdout,
        stderr: result.stderr + pushResult.stderr,
        ...await podmanDigest(digestFile),
      };
    } finally {
      if (digestFile) await Deno.remove(digestFile).catch(() => {});
    }
  }

  if (binary === "container" && args.push) {
    const pushed = await pushAppleWithDigest(
      args.tags.map((tag) => ({ image: tag, tlsVerify: true })),
      signal,
    );
    return {
      ...pushed,
      stdout: result.stdout + pushed.stdout,
      stderr: result.stderr + pushed.stderr,
    };
  }

  const digest = parseDigest(result.stdout + result.stderr);
  return { ...result, digest };
}

// ---------------------------------------------------------------------------
// Push
// ---------------------------------------------------------------------------

export function buildPushArgv(
  binary: Binary,
  args: PushArgs,
  digestFile?: string,
): string[] {
  // Apple Containers: 'container image push <ref>'
  // Docker/Podman: '<binary> push <ref>'
  if (binary === "container") {
    const argv = [binary, "image", "push"];
    if (!args.tlsVerify) argv.push("--scheme", "http");
    argv.push(args.image);
    return argv;
  }
  const argv = [binary, "push"];
  if (binary === "podman" && !args.tlsVerify) argv.push("--tls-verify=false");
  if (binary === "podman" && digestFile) argv.push("--digestfile", digestFile);
  argv.push(args.image);
  return argv;
}

/**
 * Where a push's digest came from: the digest, or why there is none.
 * A missing digest is never filled with a guess.
 */
export interface PushDigest {
  digest?: string;
  noDigestReason?: string;
}

/**
 * Push an image and capture its manifest digest — the digest that
 * `<image>@<digest>` pulls. Push output lists layer and config blob
 * digests too, so the first `sha256:` in it is not a usable source:
 *
 *   podman    → `--digestfile`; the output never names the manifest.
 *   docker    → the `<tag>: digest: sha256:… size: N` line.
 *   container → the local index digest from `container image inspect`,
 *               which the push sends unchanged (see pushAppleWithDigest).
 *
 * A failed push returns no digest and no reason.
 */
export async function runPushCommand(
  binary: Binary,
  args: PushArgs,
  signal?: AbortSignal,
): Promise<ExecResult & PushDigest> {
  if (binary === "podman") {
    const digestFile = await makeDigestFile();
    try {
      const [bin, ...rest] = buildPushArgv(binary, args, digestFile);
      const result = await exec({ bin, args: rest, signal });
      if (result.exitCode !== 0) return result;
      return { ...result, ...await podmanDigest(digestFile) };
    } finally {
      if (digestFile) await Deno.remove(digestFile).catch(() => {});
    }
  }

  if (binary === "container") return pushAppleWithDigest([args], signal);

  const [bin, ...rest] = buildPushArgv(binary, args);
  const result = await exec({ bin, args: rest, signal });
  if (result.exitCode !== 0) return result;
  const digest = parseDockerPushDigest(result.stdout + result.stderr);
  return digest ? { ...result, digest } : {
    ...result,
    noDigestReason: "the docker push output has no '<tag>: digest:' line",
  };
}

async function podmanDigest(digestFile?: string): Promise<PushDigest> {
  if (!digestFile) {
    return { noDigestReason: "no writable temp dir for podman --digestfile" };
  }
  const digest = await readDigestFile(digestFile);
  return digest
    ? { digest }
    : { noDigestReason: "podman wrote no digest to --digestfile" };
}

/**
 * Apple Containers: push each of `pushes` in turn (all naming the same
 * local index), then record that index's digest from
 * `container image inspect` of the first. The push sends the local index
 * unchanged, so its digest is the pushed one, provided that:
 *
 * - CONTAINER_DEFAULT_PLATFORM is unset. When set, the push sends a new
 *   single-platform index instead.
 * - The tag names the same index before and after the push. A build that
 *   retags it meanwhile would make the inspected digest name something
 *   other than what was pushed.
 */
async function pushAppleWithDigest(
  pushes: PushArgs[],
  signal?: AbortSignal,
): Promise<ExecResult & PushDigest> {
  const ref = pushes[0].image;
  const blocker = applePlatformBlocker();
  const before = blocker
    ? undefined
    : await inspectAppleIndexDigest(ref, signal);

  let stdout = "";
  let stderr = "";
  for (const push of pushes) {
    const [bin, ...rest] = buildPushArgv("container", push);
    const result = await exec({ bin, args: rest, signal });
    stdout += result.stdout;
    stderr += result.stderr;
    if (result.exitCode !== 0) {
      return { exitCode: result.exitCode, stdout, stderr };
    }
  }
  const pushed = { exitCode: 0, stdout, stderr };

  if (blocker) return { ...pushed, noDigestReason: blocker };
  const after = await inspectAppleIndexDigest(ref, signal);
  if (!before || !after) {
    return {
      ...pushed,
      noDigestReason: `container image inspect gave no index digest for ${ref}`,
    };
  }
  if (before !== after) {
    return {
      ...pushed,
      noDigestReason: `${ref} changed during the push (${before} before, ` +
        `${after} after), so the pushed index is unknown`,
    };
  }
  return { ...pushed, digest: after };
}

/**
 * Why CONTAINER_DEFAULT_PLATFORM rules out the inspected digest, or
 * undefined when it is unset. `container image push` with no `--platform`
 * limits itself to that platform and sends a new single-platform index.
 * The child process inherits the variable even when this process may not
 * read it, so an unreadable value rules the digest out too.
 */
export function applePlatformBlocker(
  read: () => string | undefined = () =>
    Deno.env.get("CONTAINER_DEFAULT_PLATFORM"),
): string | undefined {
  let platform: string | undefined;
  try {
    platform = read();
  } catch {
    return "CONTAINER_DEFAULT_PLATFORM could not be read, so a " +
      "platform-limited push cannot be ruled out";
  }
  return platform
    ? `CONTAINER_DEFAULT_PLATFORM=${platform} limits the push to one ` +
      `platform, so the local index digest is not the pushed one`
    : undefined;
}

/**
 * The local index digest from `container image inspect`. Undefined when
 * inspect fails or its output has another shape. A cancellation is
 * rethrown rather than read as a missing digest.
 */
async function inspectAppleIndexDigest(
  ref: string,
  signal?: AbortSignal,
): Promise<string | undefined> {
  let result: ExecResult;
  try {
    result = await exec({
      bin: "container",
      args: ["image", "inspect", ref],
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    return undefined;
  }
  if (result.exitCode !== 0) return undefined;
  return parseAppleInspectDigest(result.stdout);
}

/**
 * `[0].configuration.descriptor.digest` from `container image inspect`
 * JSON. Undefined for any other shape.
 */
export function parseAppleInspectDigest(stdout: string): string | undefined {
  try {
    const parsed: unknown = JSON.parse(stdout);
    if (!Array.isArray(parsed)) return undefined;
    const configuration = field(parsed[0], "configuration");
    const digest = field(field(configuration, "descriptor"), "digest");
    return typeof digest === "string" && DIGEST_ONLY_RE.test(digest)
      ? digest
      : undefined;
  } catch {
    return undefined;
  }
}

function field(value: unknown, key: string): unknown {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)[key]
    : undefined;
}

/** Temp file for podman `--digestfile`; undefined without a writable temp dir. */
function makeDigestFile(): Promise<string | undefined> {
  return Deno.makeTempFile({ prefix: "push-digest-", suffix: ".txt" })
    .catch(() => undefined);
}

/**
 * Read the digest podman wrote to `--digestfile`. Returns undefined when
 * the file is missing, empty, or holds no `sha256:` digest.
 */
export async function readDigestFile(
  path: string,
): Promise<string | undefined> {
  try {
    const content = (await Deno.readTextFile(path)).trim();
    return DIGEST_ONLY_RE.test(content) ? content : undefined;
  } catch {
    return undefined;
  }
}

const DOCKER_PUSH_DIGEST_RE = /: digest: (sha256:[a-f0-9]{64}) size: \d+/g;

/**
 * The manifest digest from `docker push` output: the last
 * `<tag>: digest: sha256:… size: N` line. Undefined when there is none.
 */
export function parseDockerPushDigest(output: string): string | undefined {
  let digest: string | undefined;
  for (const match of output.matchAll(DOCKER_PUSH_DIGEST_RE)) {
    digest = match[1];
  }
  return digest;
}

// ---------------------------------------------------------------------------
// Export (save built image as archive)
// ---------------------------------------------------------------------------

export function buildExportArgv(
  binary: Binary,
  tag: string,
  format: ExportFormat,
  dest: string,
  platform?: string,
): string[] {
  if (binary === "docker") {
    if (format === "oci") {
      // docker save only produces docker-archive; for OCI we re-export
      // via buildx with a trivial FROM that references the already-built
      // image — no actual rebuild, just a format conversion. A non-host
      // image needs --platform, or the FROM resolves the host platform
      // and fails with "no match for platform in manifest".
      const argv = ["docker", "buildx", "build"];
      if (platform) argv.push("--platform", platform);
      argv.push("--output", `type=oci,dest=${dest}`, "-");
      return argv;
    }
    return ["docker", "save", "-o", dest, tag];
  }
  if (binary === "podman") {
    const podmanFormat = format === "oci" ? "oci-archive" : "docker-archive";
    return ["podman", "save", "--format", podmanFormat, "-o", dest, tag];
  }
  // Apple Containers — OCI only
  return ["container", "image", "save", "-o", dest, tag];
}

export function runExportCommand(
  binary: Binary,
  tag: string,
  format: ExportFormat,
  dest: string,
  signal?: AbortSignal,
  platform?: string,
): Promise<ExecResult> {
  if (binary === "container" && format === "docker") {
    return Promise.resolve({
      exitCode: 1,
      stdout: "",
      stderr: "Apple Containers only supports OCI export format. " +
        "Set exportFormat to 'oci' or use Docker/Podman for Docker-format export.",
    });
  }
  const argv = buildExportArgv(binary, tag, format, dest, platform);
  const [bin, ...rest] = argv;
  // Docker OCI: pipe "FROM <tag>" as stdin Dockerfile via "-"
  const stdin = binary === "docker" && format === "oci"
    ? `FROM ${tag}\n`
    : undefined;
  return exec({ bin, args: rest, stdin, signal });
}

// ---------------------------------------------------------------------------
// Digest parser
// ---------------------------------------------------------------------------

const DIGEST_RE = /sha256:[a-f0-9]{64}/;
const DIGEST_ONLY_RE = /^sha256:[a-f0-9]{64}$/;

export function parseDigest(output: string): string | undefined {
  const match = output.match(DIGEST_RE);
  return match ? match[0] : undefined;
}
