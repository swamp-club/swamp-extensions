# @swamp/container-image

Build, run, push, and export container images via Docker, Podman, or Apple
Containers. Select your runtime once in `globalArguments.binary` and every
method invokes the right CLI transparently. Each method writes a typed
resource so workflows can chain them via CEL.

## Installation

```bash
swamp extension pull @swamp/container-image
```

## Quick Start

```bash
swamp model create @swamp/container-image myapp
swamp model edit myapp   # set binary if not docker

# Build
swamp model method run myapp build \
  --input tag=myapp:latest --json

# Run
swamp model method run myapp run \
  --input image=myapp:latest --json

# Login, push
swamp model method run myapp login \
  --input username=user \
  --input password='${{ vault.get("registry", "token") }}' --json

swamp model method run myapp push \
  --input image=registry.example.com/myapp:latest --json
```

## Configuration

```yaml
globalArguments:
  name: myapp
  binary: docker   # "docker" (default), "podman", or "container"
```

| Binary      | Runtime           | Notes |
| ----------- | ----------------- | ----- |
| `docker`    | Docker Engine     | Default. Requires Docker Desktop or Docker CE. |
| `podman`    | Podman            | On macOS, runs via `podman machine`. |
| `container` | Apple Containers  | macOS only (arm64). |

## Runtime Support Matrix

| Method                 | Docker                | Podman                           | Apple Containers           |
| ---------------------- | --------------------- | -------------------------------- | -------------------------- |
| `build`                | `docker build`        | `podman build`                   | `container build`          |
| `run`                  | `docker run --rm`     | `podman run --rm`                | `container run --rm`       |
| `login`                | `docker login`        | `podman login`                   | `container registry login` |
| `push`                 | `docker push`         | `podman push`                    | `container image push`     |
| `multi-platform-build` | `docker buildx build` | `podman build --platform` + push | `container build --platform` + `container image push` |
| `inspect`              | `docker ps --all` + `docker container inspect` | `podman ps --all --external` + `podman container inspect` | `container list --all` |

Apple Containers builds non-host and multi-platform images with
`--platform` (Rosetta for `linux/amd64` on Apple Silicon). This needs
`container` 1.5.0 or later; older releases pass the pre-flight check but
fail at build time.

## Methods

### `build`

Build a container image from a Dockerfile. Optionally export the built
image as an OCI or Docker archive.

| Argument       | Type                  | Required | Description |
| -------------- | --------------------- | -------- | ----------- |
| `context`      | string                | No       | Build context path (default: `.`) |
| `dockerfile`   | string                | No       | Path to Dockerfile |
| `tag`          | string                | No       | Image tag (required if exporting) |
| `target`       | string                | No       | Multi-stage build target |
| `buildArgs`    | Record<string,string> | No       | Build arguments (`--build-arg`) |
| `labels`       | Record<string,string> | No       | Image labels (`--label`) |
| `noCache`      | boolean               | No       | Disable build cache (default: `false`) |
| `pull`         | boolean               | No       | Always pull newer base images before building (`--pull`, default: `false`); see [Refreshing base images](#refreshing-base-images) |
| `platform`     | string                | No       | Target platform, e.g. `linux/amd64` (default: host platform) |
| `exportFormat` | `"oci"` \| `"docker"` | No       | Export the image as a tar archive |
| `exportPath`   | string                | No       | Destination path for the archive |

**Examples:**

```bash
# Simple build
swamp model method run myapp build \
  --input tag=myapp:latest --json

# Build with custom Dockerfile and build args
swamp model method run myapp build \
  --input tag=myapp:prod \
  --input dockerfile=Dockerfile.prod \
  --input target=release \
  --input buildArgs='{"NODE_ENV":"production"}' --json

# Build a linux/amd64 image on an Apple Silicon host
swamp model method run myapp build \
  --input tag=myapp:amd64 \
  --input platform=linux/amd64 --json

# Build and export as OCI archive
swamp model method run myapp build \
  --input tag=myapp:latest \
  --input exportFormat=oci \
  --input exportPath=./myapp-oci.tar --json

# Build and export as Docker archive
swamp model method run myapp build \
  --input tag=myapp:latest \
  --input exportFormat=docker \
  --input exportPath=./myapp-docker.tar --json

# Production build: refresh base images and skip the layer cache
swamp model method run myapp build \
  --input tag=myapp:prod \
  --input pull=true \
  --input noCache=true --json
```

#### Refreshing base images

`noCache` alone does not refresh base images. It rebuilds every layer, but
the `FROM` images still come from the local image store, so a stale or
vulnerable base that was pulled earlier is reused. Set `pull: true` to pass
`--pull`, which makes Docker, Podman and Apple Containers check the registry
for a newer version of each base image before building. `multi-platform-build`
accepts the same `pull` input.

`pull` refreshes bases referenced by tag, such as `FROM golang:1.23`. A base
pinned by digest (`FROM golang@sha256:...`) always resolves to exactly that
digest, so `pull` cannot move it. To pick up a patched base, bump the digest
in the Dockerfile.

#### Image Export

When `exportFormat` and `exportPath` are set, the build method stores the
image in the local image store first, then exports it as a tar archive.
The implementation varies by runtime but the result is the same format:

| Export Format | Docker                     | Podman                          | Apple Containers        |
| ------------- | -------------------------- | ------------------------------- | ----------------------- |
| `oci`         | `buildx build --output`    | `podman save --format oci-archive` | `container image save` |
| `docker`      | `docker save`              | `podman save --format docker-archive` | Not supported     |

Apple Containers only supports OCI export (OCI is its native format).
Requesting `exportFormat: "docker"` with `binary: "container"` fails with
a clear error.

### `run`

Run a container with `--rm`. Captures stdout and stderr into the resource.

| Argument     | Type                  | Required | Description |
| ------------ | --------------------- | -------- | ----------- |
| `image`      | string                | Yes      | Image to run |
| `command`    | string[]              | No       | Command and arguments |
| `env`        | Record<string,string> | No       | Environment variables (`-e`) |
| `volumes`    | string[]              | No       | Volume mounts (`-v host:container`) |
| `ports`      | string[]              | No       | Port mappings (`-p host:container`) |
| `network`    | string                | No       | Network name (`--network`) |
| `entrypoint` | string                | No       | Override entrypoint (`--entrypoint`) |
| `privileged` | boolean               | No       | Run in privileged mode (`--privileged`, default: `false`) |
| `name`       | string                | No       | Container name (`--name`); lets `inspect` find it while it runs |
| `readOnly`   | boolean               | No       | Read-only root filesystem (`--read-only`, default: `false`) |
| `memory`     | string                | No       | Memory limit (`--memory`), e.g. `512m`; Apple Containers rounds to MiB |
| `cpus`       | string                | No       | CPU limit (`--cpus`), e.g. `1.5`; Apple Containers takes whole CPUs |
| `extraArgs`  | string[]              | No       | Additional run flags passed before the image argument |

A container name is 2 to 63 characters (Apple Containers 1.7.1 and later
refuses longer names), starts with a letter or digit, contains only letters, digits, `_`, `.`, and `-`, and must not
contain `..`. `memory` and `cpus` must not be empty.

`runResult` records the isolation settings the run requested in an
`isolation` object: `network`, `readOnly`, `autoRemove` (always `true`,
since `run` always passes `--rm`), `privileged`, `volumes`, `ports`,
`memory`, `cpus`, and `extraArgsUsed`. `memory` and `cpus` are the values
as given (`"512m"`, `"1.5"`). Environment variables and the contents of
`extraArgs` are never recorded, because either can carry secrets.
`extraArgsUsed` is `true` when `extraArgs` were passed: they can override
the recorded settings (a second `--network`, say), so use `inspect` to read
what the runtime actually applied.

**Examples:**

```bash
# Simple run
swamp model method run myapp run \
  --input image=alpine:latest \
  --input command='["echo","hello"]' --json

# Run with env vars and volumes
swamp model method run myapp run \
  --input image=myapp:latest \
  --input env='{"DATABASE_URL":"postgres://localhost/db"}' \
  --input volumes='["/data:/app/data"]' \
  --input ports='["8080:80"]' --json

# Run in privileged mode (e.g. for losetup/mount)
swamp model method run myapp run \
  --input image=builder:latest \
  --input privileged=true \
  --input command='["bash","-c","losetup /dev/loop0 disk.img && mount /dev/loop0 /mnt"]' --json

# Run with extra flags
swamp model method run myapp run \
  --input image=alpine:latest \
  --input extraArgs='["--cap-add","SYS_ADMIN","--device","/dev/loop0"]' --json

# Run isolated: named, no network, read-only root, limited, read-only data
swamp model method run myapp run \
  --input image=postgres:17 \
  --input name=restore-check \
  --input network=none \
  --input readOnly=true \
  --input memory=512m \
  --input cpus=1 \
  --input volumes='["/srv/restore:/data:ro"]' --json
```

### `inspect`

Report whether a named container exists and read its isolation settings.
Read-only: it never starts, stops, or changes a container.

| Argument | Type   | Required | Description |
| -------- | ------ | -------- | ----------- |
| `name`   | string | Yes      | Container name (same rules as `run`'s `name`) |

Presence is decided by listing every container, running or not, and
comparing names exactly. A missing container is a result, not an error:
the method succeeds with `exists: false`. A runtime that cannot list
containers (daemon down, permission denied) makes the method fail, so an
unreachable runtime is never reported as an absent container. If the
container disappears between the list and the inspect call, the result is
`exists: false`. Docker and Podman resolve an inspect argument by ID
prefix when no name matches, so the returned document's name is checked:
a different container is treated the same way. If the container is present
but its inspect output cannot be read, the method fails rather than report
a present container with no settings.

The `inspectResult` resource (`inspect-<container name>`) carries a fixed
set of fields; anything the runtime does not report is left unset:

| Field         | Docker / Podman                         | Apple Containers |
| ------------- | --------------------------------------- | ---------------- |
| `id`          | `Id`                                    | `id` (0.x: `configuration.id`) |
| `image`       | `Config.Image`                          | `configuration.image.reference` |
| `status`      | `State.Status`                          | `status.state` (0.x: `status`) |
| `running`     | `State.Running`                         | `status.state == "running"` |
| `exitCode`    | `State.ExitCode`, only once exited      | — |
| `networkMode` | `HostConfig.NetworkMode`                | — |
| `networks`    | `NetworkSettings.Networks` names        | `configuration.networks` names |
| `readOnly`    | `HostConfig.ReadonlyRootfs`             | `configuration.readOnly` |
| `privileged`  | `HostConfig.Privileged`                 | — |
| `autoRemove`  | `HostConfig.AutoRemove`                 | — |
| `memoryBytes` | `HostConfig.Memory` (unset when 0)      | `configuration.resources.memoryInBytes` |
| `cpus`        | `HostConfig.NanoCpus` / 1e9; else `CpuQuota` / `CpuPeriod` (period 0 means the kernel default, 100000); unset when neither is set | `configuration.resources.cpus` |
| `mounts`      | `Mounts` (type, source, destination, read-only from `RW`) | `configuration.mounts` (read-only from an `ro` option) |

A mount's `readOnly` is unset when the runtime does not report its access
mode. `memoryBytes` and `cpus` are what the runtime reports, in bytes and CPUs;
`runResult.isolation.memory` and `.cpus` are the strings `run` was given.
Mount sources are host paths: not secret, but they show the host's
directory layout. The container's environment, command, arguments, and
labels are never read, so they cannot be persisted.

A container started by `run` is removed when it exits (`--rm`), so
`inspect` is for containers started some other way — or, after a `run`,
for confirming the container is gone.

```bash
swamp model method run myapp inspect --input name=restore-check --json
```

```yaml
# Assert in a workflow that the restore container ran isolated
- model: myapp
  method: inspect
  input:
    name: restore-check
# then, via CEL:
#   data.latest("myapp", "inspect-restore-check").attributes.exists
#   data.latest("myapp", "inspect-restore-check").attributes.readOnly
```

### `login`

Log into a container registry. The password is piped via `--password-stdin`
and never appears in argv, resources, or logs.

| Argument   | Type   | Required | Description |
| ---------- | ------ | -------- | ----------- |
| `server`   | string | No       | Registry server (default: Docker Hub) |
| `username` | string | Yes      | Registry username |
| `password` | string | Yes      | Password (sensitive) |

Supply the password via a vault reference or environment variable so it
never appears in plaintext in your model definition:

```bash
# From a swamp vault
swamp model method run myapp login \
  --input server=ghcr.io \
  --input username=myorg \
  --input password='${{ vault.get("registry", "ghcr-token") }}' --json

# From an environment variable
swamp model method run myapp login \
  --input server=ghcr.io \
  --input username=myorg \
  --input password='${{ env.REGISTRY_PASSWORD }}' --json
```

The `password` field is annotated with `sensitive: true`, which means
swamp automatically redacts it in logs, reports, and stored data
regardless of how the value was supplied.

Each runtime routes through its own login subcommand:

- Docker: `docker login --password-stdin`
- Podman: `podman login --password-stdin`
- Apple Containers: `container registry login --password-stdin`

### `push`

Push a locally-built image to a registry. Captures the pushed manifest
digest.

| Argument | Type   | Required | Description |
| -------- | ------ | -------- | ----------- |
| `image`  | string | Yes      | Image reference (e.g. `registry.example.com/app:v1`) |

**Examples:**

```bash
# Tag and push
docker tag myapp:latest ghcr.io/myorg/myapp:v1
swamp model method run myapp push \
  --input image=ghcr.io/myorg/myapp:v1 --json
```

Each runtime routes through its own push subcommand:

- Docker: `docker push`
- Podman: `podman push`
- Apple Containers: `container image push`

The recorded `digest` is the pushed manifest digest, the one that
`image@sha256:...` pulls. Push output also lists layer and config blob
digests, so it is not read for the first `sha256:` it contains:

- Docker: the `<tag>: digest: sha256:... size: N` line of the push output.
- Podman: the file written by `podman push --digestfile`.
- Apple Containers: the local index digest from `container image inspect`
  (`configuration.descriptor.digest`), read before and after the push. The push
  sends that index unchanged, so it is the pushed digest. No digest is recorded
  when `CONTAINER_DEFAULT_PLATFORM` is set (the push then sends a new
  single-platform index) or when the tag names a different index after the
  push than before it (another build retagged it meanwhile).

When a push succeeds without a digest from its source, `digest` is left unset
and a warning says why. It is never filled with a guess.

### `multi-platform-build`

Build for multiple platforms in a single pass, with optional push.
All three runtimes are supported.

| Argument     | Type                  | Required | Description |
| ------------ | --------------------- | -------- | ----------- |
| `context`    | string                | No       | Build context path (default: `.`) |
| `dockerfile` | string                | No       | Path to Dockerfile |
| `platforms`  | string[]              | Yes      | Target platforms |
| `tags`       | string[]              | Yes      | Image tags |
| `push`       | boolean               | No       | Push after build (default: `true`) |
| `pull`       | boolean               | No       | Always pull newer base images before building (`--pull`, default: `false`); see [Refreshing base images](#refreshing-base-images) |
| `buildArgs`  | Record<string,string> | No       | Build arguments |
| `labels`     | Record<string,string> | No       | Image labels |
| `annotations` | Record<string,string> | No      | OCI annotations (`--annotation`); see below |
| `cacheFrom`  | string[]              | No       | Cache sources (`--cache-from`) |
| `cacheTo`    | string[]              | No       | Cache destinations (`--cache-to`) |

The implementation differs by runtime:

- **Docker**: `docker buildx build --platform linux/amd64,linux/arm64 --push`
- **Podman**: `podman build --platform linux/amd64,linux/arm64 --manifest <tag>`,
  then `podman manifest push <tag>` if `push: true`
- **Apple Containers**: `container build --platform linux/amd64 --platform linux/arm64 -t <tag>`,
  then `container image push <tag>` for each tag if `push: true`.
  `cacheFrom` and `cacheTo` are rejected — `container build` has no cache
  import/export flags. Requires `container` 1.5.0 or later.

`annotations` are passed as `--annotation KEY=VALUE`:

- **Docker**: keys may carry a buildx level prefix to target part of the
  index — `index:`, `manifest:`, `manifest-descriptor:`,
  `index-descriptor:`, optionally platform-qualified
  (`manifest[linux/arm64]:`). An unprefixed key applies to each platform's
  manifest. Labels are not a substitute: they live in each platform's image
  config, not on the index that `docker buildx imagetools inspect` reads.
- **Podman**: unprefixed keys only. A prefixed key is rejected before the
  build runs.
- **Apple Containers**: not supported. Any `annotations` input is rejected.

On Docker the recorded `digest` comes from the buildx `--metadata-file`
(`containerimage.digest`). It is the manifest digest, or the index digest for
a multi-platform build, whether or not the image is pushed. It is not the local
image ID: a `push: false` build records the manifest or index digest, which
differs from the `sha256:` ID that `docker images` shows. If buildx writes no
metadata, the digest falls back to the first `sha256:` digest in the build
output.

On Podman with `push: true` the digest is the pushed index digest, read from
`podman manifest push --digestfile`. On Podman without push it is the first
`sha256:` digest in the build output. On Apple Containers with `push: true` it
is the pushed index digest, read from `container image inspect` of the first
tag, with the same exceptions as `push`. When a push succeeds without a digest,
a warning says why.

**Examples:**

```bash
# Build for amd64 + arm64 and push
swamp model method run myapp multi-platform-build \
  --input platforms='["linux/amd64","linux/arm64"]' \
  --input tags='["ghcr.io/myorg/myapp:latest"]' \
  --input push=true --json

# Push with index-level provenance annotations (Docker)
swamp model method run myapp multi-platform-build \
  --input platforms='["linux/amd64","linux/arm64"]' \
  --input tags='["ghcr.io/myorg/myapp:latest"]' \
  --input annotations='{"index:org.opencontainers.image.base.name":"docker.io/library/alpine:3.20"}' \
  --input push=true --json

# Refresh base images before a release build and push
swamp model method run myapp multi-platform-build \
  --input platforms='["linux/amd64","linux/arm64"]' \
  --input tags='["ghcr.io/myorg/myapp:latest"]' \
  --input pull=true \
  --input push=true --json

# Build without pushing (local verification)
swamp model method run myapp multi-platform-build \
  --input platforms='["linux/amd64","linux/arm64"]' \
  --input tags='["myapp:multiarch"]' \
  --input push=false --json
```

## Workflow Examples

### Build, test, push

```yaml
steps:
  - model: myapp
    method: build
    input:
      tag: myapp:${{ git.sha }}
      context: .

  - model: myapp
    method: run
    input:
      image: myapp:${{ git.sha }}
      command: ["npm", "test"]

  - model: myapp
    method: login
    input:
      server: ghcr.io
      username: myorg
      password: ${{ vault.get("registry", "ghcr-token") }}

  - model: myapp
    method: push
    input:
      image: ghcr.io/myorg/myapp:${{ git.sha }}
```

### Build, test, push (with env var credentials)

```yaml
steps:
  - model: myapp
    method: build
    input:
      tag: myapp:${{ git.sha }}
      context: .

  - model: myapp
    method: run
    input:
      image: myapp:${{ git.sha }}
      command: ["npm", "test"]

  - model: myapp
    method: login
    input:
      server: ghcr.io
      username: ${{ env.REGISTRY_USERNAME }}
      password: ${{ env.REGISTRY_PASSWORD }}

  - model: myapp
    method: push
    input:
      image: ghcr.io/myorg/myapp:${{ git.sha }}
```

### Build and export as OCI archive

```yaml
steps:
  - model: myapp
    method: build
    input:
      tag: myapp:release
      exportFormat: oci
      exportPath: ./artifacts/myapp.tar
```

### Multi-platform build and push

```yaml
steps:
  - model: myapp
    method: login
    input:
      server: ghcr.io
      username: myorg
      password: ${{ vault.get("registry", "ghcr-token") }}

  - model: myapp
    method: multi-platform-build
    input:
      platforms: ["linux/amd64", "linux/arm64"]
      tags: ["ghcr.io/myorg/myapp:latest", "ghcr.io/myorg/myapp:v1.2.3"]
      push: true
      cacheFrom: ["type=registry,ref=ghcr.io/myorg/myapp:cache"]
      cacheTo: ["type=inline"]
```

## Resources

Each method writes a named resource for workflow chaining via CEL:

| Resource Name                    | Spec                       | Key Fields |
| -------------------------------- | -------------------------- | ---------- |
| `build-<name>`                   | `buildResult`              | tag, exitCode, stdout, stderr, exportFormat, exportPath |
| `run-<name>`                     | `runResult`                | image, name, command, isolation (requested settings), exitCode, stdout, stderr |
| `inspect-<container name>`       | `inspectResult`            | name, exists, status, running, image, networkMode, networks, readOnly, privileged, autoRemove, memoryBytes, cpus, mounts |
| `login-<name>`                   | `loginResult`              | server, username, exitCode |
| `push-<name>`                    | `pushResult`               | image, digest (pushed manifest digest), exitCode, stdout, stderr |
| `multi-platform-build-<name>`    | `multiPlatformBuildResult` | platforms, tags, digest (Docker: buildx metadata file; Podman and Apple Containers push: index digest), exitCode, push |

## Security

- **Password redaction**: The `login` password field uses
  `z.meta({ sensitive: true })`, so swamp automatically redacts it in
  logs, reports, and stored data. It is piped via `--password-stdin` and
  never appears in process argv.
- **Input validation**: All user-controlled strings are guarded against
  newline and NUL byte injection at schema validation time, preventing
  CLI flag smuggling through option values.
- **No environment persisted**: `run` never records environment
  variables or `extraArgs` contents, and `inspect` reads only an
  allow-list of fields, never the container's environment, command, or
  labels.
- **Binary enum**: The `binary` field is a strict enum (`docker`, `podman`,
  `container`), preventing arbitrary command execution.

## Requirements

- One of: Docker (with BuildKit), Podman, or Apple Containers CLI.
- Docker Buildx plugin for `multi-platform-build` when using Docker
  (Podman has native multi-platform support).
- No other external dependencies.
