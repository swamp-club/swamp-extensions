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

// Auto-generated extension model for @swamp/azure/kore-agentplatform/organization-workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Kore.AgentPlatform/organizations/workspaces.
 *
 * A Workspace resource in the Kore.AgentPlatform provider.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "list:listByOrganization": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}/linkSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceIds",
        "wire": "saaSResourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "listLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}/listLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "getDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}/getWorkspaceDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Kore.AgentPlatform",
    "resourceType": "organizations/workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Kore.AgentPlatform/organizations/{organizationName}/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OfferDetailsInput = z.object({
  "publisherId": z.string().describe("Publisher Id for the marketplace offer"),
  "offerId": z.string().describe("Offer Id for the marketplace offer"),
  "planId": z.string().describe("Plan Id for the marketplace offer").nullish(),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
});

const MarketplaceDetailsInput = z.object({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": OfferDetailsInput.describe(
    "Offer details for the marketplace that is selected by the user",
  ),
});

const WorkspacePartnerPropertiesInput = z.object({
  "name": z.string().describe(
    "Display name of the Workspace on the partner side.",
  ),
  "ownerEmail": z.string().describe("Email address of the Workspace owner.")
    .nullish(),
});

const WorkspacePropertiesInput = z.object({
  "product": z.string().describe(
    "Marketplace product selected for this Workspace. Known values: aiforwork, aiforservice.",
  ).nullish(),
  "marketplaceDetails": z.array(MarketplaceDetailsInput).describe(
    "Azure Marketplace SaaS subscriptions linked to this Workspace.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ),
  "partnerProperties": WorkspacePartnerPropertiesInput.describe(
    "Partner-specific (Kore) Workspace properties.",
  ),
});

const OfferDetailsCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
  "planId": z.string().nullish(),
  "planName": z.string().nullish(),
  "termUnit": z.string().nullish(),
  "termId": z.string().nullish(),
});

const MarketplaceDetailsCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "saasResourceId": z.string().nullish(),
  "offerDetails": OfferDetailsCreate.nullish(),
});

const WorkspacePartnerPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ownerEmail": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "product": z.string().nullish(),
  "marketplaceDetails": z.array(MarketplaceDetailsCreate).nullish(),
  "partnerProperties": WorkspacePartnerPropertiesCreate.nullish(),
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

const OfferDetails = z.looseObject({
  "publisherId": z.string().describe("Publisher Id for the marketplace offer")
    .nullish(),
  "offerId": z.string().describe("Offer Id for the marketplace offer")
    .nullish(),
  "planId": z.string().describe("Plan Id for the marketplace offer").nullish(),
  "planName": z.string().describe("Plan Name for the marketplace offer")
    .nullish(),
  "termUnit": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
  "termId": z.string().describe("Plan Display Name for the marketplace offer")
    .nullish(),
});

const MarketplaceDetails = z.looseObject({
  "subscriptionId": z.string().describe(
    "Azure subscription id for the the marketplace offer is purchased from",
  ).nullish(),
  "subscriptionStatus": z.string().describe("Marketplace subscription status")
    .nullish(),
  "saasResourceId": z.string().describe("Marketplace SaaS Resource Id")
    .nullish(),
  "offerDetails": OfferDetails.describe(
    "Offer details for the marketplace that is selected by the user",
  ).nullish(),
});

const WorkspacePartnerProperties = z.looseObject({
  "name": z.string().describe(
    "Display name of the Workspace on the partner side.",
  ).nullish(),
  "ownerEmail": z.string().describe("Email address of the Workspace owner.")
    .nullish(),
  "partnerResourceId": z.string().describe(
    'Partner-issued Workspace identifier (e.g., "ws_01...").',
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "product": z.string().describe(
    "Marketplace product selected for this Workspace.",
  ).nullish(),
  "marketplaceDetails": z.array(MarketplaceDetails).describe(
    "Azure Marketplace SaaS subscriptions linked to this Workspace.\nAt least one entry is required. Mutable to support Marketplace-driven\nplan changes.",
  ).nullish(),
  "partnerProperties": WorkspacePartnerProperties.describe(
    "Partner-specific (Kore) Workspace properties.",
  ).nullish(),
  "isDefault": z.boolean().describe(
    "Indicates whether this is the default Workspace created with the Organization.",
  ).nullish(),
  "status": z.string().describe(
    "Lifecycle status of the Workspace as reported by the Kore partner.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const WorkspaceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Workspace.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkspacePropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-workspace (path parameter workspaceName).",
  ).optional(),
  "properties": WorkspacePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Kore.AgentPlatform/organizations/workspaces. Registered at `@swamp/azure/kore-agentplatform/organization-workspace`. */
export const model = {
  type: "@swamp/azure/kore-agentplatform/organization-workspace",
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
        "Kore.AgentPlatform/organizations/workspaces as last read from Azure",
      schema: WorkspaceResource,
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
        "A organization-workspace found by list, named from its ARM ID",
      schema: WorkspaceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Workspace under an Organization.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Workspace under an Organization (long-running).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-workspace resources; each is stored as an item named from its ARM ID. Operations: listByOrganization.",
      arguments: z.object({
        listOperation: z.enum(["listByOrganization"]).default(
          "listByOrganization",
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
    "linkSaaS": {
      description:
        "Links SaaS resources to the workspace. Accepts the full list of SaaS assets to be linked.",
      arguments: z.object({
        "saaSResourceIds": z.array(z.string()).describe(
          "ARM resource IDs of the Microsoft.SaaS marketplace resources to link to this Workspace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["linkSaaS"], "linkSaaS", args, true),
    },
    "listLinkedSaaS": {
      description:
        "Returns the list of SaaS resources linked to the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLinkedSaaS"],
          "listLinkedSaaS",
          args,
          false,
        ),
    },
    "getDetails": {
      description:
        "Returns the complete Workspace details reported by Kore, including its projects.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDetails"],
          "getDetails",
          args,
          false,
        ),
    },
  },
};
