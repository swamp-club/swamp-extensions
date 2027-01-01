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

// Auto-generated extension model for @swamp/azure/security/location-alert-at-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/locations/alerts.
 *
 * Security alert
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
  },
  "list:listSubscriptionLevelByRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
  },
  "updateSubscriptionLevelStateToDismiss": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/dismiss",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
  },
  "updateSubscriptionLevelStateToResolve": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/resolve",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
    ],
  },
  "updateSubscriptionLevelStateToActivate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/activate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
    ],
  },
  "updateSubscriptionLevelStateToInProgress": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/inProgress",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-01-01",
    ],
  },
  "updateSubscriptionLevelAlertStateToReactivate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}/reactivate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
      "2015-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "locations/alerts",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/locations/{ascLocation}/alerts/{alertName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "ascLocation": "ascLocation",
      "alertName": "name",
    },
    "knownApiVersions": [
      "2022-01-01",
      "2021-11-01",
      "2021-01-01",
      "2020-01-01",
      "2019-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const ResourceIdentifier = z.looseObject({
  "type": z.string().describe(
    "There can be multiple identifiers of different type per alert, this field specify the identifier type.",
  ).nullish(),
});

const AlertEntity = z.looseObject({
  "type": z.string().describe("Type of entity").nullish(),
});

const AlertPropertiesSupportingEvidence = z.looseObject({
  "type": z.string().describe("Type of the supportingEvidence").nullish(),
});

const AlertProperties = z.looseObject({
  "version": z.string().describe("Schema version.").nullish(),
  "alertType": z.string().describe(
    "Unique identifier for the detection logic (all alert instances from the same detection logic will have the same alertType).",
  ).nullish(),
  "systemAlertId": z.string().describe("Unique identifier for the alert.")
    .nullish(),
  "productComponentName": z.string().describe(
    "The name of Azure Security Center pricing tier which powering this alert. Learn more: https://docs.microsoft.com/en-us/azure/security-center/security-center-pricing",
  ).nullish(),
  "alertDisplayName": z.string().describe("The display name of the alert.")
    .nullish(),
  "description": z.string().describe(
    "Description of the suspicious activity that was detected.",
  ).nullish(),
  "severity": z.string().describe(
    "The risk level of the threat that was detected. Learn more: https://docs.microsoft.com/en-us/azure/security-center/security-center-alerts-overview#how-are-alerts-classified.",
  ).nullish(),
  "intent": z.string().describe(
    "The kill chain related intent behind the alert. For list of supported values, and explanations of Azure Security Center's supported kill chain intents.",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "The UTC time of the first event or activity included in the alert in ISO8601 format.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The UTC time of the last event or activity included in the alert in ISO8601 format.",
  ).nullish(),
  "resourceIdentifiers": z.array(ResourceIdentifier).describe(
    "The resource identifiers that can be used to direct the alert to the right product exposure group (tenant, workspace, subscription etc.). There can be multiple identifiers of different type per alert.",
  ).nullish(),
  "remediationSteps": z.array(z.string()).describe(
    "Manual action items to take to remediate the alert.",
  ).nullish(),
  "vendorName": z.string().describe(
    "The name of the vendor that raises the alert.",
  ).nullish(),
  "status": z.string().describe("The life cycle status of the alert.")
    .nullish(),
  "extendedLinks": z.array(z.record(z.string(), z.string().nullable()))
    .describe("Links related to the alert").nullish(),
  "alertUri": z.string().describe(
    "A direct link to the alert page in Azure Portal.",
  ).nullish(),
  "timeGeneratedUtc": z.string().describe(
    "The UTC time the alert was generated in ISO8601 format.",
  ).nullish(),
  "productName": z.string().describe(
    "The name of the product which published this alert (Microsoft Sentinel, Microsoft Defender for Identity, Microsoft Defender for Endpoint, Microsoft Defender for Office, Microsoft Defender for Cloud Apps, and so on).",
  ).nullish(),
  "processingEndTimeUtc": z.string().describe(
    "The UTC processing end time of the alert in ISO8601 format.",
  ).nullish(),
  "entities": z.array(AlertEntity).describe(
    "A list of entities related to the alert.",
  ).nullish(),
  "isIncident": z.boolean().describe(
    "This field determines whether the alert is an incident (a compound grouping of several alerts) or a single alert.",
  ).nullish(),
  "correlationKey": z.string().describe(
    "Key for corelating related alerts. Alerts with the same correlation key considered to be related.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Custom properties for the alert.",
  ).nullish(),
  "compromisedEntity": z.string().describe(
    "The display name of the resource most related to this alert.",
  ).nullish(),
  "techniques": z.array(z.string()).describe(
    "kill chain related techniques behind the alert.",
  ).nullish(),
  "subTechniques": z.array(z.string()).describe(
    "Kill chain related sub-techniques behind the alert.",
  ).nullish(),
  "supportingEvidence": AlertPropertiesSupportingEvidence.describe(
    "Changing set of properties depending on the supportingEvidence type.",
  ).nullish(),
});

const Alert = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the alert object").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertProperties.describe("describes security alert properties.")
    .nullish(),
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
  "ascLocation": z.string().describe("Path parameter ascLocation.").optional(),
  "name": z.string().describe(
    "Name of the location-alert-at-subscription (path parameter alertName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Security/locations/alerts. Registered at `@swamp/azure/security/location-alert-at-subscription`. */
export const model = {
  type: "@swamp/azure/security/location-alert-at-subscription",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, ascLocation, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: updateSubscriptionLevelAlertStateToReactivate",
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
        "Microsoft.Security/locations/alerts as last read from Azure",
      schema: Alert,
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
        "A location-alert-at-subscription found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get an alert that is associated with a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-alert-at-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-alert-at-subscription resources; each is stored as an item named from its ARM ID. Operations: listSubscriptionLevelByRegion.",
      arguments: z.object({
        listOperation: z.enum(["listSubscriptionLevelByRegion"]).default(
          "listSubscriptionLevelByRegion",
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
    "updateSubscriptionLevelStateToDismiss": {
      description: "Update the alert's state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSubscriptionLevelStateToDismiss"],
          "updateSubscriptionLevelStateToDismiss",
          args,
          true,
        ),
    },
    "updateSubscriptionLevelStateToResolve": {
      description: "Update the alert's state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSubscriptionLevelStateToResolve"],
          "updateSubscriptionLevelStateToResolve",
          args,
          true,
        ),
    },
    "updateSubscriptionLevelStateToActivate": {
      description: "Update the alert's state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSubscriptionLevelStateToActivate"],
          "updateSubscriptionLevelStateToActivate",
          args,
          true,
        ),
    },
    "updateSubscriptionLevelStateToInProgress": {
      description: "Update the alert's state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSubscriptionLevelStateToInProgress"],
          "updateSubscriptionLevelStateToInProgress",
          args,
          true,
        ),
    },
    "updateSubscriptionLevelAlertStateToReactivate": {
      description: "Update the alert's state",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSubscriptionLevelAlertStateToReactivate"],
          "updateSubscriptionLevelAlertStateToReactivate",
          args,
          true,
        ),
    },
  },
};
