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

// Auto-generated extension model for @swamp/gcp/youtube/livebroadcasts
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data LiveBroadcasts.
 *
 * A `liveBroadcast` resource represents an event that is streamed as live video on YouTube.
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
  "id": "youtube.liveBroadcasts.insert",
  "path": "youtube/v3/liveBroadcasts",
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
  "id": "youtube.liveBroadcasts.update",
  "path": "youtube/v3/liveBroadcasts",
  "httpMethod": "PUT",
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

const DELETE_CONFIG = {
  "id": "youtube.liveBroadcasts.delete",
  "path": "youtube/v3/liveBroadcasts",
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
    "onBehalfOfContentOwnerChannel": {
      "location": "query",
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "youtube.liveBroadcasts.list",
  "path": "youtube/v3/liveBroadcasts",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "broadcastStatus": {
      "location": "query",
    },
    "broadcastType": {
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
  contentDetails: z.object({
    availabilityConfig: z.object({
      globalConfig: z.object({
        excludedRegionCodes: z.array(z.string()).describe(
          "Optional. Regions where the video is blocked, specified as uppercase two-letter ISO 3166-1 alpha-2 country codes.",
        ).optional(),
        interval: z.object({
          endTime: z.string().describe(
            "Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.",
          ).optional(),
          startTime: z.string().describe(
            "Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.",
          ).optional(),
        }).describe(
          "Default time window when the video is available for all non-blocked regions. Required for VODs and completed live broadcasts (pass an empty `{}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.",
        ).optional(),
      }).describe(
        "Video is available in all regions except the ones specified in the config.",
      ).optional(),
      regionsConfig: z.object({
        regionIntervals: z.array(z.object({
          interval: z.unknown().describe(
            "Time window when the video is available for the region. Required for VODs and completed live broadcasts (pass an empty `{}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.",
          ).optional(),
          regionCode: z.unknown().describe(
            "Required. Region where the video is available, specified as an uppercase two-letter ISO 3166-1 alpha-2 country code.",
          ).optional(),
        })).describe(
          "Required. A list of regions and time windows where the video is available. If a region is specified multiple times, the union of all intervals is used.",
        ).optional(),
      }).describe("Video is available in the specified regions only.")
        .optional(),
    }).describe(
      "Optional. The broadcast's region availability or restriction configuration. If unset, no region restriction is enforced. Setting this property requires creator geo-restriction eligibility (`403 forbidden` otherwise).",
    ).optional(),
    boundStreamId: z.string().describe(
      "Output only. The unique ID of the [live stream](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams) bound to the broadcast.",
    ).optional(),
    boundStreamLastUpdateTimeMs: z.string().describe(
      "The date and time that the live stream referenced by boundStreamId was last updated.",
    ).optional(),
    closedCaptionsType: z.enum([
      "closedCaptionsTypeUnspecified",
      "closedCaptionsDisabled",
      "closedCaptionsHttpPost",
      "closedCaptionsEmbedded",
    ]).describe(
      "Configures closed captioning for the broadcast. Valid values are `closedCaptionsDisabled` (the default; disables closed captions), `closedCaptionsHttpPost` (send captions using HTTP POST to the ingestion URL returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource), and `closedCaptionsEmbedded` (captions encoded in the video using EIA-608 or CEA-708). This property is unsupported with `ultraLow` latency and can't be modified once `testing` or `live` starts. Omitting both `closedCaptionsType` and `enableClosedCaptions` in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.",
    ).optional(),
    enableAutoStart: z.boolean().describe(
      "Whether the broadcast starts automatically when you begin streaming video to the bound live stream, transitioning directly to `live` without calling `liveBroadcasts.transition`. The default value is `false`. This property can be modified only before `testing` or `live` starts and while the bound ingestion is inactive. This setting can be used only for events.",
    ).optional(),
    enableAutoStop: z.boolean().describe(
      "Whether the broadcast stops automatically about one minute after you stop streaming video to the bound live stream. The default value is `false`. This setting can be used only for events.",
    ).optional(),
    enableClosedCaptions: z.boolean().describe(
      "Deprecated: Use `closedCaptionsType` instead. Whether HTTP POST closed captioning is enabled for this broadcast (`false` corresponds to `closedCaptionsDisabled`, and `true` corresponds to `closedCaptionsHttpPost`). When enabled, the captions ingestion URL is returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource. Setting this to `true` is mutually exclusive with setting `closedCaptionsType` to `closedCaptionsEmbedded`. Omitting both closed-caption properties in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.",
    ).optional(),
    enableContentEncryption: z.boolean().describe(
      "Whether YouTube enables content encryption for the broadcast. Accepted in `liveBroadcasts.insert` and returned in responses; ignored in `liveBroadcasts.update`.",
    ).optional(),
    enableDvr: z.boolean().describe(
      "Whether viewers can access DVR controls (pausing, rewinding, or fast forwarding) while watching the video. The default value is `true`. Set both `enableDvr` and `recordFromStart` to `true` to make playback available immediately after the broadcast ends. Omitting this property in `liveBroadcasts.update` preserves its existing value, and it can be updated while the broadcast is live.",
    ).optional(),
    enableEmbed: z.boolean().describe(
      "Whether the broadcast video can play in an embedded player. If you also record the video (using `recordFromStart`), this setting applies to the recorded video. The default value is `true`. Omitting this property in `liveBroadcasts.update` preserves its existing value. Enabling embedding requires live embedding eligibility for the video.",
    ).optional(),
    enableLowLatency: z.boolean().describe(
      "Deprecated: Use `latencyPreference` instead. Whether low latency is enabled for this broadcast. Incompatible with a nonzero `broadcastStreamDelayMs`. If both `enableLowLatency` and `latencyPreference` are set, they must match (`false` matches `normal`, `true` matches `low`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.",
    ).optional(),
    latencyPreference: z.enum([
      "latencyPreferenceUnspecified",
      "normal",
      "low",
      "ultraLow",
    ]).describe(
      "The broadcast latency mode. Valid values are `normal` (best for highest-quality viewer playback and higher resolutions), `low` (near real-time interaction with minimal buffering; doesn't support a nonzero `broadcastStreamDelayMs`), and `ultraLow` (real-time interaction; doesn't support closed captions, a nonzero `broadcastStreamDelayMs`, or resolutions above 1080p such as 1440p and 4K). If both `latencyPreference` and the deprecated `enableLowLatency` property are set, they must match (`normal` matches `false`, `low` matches `true`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.",
    ).optional(),
    mesh: z.string().describe(
      "The projection mesh when `projection` is `mesh`. Required if and only if `projection` is `mesh` when creating a broadcast, and can't be modified once `testing` or `live` starts. The value must be a UTF-8 string containing the base64-encoded 3D mesh data following the [Spherical Video V2 RFC specification](https://github.com/google/spatial-media/blob/master/docs/spherical-video-v2-rfc.md) for an `mshp` box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.",
    ).optional(),
    monitorStream: z.object({
      broadcastStreamDelayMs: z.number().int().describe(
        "Length of the live broadcast delay in milliseconds when `enableMonitorStream` is `true`. The default value is `0`. Nonzero delays aren't supported with `low` or `ultraLow` latency. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails` and `enableMonitorStream` is `true`.",
      ).optional(),
      embedHtml: z.string().describe(
        "Output only. HTML code that embeds a player for the monitor stream, populated when `enableMonitorStream` is `true`.",
      ).optional(),
      enableMonitorStream: z.boolean().describe(
        "Whether the monitor stream is enabled for the broadcast. When `true` (the default), YouTube streams event content to a special stream visible only to the broadcaster so you can review the video before going live, and you must change the broadcast status to `testing` before moving to `live`. Set this to `true` to use `broadcastStreamDelayMs`. When `false`, you can move directly to `live`. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails`, and can't be modified once `testing` or `live` starts.",
      ).optional(),
    }).describe(
      "The `monitorStream` object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.",
    ).optional(),
    projection: z.enum(["projectionUnspecified", "rectangular", "360", "mesh"])
      .describe(
        'The projection format of this broadcast. Valid values are `rectangular` (the default), `360`, and `mesh`. Can\'t be modified once `testing` or `live` starts. When updating `contentDetails` on a `360` broadcast after testing starts, continue to include `projection: "360"`.',
      ).optional(),
    recordFromStart: z.boolean().describe(
      "Whether YouTube automatically starts recording when the event goes live. The default value is `true`. Setting this property to `false` requires permission to modify recording settings (`403 forbidden` otherwise), and it can't be modified once the broadcast is `live`. Set both `recordFromStart` and `enableDvr` to `true` to make recorded playback available immediately after the broadcast ends; if `recordFromStart` is `true` and `enableDvr` is `false`, recorded playback can take up to one day to become available.",
    ).optional(),
    startWithSlate: z.boolean().describe(
      "This setting indicates whether the broadcast should automatically begin with an [in-stream slate](https://developers.google.com/youtube/data/live/getting-started#Displaying_Slates) when you update the broadcast's status to live. After updating the status, you then need to send a [`liveCuepoints.insert`](https://developers.google.com/youtube/data/live/reference/rest/v3/liveCuepoints/insert) request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
    ).optional(),
    stereoLayout: z.enum([
      "stereoLayoutUnspecified",
      "mono",
      "leftRight",
      "topBottom",
    ]).describe(
      "The 3D stereo layout of this broadcast. This defaults to mono.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the event's video content, such as whether the content can play in an embedded player or is recorded so viewers can watch it after the event ends.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube assigns to uniquely identify the broadcast.",
  ).optional(),
  monetizationDetails: z.object({
    cuepointSchedule: z.object({
      enabled: z.boolean().describe(
        "Whether automated midroll ad insertion is enabled (`false` by default). Required when updating `monetizationDetails` with `adsMonetizationStatus` set to `on`, except for pause-only updates that specify only `cuepointSchedule.pauseAdsUntil`. If `false`, other `cuepointSchedule` fields must be omitted.",
      ).optional(),
      pauseAdsUntil: z.string().describe(
        "Pauses automatic cuepoint insertion until this timestamp, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The timestamp can be at most 10 minutes in the future and is valid only while the broadcast is `live` and ads automation is enabled. Setting an empty string or a past timestamp resumes automatic cuepoint insertion.",
      ).optional(),
      repeatIntervalSecs: z.number().int().describe(
        "Interval frequency in seconds that api uses to insert cuepoints automatically.",
      ).optional(),
      scheduleStrategy: z.enum([
        "scheduleStrategyUnspecified",
        "concurrent",
        "nonConcurrent",
      ]).describe("The strategy to use when scheduling cuepoints.").optional(),
    }).describe(
      "Automated midroll ad cuepoint schedule for the broadcast. Required when `adsMonetizationStatus` is `on`, and must be omitted when `adsMonetizationStatus` is `off`. Pause-only updates can set only `cuepointSchedule.pauseAdsUntil` without specifying `adsMonetizationStatus` or `cuepointSchedule.enabled`.",
    ).optional(),
  }).describe(
    "The `monetizationDetails` object contains monetization details for the broadcast. This object is available only to channels eligible for monetization through the YouTube Partner Program (YPP).",
  ).optional(),
  snippet: z.object({
    actualEndTime: z.string().describe(
      "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
    ).optional(),
    actualStartTime: z.string().describe(
      "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
    ).optional(),
    categoryId: z.string().describe(
      "The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the broadcast. If omitted when creating a broadcast, YouTube assigns the Entertainment category.",
    ).optional(),
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.",
    ).optional(),
    description: z.string().describe(
      "The broadcast's description, up to 5000 characters long. You can set this field by modifying the broadcast resource or by setting the [`description`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.",
    ).optional(),
    isDefaultBroadcast: z.boolean().describe(
      "Whether this broadcast is the channel's default broadcast for the deprecated Stream Now workflow. See the [YouTube Live Streaming API revision history](https://developers.google.com/youtube/data/live/revision_history#release_notes_04_16_2020) for details. This field is read-only; setting it to `true` in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.",
    ).optional(),
    liveChatId: z.string().describe(
      "Output only. The ID of the live chat bound to this broadcast. You can use this value with `liveChatMessages`, `liveChatModerators`, and `liveChatBans` methods to manage live chat messages (see the [`liveChatMessage`](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages#LiveChatMessage) resource).",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
    ).optional(),
    scheduledEndTime: z.string().describe(
      "The date and time that the broadcast is scheduled to end.",
    ).optional(),
    scheduledStartTime: z.string().describe(
      "The date and time that the broadcast is scheduled to start.",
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
      "Output only. A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The broadcast's title, up to 100 characters long. Required when creating a broadcast. Each broadcast represents one YouTube video, so you can set this field by modifying the broadcast resource or by setting the [`title`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the event, including its title, description, start time, and end time.",
  ).optional(),
  status: z.object({
    lifeCycleStatus: z.enum([
      "lifeCycleStatusUnspecified",
      "created",
      "ready",
      "testing",
      "live",
      "complete",
      "revoked",
      "testStarting",
      "liveStarting",
    ]).describe(
      "Output only. The broadcast's status, updated using the [`liveBroadcasts.transition`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts/transition) method. Valid values are `complete` (the broadcast is finished), `created` (incomplete settings, but otherwise valid), `live` (the broadcast is visible to its audience), `liveStarting` (moving into the `live` state), `ready` (complete settings, ready to start), `revoked` (removed by admin action), `testStarting` (moving into the `testing` state), and `testing` (visible only to the partner).",
    ).optional(),
    liveBroadcastPriority: z.enum([
      "liveBroadcastPriorityUnspecified",
      "low",
      "normal",
      "high",
    ]).describe("Priority of the live broadcast event (internal state).")
      .optional(),
    madeForKids: z.boolean().describe(
      "Whether YouTube designates the broadcast as made for kids. This field is read-only; setting it in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The broadcast's privacy status. Each broadcast represents one YouTube video, so privacy settings match those supported for videos. You can set this field by modifying the broadcast resource or by setting the [`privacyStatus`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.status) field of the corresponding video resource. Valid values are `private`, `public`, and `unlisted`.",
    ).optional(),
    recordingStatus: z.enum([
      "liveBroadcastRecordingStatusUnspecified",
      "notRecording",
      "recording",
      "recorded",
    ]).describe(
      "Output only. The broadcast's recording status. Valid values are `notRecording` (the recording has not started), `recorded` (the recording is complete and can't restart), and `recording` (the recording is active).",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      "Whether the creator declares the broadcast to be made for kids. You can set this value only when creating a broadcast with `liveBroadcasts.insert`; it can't be modified in `liveBroadcasts.update`. In `liveBroadcasts.list` responses, this property is returned only when the request is authorized by the channel owner.",
    ).optional(),
  }).describe(
    "The `status` object contains information about the event's status.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`.",
  ),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.",
  ).optional(),
});

const StateSchema = z.object({
  contentDetails: z.object({
    availabilityConfig: z.object({
      globalConfig: z.object({
        excludedRegionCodes: z.array(z.string()),
        interval: z.object({
          endTime: z.string(),
          startTime: z.string(),
        }).partial(),
      }).partial(),
      regionsConfig: z.object({
        regionIntervals: z.array(
          z.object({
            interval: z.unknown(),
            regionCode: z.unknown(),
          }).partial(),
        ),
      }).partial(),
    }).partial(),
    boundStreamId: z.string(),
    boundStreamLastUpdateTimeMs: z.string(),
    closedCaptionsType: z.string(),
    enableAutoStart: z.boolean(),
    enableAutoStop: z.boolean(),
    enableClosedCaptions: z.boolean(),
    enableContentEncryption: z.boolean(),
    enableDvr: z.boolean(),
    enableEmbed: z.boolean(),
    enableLowLatency: z.boolean(),
    latencyPreference: z.string(),
    mesh: z.string(),
    monitorStream: z.object({
      broadcastStreamDelayMs: z.number(),
      embedHtml: z.string(),
      enableMonitorStream: z.boolean(),
    }).partial(),
    projection: z.string(),
    recordFromStart: z.boolean(),
    startWithSlate: z.boolean(),
    stereoLayout: z.string(),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  monetizationDetails: z.object({
    cuepointSchedule: z.object({
      enabled: z.boolean(),
      pauseAdsUntil: z.string(),
      repeatIntervalSecs: z.number(),
      scheduleStrategy: z.string(),
    }).partial(),
  }).partial().optional(),
  snippet: z.object({
    actualEndTime: z.string(),
    actualStartTime: z.string(),
    categoryId: z.string(),
    channelId: z.string(),
    description: z.string(),
    isDefaultBroadcast: z.boolean(),
    liveChatId: z.string(),
    publishedAt: z.string(),
    scheduledEndTime: z.string(),
    scheduledStartTime: z.string(),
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
  statistics: z.object({
    concurrentViewers: z.string(),
  }).partial().optional(),
  status: z.object({
    lifeCycleStatus: z.string(),
    liveBroadcastPriority: z.string(),
    madeForKids: z.boolean(),
    privacyStatus: z.string(),
    recordingStatus: z.string(),
    selfDeclaredMadeForKids: z.boolean(),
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
    availabilityConfig: z.object({
      globalConfig: z.object({
        excludedRegionCodes: z.array(z.string()).describe(
          "Optional. Regions where the video is blocked, specified as uppercase two-letter ISO 3166-1 alpha-2 country codes.",
        ).optional(),
        interval: z.object({
          endTime: z.string().describe(
            "Optional. Exclusive end of the interval. If specified, a Timestamp matching this interval will have to be before the end.",
          ).optional(),
          startTime: z.string().describe(
            "Optional. Inclusive start of the interval. If specified, a Timestamp matching this interval will have to be the same or after the start.",
          ).optional(),
        }).describe(
          "Default time window when the video is available for all non-blocked regions. Required for VODs and completed live broadcasts (pass an empty `{}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.",
        ).optional(),
      }).describe(
        "Video is available in all regions except the ones specified in the config.",
      ).optional(),
      regionsConfig: z.object({
        regionIntervals: z.array(z.object({
          interval: z.unknown().describe(
            "Time window when the video is available for the region. Required for VODs and completed live broadcasts (pass an empty `{}` object for immediate, indefinite availability); not supported for upcoming or active live broadcasts. If the start time is unspecified, the video is available immediately. If the end time is unspecified, the video is available indefinitely. Start and end times can't be more than five years in the future.",
          ).optional(),
          regionCode: z.unknown().describe(
            "Required. Region where the video is available, specified as an uppercase two-letter ISO 3166-1 alpha-2 country code.",
          ).optional(),
        })).describe(
          "Required. A list of regions and time windows where the video is available. If a region is specified multiple times, the union of all intervals is used.",
        ).optional(),
      }).describe("Video is available in the specified regions only.")
        .optional(),
    }).describe(
      "Optional. The broadcast's region availability or restriction configuration. If unset, no region restriction is enforced. Setting this property requires creator geo-restriction eligibility (`403 forbidden` otherwise).",
    ).optional(),
    boundStreamId: z.string().describe(
      "Output only. The unique ID of the [live stream](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams) bound to the broadcast.",
    ).optional(),
    boundStreamLastUpdateTimeMs: z.string().describe(
      "The date and time that the live stream referenced by boundStreamId was last updated.",
    ).optional(),
    closedCaptionsType: z.enum([
      "closedCaptionsTypeUnspecified",
      "closedCaptionsDisabled",
      "closedCaptionsHttpPost",
      "closedCaptionsEmbedded",
    ]).describe(
      "Configures closed captioning for the broadcast. Valid values are `closedCaptionsDisabled` (the default; disables closed captions), `closedCaptionsHttpPost` (send captions using HTTP POST to the ingestion URL returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource), and `closedCaptionsEmbedded` (captions encoded in the video using EIA-608 or CEA-708). This property is unsupported with `ultraLow` latency and can't be modified once `testing` or `live` starts. Omitting both `closedCaptionsType` and `enableClosedCaptions` in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.",
    ).optional(),
    enableAutoStart: z.boolean().describe(
      "Whether the broadcast starts automatically when you begin streaming video to the bound live stream, transitioning directly to `live` without calling `liveBroadcasts.transition`. The default value is `false`. This property can be modified only before `testing` or `live` starts and while the bound ingestion is inactive. This setting can be used only for events.",
    ).optional(),
    enableAutoStop: z.boolean().describe(
      "Whether the broadcast stops automatically about one minute after you stop streaming video to the bound live stream. The default value is `false`. This setting can be used only for events.",
    ).optional(),
    enableClosedCaptions: z.boolean().describe(
      "Deprecated: Use `closedCaptionsType` instead. Whether HTTP POST closed captioning is enabled for this broadcast (`false` corresponds to `closedCaptionsDisabled`, and `true` corresponds to `closedCaptionsHttpPost`). When enabled, the captions ingestion URL is returned on the bound [`liveStream`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams#LiveStream.FIELDS.content_details) resource. Setting this to `true` is mutually exclusive with setting `closedCaptionsType` to `closedCaptionsEmbedded`. Omitting both closed-caption properties in `liveBroadcasts.update` when `part` includes `contentDetails` disables captions before testing; once `testing` or `live` starts, omitting them fails if captions are enabled on the broadcast and succeeds if captions are already disabled.",
    ).optional(),
    enableContentEncryption: z.boolean().describe(
      "Whether YouTube enables content encryption for the broadcast. Accepted in `liveBroadcasts.insert` and returned in responses; ignored in `liveBroadcasts.update`.",
    ).optional(),
    enableDvr: z.boolean().describe(
      "Whether viewers can access DVR controls (pausing, rewinding, or fast forwarding) while watching the video. The default value is `true`. Set both `enableDvr` and `recordFromStart` to `true` to make playback available immediately after the broadcast ends. Omitting this property in `liveBroadcasts.update` preserves its existing value, and it can be updated while the broadcast is live.",
    ).optional(),
    enableEmbed: z.boolean().describe(
      "Whether the broadcast video can play in an embedded player. If you also record the video (using `recordFromStart`), this setting applies to the recorded video. The default value is `true`. Omitting this property in `liveBroadcasts.update` preserves its existing value. Enabling embedding requires live embedding eligibility for the video.",
    ).optional(),
    enableLowLatency: z.boolean().describe(
      "Deprecated: Use `latencyPreference` instead. Whether low latency is enabled for this broadcast. Incompatible with a nonzero `broadcastStreamDelayMs`. If both `enableLowLatency` and `latencyPreference` are set, they must match (`false` matches `normal`, `true` matches `low`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.",
    ).optional(),
    latencyPreference: z.enum([
      "latencyPreferenceUnspecified",
      "normal",
      "low",
      "ultraLow",
    ]).describe(
      "The broadcast latency mode. Valid values are `normal` (best for highest-quality viewer playback and higher resolutions), `low` (near real-time interaction with minimal buffering; doesn't support a nonzero `broadcastStreamDelayMs`), and `ultraLow` (real-time interaction; doesn't support closed captions, a nonzero `broadcastStreamDelayMs`, or resolutions above 1080p such as 1440p and 4K). If both `latencyPreference` and the deprecated `enableLowLatency` property are set, they must match (`normal` matches `false`, `low` matches `true`, and `ultraLow` requires omitting `enableLowLatency`). Can't be modified once `testing` or `live` starts.",
    ).optional(),
    mesh: z.string().describe(
      "The projection mesh when `projection` is `mesh`. Required if and only if `projection` is `mesh` when creating a broadcast, and can't be modified once `testing` or `live` starts. The value must be a UTF-8 string containing the base64-encoded 3D mesh data following the [Spherical Video V2 RFC specification](https://github.com/google/spatial-media/blob/master/docs/spherical-video-v2-rfc.md) for an `mshp` box, excluding the box size and type but including the following four reserved zero bytes for the version and flags.",
    ).optional(),
    monitorStream: z.object({
      broadcastStreamDelayMs: z.number().int().describe(
        "Length of the live broadcast delay in milliseconds when `enableMonitorStream` is `true`. The default value is `0`. Nonzero delays aren't supported with `low` or `ultraLow` latency. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails` and `enableMonitorStream` is `true`.",
      ).optional(),
      embedHtml: z.string().describe(
        "Output only. HTML code that embeds a player for the monitor stream, populated when `enableMonitorStream` is `true`.",
      ).optional(),
      enableMonitorStream: z.boolean().describe(
        "Whether the monitor stream is enabled for the broadcast. When `true` (the default), YouTube streams event content to a special stream visible only to the broadcaster so you can review the video before going live, and you must change the broadcast status to `testing` before moving to `live`. Set this to `true` to use `broadcastStreamDelayMs`. When `false`, you can move directly to `live`. This property is required in `liveBroadcasts.update` when `part` includes `contentDetails`, and can't be modified once `testing` or `live` starts.",
      ).optional(),
    }).describe(
      "The `monitorStream` object contains information about the monitor stream, which the broadcaster can use to review the event content before the broadcast stream is shown publicly.",
    ).optional(),
    projection: z.enum(["projectionUnspecified", "rectangular", "360", "mesh"])
      .describe(
        'The projection format of this broadcast. Valid values are `rectangular` (the default), `360`, and `mesh`. Can\'t be modified once `testing` or `live` starts. When updating `contentDetails` on a `360` broadcast after testing starts, continue to include `projection: "360"`.',
      ).optional(),
    recordFromStart: z.boolean().describe(
      "Whether YouTube automatically starts recording when the event goes live. The default value is `true`. Setting this property to `false` requires permission to modify recording settings (`403 forbidden` otherwise), and it can't be modified once the broadcast is `live`. Set both `recordFromStart` and `enableDvr` to `true` to make recorded playback available immediately after the broadcast ends; if `recordFromStart` is `true` and `enableDvr` is `false`, recorded playback can take up to one day to become available.",
    ).optional(),
    startWithSlate: z.boolean().describe(
      "This setting indicates whether the broadcast should automatically begin with an [in-stream slate](https://developers.google.com/youtube/data/live/getting-started#Displaying_Slates) when you update the broadcast's status to live. After updating the status, you then need to send a [`liveCuepoints.insert`](https://developers.google.com/youtube/data/live/reference/rest/v3/liveCuepoints/insert) request that sets the cuepoint's eventState to end to remove the in-stream slate and make your broadcast stream visible to viewers.",
    ).optional(),
    stereoLayout: z.enum([
      "stereoLayoutUnspecified",
      "mono",
      "leftRight",
      "topBottom",
    ]).describe(
      "The 3D stereo layout of this broadcast. This defaults to mono.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the event's video content, such as whether the content can play in an embedded player or is recorded so viewers can watch it after the event ends.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube assigns to uniquely identify the broadcast.",
  ).optional(),
  monetizationDetails: z.object({
    cuepointSchedule: z.object({
      enabled: z.boolean().describe(
        "Whether automated midroll ad insertion is enabled (`false` by default). Required when updating `monetizationDetails` with `adsMonetizationStatus` set to `on`, except for pause-only updates that specify only `cuepointSchedule.pauseAdsUntil`. If `false`, other `cuepointSchedule` fields must be omitted.",
      ).optional(),
      pauseAdsUntil: z.string().describe(
        "Pauses automatic cuepoint insertion until this timestamp, in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The timestamp can be at most 10 minutes in the future and is valid only while the broadcast is `live` and ads automation is enabled. Setting an empty string or a past timestamp resumes automatic cuepoint insertion.",
      ).optional(),
      repeatIntervalSecs: z.number().int().describe(
        "Interval frequency in seconds that api uses to insert cuepoints automatically.",
      ).optional(),
      scheduleStrategy: z.enum([
        "scheduleStrategyUnspecified",
        "concurrent",
        "nonConcurrent",
      ]).describe("The strategy to use when scheduling cuepoints.").optional(),
    }).describe(
      "Automated midroll ad cuepoint schedule for the broadcast. Required when `adsMonetizationStatus` is `on`, and must be omitted when `adsMonetizationStatus` is `off`. Pause-only updates can set only `cuepointSchedule.pauseAdsUntil` without specifying `adsMonetizationStatus` or `cuepointSchedule.enabled`.",
    ).optional(),
  }).describe(
    "The `monetizationDetails` object contains monetization details for the broadcast. This object is available only to channels eligible for monetization through the YouTube Partner Program (YPP).",
  ).optional(),
  snippet: z.object({
    actualEndTime: z.string().describe(
      "The date and time that the broadcast actually ended. This information is only available once the broadcast's state is complete.",
    ).optional(),
    actualStartTime: z.string().describe(
      "The date and time that the broadcast actually started. This information is only available once the broadcast's state is live.",
    ).optional(),
    categoryId: z.string().describe(
      "The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the broadcast. If omitted when creating a broadcast, YouTube assigns the Entertainment category.",
    ).optional(),
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that is publishing the broadcast.",
    ).optional(),
    description: z.string().describe(
      "The broadcast's description, up to 5000 characters long. You can set this field by modifying the broadcast resource or by setting the [`description`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.",
    ).optional(),
    isDefaultBroadcast: z.boolean().describe(
      "Whether this broadcast is the channel's default broadcast for the deprecated Stream Now workflow. See the [YouTube Live Streaming API revision history](https://developers.google.com/youtube/data/live/revision_history#release_notes_04_16_2020) for details. This field is read-only; setting it to `true` in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.",
    ).optional(),
    liveChatId: z.string().describe(
      "Output only. The ID of the live chat bound to this broadcast. You can use this value with `liveChatMessages`, `liveChatModerators`, and `liveChatBans` methods to manage live chat messages (see the [`liveChatMessage`](https://developers.google.com/youtube/data/reference/rest/v3/liveChatMessages#LiveChatMessage) resource).",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the broadcast was added to YouTube's live broadcast schedule.",
    ).optional(),
    scheduledEndTime: z.string().describe(
      "The date and time that the broadcast is scheduled to end.",
    ).optional(),
    scheduledStartTime: z.string().describe(
      "The date and time that the broadcast is scheduled to start.",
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
      "Output only. A map of thumbnail images associated with the broadcast. For each nested object in this object, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The broadcast's title, up to 100 characters long. Required when creating a broadcast. Each broadcast represents one YouTube video, so you can set this field by modifying the broadcast resource or by setting the [`title`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.snippet) field of the corresponding video resource.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the event, including its title, description, start time, and end time.",
  ).optional(),
  status: z.object({
    lifeCycleStatus: z.enum([
      "lifeCycleStatusUnspecified",
      "created",
      "ready",
      "testing",
      "live",
      "complete",
      "revoked",
      "testStarting",
      "liveStarting",
    ]).describe(
      "Output only. The broadcast's status, updated using the [`liveBroadcasts.transition`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts/transition) method. Valid values are `complete` (the broadcast is finished), `created` (incomplete settings, but otherwise valid), `live` (the broadcast is visible to its audience), `liveStarting` (moving into the `live` state), `ready` (complete settings, ready to start), `revoked` (removed by admin action), `testStarting` (moving into the `testing` state), and `testing` (visible only to the partner).",
    ).optional(),
    liveBroadcastPriority: z.enum([
      "liveBroadcastPriorityUnspecified",
      "low",
      "normal",
      "high",
    ]).describe("Priority of the live broadcast event (internal state).")
      .optional(),
    madeForKids: z.boolean().describe(
      "Whether YouTube designates the broadcast as made for kids. This field is read-only; setting it in `liveBroadcasts.insert` or changing it in `liveBroadcasts.update` returns an error.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The broadcast's privacy status. Each broadcast represents one YouTube video, so privacy settings match those supported for videos. You can set this field by modifying the broadcast resource or by setting the [`privacyStatus`](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.status) field of the corresponding video resource. Valid values are `private`, `public`, and `unlisted`.",
    ).optional(),
    recordingStatus: z.enum([
      "liveBroadcastRecordingStatusUnspecified",
      "notRecording",
      "recording",
      "recorded",
    ]).describe(
      "Output only. The broadcast's recording status. Valid values are `notRecording` (the recording has not started), `recorded` (the recording is complete and can't restart), and `recording` (the recording is active).",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      "Whether the creator declares the broadcast to be made for kids. You can set this value only when creating a broadcast with `liveBroadcasts.insert`; it can't be modified in `liveBroadcasts.update`. In `liveBroadcasts.list` responses, this property is returned only when the request is authorized by the channel owner.",
    ).optional(),
  }).describe(
    "The `status` object contains information about the event's status.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the properties that the write operation sets as well as the properties that the API response includes. Settable parts are `contentDetails`, `snippet`, and `status`. Response parts are `contentDetails`, `id`, `monetizationDetails`, `snippet`, `statistics`, and `status`.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.",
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

/** Swamp extension model for Google Cloud YouTube Data LiveBroadcasts. Registered at `@swamp/gcp/youtube/livebroadcasts`. */
export const model = {
  type: "@swamp/gcp/youtube/livebroadcasts",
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
      toVersion: "2026.08.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.21.1",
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
      description: "Removed: statistics",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { statistics: _statistics, ...rest } = old;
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
        "A `liveBroadcast` resource represents an event that is streamed as live video...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a liveBroadcasts",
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
        if (g["monetizationDetails"] !== undefined) {
          body["monetizationDetails"] = g["monetizationDetails"];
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
      description: "Get a liveBroadcasts",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveBroadcasts"),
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
      description: "Update liveBroadcasts attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific liveBroadcasts by name (e.g. one discovered by list)",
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
        if (g["monetizationDetails"] !== undefined) {
          body["monetizationDetails"] = g["monetizationDetails"];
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
      description: "Delete the liveBroadcasts",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveBroadcasts"),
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
      description: "Sync liveBroadcasts state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific liveBroadcasts by name (e.g. one discovered by list)",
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
      description: "List liveBroadcasts resources",
      arguments: z.object({
        broadcastStatus: z.string().describe(
          "Filters results to broadcasts with the specified status. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`). Valid values are `active` (live broadcasts), `all` (all broadcasts), `completed` (ended broadcasts), and `upcoming` (broadcasts that haven't started).",
        ).optional(),
        broadcastType: z.string().describe(
          "Filters results to broadcasts of the specified type. The default value is `event`. Valid values are `all` (behaves identically to `event`), `event` (event broadcasts), and `persistent` (returns empty results because the Stream Now workflow is deprecated).",
        ).optional(),
        id: z.string().describe(
          "A comma-separated list of YouTube broadcast IDs to retrieve. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).",
        ).optional(),
        maxResults: z.number().describe(
          "The maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Applies only to `broadcastStatus` and `mine` queries; `id` lookups return all matching broadcasts without capping or pagination.",
        ).optional(),
        mine: z.boolean().describe(
          "Set to `true` to retrieve only broadcasts owned by the authenticated user. You must specify exactly one filter parameter per request (`broadcastStatus`, `id`, or `mine`).",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Indicates that the request's authorization credentials identify a YouTube CMS user acting on behalf of the specified content owner, allowing partners that manage multiple channels to authenticate once and access data for linked channels. The CMS account must be linked to the specified YouTube content owner.",
        ).optional(),
        onBehalfOfContentOwnerChannel: z.string().describe(
          "Intended exclusively for YouTube content partners and valid only in an [authorized request](https://developers.google.com/youtube/data/guides/authentication). Specifies the YouTube channel ID of the channel to act on behalf of for this broadcast request. Required whenever `onBehalfOfContentOwner` is set, and usable only in conjunction with that parameter. The CMS account must be linked to the content owner specified by `onBehalfOfContentOwner`, and that content owner must link the channel specified by `onBehalfOfContentOwnerChannel`.",
        ).optional(),
        part: z.string().describe(
          "Required. A comma-separated list of one or more `liveBroadcast` resource properties that the API response includes. Valid values are `id`, `snippet`, `contentDetails`, `monetizationDetails`, `status`, and `statistics`.",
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
        if (args["broadcastStatus"] !== undefined) {
          params["broadcastStatus"] = String(args["broadcastStatus"]);
        }
        if (args["broadcastType"] !== undefined) {
          params["broadcastType"] = String(args["broadcastType"]);
        }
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
    bind: {
      description: "bind",
      arguments: z.object({
        onBehalfOfContentOwner: z.any().optional(),
        onBehalfOfContentOwnerChannel: z.any().optional(),
        streamId: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["id"] !== undefined) params["id"] = String(g["id"]);
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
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
        if (args["streamId"] !== undefined) {
          params["streamId"] = String(args["streamId"]);
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.liveBroadcasts.bind",
            "path": "youtube/v3/liveBroadcasts/bind",
            "httpMethod": "POST",
            "parameterOrder": ["id", "part"],
            "parameters": {
              "id": { "location": "query", "required": true },
              "onBehalfOfContentOwner": { "location": "query" },
              "onBehalfOfContentOwnerChannel": { "location": "query" },
              "part": { "location": "query", "required": true },
              "streamId": { "location": "query" },
            },
          },
          params,
          {},
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    insert_cuepoint: {
      description: "insert cuepoint",
      arguments: z.object({
        cueType: z.any().optional(),
        durationSecs: z.any().optional(),
        etag: z.any().optional(),
        insertionOffsetTimeMs: z.any().optional(),
        walltimeMs: z.any().optional(),
        id: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
        onBehalfOfContentOwnerChannel: z.any().optional(),
        part: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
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
        if (args["cueType"] !== undefined) body["cueType"] = args["cueType"];
        if (args["durationSecs"] !== undefined) {
          body["durationSecs"] = args["durationSecs"];
        }
        if (args["etag"] !== undefined) body["etag"] = args["etag"];
        if (args["insertionOffsetTimeMs"] !== undefined) {
          body["insertionOffsetTimeMs"] = args["insertionOffsetTimeMs"];
        }
        if (args["walltimeMs"] !== undefined) {
          body["walltimeMs"] = args["walltimeMs"];
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.liveBroadcasts.insertCuepoint",
            "path": "youtube/v3/liveBroadcasts/cuepoint",
            "httpMethod": "POST",
            "parameterOrder": [],
            "parameters": {
              "id": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "onBehalfOfContentOwnerChannel": { "location": "query" },
              "part": { "location": "query" },
            },
          },
          params,
          body,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    transition: {
      description: "transition",
      arguments: z.object({
        onBehalfOfContentOwner: z.any().optional(),
        onBehalfOfContentOwnerChannel: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["id"] !== undefined) params["id"] = String(g["id"]);
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          (g.name?.toString() ?? "current").replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, ""),
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        params["broadcastStatus"] = existing["broadcastStatus"]?.toString() ??
          g["broadcastStatus"]?.toString() ?? "";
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
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.liveBroadcasts.transition",
            "path": "youtube/v3/liveBroadcasts/transition",
            "httpMethod": "POST",
            "parameterOrder": ["broadcastStatus", "id", "part"],
            "parameters": {
              "broadcastStatus": { "location": "query", "required": true },
              "id": { "location": "query", "required": true },
              "onBehalfOfContentOwner": { "location": "query" },
              "onBehalfOfContentOwnerChannel": { "location": "query" },
              "part": { "location": "query", "required": true },
            },
          },
          params,
          {},
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
  },
};
