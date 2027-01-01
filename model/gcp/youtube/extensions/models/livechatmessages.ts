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

// Auto-generated extension model for @swamp/gcp/youtube/livechatmessages
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data LiveChatMessages.
 *
 * A `liveChatMessage` resource represents a chat message in a YouTube live chat. The resource can contain details about several types of messages, such as text messages, Super Chats, Super Stickers, membership events, live polls, and virtual gifts. Live chat is enabled by default for live broadcasts and is available while the live broadcast is active. After the broadcast ends, live chat is no longer available for that event.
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
  "id": "youtube.liveChatMessages.insert",
  "path": "youtube/v3/liveChat/messages",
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
  "id": "youtube.liveChatMessages.delete",
  "path": "youtube/v3/liveChat/messages",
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
  "id": "youtube.liveChatMessages.list",
  "path": "youtube/v3/liveChat/messages",
  "httpMethod": "GET",
  "parameterOrder": [
    "liveChatId",
    "part",
  ],
  "parameters": {
    "hl": {
      "location": "query",
    },
    "liveChatId": {
      "location": "query",
      "required": true,
    },
    "maxResults": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "part": {
      "location": "query",
      "required": true,
    },
    "profileImageSize": {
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
  snippet: z.object({
    authorChannelId: z.string().describe(
      "Output only. The ID of the user associated with authoring this message. This field is populated based on `snippet.type`: * `textMessageEvent`: The user who wrote the message. * `tombstone`: The original author of the deleted message. * `sponsorOnlyModeStartedEvent` and `sponsorOnlyModeEndedEvent`: The channel owner. * `superChatEvent`: The user who purchased the Super Chat. * `superStickerEvent`: The user who purchased the Super Sticker. * `newSponsorEvent`: The user who joined or upgraded a membership. * `memberMilestoneChatEvent`: The member who sent the milestone message. * `membershipGiftingEvent`: The user who purchased the gift memberships. * `giftMembershipReceivedEvent`: The user who received the gift membership. * `userBannedEvent`: The moderator who took the ban or timeout action. * `pollEvent`: The user who created the poll. * `giftEvent`: The user who sent the gift. * `fanFundingEvent` (deprecated): The user who funded the broadcast.",
    ).optional(),
    displayMessage: z.string().describe(
      "Output only. Contains a string that can be displayed to users. Omitted for silent events that have no display message, such as `tombstone`, `userBannedEvent`, and `pollEvent`.",
    ).optional(),
    fanFundingEventDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the contribution amount and currency to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount of the fan funding contribution, in micros of the contribution currency.",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the fan funding contribution was made.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the user to this fan funding event.",
      ).optional(),
    }).describe(
      "Output only. Deprecated: As of February 28, 2017, `liveChatMessage` resources no longer return details for Fan Funding events. Only set if `snippet.type` is `fanFundingEvent`.",
    ).optional(),
    giftDetails: z.object({
      altText: z.string().describe(
        "The alternative text to use for accessibility.",
      ).optional(),
      comboCount: z.number().int().describe(
        "The number of times the gift has been sent in a row. Omitted when the gift is not part of a combo.",
      ).optional(),
      giftDuration: z.string().describe("The duration to display the gift.")
        .optional(),
      giftName: z.string().describe("The name of the gift.").optional(),
      giftUrl: z.string().describe("The URL of the gift asset.").optional(),
      hasVisualEffect: z.boolean().describe(
        "Whether the gift involves a visual effect.",
      ).optional(),
      jewelsAmount: z.number().int().describe(
        "The number of Jewels redeemed for the gift.",
      ).optional(),
      language: z.string().describe(
        "The BCP-47 language code of `altText` and `giftName`.",
      ).optional(),
    }).describe(
      "Output only. Details about the gift event. Only set if `snippet.type` is `giftEvent`.",
    ).optional(),
    giftMembershipReceivedDetails: z.object({
      associatedMembershipGiftingMessageId: z.string().describe(
        "The ID of the membership gifting message that is related to this gift membership. This ID refers to a message whose `snippet.type` is `membershipGiftingEvent`.",
      ).optional(),
      gifterChannelId: z.string().describe(
        "The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.",
      ).optional(),
      memberLevelName: z.string().describe(
        "The name of the level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      "Output only. Details about the Gift Membership Received event. Only set if `snippet.type` is `giftMembershipReceivedEvent`.",
    ).optional(),
    hasDisplayContent: z.boolean().describe(
      "Output only. Whether the message has display content that should be displayed to users.",
    ).optional(),
    liveChatId: z.string().describe(
      "The ID that uniquely identifies the live chat associated with this message. The live chat ID for a broadcast appears in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.",
    ).optional(),
    memberMilestoneChatDetails: z.object({
      memberLevelName: z.string().describe(
        "The name of the level at which the viewer is a member. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
      memberMonth: z.number().int().describe(
        "The total number of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months displayed to YouTube users.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the member to this Member Milestone Chat. Empty for messages without a comment from the member.",
      ).optional(),
    }).describe(
      "Output only. Details about the [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization) event. Only set if `snippet.type` is `memberMilestoneChatEvent`.",
    ).optional(),
    membershipGiftingDetails: z.object({
      giftMembershipsCount: z.number().int().describe(
        "The number of gift memberships purchased by the user.",
      ).optional(),
      giftMembershipsLevelName: z.string().describe(
        "The name of the level of the gift memberships purchased by the user. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      "Output only. Details about the Membership Gifting event. Only set if `snippet.type` is `membershipGiftingEvent`.",
    ).optional(),
    messageDeletedDetails: z.object({
      deletedMessageId: z.string().optional(),
    }).optional(),
    messageRetractedDetails: z.object({
      retractedMessageId: z.string().optional(),
    }).optional(),
    newSponsorDetails: z.object({
      isUpgrade: z.boolean().describe(
        "Whether the viewer upgraded from a lower membership level. Set to `true` on upgrades; omitted or `false` when the viewer wasn't a member at the time of purchase.",
      ).optional(),
      memberLevelName: z.string().describe(
        "The name of the level that the viewer joined. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      'Output only. Details about the New Member Announcement event. Only set if `snippet.type` is `newSponsorEvent`. The term "member" replaces "sponsor".',
    ).optional(),
    pollDetails: z.object({
      metadata: z.object({
        options: z.array(z.object({
          optionText: z.unknown().describe(
            "The text displayed for this poll choice. Maximum length is 35 characters.",
          ).optional(),
          tally: z.unknown().describe(
            "Output only. The vote count for this poll option. For an active poll, present only when the request is authorized by the channel owner or a user who has voted; for a closed poll, present with the final vote count. Do not set this field when creating a poll.",
          ).optional(),
        })).describe(
          "The list of poll choices, returned in display order. When creating a poll, provide between 2 and 4 options.",
        ).optional(),
        questionText: z.string().describe(
          "The question text for the live poll. Maximum length is 100 characters.",
        ).optional(),
      }).describe(
        "Metadata for the live poll, including the question and options.",
      ).optional(),
      status: z.enum(["unknown", "active", "closed"]).describe(
        "Output only. The poll's lifecycle status: `active` while open for voting, or `closed` once ended. Do not set this field when creating a poll.",
      ).optional(),
    }).describe(
      "Details about the poll event. Only set if `snippet.type` is `pollEvent`.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time when the message was orignally published.",
    ).optional(),
    superChatDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.",
      ).optional(),
      tier: z.number().int().describe(
        "The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the user to this Super Chat event.",
      ).optional(),
    }).describe(
      "Output only. Details about the Super Chat event. Only set if `snippet.type` is `superChatEvent`.",
    ).optional(),
    superStickerDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.",
      ).optional(),
      superStickerMetadata: z.object({
        altText: z.string().describe(
          "Internationalized alt text that describes the sticker image and any animation associated with it. The `altTextLanguage` field identifies the language of this text. Set the `hl` request parameter to retrieve the text in a specific language.",
        ).optional(),
        altTextLanguage: z.string().describe(
          "Specifies the localization language in which `altText` is returned. The value is derived from the `hl` request parameter.",
        ).optional(),
        stickerId: z.string().describe(
          "Unique identifier of the Super Sticker. This is a shorter form of `altText` that includes the pack name and a recognizable characteristic of the sticker. The sticker image is displayed in YouTube live chat, and the image URL isn't available through the API. For reference, see the [Super Sticker ID to URL mapping CSV](https://youtube.googleapis.com/super_stickers/sticker_ids_to_urls.csv).",
        ).optional(),
      }).describe("Information about the Super Sticker.").optional(),
      tier: z.number().int().describe(
        "The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers, which also cover Super Stickers, are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.",
      ).optional(),
    }).describe(
      "Output only. Details about the Super Sticker event. Only set if `snippet.type` is `superStickerEvent`.",
    ).optional(),
    textMessageDetails: z.object({
      messageText: z.string().describe("The user's message.").optional(),
    }).describe(
      "Details about the text message. Only set if `snippet.type` is `textMessageEvent`.",
    ).optional(),
    type: z.enum([
      "invalidType",
      "textMessageEvent",
      "tombstone",
      "fanFundingEvent",
      "chatEndedEvent",
      "sponsorOnlyModeStartedEvent",
      "sponsorOnlyModeEndedEvent",
      "newSponsorEvent",
      "memberMilestoneChatEvent",
      "membershipGiftingEvent",
      "giftMembershipReceivedEvent",
      "messageDeletedEvent",
      "messageRetractedEvent",
      "userBannedEvent",
      "superChatEvent",
      "superStickerEvent",
      "pollEvent",
      "giftEvent",
    ]).describe(
      "The type of message. This property is always present and determines the contents of the message and which fields appear in the resource. * `textMessageEvent`: A user sent a text message. * `tombstone`: Signifies that a message used to exist with this ID and publish time, but has since been deleted. Only `snippet.liveChatId`, `snippet.type`, `snippet.authorChannelId`, and `snippet.publishedAt` are populated. Removed `superChatEvent`, `superStickerEvent`, `newSponsorEvent`, `membershipGiftingEvent`, `giftMembershipReceivedEvent`, and `giftEvent` messages are omitted instead of returning tombstones; removed `memberMilestoneChatEvent` messages return tombstones. * `fanFundingEvent`: Deprecated. As of February 28, 2017, `liveChatMessage` resources no longer return Fan Funding events. * `chatEndedEvent`: Legacy event type no longer emitted by the API. Once a live chat ends, requests return HTTP 403 `liveChatEnded`. * `sponsorOnlyModeStartedEvent`: The chat entered members-only mode, restricting new messages to channel members. Includes localized text in `snippet.displayMessage`. * `sponsorOnlyModeEndedEvent`: The chat exited members-only mode, allowing non-members to send messages. Includes localized text in `snippet.displayMessage`. * `newSponsorEvent`: A viewer joined or upgraded a channel membership. `snippet.authorChannelId` and `authorDetails` identify the member. * `memberMilestoneChatEvent`: A channel member sent a [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization). * `membershipGiftingEvent`: A user purchased gift memberships for other viewers. * `giftMembershipReceivedEvent`: A viewer received a gift membership. * `userBannedEvent`: A moderator banned or timed out a user. `snippet.authorChannelId` and `authorDetails` identify the moderator. * `superChatEvent`: A user purchased a Super Chat. * `superStickerEvent`: A user purchased a Super Sticker. * `pollEvent`: A live poll was created or closed. * `giftEvent`: A user redeemed Jewels for a virtual gift.",
    ).optional(),
    userBannedDetails: z.object({
      banDurationSeconds: z.string().describe(
        "The duration of the ban, in seconds. This property is only present if `banType` is `temporary`.",
      ).optional(),
      banType: z.enum(["permanent", "temporary"]).describe(
        "The type of ban. Valid values are `permanent` and `temporary`.",
      ).optional(),
      bannedUserDetails: z.object({
        channelId: z.string().describe("The YouTube channel ID.").optional(),
        channelUrl: z.string().describe("The channel's URL.").optional(),
        displayName: z.string().describe("The channel's display name.")
          .optional(),
        profileImageUrl: z.string().describe("The channel's avatar URL.")
          .optional(),
      }).describe("The details of the user that was banned.").optional(),
    }).describe(
      "Output only. Details about a user banned or timed out from the live chat and details about the ban. Only set if `snippet.type` is `userBannedEvent`.",
    ).optional(),
  }).describe("The `snippet` object contains basic details about the message.")
    .optional(),
  part: z.string().describe(
    "Required. Specifies the properties that the write operation sets and the resource parts that the API response includes. This parameter must include `snippet`, and can also include `id` and `authorDetails`.",
  ),
  liveChatId: z.string().describe(
    "Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.",
  ),
});

const StateSchema = z.object({
  authorDetails: z.object({
    channelId: z.string(),
    channelUrl: z.string(),
    displayName: z.string(),
    isChatModerator: z.boolean(),
    isChatOwner: z.boolean(),
    isChatSponsor: z.boolean(),
    isVerified: z.boolean(),
    profileImageUrl: z.string(),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  snippet: z.object({
    authorChannelId: z.string(),
    displayMessage: z.string(),
    fanFundingEventDetails: z.object({
      amountDisplayString: z.string(),
      amountMicros: z.string(),
      currency: z.string(),
      userComment: z.string(),
    }).partial(),
    giftDetails: z.object({
      altText: z.string(),
      comboCount: z.number(),
      giftDuration: z.string(),
      giftName: z.string(),
      giftUrl: z.string(),
      hasVisualEffect: z.boolean(),
      jewelsAmount: z.number(),
      language: z.string(),
    }).partial(),
    giftMembershipReceivedDetails: z.object({
      associatedMembershipGiftingMessageId: z.string(),
      gifterChannelId: z.string(),
      memberLevelName: z.string(),
    }).partial(),
    hasDisplayContent: z.boolean(),
    liveChatId: z.string(),
    memberMilestoneChatDetails: z.object({
      memberLevelName: z.string(),
      memberMonth: z.number(),
      userComment: z.string(),
    }).partial(),
    membershipGiftingDetails: z.object({
      giftMembershipsCount: z.number(),
      giftMembershipsLevelName: z.string(),
    }).partial(),
    messageDeletedDetails: z.object({
      deletedMessageId: z.string(),
    }).partial(),
    messageRetractedDetails: z.object({
      retractedMessageId: z.string(),
    }).partial(),
    newSponsorDetails: z.object({
      isUpgrade: z.boolean(),
      memberLevelName: z.string(),
    }).partial(),
    pollDetails: z.object({
      metadata: z.object({
        options: z.array(
          z.object({
            optionText: z.unknown(),
            tally: z.unknown(),
          }).partial(),
        ),
        questionText: z.string(),
      }).partial(),
      status: z.string(),
    }).partial(),
    publishedAt: z.string(),
    superChatDetails: z.object({
      amountDisplayString: z.string(),
      amountMicros: z.string(),
      currency: z.string(),
      tier: z.number(),
      userComment: z.string(),
    }).partial(),
    superStickerDetails: z.object({
      amountDisplayString: z.string(),
      amountMicros: z.string(),
      currency: z.string(),
      superStickerMetadata: z.object({
        altText: z.string(),
        altTextLanguage: z.string(),
        stickerId: z.string(),
      }).partial(),
      tier: z.number(),
    }).partial(),
    textMessageDetails: z.object({
      messageText: z.string(),
    }).partial(),
    type: z.string(),
    userBannedDetails: z.object({
      banDurationSeconds: z.string(),
      banType: z.string(),
      bannedUserDetails: z.object({
        channelId: z.string(),
        channelUrl: z.string(),
        displayName: z.string(),
        profileImageUrl: z.string(),
      }).partial(),
    }).partial(),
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
  snippet: z.object({
    authorChannelId: z.string().describe(
      "Output only. The ID of the user associated with authoring this message. This field is populated based on `snippet.type`: * `textMessageEvent`: The user who wrote the message. * `tombstone`: The original author of the deleted message. * `sponsorOnlyModeStartedEvent` and `sponsorOnlyModeEndedEvent`: The channel owner. * `superChatEvent`: The user who purchased the Super Chat. * `superStickerEvent`: The user who purchased the Super Sticker. * `newSponsorEvent`: The user who joined or upgraded a membership. * `memberMilestoneChatEvent`: The member who sent the milestone message. * `membershipGiftingEvent`: The user who purchased the gift memberships. * `giftMembershipReceivedEvent`: The user who received the gift membership. * `userBannedEvent`: The moderator who took the ban or timeout action. * `pollEvent`: The user who created the poll. * `giftEvent`: The user who sent the gift. * `fanFundingEvent` (deprecated): The user who funded the broadcast.",
    ).optional(),
    displayMessage: z.string().describe(
      "Output only. Contains a string that can be displayed to users. Omitted for silent events that have no display message, such as `tombstone`, `userBannedEvent`, and `pollEvent`.",
    ).optional(),
    fanFundingEventDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the contribution amount and currency to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount of the fan funding contribution, in micros of the contribution currency.",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the fan funding contribution was made.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the user to this fan funding event.",
      ).optional(),
    }).describe(
      "Output only. Deprecated: As of February 28, 2017, `liveChatMessage` resources no longer return details for Fan Funding events. Only set if `snippet.type` is `fanFundingEvent`.",
    ).optional(),
    giftDetails: z.object({
      altText: z.string().describe(
        "The alternative text to use for accessibility.",
      ).optional(),
      comboCount: z.number().int().describe(
        "The number of times the gift has been sent in a row. Omitted when the gift is not part of a combo.",
      ).optional(),
      giftDuration: z.string().describe("The duration to display the gift.")
        .optional(),
      giftName: z.string().describe("The name of the gift.").optional(),
      giftUrl: z.string().describe("The URL of the gift asset.").optional(),
      hasVisualEffect: z.boolean().describe(
        "Whether the gift involves a visual effect.",
      ).optional(),
      jewelsAmount: z.number().int().describe(
        "The number of Jewels redeemed for the gift.",
      ).optional(),
      language: z.string().describe(
        "The BCP-47 language code of `altText` and `giftName`.",
      ).optional(),
    }).describe(
      "Output only. Details about the gift event. Only set if `snippet.type` is `giftEvent`.",
    ).optional(),
    giftMembershipReceivedDetails: z.object({
      associatedMembershipGiftingMessageId: z.string().describe(
        "The ID of the membership gifting message that is related to this gift membership. This ID refers to a message whose `snippet.type` is `membershipGiftingEvent`.",
      ).optional(),
      gifterChannelId: z.string().describe(
        "The ID of the user that made the membership gifting purchase. This matches the `snippet.authorChannelId` of the associated membership gifting message.",
      ).optional(),
      memberLevelName: z.string().describe(
        "The name of the level at which the viewer is a member. This matches the `snippet.membershipGiftingDetails.giftMembershipsLevelName` of the associated membership gifting message. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      "Output only. Details about the Gift Membership Received event. Only set if `snippet.type` is `giftMembershipReceivedEvent`.",
    ).optional(),
    hasDisplayContent: z.boolean().describe(
      "Output only. Whether the message has display content that should be displayed to users.",
    ).optional(),
    liveChatId: z.string().describe(
      "The ID that uniquely identifies the live chat associated with this message. The live chat ID for a broadcast appears in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.",
    ).optional(),
    memberMilestoneChatDetails: z.object({
      memberLevelName: z.string().describe(
        "The name of the level at which the viewer is a member. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
      memberMonth: z.number().int().describe(
        "The total number of months (rounded up) the viewer has been a member that granted them this Member Milestone Chat. This is the same number of months displayed to YouTube users.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the member to this Member Milestone Chat. Empty for messages without a comment from the member.",
      ).optional(),
    }).describe(
      "Output only. Details about the [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization) event. Only set if `snippet.type` is `memberMilestoneChatEvent`.",
    ).optional(),
    membershipGiftingDetails: z.object({
      giftMembershipsCount: z.number().int().describe(
        "The number of gift memberships purchased by the user.",
      ).optional(),
      giftMembershipsLevelName: z.string().describe(
        "The name of the level of the gift memberships purchased by the user. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      "Output only. Details about the Membership Gifting event. Only set if `snippet.type` is `membershipGiftingEvent`.",
    ).optional(),
    messageDeletedDetails: z.object({
      deletedMessageId: z.string().optional(),
    }).optional(),
    messageRetractedDetails: z.object({
      retractedMessageId: z.string().optional(),
    }).optional(),
    newSponsorDetails: z.object({
      isUpgrade: z.boolean().describe(
        "Whether the viewer upgraded from a lower membership level. Set to `true` on upgrades; omitted or `false` when the viewer wasn't a member at the time of purchase.",
      ).optional(),
      memberLevelName: z.string().describe(
        "The name of the level that the viewer joined. Level names are defined by the YouTube channel offering the membership. In some situations this field isn't filled.",
      ).optional(),
    }).describe(
      'Output only. Details about the New Member Announcement event. Only set if `snippet.type` is `newSponsorEvent`. The term "member" replaces "sponsor".',
    ).optional(),
    pollDetails: z.object({
      metadata: z.object({
        options: z.array(z.object({
          optionText: z.unknown().describe(
            "The text displayed for this poll choice. Maximum length is 35 characters.",
          ).optional(),
          tally: z.unknown().describe(
            "Output only. The vote count for this poll option. For an active poll, present only when the request is authorized by the channel owner or a user who has voted; for a closed poll, present with the final vote count. Do not set this field when creating a poll.",
          ).optional(),
        })).describe(
          "The list of poll choices, returned in display order. When creating a poll, provide between 2 and 4 options.",
        ).optional(),
        questionText: z.string().describe(
          "The question text for the live poll. Maximum length is 100 characters.",
        ).optional(),
      }).describe(
        "Metadata for the live poll, including the question and options.",
      ).optional(),
      status: z.enum(["unknown", "active", "closed"]).describe(
        "Output only. The poll's lifecycle status: `active` while open for voting, or `closed` once ended. Do not set this field when creating a poll.",
      ).optional(),
    }).describe(
      "Details about the poll event. Only set if `snippet.type` is `pollEvent`.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time when the message was orignally published.",
    ).optional(),
    superChatDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.",
      ).optional(),
      tier: z.number().int().describe(
        "The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.",
      ).optional(),
      userComment: z.string().describe(
        "The comment added by the user to this Super Chat event.",
      ).optional(),
    }).describe(
      "Output only. Details about the Super Chat event. Only set if `snippet.type` is `superChatEvent`.",
    ).optional(),
    superStickerDetails: z.object({
      amountDisplayString: z.string().describe(
        "A rendered string that displays the purchase amount and currency (for example, `$1.00`) to the user.",
      ).optional(),
      amountMicros: z.string().describe(
        "The amount purchased by the user, in micros of the purchase currency (1,750,000 micros = 1.75).",
      ).optional(),
      currency: z.string().describe(
        "The currency in which the purchase was made, specified as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.",
      ).optional(),
      superStickerMetadata: z.object({
        altText: z.string().describe(
          "Internationalized alt text that describes the sticker image and any animation associated with it. The `altTextLanguage` field identifies the language of this text. Set the `hl` request parameter to retrieve the text in a specific language.",
        ).optional(),
        altTextLanguage: z.string().describe(
          "Specifies the localization language in which `altText` is returned. The value is derived from the `hl` request parameter.",
        ).optional(),
        stickerId: z.string().describe(
          "Unique identifier of the Super Sticker. This is a shorter form of `altText` that includes the pack name and a recognizable characteristic of the sticker. The sticker image is displayed in YouTube live chat, and the image URL isn't available through the API. For reference, see the [Super Sticker ID to URL mapping CSV](https://youtube.googleapis.com/super_stickers/sticker_ids_to_urls.csv).",
        ).optional(),
      }).describe("Information about the Super Sticker.").optional(),
      tier: z.number().int().describe(
        "The tier for the paid message, matching the `snippet.messageType` property in a [superChatEvent](https://developers.google.com/youtube/data/reference/rest/v3/superChatEvents#SuperChatEvent) resource. The tier is based on the purchase amount and determines the highlight color in the live chat UI, maximum message length, and ticker pin duration. Super Chat tiers, which also cover Super Stickers, are documented in the [YouTube Help Center](https://support.google.com/youtube/answer/7277005); the lowest purchase amount is tier `1`.",
      ).optional(),
    }).describe(
      "Output only. Details about the Super Sticker event. Only set if `snippet.type` is `superStickerEvent`.",
    ).optional(),
    textMessageDetails: z.object({
      messageText: z.string().describe("The user's message.").optional(),
    }).describe(
      "Details about the text message. Only set if `snippet.type` is `textMessageEvent`.",
    ).optional(),
    type: z.enum([
      "invalidType",
      "textMessageEvent",
      "tombstone",
      "fanFundingEvent",
      "chatEndedEvent",
      "sponsorOnlyModeStartedEvent",
      "sponsorOnlyModeEndedEvent",
      "newSponsorEvent",
      "memberMilestoneChatEvent",
      "membershipGiftingEvent",
      "giftMembershipReceivedEvent",
      "messageDeletedEvent",
      "messageRetractedEvent",
      "userBannedEvent",
      "superChatEvent",
      "superStickerEvent",
      "pollEvent",
      "giftEvent",
    ]).describe(
      "The type of message. This property is always present and determines the contents of the message and which fields appear in the resource. * `textMessageEvent`: A user sent a text message. * `tombstone`: Signifies that a message used to exist with this ID and publish time, but has since been deleted. Only `snippet.liveChatId`, `snippet.type`, `snippet.authorChannelId`, and `snippet.publishedAt` are populated. Removed `superChatEvent`, `superStickerEvent`, `newSponsorEvent`, `membershipGiftingEvent`, `giftMembershipReceivedEvent`, and `giftEvent` messages are omitted instead of returning tombstones; removed `memberMilestoneChatEvent` messages return tombstones. * `fanFundingEvent`: Deprecated. As of February 28, 2017, `liveChatMessage` resources no longer return Fan Funding events. * `chatEndedEvent`: Legacy event type no longer emitted by the API. Once a live chat ends, requests return HTTP 403 `liveChatEnded`. * `sponsorOnlyModeStartedEvent`: The chat entered members-only mode, restricting new messages to channel members. Includes localized text in `snippet.displayMessage`. * `sponsorOnlyModeEndedEvent`: The chat exited members-only mode, allowing non-members to send messages. Includes localized text in `snippet.displayMessage`. * `newSponsorEvent`: A viewer joined or upgraded a channel membership. `snippet.authorChannelId` and `authorDetails` identify the member. * `memberMilestoneChatEvent`: A channel member sent a [Member Milestone Chat](https://support.google.com/youtube/answer/9072033#zippy=%2Cother-updates%2Cmonetization). * `membershipGiftingEvent`: A user purchased gift memberships for other viewers. * `giftMembershipReceivedEvent`: A viewer received a gift membership. * `userBannedEvent`: A moderator banned or timed out a user. `snippet.authorChannelId` and `authorDetails` identify the moderator. * `superChatEvent`: A user purchased a Super Chat. * `superStickerEvent`: A user purchased a Super Sticker. * `pollEvent`: A live poll was created or closed. * `giftEvent`: A user redeemed Jewels for a virtual gift.",
    ).optional(),
    userBannedDetails: z.object({
      banDurationSeconds: z.string().describe(
        "The duration of the ban, in seconds. This property is only present if `banType` is `temporary`.",
      ).optional(),
      banType: z.enum(["permanent", "temporary"]).describe(
        "The type of ban. Valid values are `permanent` and `temporary`.",
      ).optional(),
      bannedUserDetails: z.object({
        channelId: z.string().describe("The YouTube channel ID.").optional(),
        channelUrl: z.string().describe("The channel's URL.").optional(),
        displayName: z.string().describe("The channel's display name.")
          .optional(),
        profileImageUrl: z.string().describe("The channel's avatar URL.")
          .optional(),
      }).describe("The details of the user that was banned.").optional(),
    }).describe(
      "Output only. Details about a user banned or timed out from the live chat and details about the ban. Only set if `snippet.type` is `userBannedEvent`.",
    ).optional(),
  }).describe("The `snippet` object contains basic details about the message.")
    .optional(),
  part: z.string().describe(
    "Required. Specifies the properties that the write operation sets and the resource parts that the API response includes. This parameter must include `snippet`, and can also include `id` and `authorDetails`.",
  ).optional(),
  liveChatId: z.string().describe(
    "Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.",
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

/** Swamp extension model for Google Cloud YouTube Data LiveChatMessages. Registered at `@swamp/gcp/youtube/livechatmessages`. */
export const model = {
  type: "@swamp/gcp/youtube/livechatmessages",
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
      toVersion: "2026.07.02.1",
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
      description: "Added: liveChatId",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.2",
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
      toVersion: "2026.07.21.4",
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
      toVersion: "2026.09.07.1",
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
      description: "Removed: authorDetails, id",
      upgradeAttributes: (old: Record<string, unknown>) => {
        const { authorDetails: _authorDetails, id: _id, ...rest } = old;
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
        "A `liveChatMessage` resource represents a chat message in a YouTube live chat...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a liveChatMessages",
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
      description: "Get a liveChatMessages",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveChatMessages"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["liveChatId"] !== undefined) {
          params["liveChatId"] = String(g["liveChatId"]);
        }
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
      description: "Delete the liveChatMessages",
      arguments: z.object({
        identifier: z.string().describe("The name of the liveChatMessages"),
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
      description: "Sync liveChatMessages state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific liveChatMessages by name (e.g. one discovered by list)",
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
          if (g["liveChatId"] !== undefined) {
            params["liveChatId"] = String(g["liveChatId"]);
          } else if (existing["liveChatId"]) {
            params["liveChatId"] = String(existing["liveChatId"]);
          }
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
      description: "List liveChatMessages resources",
      arguments: z.object({
        hl: z.string().describe(
          "Specifies the localization language in which system messages, Super Sticker and gift text, and currency display strings are returned. For example, English (`en-US`, the default) formats currency as `$1.50`, whereas French (`fr`) formats it as `1,50 $`. The value must be a language code returned by [i18nLanguages.list](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list).",
        ).optional(),
        liveChatId: z.string().describe(
          "Required. The ID of the live chat for which messages should be returned. The live chat ID associated with a broadcast is returned in the [liveBroadcast](https://developers.google.com/youtube/data/reference/rest/v3/liveBroadcasts#LiveBroadcast) resource's `snippet.liveChatId` property or the [video](https://developers.google.com/youtube/data/reference/rest/v3/videos#Video.FIELDS.live_streaming_details) resource's `liveStreamingDetails.activeLiveChatId` property.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `200` to `2000`, inclusive (enforced on `liveChatMessages.list`), and the default value is `500`. On `liveChatMessages.streamList`, this caps each streamed response batch. An initial request made without a `pageToken` returns only the most recent messages (up to 75 messages plus ticker and gift events, which can be fewer than `maxResults`) and doesn't retrieve older messages.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of `liveChatMessage` resource parts that the API response includes. Supported values are `id`, `snippet`, and `authorDetails`.",
        ).optional(),
        profileImageSize: z.number().describe(
          "Specifies the square dimensions, in pixels, of user profile images returned in `authorDetails.profileImageUrl`. Acceptable values are `16` to `720`, inclusive. The default value is `88` (88px by 88px); out-of-range values on `liveChatMessages.streamList` fall back to `88`.",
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
        if (g["liveChatId"] !== undefined) {
          params["liveChatId"] = String(g["liveChatId"]);
        }
        if (g["part"] !== undefined) params["part"] = String(g["part"]);
        if (args["hl"] !== undefined) params["hl"] = String(args["hl"]);
        if (args["liveChatId"] !== undefined) {
          params["liveChatId"] = String(args["liveChatId"]);
        }
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["profileImageSize"] !== undefined) {
          params["profileImageSize"] = String(args["profileImageSize"]);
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
    transition: {
      description: "transition",
      arguments: z.object({
        id: z.any().optional(),
        status: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["status"] !== undefined) {
          params["status"] = String(args["status"]);
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.liveChatMessages.transition",
            "path": "youtube/v3/liveChat/messages/transition",
            "httpMethod": "POST",
            "parameterOrder": [],
            "parameters": {
              "id": { "location": "query" },
              "status": { "location": "query" },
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
