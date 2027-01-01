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

// Auto-generated extension model for @swamp/gcp/youtube/channels
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data Channels.
 *
 * A *channel* resource contains information about a YouTube channel.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readViaList,
  updateResource,
} from "./_lib/gcp.ts";

const BASE_URL = "https://youtube.googleapis.com/";

const UPDATE_CONFIG = {
  "id": "youtube.channels.update",
  "path": "youtube/v3/channels",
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

const LIST_CONFIG = {
  "id": "youtube.channels.list",
  "path": "youtube/v3/channels",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "categoryId": {
      "location": "query",
    },
    "forHandle": {
      "location": "query",
    },
    "forUsername": {
      "location": "query",
    },
    "hl": {
      "location": "query",
    },
    "id": {
      "location": "query",
    },
    "managedByMe": {
      "location": "query",
    },
    "maxResults": {
      "location": "query",
    },
    "mine": {
      "location": "query",
    },
    "mySubscribers": {
      "location": "query",
    },
    "onBehalfOfContentOwner": {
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
  auditDetails: z.object({
    communityGuidelinesGoodStanding: z.boolean().describe(
      "Whether the channel respects the community guidelines (`true` indicates good standing).",
    ).optional(),
    contentIdClaimsGoodStanding: z.boolean().describe(
      "Whether the channel has any unresolved Content ID claims (`true` indicates no unresolved claims). This property always returns `true`.",
    ).optional(),
    copyrightStrikesGoodStanding: z.boolean().describe(
      "Whether the channel has any copyright strikes (`true` indicates no copyright strikes).",
    ).optional(),
  }).describe(
    "Encapsulates channel data that is relevant for YouTube Partners during the audit process. Accessing this object requires authorization from the channel owner with the `youtubepartner-channel-audit` OAuth scope, which is revoked when an audit decision is made or two weeks after authorization. Requests for unowned channels return an empty `auditDetails` object.",
  ).optional(),
  brandingSettings: z.object({
    channel: z.object({
      country: z.string().describe(
        "The country with which the channel is associated.",
      ).optional(),
      defaultLanguage: z.string().describe(
        'The default language of the channel\'s title and description. When updating `brandingSettings`, omitting this property sets the default language to `"en"`.',
      ).optional(),
      defaultTab: z.string().describe(
        "Which content tab users should see when viewing the channel.",
      ).optional(),
      description: z.string().describe(
        "Specifies the channel description. The property value has a maximum length of 1,000 characters.",
      ).optional(),
      featuredChannelsTitle: z.string().describe(
        "Title for the featured channels tab.",
      ).optional(),
      featuredChannelsUrls: z.array(z.string()).describe(
        "The list of featured channels.",
      ).optional(),
      keywords: z.string().describe(
        "Lists keywords associated with the channel, separated by spaces. Use quotation marks around multi-word keywords. The property value has a maximum length of 500 characters.",
      ).optional(),
      moderateComments: z.boolean().describe(
        "Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.",
      ).optional(),
      profileColor: z.string().describe(
        "A prominent color that can be rendered on this channel page.",
      ).optional(),
      showBrowseView: z.boolean().describe(
        "Whether the tab to browse the videos should be displayed.",
      ).optional(),
      showRelatedChannels: z.boolean().describe(
        "Whether related channels should be proposed.",
      ).optional(),
      title: z.string().describe(
        "The channel's title. When updating `brandingSettings`, the API ignores this field; update the title in YouTube Studio instead.",
      ).optional(),
      trackingAnalyticsAccountId: z.string().describe(
        "The ID for a [Google Analytics](https://marketingplatform.google.com/about/analytics/) account to track and measure traffic to the channel.",
      ).optional(),
      unsubscribedTrailer: z.string().describe(
        "The video ID of the trailer that plays on the channel page for users who aren't subscribed to the channel.",
      ).optional(),
    }).describe("Branding properties for the channel view.").optional(),
    hints: z.array(z.object({
      property: z.string().describe("A property.").optional(),
      value: z.string().describe("The property's value.").optional(),
    })).describe("Additional experimental branding properties.").optional(),
    image: z.object({
      backgroundImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.",
      ).optional(),
      bannerExternalUrl: z.string().describe(
        "This value is generated when a [`channelBanners.insert`](https://developers.google.com/youtube/data/reference/rest/v3/channelBanners/insert) request succeeds for the channel.",
      ).optional(),
      bannerImageUrl: z.string().describe(
        "Banner image. Desktop size (1060x175).",
      ).optional(),
      bannerMobileExtraHdImageUrl: z.string().describe(
        "Banner image. Mobile size high resolution (1440x395).",
      ).optional(),
      bannerMobileHdImageUrl: z.string().describe(
        "Banner image. Mobile size high resolution (1280x360).",
      ).optional(),
      bannerMobileImageUrl: z.string().describe(
        "Banner image. Mobile size (640x175).",
      ).optional(),
      bannerMobileLowImageUrl: z.string().describe(
        "Banner image. Mobile size low resolution (320x88).",
      ).optional(),
      bannerMobileMediumHdImageUrl: z.string().describe(
        "Banner image. Mobile size medium/high resolution (960x263).",
      ).optional(),
      bannerTabletExtraHdImageUrl: z.string().describe(
        "Banner image. Tablet size extra high resolution (2560x424).",
      ).optional(),
      bannerTabletHdImageUrl: z.string().describe(
        "Banner image. Tablet size high resolution (2276x377).",
      ).optional(),
      bannerTabletImageUrl: z.string().describe(
        "Banner image. Tablet size (1707x283).",
      ).optional(),
      bannerTabletLowImageUrl: z.string().describe(
        "Banner image. Tablet size low resolution (1138x188).",
      ).optional(),
      bannerTvHighImageUrl: z.string().describe(
        "Banner image. TV size high resolution (1920x1080).",
      ).optional(),
      bannerTvImageUrl: z.string().describe(
        "Banner image. TV size extra high resolution (2120x1192).",
      ).optional(),
      bannerTvLowImageUrl: z.string().describe(
        "Banner image. TV size low resolution (854x480).",
      ).optional(),
      bannerTvMediumImageUrl: z.string().describe(
        "Banner image. TV size medium resolution (1280x720).",
      ).optional(),
      largeBrandedBannerImageImapScript: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe("The image map script for the large banner image.")
        .optional(),
      largeBrandedBannerImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.",
      ).optional(),
      smallBrandedBannerImageImapScript: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe("The image map script for the small banner image.")
        .optional(),
      smallBrandedBannerImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.",
      ).optional(),
      trackingImageUrl: z.string().describe(
        "The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.",
      ).optional(),
      watchIconImageUrl: z.string().optional(),
    }).describe("Branding properties for branding images.").optional(),
    watch: z.object({
      backgroundColor: z.string().describe(
        "The text color for the video watch page's branded area.",
      ).optional(),
      featuredPlaylistId: z.string().describe(
        "An ID that uniquely identifies a playlist that displays next to the video player.",
      ).optional(),
      textColor: z.string().describe(
        "The background color for the video watch page's branded area.",
      ).optional(),
    }).describe("Branding properties for the watch page.").optional(),
  }).describe(
    "The brandingSettings object encapsulates information about the branding of the channel.",
  ).optional(),
  contentDetails: z.object({
    relatedPlaylists: z.object({
      favorites: z.string().describe(
        'The ID of the playlist that contains the channel"s favorite videos. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
      likes: z.string().describe(
        'The ID of the playlist that contains the channel\'s liked videos. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) methods to add or remove items from that list. Populated with `"LL"` only for the channel owner (empty string for other callers).',
      ).optional(),
      uploads: z.string().describe(
        "The ID of the playlist that contains the channel's uploaded videos. Use the [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) method to upload new videos and the [`videos.delete`](https://developers.google.com/youtube/data/reference/rest/v3/videos/delete) method to delete previously uploaded videos.",
      ).optional(),
      watchHistory: z.string().describe(
        'The ID of the playlist that contains the channel"s watch history. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
      watchLater: z.string().describe(
        'The ID of the playlist that contains the channel"s watch later playlist. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
    }).describe(
      "Encapsulates information about the playlists associated with the channel, such as its uploaded or liked videos. Retrieve playlist metadata with [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) or the videos in a playlist with [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list).",
    ).optional(),
  }).describe(
    "The contentDetails object encapsulates information about the channel's content.",
  ).optional(),
  contentOwnerDetails: z.object({
    contentOwner: z.string().describe(
      "The ID of the content owner linked to the channel.",
    ).optional(),
    timeLinked: z.string().describe(
      "The date and time when the channel was linked to the content owner.",
    ).optional(),
  }).describe(
    "Encapsulates channel data that is relevant for YouTube Partners linked with the channel. This object's fields are populated only when the request sets the `onBehalfOfContentOwner` parameter and is authorized by the linked content owner; other requests return an empty `contentOwnerDetails` object.",
  ).optional(),
  conversionPings: z.object({
    pings: z.array(z.object({
      context: z.enum(["subscribe", "unsubscribe", "cview"]).describe(
        "Defines the context of the ping.",
      ).optional(),
      conversionUrl: z.string().describe(
        "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
      ).optional(),
    })).describe(
      "Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.",
    ).optional(),
  }).describe(
    "The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.",
  ).optional(),
  etag: z.string().describe("Etag of this resource.").optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the channel.",
  ).optional(),
  kind: z.string().describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe("The localized channel description.")
        .optional(),
      title: z.string().describe("The localized channel title.").optional(),
    }),
  ).describe(
    "Encapsulates translations of the channel's metadata. The property value is a map of string keys to objects. Each key is a [BCP-47 language tag](https://www.rfc-editor.org/info/bcp47) that identifies a language to which the channel's metadata has been translated.",
  ).optional(),
  snippet: z.object({
    country: z.string().describe(
      "The country with which the channel is associated. Set this value using `brandingSettings.channel.country`.",
    ).optional(),
    customUrl: z.string().describe(
      "The channel's custom URL (`@handle` or legacy custom URL). The [YouTube Help Center](https://support.google.com/youtube/answer/2657968) explains custom URLs and handles.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the channel's default title and description.",
    ).optional(),
    description: z.string().describe(
      "The description of the channel. The property value has a maximum length of 1,000 characters.",
    ).optional(),
    localized: z.object({
      description: z.string().describe("The localized channel description.")
        .optional(),
      title: z.string().describe("The localized channel title.").optional(),
    }).describe(
      "Localized title and description, read-only. This object contains the localized metadata for the language requested in the `hl` parameter, or falls back to the channel's `defaultLanguage` if no matching localization exists in `localizations`.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the channel was created.",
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
      "A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. Valid key values are `default` (88px wide and 88px tall), `medium` (240px wide and 240px tall), and `high` (800px wide and 800px tall). When displaying thumbnails in your application, use the image URLs exactly as returned in API responses. Channel thumbnail URLs use the `https` domain; loading them over `http` might fail. Thumbnail images might be empty for newly created channels and can take up to one day to populate.",
    ).optional(),
    title: z.string().describe("The channel's title.").optional(),
  }).describe(
    "The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.",
  ).optional(),
  statistics: z.object({
    commentCount: z.string().describe(
      "Deprecated: This property isn't populated.",
    ).optional(),
    hiddenSubscriberCount: z.boolean().describe(
      "Indicates whether the channel's subscriber count is hidden from public view (`true` means the subscriber count is hidden).",
    ).optional(),
    subscriberCount: z.string().describe(
      "The number of subscribers that the channel has. This value is rounded down to three significant figures, as explained in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_09_10_2019) and the [YouTube Help Center](https://support.google.com/youtube/answer/6051134). If `hiddenSubscriberCount` is `true`, this value is returned only to the channel owner.",
    ).optional(),
    videoCount: z.string().describe(
      "The number of public videos uploaded to the channel. Private and unlisted videos aren't included, even when requested by the channel owner.",
    ).optional(),
    viewCount: z.string().describe(
      "The sum of the number of times all the videos in all formats have been viewed for a channel. For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` includes co-views when multiple people watch together on a television screen.",
    ).optional(),
  }).describe("The statistics object encapsulates statistics for the channel.")
    .optional(),
  status: z.object({
    isChannelMonetizationEnabled: z.boolean().optional(),
    isLinked: z.boolean().describe(
      "Indicates whether the user is linked to a YouTube channel identity. For existing channels, this property is always `true`.",
    ).optional(),
    longUploadsStatus: z.enum([
      "longUploadsUnspecified",
      "allowed",
      "eligible",
      "disallowed",
    ]).describe(
      "The long uploads status of this channel, indicating whether it can upload videos longer than 15 minutes. An `allowed` channel can upload longer videos. An `eligible` channel can upload longer videos after the owner verifies their account at [youtube.com/verify](https://www.youtube.com/verify). A `disallowed` channel isn't eligible to upload longer videos and can't unlock the feature through account verification (for example, due to account eligibility restrictions or a copyright or [Community Guidelines](https://www.youtube.com/t/community_guidelines) strike). Requests not authorized by the channel owner always return `longUploadsUnspecified`. See the [YouTube Help Center](https://support.google.com/youtube/answer/71673) for details.",
    ).optional(),
    madeForKids: z.boolean().describe(
      "Indicates whether the channel is designated as child-directed, and contains the channel's \"made for kids\" status as determined by the creator's setting (`selfDeclaredMadeForKids`) or YouTube's determination. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details. This property is read-only.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "Privacy status of the channel. Although the shared enum includes `unlisted`, channels only use `public` and `private`. Private channels are returned only to the channel owner or authorized delegates.",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      'In a `channels.list` response, this property indicates whether the channel owner designated the channel as child-directed. In a [`channels.update`](https://developers.google.com/youtube/data/reference/rest/v3/channels/update) request, set this property to designate the channel as "made for kids" (`true`) or not (`false`). This property is writable and is returned only to an authorized owner of the channel.',
    ).optional(),
  }).describe(
    "The status object encapsulates information about the privacy status of the channel.",
  ).optional(),
  topicDetails: z.object({
    topicCategories: z.array(z.string()).describe(
      "A list of Wikipedia URLs that describe the channel's content.",
    ).optional(),
    topicIds: z.array(z.string()).describe(
      "Deprecated: A list of Freebase topic IDs associated with the channel. Freebase topic IDs were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicCategories` instead.",
    ).optional(),
  }).describe(
    "Encapsulates information about topics associated with the channel. Freebase topic IDs (`topicDetails.topicIds`) were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicDetails.topicCategories` instead.",
  ).optional(),
  part: z.string().describe(
    "Required. Specifies a comma-separated list of one or more `channel` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channel` resource, the `contentDetails` property contains other properties, such as `uploads`. As such, if you set `part=contentDetails`, the API response also contains all of those nested properties. Valid part values are `auditDetails`, `brandingSettings`, `contentDetails`, `contentOwnerDetails`, `id`, `localizations`, `snippet`, `statistics`, `status`, and `topicDetails`.",
  ),
  onBehalfOfContentOwner: z.string().describe(
    "Indicates that the authenticated user is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the actual CMS account that the user authenticates with must be linked to the specified YouTube content owner. If this parameter is omitted, a request authenticated with credentials for a CMS content owner user acting on a managed channel executes under the authenticated user's direct context and returns an HTTP 403 Forbidden error.",
  ).optional(),
});

const StateSchema = z.object({
  auditDetails: z.object({
    communityGuidelinesGoodStanding: z.boolean(),
    contentIdClaimsGoodStanding: z.boolean(),
    copyrightStrikesGoodStanding: z.boolean(),
  }).partial().optional(),
  brandingSettings: z.object({
    channel: z.object({
      country: z.string(),
      defaultLanguage: z.string(),
      defaultTab: z.string(),
      description: z.string(),
      featuredChannelsTitle: z.string(),
      featuredChannelsUrls: z.array(z.string()),
      keywords: z.string(),
      moderateComments: z.boolean(),
      profileColor: z.string(),
      showBrowseView: z.boolean(),
      showRelatedChannels: z.boolean(),
      title: z.string(),
      trackingAnalyticsAccountId: z.string(),
      unsubscribedTrailer: z.string(),
    }).partial(),
    hints: z.array(
      z.object({
        property: z.string(),
        value: z.string(),
      }).partial(),
    ),
    image: z.object({
      backgroundImageUrl: z.object({
        default: z.string(),
        defaultLanguage: z.object({
          value: z.string(),
        }).partial(),
        localized: z.array(
          z.object({
            language: z.unknown(),
            value: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      bannerExternalUrl: z.string(),
      bannerImageUrl: z.string(),
      bannerMobileExtraHdImageUrl: z.string(),
      bannerMobileHdImageUrl: z.string(),
      bannerMobileImageUrl: z.string(),
      bannerMobileLowImageUrl: z.string(),
      bannerMobileMediumHdImageUrl: z.string(),
      bannerTabletExtraHdImageUrl: z.string(),
      bannerTabletHdImageUrl: z.string(),
      bannerTabletImageUrl: z.string(),
      bannerTabletLowImageUrl: z.string(),
      bannerTvHighImageUrl: z.string(),
      bannerTvImageUrl: z.string(),
      bannerTvLowImageUrl: z.string(),
      bannerTvMediumImageUrl: z.string(),
      largeBrandedBannerImageImapScript: z.object({
        default: z.string(),
        defaultLanguage: z.object({
          value: z.string(),
        }).partial(),
        localized: z.array(
          z.object({
            language: z.unknown(),
            value: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      largeBrandedBannerImageUrl: z.object({
        default: z.string(),
        defaultLanguage: z.object({
          value: z.string(),
        }).partial(),
        localized: z.array(
          z.object({
            language: z.unknown(),
            value: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      smallBrandedBannerImageImapScript: z.object({
        default: z.string(),
        defaultLanguage: z.object({
          value: z.string(),
        }).partial(),
        localized: z.array(
          z.object({
            language: z.unknown(),
            value: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      smallBrandedBannerImageUrl: z.object({
        default: z.string(),
        defaultLanguage: z.object({
          value: z.string(),
        }).partial(),
        localized: z.array(
          z.object({
            language: z.unknown(),
            value: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      trackingImageUrl: z.string(),
      watchIconImageUrl: z.string(),
    }).partial(),
    watch: z.object({
      backgroundColor: z.string(),
      featuredPlaylistId: z.string(),
      textColor: z.string(),
    }).partial(),
  }).partial().optional(),
  contentDetails: z.object({
    relatedPlaylists: z.object({
      favorites: z.string(),
      likes: z.string(),
      uploads: z.string(),
      watchHistory: z.string(),
      watchLater: z.string(),
    }).partial(),
  }).partial().optional(),
  contentOwnerDetails: z.object({
    contentOwner: z.string(),
    timeLinked: z.string(),
  }).partial().optional(),
  conversionPings: z.object({
    pings: z.array(
      z.object({
        context: z.string(),
        conversionUrl: z.string(),
      }).partial(),
    ),
  }).partial().optional(),
  etag: z.string().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  localizations: z.record(z.string(), z.unknown()).optional(),
  snippet: z.object({
    country: z.string(),
    customUrl: z.string(),
    defaultLanguage: z.string(),
    description: z.string(),
    localized: z.object({
      description: z.string(),
      title: z.string(),
    }).partial(),
    publishedAt: z.string(),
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
    commentCount: z.string(),
    hiddenSubscriberCount: z.boolean(),
    subscriberCount: z.string(),
    videoCount: z.string(),
    viewCount: z.string(),
  }).partial().optional(),
  status: z.object({
    isChannelMonetizationEnabled: z.boolean(),
    isLinked: z.boolean(),
    longUploadsStatus: z.string(),
    madeForKids: z.boolean(),
    privacyStatus: z.string(),
    selfDeclaredMadeForKids: z.boolean(),
  }).partial().optional(),
  topicDetails: z.object({
    topicCategories: z.array(z.string()),
    topicIds: z.array(z.string()),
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
  auditDetails: z.object({
    communityGuidelinesGoodStanding: z.boolean().describe(
      "Whether the channel respects the community guidelines (`true` indicates good standing).",
    ).optional(),
    contentIdClaimsGoodStanding: z.boolean().describe(
      "Whether the channel has any unresolved Content ID claims (`true` indicates no unresolved claims). This property always returns `true`.",
    ).optional(),
    copyrightStrikesGoodStanding: z.boolean().describe(
      "Whether the channel has any copyright strikes (`true` indicates no copyright strikes).",
    ).optional(),
  }).describe(
    "Encapsulates channel data that is relevant for YouTube Partners during the audit process. Accessing this object requires authorization from the channel owner with the `youtubepartner-channel-audit` OAuth scope, which is revoked when an audit decision is made or two weeks after authorization. Requests for unowned channels return an empty `auditDetails` object.",
  ).optional(),
  brandingSettings: z.object({
    channel: z.object({
      country: z.string().describe(
        "The country with which the channel is associated.",
      ).optional(),
      defaultLanguage: z.string().describe(
        'The default language of the channel\'s title and description. When updating `brandingSettings`, omitting this property sets the default language to `"en"`.',
      ).optional(),
      defaultTab: z.string().describe(
        "Which content tab users should see when viewing the channel.",
      ).optional(),
      description: z.string().describe(
        "Specifies the channel description. The property value has a maximum length of 1,000 characters.",
      ).optional(),
      featuredChannelsTitle: z.string().describe(
        "Title for the featured channels tab.",
      ).optional(),
      featuredChannelsUrls: z.array(z.string()).describe(
        "The list of featured channels.",
      ).optional(),
      keywords: z.string().describe(
        "Lists keywords associated with the channel, separated by spaces. Use quotation marks around multi-word keywords. The property value has a maximum length of 500 characters.",
      ).optional(),
      moderateComments: z.boolean().describe(
        "Whether user-submitted comments left on the channel page need to be approved by the channel owner to be publicly visible.",
      ).optional(),
      profileColor: z.string().describe(
        "A prominent color that can be rendered on this channel page.",
      ).optional(),
      showBrowseView: z.boolean().describe(
        "Whether the tab to browse the videos should be displayed.",
      ).optional(),
      showRelatedChannels: z.boolean().describe(
        "Whether related channels should be proposed.",
      ).optional(),
      title: z.string().describe(
        "The channel's title. When updating `brandingSettings`, the API ignores this field; update the title in YouTube Studio instead.",
      ).optional(),
      trackingAnalyticsAccountId: z.string().describe(
        "The ID for a [Google Analytics](https://marketingplatform.google.com/about/analytics/) account to track and measure traffic to the channel.",
      ).optional(),
      unsubscribedTrailer: z.string().describe(
        "The video ID of the trailer that plays on the channel page for users who aren't subscribed to the channel.",
      ).optional(),
    }).describe("Branding properties for the channel view.").optional(),
    hints: z.array(z.object({
      property: z.string().describe("A property.").optional(),
      value: z.string().describe("The property's value.").optional(),
    })).describe("Additional experimental branding properties.").optional(),
    image: z.object({
      backgroundImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the background image shown on the video watch page. The image should be 1200px by 615px, with a maximum file size of 128k.",
      ).optional(),
      bannerExternalUrl: z.string().describe(
        "This value is generated when a [`channelBanners.insert`](https://developers.google.com/youtube/data/reference/rest/v3/channelBanners/insert) request succeeds for the channel.",
      ).optional(),
      bannerImageUrl: z.string().describe(
        "Banner image. Desktop size (1060x175).",
      ).optional(),
      bannerMobileExtraHdImageUrl: z.string().describe(
        "Banner image. Mobile size high resolution (1440x395).",
      ).optional(),
      bannerMobileHdImageUrl: z.string().describe(
        "Banner image. Mobile size high resolution (1280x360).",
      ).optional(),
      bannerMobileImageUrl: z.string().describe(
        "Banner image. Mobile size (640x175).",
      ).optional(),
      bannerMobileLowImageUrl: z.string().describe(
        "Banner image. Mobile size low resolution (320x88).",
      ).optional(),
      bannerMobileMediumHdImageUrl: z.string().describe(
        "Banner image. Mobile size medium/high resolution (960x263).",
      ).optional(),
      bannerTabletExtraHdImageUrl: z.string().describe(
        "Banner image. Tablet size extra high resolution (2560x424).",
      ).optional(),
      bannerTabletHdImageUrl: z.string().describe(
        "Banner image. Tablet size high resolution (2276x377).",
      ).optional(),
      bannerTabletImageUrl: z.string().describe(
        "Banner image. Tablet size (1707x283).",
      ).optional(),
      bannerTabletLowImageUrl: z.string().describe(
        "Banner image. Tablet size low resolution (1138x188).",
      ).optional(),
      bannerTvHighImageUrl: z.string().describe(
        "Banner image. TV size high resolution (1920x1080).",
      ).optional(),
      bannerTvImageUrl: z.string().describe(
        "Banner image. TV size extra high resolution (2120x1192).",
      ).optional(),
      bannerTvLowImageUrl: z.string().describe(
        "Banner image. TV size low resolution (854x480).",
      ).optional(),
      bannerTvMediumImageUrl: z.string().describe(
        "Banner image. TV size medium resolution (1280x720).",
      ).optional(),
      largeBrandedBannerImageImapScript: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe("The image map script for the large banner image.")
        .optional(),
      largeBrandedBannerImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the 854px by 70px image that appears below the video player in the expanded video view of the video watch page.",
      ).optional(),
      smallBrandedBannerImageImapScript: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe("The image map script for the small banner image.")
        .optional(),
      smallBrandedBannerImageUrl: z.object({
        default: z.string().optional(),
        defaultLanguage: z.object({
          value: z.string().optional(),
        }).describe("The language of the default property.").optional(),
        localized: z.array(z.object({
          language: z.unknown().optional(),
          value: z.unknown().optional(),
        })).optional(),
      }).describe(
        "The URL for the 640px by 70px banner image that appears below the video player in the default view of the video watch page. The URL for the image that appears above the top-left corner of the video player. This is a 25-pixel-high image with a flexible width that cannot exceed 170 pixels.",
      ).optional(),
      trackingImageUrl: z.string().describe(
        "The URL for a 1px by 1px tracking pixel that can be used to collect statistics for views of the channel or video pages.",
      ).optional(),
      watchIconImageUrl: z.string().optional(),
    }).describe("Branding properties for branding images.").optional(),
    watch: z.object({
      backgroundColor: z.string().describe(
        "The text color for the video watch page's branded area.",
      ).optional(),
      featuredPlaylistId: z.string().describe(
        "An ID that uniquely identifies a playlist that displays next to the video player.",
      ).optional(),
      textColor: z.string().describe(
        "The background color for the video watch page's branded area.",
      ).optional(),
    }).describe("Branding properties for the watch page.").optional(),
  }).describe(
    "The brandingSettings object encapsulates information about the branding of the channel.",
  ).optional(),
  contentDetails: z.object({
    relatedPlaylists: z.object({
      favorites: z.string().describe(
        'The ID of the playlist that contains the channel"s favorite videos. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
      likes: z.string().describe(
        'The ID of the playlist that contains the channel\'s liked videos. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) methods to add or remove items from that list. Populated with `"LL"` only for the channel owner (empty string for other callers).',
      ).optional(),
      uploads: z.string().describe(
        "The ID of the playlist that contains the channel's uploaded videos. Use the [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) method to upload new videos and the [`videos.delete`](https://developers.google.com/youtube/data/reference/rest/v3/videos/delete) method to delete previously uploaded videos.",
      ).optional(),
      watchHistory: z.string().describe(
        'The ID of the playlist that contains the channel"s watch history. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
      watchLater: z.string().describe(
        'The ID of the playlist that contains the channel"s watch later playlist. Use the [`playlistItems.insert`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/insert) and [`playlistItems.delete`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/delete) to add or remove items from that list.',
      ).optional(),
    }).describe(
      "Encapsulates information about the playlists associated with the channel, such as its uploaded or liked videos. Retrieve playlist metadata with [`playlists.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlists/list) or the videos in a playlist with [`playlistItems.list`](https://developers.google.com/youtube/data/reference/rest/v3/playlistItems/list).",
    ).optional(),
  }).describe(
    "The contentDetails object encapsulates information about the channel's content.",
  ).optional(),
  contentOwnerDetails: z.object({
    contentOwner: z.string().describe(
      "The ID of the content owner linked to the channel.",
    ).optional(),
    timeLinked: z.string().describe(
      "The date and time when the channel was linked to the content owner.",
    ).optional(),
  }).describe(
    "Encapsulates channel data that is relevant for YouTube Partners linked with the channel. This object's fields are populated only when the request sets the `onBehalfOfContentOwner` parameter and is authorized by the linked content owner; other requests return an empty `contentOwnerDetails` object.",
  ).optional(),
  conversionPings: z.object({
    pings: z.array(z.object({
      context: z.enum(["subscribe", "unsubscribe", "cview"]).describe(
        "Defines the context of the ping.",
      ).optional(),
      conversionUrl: z.string().describe(
        "The url (without the schema) that the player shall send the ping to. It's at caller's descretion to decide which schema to use (http vs https) Example of a returned url: //googleads.g.doubleclick.net/pagead/ viewthroughconversion/962985656/?data=path%3DtHe_path%3Btype%3D cview%3Butuid%3DGISQtTNGYqaYl4sKxoVvKA&labe=default The caller must append biscotti authentication (ms param in case of mobile, for example) to this ping.",
      ).optional(),
    })).describe(
      "Pings that the app shall fire (authenticated by biscotti cookie). Each ping has a context, in which the app must fire the ping, and a url identifying the ping.",
    ).optional(),
  }).describe(
    "The conversionPings object encapsulates information about conversion pings that need to be respected by the channel.",
  ).optional(),
  etag: z.string().describe("Etag of this resource.").optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the channel.",
  ).optional(),
  kind: z.string().describe(
    'Identifies what kind of resource this is. Value: the fixed string "youtube#channel".',
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe("The localized channel description.")
        .optional(),
      title: z.string().describe("The localized channel title.").optional(),
    }),
  ).describe(
    "Encapsulates translations of the channel's metadata. The property value is a map of string keys to objects. Each key is a [BCP-47 language tag](https://www.rfc-editor.org/info/bcp47) that identifies a language to which the channel's metadata has been translated.",
  ).optional(),
  snippet: z.object({
    country: z.string().describe(
      "The country with which the channel is associated. Set this value using `brandingSettings.channel.country`.",
    ).optional(),
    customUrl: z.string().describe(
      "The channel's custom URL (`@handle` or legacy custom URL). The [YouTube Help Center](https://support.google.com/youtube/answer/2657968) explains custom URLs and handles.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the channel's default title and description.",
    ).optional(),
    description: z.string().describe(
      "The description of the channel. The property value has a maximum length of 1,000 characters.",
    ).optional(),
    localized: z.object({
      description: z.string().describe("The localized channel description.")
        .optional(),
      title: z.string().describe("The localized channel title.").optional(),
    }).describe(
      "Localized title and description, read-only. This object contains the localized metadata for the language requested in the `hl` parameter, or falls back to the channel's `defaultLanguage` if no matching localization exists in `localizations`.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time that the channel was created.",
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
      "A map of thumbnail images associated with the channel. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail. Valid key values are `default` (88px wide and 88px tall), `medium` (240px wide and 240px tall), and `high` (800px wide and 800px tall). When displaying thumbnails in your application, use the image URLs exactly as returned in API responses. Channel thumbnail URLs use the `https` domain; loading them over `http` might fail. Thumbnail images might be empty for newly created channels and can take up to one day to populate.",
    ).optional(),
    title: z.string().describe("The channel's title.").optional(),
  }).describe(
    "The snippet object contains basic details about the channel, such as its title, description, and thumbnail images.",
  ).optional(),
  statistics: z.object({
    commentCount: z.string().describe(
      "Deprecated: This property isn't populated.",
    ).optional(),
    hiddenSubscriberCount: z.boolean().describe(
      "Indicates whether the channel's subscriber count is hidden from public view (`true` means the subscriber count is hidden).",
    ).optional(),
    subscriberCount: z.string().describe(
      "The number of subscribers that the channel has. This value is rounded down to three significant figures, as explained in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_09_10_2019) and the [YouTube Help Center](https://support.google.com/youtube/answer/6051134). If `hiddenSubscriberCount` is `true`, this value is returned only to the channel owner.",
    ).optional(),
    videoCount: z.string().describe(
      "The number of public videos uploaded to the channel. Private and unlisted videos aren't included, even when requested by the channel owner.",
    ).optional(),
    viewCount: z.string().describe(
      "The sum of the number of times all the videos in all formats have been viewed for a channel. For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts) on a channel, `viewCount` includes co-views when multiple people watch together on a television screen.",
    ).optional(),
  }).describe("The statistics object encapsulates statistics for the channel.")
    .optional(),
  status: z.object({
    isChannelMonetizationEnabled: z.boolean().optional(),
    isLinked: z.boolean().describe(
      "Indicates whether the user is linked to a YouTube channel identity. For existing channels, this property is always `true`.",
    ).optional(),
    longUploadsStatus: z.enum([
      "longUploadsUnspecified",
      "allowed",
      "eligible",
      "disallowed",
    ]).describe(
      "The long uploads status of this channel, indicating whether it can upload videos longer than 15 minutes. An `allowed` channel can upload longer videos. An `eligible` channel can upload longer videos after the owner verifies their account at [youtube.com/verify](https://www.youtube.com/verify). A `disallowed` channel isn't eligible to upload longer videos and can't unlock the feature through account verification (for example, due to account eligibility restrictions or a copyright or [Community Guidelines](https://www.youtube.com/t/community_guidelines) strike). Requests not authorized by the channel owner always return `longUploadsUnspecified`. See the [YouTube Help Center](https://support.google.com/youtube/answer/71673) for details.",
    ).optional(),
    madeForKids: z.boolean().describe(
      "Indicates whether the channel is designated as child-directed, and contains the channel's \"made for kids\" status as determined by the creator's setting (`selfDeclaredMadeForKids`) or YouTube's determination. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details. This property is read-only.",
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "Privacy status of the channel. Although the shared enum includes `unlisted`, channels only use `public` and `private`. Private channels are returned only to the channel owner or authorized delegates.",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      'In a `channels.list` response, this property indicates whether the channel owner designated the channel as child-directed. In a [`channels.update`](https://developers.google.com/youtube/data/reference/rest/v3/channels/update) request, set this property to designate the channel as "made for kids" (`true`) or not (`false`). This property is writable and is returned only to an authorized owner of the channel.',
    ).optional(),
  }).describe(
    "The status object encapsulates information about the privacy status of the channel.",
  ).optional(),
  topicDetails: z.object({
    topicCategories: z.array(z.string()).describe(
      "A list of Wikipedia URLs that describe the channel's content.",
    ).optional(),
    topicIds: z.array(z.string()).describe(
      "Deprecated: A list of Freebase topic IDs associated with the channel. Freebase topic IDs were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicCategories` instead.",
    ).optional(),
  }).describe(
    "Encapsulates information about topics associated with the channel. Freebase topic IDs (`topicDetails.topicIds`) were deprecated on November 10, 2016, as announced in the [API revision history](https://developers.google.com/youtube/data/revision_history#release_notes_11_10_2016); use `topicDetails.topicCategories` instead.",
  ).optional(),
  part: z.string().describe(
    "Required. Specifies a comma-separated list of one or more `channel` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channel` resource, the `contentDetails` property contains other properties, such as `uploads`. As such, if you set `part=contentDetails`, the API response also contains all of those nested properties. Valid part values are `auditDetails`, `brandingSettings`, `contentDetails`, `contentOwnerDetails`, `id`, `localizations`, `snippet`, `statistics`, `status`, and `topicDetails`.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Indicates that the authenticated user is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the actual CMS account that the user authenticates with must be linked to the specified YouTube content owner. If this parameter is omitted, a request authenticated with credentials for a CMS content owner user acting on a managed channel executes under the authenticated user's direct context and returns an HTTP 403 Forbidden error.",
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

/** Swamp extension model for Google Cloud YouTube Data Channels. Registered at `@swamp/gcp/youtube/channels`. */
export const model = {
  type: "@swamp/gcp/youtube/channels",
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
      toVersion: "2026.07.19.2",
      description: "Added: part",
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
      toVersion: "2026.09.07.1",
      description: "Added: onBehalfOfContentOwner",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.24.1",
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
      toVersion: "2026.11.18.1",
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
        "A *channel* resource contains information about a YouTube channel.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a channels",
      arguments: z.object({
        identifier: z.string().describe("The name of the channels"),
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
      description: "Update channels attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific channels by name (e.g. one discovered by list)",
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
        if (g["auditDetails"] !== undefined) {
          body["auditDetails"] = g["auditDetails"];
        }
        if (g["brandingSettings"] !== undefined) {
          body["brandingSettings"] = g["brandingSettings"];
        }
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["contentOwnerDetails"] !== undefined) {
          body["contentOwnerDetails"] = g["contentOwnerDetails"];
        }
        if (g["conversionPings"] !== undefined) {
          body["conversionPings"] = g["conversionPings"];
        }
        if (g["etag"] !== undefined) body["etag"] = g["etag"];
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["kind"] !== undefined) body["kind"] = g["kind"];
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["statistics"] !== undefined) body["statistics"] = g["statistics"];
        if (g["status"] !== undefined) body["status"] = g["status"];
        if (g["topicDetails"] !== undefined) {
          body["topicDetails"] = g["topicDetails"];
        }
        if (g["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            g["onBehalfOfContentOwner"],
          );
        } else if (existing["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            existing["onBehalfOfContentOwner"],
          );
        }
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
    sync: {
      description: "Sync channels state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific channels by name (e.g. one discovered by list)",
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
      description: "List channels resources",
      arguments: z.object({
        forHandle: z.string().describe(
          "Specifies a YouTube handle, thereby requesting the channel associated with that handle. The string can optionally begin with the `@` symbol. For example, specify `GoogleDevelopers` or `@GoogleDevelopers` for the Google for Developers channel.",
        ).optional(),
        forUsername: z.string().describe(
          "Specifies a YouTube username, thereby requesting the channel associated with that username.",
        ).optional(),
        hl: z.string().describe(
          "Instructs the API to return localized resource metadata for a specific application language that the YouTube website supports. The API returns the localized metadata in `snippet.localized`. If no localization exists for the specified language, the API falls back to `snippet.defaultLanguage`. The parameter value must be a language code included in the list returned by the [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) method of the [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages) resource (for example, `en_US` or `es_MX`).",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of the YouTube channel ID(s) for the resource(s) that are being retrieved. A single request can specify up to 50 channel IDs.",
        ).optional(),
        managedByMe: z.boolean().describe(
          "Indicates whether to return only channels managed by the authenticated YouTube content owner. This parameter is intended only for YouTube content partners, and you must also set the `onBehalfOfContentOwner` parameter.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items that should be returned in the result set. Acceptable values are `0` to `50`, inclusive. The default value is `5`.",
        ).optional(),
        mine: z.boolean().describe(
          "Indicates whether to return only channels owned by the authenticated user. Set this parameter to `true` to instruct the API to only return channels owned by the authenticated user.",
        ).optional(),
        mySubscribers: z.boolean().describe(
          "Return the channels subscribed to the authenticated user",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter is intended exclusively for YouTube content partners that own and manage many different YouTube channels. It allows content owners to authenticate once and access all their video and channel data, without having to provide authentication credentials for each individual channel. You must use OAuth 2.0 authorization when setting this parameter, and the CMS account that the user authenticates with must be linked to the specified YouTube content owner. This parameter can't be combined with the `mine` filter, and is intended for use with the `id` and `managedByMe` filters.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `channel` resource properties that the API response includes. If the parameter identifies a property that contains child properties, the child properties are included in the response. For example, in a `channel` resource, the `contentDetails` property contains other properties, such as `uploads`. As such, if you set `part=contentDetails`, the API response also contains all of those nested properties. Valid part values are `auditDetails`, `brandingSettings`, `contentDetails`, `contentOwnerDetails`, `id`, `localizations`, `snippet`, `statistics`, `status`, and `topicDetails`.",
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
        if (args["forHandle"] !== undefined) {
          params["forHandle"] = String(args["forHandle"]);
        }
        if (args["forUsername"] !== undefined) {
          params["forUsername"] = String(args["forUsername"]);
        }
        if (args["hl"] !== undefined) params["hl"] = String(args["hl"]);
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["managedByMe"] !== undefined) {
          params["managedByMe"] = String(args["managedByMe"]);
        }
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["mine"] !== undefined) params["mine"] = String(args["mine"]);
        if (args["mySubscribers"] !== undefined) {
          params["mySubscribers"] = String(args["mySubscribers"]);
        }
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
