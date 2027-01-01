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

// Auto-generated extension model for @swamp/gcp/youtube/livestreams
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data LiveStreams.
 *
 * A `liveStream` resource contains information about the video stream that you are transmitting to YouTube. The stream provides the content that is broadcast to YouTube users. Once created, a `liveStream` resource can be bound to one or more [`liveBroadcast`](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts) resources.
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
  "id": "youtube.liveStreams.insert",
  "path": "youtube/v3/liveStreams",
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
  "id": "youtube.liveStreams.update",
  "path": "youtube/v3/liveStreams",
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
  "id": "youtube.liveStreams.delete",
  "path": "youtube/v3/liveStreams",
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
  "id": "youtube.liveStreams.list",
  "path": "youtube/v3/liveStreams",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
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
  cdn: z.object({
    format: z.string().describe(
      "Deprecated: No longer supported; any supplied value is ignored. Use `cdn.frameRate` and `cdn.resolution` instead to specify the frame rate and resolution separately.",
    ).optional(),
    frameRate: z.enum(["30fps", "60fps", "variable"]).describe(
      "The frame rate of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's frame rate; when using `variable`, you must also set `cdn.resolution` to `variable`. The `60fps` value is only valid when `cdn.resolution` is `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).",
    ).optional(),
    ingestionInfo: z.object({
      backupIngestionAddress: z.string().describe(
        "Output only. The backup ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You have the option of simultaneously streaming the content that you are sending to `ingestionAddress` to this URL.",
      ).optional(),
      ingestionAddress: z.string().describe(
        "Output only. The primary ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.",
      ).optional(),
      rtmpsBackupIngestionAddress: z.string().describe(
        "Output only. The backup ingestion URL that you should use to stream video to YouTube instead of `backupIngestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams.",
      ).optional(),
      rtmpsIngestionAddress: z.string().describe(
        "Output only. The primary ingestion URL that you should use to stream video to YouTube instead of `ingestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.",
      ).optional(),
      streamName: z.string().describe(
        "Output only. The stream name that YouTube assigns to the video stream.",
      ).optional(),
    }).describe(
      "Output only. The `ingestionInfo` object contains information that YouTube provides that you need to transmit your stream to YouTube.",
    ).optional(),
    ingestionType: z.enum(["rtmp", "dash", "webrtc", "hls"]).describe(
      "The method or protocol used to transmit the video stream. The `rtmp` value includes RTMPS.",
    ).optional(),
    resolution: z.enum([
      "240p",
      "360p",
      "480p",
      "720p",
      "1080p",
      "1440p",
      "2160p",
      "variable",
    ]).describe(
      "The resolution of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's resolution; when using `variable`, you must also set `cdn.frameRate` to `variable`. Setting `cdn.frameRate` to `60fps` requires a resolution of `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).",
    ).optional(),
  }).describe(
    "The `cdn` object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
  ).optional(),
  contentDetails: z.object({
    closedCaptionsIngestionUrl: z.string().describe(
      "Output only. The ingestion URL where the closed captions of this stream are sent.",
    ).optional(),
    isReusable: z.boolean().describe(
      "Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. The default value is `true`, and this property can't be changed after the stream is created. If you set this value to `false`, the stream isn't reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: * A non-reusable stream can only be bound to one broadcast. * A non-reusable stream might be deleted by an automated process after the broadcast ends. * The [`liveStreams.list`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/list) method doesn't list non-reusable streams if you call the method and set the `mine` parameter to `true`. The only way to retrieve the resource for a non-reusable stream using that method is to specify the stream's `id` parameter.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the stream, including the closed captions ingestion URL.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube assigns to uniquely identify the stream.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.",
    ).optional(),
    description: z.string().describe(
      "The stream's description. The value can't exceed 10,000 bytes (UTF-8 encoded) and can't contain `` characters. Leading and trailing whitespace is trimmed.",
    ).optional(),
    isDefaultStream: z.boolean().describe(
      "Output only. Deprecated: Indicates whether this stream is the channel's default stream. YouTube stopped creating default streams in October 2020, so this value is `false` for streams created after that time.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the stream was created.",
    ).optional(),
    title: z.string().describe(
      "The stream's title. The value must be between 1 and 128 characters long and can't contain `` characters. Leading and trailing whitespace is trimmed.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the stream, including its channel, title, and description.",
  ).optional(),
  status: z.object({
    healthStatus: z.object({
      configurationIssues: z.array(z.object({
        description: z.string().describe(
          "Output only. A detailed description of the issue and, when possible, how to resolve it. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for details.",
        ).optional(),
        reason: z.string().describe(
          "Output only. A short description of the issue. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for the reason associated with each issue type.",
        ).optional(),
        severity: z.enum(["info", "warning", "error"]).describe(
          "Output only. Indicates how severe the issue is to the stream. `info` means the video is broadcast to viewers with no adverse effect on performance; `warning` means the video is broadcast to viewers, but performance isn't optimal; `error` means the video can't be broadcast to viewers.",
        ).optional(),
        type: z.enum([
          "gopSizeOver",
          "gopSizeLong",
          "gopSizeShort",
          "openGop",
          "badContainer",
          "audioBitrateHigh",
          "audioBitrateLow",
          "audioSampleRate",
          "bitrateHigh",
          "bitrateLow",
          "audioCodec",
          "videoCodec",
          "noAudioStream",
          "noVideoStream",
          "multipleVideoStreams",
          "multipleAudioStreams",
          "audioTooManyChannels",
          "interlacedVideo",
          "frameRateHigh",
          "resolutionMismatch",
          "videoCodecMismatch",
          "videoInterlaceMismatch",
          "videoProfileMismatch",
          "videoBitrateMismatch",
          "framerateMismatch",
          "gopMismatch",
          "audioSampleRateMismatch",
          "audioStereoMismatch",
          "audioCodecMismatch",
          "audioBitrateMismatch",
          "videoResolutionSuboptimal",
          "videoResolutionUnsupported",
          "videoIngestionStarved",
          "videoIngestionFasterThanRealtime",
        ]).describe(
          "Output only. Identifies the type of configuration issue affecting the stream. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for issue details. The `videoResolutionSuboptimal` enum value isn't emitted.",
        ).optional(),
      })).describe(
        "Output only. A list of configuration issues affecting the stream.",
      ).optional(),
      lastUpdateTimeSeconds: z.string().describe(
        "Output only. The last time that the stream's health status was updated, as a UNIX timestamp in seconds. The API doesn't populate this field.",
      ).optional(),
      status: z.enum(["good", "ok", "bad", "noData", "revoked"]).describe(
        "Output only. The health status code of the stream. Live health data is populated only when `status.streamStatus` is `active`; otherwise the value is `noData`. Valid values: `good` (no configuration issues with severity `warning` or worse), `ok` (one or more configuration issues with severity `warning`, and none with severity `error`), `bad` (one or more configuration issues with severity `error`), and `noData` (YouTube's live streaming servers have no health information for the stream). The `revoked` enum value isn't returned.",
      ).optional(),
    }).describe(
      "Output only. Contains information about the live stream's health status, which helps identify, diagnose, and resolve streaming problems.",
    ).optional(),
    streamStatus: z.enum(["created", "ready", "active", "inactive", "error"])
      .describe(
        "Output only. The stream's status. The API returns `ready` (the stream has valid CDN settings), `active` (YouTube is receiving data on the stream), or `inactive` (YouTube isn't receiving data on the stream). Legacy enum values `created` (stream created without valid CDN settings) and `error` (an error condition exists on the stream) aren't returned.",
      ).optional(),
  }).describe(
    "The `status` object contains information about the live stream's status.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.",
  ),
  onBehalfOfContentOwner: z.string().describe(
    "This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.",
  ).optional(),
});

const StateSchema = z.object({
  cdn: z.object({
    format: z.string(),
    frameRate: z.string(),
    ingestionInfo: z.object({
      backupIngestionAddress: z.string(),
      ingestionAddress: z.string(),
      rtmpsBackupIngestionAddress: z.string(),
      rtmpsIngestionAddress: z.string(),
      streamName: z.string(),
    }).partial(),
    ingestionType: z.string(),
    resolution: z.string(),
  }).partial().optional(),
  contentDetails: z.object({
    closedCaptionsIngestionUrl: z.string(),
    isReusable: z.boolean(),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  snippet: z.object({
    channelId: z.string(),
    description: z.string(),
    isDefaultStream: z.boolean(),
    publishedAt: z.string(),
    title: z.string(),
  }).partial().optional(),
  status: z.object({
    healthStatus: z.object({
      configurationIssues: z.array(
        z.object({
          description: z.string(),
          reason: z.string(),
          severity: z.string(),
          type: z.string(),
        }).partial(),
      ),
      lastUpdateTimeSeconds: z.string(),
      status: z.string(),
    }).partial(),
    streamStatus: z.string(),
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
  cdn: z.object({
    format: z.string().describe(
      "Deprecated: No longer supported; any supplied value is ignored. Use `cdn.frameRate` and `cdn.resolution` instead to specify the frame rate and resolution separately.",
    ).optional(),
    frameRate: z.enum(["30fps", "60fps", "variable"]).describe(
      "The frame rate of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's frame rate; when using `variable`, you must also set `cdn.resolution` to `variable`. The `60fps` value is only valid when `cdn.resolution` is `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).",
    ).optional(),
    ingestionInfo: z.object({
      backupIngestionAddress: z.string().describe(
        "Output only. The backup ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You have the option of simultaneously streaming the content that you are sending to `ingestionAddress` to this URL.",
      ).optional(),
      ingestionAddress: z.string().describe(
        "Output only. The primary ingestion URL that you should use to stream video to YouTube if you use RTMP, DASH, or HLS. You must stream video to this URL. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.",
      ).optional(),
      rtmpsBackupIngestionAddress: z.string().describe(
        "Output only. The backup ingestion URL that you should use to stream video to YouTube instead of `backupIngestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams.",
      ).optional(),
      rtmpsIngestionAddress: z.string().describe(
        "Output only. The primary ingestion URL that you should use to stream video to YouTube instead of `ingestionAddress` when streaming using RTMPS. Not applicable to non-RTMP streams. Depending on which application or tool you use to encode your video stream, you may need to enter the stream URL and stream name separately or concatenate them in the format `STREAM_URL/STREAM_NAME`.",
      ).optional(),
      streamName: z.string().describe(
        "Output only. The stream name that YouTube assigns to the video stream.",
      ).optional(),
    }).describe(
      "Output only. The `ingestionInfo` object contains information that YouTube provides that you need to transmit your stream to YouTube.",
    ).optional(),
    ingestionType: z.enum(["rtmp", "dash", "webrtc", "hls"]).describe(
      "The method or protocol used to transmit the video stream. The `rtmp` value includes RTMPS.",
    ).optional(),
    resolution: z.enum([
      "240p",
      "360p",
      "480p",
      "720p",
      "1080p",
      "1440p",
      "2160p",
      "variable",
    ]).describe(
      "The resolution of the inbound video data. Set this property to `variable` to have YouTube automatically detect your streamed video's resolution; when using `variable`, you must also set `cdn.frameRate` to `variable`. Setting `cdn.frameRate` to `60fps` requires a resolution of `720p`, `1080p`, `1440p`, or `2160p`. See the YouTube Help Center for [recommended encoder settings](https://support.google.com/youtube/answer/2853702).",
    ).optional(),
  }).describe(
    "The `cdn` object defines the live stream's content delivery network (CDN) settings. These settings provide details about the manner in which you stream your content to YouTube.",
  ).optional(),
  contentDetails: z.object({
    closedCaptionsIngestionUrl: z.string().describe(
      "Output only. The ingestion URL where the closed captions of this stream are sent.",
    ).optional(),
    isReusable: z.boolean().describe(
      "Indicates whether the stream is reusable, which means that it can be bound to multiple broadcasts. It is common for broadcasters to reuse the same stream for many different broadcasts if those broadcasts occur at different times. The default value is `true`, and this property can't be changed after the stream is created. If you set this value to `false`, the stream isn't reusable, which means that it can only be bound to one broadcast. Non-reusable streams differ from reusable streams in the following ways: * A non-reusable stream can only be bound to one broadcast. * A non-reusable stream might be deleted by an automated process after the broadcast ends. * The [`liveStreams.list`](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/list) method doesn't list non-reusable streams if you call the method and set the `mine` parameter to `true`. The only way to retrieve the resource for a non-reusable stream using that method is to specify the stream's `id` parameter.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the stream, including the closed captions ingestion URL.",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube assigns to uniquely identify the stream.",
  ).optional(),
  snippet: z.object({
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that is transmitting the stream.",
    ).optional(),
    description: z.string().describe(
      "The stream's description. The value can't exceed 10,000 bytes (UTF-8 encoded) and can't contain `` characters. Leading and trailing whitespace is trimmed.",
    ).optional(),
    isDefaultStream: z.boolean().describe(
      "Output only. Deprecated: Indicates whether this stream is the channel's default stream. YouTube stopped creating default streams in October 2020, so this value is `false` for streams created after that time.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the stream was created.",
    ).optional(),
    title: z.string().describe(
      "The stream's title. The value must be between 1 and 128 characters long and can't contain `` characters. Leading and trailing whitespace is trimmed.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the stream, including its channel, title, and description.",
  ).optional(),
  status: z.object({
    healthStatus: z.object({
      configurationIssues: z.array(z.object({
        description: z.string().describe(
          "Output only. A detailed description of the issue and, when possible, how to resolve it. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for details.",
        ).optional(),
        reason: z.string().describe(
          "Output only. A short description of the issue. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for the reason associated with each issue type.",
        ).optional(),
        severity: z.enum(["info", "warning", "error"]).describe(
          "Output only. Indicates how severe the issue is to the stream. `info` means the video is broadcast to viewers with no adverse effect on performance; `warning` means the video is broadcast to viewers, but performance isn't optimal; `error` means the video can't be broadcast to viewers.",
        ).optional(),
        type: z.enum([
          "gopSizeOver",
          "gopSizeLong",
          "gopSizeShort",
          "openGop",
          "badContainer",
          "audioBitrateHigh",
          "audioBitrateLow",
          "audioSampleRate",
          "bitrateHigh",
          "bitrateLow",
          "audioCodec",
          "videoCodec",
          "noAudioStream",
          "noVideoStream",
          "multipleVideoStreams",
          "multipleAudioStreams",
          "audioTooManyChannels",
          "interlacedVideo",
          "frameRateHigh",
          "resolutionMismatch",
          "videoCodecMismatch",
          "videoInterlaceMismatch",
          "videoProfileMismatch",
          "videoBitrateMismatch",
          "framerateMismatch",
          "gopMismatch",
          "audioSampleRateMismatch",
          "audioStereoMismatch",
          "audioCodecMismatch",
          "audioBitrateMismatch",
          "videoResolutionSuboptimal",
          "videoResolutionUnsupported",
          "videoIngestionStarved",
          "videoIngestionFasterThanRealtime",
        ]).describe(
          "Output only. Identifies the type of configuration issue affecting the stream. See [Configuration Issues for LiveStream Resources](https://developers.google.com/youtube/data/reference/rest/v3/liveStreams/health_status_messages) for issue details. The `videoResolutionSuboptimal` enum value isn't emitted.",
        ).optional(),
      })).describe(
        "Output only. A list of configuration issues affecting the stream.",
      ).optional(),
      lastUpdateTimeSeconds: z.string().describe(
        "Output only. The last time that the stream's health status was updated, as a UNIX timestamp in seconds. The API doesn't populate this field.",
      ).optional(),
      status: z.enum(["good", "ok", "bad", "noData", "revoked"]).describe(
        "Output only. The health status code of the stream. Live health data is populated only when `status.streamStatus` is `active`; otherwise the value is `noData`. Valid values: `good` (no configuration issues with severity `warning` or worse), `ok` (one or more configuration issues with severity `warning`, and none with severity `error`), `bad` (one or more configuration issues with severity `error`), and `noData` (YouTube's live streaming servers have no health information for the stream). The `revoked` enum value isn't returned.",
      ).optional(),
    }).describe(
      "Output only. Contains information about the live stream's health status, which helps identify, diagnose, and resolve streaming problems.",
    ).optional(),
    streamStatus: z.enum(["created", "ready", "active", "inactive", "error"])
      .describe(
        "Output only. The stream's status. The API returns `ready` (the stream has valid CDN settings), `active` (YouTube is receiving data on the stream), or `inactive` (YouTube isn't receiving data on the stream). Legacy enum values `created` (stream created without valid CDN settings) and `error` (an error condition exists on the stream) aren't returned.",
      ).optional(),
  }).describe(
    "The `status` object contains information about the live stream's status.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Valid `part` values are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel`; without it, the request targets the authenticated user's own channel.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.",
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

/** Swamp extension model for Google Cloud YouTube Data LiveStreams. Registered at `@swamp/gcp/youtube/livestreams`. */
export const model = {
  type: "@swamp/gcp/youtube/livestreams",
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
        "A `liveStream` resource contains information about the video stream that you ...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a liveStreams",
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
        if (g["cdn"] !== undefined) body["cdn"] = g["cdn"];
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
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
      description: "Get a liveStreams",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveStreams"),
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
      description: "Update liveStreams attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific liveStreams by name (e.g. one discovered by list)",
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
        if (g["cdn"] !== undefined) body["cdn"] = g["cdn"];
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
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
      description: "Delete the liveStreams",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveStreams"),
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
      description: "Sync liveStreams state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific liveStreams by name (e.g. one discovered by list)",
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
      description: "List liveStreams resources",
      arguments: z.object({
        id: z.string().describe(
          "Specifies a comma-separated list of YouTube stream IDs that identify the streams to retrieve (up to 50 IDs by default). Specify exactly one filter parameter (`id` or `mine`). Invalid or unauthorized stream IDs are ignored.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`. Pagination applies only when using `mine=true`; when filtering by `id`, `maxResults` doesn't cap or paginate the returned streams (except that `maxResults=0` returns an empty list).",
        ).optional(),
        mine: z.boolean().describe(
          "Set this parameter's value to `true` to retrieve reusable streams owned by the authenticated user. Specify exactly one filter parameter (`id` or `mine`). Setting this parameter to `false` returns an error. Non-reusable streams (`contentDetails.isReusable` set to `false`) aren't returned when using `mine=true`; retrieve them using the `id` parameter instead.",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "This parameter is intended exclusively for YouTube content partners. Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and get access to all their video and channel data, without having to provide authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner. To target a channel managed by the content owner, also specify `onBehalfOfContentOwnerChannel` (required when using `mine=true`).",
        ).optional(),
        onBehalfOfContentOwnerChannel: z.string().describe(
          "This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication), and is intended exclusively for YouTube content partners. Specifies the YouTube channel ID of the managed channel for the live stream request. Specify this parameter together with `onBehalfOfContentOwner` to target a channel managed by the content owner. This parameter can only be used with `onBehalfOfContentOwner`, the authenticating CMS account must be linked to that content owner, and the specified channel must be linked to that content owner. This parameter allows content owners to authenticate once and perform actions on behalf of the specified channel without providing authentication credentials for each separate channel.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `liveStream` resource properties that the API response includes. Valid `part` names are `cdn`, `contentDetails`, `id`, `snippet`, and `status`.",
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
