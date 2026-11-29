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
 * Zod schemas + inferred types for `@swamp/container-image`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";

// ---------------------------------------------------------------------------
// Primitive guards
// ---------------------------------------------------------------------------

/**
 * Refuse strings carrying newlines or NUL bytes in option-value positions.
 * Prevents injection of extra CLI flags through user-controlled values.
 */
function safeOptionValue(label: string): z.ZodString {
  return z.string().refine(
    // deno-lint-ignore no-control-regex
    (s) => !/[\x00\r\n]/.test(s),
    { message: `${label} must not contain newlines or NUL bytes` },
  );
}

// deno-lint-ignore no-control-regex
const UNSAFE_KV_RE = /[\x00\r\n]/;

function safeRecord(label: string) {
  return z.record(
    z.string().refine(
      (s) => !UNSAFE_KV_RE.test(s),
      { message: `${label} key must not contain newlines or NUL bytes` },
    ),
    z.string().refine(
      (s) => !UNSAFE_KV_RE.test(s),
      { message: `${label} value must not contain newlines or NUL bytes` },
    ),
  );
}

// ---------------------------------------------------------------------------
// Container runtime binary
// ---------------------------------------------------------------------------

export const BinaryEnum = z.enum(["docker", "podman", "container"]);
export type Binary = z.infer<typeof BinaryEnum>;

// ---------------------------------------------------------------------------
// Container name
// ---------------------------------------------------------------------------

const CONTAINER_NAME_RE = /^[a-zA-Z0-9][a-zA-Z0-9_.-]+$/;

/**
 * A container name all three runtimes accept: Docker's grammar, which also
 * needs at least two characters, and at most 63 characters, which Apple
 * Containers (1.7.1 and later) enforces as a DNS label. The leading
 * character rules out flag injection (`--name -x`) and the character class
 * rules out filter/regex syntax. `..` is refused because
 * the name becomes part of a swamp data artifact name (`inspect-<name>`),
 * which must not contain it.
 */
export const ContainerNameSchema = z.string()
  .max(63, { message: "container name must be at most 63 characters" })
  .regex(CONTAINER_NAME_RE, {
    message: "container name must be at least two characters, start with " +
      "a letter or digit, and contain only letters, digits, '_', '.', and '-'",
  })
  .refine((s) => !s.includes(".."), {
    message: "container name must not contain '..'",
  });

// ---------------------------------------------------------------------------
// Output type
// ---------------------------------------------------------------------------

export const ExportFormatEnum = z.enum(["oci", "docker"]);
export type ExportFormat = z.infer<typeof ExportFormatEnum>;

// ---------------------------------------------------------------------------
// Global arguments
// ---------------------------------------------------------------------------

export const GlobalArgsSchema = z.object({
  name: z.string().min(1).describe("Model instance name."),
  binary: BinaryEnum.default("docker").describe(
    "Container runtime binary: 'docker', 'podman', or 'container' " +
      "(Apple Containers, macOS only). Defaults to 'docker'.",
  ),
});

export type GlobalArgs = z.infer<typeof GlobalArgsSchema>;

// ---------------------------------------------------------------------------
// Method argument schemas
// ---------------------------------------------------------------------------

export const BuildArgsSchema = z.object({
  context: safeOptionValue("context").default(".").describe(
    "Build context path.",
  ),
  dockerfile: safeOptionValue("dockerfile").optional().describe(
    "Path to Dockerfile (relative to context).",
  ),
  tag: safeOptionValue("tag").optional().describe(
    "Image tag (e.g. 'myapp:latest').",
  ),
  target: safeOptionValue("target").optional().describe(
    "Multi-stage build target.",
  ),
  buildArgs: safeRecord("buildArgs").optional().describe(
    "Build arguments (--build-arg KEY=VALUE).",
  ),
  labels: safeRecord("labels").optional().describe(
    "Image labels (--label KEY=VALUE).",
  ),
  noCache: z.boolean().default(false).describe(
    "Disable build cache.",
  ),
  pull: z.boolean().default(false).describe(
    "Always attempt to pull newer versions of the base (FROM) images " +
      "before building (--pull). Refreshes tag-referenced bases; a FROM " +
      "pinned by digest always resolves to that exact digest.",
  ),
  platform: safeOptionValue("platform").optional().describe(
    "Target platform (e.g. 'linux/amd64'). Defaults to the host platform.",
  ),
  exportFormat: ExportFormatEnum.optional().describe(
    "Export the built image as a tar archive in the given format: " +
      "'oci' (OCI archive) or 'docker' (Docker archive). Requires 'tag'. " +
      "Apple Containers only supports 'oci'.",
  ),
  exportPath: z.string().refine(
    // deno-lint-ignore no-control-regex
    (s) => !/[\x00\r\n,]/.test(s),
    {
      message: "exportPath must not contain newlines, NUL bytes, or commas " +
        "(commas are parsed as key=value delimiters by Docker's --output flag)",
    },
  ).optional().describe(
    "Destination path for the exported archive. Required when " +
      "'exportFormat' is set. E.g. './myapp-oci.tar'.",
  ),
});

export type BuildArgs = z.infer<typeof BuildArgsSchema>;

export const RunArgsSchema = z.object({
  image: safeOptionValue("image").describe("Image to run."),
  command: z.array(z.string()).optional().describe(
    "Command and arguments to execute in the container.",
  ),
  env: safeRecord("env").optional().describe(
    "Environment variables (-e KEY=VALUE).",
  ),
  volumes: z.array(safeOptionValue("volume")).optional().describe(
    "Volume mounts (-v host:container).",
  ),
  ports: z.array(safeOptionValue("port")).optional().describe(
    "Port mappings (-p host:container).",
  ),
  network: safeOptionValue("network").optional().describe(
    "Network to connect the container to (--network).",
  ),
  entrypoint: safeOptionValue("entrypoint").optional().describe(
    "Override the container entrypoint (--entrypoint).",
  ),
  privileged: z.boolean().optional().describe(
    "Run the container in privileged mode (--privileged). " +
      "Required for operations like losetup/mount inside the container.",
  ),
  name: ContainerNameSchema.optional().describe(
    "Container name (--name). Lets the inspect method find the container " +
      "by name while it runs.",
  ),
  readOnly: z.boolean().optional().describe(
    "Mount the container's root filesystem read-only (--read-only).",
  ),
  memory: safeOptionValue("memory").min(1).optional().describe(
    "Memory limit (--memory), e.g. '512m'. Apple Containers rounds to " +
      "MiB.",
  ),
  cpus: safeOptionValue("cpus").min(1).optional().describe(
    "CPU limit (--cpus), e.g. '1.5'. Apple Containers accepts whole CPUs " +
      "only.",
  ),
  extraArgs: z.array(safeOptionValue("extraArgs")).optional().describe(
    "Additional docker/podman/container run flags passed before the " +
      "image argument. Each element is a single flag or flag=value " +
      "(e.g. ['--cap-add', 'SYS_ADMIN', '--device', '/dev/loop0']).",
  ),
});

export type RunArgs = z.infer<typeof RunArgsSchema>;

export const InspectArgsSchema = z.object({
  name: ContainerNameSchema.describe("Name of the container to inspect."),
});

export type InspectArgs = z.infer<typeof InspectArgsSchema>;

export const LoginArgsSchema = z.object({
  server: safeOptionValue("server").optional().describe(
    "Registry server (default: Docker Hub).",
  ),
  username: safeOptionValue("username").describe("Registry username."),
  password: z.string().min(1).meta({ sensitive: true }).describe(
    "Registry password — supply via ${{ vault.get('<vault>', '<key>') }}. " +
      "Piped to --password-stdin; never appears in argv or persisted resources.",
  ),
  tlsVerify: z.boolean().default(true).describe(
    "Verify TLS certificates. Set to false for insecure (HTTP) registries.",
  ),
});

export type LoginArgs = z.infer<typeof LoginArgsSchema>;

export const BuildxBuildArgsSchema = z.object({
  context: safeOptionValue("context").default(".").describe(
    "Build context path.",
  ),
  dockerfile: safeOptionValue("dockerfile").optional().describe(
    "Path to Dockerfile (relative to context).",
  ),
  platforms: z.array(safeOptionValue("platform")).min(1).describe(
    "Target platforms (e.g. ['linux/amd64', 'linux/arm64']).",
  ),
  tags: z.array(safeOptionValue("tag")).min(1).describe(
    "Image tags (e.g. ['registry.example.com/app:latest']).",
  ),
  push: z.boolean().default(true).describe(
    "Push the image after building.",
  ),
  pull: z.boolean().default(false).describe(
    "Always attempt to pull newer versions of the base (FROM) images " +
      "before building (--pull). Refreshes tag-referenced bases; a FROM " +
      "pinned by digest always resolves to that exact digest.",
  ),
  buildArgs: safeRecord("buildArgs").optional().describe(
    "Build arguments (--build-arg KEY=VALUE).",
  ),
  labels: safeRecord("labels").optional().describe(
    "Image labels (--label KEY=VALUE).",
  ),
  annotations: safeRecord("annotations").optional().describe(
    "OCI annotations (--annotation KEY=VALUE). On Docker, keys may carry " +
      "a buildx level prefix ('index:', 'manifest:', 'manifest-descriptor:', " +
      "'index-descriptor:', optionally platform-qualified as " +
      "'manifest[linux/arm64]:'), e.g. " +
      "'index:org.opencontainers.image.base.name'. " +
      "Podman accepts only unprefixed keys; Apple Containers does not " +
      "support annotations.",
  ),
  cacheFrom: z.array(safeOptionValue("cacheFrom")).optional().describe(
    "Cache sources (--cache-from).",
  ),
  cacheTo: z.array(safeOptionValue("cacheTo")).optional().describe(
    "Cache destinations (--cache-to).",
  ),
});

export type BuildxBuildArgs = z.infer<typeof BuildxBuildArgsSchema>;

export const ValidateArgsSchema = z.object({});

export type ValidateArgs = z.infer<typeof ValidateArgsSchema>;

export const PushArgsSchema = z.object({
  image: safeOptionValue("image").describe(
    "Image reference to push (e.g. 'registry.example.com/app:latest').",
  ),
  tlsVerify: z.boolean().default(true).describe(
    "Verify TLS certificates. Set to false for insecure (HTTP) registries.",
  ),
});

export type PushArgs = z.infer<typeof PushArgsSchema>;

// ---------------------------------------------------------------------------
// Resource schemas
// ---------------------------------------------------------------------------

export const BuildResultSchema = z.object({
  tag: z.string().optional(),
  context: z.string(),
  dockerfile: z.string().optional(),
  platform: z.string().optional(),
  exitCode: z.number().int(),
  stdout: z.string(),
  stderr: z.string(),
  binary: BinaryEnum,
  exportFormat: ExportFormatEnum.optional(),
  exportPath: z.string().optional(),
});

export type BuildResult = z.infer<typeof BuildResultSchema>;

/**
 * The isolation settings a `run` requested through its first-class inputs.
 * Environment variables and `extraArgs` contents are never recorded: either
 * can carry secrets.
 */
export const RunIsolationSchema = z.object({
  network: z.string().optional(),
  readOnly: z.boolean(),
  autoRemove: z.boolean().describe(
    "Always true: run passes --rm unconditionally.",
  ),
  privileged: z.boolean(),
  volumes: z.array(z.string()).optional(),
  ports: z.array(z.string()).optional(),
  memory: z.string().optional().describe(
    "Requested memory limit as given (e.g. '512m').",
  ),
  cpus: z.string().optional().describe(
    "Requested CPU limit as given (e.g. '1.5').",
  ),
  extraArgsUsed: z.boolean().describe(
    "True when extraArgs were passed. They can change the effective " +
      "settings, so this record may not be complete; the inspect method " +
      "reads what the runtime applied.",
  ),
});

export type RunIsolation = z.infer<typeof RunIsolationSchema>;

export const RunResultSchema = z.object({
  image: z.string(),
  name: z.string().optional(),
  command: z.array(z.string()).optional(),
  isolation: RunIsolationSchema.optional(),
  exitCode: z.number().int(),
  stdout: z.string(),
  stderr: z.string(),
  binary: BinaryEnum,
});

export type RunResult = z.infer<typeof RunResultSchema>;

export const InspectMountSchema = z.object({
  type: z.string().optional(),
  source: z.string().optional(),
  destination: z.string(),
  readOnly: z.boolean().optional().describe(
    "Unset when the runtime does not report the mount's access mode.",
  ),
});

export type InspectMount = z.infer<typeof InspectMountSchema>;

/**
 * An allow-listed subset of a container's inspect document. Nothing outside
 * these fields is read, so environment, command, arguments, and labels can
 * never be persisted. Every detail field is unset when the runtime does not
 * report it.
 */
export const InspectDetailsSchema = z.object({
  id: z.string().optional(),
  image: z.string().optional(),
  status: z.string().optional(),
  running: z.boolean().optional(),
  exitCode: z.number().int().optional().describe(
    "Exit code; set only once the container has exited.",
  ),
  networkMode: z.string().optional().describe(
    "Docker/Podman network mode (bridge, host, none, container:<id>).",
  ),
  networks: z.array(z.string()).optional().describe(
    "Names of the networks the container is attached to.",
  ),
  readOnly: z.boolean().optional(),
  privileged: z.boolean().optional(),
  autoRemove: z.boolean().optional(),
  memoryBytes: z.number().int().optional().describe(
    "Memory limit in bytes as the runtime reports it; unset when no limit.",
  ),
  cpus: z.number().optional().describe(
    "CPU limit as the runtime reports it: --cpus, or --cpu-quota divided " +
      "by --cpu-period on Docker/Podman. Unset when no limit.",
  ),
  mounts: z.array(InspectMountSchema).optional(),
});

export type InspectDetails = z.infer<typeof InspectDetailsSchema>;

export const InspectResultSchema = InspectDetailsSchema.extend({
  name: z.string(),
  exists: z.boolean(),
  binary: BinaryEnum,
});

export type InspectResult = z.infer<typeof InspectResultSchema>;

export const LoginResultSchema = z.object({
  server: z.string().optional(),
  username: z.string(),
  exitCode: z.number().int(),
  stderr: z.string(),
  binary: BinaryEnum,
});

export type LoginResult = z.infer<typeof LoginResultSchema>;

export const BuildxResultSchema = z.object({
  platforms: z.array(z.string()),
  tags: z.array(z.string()),
  push: z.boolean(),
  digest: z.string().optional().describe(
    "Index or manifest digest. Docker: from the buildx metadata file. " +
      "Podman and Apple Containers with push: the pushed index digest. " +
      "Unset when the runtime reports none.",
  ),
  exitCode: z.number().int(),
  stdout: z.string(),
  stderr: z.string(),
  binary: BinaryEnum,
});

export type BuildxResult = z.infer<typeof BuildxResultSchema>;

export const PushResultSchema = z.object({
  image: z.string(),
  digest: z.string().optional().describe(
    "Pushed manifest digest (the index digest for a multi-platform image), " +
      "pullable as image@digest. Unset when the runtime reports none.",
  ),
  exitCode: z.number().int(),
  stdout: z.string(),
  stderr: z.string(),
  binary: BinaryEnum,
});

export type PushResult = z.infer<typeof PushResultSchema>;

export const ValidateResultSchema = z.object({
  binary: BinaryEnum,
  runtimeFound: z.boolean(),
  runtimeVersion: z.string().optional(),
  daemonReachable: z.boolean(),
  daemonError: z.string().optional(),
  buildxAvailable: z.boolean(),
  buildxError: z.string().optional(),
  methods: z.object({
    build: z.boolean(),
    run: z.boolean(),
    login: z.boolean(),
    push: z.boolean(),
    "multi-platform-build": z.boolean(),
    inspect: z.boolean(),
  }),
});

export type ValidateResult = z.infer<typeof ValidateResultSchema>;
