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

// Auto-generated extension model for @swamp/exe-dev/share
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for who can reach an exe.dev VM.
 *
 * Web visibility, the port behind the VM's web address, and the people
 * and team it is shared with. A VM always has these settings: `create`
 * and `update` both apply the global arguments that are set.
 *
 * Setting `users` makes the list exact: anyone not in it loses access.
 * `delete` makes the VM private and takes back every share and link.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  addShareLink,
  applyShare,
  deleteShare,
  getShare,
  removeShareLinks,
  setReceiveEmail,
  syncShare,
} from "./_lib/share.ts";

const GlobalArgsSchema = z.object({
  vm: z.string().describe("Name of the VM whose sharing this manages.")
    .optional(),
  visibility: z.enum(["public", "private"]).describe(
    "public lets anyone open the VM's web address; private requires a login.",
  ).optional(),
  port: z.number().int().min(1).max(65535).describe(
    "Port on the VM that its web address forwards to.",
  ).optional(),
  users: z.array(z.object({
    email: z.string().min(3),
    level: z.enum(["web", "root"]).default("web").describe(
      "web opens the web address; root also grants a root shell.",
    ),
  })).describe(
    "Everyone the VM is shared with. People not listed lose access. exe.dev emails people who are added.",
  ).optional(),
  team: z.enum(["none", "web", "root"]).describe(
    "Access for everyone on your team.",
  ).optional(),
  message: z.string().describe("Message to people who are added.").optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const StateSchema = z.object({
  "vm_name": z.string().optional(),
  "status": z.string().describe(
    "Whether the VM's web port is public or requires a login.",
  ).optional(),
  "port": z.number().describe(
    "The port inside the VM that the web URL forwards to.",
  ).optional(),
  "url": z.string().optional(),
  "users": z.array(
    z.object({
      "email": z.string().optional(),
      "status": z.string().describe(
        '"pending" until the recipient has an account.',
      ).optional(),
      "invited_at": z.string().describe('RFC 3339, or "" when unknown.')
        .optional(),
      "share_level": z.string().describe('"root" also grants shell access.')
        .optional(),
    }).passthrough(),
  ).optional(),
  "links": z.array(
    z.object({
      "created_at": z.string().describe('RFC 3339, or "" when unknown.')
        .optional(),
      "use_count": z.number().optional(),
      "last_used_at": z.string().nullable().describe(
        "RFC 3339; null until first use.",
      ).optional(),
    }).passthrough(),
  ).optional(),
  "teams": z.array(
    z.object({
      "team_id": z.string().optional(),
      "team_name": z.string().optional(),
    }).passthrough(),
  ).optional(),
  "team_access": z.boolean().describe("team_ssh && team_shelley.").optional(),
  "team_ssh": z.boolean().optional(),
  "team_shelley": z.boolean().optional(),
  "support_has_root": z.boolean().describe(
    "Present, and true, when exe.dev support has root access.",
  ).optional(),
  "forward_access_token": z.boolean().describe(
    "Present, and true, when the proxy forwards the SSO access token.",
  ).optional(),
  "sso": z.object({
    "active": z.boolean().optional(),
    "issuer": z.string().describe("The identity provider, while active.")
      .optional(),
    "claim": z.object({
      "name": z.string().optional(),
      "value": z.string().optional(),
    }).passthrough().optional(),
  }).passthrough().describe("Present when the VM has an SSO share.").optional(),
  "deletedAt": z.string().optional(),
}).passthrough();

/** Swamp extension model for who can reach an exe.dev VM. Registered at `@swamp/exe-dev/share`. */
export const model = {
  type: "@swamp/exe-dev/share",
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
      description: "Who can reach the VM, without link tokens",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    link: {
      description: "The last share link created",
      schema: z.object({
        vm_name: z.string(),
        token: z.string().meta({ sensitive: true }),
        url: z.string().meta({ sensitive: true }),
      }),
      lifetime: "infinite",
      garbageCollection: 10,
    },
    email: {
      description: "Inbound email settings",
      schema: z.object({
        "vm_name": z.string().optional(),
        "email_enabled": z.boolean().optional(),
        "email_address": z.string().optional(),
        "reply_policy": z.string().describe("Who the VM may reply to.")
          .optional(),
        "status": z.string().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Apply the sharing settings",
      arguments: z.object({}),
      execute: (_args: any, context: any) => applyShare(context),
    },
    get: {
      description: "Read the sharing settings",
      arguments: z.object({}),
      execute: (_args: any, context: any) => getShare(context),
    },
    sync: {
      description:
        "Refresh the stored settings, recording a VM that is gone as not_found",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncShare(context),
    },
    update: {
      description: "Apply the sharing settings",
      arguments: z.object({}),
      execute: (_args: any, context: any) => applyShare(context),
    },
    delete: {
      description: "Make the VM private and take back every share and link",
      arguments: z.object({}),
      execute: (_args: any, context: any) => deleteShare(context),
    },
    add_link: {
      description:
        "Create a link that gives web access to whoever signs in with it",
      arguments: z.object({}),
      execute: (_args: any, context: any) => addShareLink(context),
    },
    remove_links: {
      description:
        "Revoke one link, or all of them. People who already used one keep access",
      arguments: z.object({
        linkToken: z.string().meta({ sensitive: true }).describe(
          "Token of the link to revoke.",
        ).optional(),
        all: z.boolean().describe("Revoke every link.").optional(),
      }),
      execute: (args: any, context: any) => removeShareLinks(context, args),
    },
    set_receive_email: {
      description:
        "Turn inbound email on or off, or read the settings when given nothing",
      arguments: z.object({
        enabled: z.boolean().optional(),
        replyPolicy: z.enum(["all", "known", "owner", "none"]).describe(
          "Who the VM may write to.",
        ).optional(),
      }),
      execute: (args: any, context: any) => setReceiveEmail(context, args),
    },
  },
};
