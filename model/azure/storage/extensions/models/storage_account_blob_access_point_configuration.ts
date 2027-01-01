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

// Auto-generated extension model for @swamp/azure/storage/storage-account-blob-access-point-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Storage/storageAccounts/blobAccessPointConfigurations.
 *
 * A BlobAccessPointConfiguration is a tracked Azure resource modeled as a sub-resource of a Storage Account.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
    ],
  },
  "list:listByStorageAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "testExistingConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}/testExistingConnection",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "uniqueId",
        "wire": "uniqueId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Storage",
    "resourceType": "storageAccounts/blobAccessPointConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/blobAccessPointConfigurations/{blobAccessPointConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "blobAccessPointConfigurationName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BlobAccessPointEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "connectionType": z.literal("Endpoint"),
  "endpoint": z.string().nullish(),
  "tlsVerification": z.string().nullish(),
});

const BlobAccessPointPrivateLinkConnectionPropertiesCreate: z.ZodType = z
  .object({
    "connectionType": z.literal("PrivateLink"),
    "privateLinkIdType": z.string().nullish(),
    "privateLinkId": z.string().nullish(),
    "privateLinkGroupId": z.string().nullish(),
    "privateLinkLocation": z.string().nullish(),
    "requestMessage": z.string().nullish(),
    "endpoint": z.string().nullish(),
    "tlsVerification": z.string().nullish(),
  });

const BlobAccessPointConnectionPropertiesCreate: z.ZodType = z.union([
  BlobAccessPointEndpointConnectionPropertiesCreate,
  BlobAccessPointPrivateLinkConnectionPropertiesCreate,
  z.object({
    "connectionType": z.string().nullish(),
  }),
]);

const BlobAccessPointAccessKeyAuthPropertiesCreate: z.ZodType = z.object({
  "authType": z.literal("AccessKey"),
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
  "signingRegion": z.string().nullish(),
  "hostOverride": z.string().nullish(),
});

const BlobAccessPointRemoteAuthPropertiesCreate: z.ZodType = z.union([
  BlobAccessPointAccessKeyAuthPropertiesCreate,
  z.object({
    "authType": z.string().nullish(),
  }),
]);

const BlobAccessPointNetAppOntapSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("NetAppOntap"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointAzureNetAppFilesSourcePropertiesCreate: z.ZodType = z
  .object({
    "sourceType": z.literal("AzureNetAppFiles"),
    "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
  });

const BlobAccessPointDellOneFsSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("DellOneFs"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointQumuloSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("Qumulo"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointCommvaultSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("Commvault"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointNasuniSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("Nasuni"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointGenericS3SourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.literal("S3Compatible"),
  "connection": BlobAccessPointConnectionPropertiesCreate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesCreate.nullish(),
});

const BlobAccessPointSourcePropertiesCreate: z.ZodType = z.union([
  BlobAccessPointNetAppOntapSourcePropertiesCreate,
  BlobAccessPointAzureNetAppFilesSourcePropertiesCreate,
  BlobAccessPointDellOneFsSourcePropertiesCreate,
  BlobAccessPointQumuloSourcePropertiesCreate,
  BlobAccessPointCommvaultSourcePropertiesCreate,
  BlobAccessPointNasuniSourcePropertiesCreate,
  BlobAccessPointGenericS3SourcePropertiesCreate,
  z.object({
    "sourceType": z.string().nullish(),
  }),
]);

const BlobAccessPointConfigurationPropertiesCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "description": z.string().nullish(),
  "source": BlobAccessPointSourcePropertiesCreate.nullish(),
});

const BlobAccessPointEndpointConnectionPropertiesUpdateUpdate: z.ZodType = z
  .object({
    "connectionType": z.literal("Endpoint"),
    "tlsVerification": z.string().nullish(),
  });

const BlobAccessPointPrivateLinkConnectionPropertiesUpdateUpdate: z.ZodType = z
  .object({
    "connectionType": z.literal("PrivateLink"),
    "tlsVerification": z.string().nullish(),
  });

const BlobAccessPointConnectionPropertiesUpdateUpdate: z.ZodType = z.union([
  BlobAccessPointEndpointConnectionPropertiesUpdateUpdate,
  BlobAccessPointPrivateLinkConnectionPropertiesUpdateUpdate,
  z.object({
    "connectionType": z.string().nullish(),
  }),
]);

const BlobAccessPointAccessKeyAuthPropertiesUpdateUpdate: z.ZodType = z.object({
  "authType": z.literal("AccessKey"),
  "accessKeyId": z.string().nullish(),
  "secretAccessKey": z.string().nullish(),
  "signingRegion": z.string().nullish(),
  "hostOverride": z.string().nullish(),
});

const BlobAccessPointRemoteAuthPropertiesUpdateUpdate: z.ZodType = z.union([
  BlobAccessPointAccessKeyAuthPropertiesUpdateUpdate,
  z.object({
    "authType": z.string().nullish(),
  }),
]);

const BlobAccessPointNetAppOntapSourcePropertiesUpdateUpdate: z.ZodType = z
  .object({
    "sourceType": z.literal("NetAppOntap"),
    "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
  });

const BlobAccessPointAzureNetAppFilesSourcePropertiesUpdateUpdate: z.ZodType = z
  .object({
    "sourceType": z.literal("AzureNetAppFiles"),
    "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
  });

const BlobAccessPointDellOneFsSourcePropertiesUpdateUpdate: z.ZodType = z
  .object({
    "sourceType": z.literal("DellOneFs"),
    "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
  });

const BlobAccessPointQumuloSourcePropertiesUpdateUpdate: z.ZodType = z.object({
  "sourceType": z.literal("Qumulo"),
  "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
});

const BlobAccessPointCommvaultSourcePropertiesUpdateUpdate: z.ZodType = z
  .object({
    "sourceType": z.literal("Commvault"),
    "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
  });

const BlobAccessPointNasuniSourcePropertiesUpdateUpdate: z.ZodType = z.object({
  "sourceType": z.literal("Nasuni"),
  "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
  "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
});

const BlobAccessPointGenericS3SourcePropertiesUpdateUpdate: z.ZodType = z
  .object({
    "sourceType": z.literal("S3Compatible"),
    "connection": BlobAccessPointConnectionPropertiesUpdateUpdate.nullish(),
    "auth": BlobAccessPointRemoteAuthPropertiesUpdateUpdate.nullish(),
  });

const BlobAccessPointSourcePropertiesUpdateUpdate: z.ZodType = z.union([
  BlobAccessPointNetAppOntapSourcePropertiesUpdateUpdate,
  BlobAccessPointAzureNetAppFilesSourcePropertiesUpdateUpdate,
  BlobAccessPointDellOneFsSourcePropertiesUpdateUpdate,
  BlobAccessPointQumuloSourcePropertiesUpdateUpdate,
  BlobAccessPointCommvaultSourcePropertiesUpdateUpdate,
  BlobAccessPointNasuniSourcePropertiesUpdateUpdate,
  BlobAccessPointGenericS3SourcePropertiesUpdateUpdate,
  z.object({
    "sourceType": z.string().nullish(),
  }),
]);

const BlobAccessPointConfigurationPropertiesUpdateUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "description": z.string().nullish(),
  "source": BlobAccessPointSourcePropertiesUpdateUpdate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const BlobAccessPointSourceProperties = z.looseObject({
  "sourceType": z.string().describe(
    "The source type. This value determines the remaining shape of the source object.",
  ).nullish(),
});

const BlobAccessPointConfigurationProperties = z.looseObject({
  "uniqueId": z.string().describe(
    "The system-generated unique identifier of the configuration.",
  ).nullish(),
  "state": z.string().describe(
    "The configuration state. A configuration is created in the Active state when this value is not specified.",
  ).nullish(),
  "description": z.string().describe(
    "An arbitrary description of the Blob Access Point configuration.",
  ).nullish(),
  "lastConnectionTestStatus": z.string().describe(
    "The status of the most recent connection test.",
  ).nullish(),
  "lastConnectionTestTimestamp": z.string().describe(
    "The timestamp of the most recent connection test.",
  ).nullish(),
  "lastConnectionTestErrorMessage": z.string().describe(
    "The normalized and redacted error from the most recent failed connection test.",
  ).nullish(),
  "source": BlobAccessPointSourceProperties.describe(
    "Information about the backing data source.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const BlobAccessPointConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Blob Access Point configuration.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": BlobAccessPointConfigurationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BlobAccessPointConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BlobAccessPointConfigurationPropertiesUpdateUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the storage-account-blob-access-point-configuration (path parameter blobAccessPointConfigurationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "state": z.string().describe(
      "The configuration state. A configuration is created in the Active state when this value is not specified. Known values: Active, Inactive.",
    ).nullish(),
    "description": z.string().describe(
      "An arbitrary description of the Blob Access Point configuration.",
    ).nullish(),
    "source": z.looseObject({
      "sourceType": z.union([
        z.string(),
        z.literal("NetAppOntap"),
        z.literal("AzureNetAppFiles"),
        z.literal("DellOneFs"),
        z.literal("Qumulo"),
        z.literal("Commvault"),
        z.literal("Nasuni"),
        z.literal("S3Compatible"),
      ]).describe(
        "The source type. This value determines the remaining shape of the source object. Known values: NetAppOntap, AzureNetAppFiles, DellOneFs, Qumulo, Commvault, Nasuni, S3Compatible.",
      ).nullish(),
      "connection": z.looseObject({
        "connectionType": z.union([
          z.string(),
          z.literal("Endpoint"),
          z.literal("PrivateLink"),
        ]).describe(
          "The connection type. This value determines the remaining shape of the connection object. Known values: Endpoint, PrivateLink.",
        ).nullish(),
        "endpoint": z.string().describe(
          "The backing endpoint, including its protocol, host, optional port, and optional path. Set at create; cannot change.",
        ).nullish(),
        "tlsVerification": z.string().describe(
          "TLS certificate verification behavior. Defaults to Perform when not specified. Known values: Perform, Skip.",
        ).nullish(),
        "privateLinkIdType": z.string().describe(
          "Indicates that privateLinkId contains an Azure resource ID. Known values: ResourceId. Set at create; cannot change.",
        ).nullish(),
        "privateLinkId": z.string().describe(
          "The Azure resource ID of the backing Private Link service. Set at create; cannot change.",
        ).nullish(),
        "privateLinkGroupId": z.string().describe(
          "The Private Link group ID, when required by the backing resource. Set at create; cannot change.",
        ).nullish(),
        "privateLinkLocation": z.string().describe(
          "The Azure region in which the private endpoint is provisioned. Set at create; cannot change.",
        ).nullish(),
        "requestMessage": z.string().describe(
          "The connection request message sent to the Private Link owner. Set at create; cannot change.",
        ).nullish(),
      }).describe(
        "Details for connecting to the backing data source. The connection target is fixed when the configuration is created; only the TLS verification behavior can be changed afterwards.",
      ).nullish(),
      "auth": z.looseObject({
        "authType": z.union([z.string(), z.literal("AccessKey")]).describe(
          "The authentication type. This value determines the remaining shape of the authentication object. Known values: AccessKey.",
        ).nullish(),
        "accessKeyId": z.string().describe("The access key ID.").nullish(),
        "secretAccessKey": z.string().meta({ sensitive: true }).describe(
          "The secret access key. This value is never returned by read or list operations.",
        ).nullish(),
        "signingRegion": z.string().describe(
          "The region used by the request-signing algorithm. Defaults to 'us-east-1' when not specified.",
        ).nullish(),
        "hostOverride": z.string().describe(
          "The host used when computing request signatures. The endpoint host is used by default.",
        ).nullish(),
      }).describe("Details for authenticating to the backing data source.")
        .nullish(),
    }).describe("Information about the backing data source.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Storage/storageAccounts/blobAccessPointConfigurations. Registered at `@swamp/azure/storage/storage-account-blob-access-point-configuration`. */
export const model = {
  type: "@swamp/azure/storage/storage-account-blob-access-point-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, name, tags, location, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Storage/storageAccounts/blobAccessPointConfigurations as last read from Azure",
      schema: BlobAccessPointConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A storage-account-blob-access-point-configuration found by list, named from its ARM ID",
      schema: BlobAccessPointConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the storage-account-blob-access-point-configuration, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Get the specified Blob Access Point configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the storage-account-blob-access-point-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Blob Access Point configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Blob Access Point configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List storage-account-blob-access-point-configuration resources; each is stored as an item named from its ARM ID. Operations: listByStorageAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByStorageAccount"]).default(
          "listByStorageAccount",
        )
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
    "testExistingConnection": {
      description:
        "Test the connection configured on an existing Blob Access Point configuration.",
      arguments: z.object({
        "uniqueId": z.string().describe(
          "The system-generated unique identifier of the Blob Access Point configuration, as returned by a read operation. This value must match the configuration named in the request path, and is required so that a configuration which was deleted and recreated under the same name is not tested by mistake.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testExistingConnection"],
          "testExistingConnection",
          args,
          true,
        ),
    },
  },
};
