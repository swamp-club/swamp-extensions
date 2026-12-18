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

// Auto-generated extension model for @swamp/azure/applink/app-link-member
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppLink/appLinks/appLinkMembers.
 *
 * Get a member of an Azure Kubernetes Application Network resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
  "list:listByAppLink": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
  "listByAppLinkMember": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}/upgradeHistories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppLink",
    "resourceType": "appLinks/appLinkMembers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppLink/appLinks/{appLinkName}/appLinkMembers/{appLinkMemberName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "appLinkName": "appLinkName",
      "appLinkMemberName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2025-08-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2026-11-01",
        null,
      ],
      [
        "location",
        "2026-11-01",
        null,
      ],
      [
        "properties",
        "2026-11-01",
        null,
      ],
      [
        "properties.clusterType",
        "2026-11-01",
        null,
      ],
      [
        "properties.metadata",
        "2026-11-01",
        null,
      ],
      [
        "properties.metadata.resourceId",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile.mode",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile.fullyManagedUpgradeProfile",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile.fullyManagedUpgradeProfile.releaseChannel",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile.selfManagedUpgradeProfile",
        "2026-11-01",
        null,
      ],
      [
        "properties.upgradeProfile.selfManagedUpgradeProfile.version",
        "2026-11-01",
        null,
      ],
      [
        "properties.observabilityProfile",
        "2026-11-01",
        null,
      ],
      [
        "properties.observabilityProfile.metrics",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile.eastWestGateway",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile.eastWestGateway.visibility",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile.privateConnect",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile.privateConnect.subnetResourceId",
        "2026-11-01",
        null,
      ],
      [
        "properties.connectivityProfile.network",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetadataInput = z.object({
  "resourceId": z.string().describe(
    "Resource ID Set at create; cannot change.",
  ),
});

const FullyManagedUpgradeProfileInput = z.object({
  "releaseChannel": z.string().describe(
    "Release channel Known values: Rapid, Stable.",
  ),
});

const SelfManagedUpgradeProfileInput = z.object({
  "version": z.string().describe("Istio version"),
});

const UpgradeProfileInput = z.object({
  "mode": z.string().describe(
    "Upgrade mode. Known values: FullyManaged, SelfManaged.",
  ),
  "fullyManagedUpgradeProfile": FullyManagedUpgradeProfileInput.describe(
    "Fully managed upgrade profile.",
  ).nullish(),
  "selfManagedUpgradeProfile": SelfManagedUpgradeProfileInput.describe(
    "Self managed upgrade profile.",
  ).nullish(),
});

const MetricsProfileInput = z.object({});

const ObservabilityProfileInput = z.object({
  "metrics": MetricsProfileInput.describe("Metrics configuration").nullish(),
});

const EastWestGatewayProfileInput = z.object({
  "visibility": z.string().describe(
    "East-West gateway visibility. Known values: Internal, External.",
  ),
});

const PrivateConnectProfileInput = z.object({
  "subnetResourceId": z.string().describe(
    "Delegated Subnet to AppLink. Set at create; cannot change.",
  ),
});

const ConnectivityProfileInput = z.object({
  "eastWestGateway": EastWestGatewayProfileInput.describe(
    "East-West gateway profile.",
  ).nullish(),
  "privateConnect": PrivateConnectProfileInput.describe(
    "Private connect profile.",
  ).nullish(),
  "network": z.string().describe(
    "The network name for an Azure Kubernetes Application Network member.",
  ).nullish(),
});

const AppLinkMemberPropertiesInput = z.object({
  "clusterType": z.string().describe(
    "Cluster type Known values: AKS. Set at create; cannot change.",
  ).nullish(),
  "metadata": MetadataInput.describe("AppLink Member Metadata"),
  "upgradeProfile": UpgradeProfileInput.describe("Upgrade profile.").nullish(),
  "observabilityProfile": ObservabilityProfileInput.describe(
    "Observability profile",
  ).nullish(),
  "connectivityProfile": ConnectivityProfileInput.describe(
    "Connectivity profile.",
  ).nullish(),
});

const MetadataCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const FullyManagedUpgradeProfileCreate: z.ZodType = z.object({
  "releaseChannel": z.string().nullish(),
});

const SelfManagedUpgradeProfileCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const UpgradeProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "fullyManagedUpgradeProfile": FullyManagedUpgradeProfileCreate.nullish(),
  "selfManagedUpgradeProfile": SelfManagedUpgradeProfileCreate.nullish(),
});

const MetricsProfileCreate: z.ZodType = z.object({});

const ObservabilityProfileCreate: z.ZodType = z.object({
  "metrics": MetricsProfileCreate.nullish(),
});

const EastWestGatewayProfileCreate: z.ZodType = z.object({
  "visibility": z.string().nullish(),
});

const PrivateConnectProfileCreate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
});

const ConnectivityProfileCreate: z.ZodType = z.object({
  "eastWestGateway": EastWestGatewayProfileCreate.nullish(),
  "privateConnect": PrivateConnectProfileCreate.nullish(),
  "network": z.string().nullish(),
});

const AppLinkMemberPropertiesCreate: z.ZodType = z.object({
  "clusterType": z.string().nullish(),
  "metadata": MetadataCreate.nullish(),
  "upgradeProfile": UpgradeProfileCreate.nullish(),
  "observabilityProfile": ObservabilityProfileCreate.nullish(),
  "connectivityProfile": ConnectivityProfileCreate.nullish(),
});

const FullyManagedUpgradeProfileUpdateUpdate: z.ZodType = z.object({
  "releaseChannel": z.string().nullish(),
});

const SelfManagedUpgradeProfileUpdateUpdate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const UpgradeProfileUpdateUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "fullyManagedUpgradeProfile": FullyManagedUpgradeProfileUpdateUpdate
    .nullish(),
  "selfManagedUpgradeProfile": SelfManagedUpgradeProfileUpdateUpdate.nullish(),
});

const EastWestGatewayProfileUpdateUpdate: z.ZodType = z.object({
  "visibility": z.string().nullish(),
});

const ConnectivityProfileUpdateUpdate: z.ZodType = z.object({
  "eastWestGateway": EastWestGatewayProfileUpdateUpdate.nullish(),
  "network": z.string().nullish(),
});

const AppLinkMemberUpdatePropertiesUpdate: z.ZodType = z.object({
  "upgradeProfile": UpgradeProfileUpdateUpdate.nullish(),
  "connectivityProfile": ConnectivityProfileUpdateUpdate.nullish(),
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

const Metadata = z.looseObject({
  "resourceId": z.string().describe("Resource ID").nullish(),
});

const FullyManagedUpgradeProfile = z.looseObject({
  "releaseChannel": z.string().describe("Release channel").nullish(),
});

const SelfManagedUpgradeProfile = z.looseObject({
  "version": z.string().describe("Istio version").nullish(),
});

const UpgradeProfile = z.looseObject({
  "mode": z.string().describe("Upgrade mode.").nullish(),
  "fullyManagedUpgradeProfile": FullyManagedUpgradeProfile.describe(
    "Fully managed upgrade profile.",
  ).nullish(),
  "selfManagedUpgradeProfile": SelfManagedUpgradeProfile.describe(
    "Self managed upgrade profile.",
  ).nullish(),
});

const MetricsProfile = z.looseObject({
  "metricsEndpoint": z.string().describe("Metrics endpoint URL").nullish(),
});

const ObservabilityProfile = z.looseObject({
  "metrics": MetricsProfile.describe("Metrics configuration").nullish(),
});

const EastWestGatewayProfile = z.looseObject({
  "visibility": z.string().describe("East-West gateway visibility.").nullish(),
});

const PrivateConnectProfile = z.looseObject({
  "subnetResourceId": z.string().describe("Delegated Subnet to AppLink.")
    .nullish(),
});

const ConnectivityProfile = z.looseObject({
  "eastWestGateway": EastWestGatewayProfile.describe(
    "East-West gateway profile.",
  ).nullish(),
  "privateConnect": PrivateConnectProfile.describe("Private connect profile.")
    .nullish(),
  "network": z.string().describe(
    "The network name for an Azure Kubernetes Application Network member.",
  ).nullish(),
  "controlPlaneFqdn": z.string().describe(
    "Fully qualified hostname of the member's managed control plane. Available after its DNS record is assigned; doesn't include a scheme, port, or path.",
  ).nullish(),
});

const AppLinkMemberProperties = z.looseObject({
  "clusterType": z.string().describe("Cluster type").nullish(),
  "metadata": Metadata.describe("AppLink Member Metadata").nullish(),
  "upgradeProfile": UpgradeProfile.describe("Upgrade profile.").nullish(),
  "observabilityProfile": ObservabilityProfile.describe("Observability profile")
    .nullish(),
  "connectivityProfile": ConnectivityProfile.describe("Connectivity profile.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
});

const AppLinkMember = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": AppLinkMemberProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppLinkMemberPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AppLinkMemberUpdatePropertiesUpdate.nullish(),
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
  "appLinkName": z.string().describe("Path parameter appLinkName.").optional(),
  "name": z.string().describe(
    "Name of the app-link-member (path parameter appLinkMemberName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "clusterType": z.string().describe(
      "Cluster type Known values: AKS. Set at create; cannot change.",
    ).nullish(),
    "metadata": MetadataInput.describe("AppLink Member Metadata").nullish(),
    "upgradeProfile": z.object({
      "mode": z.string().describe(
        "Upgrade mode. Known values: FullyManaged, SelfManaged.",
      ).nullish(),
      "fullyManagedUpgradeProfile": z.object({
        "releaseChannel": z.string().describe(
          "Release channel Known values: Rapid, Stable.",
        ).nullish(),
      }).describe("Fully managed upgrade profile.").nullish(),
      "selfManagedUpgradeProfile": z.object({
        "version": z.string().describe("Istio version").nullish(),
      }).describe("Self managed upgrade profile.").nullish(),
    }).describe("Upgrade profile.").nullish(),
    "observabilityProfile": ObservabilityProfileInput.describe(
      "Observability profile",
    ).nullish(),
    "connectivityProfile": z.object({
      "eastWestGateway": z.object({
        "visibility": z.string().describe(
          "East-West gateway visibility. Known values: Internal, External.",
        ).nullish(),
      }).describe("East-West gateway profile.").nullish(),
      "privateConnect": PrivateConnectProfileInput.describe(
        "Private connect profile.",
      ).nullish(),
      "network": z.string().describe(
        "The network name for an Azure Kubernetes Application Network member.",
      ).nullish(),
    }).describe("Connectivity profile.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AppLink/appLinks/appLinkMembers. Registered at `@swamp/azure/applink/app-link-member`. */
export const model = {
  type: "@swamp/azure/applink/app-link-member",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AppLink/appLinks/appLinkMembers as last read from Azure",
      schema: AppLinkMember,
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
      description: "A app-link-member found by list, named from its ARM ID",
      schema: AppLinkMember,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the app-link-member, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get a member of an Azure Kubernetes Application Network resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the app-link-member is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a member of an Azure Kubernetes Application Network resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Remove a member from an Azure Kubernetes Application Network resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List app-link-member resources; each is stored as an item named from its ARM ID. Operations: listByAppLink.",
      arguments: z.object({
        listOperation: z.enum(["listByAppLink"]).default("listByAppLink")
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
    "listByAppLinkMember": {
      description:
        "List the upgrade history of an Azure Kubernetes Application Network member.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByAppLinkMember"],
          "listByAppLinkMember",
          args,
          false,
        ),
    },
  },
};
