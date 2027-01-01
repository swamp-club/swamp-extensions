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

// Auto-generated extension model for @swamp/cloudflare/media/live-inputs
// Do not edit manually. Re-generate with: deno task generate:cloudflare

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a Cloudflare Live Inputs.
 *
 * Wraps the Cloudflare API as a swamp model so create, get, lookup,
 * adopt, update, delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  listAll,
  matchListed,
  read,
  remove,
  storeDeleted,
  tryRead,
  update,
} from "./_lib/cloudflare.ts";

// Sensitive fields:
//   state "rtmps.streamKey"
//   state "rtmps.url"
//   state "rtmpsPlayback.streamKey"
//   state "rtmpsPlayback.url"
//   state "srt.passphrase"
//   state "srt.url"
//   state "srtPlayback.passphrase"
//   state "srtPlayback.url"
//   state "webRTC.url"
//   state "webRTCPlayback.url"

const GlobalArgsSchema = z.object({
  account_id: z.string().describe("Cloudflare account ID"),
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  defaultCreator: z.string().describe(
    "Sets the creator ID asssociated with this live input.",
  ).optional(),
  deleteRecordingAfterDays: z.number().min(30).describe(
    "Indicates the number of days after which the live inputs recordings will be deleted. When a stream completes and the recording is ready, the value is used to calculate a scheduled deletion date for that recording. Omit the field to indicate no change, or include with a `null` value to remove an existing scheduled deletion.",
  ).optional(),
  enabled: z.boolean().describe(
    "Indicates whether the live input is enabled and can accept streams.",
  ).optional(),
  meta: z.record(z.string(), z.unknown()).describe(
    "A user modifiable key-value store used to reference other systems of record for managing live inputs.",
  ).optional(),
  preferLowLatency: z.boolean().describe(
    "When enabled, the live stream is delivered using Low-Latency HLS (LL-HLS), reducing glass-to-glass latency for viewers at the cost of reduced player compatibility.",
  ).optional(),
  recording: z.object({
    allowedOrigins: z.array(z.string()).optional(),
    hideLiveViewerCount: z.boolean().optional(),
    mode: z.enum(["off", "automatic"]).optional(),
    requireSignedURLs: z.boolean().optional(),
    timeoutSeconds: z.number().int().optional(),
  }).describe(
    "Records the input to a Cloudflare Stream video. Behavior depends on the mode. In most cases, the video will initially be viewable as a live video and transition to on-demand after a condition is satisfied.",
  ).optional(),
  apiToken: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API token; overrides the CLOUDFLARE_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  apiKey: z.string().meta({ sensitive: true }).describe(
    "Cloudflare API key for the legacy key+email auth path; overrides the CLOUDFLARE_API_KEY environment variable. Wire with a vault.get(...) expression. Requires email.",
  ).optional(),
  email: z.string().meta({ sensitive: true }).describe(
    "Cloudflare account email for the legacy key+email auth path; overrides the CLOUDFLARE_EMAIL environment variable. Requires apiKey.",
  ).optional(),
});

const ResourceSchema = z.object({
  created: z.string().optional(),
  deleteRecordingAfterDays: z.number().optional(),
  enabled: z.boolean().optional(),
  keysRotatedAt: z.string().optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
  modified: z.string().optional(),
  playback: z.object({
    dash: z.string().optional(),
    hls: z.string().optional(),
  }).optional(),
  preferLowLatency: z.boolean().optional(),
  recording: z.object({
    allowedOrigins: z.array(z.string()).optional(),
    hideLiveViewerCount: z.boolean().optional(),
    mode: z.string().optional(),
    requireSignedURLs: z.boolean().optional(),
    timeoutSeconds: z.number().optional(),
  }).optional(),
  rtmps: z.object({
    streamKey: z.string().meta({ sensitive: true }).optional(),
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  rtmpsPlayback: z.object({
    streamKey: z.string().meta({ sensitive: true }).optional(),
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  srt: z.object({
    passphrase: z.string().meta({ sensitive: true }).optional(),
    streamId: z.string().optional(),
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  srtPlayback: z.object({
    passphrase: z.string().meta({ sensitive: true }).optional(),
    streamId: z.string().optional(),
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  status: z.string().optional(),
  uid: z.string().optional(),
  webRTC: z.object({
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  webRTCPlayback: z.object({
    url: z.string().meta({ sensitive: true }).optional(),
  }).optional(),
  id: z.string(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  account_id: z.string().optional(),
  name: z.string().optional(),
  defaultCreator: z.string().optional(),
  deleteRecordingAfterDays: z.number().min(30).optional(),
  enabled: z.boolean().optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
  preferLowLatency: z.boolean().optional(),
  recording: z.object({
    allowedOrigins: z.array(z.string()).optional(),
    hideLiveViewerCount: z.boolean().optional(),
    mode: z.enum(["off", "automatic"]).optional(),
    requireSignedURLs: z.boolean().optional(),
    timeoutSeconds: z.number().int().optional(),
  }).optional(),
  apiToken: z.string().meta({ sensitive: true }).optional(),
  apiKey: z.string().meta({ sensitive: true }).optional(),
  email: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for Cloudflare Live Inputs. Registered at `@swamp/cloudflare/media/live-inputs`. */
export const model = {
  type: "@swamp/cloudflare/media/live-inputs",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.2",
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
      description: "Live Inputs resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    lookupResult: {
      description: "Outcome of the most recent lookup",
      schema: z.object({
        found: z.boolean(),
        filters: z.record(z.string(), z.string()),
        id: z.string().optional(),
      }),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Live Inputs",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const body: Record<string, unknown> = {};
        if (g.defaultCreator !== undefined) {
          body.defaultCreator = g.defaultCreator;
        }
        if (g.deleteRecordingAfterDays !== undefined) {
          body.deleteRecordingAfterDays = g.deleteRecordingAfterDays;
        }
        if (g.enabled !== undefined) body.enabled = g.enabled;
        if (g.meta !== undefined) body.meta = g.meta;
        if (g.preferLowLatency !== undefined) {
          body.preferLowLatency = g.preferLowLatency;
        }
        if (g.recording !== undefined) body.recording = g.recording;
        const result = await create(endpoint, body, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a Live Inputs",
      arguments: z.object({
        id: z.string().describe("The ID of the Live Inputs"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName = (g.name?.toString() ?? args.id).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    lookup: {
      description:
        "Look up an existing Live Inputs by matching global argument values and import it into state",
      arguments: z.object({
        allowMissing: z.boolean().optional().describe(
          "Succeed and record found: false in lookupResult when nothing matches, instead of failing",
        ),
      }),
      execute: async (args: { allowMissing?: boolean }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const filters: [string, string][] = [];
        if (g.defaultCreator !== undefined) {
          filters.push(["defaultCreator", String(g.defaultCreator)]);
        }
        if (g.deleteRecordingAfterDays !== undefined) {
          filters.push([
            "deleteRecordingAfterDays",
            String(g.deleteRecordingAfterDays),
          ]);
        }
        if (g.enabled !== undefined) {
          filters.push(["enabled", String(g.enabled)]);
        }
        if (g.preferLowLatency !== undefined) {
          filters.push(["preferLowLatency", String(g.preferLowLatency)]);
        }
        if (filters.length === 0) {
          throw new Error(
            "At least one global argument must be set to filter by",
          );
        }
        const items = await listAll(endpoint, "none", undefined, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }, { "itemsPath": ["result", "liveInputs"] });
        const { applied, matches } = matchListed(items, filters, {}, [
          "defaultCreator",
          "preferLowLatency",
        ]);
        const resultName = `lookup-${
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "")
        }`;
        if (matches.length === 0) {
          if (args.allowMissing) {
            const missHandle = await context.writeResource(
              "lookupResult",
              resultName,
              { found: false, filters: Object.fromEntries(applied) },
            );
            return { dataHandles: [missHandle] };
          }
          const filterDesc = applied.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(
            `No live inputs found matching filters: ${filterDesc}`,
          );
        }
        if (matches.length > 1) {
          const filterDesc = applied.map(([k, v]) =>
            `${k}=${JSON.stringify(v)}`
          ).join(", ");
          throw new Error(
            `Expected exactly 1 match, found ${matches.length} for filters: ${filterDesc}`,
          );
        }
        const result = matches[0] as ResourceData;
        const instanceName =
          (g.name?.toString() ?? result.id?.toString() ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        const resultHandle = await context.writeResource(
          "lookupResult",
          resultName,
          {
            found: true,
            filters: Object.fromEntries(applied),
            id: result.id?.toString(),
          },
        );
        return { dataHandles: [handle, resultHandle] };
      },
    },
    adopt: {
      description:
        "Import an existing Live Inputs by ID into state for management",
      arguments: z.object({
        id: z.string().describe("The ID of the Live Inputs to import"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const result = await read(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const instanceName =
          (result.name?.toString() ?? g.name?.toString() ?? args.id).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update Live Inputs attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Live Inputs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create, get, or list first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const body: Record<string, unknown> = {};
        if (g.defaultCreator !== undefined) {
          body.defaultCreator = g.defaultCreator;
        }
        if (g.deleteRecordingAfterDays !== undefined) {
          body.deleteRecordingAfterDays = g.deleteRecordingAfterDays;
        }
        if (g.enabled !== undefined) body.enabled = g.enabled;
        if (g.meta !== undefined) body.meta = g.meta;
        if (g.preferLowLatency !== undefined) {
          body.preferLowLatency = g.preferLowLatency;
        }
        if (g.recording !== undefined) body.recording = g.recording;
        const unset = [
          "deleteRecordingAfterDays",
          "enabled",
          "meta",
          "preferLowLatency",
          "recording",
        ].filter((k) => body[k] === undefined);
        if (unset.length > 0) {
          const live = await read(endpoint, existing.id, {
            apiToken: g.apiToken,
            apiKey: g.apiKey,
            email: g.email,
          });
          for (const k of unset) {
            if (live[k] !== undefined && live[k] !== null) body[k] = live[k];
          }
        }
        const result = await update(endpoint, existing.id, body, "PUT", {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the Live Inputs",
      arguments: z.object({
        id: z.string().describe("The ID of the Live Inputs"),
      }),
      execute: async (args: { id: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const { existed } = await remove(endpoint, args.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        });
        const instanceName = (context.globalArgs.name?.toString() ?? args.id)
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.id,
          idField: "id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync Live Inputs state from Cloudflare",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific Live Inputs by id (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const endpoint = "/accounts/" + g.account_id + "/media/live_inputs";
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create, get, or list first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        if (!existing.id) {
          throw new Error("Stored state has no id - cannot sync");
        }
        const result = await tryRead(endpoint, existing.id, {
          apiToken: g.apiToken,
          apiKey: g.apiKey,
          email: g.email,
        }) as ResourceData | null;
        if (result) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        }
        const handle = await context.writeResource("state", instanceName, {
          id: existing.id,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
  },
};
