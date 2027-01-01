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

// Auto-generated extension model for @swamp/gcp/youtube/subscriptions
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data Subscriptions.
 *
 * A `subscription` resource contains information about a YouTube user subscription. A subscription notifies a user when new videos are added to a channel or when another user takes one of several actions on YouTube, such as uploading a video, rating a video, or commenting on a video.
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
} from "./_lib/gcp.ts";

const BASE_URL = "https://youtube.googleapis.com/";

const INSERT_CONFIG = {
  "id": "youtube.subscriptions.insert",
  "path": "youtube/v3/subscriptions",
  "httpMethod": "POST",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "part": {
      "location": "query",
      "required": true,
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "youtube.subscriptions.delete",
  "path": "youtube/v3/subscriptions",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "id",
  ],
  "parameters": {
    "id": {
      "location": "query",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "youtube.subscriptions.list",
  "path": "youtube/v3/subscriptions",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "channelId": {
      "location": "query",
    },
    "forChannelId": {
      "location": "query",
    },
    "id": {
      "location": "query",
    },
    "maxResults": {
      "location": "query",
    },
    "mine": {
      "location": "query",
    },
    "myRecentSubscribers": {
      "location": "query",
    },
    "mySubscribers": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
      "location": "query",
    },
    "onBehalfOfContentOwnerChannel": {
      "location": "query",
    },
    "order": {
      "location": "query",
    },
    "pageToken": {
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
    activityType: z.enum([
      "subscriptionActivityTypeUnspecified",
      "all",
      "uploads",
    ]).describe(
      "The type of activity this subscription is for: `all` for all public activity or `uploads` for uploads only. `subscriptions.insert` always creates subscriptions with all public activity enabled; passing `uploads` only changes the immediate response.",
    ).optional(),
    newItemCount: z.number().int().describe(
      "Output only. The number of new items in the subscription since its content was last read. `subscriptions.list` returns `0` or `1` to indicate whether new content is available when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller), and `0` for `subscriptions.insert` and other `subscriptions.list` filters.",
    ).optional(),
    totalItemCount: z.number().int().describe(
      "Output only. The approximate number of items that the subscription points to.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains basic statistics about the subscription.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "The ID that YouTube uses to uniquely identify the subscriber's channel. The `snippet.resourceId` object identifies the channel that the user subscribed to. In `subscriptions.insert` requests, if this property is specified, it must match the authenticated user's channel ID.",
    ).optional(),
    description: z.string().describe("Output only. The subscription's details.")
      .optional(),
    publishedAt: z.string().describe(
      "The date and time that the subscription was created.",
    ).optional(),
    resourceId: z.object({
      channelId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.",
      ).optional(),
      kind: z.string().describe("The type of the API resource.").optional(),
      playlistId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.",
      ).optional(),
      videoId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.",
      ).optional(),
    }).describe(
      'The `resourceId` object contains information about the channel that the user subscribed to. For subscriptions, `resourceId.kind` is always `"youtube#channel"` and `resourceId.channelId` identifies the subscribed channel (`videoId` and `playlistId` aren\'t used). In `subscriptions.insert` requests, `snippet.resourceId.channelId` is required.',
    ).optional(),
    thumbnails: z.object({
      default: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The default thumbnail image. For a video (or a resource that refers to a video, such as a playlist item or search result), this image is 120px wide and 90px tall. For a channel, this image is 88px wide and 88px tall.",
      ).optional(),
      fhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The full high definition (1080p) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 1920px wide and 1080px tall.",
      ).optional(),
      high: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A high resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 480px wide and 360px tall. For a channel, this image is 800px wide and 800px tall.",
      ).optional(),
      maxres: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A high resolution (720p) version of the thumbnail image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 1280px wide and 720px tall.",
      ).optional(),
      medium: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A higher resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 320px wide and 180px tall. For a channel, this image is 240px wide and 240px tall.",
      ).optional(),
      qhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The quad high definition (1440p / 2K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 2560px wide and 1440px tall.",
      ).optional(),
      shortsAspectRatio: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The Shorts aspect ratio (9:16) version of the thumbnail image. This image size is available for YouTube Shorts that have a custom thumbnail set. Its dimensions depend on the uploaded image, up to 2160px wide and 3840px tall.",
      ).optional(),
      standard: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A higher resolution version of the thumbnail image than the `high` resolution image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 640px wide and 480px tall.",
      ).optional(),
      uhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The ultra-high resolution (4K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 3840px wide and 2160px tall.",
      ).optional(),
    }).describe(
      "Output only. A map of thumbnail images associated with the subscribed channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains the image URL. Subscriptions populate only the `default` (88x88 px), `medium` (240x240 px), and `high` (800x800 px) `url` fields without `width` or `height` values.",
    ).optional(),
    title: z.string().describe("Output only. The subscription's title.")
      .optional(),
  }).describe(
    "The `snippet` object contains basic details about the subscription, including its title and the channel that the user subscribed to.",
  ).optional(),
  part: z.string().describe(
    "Required. The `part` parameter serves two purposes in this operation. It identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`. Set `part` to include `snippet`, because the request body must contain the `snippet` object.",
  ),
});

const StateSchema = z.object({
  contentDetails: z.object({
    activityType: z.string(),
    newItemCount: z.number(),
    totalItemCount: z.number(),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  snippet: z.object({
    channelId: z.string(),
    description: z.string(),
    publishedAt: z.string(),
    resourceId: z.object({
      channelId: z.string(),
      kind: z.string(),
      playlistId: z.string(),
      videoId: z.string(),
    }).partial(),
    thumbnails: z.object({
      default: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      fhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      high: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      maxres: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      medium: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      qhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      shortsAspectRatio: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      standard: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      uhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
    }).partial(),
    title: z.string(),
  }).partial().optional(),
  subscriberSnippet: z.object({
    channelId: z.string(),
    description: z.string(),
    thumbnails: z.object({
      default: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      fhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      high: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      maxres: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      medium: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      qhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      shortsAspectRatio: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      standard: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
      uhd: z.object({
        height: z.number(),
        url: z.string(),
        width: z.number(),
      }).partial(),
    }).partial(),
    title: z.string(),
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
    activityType: z.enum([
      "subscriptionActivityTypeUnspecified",
      "all",
      "uploads",
    ]).describe(
      "The type of activity this subscription is for: `all` for all public activity or `uploads` for uploads only. `subscriptions.insert` always creates subscriptions with all public activity enabled; passing `uploads` only changes the immediate response.",
    ).optional(),
    newItemCount: z.number().int().describe(
      "Output only. The number of new items in the subscription since its content was last read. `subscriptions.list` returns `0` or `1` to indicate whether new content is available when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller), and `0` for `subscriptions.insert` and other `subscriptions.list` filters.",
    ).optional(),
    totalItemCount: z.number().int().describe(
      "Output only. The approximate number of items that the subscription points to.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains basic statistics about the subscription.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "The ID that YouTube uses to uniquely identify the subscriber's channel. The `snippet.resourceId` object identifies the channel that the user subscribed to. In `subscriptions.insert` requests, if this property is specified, it must match the authenticated user's channel ID.",
    ).optional(),
    description: z.string().describe("Output only. The subscription's details.")
      .optional(),
    publishedAt: z.string().describe(
      "The date and time that the subscription was created.",
    ).optional(),
    resourceId: z.object({
      channelId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a channel. This property is only present if the resourceId.kind value is youtube#channel.",
      ).optional(),
      kind: z.string().describe("The type of the API resource.").optional(),
      playlistId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a playlist. This property is only present if the resourceId.kind value is youtube#playlist.",
      ).optional(),
      videoId: z.string().describe(
        "The ID that YouTube uses to uniquely identify the referred resource, if that resource is a video. This property is only present if the resourceId.kind value is youtube#video.",
      ).optional(),
    }).describe(
      'The `resourceId` object contains information about the channel that the user subscribed to. For subscriptions, `resourceId.kind` is always `"youtube#channel"` and `resourceId.channelId` identifies the subscribed channel (`videoId` and `playlistId` aren\'t used). In `subscriptions.insert` requests, `snippet.resourceId.channelId` is required.',
    ).optional(),
    thumbnails: z.object({
      default: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The default thumbnail image. For a video (or a resource that refers to a video, such as a playlist item or search result), this image is 120px wide and 90px tall. For a channel, this image is 88px wide and 88px tall.",
      ).optional(),
      fhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The full high definition (1080p) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 1920px wide and 1080px tall.",
      ).optional(),
      high: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A high resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 480px wide and 360px tall. For a channel, this image is 800px wide and 800px tall.",
      ).optional(),
      maxres: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A high resolution (720p) version of the thumbnail image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 1280px wide and 720px tall.",
      ).optional(),
      medium: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A higher resolution version of the thumbnail image. For a video (or a resource that refers to a video), this image is 320px wide and 180px tall. For a channel, this image is 240px wide and 240px tall.",
      ).optional(),
      qhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The quad high definition (1440p / 2K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 2560px wide and 1440px tall.",
      ).optional(),
      shortsAspectRatio: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The Shorts aspect ratio (9:16) version of the thumbnail image. This image size is available for YouTube Shorts that have a custom thumbnail set. Its dimensions depend on the uploaded image, up to 2160px wide and 3840px tall.",
      ).optional(),
      standard: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "A higher resolution version of the thumbnail image than the `high` resolution image. This image size is available for some videos and other resources that refer to videos, such as playlist items or search results. This image is 640px wide and 480px tall.",
      ).optional(),
      uhd: z.object({
        height: z.number().int().describe(
          "The thumbnail image's height in pixels.",
        ).optional(),
        url: z.string().describe("The thumbnail image's URL.").optional(),
        width: z.number().int().describe(
          "The thumbnail image's width in pixels.",
        ).optional(),
      }).describe(
        "The ultra-high resolution (4K) version of the thumbnail image. This image size is available for some non-Shorts videos; YouTube generates at most one of `fhd`, `qhd`, or `uhd` based on the highest resolution the source image supports. This image is 3840px wide and 2160px tall.",
      ).optional(),
    }).describe(
      "Output only. A map of thumbnail images associated with the subscribed channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains the image URL. Subscriptions populate only the `default` (88x88 px), `medium` (240x240 px), and `high` (800x800 px) `url` fields without `width` or `height` values.",
    ).optional(),
    title: z.string().describe("Output only. The subscription's title.")
      .optional(),
  }).describe(
    "The `snippet` object contains basic details about the subscription, including its title and the channel that the user subscribed to.",
  ).optional(),
  part: z.string().describe(
    "Required. The `part` parameter serves two purposes in this operation. It identifies the properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`. Set `part` to include `snippet`, because the request body must contain the `snippet` object.",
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

/** Swamp extension model for Google Cloud YouTube Data Subscriptions. Registered at `@swamp/gcp/youtube/subscriptions`. */
export const model = {
  type: "@swamp/gcp/youtube/subscriptions",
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
      toVersion: "2026.08.21.1",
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
      toVersion: "2026.11.05.1",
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
      description: "Removed: id, subscriberSnippet",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { id: _id, subscriberSnippet: _subscriberSnippet, ...rest } = old;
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
        "A `subscription` resource contains information about a YouTube user subscript...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a subscriptions",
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
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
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
      description: "Get a subscriptions",
      arguments: z.object({
        identifier: z.string().describe("The name of the subscriptions"),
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
    delete: {
      description: "Delete the subscriptions",
      arguments: z.object({
        identifier: z.string().describe("The name of the subscriptions"),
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
      description: "Sync subscriptions state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific subscriptions by name (e.g. one discovered by list)",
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
      description: "List subscriptions resources",
      arguments: z.object({
        channelId: z.string().describe(
          "Specifies a YouTube channel ID to return that channel's public subscriptions (or the authenticated user's subscriptions when matching the caller's channel). Requests for public subscriptions don't require OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).",
        ).optional(),
        forChannelId: z.string().describe(
          "Specifies a comma-separated list of channel IDs. The API response includes only subscriptions matching those channels.",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of up to 50 YouTube subscription IDs to retrieve. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`). Requires OAuth 2.0 authorization and returns only subscriptions belonging to the authenticated user (IDs belonging to other users are skipped).",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.",
        ).optional(),
        mine: z.boolean().describe(
          "Set to `true` to retrieve a feed of the authenticated user's subscriptions (setting `false` fails with HTTP 400). Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).",
        ).optional(),
        myRecentSubscribers: z.boolean().describe(
          "Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).",
        ).optional(),
        mySubscribers: z.boolean().describe(
          "Set to `true` to retrieve subscribers of the authenticated user who have made their subscriptions public, sorted in reverse chronological order (newest first), up to 1,000 results. Only `true` is supported. Requires OAuth 2.0 authorization. Specify exactly one filter parameter (`channelId`, `id`, `mine`, `myRecentSubscribers`, or `mySubscribers`).",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the content owner specified in the parameter value. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. Although the API validates content owner authorization (and requires `onBehalfOfContentOwnerChannel` when combined with `mine=true`), `subscriptions.list` doesn't support channel delegation and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.",
        ).optional(),
        onBehalfOfContentOwnerChannel: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies a YouTube channel ID and can only be used together with `onBehalfOfContentOwner`, which is required when specifying this parameter. The authenticating CMS account must be linked to the specified content owner and have reader permissions on the specified channel. Although the API validates these permissions, `subscriptions.list` doesn't delegate subscription queries to the specified channel and evaluates user-scoped filters (`mine`, `id`, `mySubscribers`, and `myRecentSubscribers`) against the authenticated user's account.",
        ).optional(),
        order: z.string().describe(
          "Specifies how to sort returned subscriptions when listing the authenticated user's own subscriptions (`mine=true`, or `channelId` matching the caller); ignored for other filters. The default value is `relevance`. Valid values are `alphabetical` (sort alphabetically), `relevance` (sort by relevance), and `unread` (sort by order of activity).",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `subscription` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `subscription` resource, the `snippet` property contains other properties, such as a display title for the subscription. Setting `part=snippet` returns all of those nested properties. Valid values are `contentDetails`, `id`, `snippet`, and `subscriberSnippet`.",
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
        if (args["forChannelId"] !== undefined) {
          params["forChannelId"] = String(args["forChannelId"]);
        }
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["mine"] !== undefined) params["mine"] = String(args["mine"]);
        if (args["myRecentSubscribers"] !== undefined) {
          params["myRecentSubscribers"] = String(args["myRecentSubscribers"]);
        }
        if (args["mySubscribers"] !== undefined) {
          params["mySubscribers"] = String(args["mySubscribers"]);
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
        if (args["order"] !== undefined) {
          params["order"] = String(args["order"]);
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
