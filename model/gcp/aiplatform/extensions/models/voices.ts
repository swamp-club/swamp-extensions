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

// Auto-generated extension model for @swamp/gcp/aiplatform/voices
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Agent Platform Voices.
 *
 * A voice resource representing either a custom voice that you create or a prebuilt system voice (returned when listing voices).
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
  readResource,
  storeDeleted,
} from "./_lib/gcp.ts";

const BASE_URL = "https://aiplatform.googleapis.com/";

const GET_CONFIG = {
  "id": "aiplatform.projects.locations.voices.get",
  "path": "v1/{+name}:get",
  "httpMethod": "GET",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const INSERT_CONFIG = {
  "id": "aiplatform.projects.locations.voices.create",
  "path": "v1/{+parent}/voices:create",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "aiplatform.projects.locations.voices.delete",
  "path": "v1/{+name}:delete",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "aiplatform.projects.locations.voices.list",
  "path": "v1/{+parent}/voices:list",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "accent": {
      "location": "query",
    },
    "context": {
      "location": "query",
    },
    "gender": {
      "location": "query",
    },
    "languageCode": {
      "location": "query",
    },
    "pageSize": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
    "persona": {
      "location": "query",
    },
    "pitch": {
      "location": "query",
    },
    "regionCode": {
      "location": "query",
    },
    "search": {
      "location": "query",
    },
    "type": {
      "location": "query",
    },
  },
} as const;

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
  store: z.boolean().describe(
    'Optional. Whether the created voice is persisted and managed by Google. * When `true`, Google stores the voice and returns `Voice.id` (for example, `voice_abc123def456`), which you can get, list, and delete, and reference by ID in synthesis requests. Stored voices expire after 1 year of inactivity; using a stored voice in speech synthesis or as a `base_voice` when creating another voice extends its `expire_time`. Projects are subject to a maximum active stored voice quota; exceeding the quota returns `RESOURCE_EXHAUSTED`. * When `false` (default), the voice is not stored by Google and `Voice.key` (for example, `voicekey_...`) is returned for client-side storage and synthesis. Optional discovery metadata fields on `voice` are not persisted or returned when `store` is `false`. * Required to be `true` when `voice.type` is `"prompted"` (otherwise fails with `INVALID_ARGUMENT`).',
  ).optional(),
  voice: z.object({
    accent: z.string().describe(
      'Optional. Regional accent descriptor (e.g. "American", "British").',
    ).optional(),
    context: z.string().describe(
      'Optional. Optimal usage context or domain (e.g. "Conversational", "Audiobook", "News").',
    ).optional(),
    description: z.string().describe(
      "Optional. Descriptive summary of vocal timbre, personality, and tone.",
    ).optional(),
    displayName: z.string().describe(
      "Optional. User-provided display name for a stored voice (`store = true`), or the catalog name for a prebuilt voice.",
    ).optional(),
    expireTime: z.string().describe(
      'Output only. The timestamp at which a custom stored voice (`store = true`) or replicated voice key (`store = false`) expires. For custom stored voices (`store = true`), this expiration time is extended when the voice is used for speech synthesis or as a `base_voice` when creating another voice. Unset for prebuilt catalog voices (`"prebuilt"`), which do not expire.',
    ).optional(),
    gender: z.string().describe(
      'Optional. Perceived voice gender presentation (e.g. "female", "male", "neutral").',
    ).optional(),
    id: z.string().describe(
      'Output only. The unique identifier of the voice. * For Google-managed custom voices (`store = true`), this is a generated ID with prefix `voice_` (for example, `voice_abc123def456`). Pass `voices/{id}` as the `name` when getting or deleting the voice, and pass `{id}` directly to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis. * For prebuilt catalog voices (`"prebuilt"` returned when listing voices), this is the speaker name (for example, `Puck` or `Charon`). * Unset when the voice is created with `store = false`.',
    ).optional(),
    key: z.string().describe(
      'Output only. The client-managed voice replication key (with prefix `voicekey_`). Returned only when creating a voice with `type` `"replicated"` and `store` `false`. Pass this key to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis.',
    ).optional(),
    languageCode: z.string().describe(
      'Optional. Primary BCP-47 language tag (e.g. "en-US", "fr-FR").',
    ).optional(),
    model: z.string().describe(
      'Optional. The model used to design or replicate the voice. If omitted when creating a voice, defaults to the latest supported voice design model. Returned when creating, getting, or listing custom voices (`"prompted"` and `"replicated"`); unset for `"prebuilt"` voices. Created voices can be synthesized across any supported TTS synthesis model.',
    ).optional(),
    persona: z.string().describe(
      'Optional. Intended persona or character archetype (e.g. "Warm, Friendly", "Narrator").',
    ).optional(),
    pitch: z.enum([
      "PITCH_UNSPECIFIED",
      "PITCH_LOW",
      "PITCH_MEDIUM",
      "PITCH_HIGH",
    ]).describe("Optional. Voice pitch classification.").optional(),
    prompted: z.object({
      baseVoice: z.string().describe(
        "Optional. The name or ID of an existing base voice to edit or remix. Use the voice name for prebuilt voices (e.g., `Puck`) or the voice ID for previously created voices (e.g., `voice_abc123`). This can be any prompted or replicated voice that the user has access to. When present, `input` describes relative alterations to make to the base voice.",
      ).optional(),
      input: z.string().describe(
        'Required. The natural-language prompt describing the desired voice, e.g. "A deep, booming male voice of a massive evil ogre in his middle years."',
      ).optional(),
    }).describe(
      'Parameters for prompted voice generation. Required when creating a voice with `type` `"prompted"`. Returned when creating, getting, or listing prompted voices.',
    ).optional(),
    regionCode: z.string().describe(
      'Optional. ISO 3166-1 alpha-2 or UN M.49 geographic region code (e.g. "US", "GB", "001").',
    ).optional(),
    replicated: z.object({
      consentAudio: z.object({
        data: z.string().describe("Required. The raw audio bytes.").optional(),
        mimeType: z.string().describe(
          "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
        ).optional(),
      }).describe(
        "Required. Audio recording of the same speaker reading the required consent phrase, confirming authorization to replicate the voice.",
      ).optional(),
      sourceAudio: z.object({
        data: z.string().describe("Required. The raw audio bytes.").optional(),
        mimeType: z.string().describe(
          "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
        ).optional(),
      }).describe(
        "Required. The reference audio sample of the speaker's voice to replicate. Must be an unmodified recording of an adult human voice.",
      ).optional(),
    }).describe(
      'Input only. Parameters for replicated voice generation. Required on input when `type` is `"replicated"`. Not returned in responses.',
    ).optional(),
    sampleAudio: z.object({
      data: z.string().describe("Required. The raw audio bytes.").optional(),
      mimeType: z.string().describe(
        "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
      ).optional(),
    }).describe(
      'Output only. Sample audio (synthesizer prompt audio) generated for a prompted voice. Populated only when creating or getting a voice with `type` `"prompted"`; unset when listing voices and for `"replicated"` or `"prebuilt"` voices.',
    ).optional(),
    type: z.enum([
      "VOICE_TYPE_UNSPECIFIED",
      "VOICE_TYPE_REPLICATED",
      "VOICE_TYPE_PROMPTED",
      "VOICE_TYPE_PREBUILT",
    ]).describe(
      'Required. The type of the voice. When creating a voice, must be `"replicated"` or `"prompted"`. When listing voices, may also be `"prebuilt"`.',
    ).optional(),
    usage: z.object({
      cachedTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of cached token usage by modality.").optional(),
      groundingToolCount: z.array(z.object({
        count: z.number().int().describe("The number of grounding tool counts.")
          .optional(),
        type: z.enum([
          "TYPE_UNSPECIFIED",
          "GOOGLE_SEARCH",
          "GOOGLE_MAPS",
          "RETRIEVAL",
        ]).describe("The grounding tool type associated with the count.")
          .optional(),
      })).describe("Grounding tool count.").optional(),
      initialInputTokens: z.number().int().describe(
        "Number of input tokens used in the first turn of this interaction.",
      ).optional(),
      inputTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of input token usage by modality.").optional(),
      outputTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of output token usage by modality.").optional(),
      toolUseTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of tool-use token usage by modality.")
        .optional(),
      totalCachedTokens: z.number().int().describe(
        "Number of tokens in the cached part of the prompt (the cached content).",
      ).optional(),
      totalInputTokens: z.number().int().describe(
        "Number of tokens in the prompt (context).",
      ).optional(),
      totalOutputTokens: z.number().int().describe(
        "Total number of tokens across all the generated responses.",
      ).optional(),
      totalThoughtTokens: z.number().int().describe(
        "Number of tokens of thoughts for thinking models.",
      ).optional(),
      totalTokens: z.number().int().describe(
        "Total token count for the interaction request (prompt + responses + other internal tokens).",
      ).optional(),
      totalToolUseTokens: z.number().int().describe(
        "Number of tokens present in tool-use prompt(s).",
      ).optional(),
    }).describe(
      'Output only. Token usage statistics for the voice creation request. Populated only in the response when creating a voice with `type` `"prompted"`; unset for `"replicated"` and when getting or listing voices.',
    ).optional(),
  }).describe(
    "Required. The voice to create. `voice.model` is optional; if omitted, the service selects the default voice creation model. Output-only fields on `Voice` (`id`, `key`, `expire_time`, `usage`) are ignored if set.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  accent: z.string().optional(),
  context: z.string().optional(),
  description: z.string().optional(),
  displayName: z.string().optional(),
  expireTime: z.string().optional(),
  gender: z.string().optional(),
  id: z.string().optional(),
  key: z.string().optional(),
  languageCode: z.string().optional(),
  model: z.string().optional(),
  persona: z.string().optional(),
  pitch: z.string().optional(),
  prompted: z.object({
    baseVoice: z.string(),
    input: z.string(),
  }).partial().optional(),
  regionCode: z.string().optional(),
  replicated: z.object({
    consentAudio: z.object({
      data: z.string(),
      mimeType: z.string(),
    }).partial(),
    sourceAudio: z.object({
      data: z.string(),
      mimeType: z.string(),
    }).partial(),
  }).partial().optional(),
  sampleAudio: z.object({
    data: z.string(),
    mimeType: z.string(),
  }).partial().optional(),
  type: z.string().optional(),
  usage: z.object({
    cachedTokensByModality: z.array(
      z.object({
        modality: z.string(),
        tokens: z.number(),
      }).partial(),
    ),
    groundingToolCount: z.array(
      z.object({
        count: z.number(),
        type: z.string(),
      }).partial(),
    ),
    initialInputTokens: z.number(),
    inputTokensByModality: z.array(
      z.object({
        modality: z.string(),
        tokens: z.number(),
      }).partial(),
    ),
    outputTokensByModality: z.array(
      z.object({
        modality: z.string(),
        tokens: z.number(),
      }).partial(),
    ),
    toolUseTokensByModality: z.array(
      z.object({
        modality: z.string(),
        tokens: z.number(),
      }).partial(),
    ),
    totalCachedTokens: z.number(),
    totalInputTokens: z.number(),
    totalOutputTokens: z.number(),
    totalThoughtTokens: z.number(),
    totalTokens: z.number(),
    totalToolUseTokens: z.number(),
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
  store: z.boolean().describe(
    'Optional. Whether the created voice is persisted and managed by Google. * When `true`, Google stores the voice and returns `Voice.id` (for example, `voice_abc123def456`), which you can get, list, and delete, and reference by ID in synthesis requests. Stored voices expire after 1 year of inactivity; using a stored voice in speech synthesis or as a `base_voice` when creating another voice extends its `expire_time`. Projects are subject to a maximum active stored voice quota; exceeding the quota returns `RESOURCE_EXHAUSTED`. * When `false` (default), the voice is not stored by Google and `Voice.key` (for example, `voicekey_...`) is returned for client-side storage and synthesis. Optional discovery metadata fields on `voice` are not persisted or returned when `store` is `false`. * Required to be `true` when `voice.type` is `"prompted"` (otherwise fails with `INVALID_ARGUMENT`).',
  ).optional(),
  voice: z.object({
    accent: z.string().describe(
      'Optional. Regional accent descriptor (e.g. "American", "British").',
    ).optional(),
    context: z.string().describe(
      'Optional. Optimal usage context or domain (e.g. "Conversational", "Audiobook", "News").',
    ).optional(),
    description: z.string().describe(
      "Optional. Descriptive summary of vocal timbre, personality, and tone.",
    ).optional(),
    displayName: z.string().describe(
      "Optional. User-provided display name for a stored voice (`store = true`), or the catalog name for a prebuilt voice.",
    ).optional(),
    expireTime: z.string().describe(
      'Output only. The timestamp at which a custom stored voice (`store = true`) or replicated voice key (`store = false`) expires. For custom stored voices (`store = true`), this expiration time is extended when the voice is used for speech synthesis or as a `base_voice` when creating another voice. Unset for prebuilt catalog voices (`"prebuilt"`), which do not expire.',
    ).optional(),
    gender: z.string().describe(
      'Optional. Perceived voice gender presentation (e.g. "female", "male", "neutral").',
    ).optional(),
    id: z.string().describe(
      'Output only. The unique identifier of the voice. * For Google-managed custom voices (`store = true`), this is a generated ID with prefix `voice_` (for example, `voice_abc123def456`). Pass `voices/{id}` as the `name` when getting or deleting the voice, and pass `{id}` directly to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis. * For prebuilt catalog voices (`"prebuilt"` returned when listing voices), this is the speaker name (for example, `Puck` or `Charon`). * Unset when the voice is created with `store = false`.',
    ).optional(),
    key: z.string().describe(
      'Output only. The client-managed voice replication key (with prefix `voicekey_`). Returned only when creating a voice with `type` `"replicated"` and `store` `false`. Pass this key to `SpeechConfig.voice_config.voice` (or `SpeechConfig.voice`) during speech synthesis.',
    ).optional(),
    languageCode: z.string().describe(
      'Optional. Primary BCP-47 language tag (e.g. "en-US", "fr-FR").',
    ).optional(),
    model: z.string().describe(
      'Optional. The model used to design or replicate the voice. If omitted when creating a voice, defaults to the latest supported voice design model. Returned when creating, getting, or listing custom voices (`"prompted"` and `"replicated"`); unset for `"prebuilt"` voices. Created voices can be synthesized across any supported TTS synthesis model.',
    ).optional(),
    persona: z.string().describe(
      'Optional. Intended persona or character archetype (e.g. "Warm, Friendly", "Narrator").',
    ).optional(),
    pitch: z.enum([
      "PITCH_UNSPECIFIED",
      "PITCH_LOW",
      "PITCH_MEDIUM",
      "PITCH_HIGH",
    ]).describe("Optional. Voice pitch classification.").optional(),
    prompted: z.object({
      baseVoice: z.string().describe(
        "Optional. The name or ID of an existing base voice to edit or remix. Use the voice name for prebuilt voices (e.g., `Puck`) or the voice ID for previously created voices (e.g., `voice_abc123`). This can be any prompted or replicated voice that the user has access to. When present, `input` describes relative alterations to make to the base voice.",
      ).optional(),
      input: z.string().describe(
        'Required. The natural-language prompt describing the desired voice, e.g. "A deep, booming male voice of a massive evil ogre in his middle years."',
      ).optional(),
    }).describe(
      'Parameters for prompted voice generation. Required when creating a voice with `type` `"prompted"`. Returned when creating, getting, or listing prompted voices.',
    ).optional(),
    regionCode: z.string().describe(
      'Optional. ISO 3166-1 alpha-2 or UN M.49 geographic region code (e.g. "US", "GB", "001").',
    ).optional(),
    replicated: z.object({
      consentAudio: z.object({
        data: z.string().describe("Required. The raw audio bytes.").optional(),
        mimeType: z.string().describe(
          "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
        ).optional(),
      }).describe(
        "Required. Audio recording of the same speaker reading the required consent phrase, confirming authorization to replicate the voice.",
      ).optional(),
      sourceAudio: z.object({
        data: z.string().describe("Required. The raw audio bytes.").optional(),
        mimeType: z.string().describe(
          "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
        ).optional(),
      }).describe(
        "Required. The reference audio sample of the speaker's voice to replicate. Must be an unmodified recording of an adult human voice.",
      ).optional(),
    }).describe(
      'Input only. Parameters for replicated voice generation. Required on input when `type` is `"replicated"`. Not returned in responses.',
    ).optional(),
    sampleAudio: z.object({
      data: z.string().describe("Required. The raw audio bytes.").optional(),
      mimeType: z.string().describe(
        "Required. The IANA MIME type of the audio data (for example, `audio/wav` or `audio/mpeg`).",
      ).optional(),
    }).describe(
      'Output only. Sample audio (synthesizer prompt audio) generated for a prompted voice. Populated only when creating or getting a voice with `type` `"prompted"`; unset when listing voices and for `"replicated"` or `"prebuilt"` voices.',
    ).optional(),
    type: z.enum([
      "VOICE_TYPE_UNSPECIFIED",
      "VOICE_TYPE_REPLICATED",
      "VOICE_TYPE_PROMPTED",
      "VOICE_TYPE_PREBUILT",
    ]).describe(
      'Required. The type of the voice. When creating a voice, must be `"replicated"` or `"prompted"`. When listing voices, may also be `"prebuilt"`.',
    ).optional(),
    usage: z.object({
      cachedTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of cached token usage by modality.").optional(),
      groundingToolCount: z.array(z.object({
        count: z.number().int().describe("The number of grounding tool counts.")
          .optional(),
        type: z.enum([
          "TYPE_UNSPECIFIED",
          "GOOGLE_SEARCH",
          "GOOGLE_MAPS",
          "RETRIEVAL",
        ]).describe("The grounding tool type associated with the count.")
          .optional(),
      })).describe("Grounding tool count.").optional(),
      initialInputTokens: z.number().int().describe(
        "Number of input tokens used in the first turn of this interaction.",
      ).optional(),
      inputTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of input token usage by modality.").optional(),
      outputTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of output token usage by modality.").optional(),
      toolUseTokensByModality: z.array(z.object({
        modality: z.enum([
          "RESPONSE_MODALITY_UNSPECIFIED",
          "TEXT",
          "IMAGE",
          "AUDIO",
          "VIDEO",
          "DOCUMENT",
        ]).describe("The modality associated with the token count.").optional(),
        tokens: z.number().int().describe("Number of tokens for the modality.")
          .optional(),
      })).describe("A breakdown of tool-use token usage by modality.")
        .optional(),
      totalCachedTokens: z.number().int().describe(
        "Number of tokens in the cached part of the prompt (the cached content).",
      ).optional(),
      totalInputTokens: z.number().int().describe(
        "Number of tokens in the prompt (context).",
      ).optional(),
      totalOutputTokens: z.number().int().describe(
        "Total number of tokens across all the generated responses.",
      ).optional(),
      totalThoughtTokens: z.number().int().describe(
        "Number of tokens of thoughts for thinking models.",
      ).optional(),
      totalTokens: z.number().int().describe(
        "Total token count for the interaction request (prompt + responses + other internal tokens).",
      ).optional(),
      totalToolUseTokens: z.number().int().describe(
        "Number of tokens present in tool-use prompt(s).",
      ).optional(),
    }).describe(
      'Output only. Token usage statistics for the voice creation request. Populated only in the response when creating a voice with `type` `"prompted"`; unset for `"replicated"` and when getting or listing voices.',
    ).optional(),
  }).describe(
    "Required. The voice to create. `voice.model` is optional; if omitted, the service selects the default voice creation model. Output-only fields on `Voice` (`id`, `key`, `expire_time`, `usage`) are ignored if set.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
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
      : undefined,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud Agent Platform Voices. Registered at `@swamp/gcp/aiplatform/voices`. */
export const model = {
  type: "@swamp/gcp/aiplatform/voices",
  version: "2027.01.01.1",
  upgrades: [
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
        "A voice resource representing either a custom voice that you create or a preb...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a voices",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        const body: Record<string, unknown> = {};
        if (g["store"] !== undefined) body["store"] = g["store"];
        if (g["voice"] !== undefined) body["voice"] = g["voice"];
        if (g["name"] !== undefined) params["name"] = String(g["name"]);
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          GET_CONFIG,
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
      description: "Get a voices",
      arguments: z.object({
        identifier: z.string().describe("The name of the voices"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = args.identifier;
        const result = await readResource(
          baseUrl,
          GET_CONFIG,
          params,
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
      description: "Delete the voices",
      arguments: z.object({
        identifier: z.string().describe("The name of the voices"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = args.identifier;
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
          idPaths: { "name": ["id"] },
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
      description: "Sync voices state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific voices by name (e.g. one discovered by list)",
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
          const identifier = existing["id"]?.toString() ??
            g["name"]?.toString();
          if (!identifier) {
            throw new Error(
              "No identifier found in existing state or globalArgs",
            );
          }
          params["name"] = identifier;
          const result = await readResource(
            baseUrl,
            GET_CONFIG,
            params,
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
      description: "List voices resources",
      arguments: z.object({
        accent: z.string().describe(
          'Optional. Filter by accent description (e.g. "American", "British"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified accents (OR).',
        ).optional(),
        context: z.string().describe(
          'Optional. Filter by intended context or domain (e.g. "News, Commercial"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified contexts (OR).',
        ).optional(),
        gender: z.string().describe(
          'Optional. Filter by gender presentation (e.g. "female", "male", "neutral"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified genders (OR).',
        ).optional(),
        languageCode: z.string().describe(
          'Optional. Filter by BCP-47 language code (e.g. "en-US"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified language codes (OR).',
        ).optional(),
        pageSize: z.number().describe(
          "Optional. The maximum number of voices to return per page. The service may return fewer than this value. If unspecified, at most 50 voices are returned. The maximum value is 1000; values above 1000 are coerced to 1000.",
        ).optional(),
        persona: z.string().describe(
          'Optional. Filter by vocal persona (e.g. "Warm, Friendly"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified personas (OR).',
        ).optional(),
        pitch: z.string().describe(
          'Optional. Filter by vocal pitch. Accepts `"low"`, `"medium"`, `"high"` (case-insensitive). If multiple values are specified, matches voices with any of the specified pitches (OR).',
        ).optional(),
        regionCode: z.string().describe(
          'Optional. Filter by ISO 3166-1 alpha-2 or UN M.49 region code (e.g. "US", "001"). Case-insensitive exact match. If multiple values are specified, matches voices with any of the specified region codes (OR).',
        ).optional(),
        search: z.string().describe(
          "Optional. Free-text substring search query matched case-insensitively against both `display_name` and `description`. Maximum 2048 bytes.",
        ).optional(),
        type: z.string().describe(
          'Optional. Filter by voice type. Accepts `"prebuilt"`, `"replicated"`, `"prompted"` (case-insensitive). If multiple values are specified, matches voices with any of the specified types (OR).',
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
        params["parent"] = `projects/${projectId}/locations/${
          String(g["location"] ?? "")
        }`;
        if (args["accent"] !== undefined) {
          params["accent"] = String(args["accent"]);
        }
        if (args["context"] !== undefined) {
          params["context"] = String(args["context"]);
        }
        if (args["gender"] !== undefined) {
          params["gender"] = String(args["gender"]);
        }
        if (args["languageCode"] !== undefined) {
          params["languageCode"] = String(args["languageCode"]);
        }
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        if (args["persona"] !== undefined) {
          params["persona"] = String(args["persona"]);
        }
        if (args["pitch"] !== undefined) {
          params["pitch"] = String(args["pitch"]);
        }
        if (args["regionCode"] !== undefined) {
          params["regionCode"] = String(args["regionCode"]);
        }
        if (args["search"] !== undefined) {
          params["search"] = String(args["search"]);
        }
        if (args["type"] !== undefined) params["type"] = String(args["type"]);
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "voices",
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
