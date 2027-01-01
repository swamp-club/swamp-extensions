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

// Auto-generated extension model for @swamp/gcp/youtube/playlists
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data Playlists.
 *
 * A `playlist` resource represents a YouTube playlist. A playlist is a collection of videos that can be viewed sequentially and shared with other users. Playlists can be `public`, `private`, or `unlisted`; playlists created with the API default to `private`. YouTube also uses playlists to identify special collections of videos for a channel, such as uploaded videos and positively rated (liked) videos. These lists are associated with a channel, and you can retrieve their playlist IDs from the [channel resource](https://developers.google.com/youtube/data/reference/rest/v3/channels). You can call [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list) to retrieve any of those lists, and [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) or [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from supported lists.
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
  "id": "youtube.playlists.insert",
  "path": "youtube/v3/playlists",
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
  "id": "youtube.playlists.update",
  "path": "youtube/v3/playlists",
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
  "id": "youtube.playlists.delete",
  "path": "youtube/v3/playlists",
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
  "id": "youtube.playlists.list",
  "path": "youtube/v3/playlists",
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
    "maxResults": {
      "location": "query",
    },
    "mine": {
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
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the playlist.",
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe("The localized playlist description.")
        .optional(),
      title: z.string().describe("The localized playlist title.").optional(),
    }),
  ).describe(
    "The `localizations` object encapsulates translations of the playlist's metadata. Each map key is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code identifying the language of the localized title and description. Read responses include this object only when the playlist has a `defaultLanguage` or translations set.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that published the playlist.",
    ).optional(),
    channelTitle: z.string().describe(
      "Output only. The channel title of the channel that the playlist belongs to.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the text in the `playlist` resource's `snippet.title` and `snippet.description` properties, specified as a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code. Required whenever `localizations` is included in the `part` parameter on `playlists.insert` and `playlists.update` requests.",
    ).optional(),
    description: z.string().describe(
      "The playlist's description. The description can be up to 5,000 characters long and can't contain HTML tags.",
    ).optional(),
    localized: z.object({
      description: z.string().describe("The localized playlist description.")
        .optional(),
      title: z.string().describe("The localized playlist title.").optional(),
    }).describe(
      "Output only. Contains either a localized title and description for the playlist or the title and description in the playlist's default language. Localized text is returned when a [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) request specifies the `hl` parameter and localized text is available in that language. Otherwise, metadata for the default language is returned. Use the `localizations` object to add, update, or delete localized metadata.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the playlist was created.",
    ).optional(),
    tags: z.array(z.string()).describe(
      "Deprecated: Keyword tags associated with the playlist. YouTube no longer supports playlist keyword tags.",
    ).optional(),
    thumbnailVideoId: z.string().describe(
      "Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.",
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
      "Output only. A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The playlist's title. The title must be 1 to 150 characters long and can't contain HTML tags.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the playlist, such as its title and description.",
  ).optional(),
  status: z.object({
    podcastStatus: z.enum(["enabled", "disabled"]).describe(
      "The playlist's podcast status. When set to `enabled`, the playlist is marked as a podcast show. This property is writable only in [`playlists.update`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/update) requests. Before setting `podcastStatus` to `enabled`, the playlist must have a square [playlist image](https://developers.google.com/youtube/data/reference/rest/v3/playlistImages/insert) (aspect ratio within 5% of 1:1), or the API returns `400 failedPrecondition`.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The playlist's privacy status. Defaults to `private` when omitted in a `playlists.insert` request.",
    ).optional(),
  }).describe(
    "The `status` object contains status information for the playlist.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body.",
  ),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and act on behalf of linked channels. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel for which the playlist is being created. This parameter is required when `onBehalfOfContentOwner` is specified, and can only be used together with it. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.",
  ).optional(),
});

const StateSchema = z.object({
  contentDetails: z.object({
    itemCount: z.number(),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  localizations: z.record(z.string(), z.unknown()).optional(),
  player: z.object({
    embedHtml: z.string(),
  }).partial().optional(),
  snippet: z.object({
    channelId: z.string(),
    channelTitle: z.string(),
    defaultLanguage: z.string(),
    description: z.string(),
    localized: z.object({
      description: z.string(),
      title: z.string(),
    }).partial(),
    publishedAt: z.string(),
    tags: z.array(z.string()),
    thumbnailVideoId: z.string(),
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
  status: z.object({
    podcastStatus: z.string(),
    privacyStatus: z.string(),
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
    "The ID that YouTube uses to uniquely identify the playlist.",
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe("The localized playlist description.")
        .optional(),
      title: z.string().describe("The localized playlist title.").optional(),
    }),
  ).describe(
    "The `localizations` object encapsulates translations of the playlist's metadata. Each map key is a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code identifying the language of the localized title and description. Read responses include this object only when the playlist has a `defaultLanguage` or translations set.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that published the playlist.",
    ).optional(),
    channelTitle: z.string().describe(
      "Output only. The channel title of the channel that the playlist belongs to.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the text in the `playlist` resource's `snippet.title` and `snippet.description` properties, specified as a [BCP-47](https://www.rfc-editor.org/info/bcp47/) language code. Required whenever `localizations` is included in the `part` parameter on `playlists.insert` and `playlists.update` requests.",
    ).optional(),
    description: z.string().describe(
      "The playlist's description. The description can be up to 5,000 characters long and can't contain HTML tags.",
    ).optional(),
    localized: z.object({
      description: z.string().describe("The localized playlist description.")
        .optional(),
      title: z.string().describe("The localized playlist title.").optional(),
    }).describe(
      "Output only. Contains either a localized title and description for the playlist or the title and description in the playlist's default language. Localized text is returned when a [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) request specifies the `hl` parameter and localized text is available in that language. Otherwise, metadata for the default language is returned. Use the `localizations` object to add, update, or delete localized metadata.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the playlist was created.",
    ).optional(),
    tags: z.array(z.string()).describe(
      "Deprecated: Keyword tags associated with the playlist. YouTube no longer supports playlist keyword tags.",
    ).optional(),
    thumbnailVideoId: z.string().describe(
      "Note: if the playlist has a custom thumbnail, this field will not be populated. The video id selected by the user that will be used as the thumbnail of this playlist. This field defaults to the first publicly viewable video in the playlist, if: 1. The user has never selected a video to be the thumbnail of the playlist. 2. The user selects a video to be the thumbnail, and then removes that video from the playlist. 3. The user selects a non-owned video to be the thumbnail, but that video becomes private, or gets deleted.",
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
      "Output only. A map of thumbnail images associated with the playlist. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The playlist's title. The title must be 1 to 150 characters long and can't contain HTML tags.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the playlist, such as its title and description.",
  ).optional(),
  status: z.object({
    podcastStatus: z.enum(["enabled", "disabled"]).describe(
      "The playlist's podcast status. When set to `enabled`, the playlist is marked as a podcast show. This property is writable only in [`playlists.update`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/update) requests. Before setting `podcastStatus` to `enabled`, the playlist must have a square [playlist image](https://developers.google.com/youtube/data/reference/rest/v3/playlistImages/insert) (aspect ratio within 5% of 1:1), or the API returns `400 failedPrecondition`.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The playlist's privacy status. Defaults to `private` when omitted in a `playlists.insert` request.",
    ).optional(),
  }).describe(
    "The `status` object contains status information for the playlist.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the `playlist` resource properties that the write operation sets as well as the properties that the API response includes. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`. You must include `snippet` and any other writable part (`status` or `localizations`) provided in the request body.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and act on behalf of linked channels. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel for which the playlist is being created. This parameter is required when `onBehalfOfContentOwner` is specified, and can only be used together with it. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.",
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

/** Swamp extension model for Google Cloud YouTube Data Playlists. Registered at `@swamp/gcp/youtube/playlists`. */
export const model = {
  type: "@swamp/gcp/youtube/playlists",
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
      toVersion: "2026.08.21.1",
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
      description: "Removed: contentDetails, player",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { contentDetails: _contentDetails, player: _player, ...rest } =
          old;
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
        "A `playlist` resource represents a YouTube playlist. A playlist is a collecti...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a playlists",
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
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["status"] !== undefined) body["status"] = g["status"];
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
      description: "Get a playlists",
      arguments: z.object({
        identifier: z.string().describe("The name of the playlists"),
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
      description: "Update playlists attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific playlists by name (e.g. one discovered by list)",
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
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["status"] !== undefined) body["status"] = g["status"];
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
      description: "Delete the playlists",
      arguments: z.object({
        identifier: z.string().describe("The name of the playlists"),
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
      description: "Sync playlists state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific playlists by name (e.g. one discovered by list)",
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
      description: "List playlists resources",
      arguments: z.object({
        channelId: z.string().describe(
          "Specifies a YouTube channel ID to return that channel's playlists. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unauthenticated requests return public playlists; authenticated requests by the channel owner or an authorized content owner also return private and unlisted playlists.",
        ).optional(),
        hl: z.string().describe(
          "Instructs the API to retrieve localized resource metadata for a specific [application language that YouTube supports](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages). The value must be a language code returned by [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list). When localized details are available in that language, `snippet.localized` contains the localized values; otherwise, `snippet.localized` contains details in the playlist's default language.",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of up to 50 YouTube playlist IDs for the resources to retrieve. Specify exactly one filter parameter (`channelId`, `id`, or `mine`). Unreadable or unsupported playlist IDs are omitted from the response.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Setting `0` returns an empty result set. When filtering by `id`, non-zero values are still validated and populate pagination metadata (`pageInfo.resultsPerPage` and page tokens), but do not limit the returned `items`.",
        ).optional(),
        mine: z.boolean().describe(
          "Set this parameter's value to `true` to return only playlists owned by the authenticated user. Requires OAuth 2.0 authorization, and setting `false` returns an error. Specify exactly one filter parameter (`channelId`, `id`, or `mine`).",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. When combining this parameter with `mine=true`, you must also specify `onBehalfOfContentOwnerChannel`.",
        ).optional(),
        onBehalfOfContentOwnerChannel: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the managed channel whose playlists are being retrieved. This parameter can only be used together with `onBehalfOfContentOwner`, and is required when using `onBehalfOfContentOwner` with `mine=true`. Both the authenticating CMS account and the specified channel must be linked to the content owner identified by `onBehalfOfContentOwner`.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `playlist` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `playlist` resource, `snippet` contains properties such as `title`, `description`, `channelId`, and `publishedAt`, so setting `part=snippet` returns all of those properties. Valid values are `contentDetails`, `id`, `localizations`, `player`, `snippet`, and `status`.",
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
        if (args["hl"] !== undefined) params["hl"] = String(args["hl"]);
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["mine"] !== undefined) params["mine"] = String(args["mine"]);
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
