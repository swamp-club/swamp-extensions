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

// Auto-generated extension model for @swamp/gcp/books/series-membership
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Books Series.Membership.
 *
 * Returns Series membership data given the series id.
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
  readResource,
} from "./_lib/gcp.ts";

const BASE_URL = "https://books.googleapis.com/";

const GET_CONFIG = {
  "id": "books.series.membership.get",
  "path": "books/v1/series/membership/get",
  "httpMethod": "GET",
  "parameterOrder": [
    "series_id",
  ],
  "parameters": {
    "page_size": {
      "location": "query",
    },
    "page_token": {
      "location": "query",
    },
    "series_id": {
      "location": "query",
      "required": true,
    },
  },
} as const;

const _defaultOAuthScopes: string[] = ["https://www.googleapis.com/auth/books"];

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
  kind: z.string().optional(),
  member: z.array(
    z.object({
      accessInfo: z.object({
        accessViewStatus: z.string(),
        country: z.string(),
        downloadAccess: z.object({
          deviceAllowed: z.boolean(),
          downloadsAcquired: z.number(),
          justAcquired: z.boolean(),
          kind: z.string(),
          maxDownloadDevices: z.number(),
          message: z.string(),
          nonce: z.string(),
          reasonCode: z.string(),
          restricted: z.boolean(),
          signature: z.string(),
          source: z.string(),
          volumeId: z.string(),
        }).partial(),
        driveImportedContentLink: z.string(),
        embeddable: z.boolean(),
        epub: z.object({
          acsTokenLink: z.string(),
          downloadLink: z.string(),
          isAvailable: z.boolean(),
        }).partial(),
        explicitOfflineLicenseManagement: z.boolean(),
        pdf: z.object({
          acsTokenLink: z.string(),
          downloadLink: z.string(),
          isAvailable: z.boolean(),
        }).partial(),
        publicDomain: z.boolean(),
        quoteSharingAllowed: z.boolean(),
        textToSpeechPermission: z.string(),
        viewOrderUrl: z.string(),
        viewability: z.string(),
        webReaderLink: z.string(),
      }).partial(),
      etag: z.string(),
      id: z.string(),
      kind: z.string(),
      layerInfo: z.object({
        layers: z.array(
          z.object({
            layerId: z.unknown(),
            volumeAnnotationsVersion: z.unknown(),
          }).partial(),
        ),
      }).partial(),
      recommendedInfo: z.object({
        explanation: z.string(),
      }).partial(),
      saleInfo: z.object({
        buyLink: z.string(),
        country: z.string(),
        isEbook: z.boolean(),
        listPrice: z.object({
          amount: z.number(),
          currencyCode: z.string(),
        }).partial(),
        offers: z.array(
          z.object({
            finskyOfferType: z.unknown(),
            giftable: z.unknown(),
            listPrice: z.unknown(),
            rentalDuration: z.unknown(),
            retailPrice: z.unknown(),
          }).partial(),
        ),
        onSaleDate: z.string(),
        retailPrice: z.object({
          amount: z.number(),
          currencyCode: z.string(),
        }).partial(),
        saleability: z.string(),
      }).partial(),
      searchInfo: z.object({
        textSnippet: z.string(),
      }).partial(),
      selfLink: z.string(),
      userInfo: z.object({
        acquiredTime: z.string(),
        acquisitionType: z.number(),
        copy: z.object({
          allowedCharacterCount: z.number(),
          limitType: z.string(),
          remainingCharacterCount: z.number(),
          updated: z.string(),
        }).partial(),
        entitlementType: z.number(),
        familySharing: z.object({
          familyRole: z.string(),
          isSharingAllowed: z.boolean(),
          isSharingDisabledByFop: z.boolean(),
        }).partial(),
        isFamilySharedFromUser: z.boolean(),
        isFamilySharedToUser: z.boolean(),
        isFamilySharingAllowed: z.boolean(),
        isFamilySharingDisabledByFop: z.boolean(),
        isInMyBooks: z.boolean(),
        isPreordered: z.boolean(),
        isPurchased: z.boolean(),
        isUploaded: z.boolean(),
        readingPosition: z.object({
          epubCfiPosition: z.string(),
          gbImagePosition: z.string(),
          gbTextPosition: z.string(),
          kind: z.string(),
          pdfPosition: z.string(),
          updated: z.string(),
          volumeId: z.string(),
        }).partial(),
        rentalPeriod: z.object({
          endUtcSec: z.string(),
          startUtcSec: z.string(),
        }).partial(),
        rentalState: z.string(),
        review: z.object({
          author: z.object({
            displayName: z.unknown(),
          }).partial(),
          content: z.string(),
          date: z.string(),
          fullTextUrl: z.string(),
          kind: z.string(),
          rating: z.string(),
          source: z.object({
            description: z.unknown(),
            extraDescription: z.unknown(),
            url: z.unknown(),
          }).partial(),
          title: z.string(),
          type: z.string(),
          volumeId: z.string(),
        }).partial(),
        updated: z.string(),
        userUploadedVolumeInfo: z.object({
          processingState: z.string(),
        }).partial(),
      }).partial(),
      volumeInfo: z.object({
        allowAnonLogging: z.boolean(),
        authors: z.array(z.string()),
        averageRating: z.number(),
        canonicalVolumeLink: z.string(),
        categories: z.array(z.string()),
        comicsContent: z.boolean(),
        contentVersion: z.string(),
        description: z.string(),
        dimensions: z.object({
          height: z.string(),
          thickness: z.string(),
          width: z.string(),
        }).partial(),
        imageLinks: z.object({
          extraLarge: z.string(),
          large: z.string(),
          medium: z.string(),
          small: z.string(),
          smallThumbnail: z.string(),
          thumbnail: z.string(),
        }).partial(),
        industryIdentifiers: z.array(
          z.object({
            identifier: z.unknown(),
            type: z.unknown(),
          }).partial(),
        ),
        infoLink: z.string(),
        language: z.string(),
        mainCategory: z.string(),
        maturityRating: z.string(),
        pageCount: z.number(),
        panelizationSummary: z.object({
          containsEpubBubbles: z.boolean(),
          containsImageBubbles: z.boolean(),
          epubBubbleVersion: z.string(),
          imageBubbleVersion: z.string(),
        }).partial(),
        previewLink: z.string(),
        printType: z.string(),
        printedPageCount: z.number(),
        publishedDate: z.string(),
        publisher: z.string(),
        ratingsCount: z.number(),
        readingModes: z.object({
          image: z.boolean(),
          text: z.boolean(),
        }).partial(),
        samplePageCount: z.number(),
        seriesInfo: z.object({
          bookDisplayNumber: z.string(),
          kind: z.string(),
          shortSeriesBookTitle: z.string(),
          volumeSeries: z.array(z.unknown()),
        }).partial(),
        subtitle: z.string(),
        title: z.string(),
      }).partial(),
    }).partial(),
  ).optional(),
  nextPageToken: z.string().optional(),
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

/** Swamp extension model for Google Cloud Books Series.Membership. Registered at `@swamp/gcp/books/series-membership`. */
export const model = {
  type: "@swamp/gcp/books/series-membership",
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
      description: "Returns Series membership data given the series id.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a membership",
      arguments: z.object({
        identifier: z.string().describe("The name of the membership"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["series_id"] = args.identifier;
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
    sync: {
      description: "Sync membership state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific membership by name (e.g. one discovered by list)",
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
          params["series_id"] = identifier;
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
  },
};
