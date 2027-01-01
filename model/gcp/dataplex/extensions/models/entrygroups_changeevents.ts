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

// Auto-generated extension model for @swamp/gcp/dataplex/entrygroups-changeevents
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Dataplex EntryGroups.ChangeEvents.
 *
 * A change event represents a single change to a resource in the Knowledge Catalog.The old_state and new_state fields (of type ResourceState) represent the state of the resource before and after the change, respectively. For CREATE events, old_state is not set. For DELETE events, new_state is not set.These states are not full copies of the resource, but are stripped down to contain only: The fields that were actually modified in this change, as specified in the change_mask. Resource identifiers and required fields necessary to identify and interpret the resource: For EntryGroup: name is omitted as it is already present in ChangeEvent.resource. For Entry: entry_type (Required). name is omitted as it is already present in ChangeEvent.resource. For EntryLink: entry_link_type (Required). entry_references is included for CREATE and DELETE events. name is omitted as it is already present in ChangeEvent.resource. Modified aspects (contained within Entry or EntryLink), whose keys are listed in aspect_keys. The populated fields of each Aspect depend on how the aspect changed: For created aspects (present only in new_state): only data and, if set, aspect_source are populated. Other fields such as aspect_type and path are omitted (they can be derived from the aspect map key). For updated aspects (present in old_state and new_state): only the modified fields among data and aspect_source are populated. For example, an aspect_source-only update populates only aspect_source and omits data (omitting data does not indicate that data was cleared). Other fields such as aspect_type and path are omitted. For deleted aspects (present only in old_state): the full Aspect before deletion is populated, including aspect_type, path (for Entry), data, aspect_source (if set), and output-only metadata fields (create_time and update_time).Output-only metadata fields of the resource, create_time and update_time, are excluded from old_state and new_state as they are redundant with the ChangeEvent's own event_time.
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
  readResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/changeEvents/${shortName}`;
}

const BASE_URL = "https://dataplex.googleapis.com/";

const GET_CONFIG = {
  "id": "dataplex.projects.locations.entryGroups.changeEvents.get",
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

const LIST_CONFIG = {
  "id": "dataplex.projects.locations.entryGroups.changeEvents.list",
  "path": "v1/{+parent}/changeEvents",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "filter": {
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
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  actionType: z.string().optional(),
  aspectKeys: z.array(z.string()).optional(),
  author: z.string().optional(),
  changeMask: z.string().optional(),
  eventTime: z.string().optional(),
  name: z.string(),
  newState: z.object({
    entry: z.object({
      aspects: z.record(z.string(), z.unknown()),
      createTime: z.string(),
      entryGroupType: z.string(),
      entrySource: z.object({
        ancestors: z.array(
          z.object({
            name: z.unknown(),
            type: z.unknown(),
          }).partial(),
        ),
        createTime: z.string(),
        description: z.string(),
        displayName: z.string(),
        labels: z.record(z.string(), z.unknown()),
        location: z.string(),
        platform: z.string(),
        resource: z.string(),
        system: z.string(),
        updateTime: z.string(),
      }).partial(),
      entryType: z.string(),
      fullyQualifiedName: z.string(),
      name: z.string(),
      parentEntry: z.string(),
      updateTime: z.string(),
    }).partial(),
    entryGroup: z.object({
      changeRequestConfig: z.object({
        approverEmails: z.array(z.string()),
      }).partial(),
      createTime: z.string(),
      description: z.string(),
      displayName: z.string(),
      etag: z.string(),
      labels: z.record(z.string(), z.unknown()),
      name: z.string(),
      transferStatus: z.string(),
      type: z.string(),
      uid: z.string(),
      updateTime: z.string(),
    }).partial(),
    entryLink: z.object({
      aspects: z.record(z.string(), z.unknown()),
      createTime: z.string(),
      entryLinkType: z.string(),
      entryReferences: z.array(
        z.object({
          name: z.string(),
          path: z.string(),
          type: z.string(),
        }).partial(),
      ),
      name: z.string(),
      updateTime: z.string(),
    }).partial(),
  }).partial().optional(),
  oldState: z.object({
    entry: z.object({
      aspects: z.record(z.string(), z.unknown()),
      createTime: z.string(),
      entryGroupType: z.string(),
      entrySource: z.object({
        ancestors: z.array(
          z.object({
            name: z.unknown(),
            type: z.unknown(),
          }).partial(),
        ),
        createTime: z.string(),
        description: z.string(),
        displayName: z.string(),
        labels: z.record(z.string(), z.unknown()),
        location: z.string(),
        platform: z.string(),
        resource: z.string(),
        system: z.string(),
        updateTime: z.string(),
      }).partial(),
      entryType: z.string(),
      fullyQualifiedName: z.string(),
      name: z.string(),
      parentEntry: z.string(),
      updateTime: z.string(),
    }).partial(),
    entryGroup: z.object({
      changeRequestConfig: z.object({
        approverEmails: z.array(z.string()),
      }).partial(),
      createTime: z.string(),
      description: z.string(),
      displayName: z.string(),
      etag: z.string(),
      labels: z.record(z.string(), z.unknown()),
      name: z.string(),
      transferStatus: z.string(),
      type: z.string(),
      uid: z.string(),
      updateTime: z.string(),
    }).partial(),
    entryLink: z.object({
      aspects: z.record(z.string(), z.unknown()),
      createTime: z.string(),
      entryLinkType: z.string(),
      entryReferences: z.array(
        z.object({
          name: z.string(),
          path: z.string(),
          type: z.string(),
        }).partial(),
      ),
      name: z.string(),
      updateTime: z.string(),
    }).partial(),
  }).partial().optional(),
  resource: z.string().optional(),
  resourceType: z.string().optional(),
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
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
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

/** Swamp extension model for Google Cloud Dataplex EntryGroups.ChangeEvents. Registered at `@swamp/gcp/dataplex/entrygroups-changeevents`. */
export const model = {
  type: "@swamp/gcp/dataplex/entrygroups-changeevents",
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
        "A change event represents a single change to a resource in the Knowledge Cata...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a changeEvents",
      arguments: z.object({
        identifier: z.string().describe("The name of the changeEvents"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          String(g["parent"] ?? ""),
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
    sync: {
      description: "Sync changeEvents state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific changeEvents by name (e.g. one discovered by list)",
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
              String(g["parent"] ?? ""),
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
      description: "List changeEvents resources",
      arguments: z.object({
        filter: z.string().describe(
          "Optional. Filter expression to restrict the returned change events. Supported filter fields and operators: - resource: Exact match (=) or prefix match (:). - resource_type: Exact match (=). - action_type: Exact match (=). - author: Exact match (=). - event_time: Relational operators (>, >=, <, <=). - aspect_keys: Has element operator (:). Filters by modified aspect keys.String equality (=) and aspect_keys (:) support * wildcards. * cannot be escaped to match a literal asterisk in these operators (\\* is still treated as a wildcard), whereas resource: performs a literal prefix match.",
        ).optional(),
        pageSize: z.number().describe(
          "Optional. Maximum number of ChangeEvents to return. The service may return fewer than this value. If unspecified, at most 10 events will be returned. The maximum value is 100; values above 100 will be coerced to 100.",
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
        if (g["parent"] !== undefined) params["parent"] = String(g["parent"]);
        if (args["filter"] !== undefined) {
          params["filter"] = String(args["filter"]);
        }
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "changeEvents",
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
