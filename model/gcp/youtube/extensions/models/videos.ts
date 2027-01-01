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

// Auto-generated extension model for @swamp/gcp/youtube/videos
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud YouTube Data Videos.
 *
 * A `video` resource represents a YouTube video.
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
  "id": "youtube.videos.insert",
  "path": "youtube/v3/videos",
  "httpMethod": "POST",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "autoLevels": {
      "location": "query",
    },
    "notifySubscribers": {
      "location": "query",
    },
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
    "stabilize": {
      "location": "query",
    },
  },
} as const;

const UPDATE_CONFIG = {
  "id": "youtube.videos.update",
  "path": "youtube/v3/videos",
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
  "id": "youtube.videos.delete",
  "path": "youtube/v3/videos",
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
  "id": "youtube.videos.list",
  "path": "youtube/v3/videos",
  "httpMethod": "GET",
  "parameterOrder": [
    "part",
  ],
  "parameters": {
    "chart": {
      "location": "query",
    },
    "hl": {
      "location": "query",
    },
    "id": {
      "location": "query",
    },
    "locale": {
      "location": "query",
    },
    "maxHeight": {
      "location": "query",
    },
    "maxResults": {
      "location": "query",
    },
    "maxWidth": {
      "location": "query",
    },
    "myRating": {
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
    "regionCode": {
      "location": "query",
    },
    "videoCategoryId": {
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
  ageGating: z.object({
    alcoholContent: z.boolean().describe(
      "Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.",
    ).optional(),
    restricted: z.boolean().describe(
      "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
    ).optional(),
    videoGameRating: z.enum(["anyone", "m15Plus", "m16Plus", "m17Plus"])
      .describe("Video game rating, if any.").optional(),
  }).describe(
    "Age restriction details related to a video. This data can only be retrieved by the video owner.",
  ).optional(),
  brandPartner: z.object({
    channelHandle: z.string().describe(
      'Optional. Input only. Channel handle (must begin with `"@"`). Set either `channelId` or `channelHandle` when linking a brand partner. This field is accepted on write requests only; responses return `channelId`.',
    ).optional(),
    channelId: z.string().describe(
      'Optional. External channel ID (must begin with `"UC"`). Set either `channelId` or `channelHandle` when linking a brand partner (only `channelId` is returned in responses). Omitting both (or omitting the `brandPartner` object from the request body) when updating the `brandPartner` part removes an existing link.',
    ).optional(),
  }).describe(
    "The `brandPartner` object contains details about the brand partner linked to the video for Creator Initiated Brand Partner Access (CI BPA). Linking a brand partner automatically sets `paidProductPlacementDetails.hasPaidProductPlacement` to `true`.",
  ).optional(),
  contentDetails: z.object({
    caption: z.enum(["true", "false"]).describe(
      "Indicates whether captions are available for the video.",
    ).optional(),
    contentRating: z.object({
      acbRating: z.enum([
        "acbUnspecified",
        "acbE",
        "acbP",
        "acbC",
        "acbG",
        "acbPg",
        "acbM",
        "acbMa15plus",
        "acbR18plus",
        "acbUnrated",
      ]).describe(
        "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
      ).optional(),
      agcomRating: z.enum([
        "agcomUnspecified",
        "agcomT",
        "agcomVm14",
        "agcomVm18",
        "agcomUnrated",
      ]).describe(
        "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
      ).optional(),
      anatelRating: z.enum([
        "anatelUnspecified",
        "anatelF",
        "anatelI",
        "anatelI7",
        "anatelI10",
        "anatelI12",
        "anatelR",
        "anatelA",
        "anatelUnrated",
      ]).describe(
        "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
      ).optional(),
      bbfcRating: z.enum([
        "bbfcUnspecified",
        "bbfcU",
        "bbfcPg",
        "bbfc12a",
        "bbfc12",
        "bbfc15",
        "bbfc18",
        "bbfcR18",
        "bbfcUnrated",
      ]).describe(
        "The video's British Board of Film Classification (BBFC) rating.",
      ).optional(),
      bfvcRating: z.enum([
        "bfvcUnspecified",
        "bfvcG",
        "bfvcE",
        "bfvc13",
        "bfvc15",
        "bfvc18",
        "bfvc20",
        "bfvcB",
        "bfvcUnrated",
      ]).describe(
        "The video's rating from Thailand's Board of Film and Video Censors.",
      ).optional(),
      bmukkRating: z.enum([
        "bmukkUnspecified",
        "bmukkAa",
        "bmukk6",
        "bmukk8",
        "bmukk10",
        "bmukk12",
        "bmukk14",
        "bmukk16",
        "bmukkUnrated",
      ]).describe(
        "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
      ).optional(),
      catvRating: z.enum([
        "catvUnspecified",
        "catvC",
        "catvC8",
        "catvG",
        "catvPg",
        "catv14plus",
        "catv18plus",
        "catvUnrated",
        "catvE",
      ]).describe(
        "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/tools/ratings-classifications) website.",
      ).optional(),
      catvfrRating: z.enum([
        "catvfrUnspecified",
        "catvfrG",
        "catvfr8plus",
        "catvfr13plus",
        "catvfr16plus",
        "catvfr18plus",
        "catvfrUnrated",
        "catvfrE",
      ]).describe(
        "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/fr/les-outils/classifications) website.",
      ).optional(),
      cbfcRating: z.enum([
        "cbfcUnspecified",
        "cbfcU",
        "cbfcUA",
        "cbfcUA7plus",
        "cbfcUA13plus",
        "cbfcUA16plus",
        "cbfcA",
        "cbfcS",
        "cbfcUnrated",
      ]).describe(
        "The video's Central Board of Film Certification (CBFC - India) rating.",
      ).optional(),
      cccRating: z.enum([
        "cccUnspecified",
        "cccTe",
        "ccc6",
        "ccc14",
        "ccc18",
        "ccc18v",
        "ccc18s",
        "cccUnrated",
      ]).describe(
        "The video's Consejo de Calificación Cinematográfica (Chile) rating.",
      ).optional(),
      cceRating: z.enum([
        "cceUnspecified",
        "cceM4",
        "cceM6",
        "cceM12",
        "cceM16",
        "cceM18",
        "cceUnrated",
        "cceM14",
      ]).describe(
        "The video's rating from Portugal's Comissão de Classificação de Espectáculos.",
      ).optional(),
      chfilmRating: z.enum([
        "chfilmUnspecified",
        "chfilm0",
        "chfilm6",
        "chfilm12",
        "chfilm16",
        "chfilm18",
        "chfilmUnrated",
      ]).describe("The video's rating in Switzerland.").optional(),
      chvrsRating: z.enum([
        "chvrsUnspecified",
        "chvrsG",
        "chvrsPg",
        "chvrs14a",
        "chvrs18a",
        "chvrsR",
        "chvrsE",
        "chvrsUnrated",
      ]).describe(
        "The video's Canadian Home Video Rating System (CHVRS) rating.",
      ).optional(),
      cicfRating: z.enum([
        "cicfUnspecified",
        "cicfE",
        "cicfKtEa",
        "cicfKntEna",
        "cicfUnrated",
      ]).describe(
        "The video's rating from the Commission de Contrôle des Films (Belgium).",
      ).optional(),
      cnaRating: z.enum([
        "cnaUnspecified",
        "cnaAp",
        "cna12",
        "cna15",
        "cna18",
        "cna18plus",
        "cnaUnrated",
      ]).describe(
        "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
      ).optional(),
      cncRating: z.enum([
        "cncUnspecified",
        "cncT",
        "cnc10",
        "cnc12",
        "cnc16",
        "cnc18",
        "cncE",
        "cncInterdiction",
        "cncUnrated",
      ]).describe(
        "Rating system in France - Commission de classification cinématographique.",
      ).optional(),
      csaRating: z.enum([
        "csaUnspecified",
        "csaT",
        "csa10",
        "csa12",
        "csa16",
        "csa18",
        "csaInterdiction",
        "csaUnrated",
      ]).describe(
        "The video's rating from France's Conseil supérieur de l'audiovisuel, which rates broadcast content.",
      ).optional(),
      cscfRating: z.enum([
        "cscfUnspecified",
        "cscfAl",
        "cscfA",
        "cscf6",
        "cscf9",
        "cscf12",
        "cscf16",
        "cscf18",
        "cscfUnrated",
      ]).describe(
        "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
      ).optional(),
      czfilmRating: z.enum([
        "czfilmUnspecified",
        "czfilmU",
        "czfilm12",
        "czfilm14",
        "czfilm18",
        "czfilmUnrated",
      ]).describe("The video's rating in the Czech Republic.").optional(),
      djctqRating: z.enum([
        "djctqUnspecified",
        "djctqL",
        "djctq10",
        "djctq12",
        "djctq14",
        "djctq16",
        "djctq18",
        "djctqEr",
        "djctqL10",
        "djctqL12",
        "djctqL14",
        "djctqL16",
        "djctqL18",
        "djctq1012",
        "djctq1014",
        "djctq1016",
        "djctq1018",
        "djctq1214",
        "djctq1216",
        "djctq1218",
        "djctq1416",
        "djctq1418",
        "djctq1618",
        "djctqUnrated",
      ]).describe(
        "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCTQ - Brazil) rating.",
      ).optional(),
      djctqRatingReasons: z.array(
        z.enum([
          "djctqRatingReasonUnspecified",
          "djctqViolence",
          "djctqExtremeViolence",
          "djctqSexualContent",
          "djctqNudity",
          "djctqSex",
          "djctqExplicitSex",
          "djctqDrugs",
          "djctqLegalDrugs",
          "djctqIllegalDrugs",
          "djctqInappropriateLanguage",
          "djctqCriminalActs",
          "djctqImpactingContent",
          "djctqFear",
          "djctqMedicalProcedures",
          "djctqSensitiveTopics",
          "djctqFantasyViolence",
        ]),
      ).describe(
        "Reasons that explain why the video received its DJCTQ (Brazil) rating.",
      ).optional(),
      ecbmctRating: z.enum([
        "ecbmctUnspecified",
        "ecbmctG",
        "ecbmct7a",
        "ecbmct7plus",
        "ecbmct13a",
        "ecbmct13plus",
        "ecbmct15a",
        "ecbmct15plus",
        "ecbmct18plus",
        "ecbmctUnrated",
      ]).describe(
        "Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism.",
      ).optional(),
      eefilmRating: z.enum([
        "eefilmUnspecified",
        "eefilmPere",
        "eefilmL",
        "eefilmMs6",
        "eefilmK6",
        "eefilmMs12",
        "eefilmK12",
        "eefilmK14",
        "eefilmK16",
        "eefilmUnrated",
      ]).describe("The video's rating in Estonia.").optional(),
      egfilmRating: z.enum([
        "egfilmUnspecified",
        "egfilmGn",
        "egfilm18",
        "egfilmBn",
        "egfilmUnrated",
      ]).describe("The video's rating in Egypt.").optional(),
      eirinRating: z.enum([
        "eirinUnspecified",
        "eirinG",
        "eirinPg12",
        "eirinR15plus",
        "eirinR18plus",
        "eirinUnrated",
      ]).describe(
        "The video's Eirin (映倫) rating. Eirin is the Japanese rating system.",
      ).optional(),
      fcbmRating: z.enum([
        "fcbmUnspecified",
        "fcbmU",
        "fcbmPg13",
        "fcbmP13",
        "fcbm18",
        "fcbm18sx",
        "fcbm18pa",
        "fcbm18sg",
        "fcbm18pl",
        "fcbmUnrated",
      ]).describe("The video's rating from Malaysia's Film Censorship Board.")
        .optional(),
      fcoRating: z.enum([
        "fcoUnspecified",
        "fcoI",
        "fcoIia",
        "fcoIib",
        "fcoIi",
        "fcoIii",
        "fcoUnrated",
      ]).describe(
        "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
      ).optional(),
      fmocRating: z.enum([
        "fmocUnspecified",
        "fmocU",
        "fmoc10",
        "fmoc12",
        "fmoc16",
        "fmoc18",
        "fmocE",
        "fmocUnrated",
      ]).describe(
        "Deprecated: As of November 4, 2015, use `contentDetails.contentRating.cncRating` instead. The video's Centre national du cinéma et de l'image animée (French Ministry of Culture) rating.",
      ).optional(),
      fpbRating: z.enum([
        "fpbUnspecified",
        "fpbA",
        "fpbPg",
        "fpb79Pg",
        "fpb1012Pg",
        "fpb13",
        "fpb16",
        "fpb18",
        "fpbX18",
        "fpbXx",
        "fpbUnrated",
        "fpb10",
      ]).describe(
        "The video's rating from South Africa's Film and Publication Board.",
      ).optional(),
      fpbRatingReasons: z.array(
        z.enum([
          "fpbRatingReasonUnspecified",
          "fpbBlasphemy",
          "fpbLanguage",
          "fpbNudity",
          "fpbPrejudice",
          "fpbSex",
          "fpbViolence",
          "fpbDrugs",
          "fpbSexualViolence",
          "fpbHorror",
          "fpbCriminalTechniques",
          "fpbImitativeActsTechniques",
        ]),
      ).describe(
        "Reasons that explain why the video received its FPB (South Africa) rating.",
      ).optional(),
      fskRating: z.enum([
        "fskUnspecified",
        "fsk0",
        "fsk6",
        "fsk12",
        "fsk16",
        "fsk18",
        "fskUnrated",
      ]).describe(
        "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
      ).optional(),
      grfilmRating: z.enum([
        "grfilmUnspecified",
        "grfilmK",
        "grfilmE",
        "grfilmK12",
        "grfilmK13",
        "grfilmK15",
        "grfilmK17",
        "grfilmK18",
        "grfilmUnrated",
      ]).describe("The video's rating in Greece.").optional(),
      icaaRating: z.enum([
        "icaaUnspecified",
        "icaaApta",
        "icaa7",
        "icaa12",
        "icaa13",
        "icaa16",
        "icaa18",
        "icaaX",
        "icaaUnrated",
      ]).describe(
        "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
      ).optional(),
      ifcoRating: z.enum([
        "ifcoUnspecified",
        "ifcoG",
        "ifcoPg",
        "ifco12",
        "ifco12a",
        "ifco15",
        "ifco15a",
        "ifco16",
        "ifco18",
        "ifcoUnrated",
      ]).describe(
        "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the [IFCO](https://www.ifco.ie/) website for more information.",
      ).optional(),
      ilfilmRating: z.enum([
        "ilfilmUnspecified",
        "ilfilmAa",
        "ilfilm12",
        "ilfilm14",
        "ilfilm16",
        "ilfilm18",
        "ilfilmUnrated",
      ]).describe("The video's rating in Israel.").optional(),
      incaaRating: z.enum([
        "incaaUnspecified",
        "incaaAtp",
        "incaaSam13",
        "incaaSam16",
        "incaaSam18",
        "incaaC",
        "incaaUnrated",
      ]).describe(
        "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
      ).optional(),
      kfcbRating: z.enum([
        "kfcbUnspecified",
        "kfcbG",
        "kfcbPg",
        "kfcb16plus",
        "kfcbR",
        "kfcbUnrated",
      ]).describe(
        "The video's rating from the Kenya Film Classification Board.",
      ).optional(),
      kijkwijzerRating: z.enum([
        "kijkwijzerUnspecified",
        "kijkwijzerAl",
        "kijkwijzer6",
        "kijkwijzer9",
        "kijkwijzer12",
        "kijkwijzer16",
        "kijkwijzer18",
        "kijkwijzerUnrated",
      ]).describe(
        "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
      ).optional(),
      kmrbRating: z.enum([
        "kmrbUnspecified",
        "kmrbAll",
        "kmrb12plus",
        "kmrb15plus",
        "kmrbTeenr",
        "kmrbR",
        "kmrbUnrated",
      ]).describe(
        "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
      ).optional(),
      lsfRating: z.enum([
        "lsfUnspecified",
        "lsfSu",
        "lsfA",
        "lsfBo",
        "lsf13",
        "lsfR",
        "lsf17",
        "lsfD",
        "lsf21",
        "lsfUnrated",
      ]).describe("The video's rating from Indonesia's Lembaga Sensor Film.")
        .optional(),
      mccaaRating: z.enum([
        "mccaaUnspecified",
        "mccaaU",
        "mccaaPg",
        "mccaa12a",
        "mccaa12",
        "mccaa14",
        "mccaa15",
        "mccaa16",
        "mccaa18",
        "mccaaUnrated",
      ]).describe(
        "The video's rating from Malta's Film Age-Classification Board.",
      ).optional(),
      mccypRating: z.enum([
        "mccypUnspecified",
        "mccypA",
        "mccyp7",
        "mccyp11",
        "mccyp15",
        "mccypUnrated",
      ]).describe(
        "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
      ).optional(),
      mcstRating: z.enum([
        "mcstUnspecified",
        "mcstP",
        "mcst0",
        "mcstC13",
        "mcstC16",
        "mcst16plus",
        "mcstC18",
        "mcstGPg",
        "mcstUnrated",
      ]).describe("The video's rating system for Vietnam - MCST.").optional(),
      mdaRating: z.enum([
        "mdaUnspecified",
        "mdaG",
        "mdaPg",
        "mdaPg13",
        "mdaNc16",
        "mdaM18",
        "mdaR21",
        "mdaUnrated",
      ]).describe(
        "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, its Board of Film Censors (BFC).",
      ).optional(),
      medietilsynetRating: z.enum([
        "medietilsynetUnspecified",
        "medietilsynetA",
        "medietilsynet6",
        "medietilsynet7",
        "medietilsynet9",
        "medietilsynet11",
        "medietilsynet12",
        "medietilsynet15",
        "medietilsynet18",
        "medietilsynetUnrated",
      ]).describe(
        "The video's rating from Medietilsynet, the Norwegian Media Authority.",
      ).optional(),
      mekuRating: z.enum([
        "mekuUnspecified",
        "mekuS",
        "meku7",
        "meku12",
        "meku16",
        "meku18",
        "mekuUnrated",
      ]).describe(
        "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
      ).optional(),
      menaMpaaRating: z.enum([
        "menaMpaaUnspecified",
        "menaMpaaG",
        "menaMpaaPg",
        "menaMpaaPg13",
        "menaMpaaR",
        "menaMpaaUnrated",
      ]).describe("The rating system for MENA countries, a clone of MPAA.")
        .optional(),
      mibacRating: z.enum([
        "mibacUnspecified",
        "mibacT",
        "mibacVap",
        "mibacVm6",
        "mibacVm12",
        "mibacVm14",
        "mibacVm16",
        "mibacVm18",
        "mibacUnrated",
      ]).describe(
        "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
      ).optional(),
      mocRating: z.enum([
        "mocUnspecified",
        "mocE",
        "mocT",
        "moc7",
        "moc12",
        "moc15",
        "moc18",
        "mocX",
        "mocBanned",
        "mocUnrated",
      ]).describe("The video's Ministerio de Cultura (Colombia) rating.")
        .optional(),
      moctwRating: z.enum([
        "moctwUnspecified",
        "moctwG",
        "moctwP",
        "moctwPg",
        "moctwR",
        "moctwUnrated",
        "moctwR12",
        "moctwR15",
      ]).describe(
        "The video's rating from Taiwan's Ministry of Culture (文化部).",
      ).optional(),
      mpaaRating: z.enum([
        "mpaaUnspecified",
        "mpaaG",
        "mpaaPg",
        "mpaaPg13",
        "mpaaR",
        "mpaaNc17",
        "mpaaX",
        "mpaaUnrated",
      ]).describe(
        "The video's Motion Picture Association of America (MPAA) rating.",
      ).optional(),
      mpaatRating: z.enum(["mpaatUnspecified", "mpaatGb", "mpaatRb"]).describe(
        "The rating system for trailer, DVD, and Ad in the US. See [US MPAAT Ratings](https://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html).",
      ).optional(),
      mtrcbRating: z.enum([
        "mtrcbUnspecified",
        "mtrcbG",
        "mtrcbPg",
        "mtrcbR13",
        "mtrcbR16",
        "mtrcbR18",
        "mtrcbX",
        "mtrcbUnrated",
      ]).describe(
        "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
      ).optional(),
      nbcRating: z.enum([
        "nbcUnspecified",
        "nbcG",
        "nbcPg",
        "nbc12plus",
        "nbc15plus",
        "nbc18plus",
        "nbc18plusr",
        "nbcPu",
        "nbcUnrated",
      ]).describe(
        "The video's rating from the Maldives National Bureau of Classification.",
      ).optional(),
      nbcplRating: z.enum([
        "nbcplUnspecified",
        "nbcplI",
        "nbcplIi",
        "nbcplIii",
        "nbcplIv",
        "nbcpl18plus",
        "nbcplUnrated",
      ]).describe("The video's rating in Poland.").optional(),
      nfrcRating: z.enum([
        "nfrcUnspecified",
        "nfrcA",
        "nfrcB",
        "nfrcC",
        "nfrcD",
        "nfrcX",
        "nfrcUnrated",
      ]).describe(
        "The video's rating from the [Bulgarian National Film Center](https://www.nfc.bg/).",
      ).optional(),
      nfvcbRating: z.enum([
        "nfvcbUnspecified",
        "nfvcbG",
        "nfvcbPg",
        "nfvcb12",
        "nfvcb12a",
        "nfvcb15",
        "nfvcb18",
        "nfvcbRe",
        "nfvcbUnrated",
      ]).describe(
        "The video's rating from Nigeria's National Film and Video Censors Board.",
      ).optional(),
      nkclvRating: z.enum([
        "nkclvUnspecified",
        "nkclvU",
        "nkclv7plus",
        "nkclv12plus",
        "nkclv16plus",
        "nkclv18plus",
        "nkclvUnrated",
      ]).describe(
        "The video's rating from the Nacionālais Kino centrs (National Film Centre of Latvia).",
      ).optional(),
      nmcRating: z.enum([
        "nmcUnspecified",
        "nmcG",
        "nmcPg",
        "nmcPg13",
        "nmcPg15",
        "nmc15plus",
        "nmc18plus",
        "nmc18tc",
        "nmcUnrated",
      ]).describe(
        "The National Media Council ratings system for United Arab Emirates.",
      ).optional(),
      oflcRating: z.enum([
        "oflcUnspecified",
        "oflcG",
        "oflcPg",
        "oflcM",
        "oflcR13",
        "oflcR15",
        "oflcR16",
        "oflcR18",
        "oflcUnrated",
        "oflcRp13",
        "oflcRp16",
        "oflcRp18",
      ]).describe(
        "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
      ).optional(),
      pefilmRating: z.enum([
        "pefilmUnspecified",
        "pefilmPt",
        "pefilmPg",
        "pefilm14",
        "pefilm18",
        "pefilmUnrated",
      ]).describe("The video's rating in Peru.").optional(),
      rcnofRating: z.enum([
        "rcnofUnspecified",
        "rcnofI",
        "rcnofIi",
        "rcnofIii",
        "rcnofIv",
        "rcnofV",
        "rcnofVi",
        "rcnofUnrated",
      ]).describe(
        "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
      ).optional(),
      resorteviolenciaRating: z.enum([
        "resorteviolenciaUnspecified",
        "resorteviolenciaA",
        "resorteviolenciaB",
        "resorteviolenciaC",
        "resorteviolenciaD",
        "resorteviolenciaE",
        "resorteviolenciaUnrated",
      ]).describe("The video's rating in Venezuela.").optional(),
      rtcRating: z.enum([
        "rtcUnspecified",
        "rtcAa",
        "rtcA",
        "rtcB",
        "rtcB15",
        "rtcC",
        "rtcD",
        "rtcUnrated",
      ]).describe(
        "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
      ).optional(),
      rteRating: z.enum([
        "rteUnspecified",
        "rteGa",
        "rteCh",
        "rtePs",
        "rteMa",
        "rteUnrated",
      ]).describe("The video's rating from Ireland's Raidió Teilifís Éireann.")
        .optional(),
      russiaRating: z.enum([
        "russiaUnspecified",
        "russia0",
        "russia6",
        "russia12",
        "russia16",
        "russia18",
        "russiaUnrated",
      ]).describe(
        "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
      ).optional(),
      skfilmRating: z.enum([
        "skfilmUnspecified",
        "skfilmG",
        "skfilmP2",
        "skfilmP5",
        "skfilmP8",
        "skfilmUnrated",
      ]).describe("The video's rating in Slovakia.").optional(),
      smaisRating: z.enum([
        "smaisUnspecified",
        "smaisL",
        "smais7",
        "smais12",
        "smais14",
        "smais16",
        "smais18",
        "smaisUnrated",
      ]).describe("The video's rating in Iceland.").optional(),
      smsaRating: z.enum([
        "smsaUnspecified",
        "smsaA",
        "smsa7",
        "smsa11",
        "smsa15",
        "smsaUnrated",
      ]).describe(
        "The video's rating from Statens medieråd (Sweden's National Media Council).",
      ).optional(),
      tvpgRating: z.enum([
        "tvpgUnspecified",
        "tvpgY",
        "tvpgY7",
        "tvpgY7Fv",
        "tvpgG",
        "tvpgPg",
        "pg14",
        "tvpgMa",
        "tvpgUnrated",
      ]).describe("The video's TV Parental Guidelines (TVPG) rating.")
        .optional(),
      ytRating: z.enum(["ytUnspecified", "ytAgeRestricted"]).describe(
        "A rating that YouTube uses to identify age-restricted content.",
      ).optional(),
    }).describe(
      "Specifies the ratings that the video received under various rating schemes.",
    ).optional(),
    countryRestriction: z.object({
      allowed: z.boolean().describe(
        "The value of allowed indicates whether the access to the policy is allowed or denied by default.",
      ).optional(),
      exception: z.array(z.string()).describe(
        "A list of region codes that identify countries where the default policy do not apply.",
      ).optional(),
    }).describe(
      "The `countryRestriction` object contains information about the countries where a video is (or is not) viewable.",
    ).optional(),
    definition: z.enum(["sd", "hd"]).describe(
      "Indicates whether the video is available in high definition (`hd`) or only in standard definition (`sd`).",
    ).optional(),
    dimension: z.string().describe(
      "Indicates whether the video is available in 3D or in 2D. Valid values are `2d` and `3d`.",
    ).optional(),
    duration: z.string().describe(
      "The length of the video. The value is an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) duration. For a video at least one minute long and less than one hour long, the duration is formatted as `PT#M#S` (`PT` indicates a period of time, and `M` and `S` specify minutes and seconds; for example, `PT15M51S`). For videos at least one hour long, the format is `PT#H#M#S`. For videos at least one day long, the format is `P#DT#H#M#S` (or `P#D` for exact whole days). Live broadcasts with zero duration return `P0D`, and upcoming or active live premieres omit this property. The returned duration might differ slightly (for example, by 1 second) from the actual playback duration due to transcoding and encoding differences.",
    ).optional(),
    hasCustomThumbnail: z.boolean().describe(
      "Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.",
    ).optional(),
    licensedContent: z.boolean().describe(
      "Indicates whether the video represents licensed content, meaning that the content was uploaded to a channel linked to a YouTube content partner and then claimed by that partner.",
    ).optional(),
    projection: z.enum(["rectangular", "360"]).describe(
      "Specifies the projection format of the video.",
    ).optional(),
    regionRestriction: z.object({
      allowed: z.array(z.string()).describe(
        "A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.",
      ).optional(),
      blocked: z.array(z.string()).describe(
        "A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.",
      ).optional(),
    }).describe(
      "The `regionRestriction` object contains information about the countries where a video is (or is not) viewable. The object contains either `contentDetails.regionRestriction.allowed` or `contentDetails.regionRestriction.blocked`.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the video content, including the length of the video and an indication of whether captions are available for the video.",
  ).optional(),
  fileDetails: z.object({
    audioStreams: z.array(z.object({
      bitrateBps: z.string().describe(
        "The audio stream's bitrate, in bits per second.",
      ).optional(),
      channelCount: z.number().int().describe(
        "The number of audio channels that the stream contains.",
      ).optional(),
      codec: z.string().describe("The audio codec that the stream uses.")
        .optional(),
      vendor: z.string().describe(
        "A value that uniquely identifies an audio vendor. Typically, the value is a four-letter vendor code.",
      ).optional(),
    })).describe(
      "A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.",
    ).optional(),
    bitrateBps: z.string().describe(
      "The uploaded video file's combined (video and audio) bitrate in bits per second.",
    ).optional(),
    container: z.string().describe(
      "The uploaded video file's container format.",
    ).optional(),
    creationTime: z.string().describe(
      "The date and time when the uploaded video file was created. The value is specified in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The following ISO 8601 formats are supported: * Date only: `YYYY-MM-DD` * Naive time: `YYYY-MM-DDTHH:MM:SS` * Time with timezone: `YYYY-MM-DDTHH:MM:SS+HH:MM`",
    ).optional(),
    durationMs: z.string().describe(
      "The length of the uploaded video in milliseconds.",
    ).optional(),
    fileName: z.string().describe(
      "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    fileSize: z.string().describe(
      "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    fileType: z.enum([
      "video",
      "audio",
      "image",
      "archive",
      "document",
      "project",
      "other",
    ]).describe(
      "The uploaded file's type as detected by YouTube's video processing engine. YouTube only processes video files, though this field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    videoStreams: z.array(z.object({
      aspectRatio: z.number().describe(
        "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
      ).optional(),
      bitrateBps: z.string().describe(
        "The video stream's bitrate, in bits per second.",
      ).optional(),
      codec: z.string().describe("The video codec that the stream uses.")
        .optional(),
      frameRateFps: z.number().describe(
        "The video stream's frame rate, in frames per second.",
      ).optional(),
      heightPixels: z.number().int().describe(
        "The encoded video content's height in pixels.",
      ).optional(),
      rotation: z.enum([
        "none",
        "clockwise",
        "upsideDown",
        "counterClockwise",
        "other",
      ]).describe(
        "The amount that YouTube needs to rotate the original source content to properly display the video.",
      ).optional(),
      vendor: z.string().describe(
        "A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.",
      ).optional(),
      widthPixels: z.number().int().describe(
        "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as `widthPixels` / `heightPixels`.",
      ).optional(),
    })).describe(
      "A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.",
    ).optional(),
  }).describe(
    "The `fileDetails` object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner. Full file details are returned only when `processingDetails.fileDetailsAvailability` is `available` (basic fields such as `fileName` and `fileSize` can still appear from upload metadata).",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the video.",
  ).optional(),
  liveStreamingDetails: z.object({
    activeLiveChatId: z.string().describe(
      "The ID of the active live chat attached to this video. This field is populated only if the video is an active live broadcast with live chat enabled. Once the broadcast transitions to complete, this field is removed and the live chat closes. For persistent broadcasts, the live chat ID is no longer tied to this video, and instead moves to the new video displayed on the persistent page.",
    ).optional(),
    actualEndTime: z.string().describe(
      "The time that the broadcast actually ended. This value will not be available until the broadcast is over.",
    ).optional(),
    actualStartTime: z.string().describe(
      "The time that the broadcast actually started. This value will not be available until the broadcast begins.",
    ).optional(),
    concurrentViewers: z.string().describe(
      "The number of viewers watching the broadcast at the time of the request. This count includes co-viewers when multiple people watch together on a television screen. The property and its value are present if the broadcast has active viewers and the broadcast owner hasn't hidden the viewcount for the video. YouTube stops tracking concurrent viewers when a broadcast ends, so this property isn't present for archived videos of completed broadcasts. The concurrent viewer counts that the YouTube Data API returns might differ from the processed, despammed concurrent viewer counts available through YouTube Analytics. Learn more about live streaming metrics in the [YouTube Help Center](https://support.google.com/youtube/answer/2853833).",
    ).optional(),
    scheduledEndTime: z.string().describe(
      "The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to continue indefinitely.",
    ).optional(),
    scheduledStartTime: z.string().describe(
      "The time that the broadcast is scheduled to begin.",
    ).optional(),
  }).describe(
    "The `liveStreamingDetails` object contains metadata about a live video broadcast. The object is only present in a `video` resource if the video is an upcoming, live, or completed live broadcast.",
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe(
        "Localized version of the video's description.",
      ).optional(),
      title: z.string().describe("Localized version of the video's title.")
        .optional(),
    }),
  ).describe(
    "The `localizations` object contains localized versions of the basic details about the video, such as its title and description. Each key is a [BCP-47](https://tools.ietf.org/html/bcp47) language code, and its value contains localized `title` and `description` properties. Setting non-empty `localizations` requires `snippet.defaultLanguage` (or an existing default language on update). On update, a non-empty `localizations` map replaces existing non-default localizations.",
  ).optional(),
  monetizationDetails: z.object({
    access: z.object({
      allowed: z.boolean().describe(
        "The value of allowed indicates whether the access to the policy is allowed or denied by default.",
      ).optional(),
      exception: z.array(z.string()).describe(
        "A list of region codes that identify countries where the default policy do not apply.",
      ).optional(),
    }).describe(
      "The value of access indicates whether the video can be monetized or not.",
    ).optional(),
  }).describe(
    "The `monetizationDetails` object encapsulates information about the monetization status of the video.",
  ).optional(),
  paidProductPlacementDetails: z.object({
    hasPaidProductPlacement: z.boolean().describe(
      "Set to `true` if the content uses paid product placement. Set to `false` if the content doesn't use paid product placement. Omitting the `paidProductPlacementDetails` object leaves the declaration unset on `videos.insert` and unchanged on `videos.update`; sending `paidProductPlacementDetails` without this property sets the declaration to `false`. Linking a `brandPartner` on insert or update automatically sets this property to `true`.",
    ).optional(),
  }).describe(
    "The `paidProductPlacementDetails` object contains information about paid product placement in the video.",
  ).optional(),
  player: z.object({
    embedHeight: z.string().describe(
      "The height of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.",
    ).optional(),
    embedHtml: z.string().describe(
      "An `` tag that embeds a player that plays the video. * If the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list), the embedded player scales proportionally to fit within those dimensions. * If the video's aspect ratio is unknown, the embedded player defaults to a 4:3 format.",
    ).optional(),
    embedWidth: z.string().describe(
      "The width of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.",
    ).optional(),
  }).describe(
    "The `player` object contains information that you would use to play the video in an embedded player.",
  ).optional(),
  processingDetails: z.object({
    editorSuggestionsAvailability: z.string().describe(
      "Indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    fileDetailsAvailability: z.string().describe(
      "Indicates whether file details are available for the uploaded video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve a video's file details by requesting the `fileDetails` part in your `videos.list` request.",
    ).optional(),
    processingFailureReason: z.enum([
      "uploadFailed",
      "transcodeFailed",
      "streamingFailed",
      "other",
    ]).describe(
      "The reason that YouTube failed to process the video. This property has a value only if the `processingStatus` property's value is `failed`.",
    ).optional(),
    processingIssuesAvailability: z.string().describe(
      "Indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the video, warnings that explain video processing problems, or errors that cause video processing problems. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    processingProgress: z.object({
      partsProcessed: z.string().describe(
        "The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating `100 * partsProcessed / partsTotal`. Since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, the calculated progress could periodically decrease while YouTube processes a video.",
      ).optional(),
      partsTotal: z.string().describe(
        "An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.",
      ).optional(),
      timeLeftMs: z.string().describe(
        "An estimate of the amount of time, in milliseconds, that YouTube needs to finish processing the video.",
      ).optional(),
    }).describe(
      "The `processingProgress` object contains information about the progress YouTube has made in processing the video. The values are relevant only if the video's processing status is `processing`.",
    ).optional(),
    processingStatus: z.enum([
      "processing",
      "succeeded",
      "failed",
      "terminated",
    ]).describe(
      "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
    ).optional(),
    tagSuggestionsAvailability: z.string().describe(
      "Indicates whether keyword (tag) suggestions are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    thumbnailsAvailability: z.string().describe(
      "Indicates whether thumbnail images have been generated for the video. Valid values are `available`, `inProgress`, and `notAvailable`.",
    ).optional(),
  }).describe(
    "The `processingDetails` object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The `processingProgress` object is designed to be polled so that the video uploader can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
  ).optional(),
  projectDetails: z.object({}).describe(
    "Deprecated: This part is never populated. The `projectDetails` object contains information about the project specific video metadata.",
  ).optional(),
  recordingDetails: z.object({
    location: z.object({
      altitude: z.number().describe(
        "Altitude above the reference ellipsoid, in meters.",
      ).optional(),
      latitude: z.number().describe("Latitude in degrees.").optional(),
      longitude: z.number().describe("Longitude in degrees.").optional(),
    }).describe(
      "Deprecated: Effective June 1, 2017 (`latitude` and `longitude`) and July 9, 2018 (`altitude`). See the [June 1, 2017](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) and [July 9, 2018](https://developers.google.com/youtube/data/revision_history#release_notes_07_09_2018) deprecation announcements for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy coordinates (with `altitude` set to `0`) can still appear in `videos.list` responses. The geolocation information associated with the video.",
    ).optional(),
    locationDescription: z.string().describe(
      "Deprecated: Effective June 1, 2017. See the [deprecation announcement](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy values can still appear in `videos.list` responses. The text description of the location where the video was recorded.",
    ).optional(),
    recordingDate: z.string().describe(
      "The date and time when the video was recorded.",
    ).optional(),
  }).describe(
    "The `recordingDetails` object encapsulates information about the location, date, and address where the video was recorded.",
  ).optional(),
  snippet: z.object({
    categoryId: z.string().describe(
      "The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the video. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.",
    ).optional(),
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that the video was uploaded to. This value can change over time, such as when a video is reassigned to a different channel (for example, a topic channel or artist channel).",
    ).optional(),
    channelTitle: z.string().describe(
      "Output only. Channel title for the channel that the video belongs to.",
    ).optional(),
    defaultAudioLanguage: z.string().describe(
      "The language spoken in the video's default audio track.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the text in the `video` resource's `snippet.title` and `snippet.description` properties. This property is required when setting `localizations` on insert, or on update if the video doesn't already have a default language.",
    ).optional(),
    description: z.string().describe(
      "The video's description. The value has a maximum length of 5,000 characters and can contain any valid UTF-8 characters except ``. For URLs in the description to render as clickable links in YouTube UIs, the channel must meet platform-level requirements, such as channel verification or having Advanced Features enabled. You can create video chapters by including formatted timestamps (starting at `00:00`) in the description text.",
    ).optional(),
    liveBroadcastContent: z.enum(["none", "upcoming", "live", "completed"])
      .describe(
        "Output only. Indicates if the video is an upcoming or active live broadcast, or `none` if the video is not an upcoming or active live broadcast. For `video` resources, valid returned values are `live`, `none`, and `upcoming` (`completed` is not returned).",
      ).optional(),
    localized: z.object({
      description: z.string().describe(
        "Localized version of the video's description.",
      ).optional(),
      title: z.string().describe("Localized version of the video's title.")
        .optional(),
    }).describe(
      "Output only. Localized snippet selected with the `hl` parameter, containing either a localized title and description or the default-language metadata. Localized text is returned if the `videos.list` request specifies a supported `hl` value and localization is available in that language. Otherwise, default-language metadata is returned. Use the `localizations` object to add, update, or delete localized metadata.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time when the video was uploaded.",
    ).optional(),
    tags: z.array(z.string()).describe(
      "A list of keyword tags associated with the video. Tags can contain spaces. The value has a maximum total length of 500 characters, checked before filtering (each single-space separator between tags counts toward the limit, and tags containing spaces count as wrapped in quotation marks, adding 2 characters). Within the 500-character total limit, tags longer than 100 characters, single-character ASCII or Latin-1 tags, and duplicates are silently dropped without returning an error.",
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
      "Output only. A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The video's title. The value has a maximum length of 100 characters and can contain any valid UTF-8 characters except ``. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the video, such as its title, description, and category.",
  ).optional(),
  statistics: z.object({
    commentCount: z.string().describe("The number of comments for the video.")
      .optional(),
    dislikeCount: z.string().describe(
      "The number of users who have indicated that they disliked the video by giving it a negative rating. The `statistics.dislikeCount` property was made private as of December 13, 2021. This property is included in an API response only if the API request is authenticated by the video owner. See the [revision history](https://developers.google.com/youtube/data/revision_history#release_notes_12_15_2021) for details.",
    ).optional(),
    favoriteCount: z.string().describe(
      "Deprecated: Effective August 28, 2015, the property value is always `0`.",
    ).optional(),
    likeCount: z.string().describe(
      "The number of users who have indicated that they liked the video by giving it a positive rating.",
    ).optional(),
    viewCount: z.string().describe(
      "The number of times the video has been viewed. For all video formats (long-form, Live, and Shorts), `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts), `viewCount` includes co-views when multiple people watch together on a television screen.",
    ).optional(),
  }).describe("The `statistics` object contains statistics about the video.")
    .optional(),
  status: z.object({
    containsSyntheticMedia: z.boolean().describe(
      "In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to disclose that a video contains realistic **Altered or Synthetic** (A/S) content (echoed in write responses, not returned by [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list)). Learn more about [YouTube policies related to A/S content](https://blog.youtube/inside-youtube/our-approach-to-responsible-ai-innovation/). Examples of A/S content include videos that: * Make a real person appear to say or do something they didn't actually say or do * Alter footage of a real event or place * Generate a realistic-looking scene that did not actually occur",
    ).optional(),
    embeddable: z.boolean().describe(
      "Indicates if the video can be embedded on another website. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Even if uploader settings allow embedding, videos can still be blocked from playback in embedded players due to platform policies or third-party claims (such as Content ID).",
    ).optional(),
    failureReason: z.enum([
      "conversion",
      "invalidFile",
      "emptyFile",
      "tooSmall",
      "codec",
      "uploadAborted",
    ]).describe(
      "Output only. This value explains why a video failed to upload. This property is only present if the `uploadStatus` property indicates that the upload failed.",
    ).optional(),
    license: z.enum(["youtube", "creativeCommon"]).describe(
      "The video's license.",
    ).optional(),
    madeForKids: z.boolean().describe(
      'Output only. Indicates whether the video is designated as child-directed ("made for kids"). For example, this status can reflect `selfDeclaredMadeForKids`. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details on setting audience designations.',
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The video's privacy status. In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) request, if you don't specify a value for this property, the uploaded video's privacy status defaults to `public`. Videos uploaded from unverified API projects are not restricted to private viewing mode.",
    ).optional(),
    publicStatsViewable: z.boolean().describe(
      "Indicates if the extended video statistics on the watch page can be viewed by everyone. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Statistics such as view counts and ratings remain publicly visible even if this property is set to `false`.",
    ).optional(),
    publishAt: z.string().describe(
      "The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..",
    ).optional(),
    rejectionReason: z.enum([
      "copyright",
      "inappropriate",
      "duplicate",
      "termsOfUse",
      "uploaderAccountSuspended",
      "length",
      "claim",
      "uploaderAccountClosed",
      "trademark",
      "legal",
    ]).describe(
      "Output only. This value explains why YouTube rejected an uploaded video. This property is only present if the `uploadStatus` property indicates that the upload was rejected.",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      "In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to designate the video as child-directed. In a [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) request, this property is returned only if the channel owner authorized the request.",
    ).optional(),
    uploadStatus: z.enum([
      "uploaded",
      "processed",
      "failed",
      "rejected",
      "deleted",
    ]).describe("Output only. The status of the uploaded video.").optional(),
  }).describe(
    "The `status` object contains information about the video's uploading, processing, and privacy statuses.",
  ).optional(),
  suggestions: z.object({
    editorSuggestions: z.array(
      z.enum([
        "videoAutoLevels",
        "videoStabilize",
        "videoCrop",
        "audioQuietAudioSwap",
      ]),
    ).describe(
      "A list of video editing operations that might improve the video quality or playback experience of the uploaded video.",
    ).optional(),
    processingErrors: z.array(
      z.enum([
        "audioFile",
        "imageFile",
        "projectFile",
        "notAVideoFile",
        "docFile",
        "archiveFile",
        "unsupportedSpatialAudioLayout",
      ]),
    ).describe(
      "A list of errors that will prevent YouTube from successfully processing the uploaded video. These errors indicate that, regardless of the video's `processingDetails.processingStatus` value, that status will almost certainly become `failed`.",
    ).optional(),
    processingHints: z.array(
      z.enum([
        "nonStreamableMov",
        "sendBestQualityVideo",
        "sphericalVideo",
        "spatialAudio",
        "vrVideo",
        "hdrVideo",
      ]),
    ).describe(
      "A list of suggestions that may improve YouTube's ability to process the video.",
    ).optional(),
    processingWarnings: z.array(
      z.enum([
        "unknownContainer",
        "unknownVideoCodec",
        "unknownAudioCodec",
        "inconsistentResolution",
        "hasEditlist",
        "problematicVideoCodec",
        "problematicAudioCodec",
        "unsupportedVrStereoMode",
        "unsupportedSphericalProjectionType",
        "unsupportedHdrPixelFormat",
        "unsupportedHdrColorMetadata",
        "problematicHdrLookupTable",
      ]),
    ).describe(
      "A list of reasons why YouTube might have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube processes the uploaded video file, and identify issues that don't necessarily indicate that video processing will fail, though they might cause problems such as sync issues, video artifacts, or a missing audio track.",
    ).optional(),
    tagSuggestions: z.array(z.object({
      categoryRestricts: z.array(z.string()).describe(
        "A set of category name strings (such as `MUSIC` or `GAMING`) for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.",
      ).optional(),
      tag: z.string().describe("The keyword tag suggested for the video.")
        .optional(),
    })).describe(
      "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
    ).optional(),
  }).describe(
    "The `suggestions` object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner. The `suggestions` object is returned when processing issues, tag suggestions, or editor suggestions are available (`processingDetails.processingIssuesAvailability`, `processingDetails.tagSuggestionsAvailability`, or `processingDetails.editorSuggestionsAvailability` is `available`).",
  ).optional(),
  topicDetails: z.object({
    relevantTopicIds: z.array(z.string()).describe(
      "Deprecated: Announced November 10, 2016, and supported until November 10, 2017. The API no longer returns values for this property; use `topicDetails.topicCategories` instead.",
    ).optional(),
    topicCategories: z.array(z.string()).describe(
      "A list of Wikipedia URLs that provide a high-level description of the video's content.",
    ).optional(),
    topicIds: z.array(z.string()).describe(
      "Deprecated: Announced November 10, 2016; the API stopped returning values for this property after February 10, 2017. Use `topicDetails.topicCategories` instead.",
    ).optional(),
  }).describe(
    "The `topicDetails` object encapsulates information about topics associated with the video.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Accepted values are `brandPartner`, `contentDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `recordingDetails`, `snippet`, `statistics`, and `status`. Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified. Passing `fileDetails`, `processingDetails`, `suggestions`, or `topicDetails` returns `400 unexpectedPart`.",
  ),
  autoLevels: z.string().describe(
    "Should auto-levels be applied to the upload.",
  ).optional(),
  notifySubscribers: z.string().describe(
    "Indicates whether YouTube should notify channel subscribers about the new video. Set to `true` (default) to notify subscribers, or `false` to suppress notifications.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter with `videos.insert`. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Specifies the YouTube channel ID of the channel to which a video is being added. This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication) and is intended exclusively for YouTube content partners. This parameter is required when `onBehalfOfContentOwner` is set, and can only be used in conjunction with that parameter. The request must be authorized using a CMS account linked to the content owner specified by `onBehalfOfContentOwner`, and the channel specified by `onBehalfOfContentOwnerChannel` must also be linked to that content owner.",
  ).optional(),
  stabilize: z.string().describe("Should stabilize be applied to the upload.")
    .optional(),
});

const StateSchema = z.object({
  ageGating: z.object({
    alcoholContent: z.boolean(),
    restricted: z.boolean(),
    videoGameRating: z.string(),
  }).partial().optional(),
  brandPartner: z.object({
    channelHandle: z.string(),
    channelId: z.string(),
  }).partial().optional(),
  contentDetails: z.object({
    caption: z.string(),
    contentRating: z.object({
      acbRating: z.string(),
      agcomRating: z.string(),
      anatelRating: z.string(),
      bbfcRating: z.string(),
      bfvcRating: z.string(),
      bmukkRating: z.string(),
      catvRating: z.string(),
      catvfrRating: z.string(),
      cbfcRating: z.string(),
      cccRating: z.string(),
      cceRating: z.string(),
      chfilmRating: z.string(),
      chvrsRating: z.string(),
      cicfRating: z.string(),
      cnaRating: z.string(),
      cncRating: z.string(),
      csaRating: z.string(),
      cscfRating: z.string(),
      czfilmRating: z.string(),
      djctqRating: z.string(),
      djctqRatingReasons: z.array(z.string()),
      ecbmctRating: z.string(),
      eefilmRating: z.string(),
      egfilmRating: z.string(),
      eirinRating: z.string(),
      fcbmRating: z.string(),
      fcoRating: z.string(),
      fmocRating: z.string(),
      fpbRating: z.string(),
      fpbRatingReasons: z.array(z.string()),
      fskRating: z.string(),
      grfilmRating: z.string(),
      icaaRating: z.string(),
      ifcoRating: z.string(),
      ilfilmRating: z.string(),
      incaaRating: z.string(),
      kfcbRating: z.string(),
      kijkwijzerRating: z.string(),
      kmrbRating: z.string(),
      lsfRating: z.string(),
      mccaaRating: z.string(),
      mccypRating: z.string(),
      mcstRating: z.string(),
      mdaRating: z.string(),
      medietilsynetRating: z.string(),
      mekuRating: z.string(),
      menaMpaaRating: z.string(),
      mibacRating: z.string(),
      mocRating: z.string(),
      moctwRating: z.string(),
      mpaaRating: z.string(),
      mpaatRating: z.string(),
      mtrcbRating: z.string(),
      nbcRating: z.string(),
      nbcplRating: z.string(),
      nfrcRating: z.string(),
      nfvcbRating: z.string(),
      nkclvRating: z.string(),
      nmcRating: z.string(),
      oflcRating: z.string(),
      pefilmRating: z.string(),
      rcnofRating: z.string(),
      resorteviolenciaRating: z.string(),
      rtcRating: z.string(),
      rteRating: z.string(),
      russiaRating: z.string(),
      skfilmRating: z.string(),
      smaisRating: z.string(),
      smsaRating: z.string(),
      tvpgRating: z.string(),
      ytRating: z.string(),
    }).partial(),
    countryRestriction: z.object({
      allowed: z.boolean(),
      exception: z.array(z.string()),
    }).partial(),
    definition: z.string(),
    dimension: z.string(),
    duration: z.string(),
    hasCustomThumbnail: z.boolean(),
    licensedContent: z.boolean(),
    projection: z.string(),
    regionRestriction: z.object({
      allowed: z.array(z.string()),
      blocked: z.array(z.string()),
    }).partial(),
  }).partial().optional(),
  etag: z.string().optional(),
  fileDetails: z.object({
    audioStreams: z.array(
      z.object({
        bitrateBps: z.string(),
        channelCount: z.number(),
        codec: z.string(),
        vendor: z.string(),
      }).partial(),
    ),
    bitrateBps: z.string(),
    container: z.string(),
    creationTime: z.string(),
    durationMs: z.string(),
    fileName: z.string(),
    fileSize: z.string(),
    fileType: z.string(),
    videoStreams: z.array(
      z.object({
        aspectRatio: z.number(),
        bitrateBps: z.string(),
        codec: z.string(),
        frameRateFps: z.number(),
        heightPixels: z.number(),
        rotation: z.string(),
        vendor: z.string(),
        widthPixels: z.number(),
      }).partial(),
    ),
  }).partial().optional(),
  id: z.string().optional(),
  kind: z.string().optional(),
  liveStreamingDetails: z.object({
    activeLiveChatId: z.string(),
    actualEndTime: z.string(),
    actualStartTime: z.string(),
    concurrentViewers: z.string(),
    scheduledEndTime: z.string(),
    scheduledStartTime: z.string(),
  }).partial().optional(),
  localizations: z.record(z.string(), z.unknown()).optional(),
  monetizationDetails: z.object({
    access: z.object({
      allowed: z.boolean(),
      exception: z.array(z.string()),
    }).partial(),
  }).partial().optional(),
  paidProductPlacementDetails: z.object({
    hasPaidProductPlacement: z.boolean(),
  }).partial().optional(),
  player: z.object({
    embedHeight: z.string(),
    embedHtml: z.string(),
    embedWidth: z.string(),
  }).partial().optional(),
  processingDetails: z.object({
    editorSuggestionsAvailability: z.string(),
    fileDetailsAvailability: z.string(),
    processingFailureReason: z.string(),
    processingIssuesAvailability: z.string(),
    processingProgress: z.object({
      partsProcessed: z.string(),
      partsTotal: z.string(),
      timeLeftMs: z.string(),
    }).partial(),
    processingStatus: z.string(),
    tagSuggestionsAvailability: z.string(),
    thumbnailsAvailability: z.string(),
  }).partial().optional(),
  projectDetails: z.object({}).partial().optional(),
  recordingDetails: z.object({
    location: z.object({
      altitude: z.number(),
      latitude: z.number(),
      longitude: z.number(),
    }).partial(),
    locationDescription: z.string(),
    recordingDate: z.string(),
  }).partial().optional(),
  snippet: z.object({
    categoryId: z.string(),
    channelId: z.string(),
    channelTitle: z.string(),
    defaultAudioLanguage: z.string(),
    defaultLanguage: z.string(),
    description: z.string(),
    liveBroadcastContent: z.string(),
    localized: z.object({
      description: z.string(),
      title: z.string(),
    }).partial(),
    publishedAt: z.string(),
    tags: z.array(z.string()),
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
    dislikeCount: z.string(),
    favoriteCount: z.string(),
    likeCount: z.string(),
    viewCount: z.string(),
  }).partial().optional(),
  status: z.object({
    containsSyntheticMedia: z.boolean(),
    embeddable: z.boolean(),
    failureReason: z.string(),
    license: z.string(),
    madeForKids: z.boolean(),
    privacyStatus: z.string(),
    publicStatsViewable: z.boolean(),
    publishAt: z.string(),
    rejectionReason: z.string(),
    selfDeclaredMadeForKids: z.boolean(),
    uploadStatus: z.string(),
  }).partial().optional(),
  suggestions: z.object({
    editorSuggestions: z.array(z.string()),
    processingErrors: z.array(z.string()),
    processingHints: z.array(z.string()),
    processingWarnings: z.array(z.string()),
    tagSuggestions: z.array(
      z.object({
        categoryRestricts: z.array(z.string()),
        tag: z.string(),
      }).partial(),
    ),
  }).partial().optional(),
  topicDetails: z.object({
    relevantTopicIds: z.array(z.string()),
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
  ageGating: z.object({
    alcoholContent: z.boolean().describe(
      "Indicates whether or not the video has alcoholic beverage content. Only users of legal purchasing age in a particular country, as identified by ICAP, can view the content.",
    ).optional(),
    restricted: z.boolean().describe(
      "Age-restricted trailers. For redband trailers and adult-rated video-games. Only users aged 18+ can view the content. The the field is true the content is restricted to viewers aged 18+. Otherwise The field won't be present.",
    ).optional(),
    videoGameRating: z.enum(["anyone", "m15Plus", "m16Plus", "m17Plus"])
      .describe("Video game rating, if any.").optional(),
  }).describe(
    "Age restriction details related to a video. This data can only be retrieved by the video owner.",
  ).optional(),
  brandPartner: z.object({
    channelHandle: z.string().describe(
      'Optional. Input only. Channel handle (must begin with `"@"`). Set either `channelId` or `channelHandle` when linking a brand partner. This field is accepted on write requests only; responses return `channelId`.',
    ).optional(),
    channelId: z.string().describe(
      'Optional. External channel ID (must begin with `"UC"`). Set either `channelId` or `channelHandle` when linking a brand partner (only `channelId` is returned in responses). Omitting both (or omitting the `brandPartner` object from the request body) when updating the `brandPartner` part removes an existing link.',
    ).optional(),
  }).describe(
    "The `brandPartner` object contains details about the brand partner linked to the video for Creator Initiated Brand Partner Access (CI BPA). Linking a brand partner automatically sets `paidProductPlacementDetails.hasPaidProductPlacement` to `true`.",
  ).optional(),
  contentDetails: z.object({
    caption: z.enum(["true", "false"]).describe(
      "Indicates whether captions are available for the video.",
    ).optional(),
    contentRating: z.object({
      acbRating: z.enum([
        "acbUnspecified",
        "acbE",
        "acbP",
        "acbC",
        "acbG",
        "acbPg",
        "acbM",
        "acbMa15plus",
        "acbR18plus",
        "acbUnrated",
      ]).describe(
        "The video's Australian Classification Board (ACB) or Australian Communications and Media Authority (ACMA) rating. ACMA ratings are used to classify children's television programming.",
      ).optional(),
      agcomRating: z.enum([
        "agcomUnspecified",
        "agcomT",
        "agcomVm14",
        "agcomVm18",
        "agcomUnrated",
      ]).describe(
        "The video's rating from Italy's Autorità per le Garanzie nelle Comunicazioni (AGCOM).",
      ).optional(),
      anatelRating: z.enum([
        "anatelUnspecified",
        "anatelF",
        "anatelI",
        "anatelI7",
        "anatelI10",
        "anatelI12",
        "anatelR",
        "anatelA",
        "anatelUnrated",
      ]).describe(
        "The video's Anatel (Asociación Nacional de Televisión) rating for Chilean television.",
      ).optional(),
      bbfcRating: z.enum([
        "bbfcUnspecified",
        "bbfcU",
        "bbfcPg",
        "bbfc12a",
        "bbfc12",
        "bbfc15",
        "bbfc18",
        "bbfcR18",
        "bbfcUnrated",
      ]).describe(
        "The video's British Board of Film Classification (BBFC) rating.",
      ).optional(),
      bfvcRating: z.enum([
        "bfvcUnspecified",
        "bfvcG",
        "bfvcE",
        "bfvc13",
        "bfvc15",
        "bfvc18",
        "bfvc20",
        "bfvcB",
        "bfvcUnrated",
      ]).describe(
        "The video's rating from Thailand's Board of Film and Video Censors.",
      ).optional(),
      bmukkRating: z.enum([
        "bmukkUnspecified",
        "bmukkAa",
        "bmukk6",
        "bmukk8",
        "bmukk10",
        "bmukk12",
        "bmukk14",
        "bmukk16",
        "bmukkUnrated",
      ]).describe(
        "The video's rating from the Austrian Board of Media Classification (Bundesministerium für Unterricht, Kunst und Kultur).",
      ).optional(),
      catvRating: z.enum([
        "catvUnspecified",
        "catvC",
        "catvC8",
        "catvG",
        "catvPg",
        "catv14plus",
        "catv18plus",
        "catvUnrated",
        "catvE",
      ]).describe(
        "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian English-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/tools/ratings-classifications) website.",
      ).optional(),
      catvfrRating: z.enum([
        "catvfrUnspecified",
        "catvfrG",
        "catvfr8plus",
        "catvfr13plus",
        "catvfr16plus",
        "catvfr18plus",
        "catvfrUnrated",
        "catvfrE",
      ]).describe(
        "The video's rating from the Canadian Radio-Television and Telecommunications Commission (CRTC) for Canadian French-language broadcasts. For more information, see the [Canadian Broadcast Standards Council](https://www.cbsc.ca/fr/les-outils/classifications) website.",
      ).optional(),
      cbfcRating: z.enum([
        "cbfcUnspecified",
        "cbfcU",
        "cbfcUA",
        "cbfcUA7plus",
        "cbfcUA13plus",
        "cbfcUA16plus",
        "cbfcA",
        "cbfcS",
        "cbfcUnrated",
      ]).describe(
        "The video's Central Board of Film Certification (CBFC - India) rating.",
      ).optional(),
      cccRating: z.enum([
        "cccUnspecified",
        "cccTe",
        "ccc6",
        "ccc14",
        "ccc18",
        "ccc18v",
        "ccc18s",
        "cccUnrated",
      ]).describe(
        "The video's Consejo de Calificación Cinematográfica (Chile) rating.",
      ).optional(),
      cceRating: z.enum([
        "cceUnspecified",
        "cceM4",
        "cceM6",
        "cceM12",
        "cceM16",
        "cceM18",
        "cceUnrated",
        "cceM14",
      ]).describe(
        "The video's rating from Portugal's Comissão de Classificação de Espectáculos.",
      ).optional(),
      chfilmRating: z.enum([
        "chfilmUnspecified",
        "chfilm0",
        "chfilm6",
        "chfilm12",
        "chfilm16",
        "chfilm18",
        "chfilmUnrated",
      ]).describe("The video's rating in Switzerland.").optional(),
      chvrsRating: z.enum([
        "chvrsUnspecified",
        "chvrsG",
        "chvrsPg",
        "chvrs14a",
        "chvrs18a",
        "chvrsR",
        "chvrsE",
        "chvrsUnrated",
      ]).describe(
        "The video's Canadian Home Video Rating System (CHVRS) rating.",
      ).optional(),
      cicfRating: z.enum([
        "cicfUnspecified",
        "cicfE",
        "cicfKtEa",
        "cicfKntEna",
        "cicfUnrated",
      ]).describe(
        "The video's rating from the Commission de Contrôle des Films (Belgium).",
      ).optional(),
      cnaRating: z.enum([
        "cnaUnspecified",
        "cnaAp",
        "cna12",
        "cna15",
        "cna18",
        "cna18plus",
        "cnaUnrated",
      ]).describe(
        "The video's rating from Romania's CONSILIUL NATIONAL AL AUDIOVIZUALULUI (CNA).",
      ).optional(),
      cncRating: z.enum([
        "cncUnspecified",
        "cncT",
        "cnc10",
        "cnc12",
        "cnc16",
        "cnc18",
        "cncE",
        "cncInterdiction",
        "cncUnrated",
      ]).describe(
        "Rating system in France - Commission de classification cinématographique.",
      ).optional(),
      csaRating: z.enum([
        "csaUnspecified",
        "csaT",
        "csa10",
        "csa12",
        "csa16",
        "csa18",
        "csaInterdiction",
        "csaUnrated",
      ]).describe(
        "The video's rating from France's Conseil supérieur de l'audiovisuel, which rates broadcast content.",
      ).optional(),
      cscfRating: z.enum([
        "cscfUnspecified",
        "cscfAl",
        "cscfA",
        "cscf6",
        "cscf9",
        "cscf12",
        "cscf16",
        "cscf18",
        "cscfUnrated",
      ]).describe(
        "The video's rating from Luxembourg's Commission de surveillance de la classification des films (CSCF).",
      ).optional(),
      czfilmRating: z.enum([
        "czfilmUnspecified",
        "czfilmU",
        "czfilm12",
        "czfilm14",
        "czfilm18",
        "czfilmUnrated",
      ]).describe("The video's rating in the Czech Republic.").optional(),
      djctqRating: z.enum([
        "djctqUnspecified",
        "djctqL",
        "djctq10",
        "djctq12",
        "djctq14",
        "djctq16",
        "djctq18",
        "djctqEr",
        "djctqL10",
        "djctqL12",
        "djctqL14",
        "djctqL16",
        "djctqL18",
        "djctq1012",
        "djctq1014",
        "djctq1016",
        "djctq1018",
        "djctq1214",
        "djctq1216",
        "djctq1218",
        "djctq1416",
        "djctq1418",
        "djctq1618",
        "djctqUnrated",
      ]).describe(
        "The video's Departamento de Justiça, Classificação, Qualificação e Títulos (DJCTQ - Brazil) rating.",
      ).optional(),
      djctqRatingReasons: z.array(
        z.enum([
          "djctqRatingReasonUnspecified",
          "djctqViolence",
          "djctqExtremeViolence",
          "djctqSexualContent",
          "djctqNudity",
          "djctqSex",
          "djctqExplicitSex",
          "djctqDrugs",
          "djctqLegalDrugs",
          "djctqIllegalDrugs",
          "djctqInappropriateLanguage",
          "djctqCriminalActs",
          "djctqImpactingContent",
          "djctqFear",
          "djctqMedicalProcedures",
          "djctqSensitiveTopics",
          "djctqFantasyViolence",
        ]),
      ).describe(
        "Reasons that explain why the video received its DJCTQ (Brazil) rating.",
      ).optional(),
      ecbmctRating: z.enum([
        "ecbmctUnspecified",
        "ecbmctG",
        "ecbmct7a",
        "ecbmct7plus",
        "ecbmct13a",
        "ecbmct13plus",
        "ecbmct15a",
        "ecbmct15plus",
        "ecbmct18plus",
        "ecbmctUnrated",
      ]).describe(
        "Rating system in Turkey - Evaluation and Classification Board of the Ministry of Culture and Tourism.",
      ).optional(),
      eefilmRating: z.enum([
        "eefilmUnspecified",
        "eefilmPere",
        "eefilmL",
        "eefilmMs6",
        "eefilmK6",
        "eefilmMs12",
        "eefilmK12",
        "eefilmK14",
        "eefilmK16",
        "eefilmUnrated",
      ]).describe("The video's rating in Estonia.").optional(),
      egfilmRating: z.enum([
        "egfilmUnspecified",
        "egfilmGn",
        "egfilm18",
        "egfilmBn",
        "egfilmUnrated",
      ]).describe("The video's rating in Egypt.").optional(),
      eirinRating: z.enum([
        "eirinUnspecified",
        "eirinG",
        "eirinPg12",
        "eirinR15plus",
        "eirinR18plus",
        "eirinUnrated",
      ]).describe(
        "The video's Eirin (映倫) rating. Eirin is the Japanese rating system.",
      ).optional(),
      fcbmRating: z.enum([
        "fcbmUnspecified",
        "fcbmU",
        "fcbmPg13",
        "fcbmP13",
        "fcbm18",
        "fcbm18sx",
        "fcbm18pa",
        "fcbm18sg",
        "fcbm18pl",
        "fcbmUnrated",
      ]).describe("The video's rating from Malaysia's Film Censorship Board.")
        .optional(),
      fcoRating: z.enum([
        "fcoUnspecified",
        "fcoI",
        "fcoIia",
        "fcoIib",
        "fcoIi",
        "fcoIii",
        "fcoUnrated",
      ]).describe(
        "The video's rating from Hong Kong's Office for Film, Newspaper and Article Administration.",
      ).optional(),
      fmocRating: z.enum([
        "fmocUnspecified",
        "fmocU",
        "fmoc10",
        "fmoc12",
        "fmoc16",
        "fmoc18",
        "fmocE",
        "fmocUnrated",
      ]).describe(
        "Deprecated: As of November 4, 2015, use `contentDetails.contentRating.cncRating` instead. The video's Centre national du cinéma et de l'image animée (French Ministry of Culture) rating.",
      ).optional(),
      fpbRating: z.enum([
        "fpbUnspecified",
        "fpbA",
        "fpbPg",
        "fpb79Pg",
        "fpb1012Pg",
        "fpb13",
        "fpb16",
        "fpb18",
        "fpbX18",
        "fpbXx",
        "fpbUnrated",
        "fpb10",
      ]).describe(
        "The video's rating from South Africa's Film and Publication Board.",
      ).optional(),
      fpbRatingReasons: z.array(
        z.enum([
          "fpbRatingReasonUnspecified",
          "fpbBlasphemy",
          "fpbLanguage",
          "fpbNudity",
          "fpbPrejudice",
          "fpbSex",
          "fpbViolence",
          "fpbDrugs",
          "fpbSexualViolence",
          "fpbHorror",
          "fpbCriminalTechniques",
          "fpbImitativeActsTechniques",
        ]),
      ).describe(
        "Reasons that explain why the video received its FPB (South Africa) rating.",
      ).optional(),
      fskRating: z.enum([
        "fskUnspecified",
        "fsk0",
        "fsk6",
        "fsk12",
        "fsk16",
        "fsk18",
        "fskUnrated",
      ]).describe(
        "The video's Freiwillige Selbstkontrolle der Filmwirtschaft (FSK - Germany) rating.",
      ).optional(),
      grfilmRating: z.enum([
        "grfilmUnspecified",
        "grfilmK",
        "grfilmE",
        "grfilmK12",
        "grfilmK13",
        "grfilmK15",
        "grfilmK17",
        "grfilmK18",
        "grfilmUnrated",
      ]).describe("The video's rating in Greece.").optional(),
      icaaRating: z.enum([
        "icaaUnspecified",
        "icaaApta",
        "icaa7",
        "icaa12",
        "icaa13",
        "icaa16",
        "icaa18",
        "icaaX",
        "icaaUnrated",
      ]).describe(
        "The video's Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA - Spain) rating.",
      ).optional(),
      ifcoRating: z.enum([
        "ifcoUnspecified",
        "ifcoG",
        "ifcoPg",
        "ifco12",
        "ifco12a",
        "ifco15",
        "ifco15a",
        "ifco16",
        "ifco18",
        "ifcoUnrated",
      ]).describe(
        "The video's Irish Film Classification Office (IFCO - Ireland) rating. See the [IFCO](https://www.ifco.ie/) website for more information.",
      ).optional(),
      ilfilmRating: z.enum([
        "ilfilmUnspecified",
        "ilfilmAa",
        "ilfilm12",
        "ilfilm14",
        "ilfilm16",
        "ilfilm18",
        "ilfilmUnrated",
      ]).describe("The video's rating in Israel.").optional(),
      incaaRating: z.enum([
        "incaaUnspecified",
        "incaaAtp",
        "incaaSam13",
        "incaaSam16",
        "incaaSam18",
        "incaaC",
        "incaaUnrated",
      ]).describe(
        "The video's INCAA (Instituto Nacional de Cine y Artes Audiovisuales - Argentina) rating.",
      ).optional(),
      kfcbRating: z.enum([
        "kfcbUnspecified",
        "kfcbG",
        "kfcbPg",
        "kfcb16plus",
        "kfcbR",
        "kfcbUnrated",
      ]).describe(
        "The video's rating from the Kenya Film Classification Board.",
      ).optional(),
      kijkwijzerRating: z.enum([
        "kijkwijzerUnspecified",
        "kijkwijzerAl",
        "kijkwijzer6",
        "kijkwijzer9",
        "kijkwijzer12",
        "kijkwijzer16",
        "kijkwijzer18",
        "kijkwijzerUnrated",
      ]).describe(
        "The video's NICAM/Kijkwijzer rating from the Nederlands Instituut voor de Classificatie van Audiovisuele Media (Netherlands).",
      ).optional(),
      kmrbRating: z.enum([
        "kmrbUnspecified",
        "kmrbAll",
        "kmrb12plus",
        "kmrb15plus",
        "kmrbTeenr",
        "kmrbR",
        "kmrbUnrated",
      ]).describe(
        "The video's Korea Media Rating Board (영상물등급위원회) rating. The KMRB rates videos in South Korea.",
      ).optional(),
      lsfRating: z.enum([
        "lsfUnspecified",
        "lsfSu",
        "lsfA",
        "lsfBo",
        "lsf13",
        "lsfR",
        "lsf17",
        "lsfD",
        "lsf21",
        "lsfUnrated",
      ]).describe("The video's rating from Indonesia's Lembaga Sensor Film.")
        .optional(),
      mccaaRating: z.enum([
        "mccaaUnspecified",
        "mccaaU",
        "mccaaPg",
        "mccaa12a",
        "mccaa12",
        "mccaa14",
        "mccaa15",
        "mccaa16",
        "mccaa18",
        "mccaaUnrated",
      ]).describe(
        "The video's rating from Malta's Film Age-Classification Board.",
      ).optional(),
      mccypRating: z.enum([
        "mccypUnspecified",
        "mccypA",
        "mccyp7",
        "mccyp11",
        "mccyp15",
        "mccypUnrated",
      ]).describe(
        "The video's rating from the Danish Film Institute's (Det Danske Filminstitut) Media Council for Children and Young People.",
      ).optional(),
      mcstRating: z.enum([
        "mcstUnspecified",
        "mcstP",
        "mcst0",
        "mcstC13",
        "mcstC16",
        "mcst16plus",
        "mcstC18",
        "mcstGPg",
        "mcstUnrated",
      ]).describe("The video's rating system for Vietnam - MCST.").optional(),
      mdaRating: z.enum([
        "mdaUnspecified",
        "mdaG",
        "mdaPg",
        "mdaPg13",
        "mdaNc16",
        "mdaM18",
        "mdaR21",
        "mdaUnrated",
      ]).describe(
        "The video's rating from Singapore's Media Development Authority (MDA) and, specifically, its Board of Film Censors (BFC).",
      ).optional(),
      medietilsynetRating: z.enum([
        "medietilsynetUnspecified",
        "medietilsynetA",
        "medietilsynet6",
        "medietilsynet7",
        "medietilsynet9",
        "medietilsynet11",
        "medietilsynet12",
        "medietilsynet15",
        "medietilsynet18",
        "medietilsynetUnrated",
      ]).describe(
        "The video's rating from Medietilsynet, the Norwegian Media Authority.",
      ).optional(),
      mekuRating: z.enum([
        "mekuUnspecified",
        "mekuS",
        "meku7",
        "meku12",
        "meku16",
        "meku18",
        "mekuUnrated",
      ]).describe(
        "The video's rating from Finland's Kansallinen Audiovisuaalinen Instituutti (National Audiovisual Institute).",
      ).optional(),
      menaMpaaRating: z.enum([
        "menaMpaaUnspecified",
        "menaMpaaG",
        "menaMpaaPg",
        "menaMpaaPg13",
        "menaMpaaR",
        "menaMpaaUnrated",
      ]).describe("The rating system for MENA countries, a clone of MPAA.")
        .optional(),
      mibacRating: z.enum([
        "mibacUnspecified",
        "mibacT",
        "mibacVap",
        "mibacVm6",
        "mibacVm12",
        "mibacVm14",
        "mibacVm16",
        "mibacVm18",
        "mibacUnrated",
      ]).describe(
        "The video's rating from the Ministero dei Beni e delle Attività Culturali e del Turismo (Italy).",
      ).optional(),
      mocRating: z.enum([
        "mocUnspecified",
        "mocE",
        "mocT",
        "moc7",
        "moc12",
        "moc15",
        "moc18",
        "mocX",
        "mocBanned",
        "mocUnrated",
      ]).describe("The video's Ministerio de Cultura (Colombia) rating.")
        .optional(),
      moctwRating: z.enum([
        "moctwUnspecified",
        "moctwG",
        "moctwP",
        "moctwPg",
        "moctwR",
        "moctwUnrated",
        "moctwR12",
        "moctwR15",
      ]).describe(
        "The video's rating from Taiwan's Ministry of Culture (文化部).",
      ).optional(),
      mpaaRating: z.enum([
        "mpaaUnspecified",
        "mpaaG",
        "mpaaPg",
        "mpaaPg13",
        "mpaaR",
        "mpaaNc17",
        "mpaaX",
        "mpaaUnrated",
      ]).describe(
        "The video's Motion Picture Association of America (MPAA) rating.",
      ).optional(),
      mpaatRating: z.enum(["mpaatUnspecified", "mpaatGb", "mpaatRb"]).describe(
        "The rating system for trailer, DVD, and Ad in the US. See [US MPAAT Ratings](https://movielabs.com/md/ratings/v2.3/html/US_MPAAT_Ratings.html).",
      ).optional(),
      mtrcbRating: z.enum([
        "mtrcbUnspecified",
        "mtrcbG",
        "mtrcbPg",
        "mtrcbR13",
        "mtrcbR16",
        "mtrcbR18",
        "mtrcbX",
        "mtrcbUnrated",
      ]).describe(
        "The video's rating from the Movie and Television Review and Classification Board (Philippines).",
      ).optional(),
      nbcRating: z.enum([
        "nbcUnspecified",
        "nbcG",
        "nbcPg",
        "nbc12plus",
        "nbc15plus",
        "nbc18plus",
        "nbc18plusr",
        "nbcPu",
        "nbcUnrated",
      ]).describe(
        "The video's rating from the Maldives National Bureau of Classification.",
      ).optional(),
      nbcplRating: z.enum([
        "nbcplUnspecified",
        "nbcplI",
        "nbcplIi",
        "nbcplIii",
        "nbcplIv",
        "nbcpl18plus",
        "nbcplUnrated",
      ]).describe("The video's rating in Poland.").optional(),
      nfrcRating: z.enum([
        "nfrcUnspecified",
        "nfrcA",
        "nfrcB",
        "nfrcC",
        "nfrcD",
        "nfrcX",
        "nfrcUnrated",
      ]).describe(
        "The video's rating from the [Bulgarian National Film Center](https://www.nfc.bg/).",
      ).optional(),
      nfvcbRating: z.enum([
        "nfvcbUnspecified",
        "nfvcbG",
        "nfvcbPg",
        "nfvcb12",
        "nfvcb12a",
        "nfvcb15",
        "nfvcb18",
        "nfvcbRe",
        "nfvcbUnrated",
      ]).describe(
        "The video's rating from Nigeria's National Film and Video Censors Board.",
      ).optional(),
      nkclvRating: z.enum([
        "nkclvUnspecified",
        "nkclvU",
        "nkclv7plus",
        "nkclv12plus",
        "nkclv16plus",
        "nkclv18plus",
        "nkclvUnrated",
      ]).describe(
        "The video's rating from the Nacionālais Kino centrs (National Film Centre of Latvia).",
      ).optional(),
      nmcRating: z.enum([
        "nmcUnspecified",
        "nmcG",
        "nmcPg",
        "nmcPg13",
        "nmcPg15",
        "nmc15plus",
        "nmc18plus",
        "nmc18tc",
        "nmcUnrated",
      ]).describe(
        "The National Media Council ratings system for United Arab Emirates.",
      ).optional(),
      oflcRating: z.enum([
        "oflcUnspecified",
        "oflcG",
        "oflcPg",
        "oflcM",
        "oflcR13",
        "oflcR15",
        "oflcR16",
        "oflcR18",
        "oflcUnrated",
        "oflcRp13",
        "oflcRp16",
        "oflcRp18",
      ]).describe(
        "The video's Office of Film and Literature Classification (OFLC - New Zealand) rating.",
      ).optional(),
      pefilmRating: z.enum([
        "pefilmUnspecified",
        "pefilmPt",
        "pefilmPg",
        "pefilm14",
        "pefilm18",
        "pefilmUnrated",
      ]).describe("The video's rating in Peru.").optional(),
      rcnofRating: z.enum([
        "rcnofUnspecified",
        "rcnofI",
        "rcnofIi",
        "rcnofIii",
        "rcnofIv",
        "rcnofV",
        "rcnofVi",
        "rcnofUnrated",
      ]).describe(
        "The video's rating from the Hungarian Nemzeti Filmiroda, the Rating Committee of the National Office of Film.",
      ).optional(),
      resorteviolenciaRating: z.enum([
        "resorteviolenciaUnspecified",
        "resorteviolenciaA",
        "resorteviolenciaB",
        "resorteviolenciaC",
        "resorteviolenciaD",
        "resorteviolenciaE",
        "resorteviolenciaUnrated",
      ]).describe("The video's rating in Venezuela.").optional(),
      rtcRating: z.enum([
        "rtcUnspecified",
        "rtcAa",
        "rtcA",
        "rtcB",
        "rtcB15",
        "rtcC",
        "rtcD",
        "rtcUnrated",
      ]).describe(
        "The video's General Directorate of Radio, Television and Cinematography (Mexico) rating.",
      ).optional(),
      rteRating: z.enum([
        "rteUnspecified",
        "rteGa",
        "rteCh",
        "rtePs",
        "rteMa",
        "rteUnrated",
      ]).describe("The video's rating from Ireland's Raidió Teilifís Éireann.")
        .optional(),
      russiaRating: z.enum([
        "russiaUnspecified",
        "russia0",
        "russia6",
        "russia12",
        "russia16",
        "russia18",
        "russiaUnrated",
      ]).describe(
        "The video's National Film Registry of the Russian Federation (MKRF - Russia) rating.",
      ).optional(),
      skfilmRating: z.enum([
        "skfilmUnspecified",
        "skfilmG",
        "skfilmP2",
        "skfilmP5",
        "skfilmP8",
        "skfilmUnrated",
      ]).describe("The video's rating in Slovakia.").optional(),
      smaisRating: z.enum([
        "smaisUnspecified",
        "smaisL",
        "smais7",
        "smais12",
        "smais14",
        "smais16",
        "smais18",
        "smaisUnrated",
      ]).describe("The video's rating in Iceland.").optional(),
      smsaRating: z.enum([
        "smsaUnspecified",
        "smsaA",
        "smsa7",
        "smsa11",
        "smsa15",
        "smsaUnrated",
      ]).describe(
        "The video's rating from Statens medieråd (Sweden's National Media Council).",
      ).optional(),
      tvpgRating: z.enum([
        "tvpgUnspecified",
        "tvpgY",
        "tvpgY7",
        "tvpgY7Fv",
        "tvpgG",
        "tvpgPg",
        "pg14",
        "tvpgMa",
        "tvpgUnrated",
      ]).describe("The video's TV Parental Guidelines (TVPG) rating.")
        .optional(),
      ytRating: z.enum(["ytUnspecified", "ytAgeRestricted"]).describe(
        "A rating that YouTube uses to identify age-restricted content.",
      ).optional(),
    }).describe(
      "Specifies the ratings that the video received under various rating schemes.",
    ).optional(),
    countryRestriction: z.object({
      allowed: z.boolean().describe(
        "The value of allowed indicates whether the access to the policy is allowed or denied by default.",
      ).optional(),
      exception: z.array(z.string()).describe(
        "A list of region codes that identify countries where the default policy do not apply.",
      ).optional(),
    }).describe(
      "The `countryRestriction` object contains information about the countries where a video is (or is not) viewable.",
    ).optional(),
    definition: z.enum(["sd", "hd"]).describe(
      "Indicates whether the video is available in high definition (`hd`) or only in standard definition (`sd`).",
    ).optional(),
    dimension: z.string().describe(
      "Indicates whether the video is available in 3D or in 2D. Valid values are `2d` and `3d`.",
    ).optional(),
    duration: z.string().describe(
      "The length of the video. The value is an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601#Durations) duration. For a video at least one minute long and less than one hour long, the duration is formatted as `PT#M#S` (`PT` indicates a period of time, and `M` and `S` specify minutes and seconds; for example, `PT15M51S`). For videos at least one hour long, the format is `PT#H#M#S`. For videos at least one day long, the format is `P#DT#H#M#S` (or `P#D` for exact whole days). Live broadcasts with zero duration return `P0D`, and upcoming or active live premieres omit this property. The returned duration might differ slightly (for example, by 1 second) from the actual playback duration due to transcoding and encoding differences.",
    ).optional(),
    hasCustomThumbnail: z.boolean().describe(
      "Indicates whether the video uploader has provided a custom thumbnail image for the video. This property is only visible to the video uploader.",
    ).optional(),
    licensedContent: z.boolean().describe(
      "Indicates whether the video represents licensed content, meaning that the content was uploaded to a channel linked to a YouTube content partner and then claimed by that partner.",
    ).optional(),
    projection: z.enum(["rectangular", "360"]).describe(
      "Specifies the projection format of the video.",
    ).optional(),
    regionRestriction: z.object({
      allowed: z.array(z.string()).describe(
        "A list of region codes that identify countries where the video is viewable. If this property is present and a country is not listed in its value, then the video is blocked from appearing in that country. If this property is present and contains an empty list, the video is blocked in all countries.",
      ).optional(),
      blocked: z.array(z.string()).describe(
        "A list of region codes that identify countries where the video is blocked. If this property is present and a country is not listed in its value, then the video is viewable in that country. If this property is present and contains an empty list, the video is viewable in all countries.",
      ).optional(),
    }).describe(
      "The `regionRestriction` object contains information about the countries where a video is (or is not) viewable. The object contains either `contentDetails.regionRestriction.allowed` or `contentDetails.regionRestriction.blocked`.",
    ).optional(),
  }).describe(
    "The `contentDetails` object contains information about the video content, including the length of the video and an indication of whether captions are available for the video.",
  ).optional(),
  fileDetails: z.object({
    audioStreams: z.array(z.object({
      bitrateBps: z.string().describe(
        "The audio stream's bitrate, in bits per second.",
      ).optional(),
      channelCount: z.number().int().describe(
        "The number of audio channels that the stream contains.",
      ).optional(),
      codec: z.string().describe("The audio codec that the stream uses.")
        .optional(),
      vendor: z.string().describe(
        "A value that uniquely identifies an audio vendor. Typically, the value is a four-letter vendor code.",
      ).optional(),
    })).describe(
      "A list of audio streams contained in the uploaded video file. Each item in the list contains detailed metadata about an audio stream.",
    ).optional(),
    bitrateBps: z.string().describe(
      "The uploaded video file's combined (video and audio) bitrate in bits per second.",
    ).optional(),
    container: z.string().describe(
      "The uploaded video file's container format.",
    ).optional(),
    creationTime: z.string().describe(
      "The date and time when the uploaded video file was created. The value is specified in [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format. The following ISO 8601 formats are supported: * Date only: `YYYY-MM-DD` * Naive time: `YYYY-MM-DDTHH:MM:SS` * Time with timezone: `YYYY-MM-DDTHH:MM:SS+HH:MM`",
    ).optional(),
    durationMs: z.string().describe(
      "The length of the uploaded video in milliseconds.",
    ).optional(),
    fileName: z.string().describe(
      "The uploaded file's name. This field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    fileSize: z.string().describe(
      "The uploaded file's size in bytes. This field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    fileType: z.enum([
      "video",
      "audio",
      "image",
      "archive",
      "document",
      "project",
      "other",
    ]).describe(
      "The uploaded file's type as detected by YouTube's video processing engine. YouTube only processes video files, though this field is present whether a video file or another type of file was uploaded.",
    ).optional(),
    videoStreams: z.array(z.object({
      aspectRatio: z.number().describe(
        "The video content's display aspect ratio, which specifies the aspect ratio in which the video should be displayed.",
      ).optional(),
      bitrateBps: z.string().describe(
        "The video stream's bitrate, in bits per second.",
      ).optional(),
      codec: z.string().describe("The video codec that the stream uses.")
        .optional(),
      frameRateFps: z.number().describe(
        "The video stream's frame rate, in frames per second.",
      ).optional(),
      heightPixels: z.number().int().describe(
        "The encoded video content's height in pixels.",
      ).optional(),
      rotation: z.enum([
        "none",
        "clockwise",
        "upsideDown",
        "counterClockwise",
        "other",
      ]).describe(
        "The amount that YouTube needs to rotate the original source content to properly display the video.",
      ).optional(),
      vendor: z.string().describe(
        "A value that uniquely identifies a video vendor. Typically, the value is a four-letter vendor code.",
      ).optional(),
      widthPixels: z.number().int().describe(
        "The encoded video content's width in pixels. You can calculate the video's encoding aspect ratio as `widthPixels` / `heightPixels`.",
      ).optional(),
    })).describe(
      "A list of video streams contained in the uploaded video file. Each item in the list contains detailed metadata about a video stream.",
    ).optional(),
  }).describe(
    "The `fileDetails` object encapsulates information about the video file that was uploaded to YouTube, including the file's resolution, duration, audio and video codecs, stream bitrates, and more. This data can only be retrieved by the video owner. Full file details are returned only when `processingDetails.fileDetailsAvailability` is `available` (basic fields such as `fileName` and `fileSize` can still appear from upload metadata).",
  ).optional(),
  id: z.string().describe(
    "The ID that YouTube uses to uniquely identify the video.",
  ).optional(),
  liveStreamingDetails: z.object({
    activeLiveChatId: z.string().describe(
      "The ID of the active live chat attached to this video. This field is populated only if the video is an active live broadcast with live chat enabled. Once the broadcast transitions to complete, this field is removed and the live chat closes. For persistent broadcasts, the live chat ID is no longer tied to this video, and instead moves to the new video displayed on the persistent page.",
    ).optional(),
    actualEndTime: z.string().describe(
      "The time that the broadcast actually ended. This value will not be available until the broadcast is over.",
    ).optional(),
    actualStartTime: z.string().describe(
      "The time that the broadcast actually started. This value will not be available until the broadcast begins.",
    ).optional(),
    concurrentViewers: z.string().describe(
      "The number of viewers watching the broadcast at the time of the request. This count includes co-viewers when multiple people watch together on a television screen. The property and its value are present if the broadcast has active viewers and the broadcast owner hasn't hidden the viewcount for the video. YouTube stops tracking concurrent viewers when a broadcast ends, so this property isn't present for archived videos of completed broadcasts. The concurrent viewer counts that the YouTube Data API returns might differ from the processed, despammed concurrent viewer counts available through YouTube Analytics. Learn more about live streaming metrics in the [YouTube Help Center](https://support.google.com/youtube/answer/2853833).",
    ).optional(),
    scheduledEndTime: z.string().describe(
      "The time that the broadcast is scheduled to end. If the value is empty or the property is not present, then the broadcast is scheduled to continue indefinitely.",
    ).optional(),
    scheduledStartTime: z.string().describe(
      "The time that the broadcast is scheduled to begin.",
    ).optional(),
  }).describe(
    "The `liveStreamingDetails` object contains metadata about a live video broadcast. The object is only present in a `video` resource if the video is an upcoming, live, or completed live broadcast.",
  ).optional(),
  localizations: z.record(
    z.string(),
    z.object({
      description: z.string().describe(
        "Localized version of the video's description.",
      ).optional(),
      title: z.string().describe("Localized version of the video's title.")
        .optional(),
    }),
  ).describe(
    "The `localizations` object contains localized versions of the basic details about the video, such as its title and description. Each key is a [BCP-47](https://tools.ietf.org/html/bcp47) language code, and its value contains localized `title` and `description` properties. Setting non-empty `localizations` requires `snippet.defaultLanguage` (or an existing default language on update). On update, a non-empty `localizations` map replaces existing non-default localizations.",
  ).optional(),
  monetizationDetails: z.object({
    access: z.object({
      allowed: z.boolean().describe(
        "The value of allowed indicates whether the access to the policy is allowed or denied by default.",
      ).optional(),
      exception: z.array(z.string()).describe(
        "A list of region codes that identify countries where the default policy do not apply.",
      ).optional(),
    }).describe(
      "The value of access indicates whether the video can be monetized or not.",
    ).optional(),
  }).describe(
    "The `monetizationDetails` object encapsulates information about the monetization status of the video.",
  ).optional(),
  paidProductPlacementDetails: z.object({
    hasPaidProductPlacement: z.boolean().describe(
      "Set to `true` if the content uses paid product placement. Set to `false` if the content doesn't use paid product placement. Omitting the `paidProductPlacementDetails` object leaves the declaration unset on `videos.insert` and unchanged on `videos.update`; sending `paidProductPlacementDetails` without this property sets the declaration to `false`. Linking a `brandPartner` on insert or update automatically sets this property to `true`.",
    ).optional(),
  }).describe(
    "The `paidProductPlacementDetails` object contains information about paid product placement in the video.",
  ).optional(),
  player: z.object({
    embedHeight: z.string().describe(
      "The height of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.",
    ).optional(),
    embedHtml: z.string().describe(
      "An `` tag that embeds a player that plays the video. * If the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list), the embedded player scales proportionally to fit within those dimensions. * If the video's aspect ratio is unknown, the embedded player defaults to a 4:3 format.",
    ).optional(),
    embedWidth: z.string().describe(
      "The width of the embedded player returned in `player.embedHtml`. Returned only if the request specifies [`maxHeight`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_height) or [`maxWidth`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list#body.QUERY_PARAMETERS.max_width) in [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) and the video's aspect ratio is known.",
    ).optional(),
  }).describe(
    "The `player` object contains information that you would use to play the video in an embedded player.",
  ).optional(),
  processingDetails: z.object({
    editorSuggestionsAvailability: z.string().describe(
      "Indicates whether video editing suggestions, which might improve video quality or the playback experience, are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    fileDetailsAvailability: z.string().describe(
      "Indicates whether file details are available for the uploaded video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve a video's file details by requesting the `fileDetails` part in your `videos.list` request.",
    ).optional(),
    processingFailureReason: z.enum([
      "uploadFailed",
      "transcodeFailed",
      "streamingFailed",
      "other",
    ]).describe(
      "The reason that YouTube failed to process the video. This property has a value only if the `processingStatus` property's value is `failed`.",
    ).optional(),
    processingIssuesAvailability: z.string().describe(
      "Indicates whether the video processing engine has generated suggestions that might improve YouTube's ability to process the video, warnings that explain video processing problems, or errors that cause video processing problems. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    processingProgress: z.object({
      partsProcessed: z.string().describe(
        "The number of parts of the video that YouTube has already processed. You can estimate the percentage of the video that YouTube has already processed by calculating `100 * partsProcessed / partsTotal`. Since the estimated number of parts could increase without a corresponding increase in the number of parts that have already been processed, the calculated progress could periodically decrease while YouTube processes a video.",
      ).optional(),
      partsTotal: z.string().describe(
        "An estimate of the total number of parts that need to be processed for the video. The number may be updated with more precise estimates while YouTube processes the video.",
      ).optional(),
      timeLeftMs: z.string().describe(
        "An estimate of the amount of time, in milliseconds, that YouTube needs to finish processing the video.",
      ).optional(),
    }).describe(
      "The `processingProgress` object contains information about the progress YouTube has made in processing the video. The values are relevant only if the video's processing status is `processing`.",
    ).optional(),
    processingStatus: z.enum([
      "processing",
      "succeeded",
      "failed",
      "terminated",
    ]).describe(
      "The video's processing status. This value indicates whether YouTube was able to process the video or if the video is still being processed.",
    ).optional(),
    tagSuggestionsAvailability: z.string().describe(
      "Indicates whether keyword (tag) suggestions are available for the video. Valid values are `available` and `inProgress` (omitted if `processingStatus` is `terminated`). Tags can be added to a video's metadata to make it easier for other users to find the video. You can retrieve these suggestions by requesting the `suggestions` part in your `videos.list` request.",
    ).optional(),
    thumbnailsAvailability: z.string().describe(
      "Indicates whether thumbnail images have been generated for the video. Valid values are `available`, `inProgress`, and `notAvailable`.",
    ).optional(),
  }).describe(
    "The `processingDetails` object encapsulates information about YouTube's progress in processing the uploaded video file. The properties in the object identify the processing status and an estimate of the time remaining until YouTube finishes processing the video. This part also indicates whether different types of data or content, such as file details or thumbnail images, are available for the video. The `processingProgress` object is designed to be polled so that the video uploader can track the progress that YouTube has made in processing the uploaded video file. This data can only be retrieved by the video owner.",
  ).optional(),
  projectDetails: z.object({}).describe(
    "Deprecated: This part is never populated. The `projectDetails` object contains information about the project specific video metadata.",
  ).optional(),
  recordingDetails: z.object({
    location: z.object({
      altitude: z.number().describe(
        "Altitude above the reference ellipsoid, in meters.",
      ).optional(),
      latitude: z.number().describe("Latitude in degrees.").optional(),
      longitude: z.number().describe("Longitude in degrees.").optional(),
    }).describe(
      "Deprecated: Effective June 1, 2017 (`latitude` and `longitude`) and July 9, 2018 (`altitude`). See the [June 1, 2017](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) and [July 9, 2018](https://developers.google.com/youtube/data/revision_history#release_notes_07_09_2018) deprecation announcements for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy coordinates (with `altitude` set to `0`) can still appear in `videos.list` responses. The geolocation information associated with the video.",
    ).optional(),
    locationDescription: z.string().describe(
      "Deprecated: Effective June 1, 2017. See the [deprecation announcement](https://developers.google.com/youtube/data/revision_history#release_notes_06_01_2017) for details. This field is cleared on `videos.insert` and `videos.update` requests, though legacy values can still appear in `videos.list` responses. The text description of the location where the video was recorded.",
    ).optional(),
    recordingDate: z.string().describe(
      "The date and time when the video was recorded.",
    ).optional(),
  }).describe(
    "The `recordingDetails` object encapsulates information about the location, date, and address where the video was recorded.",
  ).optional(),
  snippet: z.object({
    categoryId: z.string().describe(
      "The YouTube [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories/list) associated with the video. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.",
    ).optional(),
    channelId: z.string().describe(
      "Output only. The ID that YouTube uses to uniquely identify the channel that the video was uploaded to. This value can change over time, such as when a video is reassigned to a different channel (for example, a topic channel or artist channel).",
    ).optional(),
    channelTitle: z.string().describe(
      "Output only. Channel title for the channel that the video belongs to.",
    ).optional(),
    defaultAudioLanguage: z.string().describe(
      "The language spoken in the video's default audio track.",
    ).optional(),
    defaultLanguage: z.string().describe(
      "The language of the text in the `video` resource's `snippet.title` and `snippet.description` properties. This property is required when setting `localizations` on insert, or on update if the video doesn't already have a default language.",
    ).optional(),
    description: z.string().describe(
      "The video's description. The value has a maximum length of 5,000 characters and can contain any valid UTF-8 characters except ``. For URLs in the description to render as clickable links in YouTube UIs, the channel must meet platform-level requirements, such as channel verification or having Advanced Features enabled. You can create video chapters by including formatted timestamps (starting at `00:00`) in the description text.",
    ).optional(),
    liveBroadcastContent: z.enum(["none", "upcoming", "live", "completed"])
      .describe(
        "Output only. Indicates if the video is an upcoming or active live broadcast, or `none` if the video is not an upcoming or active live broadcast. For `video` resources, valid returned values are `live`, `none`, and `upcoming` (`completed` is not returned).",
      ).optional(),
    localized: z.object({
      description: z.string().describe(
        "Localized version of the video's description.",
      ).optional(),
      title: z.string().describe("Localized version of the video's title.")
        .optional(),
    }).describe(
      "Output only. Localized snippet selected with the `hl` parameter, containing either a localized title and description or the default-language metadata. Localized text is returned if the `videos.list` request specifies a supported `hl` value and localization is available in that language. Otherwise, default-language metadata is returned. Use the `localizations` object to add, update, or delete localized metadata.",
    ).optional(),
    publishedAt: z.string().describe(
      "The date and time when the video was uploaded.",
    ).optional(),
    tags: z.array(z.string()).describe(
      "A list of keyword tags associated with the video. Tags can contain spaces. The value has a maximum total length of 500 characters, checked before filtering (each single-space separator between tags counts toward the limit, and tags containing spaces count as wrapped in quotation marks, adding 2 characters). Within the 500-character total limit, tags longer than 100 characters, single-character ASCII or Latin-1 tags, and duplicates are silently dropped without returning an error.",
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
      "Output only. A map of thumbnail images associated with the video. For each object in the map, the key is the name of the thumbnail image, and the value is an object that contains other information about the thumbnail.",
    ).optional(),
    title: z.string().describe(
      "The video's title. The value has a maximum length of 100 characters and can contain any valid UTF-8 characters except ``. You must set a value for this property if you call [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) and are updating the `snippet` part of a `video` resource.",
    ).optional(),
  }).describe(
    "The `snippet` object contains basic details about the video, such as its title, description, and category.",
  ).optional(),
  statistics: z.object({
    commentCount: z.string().describe("The number of comments for the video.")
      .optional(),
    dislikeCount: z.string().describe(
      "The number of users who have indicated that they disliked the video by giving it a negative rating. The `statistics.dislikeCount` property was made private as of December 13, 2021. This property is included in an API response only if the API request is authenticated by the video owner. See the [revision history](https://developers.google.com/youtube/data/revision_history#release_notes_12_15_2021) for details.",
    ).optional(),
    favoriteCount: z.string().describe(
      "Deprecated: Effective August 28, 2015, the property value is always `0`.",
    ).optional(),
    likeCount: z.string().describe(
      "The number of users who have indicated that they liked the video by giving it a positive rating.",
    ).optional(),
    viewCount: z.string().describe(
      "The number of times the video has been viewed. For all video formats (long-form, Live, and Shorts), `viewCount` counts views the moment a video begins to play (includes autoplay, hold the pointer over, and click/tap to play). For all video formats (long-form, Live, and Shorts), `viewCount` includes co-views when multiple people watch together on a television screen.",
    ).optional(),
  }).describe("The `statistics` object contains statistics about the video.")
    .optional(),
  status: z.object({
    containsSyntheticMedia: z.boolean().describe(
      "In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to disclose that a video contains realistic **Altered or Synthetic** (A/S) content (echoed in write responses, not returned by [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list)). Learn more about [YouTube policies related to A/S content](https://blog.youtube/inside-youtube/our-approach-to-responsible-ai-innovation/). Examples of A/S content include videos that: * Make a real person appear to say or do something they didn't actually say or do * Alter footage of a real event or place * Generate a realistic-looking scene that did not actually occur",
    ).optional(),
    embeddable: z.boolean().describe(
      "Indicates if the video can be embedded on another website. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Even if uploader settings allow embedding, videos can still be blocked from playback in embedded players due to platform policies or third-party claims (such as Content ID).",
    ).optional(),
    failureReason: z.enum([
      "conversion",
      "invalidFile",
      "emptyFile",
      "tooSmall",
      "codec",
      "uploadAborted",
    ]).describe(
      "Output only. This value explains why a video failed to upload. This property is only present if the `uploadStatus` property indicates that the upload failed.",
    ).optional(),
    license: z.enum(["youtube", "creativeCommon"]).describe(
      "The video's license.",
    ).optional(),
    madeForKids: z.boolean().describe(
      'Output only. Indicates whether the video is designated as child-directed ("made for kids"). For example, this status can reflect `selfDeclaredMadeForKids`. See the [YouTube Help Center](https://support.google.com/youtube/answer/9527654) for details on setting audience designations.',
    ).optional(),
    privacyStatus: z.enum(["public", "unlisted", "private"]).describe(
      "The video's privacy status. In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) request, if you don't specify a value for this property, the uploaded video's privacy status defaults to `public`. Videos uploaded from unverified API projects are not restricted to private viewing mode.",
    ).optional(),
    publicStatsViewable: z.boolean().describe(
      "Indicates if the extended video statistics on the watch page can be viewed by everyone. Defaults to `true` on upload; if omitted in a `videos.update` request with `part` including `status`, resets to `false`. Statistics such as view counts and ratings remain publicly visible even if this property is set to `false`.",
    ).optional(),
    publishAt: z.string().describe(
      "The date and time when the video is scheduled to publish. It can be set only if the privacy status of the video is private..",
    ).optional(),
    rejectionReason: z.enum([
      "copyright",
      "inappropriate",
      "duplicate",
      "termsOfUse",
      "uploaderAccountSuspended",
      "length",
      "claim",
      "uploaderAccountClosed",
      "trademark",
      "legal",
    ]).describe(
      "Output only. This value explains why YouTube rejected an uploaded video. This property is only present if the `uploadStatus` property indicates that the upload was rejected.",
    ).optional(),
    selfDeclaredMadeForKids: z.boolean().describe(
      "In a [`videos.insert`](https://developers.google.com/youtube/data/reference/rest/v3/videos/insert) or [`videos.update`](https://developers.google.com/youtube/data/reference/rest/v3/videos/update) request, allows the channel owner to designate the video as child-directed. In a [`videos.list`](https://developers.google.com/youtube/data/reference/rest/v3/videos/list) request, this property is returned only if the channel owner authorized the request.",
    ).optional(),
    uploadStatus: z.enum([
      "uploaded",
      "processed",
      "failed",
      "rejected",
      "deleted",
    ]).describe("Output only. The status of the uploaded video.").optional(),
  }).describe(
    "The `status` object contains information about the video's uploading, processing, and privacy statuses.",
  ).optional(),
  suggestions: z.object({
    editorSuggestions: z.array(
      z.enum([
        "videoAutoLevels",
        "videoStabilize",
        "videoCrop",
        "audioQuietAudioSwap",
      ]),
    ).describe(
      "A list of video editing operations that might improve the video quality or playback experience of the uploaded video.",
    ).optional(),
    processingErrors: z.array(
      z.enum([
        "audioFile",
        "imageFile",
        "projectFile",
        "notAVideoFile",
        "docFile",
        "archiveFile",
        "unsupportedSpatialAudioLayout",
      ]),
    ).describe(
      "A list of errors that will prevent YouTube from successfully processing the uploaded video. These errors indicate that, regardless of the video's `processingDetails.processingStatus` value, that status will almost certainly become `failed`.",
    ).optional(),
    processingHints: z.array(
      z.enum([
        "nonStreamableMov",
        "sendBestQualityVideo",
        "sphericalVideo",
        "spatialAudio",
        "vrVideo",
        "hdrVideo",
      ]),
    ).describe(
      "A list of suggestions that may improve YouTube's ability to process the video.",
    ).optional(),
    processingWarnings: z.array(
      z.enum([
        "unknownContainer",
        "unknownVideoCodec",
        "unknownAudioCodec",
        "inconsistentResolution",
        "hasEditlist",
        "problematicVideoCodec",
        "problematicAudioCodec",
        "unsupportedVrStereoMode",
        "unsupportedSphericalProjectionType",
        "unsupportedHdrPixelFormat",
        "unsupportedHdrColorMetadata",
        "problematicHdrLookupTable",
      ]),
    ).describe(
      "A list of reasons why YouTube might have difficulty transcoding the uploaded video or that might result in an erroneous transcoding. These warnings are generated before YouTube processes the uploaded video file, and identify issues that don't necessarily indicate that video processing will fail, though they might cause problems such as sync issues, video artifacts, or a missing audio track.",
    ).optional(),
    tagSuggestions: z.array(z.object({
      categoryRestricts: z.array(z.string()).describe(
        "A set of category name strings (such as `MUSIC` or `GAMING`) for which the tag is relevant. You can use this information to display appropriate tag suggestions based on the video category that the video uploader associates with the video. By default, tag suggestions are relevant for all categories if there are no restricts defined for the keyword.",
      ).optional(),
      tag: z.string().describe("The keyword tag suggested for the video.")
        .optional(),
    })).describe(
      "A list of keyword tags that could be added to the video's metadata to increase the likelihood that users will locate your video when searching or browsing on YouTube.",
    ).optional(),
  }).describe(
    "The `suggestions` object encapsulates suggestions that identify opportunities to improve the video quality or the metadata for the uploaded video. This data can only be retrieved by the video owner. The `suggestions` object is returned when processing issues, tag suggestions, or editor suggestions are available (`processingDetails.processingIssuesAvailability`, `processingDetails.tagSuggestionsAvailability`, or `processingDetails.editorSuggestionsAvailability` is `available`).",
  ).optional(),
  topicDetails: z.object({
    relevantTopicIds: z.array(z.string()).describe(
      "Deprecated: Announced November 10, 2016, and supported until November 10, 2017. The API no longer returns values for this property; use `topicDetails.topicCategories` instead.",
    ).optional(),
    topicCategories: z.array(z.string()).describe(
      "A list of Wikipedia URLs that provide a high-level description of the video's content.",
    ).optional(),
    topicIds: z.array(z.string()).describe(
      "Deprecated: Announced November 10, 2016; the API stopped returning values for this property after February 10, 2017. Use `topicDetails.topicCategories` instead.",
    ).optional(),
  }).describe(
    "The `topicDetails` object encapsulates information about topics associated with the video.",
  ).optional(),
  part: z.string().describe(
    "Required. Serves two purposes in this operation: it identifies the properties that the write operation sets as well as the properties that the API response includes. Accepted values are `brandPartner`, `contentDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `recordingDetails`, `snippet`, `statistics`, and `status`. Parts that don't contain writable values (such as `statistics`) are still included in the API response when specified. Passing `fileDetails`, `processingDetails`, `suggestions`, or `topicDetails` returns `400 unexpectedPart`.",
  ).optional(),
  autoLevels: z.string().describe(
    "Should auto-levels be applied to the upload.",
  ).optional(),
  notifySubscribers: z.string().describe(
    "Indicates whether YouTube should notify channel subscribers about the new video. Set to `true` (default) to notify subscribers, or `false` to suppress notifications.",
  ).optional(),
  onBehalfOfContentOwner: z.string().describe(
    "Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. You must also specify `onBehalfOfContentOwnerChannel` when using this parameter with `videos.insert`. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.",
  ).optional(),
  onBehalfOfContentOwnerChannel: z.string().describe(
    "Specifies the YouTube channel ID of the channel to which a video is being added. This parameter can only be used in a properly [authorized request](https://developers.google.com/youtube/data/guides/authentication) and is intended exclusively for YouTube content partners. This parameter is required when `onBehalfOfContentOwner` is set, and can only be used in conjunction with that parameter. The request must be authorized using a CMS account linked to the content owner specified by `onBehalfOfContentOwner`, and the channel specified by `onBehalfOfContentOwnerChannel` must also be linked to that content owner.",
  ).optional(),
  stabilize: z.string().describe("Should stabilize be applied to the upload.")
    .optional(),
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

/** Swamp extension model for Google Cloud YouTube Data Videos. Registered at `@swamp/gcp/youtube/videos`. */
export const model = {
  type: "@swamp/gcp/youtube/videos",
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
      toVersion: "2026.06.04.1",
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
      toVersion: "2026.06.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.24.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.10.1",
      description: "Added: brandPartner",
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
      toVersion: "2026.07.20.2",
      description: "Added: brandPartner",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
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
      description: "Added: brandPartner",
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
      toVersion: "2026.11.25.1",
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
      description: "A `video` resource represents a YouTube video.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a videos",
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
        if (g["ageGating"] !== undefined) body["ageGating"] = g["ageGating"];
        if (g["brandPartner"] !== undefined) {
          body["brandPartner"] = g["brandPartner"];
        }
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["fileDetails"] !== undefined) {
          body["fileDetails"] = g["fileDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["liveStreamingDetails"] !== undefined) {
          body["liveStreamingDetails"] = g["liveStreamingDetails"];
        }
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["monetizationDetails"] !== undefined) {
          body["monetizationDetails"] = g["monetizationDetails"];
        }
        if (g["paidProductPlacementDetails"] !== undefined) {
          body["paidProductPlacementDetails"] =
            g["paidProductPlacementDetails"];
        }
        if (g["player"] !== undefined) body["player"] = g["player"];
        if (g["processingDetails"] !== undefined) {
          body["processingDetails"] = g["processingDetails"];
        }
        if (g["projectDetails"] !== undefined) {
          body["projectDetails"] = g["projectDetails"];
        }
        if (g["recordingDetails"] !== undefined) {
          body["recordingDetails"] = g["recordingDetails"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["statistics"] !== undefined) body["statistics"] = g["statistics"];
        if (g["status"] !== undefined) body["status"] = g["status"];
        if (g["suggestions"] !== undefined) {
          body["suggestions"] = g["suggestions"];
        }
        if (g["topicDetails"] !== undefined) {
          body["topicDetails"] = g["topicDetails"];
        }
        if (g["autoLevels"] !== undefined) {
          params["autoLevels"] = String(g["autoLevels"]);
        }
        if (g["notifySubscribers"] !== undefined) {
          params["notifySubscribers"] = String(g["notifySubscribers"]);
        }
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
        if (g["stabilize"] !== undefined) {
          params["stabilize"] = String(g["stabilize"]);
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
      description: "Get a videos",
      arguments: z.object({
        identifier: z.string().describe("The name of the videos"),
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
      description: "Update videos attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific videos by name (e.g. one discovered by list)",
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
        if (g["ageGating"] !== undefined) body["ageGating"] = g["ageGating"];
        if (g["brandPartner"] !== undefined) {
          body["brandPartner"] = g["brandPartner"];
        }
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["fileDetails"] !== undefined) {
          body["fileDetails"] = g["fileDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["liveStreamingDetails"] !== undefined) {
          body["liveStreamingDetails"] = g["liveStreamingDetails"];
        }
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["monetizationDetails"] !== undefined) {
          body["monetizationDetails"] = g["monetizationDetails"];
        }
        if (g["paidProductPlacementDetails"] !== undefined) {
          body["paidProductPlacementDetails"] =
            g["paidProductPlacementDetails"];
        }
        if (g["player"] !== undefined) body["player"] = g["player"];
        if (g["processingDetails"] !== undefined) {
          body["processingDetails"] = g["processingDetails"];
        }
        if (g["projectDetails"] !== undefined) {
          body["projectDetails"] = g["projectDetails"];
        }
        if (g["recordingDetails"] !== undefined) {
          body["recordingDetails"] = g["recordingDetails"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["statistics"] !== undefined) body["statistics"] = g["statistics"];
        if (g["status"] !== undefined) body["status"] = g["status"];
        if (g["suggestions"] !== undefined) {
          body["suggestions"] = g["suggestions"];
        }
        if (g["topicDetails"] !== undefined) {
          body["topicDetails"] = g["topicDetails"];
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
    delete: {
      description: "Delete the videos",
      arguments: z.object({
        identifier: z.string().describe("The name of the videos"),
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
      description: "Sync videos state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific videos by name (e.g. one discovered by list)",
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
      description: "List videos resources",
      arguments: z.object({
        chart: z.string().describe(
          "Identifies the chart that you want to retrieve. Specify exactly one of `chart`, `id`, or `myRating`. Set to `mostPopular` to return the most popular videos for the specified `regionCode` and `videoCategoryId`.",
        ).optional(),
        hl: z.string().describe(
          "Specifies the localization language for metadata in `snippet.localized`. The value must be a language code from [`i18nLanguages.list`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages/list) (for example, `en-GB` or `es-419`; see [`i18nLanguages`](https://developers.google.com/youtube/data/reference/rest/v3/i18nLanguages)). Falls back to default-language metadata if no localization exists.",
        ).optional(),
        id: z.string().describe(
          "Specifies a comma-separated list of YouTube video IDs (up to 50 IDs per request). Specify exactly one of `chart`, `id`, or `myRating`. Invalid or inaccessible video IDs are omitted from `items`.",
        ).optional(),
        maxHeight: z.number().describe(
          "Specifies the maximum height in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be shorter than `maxHeight` to preserve the video's aspect ratio.",
        ).optional(),
        maxResults: z.number().describe(
          "Specifies the maximum number of items returned in the result set. Acceptable values are `1` to `50`, inclusive. The default value is `5`. Supported with `myRating` and `chart`; ignored when using `id`.",
        ).optional(),
        maxWidth: z.number().describe(
          "Specifies the maximum width in pixels of the embedded player returned in the `player.embedHtml` property. Acceptable values are 72 to 8192, inclusive. If both `maxWidth` and `maxHeight` are specified, the embedded player might be narrower than `maxWidth` to preserve the video's aspect ratio.",
        ).optional(),
        myRating: z.string().describe(
          "Returns videos rated `like` or `dislike` by the authenticated user. Specify exactly one of `chart`, `id`, or `myRating`. Requires OAuth 2.0 authorization. Setting this parameter to `none` skips the rating lookup and returns an empty `items` list. Pagination stops at 1,000 videos even if `pageInfo.totalResults` is higher.",
        ).optional(),
        onBehalfOfContentOwner: z.string().describe(
          "Indicates that the request's authorization credentials identify a YouTube CMS user who is acting on behalf of the content owner specified in the parameter value. This parameter can only be used in a properly authorized request and is intended exclusively for YouTube content partners. It allows content owners that own and manage multiple YouTube channels to authenticate once and access their video and channel data without providing separate authentication credentials for each individual channel. The CMS account that the user authenticates with must be linked to the specified YouTube content owner.",
        ).optional(),
        part: z.string().describe(
          "Required. Specifies a comma-separated list of one or more `video` resource properties that the API response includes. Valid values are `brandPartner`, `contentDetails`, `fileDetails`, `id`, `liveStreamingDetails`, `localizations`, `paidProductPlacementDetails`, `player`, `processingDetails`, `recordingDetails`, `snippet`, `statistics`, `status`, `suggestions`, and `topicDetails`.",
        ).optional(),
        regionCode: z.string().describe(
          'Instructs the API to return a chart specific to the specified ISO 3166-1 alpha-2 country code. Use only with `chart`; the default value is `"US"`.',
        ).optional(),
        videoCategoryId: z.string().describe(
          'Identifies the [video category](https://developers.google.com/youtube/data/reference/rest/v3/videoCategories) for which the chart should be retrieved. Use only with `chart`; the default value is `"0"`, which doesn\'t restrict the chart to a category.',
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
        if (args["chart"] !== undefined) {
          params["chart"] = String(args["chart"]);
        }
        if (args["hl"] !== undefined) params["hl"] = String(args["hl"]);
        if (args["id"] !== undefined) params["id"] = String(args["id"]);
        if (args["maxHeight"] !== undefined) {
          params["maxHeight"] = String(args["maxHeight"]);
        }
        if (args["maxResults"] !== undefined) {
          params["maxResults"] = String(args["maxResults"]);
        }
        if (args["maxWidth"] !== undefined) {
          params["maxWidth"] = String(args["maxWidth"]);
        }
        if (args["myRating"] !== undefined) {
          params["myRating"] = String(args["myRating"]);
        }
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["regionCode"] !== undefined) {
          params["regionCode"] = String(args["regionCode"]);
        }
        if (args["videoCategoryId"] !== undefined) {
          params["videoCategoryId"] = String(args["videoCategoryId"]);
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
    batch_get_stats: {
      description: "batch get stats",
      arguments: z.object({
        id: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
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
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.videos.batchGetStats",
            "path": "youtube/v3/videos:batchGetStats",
            "httpMethod": "GET",
            "parameterOrder": [],
            "parameters": {
              "id": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "part": { "location": "query" },
            },
          },
          params,
          undefined,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    get_rating: {
      description: "get rating",
      arguments: z.object({
        onBehalfOfContentOwner: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["id"] !== undefined) params["id"] = String(g["id"]);
        if (args["onBehalfOfContentOwner"] !== undefined) {
          params["onBehalfOfContentOwner"] = String(
            args["onBehalfOfContentOwner"],
          );
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.videos.getRating",
            "path": "youtube/v3/videos/getRating",
            "httpMethod": "GET",
            "parameterOrder": ["id"],
            "parameters": {
              "id": { "location": "query", "required": true },
              "onBehalfOfContentOwner": { "location": "query" },
            },
          },
          params,
          undefined,
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    rate: {
      description: "rate",
      arguments: z.object({}),
      execute: async (_args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["id"] !== undefined) params["id"] = String(g["id"]);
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
        params["rating"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.videos.rate",
            "path": "youtube/v3/videos/rate",
            "httpMethod": "POST",
            "parameterOrder": ["id", "rating"],
            "parameters": {
              "id": { "location": "query", "required": true },
              "rating": { "location": "query", "required": true },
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
    report_abuse: {
      description: "report abuse",
      arguments: z.object({
        comments: z.any().optional(),
        language: z.any().optional(),
        reasonId: z.any().optional(),
        secondaryReasonId: z.any().optional(),
        videoId: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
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
        const body: Record<string, unknown> = {};
        if (args["comments"] !== undefined) body["comments"] = args["comments"];
        if (args["language"] !== undefined) body["language"] = args["language"];
        if (args["reasonId"] !== undefined) body["reasonId"] = args["reasonId"];
        if (args["secondaryReasonId"] !== undefined) {
          body["secondaryReasonId"] = args["secondaryReasonId"];
        }
        if (args["videoId"] !== undefined) body["videoId"] = args["videoId"];
        const result = await createResource(
          baseUrl,
          {
            "id": "youtube.videos.reportAbuse",
            "path": "youtube/v3/videos/reportAbuse",
            "httpMethod": "POST",
            "parameterOrder": [],
            "parameters": { "onBehalfOfContentOwner": { "location": "query" } },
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
    create_media: {
      description: "upload a local file as the media of youtube.videos.insert",
      arguments: z.object({
        sourcePath: z.string().min(1).describe(
          "Path to the local file to upload. It is streamed, never read into memory whole.",
        ),
        contentType: z.string().optional().describe(
          "MIME type of the content. Defaults to application/octet-stream when the method accepts it. Accepted: video/*, application/octet-stream.",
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
        autoLevels: z.any().optional(),
        notifySubscribers: z.any().optional(),
        onBehalfOfContentOwner: z.any().optional(),
        onBehalfOfContentOwnerChannel: z.any().optional(),
        part: z.any().optional(),
        stabilize: z.any().optional(),
      }),
      execute: async (args: Record<string, any>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["autoLevels"] !== undefined) {
          params["autoLevels"] = String(args["autoLevels"]);
        }
        if (args["notifySubscribers"] !== undefined) {
          params["notifySubscribers"] = String(args["notifySubscribers"]);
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
        if (args["part"] !== undefined) params["part"] = String(args["part"]);
        if (args["stabilize"] !== undefined) {
          params["stabilize"] = String(args["stabilize"]);
        }
        const body: Record<string, unknown> = {};
        if (g["ageGating"] !== undefined) body["ageGating"] = g["ageGating"];
        if (g["brandPartner"] !== undefined) {
          body["brandPartner"] = g["brandPartner"];
        }
        if (g["contentDetails"] !== undefined) {
          body["contentDetails"] = g["contentDetails"];
        }
        if (g["fileDetails"] !== undefined) {
          body["fileDetails"] = g["fileDetails"];
        }
        if (g["id"] !== undefined) body["id"] = g["id"];
        if (g["liveStreamingDetails"] !== undefined) {
          body["liveStreamingDetails"] = g["liveStreamingDetails"];
        }
        if (g["localizations"] !== undefined) {
          body["localizations"] = g["localizations"];
        }
        if (g["monetizationDetails"] !== undefined) {
          body["monetizationDetails"] = g["monetizationDetails"];
        }
        if (g["paidProductPlacementDetails"] !== undefined) {
          body["paidProductPlacementDetails"] =
            g["paidProductPlacementDetails"];
        }
        if (g["player"] !== undefined) body["player"] = g["player"];
        if (g["processingDetails"] !== undefined) {
          body["processingDetails"] = g["processingDetails"];
        }
        if (g["projectDetails"] !== undefined) {
          body["projectDetails"] = g["projectDetails"];
        }
        if (g["recordingDetails"] !== undefined) {
          body["recordingDetails"] = g["recordingDetails"];
        }
        if (g["snippet"] !== undefined) body["snippet"] = g["snippet"];
        if (g["statistics"] !== undefined) body["statistics"] = g["statistics"];
        if (g["status"] !== undefined) body["status"] = g["status"];
        if (g["suggestions"] !== undefined) {
          body["suggestions"] = g["suggestions"];
        }
        if (g["topicDetails"] !== undefined) {
          body["topicDetails"] = g["topicDetails"];
        }
        if (params["part"] === undefined && g["part"] !== undefined) {
          params["part"] = String(g["part"]);
        }
        if (
          params["autoLevels"] === undefined && g["autoLevels"] !== undefined
        ) params["autoLevels"] = String(g["autoLevels"]);
        if (
          params["notifySubscribers"] === undefined &&
          g["notifySubscribers"] !== undefined
        ) params["notifySubscribers"] = String(g["notifySubscribers"]);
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
        if (params["stabilize"] === undefined && g["stabilize"] !== undefined) {
          params["stabilize"] = String(g["stabilize"]);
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
            "id": "youtube.videos.insert",
            "path": "youtube/v3/videos",
            "httpMethod": "POST",
            "parameterOrder": ["part"],
            "parameters": {
              "autoLevels": { "location": "query" },
              "notifySubscribers": { "location": "query" },
              "onBehalfOfContentOwner": { "location": "query" },
              "onBehalfOfContentOwnerChannel": { "location": "query" },
              "part": { "location": "query", "required": true },
              "stabilize": { "location": "query" },
            },
          },
          {
            "path": "/upload/youtube/v3/videos",
            "resumable": true,
            "multipart": true,
            "accept": ["video/*", "application/octet-stream"],
            "maxSize": 274877906944,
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
  },
};
