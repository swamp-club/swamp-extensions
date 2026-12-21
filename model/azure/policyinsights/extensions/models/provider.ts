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

// Auto-generated extension model for @swamp/azure/policyinsights/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PolicyInsights operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "getMetadata": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.PolicyInsights/policyEvents/$metadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-04-04",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "policyStatesGetMetadata": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.PolicyInsights/policyStates/$metadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "policyMetadataNonResourceList": {
    "verb": "GET",
    "path": "/providers/Microsoft.PolicyInsights/policyMetadata",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
  },
  "checkAtSubscriptionScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/checkPolicyRestrictions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceDetails",
        "wire": "resourceDetails",
      },
      {
        "arg": "pendingFields",
        "wire": "pendingFields",
      },
      {
        "arg": "includeAuditEffect",
        "wire": "includeAuditEffect",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "triggerSubscriptionEvaluation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
  },
  "checkAtResourceGroupScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/checkPolicyRestrictions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceDetails",
        "wire": "resourceDetails",
      },
      {
        "arg": "pendingFields",
        "wire": "pendingFields",
      },
      {
        "arg": "includeAuditEffect",
        "wire": "includeAuditEffect",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "triggerResourceGroupEvaluation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "getMetadata": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/$metadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesGetMetadata": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/$metadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyMetadataNonResourceList": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyMetadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "checkAtSubscriptionScope": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "checkPolicyRestrictions",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [],
  },
  "triggerSubscriptionEvaluation": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/latest/triggerEvaluation",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "checkAtResourceGroupScope": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "checkPolicyRestrictions",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [],
  },
  "triggerResourceGroupEvaluation": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/latest/triggerEvaluation",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
};

const CheckRestrictionsResourceDetailsInput = z.object({
  "resourceContent": z.unknown().describe(
    "The resource content. This should include whatever properties are already known and can be a partial set of all resource properties.",
  ),
  "apiVersion": z.string().describe("The api-version of the resource content.")
    .nullish(),
  "scope": z.string().describe(
    "The scope where the resource is being created. For example, if the resource is a child resource this would be the parent resource's resource ID.",
  ).nullish(),
});

const PendingFieldInput = z.object({
  "field": z.string().describe(
    "The name of the field. This can be a top-level property like 'name' or 'type' or an Azure Policy field alias.",
  ),
  "values": z.array(z.string()).describe(
    "The list of potential values for the field that should be evaluated against Azure Policy.",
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
});

/** Swamp extension model for Microsoft.PolicyInsights operations. Registered at `@swamp/azure/policyinsights/provider`. */
export const model = {
  type: "@swamp/azure/policyinsights/provider",
  version: "2026.12.21.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "getMetadata": {
      description: "Gets OData metadata XML document.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getMetadata"],
          OPS["getMetadata"],
          "getMetadata",
          args,
          false,
        ),
    },
    "policyStatesGetMetadata": {
      description: "Gets OData metadata XML document.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesGetMetadata"],
          OPS["policyStatesGetMetadata"],
          "policyStatesGetMetadata",
          args,
          false,
        ),
    },
    "policyMetadataNonResourceList": {
      description: "Get a list of the policy metadata resources.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyMetadataNonResourceList"],
          OPS["policyMetadataNonResourceList"],
          "policyMetadataNonResourceList",
          args,
          false,
        ),
    },
    "checkAtSubscriptionScope": {
      description:
        "Checks what restrictions Azure Policy will place on a resource within a subscription.",
      arguments: z.object({
        "resourceDetails": CheckRestrictionsResourceDetailsInput.describe(
          "The information about the resource that will be evaluated.",
        ).nullish(),
        "pendingFields": z.array(PendingFieldInput).describe(
          "The list of fields and values that should be evaluated for potential restrictions.",
        ).nullish(),
        "includeAuditEffect": z.boolean().describe(
          "Whether to include policies with the 'audit' effect in the results. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAtSubscriptionScope"],
          OPS["checkAtSubscriptionScope"],
          "checkAtSubscriptionScope",
          args,
          false,
        ),
    },
    "triggerSubscriptionEvaluation": {
      description:
        "Triggers a policy evaluation scan for all the resources under the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerSubscriptionEvaluation"],
          OPS["triggerSubscriptionEvaluation"],
          "triggerSubscriptionEvaluation",
          args,
          false,
        ),
    },
    "checkAtResourceGroupScope": {
      description:
        "Checks what restrictions Azure Policy will place on a resource within a resource group. Use this when the resource group the resource will be created in is already known.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceDetails": CheckRestrictionsResourceDetailsInput.describe(
          "The information about the resource that will be evaluated.",
        ).nullish(),
        "pendingFields": z.array(PendingFieldInput).describe(
          "The list of fields and values that should be evaluated for potential restrictions.",
        ).nullish(),
        "includeAuditEffect": z.boolean().describe(
          "Whether to include policies with the 'audit' effect in the results. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAtResourceGroupScope"],
          OPS["checkAtResourceGroupScope"],
          "checkAtResourceGroupScope",
          args,
          false,
        ),
    },
    "triggerResourceGroupEvaluation": {
      description:
        "Triggers a policy evaluation scan for all the resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerResourceGroupEvaluation"],
          OPS["triggerResourceGroupEvaluation"],
          "triggerResourceGroupEvaluation",
          args,
          false,
        ),
    },
  },
};
