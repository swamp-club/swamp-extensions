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

// Auto-generated extension model for @swamp/gcp/sqladmin/customermanagedcertificates
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud SQL Admin CustomerManagedCertificates.
 *
 * Customer managed certificate SSL configuration.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readViaList,
  storeDeleted,
  updateResource,
} from "./_lib/gcp.ts";

const BASE_URL = "https://sqladmin.googleapis.com/";

const UPDATE_CONFIG = {
  "id": "sql.customerManagedCertificates.update",
  "path":
    "v1/projects/{project}/instances/{instance}/customerManagedCertificates/{certificateBundle}",
  "httpMethod": "PATCH",
  "parameterOrder": [
    "project",
    "instance",
    "certificateBundle",
  ],
  "parameters": {
    "certificateBundle": {
      "location": "path",
      "required": true,
    },
    "instance": {
      "location": "path",
      "required": true,
    },
    "project": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "sql.customerManagedCertificates.delete",
  "path":
    "v1/projects/{project}/instances/{instance}/customerManagedCertificates/{certificateBundle}",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "project",
    "instance",
    "certificateBundle",
  ],
  "parameters": {
    "certificateBundle": {
      "location": "path",
      "required": true,
    },
    "instance": {
      "location": "path",
      "required": true,
    },
    "project": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "sql.customerManagedCertificates.list",
  "path":
    "v1/projects/{project}/instances/{instance}/customerManagedCertificates",
  "httpMethod": "GET",
  "parameterOrder": [
    "project",
    "instance",
  ],
  "parameters": {
    "instance": {
      "location": "path",
      "required": true,
    },
    "project": {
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
  allowMissing: z.boolean().describe(
    "Optional. If set to true, and the customer managed certificate bundle configuration is not found, a new customer managed certificate bundle configuration will be created. In this situation, `update_mask` is ignored.",
  ).optional(),
  customerManagedCertificateConfig: z.object({
    bundle: z.string().describe(
      "Output only. The name of the customer managed certificate configuration. This name will be used to identify a certificate bundle.",
    ).optional(),
    customerManagedCertificates: z.array(z.object({
      certificateType: z.enum([
        "CERTIFICATE_TYPE_UNSPECIFIED",
        "CERTIFICATE_TYPE_PEER_SERVER_CA",
        "CERTIFICATE_TYPE_PEER_CLIENT_KEY",
        "CERTIFICATE_TYPE_PEER_CLIENT_CERTIFICATE",
      ]).describe("Required. The certificate type.").optional(),
      content: z.string().describe(
        "Required. Input only. The PEM-encoded certificate or key content in base64 format.",
      ).optional(),
      filePath: z.string().describe(
        "Output only. File path of the PEM-encoded certificate or key content on the database virtual machine. This path can be used by database extensions or plugins (for example, to configure `pglogical` in PostgreSQL) that need to reference the certificate or key file directly on the VM's filesystem, ex: certs/c1/server-ca.pem",
      ).optional(),
    })).describe(
      "Required. The server CA certificate, client key and client certificate. You can specify up to 3 certificates in a bundle.",
    ).optional(),
    intent: z.enum(["INTENT_UNSPECIFIED", "PG_LOGICAL", "NATIVE_REPLICATION"])
      .describe(
        "Required. The intent for this customer managed certificate configuration.",
      ).optional(),
    primaryDnsRecord: z.object({
      dns: z.string().describe("Required. The DNS name.").optional(),
      ipv4Address: z.string().describe("Required. The IP address.").optional(),
    }).describe(
      "DNS name associated with the primary instance in a replication topology. This is needed to insert a DNS entry in a replica VM.",
    ).optional(),
  }).describe(
    "Required. The customer managed certificate bundle SSL configuration to update.",
  ).optional(),
  updateMask: z.string().describe("Optional. The list of fields to be updated.")
    .optional(),
  instance: z.string().describe(
    "Required. Cloud SQL instance ID. This does not include the project ID.",
  ),
});

const StateSchema = z.object({
  bundle: z.string().optional(),
  customerManagedCertificates: z.array(
    z.object({
      certificateType: z.string(),
      content: z.string(),
      filePath: z.string(),
    }).partial(),
  ).optional(),
  intent: z.string().optional(),
  primaryDnsRecord: z.object({
    dns: z.string(),
    ipv4Address: z.string(),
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
  allowMissing: z.boolean().describe(
    "Optional. If set to true, and the customer managed certificate bundle configuration is not found, a new customer managed certificate bundle configuration will be created. In this situation, `update_mask` is ignored.",
  ).optional(),
  customerManagedCertificateConfig: z.object({
    bundle: z.string().describe(
      "Output only. The name of the customer managed certificate configuration. This name will be used to identify a certificate bundle.",
    ).optional(),
    customerManagedCertificates: z.array(z.object({
      certificateType: z.enum([
        "CERTIFICATE_TYPE_UNSPECIFIED",
        "CERTIFICATE_TYPE_PEER_SERVER_CA",
        "CERTIFICATE_TYPE_PEER_CLIENT_KEY",
        "CERTIFICATE_TYPE_PEER_CLIENT_CERTIFICATE",
      ]).describe("Required. The certificate type.").optional(),
      content: z.string().describe(
        "Required. Input only. The PEM-encoded certificate or key content in base64 format.",
      ).optional(),
      filePath: z.string().describe(
        "Output only. File path of the PEM-encoded certificate or key content on the database virtual machine. This path can be used by database extensions or plugins (for example, to configure `pglogical` in PostgreSQL) that need to reference the certificate or key file directly on the VM's filesystem, ex: certs/c1/server-ca.pem",
      ).optional(),
    })).describe(
      "Required. The server CA certificate, client key and client certificate. You can specify up to 3 certificates in a bundle.",
    ).optional(),
    intent: z.enum(["INTENT_UNSPECIFIED", "PG_LOGICAL", "NATIVE_REPLICATION"])
      .describe(
        "Required. The intent for this customer managed certificate configuration.",
      ).optional(),
    primaryDnsRecord: z.object({
      dns: z.string().describe("Required. The DNS name.").optional(),
      ipv4Address: z.string().describe("Required. The IP address.").optional(),
    }).describe(
      "DNS name associated with the primary instance in a replication topology. This is needed to insert a DNS entry in a replica VM.",
    ).optional(),
  }).describe(
    "Required. The customer managed certificate bundle SSL configuration to update.",
  ).optional(),
  updateMask: z.string().describe("Optional. The list of fields to be updated.")
    .optional(),
  instance: z.string().describe(
    "Required. Cloud SQL instance ID. This does not include the project ID.",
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

/** Swamp extension model for Google Cloud SQL Admin CustomerManagedCertificates. Registered at `@swamp/gcp/sqladmin/customermanagedcertificates`. */
export const model = {
  type: "@swamp/gcp/sqladmin/customermanagedcertificates",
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
      description: "Customer managed certificate SSL configuration.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a customerManagedCertificates",
      arguments: z.object({
        identifier: z.string().describe(
          "The name of the customerManagedCertificates",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["instance"] !== undefined) {
          params["instance"] = String(g["instance"]);
        }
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
      description: "Update customerManagedCertificates attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific customerManagedCertificates by name (e.g. one discovered by list)",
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
        if (g["instance"] !== undefined) {
          params["instance"] = String(g["instance"]);
        } else if (existing["instance"]) {
          params["instance"] = String(existing["instance"]);
        }
        const resourceId = existing["name"]?.toString() ??
          g["name"]?.toString();
        if (!resourceId) {
          throw new Error(
            "No identifier found in existing state or globalArgs",
          );
        }
        params["certificateBundle"] = resourceId;
        const body: Record<string, unknown> = {};
        if (g["allowMissing"] !== undefined) {
          body["allowMissing"] = g["allowMissing"];
        }
        if (g["customerManagedCertificateConfig"] !== undefined) {
          body["customerManagedCertificateConfig"] =
            g["customerManagedCertificateConfig"];
        }
        if (g["updateMask"] !== undefined) body["updateMask"] = g["updateMask"];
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
      description: "Delete the customerManagedCertificates",
      arguments: z.object({
        identifier: z.string().describe(
          "The name of the customerManagedCertificates",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["instance"] !== undefined) {
          params["instance"] = String(g["instance"]);
        }
        params["certificateBundle"] = args.identifier;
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
          idPaths: { "certificateBundle": ["name"] },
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
      description: "Sync customerManagedCertificates state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific customerManagedCertificates by name (e.g. one discovered by list)",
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
          if (g["instance"] !== undefined) {
            params["instance"] = String(g["instance"]);
          } else if (existing["instance"]) {
            params["instance"] = String(existing["instance"]);
          }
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
      description: "List customerManagedCertificates resources",
      arguments: z.object({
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
        if (g["instance"] !== undefined) {
          params["instance"] = String(g["instance"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "customerManagedCertificates",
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
