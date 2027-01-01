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

// Auto-generated extension model for @swamp/tailscale/device-authorization
// Do not edit manually. Re-generate with: deno task generate:tailscale

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Tailscale device authorization.
 *
 * Whether a device is authorized to join the tailnet. Deleting the model
 * leaves the device's authorization as it is. Only one model should manage
 * this setting for a given device; two models for the same device will
 * overwrite each other.
 *
 * Methods: `create`, `get`, `update`, `delete`, `sync`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  apiRequest,
  expandPath,
  instanceName,
  pickDefined,
  readRequired,
  requireArgs,
} from "./_lib/tailscale.ts";

const GlobalArgsSchema = z.object({
  deviceId: z.string().describe(
    "ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.",
  ),
  authorized: z.boolean().describe(
    "- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.",
  ).optional(),
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Tailscale API access token. Overrides the TAILSCALE_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  oauthClientId: z.string().describe(
    "OAuth client ID, used with oauthClientSecret instead of an API key. Overrides TAILSCALE_OAUTH_CLIENT_ID.",
  ).optional(),
  oauthClientSecret: z.string().meta({ sensitive: true }).describe(
    "OAuth client secret. Overrides TAILSCALE_OAUTH_CLIENT_SECRET. Wire with a vault.get(...) expression.",
  ).optional(),
  oauthScopes: z.array(z.string()).describe(
    "Scopes to request when exchanging the OAuth client credentials; defaults to all of the client's scopes.",
  ).optional(),
  tailnet: z.string().describe(
    "Tailnet ID. Defaults to TAILSCALE_TAILNET, then '-' (the tailnet of the credential in use).",
  ).optional(),
  baseUrl: z.string().describe(
    "Tailscale API base URL. Defaults to TAILSCALE_BASE_URL, then https://api.tailscale.com.",
  ).optional(),
});

const ResourceSchema = z.object({
  authorized: z.boolean().optional(),
}).passthrough();

const InputsSchema = z.object({
  deviceId: z.string().optional(),
  authorized: z.boolean().optional(),
});

/** Swamp extension model for a Tailscale device authorization. Registered at `@swamp/tailscale/device-authorization`. */
export const model = {
  type: "@swamp/tailscale/device-authorization",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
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
      description: "Device authorization state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Apply the device authorization from the global arguments",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        requireArgs(g, ["deviceId", "authorized"], "create");
        const body: Record<string, unknown> = pickDefined(g, ["authorized"]);
        await apiRequest(
          g,
          "POST",
          expandPath("/device/{deviceId}/authorized", g, {
            deviceId: g.deviceId,
          }),
          { body },
        );
        const data = await readRequired(
          g,
          expandPath("/device/{deviceId}", g, { deviceId: g.deviceId }),
          { "fields": "all" },
        );
        const result = pickDefined(data, ["authorized"]);
        const handle = await context.writeResource(
          "state",
          instanceName([g.deviceId].join("-")),
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Read the current device authorization into state",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        requireArgs(g, ["deviceId"], "get");
        const data = await readRequired(
          g,
          expandPath("/device/{deviceId}", g, { deviceId: g.deviceId }),
          { "fields": "all" },
        );
        const result = pickDefined(data, ["authorized"]);
        const handle = await context.writeResource(
          "state",
          instanceName([g.deviceId].join("-")),
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Apply the device authorization from the global arguments",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        requireArgs(g, ["deviceId", "authorized"], "update");
        const body: Record<string, unknown> = pickDefined(g, ["authorized"]);
        await apiRequest(
          g,
          "POST",
          expandPath("/device/{deviceId}/authorized", g, {
            deviceId: g.deviceId,
          }),
          { body },
        );
        const data = await readRequired(
          g,
          expandPath("/device/{deviceId}", g, { deviceId: g.deviceId }),
          { "fields": "all" },
        );
        const result = pickDefined(data, ["authorized"]);
        const handle = await context.writeResource(
          "state",
          instanceName([g.deviceId].join("-")),
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description:
        "Stop managing the device authorization; Tailscale keeps the current values",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        requireArgs(g, ["deviceId"], "delete");
        context.logger.warning(
          "The device's authorization was left unchanged: deleting device_authorization only removes it from swamp. Set authorized to false and run update first to de-authorize the device.",
        );
        const handle = await context.writeResource(
          "state",
          instanceName([g.deviceId].join("-")),
          { status: "unmanaged", deletedAt: new Date().toISOString() },
        );
        return { dataHandles: [handle] };
      },
    },
    sync: {
      description: "Refresh the device authorization from Tailscale",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        requireArgs(g, ["deviceId"], "sync");
        const data = await readRequired(
          g,
          expandPath("/device/{deviceId}", g, { deviceId: g.deviceId }),
          { "fields": "all" },
        );
        const result = pickDefined(data, ["authorized"]);
        const handle = await context.writeResource(
          "state",
          instanceName([g.deviceId].join("-")),
          result,
        );
        return { dataHandles: [handle] };
      },
    },
  },
};
