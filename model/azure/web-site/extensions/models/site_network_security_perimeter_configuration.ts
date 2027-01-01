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

// Auto-generated extension model for @swamp/azure/web-site/site-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/networkSecurityPerimeterConfigurations.
 *
 * Description for Gets the Network Security Perimeter Association Configuration for the site for the specified Network Security Perimeter Association reference.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterReference}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
    ],
  },
  "list:listNetworkSecurityPerimeterConfigurations": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterReference}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "networkSecurityPerimeterReference": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NspProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Provisioning Issue Type").nullish(),
  "severity": z.string().describe("Provisioning Issue Severity").nullish(),
  "description": z.string().describe("Provisioning Issue Description")
    .nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "Recommended ARM Ids to resolve the issue",
  ).nullish(),
  "suggestedAccessRules": z.array(z.string()).describe(
    "Recommended access rules to resolve the issue",
  ).nullish(),
});

const NspProvisioningIssue = z.looseObject({
  "name": z.string().describe("Provisioning Issue Name").nullish(),
  "properties": NspProvisioningIssueProperties.describe(
    "Provisioning Issue Properties",
  ).nullish(),
});

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe(
    "ARM URI of the Network Security Perimeter resource.",
  ).nullish(),
  "perimeterGuid": z.string().describe(
    "GUID of the Network Security Perimeter resource.",
  ).nullish(),
  "location": z.string().describe(
    "Location where the Network Security Perimeter resource.",
  ).nullish(),
});

const NspResourceAssociation = z.looseObject({
  "name": z.string().describe(
    "Network Security Perimeter Resource Association Name",
  ).nullish(),
  "accessMode": z.string().describe(
    "Network Security Perimeter Association Access Mode (Learning/Enforced)",
  ).nullish(),
});

const NspProfileAccessRuleGranularFeature = z.looseObject({
  "resourceType": z.string().describe("Resource Type of Granular Feature.")
    .nullish(),
  "features": z.array(z.string()).describe(
    "Names of applied Granular Features.",
  ).nullish(),
});

const NspSubscription = z.looseObject({
  "id": z.string().describe("Network Security Perimeter Subscription Id")
    .nullish(),
});

const NspProfileAccessRuleProperties = z.looseObject({
  "direction": z.string().describe(
    "Direction of Access Rule (Inbound/Outbound).",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "IP Address Ranges of Access Rule",
  ).nullish(),
  "serviceTags": z.array(z.string()).describe("Service Tags of Access Rule")
    .nullish(),
  "appliesTo": z.array(NspProfileAccessRuleGranularFeature).describe(
    "Granular Features of Access Rule",
  ).nullish(),
  "subscriptions": z.array(NspSubscription).describe(
    "Subscriptions of Access Rule. Not supported by App Service.",
  ).nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeter).describe(
    "NetworkSecurityPerimeter of Access Rule. Not supported by App Service.",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Fully Qualified Domain Names of Access Rule. Not supported by App Service.",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Email Addresses of Access Rule. Not supported by App Service.",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Phone Numbers of Access Rule. Not supported by App Service.",
  ).nullish(),
});

const NspProfileAccessRule = z.looseObject({
  "name": z.string().describe(
    "Name of the Network Security Perimeter Profile Access Rule.",
  ).nullish(),
  "properties": NspProfileAccessRuleProperties.describe(
    "Name of the Network Security Perimeter Profile Access Rule.",
  ).nullish(),
});

const NspProfile = z.looseObject({
  "name": z.string().describe("Name of the Network Security Perimeter Profile.")
    .nullish(),
  "accessRulesVersion": z.string().describe(
    "Access Rules Version for the Network Security Perimeter Profile.",
  ).nullish(),
  "accessRules": z.array(NspProfileAccessRule).describe(
    "Access Rules for the Network Security Perimeter Profile.",
  ).nullish(),
  "diagnosticSettingsVersion": z.string().describe(
    "Diagnostic Settings Version for the Network Security Perimeter Profile.",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe(
    "Enabled Log Categories for the Network Security Perimeter Profile.",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Reflects state of association persistence and configuration propagation to App Service Data Plane.",
  ).nullish(),
  "provisioningIssues": z.array(NspProvisioningIssue).describe(
    "Reflects any misconfigurations and failures detected while provisioning the association or while processing configuration changes.",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "Associated Network Security Perimeter resource.",
  ).nullish(),
  "resourceAssociations": NspResourceAssociation.describe(
    "Representation of Network Security Perimeter Association.",
  ).nullish(),
  "profile": NspProfile.describe(
    "Associated Network Security Perimeter Profile.",
  ).nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Name of the Network Security Perimeter Profile Access Rule.",
  ).nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "siteName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the site-network-security-perimeter-configuration (path parameter networkSecurityPerimeterReference).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/sites/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/web-site/site-network-security-perimeter-configuration`. */
export const model = {
  type: "@swamp/azure/web-site/site-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/networkSecurityPerimeterConfigurations as last read from Azure",
      schema: NetworkSecurityPerimeterConfiguration,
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
        "A site-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Description for Gets the Network Security Perimeter Association Configuration for the site for the specified Network Security Perimeter Association reference.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List site-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: listNetworkSecurityPerimeterConfigurations.",
      arguments: z.object({
        listOperation: z.enum(["listNetworkSecurityPerimeterConfigurations"])
          .default("listNetworkSecurityPerimeterConfigurations")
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
