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

// Auto-generated extension model for @swamp/gcp/youtube/playlistimages
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data PlaylistImages.
 *
 * A `playlistImage` resource identifies a thumbnail image associated with a playlist.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readViaList,
  storeDeleted,
  updateResource,
} from "./_lib/gcp.ts";
import { uploadMedia } from "./_lib/gcpMedia.ts";

const BASE_URL = "https://youtube.googleapis.com/";

const INSERT_CONFIG = {
  "id": "youtube.playlistImages.insert",
  "path": "youtube/v3/playlistImages",
  "httpMethod": "POST",
  "parameterOrder": [],
  "parameters": {
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "onBehalfOfContentOwnerChannel": {
      "location": "query",
    },
    "part": {
      "location": "query",
    },
  },
} as const;

const UPDATE_CONFIG = {
  "id": "youtube.playlistImages.update",
  "path": "youtube/v3/playlistImages",
  "httpMethod": "PUT",
  "parameterOrder": [],
  "parameters": {
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "youtube.playlistImages.delete",
  "path": "youtube/v3/playlistImages",
  "httpMethod": "DELETE",
  "parameterOrder": [],
  "parameters": {
    "id": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "youtube.playlistImages.list",
  "path": "youtube/v3/playlistImages",
  "httpMethod": "GET",
  "parameterOrder": [],
  "parameters": {
    "maxResults": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "onBehalfOfContentOwnerChannel": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "parent": {
      "location": "query",
    },
    "part": {
      "location": "query",
    },
  },
} as const;

const _defaultOAuthScopes: string[] = [
  "https://www.googleapis.com/auth/youtube",
  "https://www.googleapis.com/auth/youtube.channel-memberships.creator",
  "https://www.googleapis.com/auth/youtube.force-ssl",
  "https://www.googleapis.com/auth/youtube.readonly",
  "https://www.googleapis.com/auth/youtube.upload",
  "https://www.googleapis.com/auth/youtubepartner",
  "https://www.googleapis.com/auth/youtubepartner-channel-audit",
];

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessToken: z.string().meta({ sensitive: true }).describe(
    "GCP OAuth2 access token; overrides GCP_ACCESS_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).describe(
    "GCP service account JSON credentials; overrides GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  project: z.string().describe(
    "GCP project ID; overrides GCP_PROJECT / GOOGLE_CLOUD_PROJECT environment variables.",
  ).optional(),
  scopes: z.string().describe(
    "Comma-separated OAuth scopes to request when minting access tokens via gcloud. Defaults to the API's Discovery Document scopes.",
  ).optional(),
  quotaProject: z.string().describe(
    "GCP project ID for quota and billing attribution; sets the x-goog-user-project header. Overrides GOOGLE_CLOUD_QUOTA_PROJECT environment variable. Required for APIs like Cloud Identity when using user credentials.",
  ).optional(),
  apiEndpoint: z.string().describe(
    "Custom API endpoint for emulators; overrides GCP_API_ENDPOINT environment variable. Defaults to the service's production URL.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the playlist image (combines the playlist ID and image type).",
  ).optional(),
  snippet: z.object({
    height: z.number().int().describe(
      "Read-only. The image height, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.",
    ).optional(),
    playlistId: z.string().describe(
      "The ID of the playlist that this image is associated with.",
    ).optional(),
    type: z.enum(["hero"]).describe(
      "The image type. `hero` identifies the main custom thumbnail image for the playlist.",
    ).optional(),
    width: z.number().int().describe(
      "Read-only. The image width, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the playlist image, such as its associated playlist, type, and dimensions.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.",
  ).optional(),
  part: z.string().describe(
    "Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.",
  ).optional(),
});

const StateSchema = z.object({
  id: z.string().optional(),
  kind: z.string().optional(),
  snippet: z.object({
    height: z.number(),
    playlistId: z.string(),
    type: z.string(),
    width: z.number(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the playlist image (combines the playlist ID and image type).",
  ).optional(),
  snippet: z.object({
    height: z.number().int().describe(
      "Read-only. The image height, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.",
    ).optional(),
    playlistId: z.string().describe(
      "The ID of the playlist that this image is associated with.",
    ).optional(),
    type: z.enum(["hero"]).describe(
      "The image type. `hero` identifies the main custom thumbnail image for the playlist.",
    ).optional(),
    width: z.number().int().describe(
      "Read-only. The image width, in pixels. The server computes this value from the uploaded image and rejects requests that specify it on insert or update.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the playlist image, such as its associated playlist, type, and dimensions.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.",
  ).optional(),
  part: z.string().describe(
    "Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessToken",
  "credentialsJson",
  "project",
  "scopes",
  "quotaProject",
  "apiEndpoint",
]);

function _buildGcpCredentials(
  g: Record<string, unknown>,
): ExplicitGcpCredentials {
  return {
    accessToken: g.accessToken as string | undefined,
    credentialsJson: g.credentialsJson as string | undefined,
    project: g.project as string | undefined,
    scopes: typeof g.scopes === "string"
      ? g.scopes.split(",").map((s: string) => s.trim())
      : _defaultOAuthScopes,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud YouTube Data PlaylistImages. Registered at `@swamp/gcp/youtube/playlistimages`. */
export const model = {
  type: "@swamp/gcp/youtube/playlistimages",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.02.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.25.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.07.1",
      description: "Added: accessToken, credentialsJson, project",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "Added: scopes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.12.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.05.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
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
      description:
        "A `playlistImage` resource identifies a thumbnail image associated with a pla...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a playlistImages",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            g["onBehalfOfContentOwner"],
          );
        }
        if (g["onBehalfOfContentOwnerChannel"] !== undefined) {
          params["onBehalfOfContentOwnerChannel"] = String(
            g["onBehalfOfContentOwnerChannel"],
          );
        }
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          undefined,
          undefined,
          undefined,
          credentials,
        ) as StateData;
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
      description: "Get a playlistImages",
      arguments: z.object({
        identifier: z.string().describe("The name of the playlistImages"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const result = await readViaList(
          baseUrl,
          LIST_CONFIG,
          params,
          "name",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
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
      description: "Update playlistImages attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific playlistImages by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const params: Record<string, string> = { project: projectId };
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        const result = await updateResource(
          baseUrl,
          UPDATE_CONFIG,
          params,
          body,
          undefined,
          undefined,
          credentials,
        ) as StateData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the playlistImages",
      arguments: z.object({
        identifier: z.string().describe("The name of the playlistImages"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        const { existed } = await deleteResource(
          baseUrl,
          DELETE_CONFIG,
          params,
          credentials,
        );
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          config: DELETE_CONFIG,
          params,
          idPaths: {},
          instanceName,
        }, {
          identifier: args.identifier,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync playlistImages state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific playlistImages by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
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
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        try {
          const params: Record<string, string> = { project: projectId };
          const identifier = existing.name?.toString() ?? g["name"]?.toString();
          if (!identifier) {
            throw new Error(
              "No identifier found in existing state or globalArgs",
            );
          }
          const result = await readViaList(
            baseUrl,
            LIST_CONFIG,
            params,
            "name",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List playlistImages resources",
      arguments: z.object({
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
        ).optional(),
        onBehalfOfContentOwnerChannel: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of a channel managed by the content owner in `onBehalfOfContentOwner`. This parameter is optional when `onBehalfOfContentOwner` is set, and can only be used together with `onBehalfOfContentOwner`. The authenticating CMS account and the specified channel must both be linked to that content owner.",
        ).optional(),
        parent: z.string().describe(
          "Required. Specifies the unique ID of the playlist whose images to retrieve. Only standard playlists (`PL` prefix) are supported.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `playlistImage` resource properties that the API response includes. The only supported value is `snippet`, which returns `snippet` and its child properties.",
        ).optional(),
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["onBehalfOfContentOwnerChannel"] !== undefined) {
          params["onBehalfOfContentOwnerChannel"] = String(
            args["onBehalfOfContentOwnerChannel"],
          );
        }
        if (args["parent"] !== undefined) {
          params["parent"] = String(args["parent"]);
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "items",
          (args.maxPages as number | undefined) ?? 10,
          credentials,
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i] as StateData;
          const instanceName = (item.name?.toString() ?? String(i)).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource(
            "state",
            instanceName,
            item,
          );
          dataHandles.push(handle);
        }
        return { dataHandles, result: { count: items.length, nextPageToken } };
      },
    },
    create_media: {
      description:
        "upload a local file as the media of youtube.playlistImages.insert",
      arguments: z.object({
        sourcePath: z.string().min(1).describe(
          "Path to the local file to upload. It is streamed, never read into memory whole.",
        ),
        contentType: z.string().optional().describe(
          "MIME type of the content. Defaults to application/octet-stream when the method accepts it. Accepted: image/jpeg, image/png, application/octet-stream.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "JSON metadata sent with the content (the method's request body). Defaults to the global arguments create sends.",
        ),
        maxBytes: z.number().int().positive().optional().describe(
          "Refuse to upload a source larger than this many bytes",
        ),
        chunkSizeBytes: z.number().int().positive().optional().describe(
          "Bytes sent per resumable request; a multiple of 262144 (256 KiB). Also the upper bound on memory used for the transfer. Default 8 MiB.",
        ),
        maxRetries: z.number().int().min(0).optional().describe(
          "Retries without progress (HTTP 429/5xx, network error) before giving up; resets whenever more bytes are committed. Default 5.",
        ),
        retryDelayMs: z.number().int().min(0).optional().describe(
          "Initial backoff before a retry; doubles per failure, capped at 32s. A Retry-After header takes precedence. Default 1000.",
        ),
        onBehalfOfContentOwner: z.any().optional(),
        onBehalfOfContentOwnerChannel: z.any().optional(),
        part: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["onBehalfOfContentOwnerChannel"] !== undefined) {
          params["onBehalfOfContentOwnerChannel"] = String(
            args["onBehalfOfContentOwnerChannel"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (
          params["onBehalfOfContentOwner"] === undefined &&
          g["onBehalfOfContentOwner"] !== undefined
        ) {
          params["onBehalfOfContentOwner"] = String(
            g["onBehalfOfContentOwner"],
          );
        }
        if (
          params["onBehalfOfContentOwnerChannel"] === undefined &&
          g["onBehalfOfContentOwnerChannel"] !== undefined
        ) {
          params["onBehalfOfContentOwnerChannel"] = String(
            g["onBehalfOfContentOwnerChannel"],
          );
        }
        if (params["part"] === undefined && g["part"] !== undefined) {
          params["part"] = String(g["part"]);
        }
        const result = await uploadMedia(
          baseUrl,
          BASE_URL,
          {
            "id": "youtube.playlistImages.insert",
            "path": "youtube/v3/playlistImages",
            "httpMethod": "POST",
            "parameterOrder": [],
            "parameters": {
              "onBehalfOfContentOwner": { "location": "query" },
              "onBehalfOfContentOwnerChannel": { "location": "query" },
              "part": { "location": "query" },
            },
          },
          {
            "path": "/upload/youtube/v3/playlistImages",
            "resumable": true,
            "multipart": true,
            "accept": ["image/jpeg", "image/png", "application/octet-stream"],
            "maxSize": 52428800,
          },
          params,
          {
            sourcePath: args.sourcePath,
            contentType: args.contentType,
            metadata: args.metadata ??
              (Object.keys(body).length > 0 ? body : undefined),
            maxBytes: args.maxBytes,
            chunkSizeBytes: args.chunkSizeBytes,
            maxRetries: args.maxRetries,
            retryDelayMs: args.retryDelayMs,
          },
          credentials,
        );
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
    update_media: {
      description:
        "upload a local file as the media of youtube.playlistImages.update",
      arguments: z.object({
        sourcePath: z.string().min(1).describe(
          "Path to the local file to upload. It is streamed, never read into memory whole.",
        ),
        contentType: z.string().optional().describe(
          "MIME type of the content. Defaults to application/octet-stream when the method accepts it. Accepted: image/jpeg, image/png, application/octet-stream.",
        ),
        metadata: z.record(z.string(), z.unknown()).optional().describe(
          "JSON metadata sent with the content (the method's request body).",
        ),
        maxBytes: z.number().int().positive().optional().describe(
          "Refuse to upload a source larger than this many bytes",
        ),
        chunkSizeBytes: z.number().int().positive().optional().describe(
          "Bytes sent per resumable request; a multiple of 262144 (256 KiB). Also the upper bound on memory used for the transfer. Default 8 MiB.",
        ),
        maxRetries: z.number().int().min(0).optional().describe(
          "Retries without progress (HTTP 429/5xx, network error) before giving up; resets whenever more bytes are committed. Default 5.",
        ),
        retryDelayMs: z.number().int().min(0).optional().describe(
          "Initial backoff before a retry; doubles per failure, capped at 32s. A Retry-After header takes precedence. Default 1000.",
        ),
        onBehalfOfContentOwner: z.any().optional(),
        part: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        const result = await uploadMedia(
          baseUrl,
          BASE_URL,
          {
            "id": "youtube.playlistImages.update",
            "path": "youtube/v3/playlistImages",
            "httpMethod": "PUT",
            "parameterOrder": [],
            "parameters": {
              "onBehalfOfContentOwner": { "location": "query" },
              "part": { "location": "query" },
            },
          },
          {
            "path": "/upload/youtube/v3/playlistImages",
            "resumable": true,
            "multipart": true,
            "accept": ["image/jpeg", "image/png", "application/octet-stream"],
            "maxSize": 52428800,
          },
          params,
          {
            sourcePath: args.sourcePath,
            contentType: args.contentType,
            metadata: args.metadata,
            maxBytes: args.maxBytes,
            chunkSizeBytes: args.chunkSizeBytes,
            maxRetries: args.maxRetries,
            retryDelayMs: args.retryDelayMs,
          },
          credentials,
        );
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
  },
};
