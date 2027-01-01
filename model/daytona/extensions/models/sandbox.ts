// Copyright (C) 2027 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/daytona/sandbox
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Daytona sandboxes.
 *
 * An isolated Linux virtual machine. Every method that takes `name` can act
 * on any sandbox of the project; without it they act on the one in the global
 * arguments.
 *
 * When its timeout is up, or after `pause`, a persistent sandbox is saved.
 * `exec`, `upload`, `download` and `snapshot` start it when they need it.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { execInSandbox } from "./_lib/command.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";
import {
  captureImage,
  closePort,
  createSandbox,
  deleteSandbox,
  exposePort,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  restSandbox,
  setLabels,
  setLifecycle,
  setSecrets,
  snapshotSandbox,
  startSandbox,
  syncSandbox,
  updateNetwork,
} from "./_lib/sandbox.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  name: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe(
    "Name of the sandbox, unique in the project. Needed by create.",
  ).optional(),
  snapshot: z.string().min(1).describe(
    "Name or ID of a snapshot to start from. The image, size, variables and network rules then come from the snapshot and cannot be set.",
  ).optional(),
  cores_max: z.number().describe(
    "Maximum CPU, in cores (1 core = 2 vCPUs): the size the sandbox boots at. A positive multiple of 0.5, up to 64 cores and your organization's plan limit. Defaults to 16 cores, or to `cpu` rounded up to a multiple of 0.5 when that is larger, within the same limits.",
  ).optional(),
  cpu: z.number().describe("Reserved CPU, in cores (1 core = 2 vCPUs).")
    .optional(),
  cpu_arch: z.string().describe(
    "The CPU architecture the sandbox requires. Omit it to use the region default — unless the image was imported from Daytona v0 and `cpu_type` is omitted too, in which case the architecture that image was imported for is used.",
  ).optional(),
  cpu_type: z.string().describe("Preferred CPU type.").optional(),
  create_timeout_seconds: z.number().int().describe(
    "Seconds allowed for the sandbox to start, waiting for free capacity included. The default here is 300; -1 uses the longest that Daytona allows.",
  ).default(300),
  disk_max_mib: z.number().int().describe(
    "Per-sandbox disk limit in MiB, up to the most disk a sandbox can have and your organization's plan limit. Defaults to 256 GiB (262144 MiB), or to `disk_mib` when that is larger, within the same limits; when restoring a snapshot, it must equal the captured disk size or be absent.",
  ).optional(),
  disk_mib: z.number().int().describe("Writable disk size in MiB.").optional(),
  env: z.record(z.string(), z.string()).describe(
    "Environment variables of the sandbox. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  ).optional(),
  identity: z.strictObject({
    aws_role: z.strictObject({
      allowed_domains: z.array(z.string()).min(1).max(50).describe(
        "The AWS hosts whose requests are signed: 1 to 50 hostnames or `*.` wildcards below a public suffix. List only the hosts the sandbox needs, such as `*.s3.us-east-1.amazonaws.com`. `*` is not accepted.",
      ),
      role_arn: z.string().min(1).max(2048).describe(
        "The ARN of an IAM role in the `aws` partition, at most 2048 characters. Its trust policy must allow `sts:AssumeRoleWithWebIdentity` for the organization's Daytona identity provider with the audience `daytona:aws-egress`, and should match the token's subject to the project with `StringLike` (`org:<org_id>:project:<project_id>:*`); without that, sandboxes of every project of the organization can use the role.",
      ),
    }).describe(
      "The IAM role whose temporary credentials sign the sandbox's AWS requests. Omit it for none.",
    ).optional(),
    fetch: z.strictObject({
      audiences: z.array(z.strictObject({
        alg: z.enum(["ES256", "ML-DSA-65"]).describe(
          "The token's signing algorithm.",
        ).optional(),
        audience: z.string().min(1).max(512).describe(
          "The token's audience (`aud`): 1 to 512 bytes, no control characters, not starting with `daytona:`.",
        ),
      })).min(1).max(5).describe(
        "The audiences the sandbox may fetch a token for: 1 to 5, each listed once.",
      ),
      aws_session_tags: z.strictObject({
        transitive_tag_keys: z.array(z.string()).max(5).describe(
          "Keys from `claim_labels` whose tags pass on when the session assumes another role (`transitive_tag_keys`). No token is issued while one of these labels is missing or is not a tag value: in a role chain AWS lets the caller set any tag key not passed on, so the sandbox's source answers an error instead.",
        ).optional(),
      }).describe(
        "AWS session tags from the ES256 tokens' `labels` claim. Omit it for none. Refused when no audience is ES256.",
      ).optional(),
      claim_labels: z.array(z.string()).max(5).describe(
        "Up to 5 sandbox label keys whose current values the tokens carry in their `labels` claim.",
      ).optional(),
      expiration_seconds: z.number().int().min(60).max(900).describe(
        "The tokens' lifetime in seconds, 60 to 900.",
      ).optional(),
      hop_limit: z.number().int().min(1).max(64).describe(
        "How many routing hops inside the sandbox a session response may travel, 1 to 64, as AWS IMDSv2's hop limit. 1 stops a caller whose traffic the sandbox's kernel forwards, such as a container on a Docker bridge; 2 lets it through. A container whose network a userspace process in the sandbox proxies (rootless Docker, Podman) is not stopped.",
      ).optional(),
      sub_template: z.string().min(1).max(256).describe(
        "A template for the tokens' `sub`, which is otherwise `org:<org_id>:project:<project_id>:sandbox:<sandbox_id>`. At most 256 bytes, starting with `org:{org_id}:project:{project_id}:`, printable ASCII outside its placeholders `{org_id}`, `{project_id}`, `{sandbox_id}` and `{labels.<key>}` (a key in `claim_labels`), each used at most once.",
      ).optional(),
    }).describe("The identity token fetch endpoint. Omit it for none.")
      .optional(),
  }).describe(
    "The sandbox's identity token fetch endpoint (`fetch`). Requires permission to read the project's secrets when set.",
  ).optional(),
  identity_tokens: z.array(z.strictObject({
    alg: z.enum(["ES256", "ML-DSA-65"]).describe(
      "The token's signing algorithm.",
    ).optional(),
    allowed_domains: z.array(z.string()).min(1).max(50).describe(
      "The hosts the token may be sent to: 1 to 50 hostnames or `*.` wildcards below a public suffix. `*` is not accepted.",
    ),
    audience: z.string().min(1).max(512).describe(
      "The token's audience (`aud`): 1 to 512 bytes, no control characters, not starting with `daytona:`.",
    ),
    aws_session_tags: z.strictObject({
      transitive_tag_keys: z.array(z.string()).max(5).describe(
        "Keys from `claim_labels` whose tags pass on when the session assumes another role (`transitive_tag_keys`). No token is issued while one of these labels is missing or is not a tag value: in a role chain AWS lets the caller set any tag key not passed on, so the sandbox's source answers an error instead.",
      ).optional(),
    }).describe(
      "AWS session tags from the token's `labels` claim. Omit it for none. Refused on an ML-DSA-65 binding.",
    ).optional(),
    claim_labels: z.array(z.string()).max(5).describe(
      "Up to 5 sandbox label keys whose current values the token carries in its `labels` claim.",
    ).optional(),
    expiration_seconds: z.number().int().min(300).max(3600).describe(
      "The token's lifetime in seconds, 300 to 3600.",
    ).optional(),
    header: z.string().min(1).max(64).regex(
      new RegExp("^[!#$%&'*+.^_`|~0-9A-Za-z-]+$"),
    ).describe(
      "A request header the token is also sent in, replacing the header the sandbox sent.",
    ).optional(),
    name: z.string().min(1).max(256).regex(
      new RegExp("^[A-Za-z_][A-Za-z0-9_]*$"),
    ).describe(
      "The guest environment variable that holds the placeholder: a letter or underscore, then letters, digits and underscores, at most 256 characters, not starting with a platform-reserved prefix such as `DAYTONA_`. Unique within the sandbox, and not one of its secret or `env` variables.",
    ),
    prefix: z.string().max(64).regex(new RegExp("^[ -~]*$")).describe(
      "Printable ASCII sent before the token in `header`, such as `Bearer `. Requires `header`.",
    ).optional(),
    sub_template: z.string().min(1).max(256).describe(
      "A template for the token's `sub`, which is otherwise `org:<org_id>:project:<project_id>:sandbox:<sandbox_id>`. At most 256 bytes, starting with `org:{org_id}:project:{project_id}:`, printable ASCII outside its placeholders `{org_id}`, `{project_id}`, `{sandbox_id}` and `{labels.<key>}` (a key in `claim_labels`), each used at most once.",
    ).optional(),
  })).max(5).describe(
    "Identity token bindings: each puts a placeholder in an environment variable of the sandbox, which a request to one of the binding's `allowed_domains` carries replaced by a short-lived identity token. Requires permission to read the project's secrets.",
  ).optional(),
  image: z.string().describe(
    "Name of an image in your Daytona project, or its ID. Daytona's own default image without it.",
  ).optional(),
  kvm: z.boolean().describe(
    "Whether the sandbox can run virtual machines of its own. Needs persistent: false, no volumes, secrets or network_policy, and an organization that has this enabled.",
  ).optional(),
  labels: z.record(z.string(), z.string()).describe(
    "Labels of your own, to find the sandbox by.",
  ).optional(),
  lifecycle_policy: z.strictObject({
    idle_expiry_seconds: z.number().int().min(-1).max(2147483647).describe(
      "Idle seconds before the idle action runs. A value below 60 is raised to 60; use `-1` to clear the idle expiry.",
    ).optional(),
    on_idle_timeout: z.enum(["stop", "pause", "delete"]).describe(
      "Action to run when the idle expiry elapses.",
    ).optional(),
    on_timeout: z.enum(["stop", "pause", "delete"]).describe(
      "Action to run when the timeout expires.",
    ).optional(),
    timeout_seconds: z.number().int().min(1).max(2147483647).describe(
      "Seconds before the timeout action runs. Supplying a value restarts the countdown.",
    ).optional(),
    wake_on_request: z.boolean().describe(
      "Whether incoming traffic resumes a stopped persistent Linux sandbox.",
    ).optional(),
  }).describe(
    "When the sandbox is paused, stopped or deleted by itself. Without a timeout, Daytona's default applies: 300 seconds, unless your project has another.",
  ).optional(),
  memory_max_mib: z.number().int().describe(
    "Per-sandbox memory limit in MiB. Defaults to the most memory a sandbox can have.",
  ).optional(),
  memory_mib: z.number().int().describe("Reserved memory in MiB.").optional(),
  network_policy: z.strictObject({
    allow_cidrs: z.array(z.string()).describe(
      "IPv4 addresses and network-aligned CIDR ranges allowed by the policy. Host bits in a CIDR are rejected; bare IPv4 addresses are accepted. Duplicates are removed in input order. Defaults to an empty list. A non-empty list requires `block_all: true` or non-null `allow_domains`; otherwise it has no effect and is rejected with `400 BAD_REQUEST`.",
    ).optional(),
    allow_domains: z.array(z.string()).describe(
      "ASCII hostnames (at least two LDH labels) or leading `*.` wildcards, lowercased, with one trailing dot removed and duplicates removed in input order. Null means domain filtering is not configured; a non-null list implies `block_all: true` when that field is omitted or null.",
    ).optional(),
    block_all: z.boolean().describe(
      "Default-deny toggle. With a non-null `allow_domains`, omitted or null normalizes to `true`, and an explicit `false` is rejected with `400 NETWORK_POLICY_DOMAINS_REQUIRE_BLOCK_ALL`. With `outbound_proxy.transparent_tcp`, omitted or null normalizes to `true` too, and an explicit `false` is rejected with `400 BAD_REQUEST`. Otherwise, omitted or null normalizes to `false`.",
    ).optional(),
    outbound_proxy: z.strictObject({
      // swamp-quality-ignore credentials-sensitive-field: the name of a secret
      credentials_secret: z.string().describe(
        "Name of a project secret whose value is `username:password`, sent to the proxy as HTTP basic proxy authorization. The value never enters the sandbox. The secret's `allowed_domains` must include the proxy host; an IP address host requires `[\"*\"]`. Naming a secret requires permission to read the project's secrets, except when a policy update keeps the secret and `url` the current policy already has.",
      ).optional(),
      identity: z.boolean().describe(
        "Sends the sandbox's identity token to the proxy on every `CONNECT`, in the `Daytona-Identity-Token` header, with the proxy URL's origin as the token's audience. Requires an `https` proxy and permission to read the project's secrets, except when a policy update keeps `identity` and the `url` the current policy already has. Defaults to `false`.",
      ).optional(),
      transparent_tcp: z.boolean().describe(
        "Sends every outbound TCP connection of the sandbox through the proxy, not only HTTP and HTTPS, so SSH, Git over SSH and database clients work without a proxy setting. macOS sandboxes only. Defaults to `false`. The proxy receives `CONNECT` with the hostname and port the client asked for. Everything the proxy can't carry is blocked, including UDP. DNS lookups in the sandbox return stand-in addresses, and the proxy resolves the real ones.",
      ).optional(),
      url: z.string().describe(
        "The proxy URL: `http://` or `https://`, a host, and an optional port (default 80 for `http`, 443 for `https`). It must not contain credentials, a path other than `/`, a query, or a fragment. A host that is an IP address in a private or reserved range is rejected. `https` is required when `credentials_secret` is set.",
      ),
    }).describe(
      "Sends the sandbox's web egress through this HTTP or HTTPS forward proxy. Omitted or null means egress is not proxied. Combines with every other rule in the policy; destinations inside `allow_cidrs` are still reached directly. With `transparent_tcp` it can't be combined with `allow_domains`, `allow_cidrs` or `passthrough_domains`.",
    ).optional(),
    passthrough_domains: z.array(z.string()).describe(
      "Domain entries from `allow_domains` whose TCP 443 connections are relayed by SNI without TLS termination. Each entry must also appear in `allow_domains`; a `*.` entry matches subdomains only, as it does there. Omitted or empty means every allowed domain is terminated.",
    ).optional(),
  }).describe("What the sandbox can reach. Everything, without it.").optional(),
  persistent: z.boolean().describe(
    "Whether the sandbox can be paused, stopped and forked, and outlives its timeout. On by default here. Cannot be changed later. A sandbox from a snapshot takes it from there.",
  ).default(true),
  ports: z.array(
    z.strictObject({
      port: z.number().int().min(0).describe("The sandbox TCP or UDP port."),
      proto: z.string().describe("The transport protocol. Defaults to `tcp`.")
        .optional(),
    }),
  ).describe("Ports exposed when the sandbox starts.").optional(),
  region_id: z.string().describe(
    "Region to create the sandbox in. Your project's default without it.",
  ).optional(),
  secrets: z.array(
    z.union([
      z.string(),
      z.strictObject({
        env: z.string().describe(
          "The environment variable the secret is injected under. Defaults to the secret name.",
        ).optional(),
        name: z.string().describe("The secret name."),
      }),
    ]),
  ).describe(
    "Secrets of your Daytona project to attach, each by its name, or with the variable to put it in. The sandbox sees only a placeholder. set_secrets changes them later.",
  ).optional(),
  spot: z.boolean().describe(
    "Whether to use discounted interruptible capacity. Defaults to `false`.",
  ).optional(),
  user: z.string().describe("Default operating-system user.").optional(),
  volumes: z.array(z.strictObject({
    mount_path: z.string().describe(
      "The absolute path inside the sandbox, with no `..`. It is normalized (repeated slashes, `.` components and a trailing slash removed) and may not be `/` or be on or beneath a system directory: `/bin`, `/boot`, `/dev`, `/etc`, `/lib`, `/lib32`, `/lib64`, `/mnt/scratch`, `/overlay`, `/proc`, `/sbin`, `/sys` or `/usr`. It may not be equal to or beneath another mount's `mount_path`.",
    ),
    read_only: z.boolean().describe(
      "Mount without write access. Supported only for bucket volumes.",
    ).optional(),
    subpath: z.string().describe(
      "Mount only this subtree: a subdirectory for a disk volume, a key prefix under the volume's own prefix for a bucket volume. A relative path with no empty or `..` segments and no control characters.",
    ).optional(),
    volume: z.string().describe(
      "The volume name or a `vol_` id. A sandbox can mount a volume once.",
    ),
  })).describe(
    "Volumes to mount, at most one mount each. A sandbox with a volume cannot be paused, forked or saved as a snapshot, and is stopped when its time is up. Cannot be changed later.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A sandbox",
    schema: z.looseObject({
      ca_certificate_fingerprints: z.array(z.string()).nullish(),
      class: z.string().nullish(),
      cores_max: z.number().nullish(),
      cpu: z.number().nullish(),
      create_timeout_at: z.string().nullish(),
      created_at: z.string().nullish(),
      data_policy: z.string().nullish(),
      deleted_at: z.string().nullish(),
      desktop: z.looseObject({
        environment: z.string().nullish(),
        resolution: z.looseObject({
          height: z.number().nullish(),
          width: z.number().nullish(),
        }).nullish(),
      }).nullish(),
      disk_max_mib: z.number().nullish(),
      disk_mib: z.number().nullish(),
      error: z.string().nullish(),
      forked_from: z.string().nullish(),
      gpu_count: z.number().nullish(),
      gpu_type: z.unknown().nullish(),
      id: z.string().nullish(),
      image: z.looseObject({
        id: z.string().nullish(),
        name: z.string().nullish(),
      }).nullish(),
      image_build_id: z.string().nullish(),
      image_ref: z.string().nullish(),
      imported_from: z.looseObject({
        id: z.string().nullish(),
        platform: z.string().nullish(),
      }).nullish(),
      kvm: z.boolean().nullish(),
      labels: z.record(z.string(), z.unknown()).nullish(),
      last_activity_at: z.string().nullish(),
      last_error: z.string().nullish(),
      lifecycle_policy: z.looseObject({
        idle_expiry_seconds: z.number().nullish(),
        idle_timeout_at: z.string().nullish(),
        last_activity_at: z.string().nullish(),
        last_activity_source: z.string().nullish(),
        on_idle_timeout: z.string().nullish(),
        on_timeout: z.string().nullish(),
        timeout_at: z.string().nullish(),
        timeout_seconds: z.number().nullish(),
        wake_on_request: z.boolean().nullish(),
      }).nullish(),
      mac_boot_mode: z.string().nullish(),
      memory_max_mib: z.number().nullish(),
      memory_mib: z.number().nullish(),
      name: z.string().nullish(),
      persistent: z.boolean().nullish(),
      port_map: z.array(
        z.looseObject({
          host_port: z.number().nullish(),
          proto: z.string().nullish(),
          vm_port: z.number().nullish(),
        }),
      ).nullish(),
      region_id: z.string().nullish(),
      requested_region_id: z.string().nullish(),
      reservation_id: z.string().nullish(),
      snapshot: z.looseObject({
        id: z.string().nullish(),
        name: z.string().nullish(),
      }).nullish(),
      spot: z.boolean().nullish(),
      spot_evicted_at: z.string().nullish(),
      ssh_gateway_host: z.string().nullish(),
      ssh_gateway_port: z.number().nullish(),
      start_pending: z.boolean().nullish(),
      start_timeout_at: z.string().nullish(),
      started_at: z.string().nullish(),
      status: z.string().nullish(),
      stopped_at: z.string().nullish(),
      toolbox_proxy_url: z.string().nullish(),
      updated_at: z.string().nullish(),
      user: z.string().nullish(),
      version: z.number().nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  exec: {
    description: "The last command run in the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      sandboxId: z.string(),
      exitCode: z.number(),
      stdout: z.string(),
      stderr: z.string(),
      truncated: z.boolean(),
      timedOut: z.boolean(),
      startedAt: z.string(),
      durationMs: z.number(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  file: {
    description: "The last file copied to or from the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      direction: z.enum(["upload", "download"]),
      source: z.string(),
      destination: z.string(),
      size: z.number(),
      sha256: z.string(),
      copiedAt: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  port: {
    description: "A port with a web address",
    schema: z.looseObject({
      created_at: z.string().nullish(),
      port: z.number().nullish(),
      public: z.boolean().nullish(),
      url: z.string().nullish(),
      sandbox: z.string(),
      sandboxId: z.string(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  snapshot: {
    description: "The last snapshot taken of the sandbox",
    schema: z.looseObject({
      bytes: z.number().nullish(),
      class: z.string().nullish(),
      created_at: z.string().nullish(),
      disk_bytes: z.number().nullish(),
      error: z.string().nullish(),
      id: z.string().nullish(),
      kind: z.string().nullish(),
      memory_bytes: z.number().nullish(),
      name: z.string().nullish(),
      region_id: z.string().nullish(),
      region_ids: z.array(z.string()).nullish(),
      sandbox_id: z.string().nullish(),
      status: z.string().nullish(),
      updated_at: z.string().nullish(),
      sandbox: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  image: {
    description: "The last image made of the sandbox",
    schema: z.looseObject({
      anonymous: z.boolean().nullish(),
      base_image: z.string().nullish(),
      billed_bytes: z.number().nullish(),
      build_started_at: z.string().nullish(),
      bytes: z.number().nullish(),
      class: z.string().nullish(),
      created_at: z.string().nullish(),
      default: z.boolean().nullish(),
      deprecated: z.boolean().nullish(),
      disk_mib: z.number().nullish(),
      disk_sizes: z.array(
        z.looseObject({
          disk_mib: z.number().nullish(),
          error: z.string().nullish(),
          status: z.string().nullish(),
        }),
      ).nullish(),
      error: z.string().nullish(),
      expires_at: z.string().nullish(),
      format_outdated: z.boolean().nullish(),
      format_version: z.number().nullish(),
      id: z.string().nullish(),
      imported_from: z.looseObject({
        id: z.string().nullish(),
        platform: z.string().nullish(),
      }).nullish(),
      last_build: z.looseObject({
        billable: z.boolean().nullish(),
        cause: z.string().nullish(),
        charge_status: z.string().nullish(),
        cpu: z.number().nullish(),
        created_at: z.string().nullish(),
        duration_seconds: z.number().nullish(),
        ended_at: z.string().nullish(),
        error: z.string().nullish(),
        id: z.string().nullish(),
        image_id: z.string().nullish(),
        memory_mib: z.number().nullish(),
        region_id: z.string().nullish(),
        started_at: z.string().nullish(),
        status: z.string().nullish(),
        updated_at: z.string().nullish(),
      }).nullish(),
      layer_count: z.number().nullish(),
      name: z.string().nullish(),
      origin: z.string().nullish(),
      platform: z.boolean().nullish(),
      queue_wait_seconds: z.number().nullish(),
      region_id: z.string().nullish(),
      region_ids: z.array(z.string()).nullish(),
      retention: z.string().nullish(),
      source: z.unknown().nullish(),
      status: z.string().nullish(),
      updated_at: z.string().nullish(),
      sandbox: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  secrets: {
    description:
      "The secrets attached to the sandbox by set_secrets, without the values",
    schema: z.looseObject({
      applied_revision: z.number().nullish(),
      bindings: z.array(
        z.looseObject({
          env: z.string().nullish(),
          name: z.string().nullish(),
        }),
      ).nullish(),
      capture_status: z.string().nullish(),
      capture_unresolved_count: z.number().nullish(),
      desired_revision: z.number().nullish(),
      error: z.string().nullish(),
      secrets: z.array(z.string()).nullish(),
      status: z.string().nullish(),
      sandbox: z.string(),
      sandboxId: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** What is sent to Daytona. */
const CREATE_SETTINGS = [
  "cores_max",
  "cpu",
  "cpu_arch",
  "cpu_type",
  "create_timeout_seconds",
  "disk_max_mib",
  "disk_mib",
  "env",
  "identity",
  "identity_tokens",
  "image",
  "kvm",
  "labels",
  "lifecycle_policy",
  "memory_max_mib",
  "memory_mib",
  "network_policy",
  "persistent",
  "ports",
  "region_id",
  "secrets",
  "spot",
  "user",
  "volumes",
];
const SNAPSHOT_SETTINGS = [
  "create_timeout_seconds",
  "labels",
  "lifecycle_policy",
  "ports",
  "region_id",
];
const LIFECYCLE_SETTINGS = [
  "idle_expiry_seconds",
  "on_idle_timeout",
  "on_timeout",
  "timeout_seconds",
  "wake_on_request",
];

/** Swamp extension model for Daytona sandbox. Registered at `@swamp/daytona/sandbox`. */
export const model = {
  type: "@swamp/daytona/sandbox",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.30.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.31.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: RESOURCES,
  methods: {
    create: {
      description:
        "Create the sandbox and wait until it runs. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        createSandbox(context, CREATE_SETTINGS, SNAPSHOT_SETTINGS),
    },
    get: {
      description:
        "Read a sandbox and store it, without starting it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getSandbox(context, args),
    },
    sync: {
      description:
        "Refresh the stored sandbox, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncSandbox(context),
    },
    list: {
      description: "Store every sandbox of the project",
      arguments: z.object({
        status: z.enum(["running", "paused", "stopped", "failed"]).describe(
          "Only sandboxes in this state.",
        ).optional(),
        withLabels: z.record(z.string(), z.string()).describe(
          "Only sandboxes with all of these labels.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSandboxes(context, args),
    },
    delete: {
      description: "Delete a sandbox with its files. Its snapshots are kept",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteSandbox(context, args),
    },
    exec: {
      description:
        "Run a shell command in a sandbox and store its output, starting the sandbox if it is paused or stopped",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        command: z.string().min(1).describe(
          "Command for sh. Pass secrets in commandEnv.",
        ),
        cwd: z.string().describe(
          "Directory to run in; defaults to the user's home directory.",
        ).optional(),
        commandEnv: z.record(z.string(), z.string()).meta({ sensitive: true })
          .describe(
            "Environment variables for this command. Supply secret values with vault.get(...) expressions.",
          ).optional(),
        runAs: z.string().min(1).describe(
          "User to run as; defaults to the sandbox's, which is root in Daytona's own image.",
        ).optional(),
        okExitCodes: z.union([z.array(z.number().int()), z.literal("any")])
          .default([0]).describe(
            "Exit codes that do not fail the method, or any.",
          ),
        timeoutSeconds: z.number().positive().max(86400).default(600).describe(
          "When to kill the command. The sandbox gets more time while it runs, as far as your plan allows.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
        maxOutputBytes: z.number().int().positive().max(8388608).default(
          1048576,
        ).describe("Output kept, for stdout and stderr each."),
      }),
      execute: (args: any, context: any) => execInSandbox(context, args),
    },
    upload: {
      description:
        "Copy a local file to a sandbox, replacing the destination once complete",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().startsWith("/").describe(
          "Absolute file path in the sandbox. Directories are created.",
        ),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe(
          "Octal file mode, e.g. 755, set after the copy. Without it a replaced file keeps its mode.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => uploadFile(context, args),
    },
    download: {
      description:
        "Copy a file from a sandbox to a local file, replacing it once complete",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        source: z.string().startsWith("/").describe(
          "Absolute file path in the sandbox, at most 100MB.",
        ),
        destination: z.string().min(1).describe(
          "Local file path; its directory must exist.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => downloadFile(context, args),
    },
    pause: {
      description:
        "Save a persistent sandbox with its memory and running programs, which ends compute charges",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => restSandbox(context, args, "pause"),
    },
    stop: {
      description:
        "Shut a persistent sandbox down, which keeps its files but ends its programs",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => restSandbox(context, args, "stop"),
    },
    start: {
      description:
        "Start a stopped sandbox, or resume a paused one with its programs",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => startSandbox(context, args),
    },
    set_lifecycle: {
      description:
        "Change when a sandbox is paused, stopped or deleted by itself. What is not given stays as it is",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        idle_expiry_seconds: z.number().int().min(-1).max(2147483647).describe(
          "Idle seconds before the idle action runs. A value below 60 is raised to 60; use `-1` to clear the idle expiry.",
        ).optional(),
        on_idle_timeout: z.enum(["stop", "pause", "delete"]).describe(
          "Action to run when the idle expiry elapses.",
        ).optional(),
        on_timeout: z.enum(["stop", "pause", "delete"]).describe(
          "Action to run when the timeout expires.",
        ).optional(),
        timeout_seconds: z.number().int().min(1).max(2147483647).describe(
          "Seconds before the timeout action runs. Supplying a value restarts the countdown.",
        ).optional(),
        wake_on_request: z.boolean().describe(
          "Whether incoming traffic resumes a stopped persistent Linux sandbox.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        setLifecycle(context, args, LIFECYCLE_SETTINGS),
    },
    set_labels: {
      description: "Replace all labels of a sandbox",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        labels: z.record(z.string(), z.string()).describe(
          "The new labels; defaults to the labels global argument. {} removes all.",
        ),
      }),
      execute: (args: any, context: any) => setLabels(context, args),
    },
    update_network: {
      description:
        "Replace the network rules of the sandbox with network_policy in the global arguments",
      arguments: z.object({}),
      execute: (_args: any, context: any) => updateNetwork(context),
    },
    set_secrets: {
      description:
        "Replace the secrets that are attached to a sandbox. Programs started from then on have them",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        secrets: z.array(
          z.union([
            z.string(),
            z.strictObject({
              env: z.string().describe(
                "The environment variable the secret is injected under. Defaults to the secret name.",
              ).optional(),
              name: z.string().describe("The secret name."),
            }),
          ]),
        ).describe(
          "All secrets to attach, by name or as { name, env }; defaults to the secrets global argument. [] removes all.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(60).describe(
          "How long, in seconds, to wait for a running sandbox to take the change.",
        ),
      }),
      execute: (args: any, context: any) => setSecrets(context, args),
    },
    expose_port: {
      description: "Give a port of a sandbox a web address, and store it",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        port: z.number().int().min(1).max(65535).describe(
          "Port in the sandbox.",
        ),
        public: z.boolean().default(false).describe(
          "Let anyone who has the address open it. Without this, a request needs a credential of the sandbox.",
        ),
      }),
      execute: (args: any, context: any) => exposePort(context, args),
    },
    close_port: {
      description: "Take the web address of a port away",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        port: z.number().int().min(1).max(65535).describe(
          "Port in the sandbox.",
        ),
      }),
      execute: (args: any, context: any) => closePort(context, args),
    },
    snapshot: {
      description:
        "Save a sandbox as a snapshot that others can start from, memory and running programs included. The sandbox goes on running, and is started first if it is not",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        snapshotName: z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe(
          "Name for the snapshot, unique in the project.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => snapshotSandbox(context, args),
    },
    capture_image: {
      description:
        "Save the files of a sandbox as an image that others can start from, without its memory and programs. The sandbox goes on running, and is started first if it is not. Avoid it on a sandbox with a volume",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        imageName: z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/)
          .describe("Name for the image, unique in the project."),
        waitSeconds: z.number().min(0).max(3600).default(600).describe(
          "How long, in seconds, to wait for the image to be ready. This can take a minute.",
        ),
      }),
      execute: (args: any, context: any) => captureImage(context, args),
    },
    fork: {
      description:
        "Start a copy of a persistent sandbox, with its files, programs, timeouts, labels and network rules. The copy of a paused or stopped one is paused or stopped too",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name or Daytona ID; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("Name for the new sandbox."),
        memory: z.boolean().default(true).describe(
          "Also copy the memory and running programs. false copies only the files.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for the sandbox to get ready.",
        ),
      }),
      execute: (args: any, context: any) => forkSandbox(context, args),
    },
  },
};
