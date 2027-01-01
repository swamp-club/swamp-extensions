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

// Auto-generated extension model for @swamp/exe-dev/integration
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for exe.dev integration.
 *
 * A service that VMs can use without holding its credentials: exe.dev
 * adds them to each request on the way out.
 *
 * `update` applies every argument that is set except `type` and `peer`.
 * Setting `attachments` makes the list exact.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  attachIntegration,
  createIntegration,
  deleteIntegration,
  detachIntegration,
  getIntegration,
  listIntegrations,
  renameIntegration,
  syncIntegration,
  updateIntegration,
} from "./_lib/integration.ts";

const AttachmentSchema = z.string().regex(
  /^(?:vm:[^\s@]+|tag:[^\s@]+|auto:all)$/,
);

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Integration name, in lowercase. VMs reach it at https://<name>.int.exe.xyz.",
  ).optional(),
  type: z.string().regex(/^[a-z0-9-]+$/).describe(
    "Integration type, such as http-proxy, github, llm, s3, slack or reflection.",
  ).optional(),
  attachments: z.array(AttachmentSchema).describe(
    "Everything that may use it: vm:NAME, tag:NAME or auto:all. Update detaches what is not listed.",
  ).optional(),
  actAsUser: z.boolean().describe(
    "Authenticate as your GitHub user instead of the exe.dev app (github only); pushes and API calls are attributed to your GitHub account.",
  ).optional(),
  bearer: z.string().meta({ sensitive: true }).describe(
    "Bearer token that exe.dev adds to each request. Wire with a vault.get(...) expression.",
  ).optional(),
  comment: z.string().describe("Comment stored with the integration.")
    .optional(),
  endpoint: z.string().describe(
    "External Connection endpoint key (http-proxy; requires --external-connection).",
  ).optional(),
  externalConnection: z.string().describe(
    "External Connection ec_ ID or exact name (http-proxy; requires --endpoint; ambiguous names require ID).",
  ).optional(),
  fields: z.string().describe(
    "Comma-separated reflection fields to expose (email, integrations, tags, comment, default_port); 'all' exposes every field including ones added in the future; 'none' disables every field (default: all).",
  ).optional(),
  headers: z.array(z.string().min(1)).describe(
    "Headers that exe.dev adds to each request, as Name:value. Supply secret values with vault.get(...) expressions.",
  ).optional(),
  hostKeys: z.array(z.string().min(1)).describe(
    "Host keys for type ssh-key: authorized_keys or known_hosts lines, or * for any.",
  ).optional(),
  noAuth: z.boolean().describe(
    "Create an endpoint integration with no injected authentication.",
  ).optional(),
  peer: z.boolean().describe(
    "Authenticate with a generated API key scoped to the target VM; combines with --header/--bearer.",
  ).optional(),
  readonly: z.boolean().describe(
    "Restrict the integration to read access (github only); git push and write API calls are rejected.",
  ).optional(),
  repository: z.string().describe(
    "GitHub repository in owner/repo format (required for github).",
  ).optional(),
  stepUp: z.boolean().describe(
    "Require your approval before each VM may use the integration.",
  ).optional(),
  stepUpRequirePasskey: z.boolean().describe(
    "Like stepUp, but approving requires your passkey.",
  ).optional(),
  stripPrefix: z.string().describe(
    "Path prefix to strip from each request before forwarding (http-proxy only; e.g. /api/v3 makes /api/v3/users reach the target as /users).",
  ).optional(),
  target: z.string().describe("Target URL (required for http-proxy).")
    .optional(),
  options: z.record(
    z.string(),
    z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]),
  ).describe(
    "Other flags of the type, by name without dashes, such as bucket for s3.",
  ).optional(),
  secretOptions: z.record(z.string(), z.string().meta({ sensitive: true }))
    .describe(
      "Like options, for credentials such as openai-key. Every value must be a vault.get(...) expression.",
    ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const CREATE_FLAGS: FlagArg[] = [
  { arg: "actAsUser", flag: "act-as-user", kind: "bool" },
  { arg: "bearer", flag: "bearer", kind: "string", secret: true },
  { arg: "comment", flag: "comment", kind: "string" },
  { arg: "endpoint", flag: "endpoint", kind: "string" },
  { arg: "externalConnection", flag: "external-connection", kind: "string" },
  { arg: "fields", flag: "fields", kind: "string" },
  { arg: "headers", flag: "header", kind: "repeated", secret: true },
  { arg: "hostKeys", flag: "host-key", kind: "repeated" },
  { arg: "noAuth", flag: "no-auth", kind: "bool" },
  { arg: "peer", flag: "peer", kind: "bool" },
  { arg: "readonly", flag: "readonly", kind: "bool" },
  { arg: "repository", flag: "repository", kind: "string" },
  { arg: "stepUp", flag: "step-up", kind: "bool" },
  {
    arg: "stepUpRequirePasskey",
    flag: "step-up-require-passkey",
    kind: "bool",
  },
  { arg: "stripPrefix", flag: "strip-prefix", kind: "string" },
  { arg: "target", flag: "target", kind: "string" },
];

const UPDATE_FLAGS: FlagArg[] = [
  { arg: "actAsUser", flag: "act-as-user", kind: "bool" },
  { arg: "bearer", flag: "bearer", kind: "string", secret: true },
  { arg: "comment", flag: "comment", kind: "string" },
  { arg: "endpoint", flag: "endpoint", kind: "string" },
  { arg: "externalConnection", flag: "external-connection", kind: "string" },
  { arg: "fields", flag: "fields", kind: "string" },
  { arg: "headers", flag: "header", kind: "repeated", secret: true },
  { arg: "hostKeys", flag: "host-key", kind: "repeated" },
  { arg: "noAuth", flag: "no-auth", kind: "bool" },
  { arg: "readonly", flag: "readonly", kind: "bool" },
  { arg: "repository", flag: "repository", kind: "string" },
  { arg: "stepUp", flag: "step-up", kind: "bool" },
  {
    arg: "stepUpRequirePasskey",
    flag: "step-up-require-passkey",
    kind: "bool",
  },
  { arg: "stripPrefix", flag: "strip-prefix", kind: "string" },
  { arg: "target", flag: "target", kind: "string" },
];

/** Flags that options may not hold. */
const RESERVED = [
  "act-as-user",
  "attach",
  "bearer",
  "comment",
  "default",
  "endpoint",
  "external-connection",
  "fields",
  "for",
  "header",
  "host-key",
  "name",
  "no-auth",
  "peer",
  "readonly",
  "repository",
  "step-up",
  "step-up-require-passkey",
  "strip-prefix",
  "target",
  "team",
  "clear-header",
];

const StateSchema = z.object({
  "name": z.string().optional(),
  "type": z.string().optional(),
  "target": z.string().optional(),
  "comment": z.string().optional(),
  "attachments": z.array(z.string()).describe(
    "What it is attached to; @ precedes the time access lapses",
  ).optional(),
  "config_summary": z.string().optional(),
  "status": z.string().describe("active, renamed, deleted or not_found")
    .optional(),
  "renamedTo": z.string().optional(),
  "deletedAt": z.string().optional(),
}).passthrough();

/** Swamp extension model for exe.dev integration. Registered at `@swamp/exe-dev/integration`. */
export const model = {
  type: "@swamp/exe-dev/integration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.27.2",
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
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "The integration, with its secrets masked",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Add the integration and attach it. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        createIntegration(context, CREATE_FLAGS, RESERVED),
    },
    update: {
      description:
        "Apply the settings and attachments. Attachments not listed are removed",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        updateIntegration(context, UPDATE_FLAGS, RESERVED),
    },
    get: {
      description:
        "Read an integration and store it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "integration name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getIntegration(context, args),
    },
    sync: {
      description:
        "Refresh the stored integration, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncIntegration(context),
    },
    list: {
      description: "Store every personal integration",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listIntegrations(context),
    },
    rename: {
      description: "Rename an integration",
      arguments: z.object({
        name: z.string().describe(
          "integration name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("The new name."),
      }),
      execute: (args: any, context: any) => renameIntegration(context, args),
    },
    delete: {
      description: "Remove an integration; VMs lose access to it at once",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "integration name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteIntegration(context, args),
    },
    attach: {
      description:
        "Let a VM, a tag or every VM use an integration, for good or for a time",
      arguments: z.object({
        name: z.string().describe(
          "Integration name; defaults to the name global argument.",
        ).optional(),
        to: AttachmentSchema.describe("vm:NAME, tag:NAME or auto:all."),
        duration: z.string().describe("How long access lasts, such as 2h.")
          .optional(),
        until: z.string().describe(
          "When access ends, such as 2027-01-31T20:00:00Z.",
        ).optional(),
      }),
      execute: (args: any, context: any) => attachIntegration(context, args),
    },
    detach: {
      description: "Take an integration away from a VM, a tag or every VM",
      arguments: z.object({
        name: z.string().describe(
          "Integration name; defaults to the name global argument.",
        ).optional(),
        from: AttachmentSchema.describe("vm:NAME, tag:NAME or auto:all."),
      }),
      execute: (args: any, context: any) => detachIntegration(context, args),
    },
  },
};
