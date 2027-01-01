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

// Auto-generated extension model for @swamp/gcp/dataplex/entrylinktypes
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Dataplex EntryLinkTypes.
 *
 * Entry Link Type is a template for creating Entry Links.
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
  updateResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/entryLinkTypes/${shortName}`;
}

const BASE_URL = "https://dataplex.googleapis.com/";

const GET_CONFIG = {
  "id": "dataplex.projects.locations.entryLinkTypes.get",
  "path": "v1/{+name}",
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
  "id": "dataplex.projects.locations.entryLinkTypes.create",
  "path": "v1/{+parent}/entryLinkTypes",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "entryLinkTypeId": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
    "validateOnly": {
      "location": "query",
    },
  },
} as const;

const PATCH_CONFIG = {
  "id": "dataplex.projects.locations.entryLinkTypes.patch",
  "path": "v1/{+name}",
  "httpMethod": "PATCH",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
    "updateMask": {
      "location": "query",
    },
    "validateOnly": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "dataplex.projects.locations.entryLinkTypes.delete",
  "path": "v1/{+name}",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "etag": {
      "location": "query",
    },
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "dataplex.projects.locations.entryLinkTypes.list",
  "path": "v1/{+parent}/entryLinkTypes",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "filter": {
      "location": "query",
    },
    "orderBy": {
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
  authorization: z.object({
    alternateUsePermission: z.string().describe(
      "Optional. Immutable. The IAM permission grantable on the EntryGroup to allow access to instantiate EntryLinks of Knowledge Catalog owned EntryLinkTypes, only settable for Knowledge Catalog owned Types.",
    ).optional(),
  }).describe("Optional. Immutable. Authorization defined for this type.")
    .optional(),
  description: z.string().describe(
    "Optional. Description of the EntryLinkType.",
  ).optional(),
  directed: z.object({
    source: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the source entry.")
      .optional(),
    target: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the target entry.")
      .optional(),
  }).describe("Defines the configuration of a directional EntryLinkType.")
    .optional(),
  displayName: z.string().describe(
    "Optional. The display name of the EntryLinkType.",
  ).optional(),
  labels: z.record(z.string(), z.string()).describe(
    "Optional. User-defined labels for the EntryLinkType.",
  ).optional(),
  requiredAspects: z.array(z.object({
    type: z.string().describe(
      "Required. Resource name of the aspect type that is required for the entry link type.",
    ).optional(),
  })).describe(
    "List of AspectInfo containing the resource names of Aspect Types that are considered required for entry links of this type. Currently, only a single Dataplex-owned Aspect Type is allowed.",
  ).optional(),
  undirected: z.object({
    entries: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the referenced entries.")
      .optional(),
  }).describe("Defines the configuration of a non-directional EntryLinkType.")
    .optional(),
  entryLinkTypeId: z.string().describe(
    "Required. EntryLinkType identifier. * Must contain only lowercase letters, numbers and hyphens. * Must start with a letter. * Must be between 1-63 characters. * Must end with a number or a letter. * Must be unique within the Project.",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  authorization: z.object({
    alternateUsePermission: z.string(),
  }).partial().optional(),
  createTime: z.string().optional(),
  description: z.string().optional(),
  directed: z.object({
    source: z.object({
      allowAllTypes: z.boolean(),
      allowedTypes: z.object({
        names: z.array(z.string()),
      }).partial(),
      disableAuthorizedRetrieval: z.boolean(),
      disablePermissionCheck: z.boolean(),
    }).partial(),
    target: z.object({
      allowAllTypes: z.boolean(),
      allowedTypes: z.object({
        names: z.array(z.string()),
      }).partial(),
      disableAuthorizedRetrieval: z.boolean(),
      disablePermissionCheck: z.boolean(),
    }).partial(),
  }).partial().optional(),
  displayName: z.string().optional(),
  etag: z.string().optional(),
  labels: z.record(z.string(), z.unknown()).optional(),
  name: z.string(),
  requiredAspects: z.array(
    z.object({
      type: z.string(),
    }).partial(),
  ).optional(),
  uid: z.string().optional(),
  undirected: z.object({
    entries: z.object({
      allowAllTypes: z.boolean(),
      allowedTypes: z.object({
        names: z.array(z.string()),
      }).partial(),
      disableAuthorizedRetrieval: z.boolean(),
      disablePermissionCheck: z.boolean(),
    }).partial(),
  }).partial().optional(),
  updateTime: z.string().optional(),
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
  authorization: z.object({
    alternateUsePermission: z.string().describe(
      "Optional. Immutable. The IAM permission grantable on the EntryGroup to allow access to instantiate EntryLinks of Knowledge Catalog owned EntryLinkTypes, only settable for Knowledge Catalog owned Types.",
    ).optional(),
  }).describe("Optional. Immutable. Authorization defined for this type.")
    .optional(),
  description: z.string().describe(
    "Optional. Description of the EntryLinkType.",
  ).optional(),
  directed: z.object({
    source: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the source entry.")
      .optional(),
    target: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the target entry.")
      .optional(),
  }).describe("Defines the configuration of a directional EntryLinkType.")
    .optional(),
  displayName: z.string().describe(
    "Optional. The display name of the EntryLinkType.",
  ).optional(),
  labels: z.record(z.string(), z.string()).describe(
    "Optional. User-defined labels for the EntryLinkType.",
  ).optional(),
  requiredAspects: z.array(z.object({
    type: z.string().describe(
      "Required. Resource name of the aspect type that is required for the entry link type.",
    ).optional(),
  })).describe(
    "List of AspectInfo containing the resource names of Aspect Types that are considered required for entry links of this type. Currently, only a single Dataplex-owned Aspect Type is allowed.",
  ).optional(),
  undirected: z.object({
    entries: z.object({
      allowAllTypes: z.boolean().describe(
        "Optional. If true, all Entry Types are allowed. Explicitly setting this to false is not supported.",
      ).optional(),
      allowedTypes: z.object({
        names: z.array(z.string()).describe(
          'Optional. The list of Entry Types. Must be non-empty on create, with a maximum of 100 elements. Each referenced EntryType must be in global or in the same location as the EntryLinkType. Updates are additive-only (existing EntryTypes cannot be removed). The EntryTypes must be specified in the format: "projects/{project_id_or_number}/locations/{location_id}/entryTypes/{entry_type_id}".',
        ).optional(),
      }).describe("Optional. List of allowed Entry Types.").optional(),
      disableAuthorizedRetrieval: z.boolean().describe(
        "Optional. Immutable. If set to true, source system read permission check is skipped on the underlying source system resource represented by the Entry when looking up EntryLinks.",
      ).optional(),
      disablePermissionCheck: z.boolean().describe(
        "Optional. Immutable. If set to true, IAM permission validation on the authorizing target is bypassed when creating an EntryLink.",
      ).optional(),
    }).describe("Required. Entry configuration for the referenced entries.")
      .optional(),
  }).describe("Defines the configuration of a non-directional EntryLinkType.")
    .optional(),
  entryLinkTypeId: z.string().describe(
    "Required. EntryLinkType identifier. * Must contain only lowercase letters, numbers and hyphens. * Must start with a letter. * Must be between 1-63 characters. * Must end with a number or a letter. * Must be unique within the Project.",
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

/** Swamp extension model for Google Cloud Dataplex EntryLinkTypes. Registered at `@swamp/gcp/dataplex/entrylinktypes`. */
export const model = {
  type: "@swamp/gcp/dataplex/entrylinktypes",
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
      description: "Entry Link Type is a template for creating Entry Links.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a entryLinkTypes",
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
        if (g["authorization"] !== undefined) {
          body["authorization"] = g["authorization"];
        }
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["directed"] !== undefined) body["directed"] = g["directed"];
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["labels"] !== undefined) body["labels"] = g["labels"];
        if (g["requiredAspects"] !== undefined) {
          body["requiredAspects"] = g["requiredAspects"];
        }
        if (g["undirected"] !== undefined) body["undirected"] = g["undirected"];
        if (g["entryLinkTypeId"] !== undefined) {
          params["entryLinkTypeId"] = String(g["entryLinkTypeId"]);
        }
        if (g["name"] !== undefined) {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          {
            listConfig: LIST_CONFIG,
            listParams: {
              "parent": `projects/${projectId}/locations/${
                String(g["location"] ?? "")
              }`,
            },
            matchField: "displayName",
            matchValue: String(g["displayName"] ?? ""),
          },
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
      description: "Get a entryLinkTypes",
      arguments: z.object({
        identifier: z.string().describe("The name of the entryLinkTypes"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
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
    update: {
      description: "Update entryLinkTypes attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific entryLinkTypes by name (e.g. one discovered by list)",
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
        const existingName = existing["name"]?.toString();
        if (existingName && existingName.includes("/")) {
          params["name"] = existingName;
        } else {
          params["name"] = buildResourceName(
            `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
            existingName ?? g["name"]?.toString() ?? "",
          );
        }
        const body: Record<string, unknown> = {};
        if (g["description"] !== undefined) {
          body["description"] = g["description"];
        }
        if (g["directed"] !== undefined) body["directed"] = g["directed"];
        if (g["displayName"] !== undefined) {
          body["displayName"] = g["displayName"];
        }
        if (g["labels"] !== undefined) body["labels"] = g["labels"];
        if (g["requiredAspects"] !== undefined) {
          body["requiredAspects"] = g["requiredAspects"];
        }
        if (g["undirected"] !== undefined) body["undirected"] = g["undirected"];
        const updateMaskKeys = Object.keys(body);
        if (updateMaskKeys.length > 0) {
          params["updateMask"] = updateMaskKeys.join(",");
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
          PATCH_CONFIG,
          params,
          body,
          GET_CONFIG,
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
      description: "Delete the entryLinkTypes",
      arguments: z.object({
        identifier: z.string().describe("The name of the entryLinkTypes"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
          args.identifier,
        );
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
          idPaths: { "name": ["name"] },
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
      description: "Sync entryLinkTypes state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific entryLinkTypes by name (e.g. one discovered by list)",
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
          const existingName = existing.name?.toString();
          if (existingName && existingName.includes("/")) {
            params["name"] = existingName;
          } else {
            const shortName = existingName ?? g["name"]?.toString();
            if (!shortName) throw new Error("No identifier found");
            params["name"] = buildResourceName(
              `projects/${projectId}/locations/${String(g["location"] ?? "")}`,
              shortName,
            );
          }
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
      description: "List entryLinkTypes resources",
      arguments: z.object({
        filter: z.string().describe(
          'Optional. Filter request. Filters are case-sensitive. The service supports the following formats: labels.key1 = "value1" labels:key1 name = "value"These restrictions can be combined using logical operators AND and OR, and negation operators NOT and -.',
        ).optional(),
        orderBy: z.string().describe(
          "Optional. Orders the result by name or create_time fields. If not specified, the ordering is undefined.",
        ).optional(),
        pageSize: z.number().describe(
          "Optional. Maximum number of EntryLinkTypes to return. The service may return fewer than this value. If unspecified, the service returns at most 10 EntryLinkTypes. The maximum value is 1000; values above 1000 will be coerced to 1000.",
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
        if (args["filter"] !== undefined) {
          params["filter"] = String(args["filter"]);
        }
        if (args["orderBy"] !== undefined) {
          params["orderBy"] = String(args["orderBy"]);
        }
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "entryLinkTypes",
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
    get_iam_policy: {
      description: "get iam policy",
      arguments: z.object({
        options_requestedPolicyVersion: z.any().optional(),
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
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        if (args["options_requestedPolicyVersion"] !== undefined) {
          params["options.requestedPolicyVersion"] = String(
            args["options_requestedPolicyVersion"],
          );
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "dataplex.projects.locations.entryLinkTypes.getIamPolicy",
            "path": "v1/{+resource}:getIamPolicy",
            "httpMethod": "GET",
            "parameterOrder": ["resource"],
            "parameters": {
              "options.requestedPolicyVersion": { "location": "query" },
              "resource": { "location": "path", "required": true },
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
    set_iam_policy: {
      description: "set iam policy",
      arguments: z.object({
        policy: z.any().optional(),
        updateMask: z.any().optional(),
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
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["policy"] !== undefined) body["policy"] = args["policy"];
        if (args["updateMask"] !== undefined) {
          body["updateMask"] = args["updateMask"];
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "dataplex.projects.locations.entryLinkTypes.setIamPolicy",
            "path": "v1/{+resource}:setIamPolicy",
            "httpMethod": "POST",
            "parameterOrder": ["resource"],
            "parameters": {
              "resource": { "location": "path", "required": true },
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
    test_iam_permissions: {
      description: "test iam permissions",
      arguments: z.object({
        permissions: z.any().optional(),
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
        params["resource"] = existing["name"]?.toString() ??
          g["name"]?.toString() ?? "";
        const body: Record<string, unknown> = {};
        if (args["permissions"] !== undefined) {
          body["permissions"] = args["permissions"];
        }
        const result = await createResource(
          baseUrl,
          {
            "id":
              "dataplex.projects.locations.entryLinkTypes.testIamPermissions",
            "path": "v1/{+resource}:testIamPermissions",
            "httpMethod": "POST",
            "parameterOrder": ["resource"],
            "parameters": {
              "resource": { "location": "path", "required": true },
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
  },
};
