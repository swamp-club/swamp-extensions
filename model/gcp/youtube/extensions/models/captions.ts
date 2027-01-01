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

// Auto-generated extension model for @swamp/gcp/youtube/captions
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data Captions.
 *
 * A `caption` resource represents a YouTube caption track. A caption track is associated with exactly one YouTube video.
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
import { downloadMedia, uploadMedia } from "./_lib/gcpMedia.ts";

const BASE_URL = "https://youtube.googleapis.com/";

const INSERT_CONFIG = {
  "id": "youtube.captions.insert",
  "path": "youtube/v3/captions",
  "httpMethod": "POST",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "onBehalfOf": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
    "sync": {
      "location": "query",
    },
  },
} as const;

const UPDATE_CONFIG = {
  "id": "youtube.captions.update",
  "path": "youtube/v3/captions",
  "httpMethod": "PUT",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "onBehalfOf": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
    "sync": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "youtube.captions.delete",
  "path": "youtube/v3/captions",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "id",
  ],
  "parameters": {
    "id": {
      "location": "query",
      "required": true,
    },
    "onBehalfOf": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "youtube.captions.list",
  "path": "youtube/v3/captions",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
    "videoId",
  ],
  "parameters": {
    "id": {
      "location": "query",
    },
    "onBehalfOf": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
    "videoId": {
      "location": "query",
      "required": true,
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
    "The ID that YouTube uses to uniquely identify the caption track.",
  ).optional(),
  snippet: z.object({
    audioTrackType: z.enum(["unknown", "primary", "commentary", "descriptive"])
      .describe(
        "The type of audio track associated with the caption track. `unknown` is the default value; `primary` corresponds to the video's primary audio track; `commentary` corresponds to an alternate audio track with commentary, such as director's commentary; `descriptive` corresponds to an alternate audio track with additional descriptive audio. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
      ).optional(),
    failureReason: z.enum([
      "unknownFormat",
      "unsupportedFormat",
      "processingFailed",
    ]).describe(
      "The reason that YouTube failed to process the caption track. This property is only present if the `snippet.status` property's value is `failed`. `unknownFormat` means the track's format wasn't recognized; `unsupportedFormat` means the format isn't supported; `processingFailed` means YouTube failed to process the uploaded track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isAutoSynced: z.boolean().describe(
      "Indicates whether YouTube automatically synchronized the caption track to the video's audio track. If the value is `false`, YouTube uses the time codes in the uploaded caption track to determine when to display captions. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isCC: z.boolean().describe(
      "Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isDraft: z.boolean().describe(
      "Indicates whether the caption track is a draft. If the value is `true`, then the track is not publicly visible. The default value is `false`.",
    ).optional(),
    isEasyReader: z.boolean().describe(
      'Indicates whether the caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.',
    ).optional(),
    isLarge: z.boolean().describe(
      "Indicates whether the caption track uses large text for the vision-impaired. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    language: z.string().describe(
      "The language of the caption track. The property value is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language tag.",
    ).optional(),
    lastUpdated: z.string().describe(
      "The date and time when the caption track was last updated.",
    ).optional(),
    name: z.string().describe(
      "The name of the caption track. The name is intended to be visible to the user as an option during playback. The maximum supported length is 150 bytes (UTF-8 encoded).",
    ).optional(),
    status: z.enum(["serving", "syncing", "failed"]).describe(
      "The caption track's status. `serving` indicates the track has been processed and is available to serve (draft tracks remain hidden from viewers); `syncing` indicates the track is being processed; `failed` indicates YouTube failed to process the track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    trackKind: z.enum(["standard", "ASR", "forced"]).describe(
      "The caption track's type. `standard` (the default) identifies a regular caption track; `ASR` identifies a track generated using automatic speech recognition; `forced` identifies a track that plays when no other track is selected in the player (for example, subtitles for an alien language). This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    videoId: z.string().describe(
      "The ID that YouTube uses to uniquely identify the video associated with the caption track.",
    ).optional(),
  }).describe("The `snippet` object contains basic details about the caption.")
    .optional(),
  part: z.string().describe(
    "Required. Specifies the `caption` resource parts that the API response includes. Set the value to `snippet` (or `id,snippet`); `snippet` is required because the request body includes the `snippet` object.",
  ),
  videoId: z.string().describe(
    "Required. Specifies the YouTube video ID of the video for which the API returns caption tracks.",
  ),
  onBehalfOf: z.string().describe(
    "ID of the Google+ Page for the channel that the request is be on behalf of",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
  ).optional(),
});

const StateSchema = z.object({
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  snippet: z.object({
    audioTrackType: z.string(),
    failureReason: z.string(),
    isAutoSynced: z.boolean(),
    isCC: z.boolean(),
    isDraft: z.boolean(),
    isEasyReader: z.boolean(),
    isLarge: z.boolean(),
    language: z.string(),
    lastUpdated: z.string(),
    name: z.string(),
    status: z.string(),
    trackKind: z.string(),
    videoId: z.string(),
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
    "The ID that YouTube uses to uniquely identify the caption track.",
  ).optional(),
  snippet: z.object({
    audioTrackType: z.enum(["unknown", "primary", "commentary", "descriptive"])
      .describe(
        "The type of audio track associated with the caption track. `unknown` is the default value; `primary` corresponds to the video's primary audio track; `commentary` corresponds to an alternate audio track with commentary, such as director's commentary; `descriptive` corresponds to an alternate audio track with additional descriptive audio. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
      ).optional(),
    failureReason: z.enum([
      "unknownFormat",
      "unsupportedFormat",
      "processingFailed",
    ]).describe(
      "The reason that YouTube failed to process the caption track. This property is only present if the `snippet.status` property's value is `failed`. `unknownFormat` means the track's format wasn't recognized; `unsupportedFormat` means the format isn't supported; `processingFailed` means YouTube failed to process the uploaded track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isAutoSynced: z.boolean().describe(
      "Indicates whether YouTube automatically synchronized the caption track to the video's audio track. If the value is `false`, YouTube uses the time codes in the uploaded caption track to determine when to display captions. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isCC: z.boolean().describe(
      "Indicates whether the track contains closed captions for the deaf and hard of hearing. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    isDraft: z.boolean().describe(
      "Indicates whether the caption track is a draft. If the value is `true`, then the track is not publicly visible. The default value is `false`.",
    ).optional(),
    isEasyReader: z.boolean().describe(
      'Indicates whether the caption track is formatted for "easy reader," meaning it is at a third-grade level for language learners. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.',
    ).optional(),
    isLarge: z.boolean().describe(
      "Indicates whether the caption track uses large text for the vision-impaired. The default value is `false`. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    language: z.string().describe(
      "The language of the caption track. The property value is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language tag.",
    ).optional(),
    lastUpdated: z.string().describe(
      "The date and time when the caption track was last updated.",
    ).optional(),
    name: z.string().describe(
      "The name of the caption track. The name is intended to be visible to the user as an option during playback. The maximum supported length is 150 bytes (UTF-8 encoded).",
    ).optional(),
    status: z.enum(["serving", "syncing", "failed"]).describe(
      "The caption track's status. `serving` indicates the track has been processed and is available to serve (draft tracks remain hidden from viewers); `syncing` indicates the track is being processed; `failed` indicates YouTube failed to process the track. This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    trackKind: z.enum(["standard", "ASR", "forced"]).describe(
      "The caption track's type. `standard` (the default) identifies a regular caption track; `ASR` identifies a track generated using automatic speech recognition; `forced` identifies a track that plays when no other track is selected in the player (for example, subtitles for an alien language). This property is read-only; setting it in a `captions.insert` request fails with `400 invalidMetadata`.",
    ).optional(),
    videoId: z.string().describe(
      "The ID that YouTube uses to uniquely identify the video associated with the caption track.",
    ).optional(),
  }).describe("The `snippet` object contains basic details about the caption.")
    .optional(),
  part: z.string().describe(
    "Required. Specifies the `caption` resource parts that the API response includes. Set the value to `snippet` (or `id,snippet`); `snippet` is required because the request body includes the `snippet` object.",
  ).optional(),
  videoId: z.string().describe(
    "Required. Specifies the YouTube video ID of the video for which the API returns caption tracks.",
  ).optional(),
  onBehalfOf: z.string().describe(
    "ID of the Google+ Page for the channel that the request is be on behalf of",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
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

/** Swamp extension model for Google Cloud YouTube Data Captions. Registered at `@swamp/gcp/youtube/captions`. */
export const model = {
  type: "@swamp/gcp/youtube/captions",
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
      toVersion: "2026.07.19.2",
      description: "Added: videoId",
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
      toVersion: "2026.08.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.07.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.06.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
      description: "Removed: sync",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { sync: _sync, ...rest } = old;
        return rest;
      },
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
        "A `caption` resource represents a YouTube caption track. A caption track is a...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  files: {
    media: {
      description: "Media content downloaded from the API",
      contentType: "application/octet-stream",
      lifetime: "infinite",
      garbageCollection: 5,
      streaming: false,
    },
  },
  methods: {
    create: {
      description: "Create a captions",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["onBehalfOf"] !== undefined) {
          params["onBehalfOf"] = String(g["onBehalfOf"]);
        }
        if (g["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            g["onBehalfOfContentOwner"],
          );
        }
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
      description: "Get a captions",
      arguments: z.object({
        identifier: z.string().describe("The name of the captions"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        if (g["videoId"] !== undefined) {
          params["videoId"] = String(g["videoId"]);
        }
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
      description: "Update captions attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific captions by name (e.g. one discovered by list)",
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
        const params: Record<string, string> = { project: projectId };
        const resourceId = existing["id"]?.toString() ?? g["part"]?.toString();
        if (!resourceId) {
          throw new Error(
            "No identifier found in existing state or globalArgs",
          );
        }
        params["part"] = resourceId;
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        for (const key of Object.keys(existing)) {
          if (
            key === "fingerprint" || key === "labelFingerprint" ||
            key === "etag" || key.endsWith("Fingerprint")
          ) {
            body[key] = existing[key];
          }
        }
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
      description: "Delete the captions",
      arguments: z.object({
        identifier: z.string().describe("The name of the captions"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["id"] = args.identifier;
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
          idPaths: { "id": ["id"] },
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
      description: "Sync captions state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific captions by name (e.g. one discovered by list)",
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
          if (g["part"] !== undefined) params["part"] = String(g["part"]);
          else if (existing["part"]) params["part"] = String(existing["part"]);
          if (g["videoId"] !== undefined) {
            params["videoId"] = String(g["videoId"]);
          } else if (existing["videoId"]) {
            params["videoId"] = String(existing["videoId"]);
          }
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
      description: "List captions resources",
      arguments: z.object({
        id: z.string().describe(
          "Specifies one or more IDs identifying the `caption` resources to retrieve. Each ID must identify a caption track associated with the specified `videoId`.",
        ).optional(),
        onBehalfOf: z.string().describe(
          "ID of the Google+ Page for the channel that the request is on behalf of.",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an authorized request. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `caption` resource parts that the API response includes. Valid values are `id` and `snippet`.",
        ).optional(),
        videoId: z.string().describe(
          "Required. Specifies the YouTube video ID of the video for which the API returns caption tracks.",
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
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        if (g["videoId"] !== undefined) {
          params["videoId"] = String(g["videoId"]);
        }
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["onBehalfOf"] !== undefined) {
          params["onBehalfOf"] = String(args["onBehalfOf"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["videoId"] !== undefined) {
          params["videoId"] = String(args["videoId"]);
        }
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
        "upload a local file as the media of youtube.captions.insert",
      arguments: z.object({
        sourcePath: z.string().min(1).describe(
          "Path to the local file to upload. It is streamed, never read into memory whole.",
        ),
        contentType: z.string().optional().describe(
          "MIME type of the content. Defaults to application/octet-stream when the method accepts it. Accepted: text/xml, application/octet-stream, */*.",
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
        onBehalfOf: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
        part: z.any().optional(),
        sync: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["onBehalfOf"] !== undefined) {
          params["onBehalfOf"] = String(args["onBehalfOf"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["sync"] !== undefined) params["sync"] = String(args["sync"]);
        const body: Record<string, unknown> = {};
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (params["part"] === undefined && g["part"] !== undefined) {
          params["part"] = String(g["part"]);
        }
        if (
          params["onBehalfOf"] === undefined && g["onBehalfOf"] !== undefined
        ) params["onBehalfOf"] = String(g["onBehalfOf"]);
        if (
          params["onBehalfOfContentOwner"] === undefined &&
          g["onBehalfOfContentOwner"] !== undefined
        ) {
          params["onBehalfOfContentOwner"] = String(
            g["onBehalfOfContentOwner"],
          );
        }
        const missingArgs = ["part"].filter((q) => params[q] === undefined);
        if (missingArgs.length > 0) {
          throw new Error(
            "create_media requires arguments: " + missingArgs.join(", "),
          );
        }
        const result = await uploadMedia(
          baseUrl,
          BASE_URL,
          {
            "id": "youtube.captions.insert",
            "path": "youtube/v3/captions",
            "httpMethod": "POST",
            "parameterOrder": ["part"],
            "parameters": {
              "onBehalfOf": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "part": { "location": "query", "required": true },
              "sync": { "location": "query" },
            },
          },
          {
            "path": "/upload/youtube/v3/captions",
            "resumable": true,
            "multipart": true,
            "accept": ["text/xml", "application/octet-stream", "*/*"],
            "maxSize": 104857600,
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
    download: {
      description:
        "download the media of youtube.captions.download into a file",
      arguments: z.object({
        outputName: z.string().optional().describe(
          "Data instance name for the downloaded content. Defaults to the resource identifier.",
        ),
        maxBytes: z.number().int().positive().optional().describe(
          "Fail, rather than truncate, if the content is larger than this many bytes",
        ),
        onBehalfOf: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
        tfmt: z.any().optional(),
        tlang: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["id"] !== undefined) params["id"] = String(g["id"]);
        if (args["onBehalfOf"] !== undefined) {
          params["onBehalfOf"] = String(args["onBehalfOf"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["tfmt"] !== undefined) params["tfmt"] = String(args["tfmt"]);
        if (args["tlang"] !== undefined) {
          params["tlang"] = String(args["tlang"]);
        }
        const instanceName =
          (args.outputName ?? "media-" + (params["id"] ?? "")).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        if (instanceName === "") {
          throw new Error("Data instance name is empty; pass outputName");
        }
        if (
          instanceName ===
            (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
              /\.\./g,
              "_",
            ).replace(/\0/g, "")
        ) {
          throw new Error(
            "outputName " + instanceName +
              " is this model's state instance name; downloading under it would overwrite the stored state",
          );
        }
        const { stream, contentType } = await downloadMedia(
          baseUrl,
          {
            "id": "youtube.captions.download",
            "path": "youtube/v3/captions/{id}",
            "httpMethod": "GET",
            "parameterOrder": ["id"],
            "parameters": {
              "id": { "location": "path", "required": true },
              "onBehalfOf": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "tfmt": { "location": "query" },
              "tlang": { "location": "query" },
            },
          },
          params,
          { maxBytes: args.maxBytes, altMedia: false },
          credentials,
        );
        const handle = await context.createFileWriter("media", instanceName, {
          contentType,
        }).writeStream(stream);
        return { dataHandles: [handle] };
      },
    },
    update_media: {
      description:
        "upload a local file as the media of youtube.captions.update",
      arguments: z.object({
        sourcePath: z.string().min(1).describe(
          "Path to the local file to upload. It is streamed, never read into memory whole.",
        ),
        contentType: z.string().optional().describe(
          "MIME type of the content. Defaults to application/octet-stream when the method accepts it. Accepted: text/xml, application/octet-stream, */*.",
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
        onBehalfOf: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
        part: z.any(),
        sync: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["onBehalfOf"] !== undefined) {
          params["onBehalfOf"] = String(args["onBehalfOf"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["sync"] !== undefined) params["sync"] = String(args["sync"]);
        const missingArgs = ["part"].filter((q) => params[q] === undefined);
        if (missingArgs.length > 0) {
          throw new Error(
            "update_media requires arguments: " + missingArgs.join(", "),
          );
        }
        const result = await uploadMedia(
          baseUrl,
          BASE_URL,
          {
            "id": "youtube.captions.update",
            "path": "youtube/v3/captions",
            "httpMethod": "PUT",
            "parameterOrder": ["part"],
            "parameters": {
              "onBehalfOf": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "part": { "location": "query", "required": true },
              "sync": { "location": "query" },
            },
          },
          {
            "path": "/upload/youtube/v3/captions",
            "resumable": true,
            "multipart": true,
            "accept": ["text/xml", "application/octet-stream", "*/*"],
            "maxSize": 104857600,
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
