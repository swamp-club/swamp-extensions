// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/hybridconnectivity/public-cloud-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridConnectivity/publicCloudConnectors.
 *
 * Public Cloud Connector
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/publicCloudConnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "testPermissions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}/testPermissions",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridConnectivity",
    "resourceType": "publicCloudConnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridConnectivity/publicCloudConnectors/{publicCloudConnector}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "publicCloudConnector": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
      "2024-12-01",
    ],
    "fieldVersions": [
      [
        "properties.gcpCloudProfile",
        "2027-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AwsCloudProfileInput = z.object({
  "accountId": z.string().describe(
    "Account id for the AWS account. Set at create; cannot change.",
  ),
  "excludedAccounts": z.array(z.string()).describe(
    "List of AWS accounts which need to be excluded.",
  ).nullish(),
  "isOrganizationalAccount": z.boolean().describe(
    "Boolean value that indicates whether the account is organizational or not. True represents organization account, whereas false represents a single account. Set at create; cannot change.",
  ).nullish(),
});

const GcpProjectPropertiesInput = z.object({
  "projectNumber": z.string().describe(
    "The project number of the GCP project. Set at create; cannot change.",
  ),
  "projectId": z.string().describe(
    "The project id of the GCP project. Set at create; cannot change.",
  ),
});

const GcpOrganizationPropertiesInput = z.object({
  "organizationId": z.string().describe(
    "The organization id of the GCP organization. Set at create; cannot change.",
  ),
  "managementProjectNumber": z.string().describe(
    "The project number of the management project under the GCP organization. Set at create; cannot change.",
  ),
  "managementProjectId": z.string().describe(
    "The project Id of the management project under the GCP organization. Set at create; cannot change.",
  ),
  "excludedProjectNumbers": z.array(z.string()).describe(
    "List of GCP projects which need to be excluded. Set at create; cannot change.",
  ).nullish(),
  "excludedFolderIds": z.array(z.string()).describe(
    "List of GCP folders which need to be excluded. Set at create; cannot change.",
  ).nullish(),
});

const GcpCloudProfileInput = z.object({
  "projectProperties": GcpProjectPropertiesInput.describe(
    "The project properties of the GCP project. Set at create; cannot change.",
  ).nullish(),
  "organizationProperties": GcpOrganizationPropertiesInput.describe(
    "The organization properties of the GCP organization. Set at create; cannot change.",
  ).nullish(),
});

const PublicCloudConnectorPropertiesInput = z.object({
  "awsCloudProfile": AwsCloudProfileInput.describe("Cloud profile for AWS.")
    .nullish(),
  "gcpCloudProfile": GcpCloudProfileInput.describe("Cloud profile for GCP.")
    .nullish(),
  "hostType": z.string().describe(
    "Host cloud the public cloud connector. Known values: AWS, GCP. Set at create; cannot change.",
  ),
});

const AwsCloudProfileCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "excludedAccounts": z.array(z.string()).nullish(),
  "isOrganizationalAccount": z.boolean().nullish(),
});

const GcpProjectPropertiesCreate: z.ZodType = z.object({
  "projectNumber": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const GcpOrganizationPropertiesCreate: z.ZodType = z.object({
  "organizationId": z.string().nullish(),
  "managementProjectNumber": z.string().nullish(),
  "managementProjectId": z.string().nullish(),
  "excludedProjectNumbers": z.array(z.string()).nullish(),
  "excludedFolderIds": z.array(z.string()).nullish(),
});

const GcpCloudProfileCreate: z.ZodType = z.object({
  "projectProperties": GcpProjectPropertiesCreate.nullish(),
  "organizationProperties": GcpOrganizationPropertiesCreate.nullish(),
});

const PublicCloudConnectorPropertiesCreate: z.ZodType = z.object({
  "awsCloudProfile": AwsCloudProfileCreate.nullish(),
  "gcpCloudProfile": GcpCloudProfileCreate.nullish(),
  "hostType": z.string().nullish(),
});

const AwsCloudProfileUpdateUpdate: z.ZodType = z.object({
  "excludedAccounts": z.array(z.string()).nullish(),
});

const GcpOrganizationPropertiesUpdateUpdate: z.ZodType = z.object({
  "excludedProjectNumbers": z.array(z.string()).nullish(),
  "excludedFolderIds": z.array(z.string()).nullish(),
});

const GcpCloudProfileUpdateUpdate: z.ZodType = z.object({
  "organizationProperties": GcpOrganizationPropertiesUpdateUpdate.nullish(),
});

const PublicCloudConnectorPropertiesUpdateUpdate: z.ZodType = z.object({
  "awsCloudProfile": AwsCloudProfileUpdateUpdate.nullish(),
  "gcpCloudProfile": GcpCloudProfileUpdateUpdate.nullish(),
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

const AwsCloudProfile = z.looseObject({
  "accountId": z.string().describe("Account id for the AWS account.").nullish(),
  "excludedAccounts": z.array(z.string()).describe(
    "List of AWS accounts which need to be excluded.",
  ).nullish(),
  "isOrganizationalAccount": z.boolean().describe(
    "Boolean value that indicates whether the account is organizational or not. True represents organization account, whereas false represents a single account.",
  ).nullish(),
});

const GcpProjectProperties = z.looseObject({
  "projectNumber": z.string().describe("The project number of the GCP project.")
    .nullish(),
  "projectId": z.string().describe("The project id of the GCP project.")
    .nullish(),
});

const GcpOrganizationProperties = z.looseObject({
  "organizationId": z.string().describe(
    "The organization id of the GCP organization.",
  ).nullish(),
  "managementProjectNumber": z.string().describe(
    "The project number of the management project under the GCP organization.",
  ).nullish(),
  "managementProjectId": z.string().describe(
    "The project Id of the management project under the GCP organization.",
  ).nullish(),
  "excludedProjectNumbers": z.array(z.string()).describe(
    "List of GCP projects which need to be excluded.",
  ).nullish(),
  "excludedFolderIds": z.array(z.string()).describe(
    "List of GCP folders which need to be excluded.",
  ).nullish(),
});

const GcpCloudProfile = z.looseObject({
  "projectProperties": GcpProjectProperties.describe(
    "The project properties of the GCP project.",
  ).nullish(),
  "organizationProperties": GcpOrganizationProperties.describe(
    "The organization properties of the GCP organization.",
  ).nullish(),
});

const PublicCloudConnectorProperties = z.looseObject({
  "awsCloudProfile": AwsCloudProfile.describe("Cloud profile for AWS.")
    .nullish(),
  "gcpCloudProfile": GcpCloudProfile.describe("Cloud profile for GCP.")
    .nullish(),
  "hostType": z.string().describe("Host cloud the public cloud connector.")
    .nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
  "connectorPrimaryIdentifier": z.string().describe(
    "Connector primary identifier.",
  ).nullish(),
});

const PublicCloudConnector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Represent public cloud connectors resource.")
    .nullish(),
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
  "properties": PublicCloudConnectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "kind": z.string().describe("The kind of the public cloud connector.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PublicCloudConnectorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PublicCloudConnectorPropertiesUpdateUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the public-cloud-connector (path parameter publicCloudConnector).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "awsCloudProfile": z.object({
      "accountId": z.string().describe(
        "Account id for the AWS account. Set at create; cannot change.",
      ).nullish(),
      "excludedAccounts": z.array(z.string()).describe(
        "List of AWS accounts which need to be excluded.",
      ).nullish(),
      "isOrganizationalAccount": z.boolean().describe(
        "Boolean value that indicates whether the account is organizational or not. True represents organization account, whereas false represents a single account. Set at create; cannot change.",
      ).nullish(),
    }).describe("Cloud profile for AWS.").nullish(),
    "gcpCloudProfile": z.object({
      "projectProperties": GcpProjectPropertiesInput.describe(
        "The project properties of the GCP project. Set at create; cannot change.",
      ).nullish(),
      "organizationProperties": z.object({
        "organizationId": z.string().describe(
          "The organization id of the GCP organization. Set at create; cannot change.",
        ).nullish(),
        "managementProjectNumber": z.string().describe(
          "The project number of the management project under the GCP organization. Set at create; cannot change.",
        ).nullish(),
        "managementProjectId": z.string().describe(
          "The project Id of the management project under the GCP organization. Set at create; cannot change.",
        ).nullish(),
        "excludedProjectNumbers": z.array(z.string()).describe(
          "List of GCP projects which need to be excluded. Set at create; cannot change.",
        ).nullish(),
        "excludedFolderIds": z.array(z.string()).describe(
          "List of GCP folders which need to be excluded. Set at create; cannot change.",
        ).nullish(),
      }).describe(
        "The organization properties of the GCP organization. Set at create; cannot change.",
      ).nullish(),
    }).describe("Cloud profile for GCP.").nullish(),
    "hostType": z.string().describe(
      "Host cloud the public cloud connector. Known values: AWS, GCP. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.HybridConnectivity/publicCloudConnectors. Registered at `@swamp/azure/hybridconnectivity/public-cloud-connector`. */
export const model = {
  type: "@swamp/azure/hybridconnectivity/public-cloud-connector",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.HybridConnectivity/publicCloudConnectors as last read from Azure",
      schema: PublicCloudConnector,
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
        "A public-cloud-connector found by list, named from its ARM ID",
      schema: PublicCloudConnector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the public-cloud-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a PublicCloudConnector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the public-cloud-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a PublicCloudConnector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a PublicCloudConnector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List public-cloud-connector resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "testPermissions": {
      description: "A long-running resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testPermissions"],
          "testPermissions",
          args,
          true,
        ),
    },
  },
};
