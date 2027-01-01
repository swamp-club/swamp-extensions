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

// Auto-generated extension model for @swamp/azure/managedservices/marketplace-registration-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedServices/marketplaceRegistrationDefinitions.
 *
 * Get the marketplace registration definition for the marketplace identifier.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/marketplaceRegistrationDefinitions/{marketplaceIdentifier}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.ManagedServices/marketplaceRegistrationDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedServices",
    "resourceType": "marketplaceRegistrationDefinitions",
    "instancePath":
      "/{scope}/providers/Microsoft.ManagedServices/marketplaceRegistrationDefinitions/{marketplaceIdentifier}",
    "pathParams": {
      "scope": "scope",
      "marketplaceIdentifier": "name",
    },
    "knownApiVersions": [
      "2022-10-01",
      "2022-01-01-preview",
      "2020-02-01-preview",
      "2019-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Authorization = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ).nullish(),
  "delegatedRoleDefinitionIds": z.array(z.string()).describe(
    "The delegatedRoleDefinitionIds field is required when the roleDefinitionId refers to the User Access Administrator Role. It is the list of role definition ids which define all the permissions that the user in the authorization can assign to other principals.",
  ).nullish(),
});

const EligibleApprover = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
});

const JustInTimeAccessPolicy = z.looseObject({
  "multiFactorAuthProvider": z.string().describe(
    "The multi-factor authorization provider to be used for just-in-time access requests.",
  ).nullish(),
  "maximumActivationDuration": z.string().describe(
    "The maximum access duration in ISO 8601 format for just-in-time access requests.",
  ).nullish(),
  "managedByTenantApprovers": z.array(EligibleApprover).describe(
    "The list of managedByTenant approvers for the eligible authorization.",
  ).nullish(),
});

const EligibleAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The identifier of the Azure Active Directory principal.",
  ).nullish(),
  "principalIdDisplayName": z.string().describe(
    "The display name of the Azure Active Directory principal.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The identifier of the Azure built-in role that defines the permissions that the Azure Active Directory principal will have on the projected scope.",
  ).nullish(),
  "justInTimeAccessPolicy": JustInTimeAccessPolicy.describe(
    "The just-in-time access policy setting.",
  ).nullish(),
});

const MarketplaceRegistrationDefinitionProperties = z.looseObject({
  "managedByTenantId": z.string().describe(
    "The identifier of the managedBy tenant.",
  ).nullish(),
  "authorizations": z.array(Authorization).describe(
    "The collection of authorization objects describing the access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ).nullish(),
  "eligibleAuthorizations": z.array(EligibleAuthorization).describe(
    "The collection of eligible authorization objects describing the just-in-time access Azure Active Directory principals in the managedBy tenant will receive on the delegated resource in the managed tenant.",
  ).nullish(),
  "offerDisplayName": z.string().describe("The marketplace offer display name.")
    .nullish(),
  "publisherDisplayName": z.string().describe(
    "The marketplace publisher display name.",
  ).nullish(),
  "planDisplayName": z.string().describe("The marketplace plan display name.")
    .nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe("Azure Marketplace plan name.").nullish(),
  "publisher": z.string().describe("Azure Marketplace publisher ID.").nullish(),
  "product": z.string().describe("Azure Marketplace product code.").nullish(),
  "version": z.string().describe("Azure Marketplace plan's version.").nullish(),
});

const MarketplaceRegistrationDefinition = z.looseObject({
  "properties": MarketplaceRegistrationDefinitionProperties.describe(
    "The properties of the marketplace registration definition.",
  ).nullish(),
  "plan": Plan.describe(
    "The details for the Managed Services offer’s plan in Azure Marketplace.",
  ).nullish(),
  "id": z.string().describe(
    "The fully qualified path of the marketplace registration definition.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the Azure resource (Microsoft.ManagedServices/marketplaceRegistrationDefinitions).",
  ).nullish(),
  "name": z.string().describe(
    "The name of the marketplace registration definition.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this marketplace-registration-definition applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the marketplace-registration-definition (path parameter marketplaceIdentifier).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ManagedServices/marketplaceRegistrationDefinitions. Registered at `@swamp/azure/managedservices/marketplace-registration-definition`. */
export const model = {
  type: "@swamp/azure/managedservices/marketplace-registration-definition",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, name",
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
        "Microsoft.ManagedServices/marketplaceRegistrationDefinitions as last read from Azure",
      schema: MarketplaceRegistrationDefinition,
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
        "A marketplace-registration-definition found by list, named from its ARM ID",
      schema: MarketplaceRegistrationDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the marketplace registration definition for the marketplace identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the marketplace-registration-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List marketplace-registration-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter query parameter to filter managed services resources by.",
        ).optional(),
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
  },
};
