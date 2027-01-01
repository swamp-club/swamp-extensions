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

// Auto-generated extension model for @swamp/azure/subscriptions-admin/manifest
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscriptions.Admin/manifests.
 *
 * Get the specified manifest.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/manifests/{manifestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/manifests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "manifests",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/manifests/{manifestName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "manifestName": "name",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ExtensionPropertiesDefinition = z.looseObject({
  "quotaCreateBladeName": z.string().describe("The quota create blade.")
    .nullish(),
  "resourceProviderDashboardBladeName": z.string().describe(
    "The resource provider dashboard blade.",
  ).nullish(),
});

const ResourceAccess = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
});

const ResourceAccessList = z.looseObject({
  "value": z.array(ResourceAccess).describe("List of the resource access.")
    .nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ExtensionDefinition = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "uri": z.string().describe("The Uri").nullish(),
  "properties": ExtensionPropertiesDefinition.describe(
    "The extension properties.",
  ).nullish(),
  "obsoleteBundlesBitmask": z.number().int().describe(
    "The obsolete bundles bitmask.",
  ).nullish(),
  "resourceAccess": ResourceAccessList.describe("The resource access.")
    .nullish(),
});

const ExtensionList = z.looseObject({
  "value": z.array(ExtensionDefinition).describe("List of the extensions.")
    .nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ExtensionCollectionDefinition = z.looseObject({
  "version": z.string().describe(
    "The version of the format a.b[.c[.d]]. see System.Version documentation for more details.",
  ).nullish(),
  "extensions": ExtensionList.describe("The extensions.").nullish(),
});

const AuthorizationActionMapping = z.looseObject({
  "original": z.string().describe("The original action name.").nullish(),
  "desired": z.string().describe("The desired action name.").nullish(),
});

const AuthorizationActionMappingList = z.looseObject({
  "value": z.array(AuthorizationActionMapping).describe(
    "List of the read-only actions.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const LinkedAccessCheck = z.looseObject({
  "actionName": z.string().describe("The action name.").nullish(),
  "linkedProperty": z.string().describe("The linked property.").nullish(),
  "linkedAction": z.string().describe("The linked action.").nullish(),
  "linkedActionVerb": z.string().describe("The linked action verb.").nullish(),
  "linkedType": z.string().describe("The linked type.").nullish(),
});

const LinkedAccessCheckList = z.looseObject({
  "value": z.array(LinkedAccessCheck).describe(
    "List of the linked access checks.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const LinkedNotificationRule = z.looseObject({
  "actions": z.array(z.string()).describe("List of actions.").nullish(),
});

const LinkedNotificationRuleList = z.looseObject({
  "value": z.array(LinkedNotificationRule).describe(
    "List of the linked notification rules.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const LinkedOperationRule = z.looseObject({
  "linkedOperation": z.string().describe("The linked operation.").nullish(),
  "linkedAction": z.string().describe("The linked action.").nullish(),
  "dependsOnTypes": z.array(z.string()).describe(
    "The list of resource types this rule depends on.",
  ).nullish(),
});

const LinkedOperationRuleList = z.looseObject({
  "value": z.array(LinkedOperationRule).describe(
    "List of the linked operation rules.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ApiProfile = z.looseObject({
  "profileVersion": z.string().describe("The profile version.").nullish(),
  "apiVersion": z.string().describe("The API version.").nullish(),
});

const ApiProfileList = z.looseObject({
  "value": z.array(ApiProfile).describe("List of the API profiles.").nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ResourceProviderEndpoint = z.looseObject({
  "apiVersions": z.array(z.string()).describe(
    "The API versions supported by the endpoint.",
  ).nullish(),
  "enabled": z.boolean().describe("The enabled.").nullish(),
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
});

const ResourceProviderEndpointList = z.looseObject({
  "value": z.array(ResourceProviderEndpoint).describe(
    "List of the resource provider endpoints.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ResourceType = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "routingType": z.string().describe("The resource routing type.").nullish(),
  "resourceDeletionPolicy": z.string().describe("The resource deletion policy.")
    .nullish(),
  "allowedUnauthorizedActions": z.array(z.string()).describe(
    "The allowed unauthorized actions.",
  ).nullish(),
  "authorizationActionMappings": AuthorizationActionMappingList.describe(
    "The read-only actions.",
  ).nullish(),
  "linkedAccessChecks": LinkedAccessCheckList.describe(
    "The linked access checks.",
  ).nullish(),
  "linkedNotificationRules": LinkedNotificationRuleList.describe(
    "The linked notification rules.",
  ).nullish(),
  "linkedOperationRules": LinkedOperationRuleList.describe(
    "The linked operation rules.",
  ).nullish(),
  "apiProfiles": ApiProfileList.describe("The API profiles.").nullish(),
  "endpoints": ResourceProviderEndpointList.describe(
    "The resource provider endpoints.",
  ).nullish(),
  "marketplaceType": z.string().describe(
    "The resource type behavior in the marketplace.",
  ).nullish(),
  "inGlobalLocation": z.boolean().describe(
    "A value indicating whether the resource type is in global location.",
  ).nullish(),
  "meteredResourceIds": z.array(z.string()).describe(
    "The metered resource ids.",
  ).nullish(),
});

const ResourceTypeList = z.looseObject({
  "value": z.array(ResourceType).describe("List of the resource types.")
    .nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const ResourceProviderAuthorization = z.looseObject({
  "applicationId": z.string().describe(
    "The application id of resource provider in AAD.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The role definition identifier against which a role assignment is created.",
  ).nullish(),
});

const AzureResourceHydrationAccount = z.looseObject({
  "subscriptionId": z.string().describe("The subscription identifier.")
    .nullish(),
  "accountName": z.string().describe("The account name.").nullish(),
  "encryptedKey": z.string().describe("The encrypted key.").nullish(),
  "maxChildResourceConsistencyJobLimit": z.number().int().describe(
    "The next child resource consistency job limit.",
  ).nullish(),
});

const AzureResourceHydrationAccountList = z.looseObject({
  "value": z.array(AzureResourceHydrationAccount).describe(
    "List of the resource hydration accounts.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const FanoutLinkedNotificationRule = z.looseObject({
  "actions": z.array(z.string()).describe("The list of actions.").nullish(),
  "endpoints": ResourceProviderEndpointList.describe(
    "The list of endpoint uris.",
  ).nullish(),
});

const FanoutLinkedNotificationRuleList = z.looseObject({
  "value": z.array(FanoutLinkedNotificationRule).describe(
    "List of the linked notification rules.",
  ).nullish(),
  "nextLink": z.string().describe("URI to next page.").nullish(),
});

const Manifest = z.looseObject({
  "name": z.string().describe("The unique identifier of the registration.")
    .nullish(),
  "displayName": z.string().describe("The display name.").nullish(),
  "resourceTags": z.unknown().describe("The resource tags.").nullish(),
  "namespace": z.string().describe("The namespace.").nullish(),
  "providerLocation": z.string().describe("The location of the provider.")
    .nullish(),
  "providerType": z.string().describe("The type of the provider.").nullish(),
  "enabled": z.boolean().describe(
    "A value indicating whether this resource provider is enabled.",
  ).nullish(),
  "extensionCollection": ExtensionCollectionDefinition.describe(
    "The extensions.",
  ).nullish(),
  "resourceTypes": ResourceTypeList.describe("The resource types").nullish(),
  "providerAuthorization": ResourceProviderAuthorization.describe(
    "The resource provider authorization.",
  ).nullish(),
  "resourceHydrationAccounts": AzureResourceHydrationAccountList.describe(
    "The resource hydration accounts.",
  ).nullish(),
  "linkedNotificationRules": FanoutLinkedNotificationRuleList.describe(
    "The linked notification rules.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "resourceGroupName": z.string().describe("The name of the resource group.")
    .nullish(),
  "resourceLocation": z.string().describe("The location of the resource.")
    .nullish(),
  "subscriptionId": z.string().describe(
    "The subscription ID under which RP is registered.",
  ).nullish(),
  "alwaysRoutable": z.boolean().describe(
    "A value indicating whether the manifest is always routable by all subscriptions.",
  ).nullish(),
  "routingResourceManagerType": z.string().describe(
    "The routing resource manager type.",
  ).nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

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
  "name": z.string().describe(
    "Name of the manifest (path parameter manifestName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Subscriptions.Admin/manifests. Registered at `@swamp/azure/subscriptions-admin/manifest`. */
export const model = {
  type: "@swamp/azure/subscriptions-admin/manifest",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.Subscriptions.Admin/manifests as last read from Azure",
      schema: Manifest,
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
      description: "A manifest found by list, named from its ARM ID",
      schema: Manifest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the specified manifest.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the manifest is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List manifest resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
  },
};
