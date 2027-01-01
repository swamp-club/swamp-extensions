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

// Auto-generated extension model for @swamp/gcp/youtube/commentthreads
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data CommentThreads.
 *
 * A `commentThread` resource contains information about a YouTube comment thread, which comprises a top-level comment and replies, if any exist, to that comment. A `commentThread` resource represents comments on a video or a post. Both the top-level comment and the replies are [`comment`](https://developers.google.com/youtube/data/reference/rest/v3/comments) resources nested inside the `commentThread` resource. A `commentThread` resource doesn't necessarily contain all replies to a comment; call the [`comments.list`](https://developers.google.com/youtube/data/reference/rest/v3/comments/list) method to retrieve all replies for a particular comment. Some comments don't have replies. Comments on posts are in a pilot phase with access limited to select launch partners (approved Google Cloud projects). Broader public API access is planned for General Availability in 2027.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readViaList,
} from "./_lib/gcp.ts";

const BASE_URL = "https://youtube.googleapis.com/";

const INSERT_CONFIG = {
  "id": "youtube.commentThreads.insert",
  "path": "youtube/v3/commentThreads",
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

const LIST_CONFIG = {
  "id": "youtube.commentThreads.list",
  "path": "youtube/v3/commentThreads",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "allThreadsRelatedToChannelId": {
      "location": "query",
    },
    "channelId": {
      "location": "query",
    },
    "id": {
      "location": "query",
    },
    "maxResults": {
      "location": "query",
    },
    "moderationStatus": {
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
    "searchTerms": {
      "location": "query",
    },
    "textFormat": {
      "location": "query",
    },
    "videoId": {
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
    "The ID that YouTube uses to uniquely identify the comment thread.",
  ).optional(),
  replies: z.object({
    comments: z.array(z.object({
      etag: z.string().describe("Etag of this resource.").optional(),
      id: z.string().describe(
        "The ID that YouTube uses to uniquely identify the comment.",
      ).optional(),
      kind: z.string().describe(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#comment"`.',
      ).optional(),
      snippet: z.object({
        authorChannelId: z.object({
          value: z.unknown().describe(
            "The ID of the comment author's YouTube channel, if available.",
          ).optional(),
        }).describe(
          "Encapsulates information about the comment author's YouTube channel, if available.",
        ).optional(),
        authorChannelUrl: z.string().describe(
          "The URL of the comment author's YouTube channel, if available.",
        ).optional(),
        authorDisplayName: z.string().describe(
          "The display name of the user who posted the comment.",
        ).optional(),
        authorProfileImageUrl: z.string().describe(
          "The URL for the avatar of the user who posted the comment.",
        ).optional(),
        canRate: z.boolean().describe(
          "Indicates whether the viewer can rate the comment.",
        ).optional(),
        channelId: z.string().describe(
          "The ID of the YouTube channel associated with the comment (the channel that owns the video or post the comment refers to).",
        ).optional(),
        imageUrl: z.string().describe(
          "Output only. The URL of the image or animated GIF attached to the comment, if any. This property is only present when a comment contains an image or GIF. The URL is served as a signed link with a six-hour time to live (TTL) and expires six hours after retrieval.",
        ).optional(),
        likeCount: z.number().int().describe(
          "The total number of likes (positive ratings) the comment has received.",
        ).optional(),
        moderationStatus: z.enum([
          "published",
          "heldForReview",
          "likelySpam",
          "rejected",
        ]).describe(
          "The comment's moderation status. This property is populated whenever a returned comment is held for review (`heldForReview`) or flagged as spam (`likelySpam`), and is omitted for published comments.",
        ).optional(),
        parentId: z.string().describe(
          "The unique ID of the parent top-level comment. This property is only set if the comment was submitted as a reply to another comment.",
        ).optional(),
        publishedAt: z.string().describe(
          "The date and time when the comment was originally published.",
        ).optional(),
        textDisplay: z.string().describe(
          "The comment's text, formatted as either HTML or plain text depending on the `textFormat` parameter in `comments.list` and `commentThreads.list` requests (or plain text in `comments.insert` and `comments.update` responses).",
        ).optional(),
        textOriginal: z.string().describe(
          "The original, raw text of the comment as initially posted or last updated.",
        ).optional(),
        updatedAt: z.string().describe(
          "The date and time when the comment was last updated.",
        ).optional(),
        videoId: z.string().describe(
          "The ID of the video the comment refers to, if any. The API returns this field only for comments in a `commentThread` resource, in `snippet.topLevelComment` and `replies.comments[]`.",
        ).optional(),
        viewerRating: z.enum(["none", "like", "dislike"]).describe(
          "The rating the viewer has given to this comment.",
        ).optional(),
      }).describe(
        "The `snippet` object contains basic details about the comment.",
      ).optional(),
    })).describe(
      "A list of one or more replies to the top-level comment. The list contains a limited number of replies (at most 5). Unless the number of returned items equals `snippet.totalReplyCount`, the list is only a subset of the total replies. To retrieve all replies for the top-level comment, call [`comments.list`](https://developers.google.com/youtube/data/reference/rest/v3/comments/list) and set the `parentId` parameter to the top-level comment's ID.",
    ).optional(),
  }).describe(
    "The `replies` object contains a limited number of replies, if any exist, to the top-level comment in the `snippet` object.",
  ).optional(),
  snippet: z.object({
    canReply: z.boolean().describe(
      "Indicates whether the viewer can reply to the thread. This value is viewer-specific; other viewers might see a different value.",
    ).optional(),
    channelId: z.string().describe(
      "The YouTube channel associated with the comments in the thread. The `snippet.videoId` or `snippet.postId` property identifies the video or post.",
    ).optional(),
    isPublic: z.boolean().describe(
      "Indicates whether the thread, including all of its comments and replies, is visible to all YouTube users. Always `true`.",
    ).optional(),
    topLevelComment: z.object({
      etag: z.string().describe("Etag of this resource.").optional(),
      id: z.string().describe(
        "The ID that YouTube uses to uniquely identify the comment.",
      ).optional(),
      kind: z.string().describe(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#comment"`.',
      ).optional(),
      snippet: z.object({
        authorChannelId: z.object({
          value: z.string().describe(
            "The ID of the comment author's YouTube channel, if available.",
          ).optional(),
        }).describe(
          "Encapsulates information about the comment author's YouTube channel, if available.",
        ).optional(),
        authorChannelUrl: z.string().describe(
          "The URL of the comment author's YouTube channel, if available.",
        ).optional(),
        authorDisplayName: z.string().describe(
          "The display name of the user who posted the comment.",
        ).optional(),
        authorProfileImageUrl: z.string().describe(
          "The URL for the avatar of the user who posted the comment.",
        ).optional(),
        canRate: z.boolean().describe(
          "Indicates whether the viewer can rate the comment.",
        ).optional(),
        channelId: z.string().describe(
          "The ID of the YouTube channel associated with the comment (the channel that owns the video or post the comment refers to).",
        ).optional(),
        imageUrl: z.string().describe(
          "Output only. The URL of the image or animated GIF attached to the comment, if any. This property is only present when a comment contains an image or GIF. The URL is served as a signed link with a six-hour time to live (TTL) and expires six hours after retrieval.",
        ).optional(),
        likeCount: z.number().int().describe(
          "The total number of likes (positive ratings) the comment has received.",
        ).optional(),
        moderationStatus: z.enum([
          "published",
          "heldForReview",
          "likelySpam",
          "rejected",
        ]).describe(
          "The comment's moderation status. This property is populated whenever a returned comment is held for review (`heldForReview`) or flagged as spam (`likelySpam`), and is omitted for published comments.",
        ).optional(),
        parentId: z.string().describe(
          "The unique ID of the parent top-level comment. This property is only set if the comment was submitted as a reply to another comment.",
        ).optional(),
        publishedAt: z.string().describe(
          "The date and time when the comment was originally published.",
        ).optional(),
        textDisplay: z.string().describe(
          "The comment's text, formatted as either HTML or plain text depending on the `textFormat` parameter in `comments.list` and `commentThreads.list` requests (or plain text in `comments.insert` and `comments.update` responses).",
        ).optional(),
        textOriginal: z.string().describe(
          "The original, raw text of the comment as initially posted or last updated.",
        ).optional(),
        updatedAt: z.string().describe(
          "The date and time when the comment was last updated.",
        ).optional(),
        videoId: z.string().describe(
          "The ID of the video the comment refers to, if any. The API returns this field only for comments in a `commentThread` resource, in `snippet.topLevelComment` and `replies.comments[]`.",
        ).optional(),
        viewerRating: z.enum(["none", "like", "dislike"]).describe(
          "The rating the viewer has given to this comment.",
        ).optional(),
      }).describe(
        "The `snippet` object contains basic details about the comment.",
      ).optional(),
    }).describe("The thread's top-level comment.").optional(),
    totalReplyCount: z.number().int().describe(
      "The total number of replies submitted in response to the top-level comment (excluding the top-level comment itself).",
    ).optional(),
    videoId: z.string().describe(
      "The ID of the video the comments refer to, if any.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the comment thread. It also contains the thread's top-level comment, which is a [`comment`](https://developers.google.com/youtube/data/reference/rest/v3/comments) resource.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`. The value must include `snippet` (for example, `part=snippet`).",
  ),
});

const StateSchema = z.object({
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  replies: z.object({
    comments: z.array(
      z.object({
        etag: z.string(),
        id: z.string(),
        kind: z.string(),
        snippet: z.object({
          authorChannelId: z.object({
            value: z.unknown(),
          }).partial(),
          authorChannelUrl: z.string(),
          authorDisplayName: z.string(),
          authorProfileImageUrl: z.string(),
          canRate: z.boolean(),
          channelId: z.string(),
          imageUrl: z.string(),
          likeCount: z.number(),
          moderationStatus: z.string(),
          parentId: z.string(),
          publishedAt: z.string(),
          textDisplay: z.string(),
          textOriginal: z.string(),
          updatedAt: z.string(),
          videoId: z.string(),
          viewerRating: z.string(),
        }).partial(),
      }).partial(),
    ),
  }).partial().optional(),
  snippet: z.object({
    canReply: z.boolean(),
    channelId: z.string(),
    isPublic: z.boolean(),
    topLevelComment: z.object({
      etag: z.string(),
      id: z.string(),
      kind: z.string(),
      snippet: z.object({
        authorChannelId: z.object({
          value: z.string(),
        }).partial(),
        authorChannelUrl: z.string(),
        authorDisplayName: z.string(),
        authorProfileImageUrl: z.string(),
        canRate: z.boolean(),
        channelId: z.string(),
        imageUrl: z.string(),
        likeCount: z.number(),
        moderationStatus: z.string(),
        parentId: z.string(),
        publishedAt: z.string(),
        textDisplay: z.string(),
        textOriginal: z.string(),
        updatedAt: z.string(),
        videoId: z.string(),
        viewerRating: z.string(),
      }).partial(),
    }).partial(),
    totalReplyCount: z.number(),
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
    "The ID that YouTube uses to uniquely identify the comment thread.",
  ).optional(),
  replies: z.object({
    comments: z.array(z.object({
      etag: z.string().describe("Etag of this resource.").optional(),
      id: z.string().describe(
        "The ID that YouTube uses to uniquely identify the comment.",
      ).optional(),
      kind: z.string().describe(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#comment"`.',
      ).optional(),
      snippet: z.object({
        authorChannelId: z.object({
          value: z.unknown().describe(
            "The ID of the comment author's YouTube channel, if available.",
          ).optional(),
        }).describe(
          "Encapsulates information about the comment author's YouTube channel, if available.",
        ).optional(),
        authorChannelUrl: z.string().describe(
          "The URL of the comment author's YouTube channel, if available.",
        ).optional(),
        authorDisplayName: z.string().describe(
          "The display name of the user who posted the comment.",
        ).optional(),
        authorProfileImageUrl: z.string().describe(
          "The URL for the avatar of the user who posted the comment.",
        ).optional(),
        canRate: z.boolean().describe(
          "Indicates whether the viewer can rate the comment.",
        ).optional(),
        channelId: z.string().describe(
          "The ID of the YouTube channel associated with the comment (the channel that owns the video or post the comment refers to).",
        ).optional(),
        imageUrl: z.string().describe(
          "Output only. The URL of the image or animated GIF attached to the comment, if any. This property is only present when a comment contains an image or GIF. The URL is served as a signed link with a six-hour time to live (TTL) and expires six hours after retrieval.",
        ).optional(),
        likeCount: z.number().int().describe(
          "The total number of likes (positive ratings) the comment has received.",
        ).optional(),
        moderationStatus: z.enum([
          "published",
          "heldForReview",
          "likelySpam",
          "rejected",
        ]).describe(
          "The comment's moderation status. This property is populated whenever a returned comment is held for review (`heldForReview`) or flagged as spam (`likelySpam`), and is omitted for published comments.",
        ).optional(),
        parentId: z.string().describe(
          "The unique ID of the parent top-level comment. This property is only set if the comment was submitted as a reply to another comment.",
        ).optional(),
        publishedAt: z.string().describe(
          "The date and time when the comment was originally published.",
        ).optional(),
        textDisplay: z.string().describe(
          "The comment's text, formatted as either HTML or plain text depending on the `textFormat` parameter in `comments.list` and `commentThreads.list` requests (or plain text in `comments.insert` and `comments.update` responses).",
        ).optional(),
        textOriginal: z.string().describe(
          "The original, raw text of the comment as initially posted or last updated.",
        ).optional(),
        updatedAt: z.string().describe(
          "The date and time when the comment was last updated.",
        ).optional(),
        videoId: z.string().describe(
          "The ID of the video the comment refers to, if any. The API returns this field only for comments in a `commentThread` resource, in `snippet.topLevelComment` and `replies.comments[]`.",
        ).optional(),
        viewerRating: z.enum(["none", "like", "dislike"]).describe(
          "The rating the viewer has given to this comment.",
        ).optional(),
      }).describe(
        "The `snippet` object contains basic details about the comment.",
      ).optional(),
    })).describe(
      "A list of one or more replies to the top-level comment. The list contains a limited number of replies (at most 5). Unless the number of returned items equals `snippet.totalReplyCount`, the list is only a subset of the total replies. To retrieve all replies for the top-level comment, call [`comments.list`](https://developers.google.com/youtube/data/reference/rest/v3/comments/list) and set the `parentId` parameter to the top-level comment's ID.",
    ).optional(),
  }).describe(
    "The `replies` object contains a limited number of replies, if any exist, to the top-level comment in the `snippet` object.",
  ).optional(),
  snippet: z.object({
    canReply: z.boolean().describe(
      "Indicates whether the viewer can reply to the thread. This value is viewer-specific; other viewers might see a different value.",
    ).optional(),
    channelId: z.string().describe(
      "The YouTube channel associated with the comments in the thread. The `snippet.videoId` or `snippet.postId` property identifies the video or post.",
    ).optional(),
    isPublic: z.boolean().describe(
      "Indicates whether the thread, including all of its comments and replies, is visible to all YouTube users. Always `true`.",
    ).optional(),
    topLevelComment: z.object({
      etag: z.string().describe("Etag of this resource.").optional(),
      id: z.string().describe(
        "The ID that YouTube uses to uniquely identify the comment.",
      ).optional(),
      kind: z.string().describe(
        'Identifies what kind of resource this is. Value: the fixed string `"youtube#comment"`.',
      ).optional(),
      snippet: z.object({
        authorChannelId: z.object({
          value: z.string().describe(
            "The ID of the comment author's YouTube channel, if available.",
          ).optional(),
        }).describe(
          "Encapsulates information about the comment author's YouTube channel, if available.",
        ).optional(),
        authorChannelUrl: z.string().describe(
          "The URL of the comment author's YouTube channel, if available.",
        ).optional(),
        authorDisplayName: z.string().describe(
          "The display name of the user who posted the comment.",
        ).optional(),
        authorProfileImageUrl: z.string().describe(
          "The URL for the avatar of the user who posted the comment.",
        ).optional(),
        canRate: z.boolean().describe(
          "Indicates whether the viewer can rate the comment.",
        ).optional(),
        channelId: z.string().describe(
          "The ID of the YouTube channel associated with the comment (the channel that owns the video or post the comment refers to).",
        ).optional(),
        imageUrl: z.string().describe(
          "Output only. The URL of the image or animated GIF attached to the comment, if any. This property is only present when a comment contains an image or GIF. The URL is served as a signed link with a six-hour time to live (TTL) and expires six hours after retrieval.",
        ).optional(),
        likeCount: z.number().int().describe(
          "The total number of likes (positive ratings) the comment has received.",
        ).optional(),
        moderationStatus: z.enum([
          "published",
          "heldForReview",
          "likelySpam",
          "rejected",
        ]).describe(
          "The comment's moderation status. This property is populated whenever a returned comment is held for review (`heldForReview`) or flagged as spam (`likelySpam`), and is omitted for published comments.",
        ).optional(),
        parentId: z.string().describe(
          "The unique ID of the parent top-level comment. This property is only set if the comment was submitted as a reply to another comment.",
        ).optional(),
        publishedAt: z.string().describe(
          "The date and time when the comment was originally published.",
        ).optional(),
        textDisplay: z.string().describe(
          "The comment's text, formatted as either HTML or plain text depending on the `textFormat` parameter in `comments.list` and `commentThreads.list` requests (or plain text in `comments.insert` and `comments.update` responses).",
        ).optional(),
        textOriginal: z.string().describe(
          "The original, raw text of the comment as initially posted or last updated.",
        ).optional(),
        updatedAt: z.string().describe(
          "The date and time when the comment was last updated.",
        ).optional(),
        videoId: z.string().describe(
          "The ID of the video the comment refers to, if any. The API returns this field only for comments in a `commentThread` resource, in `snippet.topLevelComment` and `replies.comments[]`.",
        ).optional(),
        viewerRating: z.enum(["none", "like", "dislike"]).describe(
          "The rating the viewer has given to this comment.",
        ).optional(),
      }).describe(
        "The `snippet` object contains basic details about the comment.",
      ).optional(),
    }).describe("The thread's top-level comment.").optional(),
    totalReplyCount: z.number().int().describe(
      "The total number of replies submitted in response to the top-level comment (excluding the top-level comment itself).",
    ).optional(),
    videoId: z.string().describe(
      "The ID of the video the comments refer to, if any.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the comment thread. It also contains the thread's top-level comment, which is a [`comment`](https://developers.google.com/youtube/data/reference/rest/v3/comments) resource.",
  ).optional(),
  part: z.string().describe(
    "Required. Identifies the `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`. The value must include `snippet` (for example, `part=snippet`).",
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

/** Swamp extension model for Google Cloud YouTube Data CommentThreads. Registered at `@swamp/gcp/youtube/commentthreads`. */
export const model = {
  type: "@swamp/gcp/youtube/commentthreads",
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
      toVersion: "2026.04.04.1",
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
      toVersion: "2026.09.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.02.1",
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
        "A `commentThread` resource contains information about a YouTube comment threa...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a commentThreads",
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
        if (g["replies"] !== undefined) body["replies"] = g["replies"];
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
      description: "Get a commentThreads",
      arguments: z.object({
        identifier: z.string().describe("The name of the commentThreads"),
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
    sync: {
      description: "Sync commentThreads state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific commentThreads by name (e.g. one discovered by list)",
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
      description: "List commentThreads resources",
      arguments: z.object({
        allThreadsRelatedToChannelId: z.string().describe(
          "Returns comment threads for all videos associated with the specified channel ID. Comment threads for posts are omitted even for approved projects, and comments on unlisted videos are included only when the authorized caller is the channel owner or a user with permission to manage comments for the channel. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). This parameter isn't supported with `order=relevance`.",
        ).optional(),
        channelId: z.string().describe(
          "Returns the comment threads for all the channel comments (ie does not include comments left on videos).",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of comment thread IDs to retrieve. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`). Up to 50 IDs can be requested per call.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `100`, inclusive. The default value is `20`. This parameter isn't supported with the `id` parameter.",
        ).optional(),
        moderationStatus: z.string().describe(
          "Limits the returned comment threads to those with the specified moderation status. The default value is `published`. The API ignores this parameter when the request specifies `id` or `order=relevance` (except for deprecated `likelySpam`, which returns an empty list); with `order=relevance`, the response contains published comment threads. Setting `moderationStatus=heldForReview` requires an [authorized request](https://developers.google.com/youtube/data/guides/authentication) from the channel owner or a user with permission to manage comments for the channel. Valid values for this method: * `published` (default): Retrieve threads of published comments. * `heldForReview`: Retrieve comment threads awaiting review, including comments classified as likely spam. A thread is included if its top-level comment or at least one reply is awaiting review. * `likelySpam`: Deprecated. Always returns an empty list; comments classified as likely spam are returned under `heldForReview`. The `rejected` enum value isn't supported for this method and falls back to `published`.",
        ).optional(),
        order: z.string().describe(
          "Specifies the order in which the API response lists comment threads. The default value is `time`. The `relevance` value isn't supported with `allThreadsRelatedToChannelId` or `searchTerms`, and this parameter isn't supported with `id`.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `commentThread` resource properties that the API response includes. Valid values are `id`, `replies`, and `snippet`.",
        ).optional(),
        searchTerms: z.string().describe(
          "Limits the API response to comment threads containing the specified search terms. This parameter isn't supported with `id` or `order=relevance`.",
        ).optional(),
        textFormat: z.string().describe(
          "Specifies whether the API returns comments formatted as HTML or plain text. The default value is `html`.",
        ).optional(),
        videoId: z.string().describe(
          "Returns comment threads associated with the specified video ID. Specify exactly one filter parameter (`allThreadsRelatedToChannelId`, `id`, `postId`, or `videoId`).",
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
        if (args["allThreadsRelatedToChannelId"] !== undefined) {
          params["allThreadsRelatedToChannelId"] = String(
            args["allThreadsRelatedToChannelId"],
          );
        }
        if (args["channelId"] !== undefined) {
          params["channelId"] = String(args["channelId"]);
        }
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["moderationStatus"] !== undefined) {
          params["moderationStatus"] = String(args["moderationStatus"]);
        }
        if (args["order"] !== undefined) {
          params["order"] = String(args["order"]);
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["searchTerms"] !== undefined) {
          params["searchTerms"] = String(args["searchTerms"]);
        }
        if (args["textFormat"] !== undefined) {
          params["textFormat"] = String(args["textFormat"]);
        }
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
  },
};
