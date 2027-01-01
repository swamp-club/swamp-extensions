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

// Auto-generated extension model for @swamp/gcp/youtube/channelsections
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data ChannelSections.
 *
 * A `channelSection` resource contains information about a set of videos that a channel has chosen to feature. For example, a section can feature a channel's latest uploads, most popular uploads, or videos from one or more playlists. A channel can create a maximum of 10 channel sections.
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

const BASE_URL = "https://youtube.googleapis.com/";

const INSERT_CONFIG = {
  "id": "youtube.channelSections.insert",
  "path": "youtube/v3/channelSections",
  "httpMethod": "POST",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "onBehalfOfContentOwnerChannel": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
  },
} as const;

const UPDATE_CONFIG = {
  "id": "youtube.channelSections.update",
  "path": "youtube/v3/channelSections",
  "httpMethod": "PUT",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "youtube.channelSections.delete",
  "path": "youtube/v3/channelSections",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "id",
  ],
  "parameters": {
    "id": {
      "location": "query",
      "required": true,
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "youtube.channelSections.list",
  "path": "youtube/v3/channelSections",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "channelId": {
      "location": "query",
    },
    "hl": {
      "location": "query",
    },
    "id": {
      "location": "query",
    },
    "mine": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "part": {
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
  contentDetails: z.object({
    channels: z.array(z.string()).describe(
      "A list of 1 to 100 unique public channel IDs featured in a channel section. Specify this property only when `snippet.type` is `multipleChannels`. The API returns `channelsNotExpected` for `singlePlaylist` and `multiplePlaylists` sections and ignores the property for other section types.",
    ).optional(),
    playlists: z.array(z.string()).describe(
      "A list of one or more unique public playlist IDs featured in a channel section. Specify this property only when `snippet.type` is `singlePlaylist` or `multiplePlaylists`. The API returns `playlistsNotExpected` for `multipleChannels` sections and ignores the property for other section types. For `singlePlaylist`, specify exactly one playlist ID. For `multiplePlaylists`, specify between 1 and 100 playlist IDs.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains details about the channel section's content, such as a list of playlists or channels featured in the section.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the channel section.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that published the channel section.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the channel section's default title and description.",
    ).optional(),
    localized: z.object({
      title: z.string().describe(
        "The localized strings for channel section's title.",
      ).optional(),
    }).describe("Localized title, read-only.").optional(),
    position: z.number().int().describe(
      "The section's position on the channel page. This property uses a 0-based index, where `0` identifies the first section, `1` identifies the second section, and so forth. When omitted in a `channelSections.insert` request, the new section is appended to the end of the channel's sections; however, if the channel already has sections, the insert response returns the first existing section (`position` `0`) instead of the newly created section. When omitted in a `channelSections.update` request, the section keeps its existing position.",
    ).optional(),
    style: z.enum([
      "channelsectionStyleUnspecified",
      "horizontalRow",
      "verticalList",
    ]).describe("The style of the channel section.").optional(),
    title: z.string().describe(
      "The section's title. This property should be set when `snippet.type` is `multiplePlaylists` or `multipleChannels` and has a maximum length of 100 bytes.",
    ).optional(),
    type: z.enum([
      "channelsectionTypeUndefined",
      "singlePlaylist",
      "multiplePlaylists",
      "popularUploads",
      "recentUploads",
      "likes",
      "allPlaylists",
      "likedPlaylists",
      "recentPosts",
      "recentActivity",
      "liveEvents",
      "upcomingEvents",
      "completedEvents",
      "multipleChannels",
      "postedVideos",
      "postedPlaylists",
      "subscriptions",
    ]).describe(
      "The channel section's type. `channelsectionTypeUndefined` is returned in read responses for channel section types that the API doesn't represent and can't be set in `channelSections.insert` or `channelSections.update` requests.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the channel section, such as its type, title, and position.",
  ).optional(),
  targeting: z.object({
    countries: z.array(z.string()).describe(
      "The country the channel section is targeting.",
    ).optional(),
    languages: z.array(z.string()).describe(
      "The language the channel section is targeting.",
    ).optional(),
    regions: z.array(z.string()).describe(
      "The region the channel section is targeting.",
    ).optional(),
  }).describe(
    "The targeting object contains basic targeting settings about the channel section.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.",
  ),
  onBehalfOfContentOwner: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To add a channel section to a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel to which the channel section is being added. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner; without it, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.",
  ).optional(),
});

const StateSchema = z.object({
  contentDetails: z.object({
    channels: z.array(z.string()),
    playlists: z.array(z.string()),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  localizations: z.record(z.string(), z.unknown()).optional(),
  snippet: z.object({
    channelId: z.string(),
    defaultLanguage: z.string(),
    localized: z.object({
      title: z.string(),
    }).partial(),
    position: z.number(),
    style: z.string(),
    title: z.string(),
    type: z.string(),
  }).partial().optional(),
  targeting: z.object({
    countries: z.array(z.string()),
    languages: z.array(z.string()),
    regions: z.array(z.string()),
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
  contentDetails: z.object({
    channels: z.array(z.string()).describe(
      "A list of 1 to 100 unique public channel IDs featured in a channel section. Specify this property only when `snippet.type` is `multipleChannels`. The API returns `channelsNotExpected` for `singlePlaylist` and `multiplePlaylists` sections and ignores the property for other section types.",
    ).optional(),
    playlists: z.array(z.string()).describe(
      "A list of one or more unique public playlist IDs featured in a channel section. Specify this property only when `snippet.type` is `singlePlaylist` or `multiplePlaylists`. The API returns `playlistsNotExpected` for `multipleChannels` sections and ignores the property for other section types. For `singlePlaylist`, specify exactly one playlist ID. For `multiplePlaylists`, specify between 1 and 100 playlist IDs.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains details about the channel section's content, such as a list of playlists or channels featured in the section.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the channel section.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that published the channel section.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the channel section's default title and description.",
    ).optional(),
    localized: z.object({
      title: z.string().describe(
        "The localized strings for channel section's title.",
      ).optional(),
    }).describe("Localized title, read-only.").optional(),
    position: z.number().int().describe(
      "The section's position on the channel page. This property uses a 0-based index, where `0` identifies the first section, `1` identifies the second section, and so forth. When omitted in a `channelSections.insert` request, the new section is appended to the end of the channel's sections; however, if the channel already has sections, the insert response returns the first existing section (`position` `0`) instead of the newly created section. When omitted in a `channelSections.update` request, the section keeps its existing position.",
    ).optional(),
    style: z.enum([
      "channelsectionStyleUnspecified",
      "horizontalRow",
      "verticalList",
    ]).describe("The style of the channel section.").optional(),
    title: z.string().describe(
      "The section's title. This property should be set when `snippet.type` is `multiplePlaylists` or `multipleChannels` and has a maximum length of 100 bytes.",
    ).optional(),
    type: z.enum([
      "channelsectionTypeUndefined",
      "singlePlaylist",
      "multiplePlaylists",
      "popularUploads",
      "recentUploads",
      "likes",
      "allPlaylists",
      "likedPlaylists",
      "recentPosts",
      "recentActivity",
      "liveEvents",
      "upcomingEvents",
      "completedEvents",
      "multipleChannels",
      "postedVideos",
      "postedPlaylists",
      "subscriptions",
    ]).describe(
      "The channel section's type. `channelsectionTypeUndefined` is returned in read responses for channel section types that the API doesn't represent and can't be set in `channelSections.insert` or `channelSections.update` requests.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the channel section, such as its type, title, and position.",
  ).optional(),
  targeting: z.object({
    countries: z.array(z.string()).describe(
      "The country the channel section is targeting.",
    ).optional(),
    languages: z.array(z.string()).describe(
      "The language the channel section is targeting.",
    ).optional(),
    regions: z.array(z.string()).describe(
      "The region the channel section is targeting.",
    ).optional(),
  }).describe(
    "The targeting object contains basic targeting settings about the channel section.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: identifies the properties that the write operation sets and the properties that the API response includes. Valid values are `contentDetails`, `id`, and `snippet`. You must include `snippet`, and you must also include `contentDetails` when `snippet.type` is `singlePlaylist`, `multiplePlaylists`, or `multipleChannels`.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To add a channel section to a channel managed by the content owner, also specify the `onBehalfOfContentOwnerChannel` parameter.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwnerChannel` parameter specifies the YouTube channel ID of the channel to which the channel section is being added. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner; without it, the request targets the authenticated user's own channel. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.",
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

/** Swamp extension model for Google Cloud YouTube Data ChannelSections. Registered at `@swamp/gcp/youtube/channelsections`. */
export const model = {
  type: "@swamp/gcp/youtube/channelsections",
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
        "A `channelSection` resource contains information about a set of videos that a...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a channelSections",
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
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["targeting"] !== undefined) body["targeting"] = g["targeting"];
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
      description: "Get a channelSections",
      arguments: z.object({
        identifier: z.string().describe("The name of the channelSections"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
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
      description: "Update channelSections attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific channelSections by name (e.g. one discovered by list)",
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
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["targeting"] !== undefined) body["targeting"] = g["targeting"];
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
      description: "Delete the channelSections",
      arguments: z.object({
        identifier: z.string().describe("The name of the channelSections"),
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
      description: "Sync channelSections state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific channelSections by name (e.g. one discovered by list)",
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
      description: "List channelSections resources",
      arguments: z.object({
        channelId: z.string().describe(
          "Specifies a YouTube channel ID to retrieve only that channel's sections. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `channelId` don't require OAuth 2.0 authorization for public channels.",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of IDs that uniquely identify the `channelSection` resources to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Requests that specify `id` don't require OAuth 2.0 authorization for public channels.",
        ).optional(),
        mine: z.boolean().describe(
          "Set this parameter's value to `true` to retrieve a feed of the channel sections associated with the authenticated user's YouTube channel. Requires OAuth 2.0 authorization and can't be combined with `onBehalfOfContentOwner`. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. The `onBehalfOfContentOwner` parameter indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with `mine=true`.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `channelSection` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channelSection` resource, the `snippet` property contains properties such as a display title for the section. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, and `snippet`.",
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
        if (args["channelId"] !== undefined) {
          params["channelId"] = String(args["channelId"]);
        }
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["mine"] !== undefined) params["mine"] = String(args["mine"]);
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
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
  },
};
