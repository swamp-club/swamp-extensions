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

// Auto-generated extension model for @swamp/azure/billingbenefits/reservation-order-alias
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BillingBenefits/reservationOrderAliases.
 *
 * Reservation order alias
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.BillingBenefits/reservationOrderAliases/{reservationOrderAliasName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.BillingBenefits/reservationOrderAliases/{reservationOrderAliasName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BillingBenefits",
    "resourceType": "reservationOrderAliases",
    "instancePath":
      "/providers/Microsoft.BillingBenefits/reservationOrderAliases/{reservationOrderAliasName}",
    "pathParams": {
      "reservationOrderAliasName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-12-01-preview",
      "2025-05-01-preview",
      "2024-11-01-preview",
      "2022-11-01",
    ],
    "fieldVersions": [
      [
        "properties.appliedScopeProperties.benefitFilter",
        "2026-06-01",
        null,
      ],
      [
        "properties.renewAction",
        "2026-06-01",
        null,
      ],
      [
        "properties.benefitStartTime",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceSkuInput = z.object({
  "name": z.string().nullish(),
});

const AppliedScopePropertiesInput = z.object({
  "tenantId": z.string().describe("Tenant ID where the benefit is applied.")
    .nullish(),
  "managementGroupId": z.string().describe(
    "Fully-qualified identifier of the management group where the benefit must be applied.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Fully-qualified identifier of the subscription.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "Fully-qualified identifier of the resource group.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "benefitFilter": z.string().describe(
    'A filter string passed to downstream services to categorize and apply usage benefits to specific resource models. Expected format: "key/value" (e.g., "contractId/2025 H2CPU"). The value is not validated by BillingBenefits and is forwarded as-is.',
  ).nullish(),
});

const ReservationOrderAliasRequestPropertiesReservedResourcePropertiesInput = z
  .object({
    "instanceFlexibility": z.string().describe(
      "Turning this on will apply the reservation discount to other VMs in the same VM size group. Known values: On, Off.",
    ).nullish(),
  });

const ReservationOrderAliasRequestPropertiesInput = z.object({
  "displayName": z.string().describe("Display name").nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing the benefit",
  ).nullish(),
  "term": z.string().describe(
    "Represent benefit term in ISO 8601 format. Known values: P1M, P1Y, P3Y, P5Y.",
  ).nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans. Known values: P1M.",
  ).nullish(),
  "appliedScopeType": z.string().describe(
    "Type of the Applied Scope. Known values: Single, Shared, ManagementGroup.",
  ).nullish(),
  "appliedScopeProperties": AppliedScopePropertiesInput.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "Total Quantity of the SKUs purchased in the Reservation.",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewAction": z.string().describe(
    "Represents the renewal action for a reservation to be a new purchase or existing renewal. Known values: CreateNew, RenewExisting.",
  ).nullish(),
  "reservedResourceType": z.string().describe(
    "The type of the resource that is being reserved. Known values: VirtualMachines, SqlDatabases, SuseLinux, CosmosDb, RedHat, SqlDataWarehouse, VMwareCloudSimple, RedHatOsa, Databricks, AppService, ManagedDisk, BlockBlob, RedisCache, AzureDataExplorer, MySql, MariaDb, PostgreSql, DedicatedHost, SapHana, SqlAzureHybridBenefit, AVS, DataFactory, NetAppStorage, AzureFiles, SqlEdge, VirtualMachineSoftware.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Azure Hybrid Benefit needs to be reviewed.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "reservedResourceProperties":
    ReservationOrderAliasRequestPropertiesReservedResourcePropertiesInput
      .describe(
        "Properties specific to each reserved resource type. Not required if not applicable.",
      ).nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AppliedScopePropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "managementGroupId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroupId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "benefitFilter": z.string().nullish(),
});

const ReservationOrderAliasRequestPropertiesReservedResourcePropertiesCreate:
  z.ZodType = z.object({
    "instanceFlexibility": z.string().nullish(),
  });

const ReservationOrderAliasRequestPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "billingScopeId": z.string().nullish(),
  "term": z.string().nullish(),
  "billingPlan": z.string().nullish(),
  "appliedScopeType": z.string().nullish(),
  "appliedScopeProperties": AppliedScopePropertiesCreate.nullish(),
  "quantity": z.number().int().nullish(),
  "renew": z.boolean().nullish(),
  "renewAction": z.string().nullish(),
  "reservedResourceType": z.string().nullish(),
  "reviewDateTime": z.string().nullish(),
  "benefitStartTime": z.string().nullish(),
  "reservedResourceProperties":
    ReservationOrderAliasRequestPropertiesReservedResourcePropertiesCreate
      .nullish(),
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

const AppliedScopeProperties = z.looseObject({
  "tenantId": z.string().describe("Tenant ID where the benefit is applied.")
    .nullish(),
  "managementGroupId": z.string().describe(
    "Fully-qualified identifier of the management group where the benefit must be applied.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Fully-qualified identifier of the subscription.",
  ).nullish(),
  "resourceGroupId": z.string().describe(
    "Fully-qualified identifier of the resource group.",
  ).nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "benefitFilter": z.string().describe(
    'A filter string passed to downstream services to categorize and apply usage benefits to specific resource models. Expected format: "key/value" (e.g., "contractId/2025 H2CPU"). The value is not validated by BillingBenefits and is forwarded as-is.',
  ).nullish(),
});

const ReservationOrderAliasResponsePropertiesReservedResourceProperties = z
  .looseObject({
    "instanceFlexibility": z.string().describe(
      "Turning this on will apply the reservation discount to other VMs in the same VM size group.",
    ).nullish(),
  });

const ReservationOrderAliasResponseProperties = z.looseObject({
  "displayName": z.string().describe("Display name").nullish(),
  "reservationOrderId": z.string().describe(
    "Identifier of the reservation order created",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
  "billingScopeId": z.string().describe(
    "Subscription that will be charged for purchasing the benefit",
  ).nullish(),
  "term": z.string().describe("Represent benefit term in ISO 8601 format.")
    .nullish(),
  "billingPlan": z.string().describe(
    "Represents the billing plan in ISO 8601 format. Required only for monthly billing plans.",
  ).nullish(),
  "appliedScopeType": z.string().describe("Type of the Applied Scope.")
    .nullish(),
  "appliedScopeProperties": AppliedScopeProperties.describe(
    "Properties specific to applied scope type. Not required if not applicable.",
  ).nullish(),
  "quantity": z.number().int().describe(
    "Total Quantity of the SKUs purchased in the Reservation.",
  ).nullish(),
  "renew": z.boolean().describe(
    "Setting this to true will automatically purchase a new benefit on the expiration date time.",
  ).nullish(),
  "renewAction": z.string().describe(
    "Represents the renewal action for a reservation to be a new purchase or existing renewal.",
  ).nullish(),
  "renewalPurchaseDateTime": z.string().describe(
    "This is the date-time when the reservation was renewed.",
  ).nullish(),
  "reservedResourceType": z.string().describe(
    "The type of the resource that is being reserved.",
  ).nullish(),
  "reviewDateTime": z.string().describe(
    "This is the date-time when the Reservation needs to be reviewed.",
  ).nullish(),
  "benefitStartTime": z.string().describe(
    "This is the DateTime when the reservation benefit started.",
  ).nullish(),
  "reservedResourceProperties":
    ReservationOrderAliasResponsePropertiesReservedResourceProperties.describe(
      "Properties specific to each reserved resource type. Not required if not applicable.",
    ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().nullish(),
});

const ReservationOrderAliasResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the reservation order alias").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReservationOrderAliasResponseProperties.describe(
    "Reservation order alias response properties",
  ).nullish(),
  "sku": ResourceSku.describe("Reservation order SKU").nullish(),
  "location": z.string().describe(
    "The Azure Region where the reserved resource lives.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": ResourceSkuCreate.nullish(),
  "location": z.string().nullish(),
  "properties": ReservationOrderAliasRequestPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["sku"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the reservation-order-alias (path parameter reservationOrderAliasName).",
  ).optional(),
  "sku": ResourceSkuInput.describe("Reservation order SKU").nullish(),
  "location": z.string().describe(
    "The Azure Region where the reservation benefits are applied to.",
  ).nullish(),
  "properties": ReservationOrderAliasRequestPropertiesInput.describe(
    "Reservation order alias request properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BillingBenefits/reservationOrderAliases. Registered at `@swamp/azure/billingbenefits/reservation-order-alias`. */
export const model = {
  type: "@swamp/azure/billingbenefits/reservation-order-alias",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.BillingBenefits/reservationOrderAliases as last read from Azure",
      schema: ReservationOrderAliasResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the reservation-order-alias, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a reservation order alias.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the reservation-order-alias is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
