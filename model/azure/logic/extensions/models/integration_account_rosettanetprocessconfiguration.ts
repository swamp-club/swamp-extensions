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

// Auto-generated extension model for @swamp/azure/logic/integration-account-rosettanetprocessconfiguration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/rosettanetprocessconfigurations.
 *
 * Gets an integration account RosettaNetProcessConfiguration.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/rosettanetprocessconfigurations/{rosettaNetProcessConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/rosettanetprocessconfigurations/{rosettaNetProcessConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/rosettanetprocessconfigurations/{rosettaNetProcessConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-06-01",
    ],
  },
  "list:listByIntegrationAccounts": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/rosettanetprocessconfigurations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationAccounts/rosettanetprocessconfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/rosettanetprocessconfigurations/{rosettaNetProcessConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "rosettaNetProcessConfigurationName": "name",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RosettaNetPipActivityBehaviorInput = z.object({
  "isAuthorizationRequired": z.boolean().describe(
    "The value indicating whether authorization is required.",
  ),
  "persistentConfidentialityScope": z.enum([
    "NotSpecified",
    "None",
    "Payload",
    "PayloadContainer",
  ]).describe("The persistent confidentiality encryption scope."),
  "isSecuredTransportRequired": z.boolean().describe(
    "The value indicating whether secured transport is required.",
  ),
  "actionType": z.enum(["NotSpecified", "SingleAction", "DoubleAction"])
    .describe(
      "The value indicating whether the RosettaNet PIP is used for a single action.",
    ),
  "responseType": z.enum(["NotSpecified", "Sync", "Async"]).describe(
    "The value indicating whether the RosettaNet PIP communication is synchronous.",
  ),
  "nonRepudiationOfOriginAndContent": z.boolean().describe(
    "The value indicating whether non-repudiation is for origin and content.",
  ),
  "retryCount": z.number().int().describe("The value indicating retry count."),
  "timeToPerformInSeconds": z.number().int().describe(
    "The time to perform in seconds.",
  ),
});

const RosettaNetPipAcknowledgmentOfReceiptSettingsInput = z.object({
  "isNonRepudiationRequired": z.boolean().describe(
    "The non-repudiation is required or not.",
  ),
  "timeToAcknowledgeInSeconds": z.number().int().describe(
    "The time to acknowledge in seconds.",
  ),
});

const RosettaNetPipActivitySettingsInput = z.object({
  "activityType": z.enum([
    "NotSpecified",
    "InformationDistribution",
    "BusinessTransaction",
    "Notification",
    "QueryResponse",
    "RequestConfirm",
    "RequestResponse",
  ]).describe("The RosettaNet ProcessConfiguration activity type."),
  "activityBehavior": RosettaNetPipActivityBehaviorInput.describe(
    "The RosettaNet ProcessConfiguration activity behavior.",
  ),
  "acknowledgmentOfReceiptSettings":
    RosettaNetPipAcknowledgmentOfReceiptSettingsInput.describe(
      "The RosettaNet ProcessConfiguration acknowledgement settings.",
    ),
});

const RosettaNetPipBusinessDocumentInput = z.object({
  "name": z.string().describe("The business document name."),
  "version": z.string().describe("The business document version."),
  "description": z.string().describe("The business document description.")
    .nullish(),
});

const RosettaNetPipRoleSettingsInput = z.object({
  "action": z.string().describe("The action name."),
  "role": z.string().describe("The role name."),
  "roleType": z.enum([
    "NotSpecified",
    "Functional",
    "Organizational",
    "Employee",
  ]).describe("The RosettaNet ProcessConfiguration role type."),
  "service": z.string().describe("The service name."),
  "serviceClassification": z.string().describe(
    "The service classification name.",
  ),
  "businessDocument": RosettaNetPipBusinessDocumentInput.describe(
    "The RosettaNet ProcessConfiguration business document.",
  ),
  "description": z.string().describe("The description.").nullish(),
});

const IntegrationAccountRosettaNetProcessConfigurationPropertiesInput = z
  .object({
    "metadata": z.record(z.string(), z.string().nullable()).describe(
      "The metadata.",
    ).nullish(),
    "activitySettings": RosettaNetPipActivitySettingsInput.describe(
      "The RosettaNet process configuration activity settings.",
    ),
    "processCode": z.string().describe(
      "The integration account RosettaNet process code.",
    ),
    "processVersion": z.string().describe(
      "The integration account RosettaNet process version.",
    ),
    "processName": z.string().describe(
      "The integration account RosettaNet process name.",
    ),
    "initiatorRoleSettings": RosettaNetPipRoleSettingsInput.describe(
      "The RosettaNet initiator role settings.",
    ),
    "responderRoleSettings": RosettaNetPipRoleSettingsInput.describe(
      "The RosettaNet responder role settings.",
    ),
    "description": z.string().describe(
      "The integration account RosettaNet ProcessConfiguration properties.",
    ).nullish(),
  });

const RosettaNetPipActivityBehaviorCreate: z.ZodType = z.object({
  "isAuthorizationRequired": z.boolean().nullish(),
  "persistentConfidentialityScope": z.string().nullish(),
  "isSecuredTransportRequired": z.boolean().nullish(),
  "actionType": z.string().nullish(),
  "responseType": z.string().nullish(),
  "nonRepudiationOfOriginAndContent": z.boolean().nullish(),
  "retryCount": z.number().int().nullish(),
  "timeToPerformInSeconds": z.number().int().nullish(),
});

const RosettaNetPipAcknowledgmentOfReceiptSettingsCreate: z.ZodType = z.object({
  "isNonRepudiationRequired": z.boolean().nullish(),
  "timeToAcknowledgeInSeconds": z.number().int().nullish(),
});

const RosettaNetPipActivitySettingsCreate: z.ZodType = z.object({
  "activityType": z.string().nullish(),
  "activityBehavior": RosettaNetPipActivityBehaviorCreate.nullish(),
  "acknowledgmentOfReceiptSettings":
    RosettaNetPipAcknowledgmentOfReceiptSettingsCreate.nullish(),
});

const RosettaNetPipBusinessDocumentCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
  "description": z.string().nullish(),
});

const RosettaNetPipRoleSettingsCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "role": z.string().nullish(),
  "roleType": z.string().nullish(),
  "service": z.string().nullish(),
  "serviceClassification": z.string().nullish(),
  "businessDocument": RosettaNetPipBusinessDocumentCreate.nullish(),
  "description": z.string().nullish(),
});

const IntegrationAccountRosettaNetProcessConfigurationPropertiesCreate:
  z.ZodType = z.object({
    "metadata": z.record(z.string(), z.string().nullable()).nullish(),
    "activitySettings": RosettaNetPipActivitySettingsCreate.nullish(),
    "processCode": z.string().nullish(),
    "processVersion": z.string().nullish(),
    "processName": z.string().nullish(),
    "initiatorRoleSettings": RosettaNetPipRoleSettingsCreate.nullish(),
    "responderRoleSettings": RosettaNetPipRoleSettingsCreate.nullish(),
    "description": z.string().nullish(),
  });

const RosettaNetPipActivityBehavior = z.looseObject({
  "isAuthorizationRequired": z.boolean().describe(
    "The value indicating whether authorization is required.",
  ).nullish(),
  "persistentConfidentialityScope": z.string().describe(
    "The persistent confidentiality encryption scope.",
  ).nullish(),
  "isSecuredTransportRequired": z.boolean().describe(
    "The value indicating whether secured transport is required.",
  ).nullish(),
  "actionType": z.string().describe(
    "The value indicating whether the RosettaNet PIP is used for a single action.",
  ).nullish(),
  "responseType": z.string().describe(
    "The value indicating whether the RosettaNet PIP communication is synchronous.",
  ).nullish(),
  "nonRepudiationOfOriginAndContent": z.boolean().describe(
    "The value indicating whether non-repudiation is for origin and content.",
  ).nullish(),
  "retryCount": z.number().int().describe("The value indicating retry count.")
    .nullish(),
  "timeToPerformInSeconds": z.number().int().describe(
    "The time to perform in seconds.",
  ).nullish(),
});

const RosettaNetPipAcknowledgmentOfReceiptSettings = z.looseObject({
  "isNonRepudiationRequired": z.boolean().describe(
    "The non-repudiation is required or not.",
  ).nullish(),
  "timeToAcknowledgeInSeconds": z.number().int().describe(
    "The time to acknowledge in seconds.",
  ).nullish(),
});

const RosettaNetPipActivitySettings = z.looseObject({
  "activityType": z.string().describe(
    "The RosettaNet ProcessConfiguration activity type.",
  ).nullish(),
  "activityBehavior": RosettaNetPipActivityBehavior.describe(
    "The RosettaNet ProcessConfiguration activity behavior.",
  ).nullish(),
  "acknowledgmentOfReceiptSettings":
    RosettaNetPipAcknowledgmentOfReceiptSettings.describe(
      "The RosettaNet ProcessConfiguration acknowledgement settings.",
    ).nullish(),
});

const RosettaNetPipBusinessDocument = z.looseObject({
  "name": z.string().describe("The business document name.").nullish(),
  "version": z.string().describe("The business document version.").nullish(),
  "description": z.string().describe("The business document description.")
    .nullish(),
});

const RosettaNetPipRoleSettings = z.looseObject({
  "action": z.string().describe("The action name.").nullish(),
  "role": z.string().describe("The role name.").nullish(),
  "roleType": z.string().describe(
    "The RosettaNet ProcessConfiguration role type.",
  ).nullish(),
  "service": z.string().describe("The service name.").nullish(),
  "serviceClassification": z.string().describe(
    "The service classification name.",
  ).nullish(),
  "businessDocument": RosettaNetPipBusinessDocument.describe(
    "The RosettaNet ProcessConfiguration business document.",
  ).nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const IntegrationAccountRosettaNetProcessConfigurationProperties = z
  .looseObject({
    "createdTime": z.string().describe("The created time.").nullish(),
    "changedTime": z.string().describe("The changed time.").nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).describe(
      "The metadata.",
    ).nullish(),
    "activitySettings": RosettaNetPipActivitySettings.describe(
      "The RosettaNet process configuration activity settings.",
    ).nullish(),
    "processCode": z.string().describe(
      "The integration account RosettaNet process code.",
    ).nullish(),
    "processVersion": z.string().describe(
      "The integration account RosettaNet process version.",
    ).nullish(),
    "processName": z.string().describe(
      "The integration account RosettaNet process name.",
    ).nullish(),
    "initiatorRoleSettings": RosettaNetPipRoleSettings.describe(
      "The RosettaNet initiator role settings.",
    ).nullish(),
    "responderRoleSettings": RosettaNetPipRoleSettings.describe(
      "The RosettaNet responder role settings.",
    ).nullish(),
    "description": z.string().describe(
      "The integration account RosettaNet ProcessConfiguration properties.",
    ).nullish(),
  });

const IntegrationAccountRosettaNetProcessConfiguration = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountRosettaNetProcessConfigurationProperties
    .describe(
      "The integration account RosettaNet process configuration properties.",
    ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationAccountRosettaNetProcessConfigurationPropertiesCreate
    .nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-rosettanetprocessconfiguration (path parameter rosettaNetProcessConfigurationName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountRosettaNetProcessConfigurationPropertiesInput
    .describe(
      "The integration account RosettaNet process configuration properties.",
    ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/rosettanetprocessconfigurations. Registered at `@swamp/azure/logic/integration-account-rosettanetprocessconfiguration`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-rosettanetprocessconfiguration",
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
        "Microsoft.Logic/integrationAccounts/rosettanetprocessconfigurations as last read from Azure",
      schema: IntegrationAccountRosettaNetProcessConfiguration,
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
        "A integration-account-rosettanetprocessconfiguration found by list, named from its ARM ID",
      schema: IntegrationAccountRosettaNetProcessConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-account-rosettanetprocessconfiguration, or converge it to the definition (PUT is idempotent).",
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
        "Gets an integration account RosettaNetProcessConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-rosettanetprocessconfiguration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an integration account RosettaNet ProcessConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-rosettanetprocessconfiguration resources; each is stored as an item named from its ARM ID. Operations: listByIntegrationAccounts.",
      arguments: z.object({
        listOperation: z.enum(["listByIntegrationAccounts"]).default(
          "listByIntegrationAccounts",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
