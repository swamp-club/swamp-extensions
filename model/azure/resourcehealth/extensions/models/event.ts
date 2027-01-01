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

// Auto-generated extension model for @swamp/azure/resourcehealth/event
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceHealth/events.
 *
 * Service health event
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events/{eventTrackingId}",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "queryStartTime",
        "wire": "queryStartTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
    ],
  },
  "list:listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "queryStartTime",
        "wire": "queryStartTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
      "2018-08-01",
      "2018-07-01",
    ],
  },
  "listBySubscriptionIdAndEventId": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events/{eventTrackingId}/listSecurityAdvisoryImpactedResources",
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
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
    ],
  },
  "fetchDetailsBySubscriptionIdAndTrackingId": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events/{eventTrackingId}/fetchEventDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
    ],
  },
  "fetchBilllingCommunicationDetailsBySubscriptionIdAndTrackingId": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events/{eventTrackingId}/fetchBillingCommunicationDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ResourceHealth",
    "resourceType": "events",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceHealth/events/{eventTrackingId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "eventTrackingId": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-05-01",
      "2025-04-01",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-05-01-preview",
      "2022-05-01",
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

const ApiOperationLink = z.looseObject({
  "httpMethod": z.string().describe(
    "HTTP method to use. Resource Health returns GET for Advisor recommendations.",
  ).nullish(),
  "url": z.string().describe(
    "Opaque absolute ARM URL for the associated API operation.",
  ).nullish(),
  "description": z.string().describe(
    "Human-readable description of the operation. Clients must not parse this value.",
  ).nullish(),
});

const EventPropertiesArticle = z.looseObject({
  "articleContent": z.string().describe("Article content of event.").nullish(),
  "articleId": z.string().describe("Article Id").nullish(),
  "parameters": z.unknown().describe(
    "It provides a map of parameter name and value",
  ).nullish(),
});

const LinkDisplayText = z.looseObject({
  "value": z.string().describe("Display text of link.").nullish(),
  "localizedValue": z.string().describe("Localized display text of link.")
    .nullish(),
});

const Link = z.looseObject({
  "type": z.string().describe("Type of link.").nullish(),
  "displayText": LinkDisplayText.describe("Display text of link.").nullish(),
  "extensionName": z.string().describe(
    "It provides the name of portal extension to produce link for given service health event.",
  ).nullish(),
  "bladeName": z.string().describe(
    "It provides the name of portal extension blade to produce link for given service health event.",
  ).nullish(),
  "parameters": z.unknown().describe(
    "It provides a map of parameter name and value for portal extension blade to produce lik for given service health event.",
  ).nullish(),
});

const Update = z.looseObject({
  "summary": z.string().describe(
    "Summary text for the given update for the service health event.",
  ).nullish(),
  "updateDateTime": z.string().describe(
    "It provides the Timestamp for the given update for the service health event.",
  ).nullish(),
  "eventTags": z.array(z.string()).describe(
    "A list of metadata tags associated with the event. Possible values include:\n-Action Recommended: Action may be required by you to avoid possible disruptions or mitigate risks for your services. It is recommended to evaluate these actions and the potential impact on your services.\n- False Positive: After investigation, we've determined your service is healthy and service issues did not impact your services as originally communicated.\n- Preliminary PIR: For our largest, most impactful service issues a Preliminary Post Incident Review (PIR) is published generally within 72 hours of mitigation, to summarize what we have learned so far from the still-in-progress investigation.\n- Final PIR: For service issues, a Final Post Incident Review (PIR) may be published to provide additional details or learnings. Sometimes this requires us to complete an internal retrospective, generally within 14 days of mitigation.",
  ).nullish(),
});

const ImpactedServiceRegion = z.looseObject({
  "impactedRegion": z.string().describe("Impacted region name.").nullish(),
  "status": z.string().describe("Current status of event in the region.")
    .nullish(),
  "impactedSubscriptions": z.array(z.string()).describe(
    "List subscription impacted by the service health event.",
  ).nullish(),
  "impactedTenants": z.array(z.string()).describe(
    "List tenant impacted by the service health event.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "It provides the Timestamp for when the last update for the service health event.",
  ).nullish(),
  "updates": z.array(Update).describe(
    "List of updates for given service health event.  Use fetchEventDetails endpoint to get updates of sensitive events.",
  ).nullish(),
});

const Impact = z.looseObject({
  "impactedService": z.string().describe("Impacted service name.").nullish(),
  "impactedServiceGuid": z.string().describe(
    "Impacted service guid. This is the permanent identifier for the impacted service.",
  ).nullish(),
  "impactedRegions": z.array(ImpactedServiceRegion).describe(
    "List regions impacted by the service health event.",
  ).nullish(),
});

const EventPropertiesRecommendedActionsActionsItem = z.looseObject({
  "groupId": z.number().int().describe(
    "Recommended action group Id for the service health event.",
  ).nullish(),
  "actionText": z.string().describe("Recommended action text").nullish(),
});

const EventPropertiesRecommendedActions = z.looseObject({
  "message": z.string().describe(
    "Recommended action title for the service health event.",
  ).nullish(),
  "actions": z.array(EventPropertiesRecommendedActionsActionsItem).describe(
    "Recommended actions for the service health event.",
  ).nullish(),
  "localeCode": z.string().describe(
    "Recommended action locale for the service health event.",
  ).nullish(),
});

const Faq = z.looseObject({
  "question": z.string().describe("FAQ question for the service health event.")
    .nullish(),
  "answer": z.string().describe("FAQ answer for the service health event.")
    .nullish(),
  "localeCode": z.string().describe("FAQ locale for the service health event.")
    .nullish(),
});

const EventPropertiesAdditionalInformation = z.looseObject({
  "message": z.string().describe("Additional information Message").nullish(),
});

const EventProperties = z.looseObject({
  "eventType": z.string().describe("Type of event.").nullish(),
  "eventSubType": z.string().describe("Sub-type of event.").nullish(),
  "advisorRecommendations": ApiOperationLink.describe(
    "Operation for listing Advisor recommendations associated with this event's tracking ID in the response subscription.",
  ).nullish(),
  "eventSource": z.string().describe("Source of event.").nullish(),
  "status": z.string().describe("Current status of event.").nullish(),
  "title": z.string().describe("Title text of event.").nullish(),
  "summary": z.string().describe(
    "Summary text of event. Use fetchEventDetails endpoint to get summary of sensitive events.",
  ).nullish(),
  "header": z.string().describe("Header text of event.").nullish(),
  "level": z.string().describe("Level of insight.").nullish(),
  "eventLevel": z.string().describe("Level of event.").nullish(),
  "isEventSensitive": z.boolean().describe(
    "If true the event may contains sensitive data. Use the post events/{trackingId}/fetchEventDetails endpoint to fetch sensitive data see https://learn.microsoft.com/en-us/azure/service-health/security-advisories-elevated-access",
  ).nullish(),
  "externalIncidentId": z.string().describe("The id of the Incident").nullish(),
  "reason": z.string().describe("The reason for the Incident").nullish(),
  "article": EventPropertiesArticle.describe("Article of event.").nullish(),
  "links": z.array(Link).describe("Useful links of event.").nullish(),
  "impactStartTime": z.string().describe(
    "It provides the Timestamp for when the health impacting event started.",
  ).nullish(),
  "impactMitigationTime": z.string().describe(
    "It provides the Timestamp for when the health impacting event resolved.",
  ).nullish(),
  "impact": z.array(Impact).describe(
    "List services impacted by the service health event.",
  ).nullish(),
  "recommendedActions": EventPropertiesRecommendedActions.describe(
    "Recommended actions of event.",
  ).nullish(),
  "faqs": z.array(Faq).describe(
    "Frequently asked questions for the service health event.",
  ).nullish(),
  "isHIR": z.boolean().describe(
    "It provides information if the event is High incident rate event or not.",
  ).nullish(),
  "enableMicrosoftSupport": z.boolean().describe(
    "Tells if we want to enable or disable Microsoft Support for this event.",
  ).nullish(),
  "description": z.string().describe(
    "Contains the communication message for the event, that could include summary, root cause and other details. Use fetchEventDetails endpoint to get description of sensitive events.",
  ).nullish(),
  "platformInitiated": z.boolean().describe(
    "Is true if the event is platform initiated.",
  ).nullish(),
  "enableChatWithUs": z.boolean().describe(
    "Tells if we want to enable or disable Microsoft Support for this event.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority level of the event. Has value from 0 to 23. 0 is the highest priority. Service issue events have higher priority followed by planned maintenance and health advisory. Critical events have higher priority followed by error, warning and informational. Furthermore, active events have higher priority than resolved.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "It provides the Timestamp for when the health impacting event was last updated.",
  ).nullish(),
  "hirStage": z.string().describe("Stage for HIR Document").nullish(),
  "additionalInformation": EventPropertiesAdditionalInformation.describe(
    "Additional information",
  ).nullish(),
  "duration": z.number().int().describe("duration in seconds").nullish(),
  "impactType": z.string().describe("The type of the impact").nullish(),
  "eventTags": z.array(z.string()).describe(
    "A list of metadata tags associated with the event. Possible values include:\n-Action Recommended: Action may be required by you to avoid possible disruptions or mitigate risks for your services. It is recommended to evaluate these actions and the potential impact on your services.\n- False Positive: After investigation, we've determined your service is healthy and service issues did not impact your services as originally communicated.\n- Preliminary PIR: For our largest, most impactful service issues a Preliminary Post Incident Review (PIR) is published generally within 72 hours of mitigation, to summarize what we have learned so far from the still-in-progress investigation.\n- Final PIR: For service issues, a Final Post Incident Review (PIR) may be published to provide additional details or learnings. Sometimes this requires us to complete an internal retrospective, generally within 14 days of mitigation.",
  ).nullish(),
  "newRate": z.number().describe("Billing rate change information - new rate")
    .nullish(),
  "oldRate": z.number().describe("Billing rate change information - old rate")
    .nullish(),
  "currencyType": z.string().describe(
    "Billing currency type information. Example: USD, CAD",
  ).nullish(),
  "billingId": z.string().describe("Billing identifier information.").nullish(),
});

const Event = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Event Id which uniquely identifies ServiceHealth event.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EventProperties.describe("Properties of event.").nullish(),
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
    "Name of the event (path parameter eventTrackingId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ResourceHealth/events. Registered at `@swamp/azure/resourcehealth/event`. */
export const model = {
  type: "@swamp/azure/resourcehealth/event",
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
      description: "Microsoft.ResourceHealth/events as last read from Azure",
      schema: Event,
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
      description: "A event found by list, named from its ARM ID",
      schema: Event,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Service health event in the subscription by event tracking id",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "queryStartTime": z.string().describe(
          "Specifies from when to return events (default is 3 days), based on the lastUpdateTime property. For example, queryStartTime = 7/24/2020 OR queryStartTime=7%2F24%2F2020",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the event is gone.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "queryStartTime": z.string().describe(
          "Specifies from when to return events (default is 3 days), based on the lastUpdateTime property. For example, queryStartTime = 7/24/2020 OR queryStartTime=7%2F24%2F2020",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List event resources; each is stored as an item named from its ARM ID. Operations: listBySubscriptionId.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscriptionId"]).default(
          "listBySubscriptionId",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
        "queryStartTime": z.string().describe(
          "Specifies from when to return events (default is 3 days), based on the lastUpdateTime property. For example, queryStartTime = 7/24/2020 OR queryStartTime=7%2F24%2F2020",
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
    "listBySubscriptionIdAndEventId": {
      description:
        "Lists impacted resources in the subscription by an event (Security Advisory).",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. For more information please see https://docs.microsoft.com/en-us/rest/api/apimanagement/apis?redirectedfrom=MSDN",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySubscriptionIdAndEventId"],
          "listBySubscriptionIdAndEventId",
          args,
          false,
        ),
    },
    "fetchDetailsBySubscriptionIdAndTrackingId": {
      description:
        "Service health event details in the subscription by event tracking id. This can be used to fetch sensitive properties for Security Advisory events. Please see https://learn.microsoft.com/en-us/azure/service-health/security-advisories-elevated-access",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchDetailsBySubscriptionIdAndTrackingId"],
          "fetchDetailsBySubscriptionIdAndTrackingId",
          args,
          true,
        ),
    },
    "fetchBilllingCommunicationDetailsBySubscriptionIdAndTrackingId": {
      description:
        "Service health event details specific in the subscription by event tracking id. This can be used to fetch sensitive properties for Billing event type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchBilllingCommunicationDetailsBySubscriptionIdAndTrackingId"],
          "fetchBilllingCommunicationDetailsBySubscriptionIdAndTrackingId",
          args,
          true,
        ),
    },
  },
};
