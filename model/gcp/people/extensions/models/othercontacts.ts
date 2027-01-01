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

// Auto-generated extension model for @swamp/gcp/people/othercontacts
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud People OtherContacts.
 *
 * Information about a person merged from various data sources such as the authenticated user's contacts and profile data. Most fields can have multiple items. The items in a field have no guaranteed order, but each non-empty field is guaranteed to have exactly one field with `metadata.primary` set to true.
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

const BASE_URL = "https://people.googleapis.com/";

const LIST_CONFIG = {
  "id": "people.otherContacts.list",
  "path": "v1/otherContacts",
  "httpMethod": "GET",
  "parameterOrder": [],
  "parameters": {
    "pageSize": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "readMask": {
      "location": "query",
    },
    "requestSyncToken": {
      "location": "query",
    },
    "sources": {
      "location": "query",
    },
    "syncToken": {
      "location": "query",
    },
  },
} as const;

const _defaultOAuthScopes: string[] = [
  "https://www.googleapis.com/auth/contacts",
  "https://www.googleapis.com/auth/contacts.other.readonly",
  "https://www.googleapis.com/auth/contacts.readonly",
  "https://www.googleapis.com/auth/directory.readonly",
  "https://www.googleapis.com/auth/user.addresses.read",
  "https://www.googleapis.com/auth/user.birthday.read",
  "https://www.googleapis.com/auth/user.emails.read",
  "https://www.googleapis.com/auth/user.gender.read",
  "https://www.googleapis.com/auth/user.organization.read",
  "https://www.googleapis.com/auth/user.phonenumbers.read",
  "https://www.googleapis.com/auth/userinfo.email",
  "https://www.googleapis.com/auth/userinfo.profile",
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
});

const StateSchema = z.object({
  addresses: z.array(
    z.object({
      city: z.string(),
      country: z.string(),
      countryCode: z.string(),
      extendedAddress: z.string(),
      formattedType: z.string(),
      formattedValue: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      poBox: z.string(),
      postalCode: z.string(),
      region: z.string(),
      streetAddress: z.string(),
      type: z.string(),
    }).partial(),
  ).optional(),
  ageRange: z.string().optional(),
  ageRanges: z.array(
    z.object({
      ageRange: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
    }).partial(),
  ).optional(),
  biographies: z.array(
    z.object({
      contentType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  birthdays: z.array(
    z.object({
      date: z.object({
        day: z.number(),
        month: z.number(),
        year: z.number(),
      }).partial(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      text: z.string(),
    }).partial(),
  ).optional(),
  braggingRights: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  calendarUrls: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      url: z.string(),
    }).partial(),
  ).optional(),
  clientData: z.array(
    z.object({
      key: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  coverPhotos: z.array(
    z.object({
      default: z.boolean(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      url: z.string(),
    }).partial(),
  ).optional(),
  emailAddresses: z.array(
    z.object({
      displayName: z.string(),
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  etag: z.string().optional(),
  events: z.array(
    z.object({
      date: z.object({
        day: z.number(),
        month: z.number(),
        year: z.number(),
      }).partial(),
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
    }).partial(),
  ).optional(),
  externalIds: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  fileAses: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  genders: z.array(
    z.object({
      addressMeAs: z.string(),
      formattedValue: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  imClients: z.array(
    z.object({
      formattedProtocol: z.string(),
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      protocol: z.string(),
      type: z.string(),
      username: z.string(),
    }).partial(),
  ).optional(),
  interests: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  locales: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  locations: z.array(
    z.object({
      buildingId: z.string(),
      current: z.boolean(),
      deskCode: z.string(),
      floor: z.string(),
      floorSection: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  memberships: z.array(
    z.object({
      contactGroupMembership: z.object({
        contactGroupId: z.string(),
        contactGroupResourceName: z.string(),
      }).partial(),
      domainMembership: z.object({
        inViewerDomain: z.boolean(),
      }).partial(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
    }).partial(),
  ).optional(),
  metadata: z.object({
    deleted: z.boolean(),
    linkedPeopleResourceNames: z.array(z.string()),
    objectType: z.string(),
    previousResourceNames: z.array(z.string()),
    sources: z.array(
      z.object({
        etag: z.string(),
        id: z.string(),
        profileMetadata: z.object({
          objectType: z.string(),
          userTypes: z.array(z.unknown()),
        }).partial(),
        type: z.string(),
        updateTime: z.string(),
      }).partial(),
    ),
  }).partial().optional(),
  miscKeywords: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  names: z.array(
    z.object({
      displayName: z.string(),
      displayNameLastFirst: z.string(),
      familyName: z.string(),
      givenName: z.string(),
      honorificPrefix: z.string(),
      honorificSuffix: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      middleName: z.string(),
      phoneticFamilyName: z.string(),
      phoneticFullName: z.string(),
      phoneticGivenName: z.string(),
      phoneticHonorificPrefix: z.string(),
      phoneticHonorificSuffix: z.string(),
      phoneticMiddleName: z.string(),
      unstructuredName: z.string(),
    }).partial(),
  ).optional(),
  nicknames: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  occupations: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  organizations: z.array(
    z.object({
      costCenter: z.string(),
      current: z.boolean(),
      department: z.string(),
      domain: z.string(),
      endDate: z.object({
        day: z.number(),
        month: z.number(),
        year: z.number(),
      }).partial(),
      formattedType: z.string(),
      fullTimeEquivalentMillipercent: z.number(),
      jobDescription: z.string(),
      location: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      name: z.string(),
      phoneticName: z.string(),
      startDate: z.object({
        day: z.number(),
        month: z.number(),
        year: z.number(),
      }).partial(),
      symbol: z.string(),
      title: z.string(),
      type: z.string(),
    }).partial(),
  ).optional(),
  phoneNumbers: z.array(
    z.object({
      canonicalForm: z.string(),
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  photos: z.array(
    z.object({
      default: z.boolean(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      url: z.string(),
    }).partial(),
  ).optional(),
  relations: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      person: z.string(),
      type: z.string(),
    }).partial(),
  ).optional(),
  relationshipInterests: z.array(
    z.object({
      formattedValue: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  relationshipStatuses: z.array(
    z.object({
      formattedValue: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  residences: z.array(
    z.object({
      current: z.boolean(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  resourceName: z.string().optional(),
  sipAddresses: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  skills: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  taglines: z.array(
    z.object({
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
  urls: z.array(
    z.object({
      formattedType: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      type: z.string(),
      value: z.string(),
    }).partial(),
  ).optional(),
  userDefined: z.array(
    z.object({
      key: z.string(),
      metadata: z.object({
        primary: z.boolean(),
        source: z.object({
          etag: z.string(),
          id: z.string(),
          profileMetadata: z.object({
            objectType: z.unknown(),
            userTypes: z.unknown(),
          }).partial(),
          type: z.string(),
          updateTime: z.string(),
        }).partial(),
        sourcePrimary: z.boolean(),
        verified: z.boolean(),
      }).partial(),
      value: z.string(),
    }).partial(),
  ).optional(),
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

/** Swamp extension model for Google Cloud People OtherContacts. Registered at `@swamp/gcp/people/othercontacts`. */
export const model = {
  type: "@swamp/gcp/people/othercontacts",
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
      toVersion: "2026.05.25.2",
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
        "Information about a person merged from various data sources such as the authe...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a otherContacts",
      arguments: z.object({
        identifier: z.string().describe("The name of the otherContacts"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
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
      description: "Sync otherContacts state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific otherContacts by name (e.g. one discovered by list)",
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
      description: "List otherContacts resources",
      arguments: z.object({
        pageSize: z.number().describe(
          'Optional. The number of "Other contacts" to include in the response. Valid values are between 1 and 1000, inclusive. Defaults to 100 if not set or set to 0.',
        ).optional(),
        readMask: z.string().describe(
          "Required. A field mask to restrict which fields on each person are returned. Multiple fields can be specified by separating them with commas. What values are valid depend on what ReadSourceType is used. If READ_SOURCE_TYPE_CONTACT is used, valid values are: * emailAddresses * metadata * names * phoneNumbers * photos If READ_SOURCE_TYPE_PROFILE is used, valid values are: * addresses * ageRanges * biographies * birthdays * calendarUrls * clientData * coverPhotos * emailAddresses * events * externalIds * genders * imClients * interests * locales * locations * memberships * metadata * miscKeywords * names * nicknames * occupations * organizations * phoneNumbers * photos * relations * sipAddresses * skills * urls * userDefined",
        ).optional(),
        requestSyncToken: z.boolean().describe(
          "Optional. Whether the response should return `next_sync_token` on the last page of results. It can be used to get incremental changes since the last request by setting it on the request `sync_token`. More details about sync behavior at `otherContacts.list`.",
        ).optional(),
        sources: z.string().describe(
          "Optional. A mask of what source types to return. Defaults to READ_SOURCE_TYPE_CONTACT if not set. Possible values for this field are: * READ_SOURCE_TYPE_CONTACT * READ_SOURCE_TYPE_CONTACT,READ_SOURCE_TYPE_PROFILE Specifying READ_SOURCE_TYPE_PROFILE without specifying READ_SOURCE_TYPE_CONTACT is not permitted.",
        ).optional(),
        syncToken: z.string().describe(
          "Optional. A sync token, received from a previous response `next_sync_token` Provide this to retrieve only the resources changed since the last request. When syncing, all other parameters provided to `otherContacts.list` must match the first call that provided the sync token. More details about sync behavior at `otherContacts.list`.",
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
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        if (args["readMask"] !== undefined) {
          params["readMask"] = String(args["readMask"]);
        }
        if (args["requestSyncToken"] !== undefined) {
          params["requestSyncToken"] = String(args["requestSyncToken"]);
        }
        if (args["sources"] !== undefined) {
          params["sources"] = String(args["sources"]);
        }
        if (args["syncToken"] !== undefined) {
          params["syncToken"] = String(args["syncToken"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "otherContacts",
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
    copy_other_contact_to_my_contacts_group: {
      description: "copy other contact to my contacts group",
      arguments: z.object({
        copyMask: z.any().optional(),
        readMask: z.any().optional(),
        sources: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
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
        params["resourceName"] = existing["resourceName"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["copyMask"] !== undefined) body["copyMask"] = args["copyMask"];
        if (args["readMask"] !== undefined) body["readMask"] = args["readMask"];
        if (args["sources"] !== undefined) body["sources"] = args["sources"];
        const result = await createResource(
          baseUrl,
          {
            "id": "people.otherContacts.copyOtherContactToMyContactsGroup",
            "path": "v1/{+resourceName}:copyOtherContactToMyContactsGroup",
            "httpMethod": "POST",
            "parameterOrder": ["resourceName"],
            "parameters": {
              "resourceName": { "location": "path", "required": true },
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
    search: {
      description: "search",
      arguments: z.object({
        pageSize: z.any().optional(),
        query: z.any().optional(),
        readMask: z.any().optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        if (args["query"] !== undefined) {
          params["query"] = String(args["query"]);
        }
        if (args["readMask"] !== undefined) {
          params["readMask"] = String(args["readMask"]);
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "people.otherContacts.search",
            "path": "v1/otherContacts:search",
            "httpMethod": "GET",
            "parameterOrder": [],
            "parameters": {
              "pageSize": { "location": "query" },
              "query": { "location": "query" },
              "readMask": { "location": "query" },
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
  },
};
