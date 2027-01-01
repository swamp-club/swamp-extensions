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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "generateManifest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/generateManifest",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "checkinManifest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/checkinManifest",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "environment",
        "wire": "environment",
      },
      {
        "arg": "baselineArmManifestLocation",
        "wire": "baselineArmManifestLocation",
      },
      {
        "arg": "swaggerUri",
        "wire": "swaggerUri",
      },
      {
        "arg": "checkinComment",
        "wire": "checkinComment",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "generateOperations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/generateOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "deleteResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourceActions/{resourceActionName}/deleteResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resources",
        "wire": "resources",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
    ],
    "pathArgs": {
      "resourceActionName": "resourceActionName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType": "providerRegistrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].roleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization.managedByResourceRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].managedByAuthorization.allowManagedByInheritance",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].allowedThirdPartyExtensions",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].allowedThirdPartyExtensions[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerAuthorizations[].groupingTag",
        "2024-09-01",
        null,
      ],
      [
        "properties.services",
        "2024-09-01",
        null,
      ],
      [
        "properties.services[].serviceName",
        "2024-09-01",
        null,
      ],
      [
        "properties.services[].status",
        "2024-09-01",
        null,
      ],
      [
        "properties.serviceName",
        "2024-09-01",
        null,
      ],
      [
        "properties.requestHeaderOptions.optOutHeaders",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.authorizationOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.resourceAccessRoles[].allowedGroupClaims",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.resourceAccessRoles[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.expeditedRolloutSubmitters",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.errorResponseMessageOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.errorResponseMessageOptions.serverFailureResponseMessageType",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.expeditedRolloutMetadata",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.expeditedRolloutMetadata.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.expeditedRolloutMetadata.expeditedRolloutIntent",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.canaryManifestOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.pcCode",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.profitCenterProgramId",
        "2024-09-01",
        null,
      ],
      [
        "properties.management.featureManagementOwners",
        "2025-10-01",
        null,
      ],
      [
        "properties.management.featureApprovalClaims",
        "2026-10-01",
        null,
      ],
      [
        "properties.crossTenantTokenValidation",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.globalNotificationEndpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.enableTenantLinkedNotification",
        "2024-09-01",
        null,
      ],
      [
        "properties.notifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.notifications[].notificationType",
        "2024-09-01",
        null,
      ],
      [
        "properties.notifications[].skipNotifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.linkedNotificationRules[].endpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceProviderAuthorizationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceProviderAuthorizationRules.asyncOperationPollingRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.authorizationActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.additionalOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceHydrationAccounts",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceHydrationAccounts[].maxChildResourceConsistencyJobLimit",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceHydrationAccounts[].encryptedKey",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceHydrationAccounts[].accountName",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceHydrationAccounts[].subscriptionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules[].filterQuery",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].endpoint",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].schemaVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.managementGroupGlobalNotificationEndpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.optionalFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceGroupLockOptionDuringMove",
        "2024-09-01",
        null,
      ],
      [
        "properties.resourceGroupLockOptionDuringMove.blockActionVerb",
        "2024-09-01",
        null,
      ],
      [
        "properties.responseOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.responseOptions.serviceClientOptionsType",
        "2024-09-01",
        null,
      ],
      [
        "properties.legacyNamespace",
        "2024-09-01",
        null,
      ],
      [
        "properties.legacyRegistrations",
        "2024-09-01",
        null,
      ],
      [
        "properties.customManifestVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].roleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.managedByResourceRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.allowManagedByInheritance",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].allowedThirdPartyExtensions",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].allowedThirdPartyExtensions[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.providerAuthorizations[].groupingTag",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.directRpRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.regionalAsyncOperationResourceTypeName",
        "2024-09-01",
        null,
      ],
      [
        "properties.providerHubMetadata.globalAsyncOperationResourceTypeName",
        "2024-09-01",
        null,
      ],
      [
        "properties.privateResourceProviderConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.privateResourceProviderConfiguration.allowedSubscriptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.oboSubscriptionId",
        "2025-10-01",
        null,
      ],
      [
        "properties.enablePresetResourceTypes",
        "2025-10-01",
        null,
      ],
      [
        "properties.lifecycleInfo",
        "2026-10-01",
        null,
      ],
      [
        "properties.lifecycleInfo.isolationType",
        "2024-09-01",
        null,
      ],
      [
        "properties.lifecycleInfo.partnerCategory",
        "2024-09-01",
        null,
      ],
      [
        "properties.lifecycleInfo.lifecycleStage",
        "2024-09-01",
        null,
      ],
      [
        "properties.lifecycleInfo.allowedSubscriptions",
        "2024-09-01",
        null,
      ],
      [
        "kind",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceProviderManifestPropertiesProviderAuthenticationInput = z.object({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences."),
});

const AdditionalAuthorizationInput = z.object({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ResourceProviderAuthorizationManagedByAuthorizationInput = z.object({
  "additionalAuthorizations": z.array(AdditionalAuthorizationInput).nullish(),
  "managedByResourceRoleDefinitionId": z.string().describe(
    "The managed by resource role definition ID for the application.",
  ).nullish(),
  "allowManagedByInheritance": z.boolean().describe(
    "Indicates whether the managed by resource role definition ID should be inherited.",
  ).nullish(),
});

const ThirdPartyExtensionInput = z.object({
  "name": z.string().describe("Name of third party extension.").nullish(),
});

const ResourceProviderAuthorizationInput = z.object({
  "applicationId": z.string().describe("The application id.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition id.").nullish(),
  "managedByRoleDefinitionId": z.string().describe(
    "The managed by role definition id.",
  ).nullish(),
  "managedByAuthorization":
    ResourceProviderAuthorizationManagedByAuthorizationInput.describe(
      "Managed by authorization.",
    ).nullish(),
  "allowedThirdPartyExtensions": z.array(ThirdPartyExtensionInput).describe(
    "The allowed third party extensions.",
  ).nullish(),
  "groupingTag": z.string().describe("The grouping tag.").nullish(),
});

const ResourceProviderServiceInput = z.object({
  "serviceName": z.string().describe("The service name.").nullish(),
  "status": z.string().describe("The status. Known values: Active, Inactive.")
    .nullish(),
});

const ResourceProviderManifestPropertiesFeaturesRuleInput = z.object({
  "requiredFeaturesPolicy": z.string().describe(
    "The required feature policy. Known values: Any, All.",
  ),
});

const ResourceProviderManifestPropertiesRequestHeaderOptionsInput = z.object({
  "optInHeaders": z.string().describe(
    "The opt in headers. Known values: NotSpecified, SignedUserToken, ClientGroupMembership, SignedAuxiliaryTokens, UnboundedClientGroupMembership, PrivateLinkId, PrivateLinkResourceId, ManagementGroupAncestorsEncoded, PrivateLinkVnetTrafficTag, ResourceGroupLocation, ClientPrincipalNameEncoded, MSIResourceIdEncoded, UserContext, AuxiliaryUserContext.",
  ).nullish(),
  "optOutHeaders": z.string().describe(
    "The opt out headers. Known values: NotSpecified, SystemDataCreatedByLastModifiedBy.",
  ).nullish(),
});

const ResourceAccessRoleInput = z.object({
  "allowedGroupClaims": z.array(z.string()).describe(
    "The allowed group claims.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
});

const ResourceProviderManagementErrorResponseMessageOptionsInput = z.object({
  "serverFailureResponseMessageType": z.string().describe(
    "Type of server failure response message. Known values: NotSpecified, OutageReporting.",
  ).nullish(),
});

const ResourceProviderManagementExpeditedRolloutMetadataInput = z.object({
  "enabled": z.boolean().describe("Expedited rollout enabled?").nullish(),
  "expeditedRolloutIntent": z.string().describe(
    "Expedited rollout intent. Known values: NotSpecified, Hotfix.",
  ).nullish(),
});

const ResourceProviderManifestPropertiesManagementInput = z.object({
  "schemaOwners": z.array(z.string()).describe("The schema owners.").nullish(),
  "manifestOwners": z.array(z.string()).describe("The manifest owners.")
    .nullish(),
  "authorizationOwners": z.array(z.string()).describe(
    "The authorization owners.",
  ).nullish(),
  "incidentRoutingService": z.string().describe("The incident routing service.")
    .nullish(),
  "incidentRoutingTeam": z.string().describe("The incident routing team.")
    .nullish(),
  "incidentContactEmail": z.string().describe("The incident contact email.")
    .nullish(),
  "resourceAccessPolicy": z.string().describe(
    "The resource access policy. Known values: NotSpecified.",
  ).nullish(),
  "resourceAccessRoles": z.array(ResourceAccessRoleInput).describe(
    "The resource access roles.",
  ).nullish(),
  "expeditedRolloutSubmitters": z.array(z.string()).describe(
    "List of expedited rollout submitters.",
  ).nullish(),
  "errorResponseMessageOptions":
    ResourceProviderManagementErrorResponseMessageOptionsInput.describe(
      "Options for error response messages.",
    ).nullish(),
  "expeditedRolloutMetadata":
    ResourceProviderManagementExpeditedRolloutMetadataInput.describe(
      "Metadata for expedited rollout.",
    ).nullish(),
  "canaryManifestOwners": z.array(z.string()).describe(
    "List of manifest owners for canary.",
  ).nullish(),
  "pcCode": z.string().describe("The profit center code for the subscription.")
    .nullish(),
  "profitCenterProgramId": z.string().describe(
    "The profit center program id for the subscription.",
  ).nullish(),
  "featureManagementOwners": z.array(z.string()).describe(
    "List of feature management owners.",
  ).nullish(),
  "featureApprovalClaims": z.array(z.string()).describe(
    "List of claims to approve or reject feature registration.",
  ).nullish(),
});

const ResourceProviderCapabilitiesInput = z.object({
  "quotaId": z.string().describe("The quota id."),
  "effect": z.string().describe(
    "The effect. Known values: NotSpecified, Allow, Disallow.",
  ),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const ResourceProviderManifestPropertiesTemplateDeploymentOptionsInput = z
  .object({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ResourceProviderEndpointFeaturesRuleInput = z.object({
  "requiredFeaturesPolicy": z.string().describe(
    "The required feature policy. Known values: Any, All.",
  ),
});

const ResourceProviderEndpointInput = z.object({
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceProviderEndpointFeaturesRuleInput.describe(
    "The feature rules.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe(
    "The endpoint type. Known values: NotSpecified, Canary, Production, TestInProduction.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
});

const NotificationInput = z.object({
  "notificationType": z.string().describe(
    "The notification type. Known values: Unspecified, SubscriptionNotification.",
  ).nullish(),
  "skipNotifications": z.string().describe(
    "Whether notifications should be skipped. Known values: Unspecified, Enabled, Disabled.",
  ).nullish(),
});

const TokenAuthConfigurationInput = z.object({
  "authenticationScheme": z.string().describe(
    "The authentication scheme. Known values: PoP, Bearer.",
  ).nullish(),
  "signedRequestScope": z.string().describe(
    "The signed request scope. Known values: ResourceUri, Endpoint.",
  ).nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().describe(
    "Whether certification authentication fallback is disabled.",
  ).nullish(),
});

const FanoutLinkedNotificationRuleInput = z.object({
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "endpoints": z.array(ResourceProviderEndpointInput).describe("The endpoints.")
    .nullish(),
});

const AsyncOperationPollingRulesInput = z.object({
  "authorizationActions": z.array(z.string()).describe(
    "The authorization actions.",
  ).nullish(),
  "additionalOptions": z.string().describe(
    "The additional options. Known values: ProtectedAsyncOperationPolling, ProtectedAsyncOperationPollingAuditOnly.",
  ).nullish(),
});

const ResourceProviderAuthorizationRulesInput = z.object({
  "asyncOperationPollingRules": AsyncOperationPollingRulesInput.describe(
    "The async operation polling rules.",
  ).nullish(),
});

const ResourceHydrationAccountInput = z.object({
  "maxChildResourceConsistencyJobLimit": z.number().int().describe(
    "The max child resource consistency job limit.",
  ).nullish(),
  "encryptedKey": z.string().meta({ sensitive: true }).describe(
    "The encrypted key.",
  ).nullish(),
  "accountName": z.string().describe("The account name.").nullish(),
  "subscriptionId": z.string().describe("The subscription id.").nullish(),
});

const EndpointInformationInput = z.object({
  "endpoint": z.string().describe("The endpoint.").nullish(),
  "endpointType": z.string().describe(
    "The endpoint type. Known values: Webhook, Eventhub.",
  ).nullish(),
  "schemaVersion": z.string().describe("The schema version.").nullish(),
});

const FilterRuleInput = z.object({
  "filterQuery": z.string().describe("The filter query.").nullish(),
  "endpointInformation": z.array(EndpointInformationInput).describe(
    "The endpoint information.",
  ).nullish(),
});

const SubscriberSettingInput = z.object({
  "filterRules": z.array(FilterRuleInput).describe("The filter rules.")
    .nullish(),
});

const ResourceProviderManifestPropertiesNotificationSettingsInput = z.object({
  "subscriberSettings": z.array(SubscriberSettingInput).nullish(),
});

const ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMoveInput =
  z.object({
    "blockActionVerb": z.string().describe(
      "The action verb that will be blocked when the resource group is locked during move. Known values: NotSpecified, Read, Write, Action, Delete, Unrecognized.",
    ).nullish(),
  });

const ResourceProviderManifestPropertiesResponseOptionsInput = z.object({
  "serviceClientOptionsType": z.string().describe(
    "Known values: NotSpecified, DisableAutomaticDecompression.",
  ).nullish(),
});

const ProviderHubMetadataProviderAuthenticationInput = z.object({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences."),
});

const LightHouseAuthorizationInput = z.object({
  "principalId": z.string().describe("The principal id."),
  "roleDefinitionId": z.string().describe("The role definition id."),
});

const ProviderHubMetadataThirdPartyProviderAuthorizationInput = z.object({
  "authorizations": z.array(LightHouseAuthorizationInput).describe(
    "The authorizations.",
  ).nullish(),
  "managedByTenantId": z.string().describe("The managed by tenant id.")
    .nullish(),
});

const ProviderRegistrationPropertiesProviderHubMetadataInput = z.object({
  "providerAuthorizations": z.array(ResourceProviderAuthorizationInput)
    .describe("The provider authorizations.").nullish(),
  "providerAuthentication": ProviderHubMetadataProviderAuthenticationInput
    .describe("The provider authentication.").nullish(),
  "thirdPartyProviderAuthorization":
    ProviderHubMetadataThirdPartyProviderAuthorizationInput.describe(
      "The third party provider authorization.",
    ).nullish(),
  "directRpRoleDefinitionId": z.string().describe(
    "The direct RP role definition id.",
  ).nullish(),
  "regionalAsyncOperationResourceTypeName": z.string().describe(
    "The regional async operation resource type name.",
  ).nullish(),
  "globalAsyncOperationResourceTypeName": z.string().describe(
    "The global async operation resource type name.",
  ).nullish(),
});

const SubscriptionStateOverrideActionInput = z.object({
  "state": z.string().describe(
    "The state. Known values: Registered, Unregistered, Warned, Suspended, Deleted, WarnedToRegistered, WarnedToSuspended, WarnedToDeleted, WarnedToUnregistered, SuspendedToRegistered, SuspendedToWarned, SuspendedToDeleted, SuspendedToUnregistered.",
  ),
  "action": z.string().describe(
    "The action. Known values: NotDefined, DeleteAllResources, SoftDeleteAllResources, NoOp, BillingCancellation, UndoSoftDelete.",
  ),
});

const ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsInput =
  z.object({
    "subscriptionStateOverrideActions": z.array(
      SubscriptionStateOverrideActionInput,
    ).describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ProviderRegistrationPropertiesPrivateResourceProviderConfigurationInput =
  z.object({
    "allowedSubscriptions": z.array(z.string()).describe(
      "The allowed subscriptions.",
    ).nullish(),
  });

const ResourceProviderLifecycleInfoInput = z.object({
  "isolationType": z.string().describe(
    "The isolation type. Known values: Private, Public.",
  ).nullish(),
  "partnerCategory": z.string().describe(
    "The partner category. Known values: FirstParty, ThirdParty.",
  ).nullish(),
  "lifecycleStage": z.string().describe(
    "The lifecycle stage. Known values: InDevelopment, PrivatePreview, PublicPreview, GA, Retired.",
  ).nullish(),
  "allowedSubscriptions": z.array(z.string()).describe(
    "The list of allowed subscriptions for this resource provider.",
  ).nullish(),
});

const ProviderRegistrationPropertiesInput = z.object({
  "providerAuthentication":
    ResourceProviderManifestPropertiesProviderAuthenticationInput.describe(
      "The provider authentication.",
    ).nullish(),
  "providerAuthorizations": z.array(ResourceProviderAuthorizationInput)
    .describe("The provider authorizations.").nullish(),
  "namespace": z.string().describe("The namespace.").nullish(),
  "services": z.array(ResourceProviderServiceInput).describe("The services.")
    .nullish(),
  "serviceName": z.string().describe("The service name.").nullish(),
  "providerVersion": z.string().describe("The provider version.").nullish(),
  "providerType": z.string().describe(
    "The provider type. Known values: NotSpecified, Internal, External, Hidden, RegistrationFree, LegacyRegistrationRequired, TenantOnly, AuthorizationFree, Decommissioned.",
  ).nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceProviderManifestPropertiesFeaturesRuleInput.describe(
    "The features rule.",
  ).nullish(),
  "requestHeaderOptions":
    ResourceProviderManifestPropertiesRequestHeaderOptionsInput.describe(
      "The request header options.",
    ).nullish(),
  "management": ResourceProviderManifestPropertiesManagementInput.describe(
    "The resource provider management.",
  ).nullish(),
  "capabilities": z.array(ResourceProviderCapabilitiesInput).describe(
    "The capabilities.",
  ).nullish(),
  "crossTenantTokenValidation": z.string().describe(
    "The cross tenant token validation. Known values: EnsureSecureValidation, PassthroughInsecureToken.",
  ).nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "templateDeploymentOptions":
    ResourceProviderManifestPropertiesTemplateDeploymentOptionsInput.describe(
      "The template deployment options.",
    ).nullish(),
  "globalNotificationEndpoints": z.array(ResourceProviderEndpointInput)
    .describe("The global notification endpoints.").nullish(),
  "enableTenantLinkedNotification": z.boolean().nullable().describe(
    "The enable tenant linked notification.",
  ).nullish(),
  "notifications": z.array(NotificationInput).describe("The notifications.")
    .nullish(),
  "linkedNotificationRules": z.array(FanoutLinkedNotificationRuleInput)
    .describe("The linked notification rules.").nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRulesInput
    .describe("The resource provider authorization rules.").nullish(),
  "notificationOptions": z.string().describe(
    "Notification options. Known values: NotSpecified, None, EmitSpendingLimit.",
  ).nullish(),
  "resourceHydrationAccounts": z.array(ResourceHydrationAccountInput).describe(
    "resource hydration accounts",
  ).nullish(),
  "notificationSettings":
    ResourceProviderManifestPropertiesNotificationSettingsInput.describe(
      "Notification settings.",
    ).nullish(),
  "managementGroupGlobalNotificationEndpoints": z.array(
    ResourceProviderEndpointInput,
  ).describe("Management groups global notification endpoints.").nullish(),
  "optionalFeatures": z.array(z.string()).describe("Optional features.")
    .nullish(),
  "resourceGroupLockOptionDuringMove":
    ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMoveInput
      .describe("Resource group lock option during move.").nullish(),
  "responseOptions": ResourceProviderManifestPropertiesResponseOptionsInput
    .describe("Response options.").nullish(),
  "legacyNamespace": z.string().describe("Legacy namespace.").nullish(),
  "legacyRegistrations": z.array(z.string()).describe("Legacy registrations.")
    .nullish(),
  "customManifestVersion": z.string().describe("Custom manifest version.")
    .nullish(),
  "providerHubMetadata": ProviderRegistrationPropertiesProviderHubMetadataInput
    .describe("The provider hub metadata.").nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsInput
      .describe("The subscription lifecycle notification specifications.")
      .nullish(),
  "privateResourceProviderConfiguration":
    ProviderRegistrationPropertiesPrivateResourceProviderConfigurationInput
      .describe("The private resource provider configuration.").nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "oboSubscriptionId": z.string().describe(
    "The on behalf of subscription id for the resource provider.",
  ).nullish(),
  "enablePresetResourceTypes": z.boolean().describe(
    "Indicates whether automatic registration for the preset resource types is enabled or disabled.",
  ).nullish(),
  "lifecycleInfo": ResourceProviderLifecycleInfoInput.describe(
    "The resource provider lifecycle information.",
  ).nullish(),
});

const ResourceProviderManifestPropertiesProviderAuthenticationCreate:
  z.ZodType = z.object({
    "allowedAudiences": z.array(z.string()).nullish(),
  });

const AdditionalAuthorizationCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ResourceProviderAuthorizationManagedByAuthorizationCreate: z.ZodType = z
  .object({
    "additionalAuthorizations": z.array(AdditionalAuthorizationCreate)
      .nullish(),
    "managedByResourceRoleDefinitionId": z.string().nullish(),
    "allowManagedByInheritance": z.boolean().nullish(),
  });

const ThirdPartyExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ResourceProviderAuthorizationCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
  "managedByRoleDefinitionId": z.string().nullish(),
  "managedByAuthorization":
    ResourceProviderAuthorizationManagedByAuthorizationCreate.nullish(),
  "allowedThirdPartyExtensions": z.array(ThirdPartyExtensionCreate).nullish(),
  "groupingTag": z.string().nullish(),
});

const ResourceProviderServiceCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
  "status": z.string().nullish(),
});

const ResourceProviderManifestPropertiesFeaturesRuleCreate: z.ZodType = z
  .object({
    "requiredFeaturesPolicy": z.string().nullish(),
  });

const ResourceProviderManifestPropertiesRequestHeaderOptionsCreate: z.ZodType =
  z.object({
    "optInHeaders": z.string().nullish(),
    "optOutHeaders": z.string().nullish(),
  });

const ResourceAccessRoleCreate: z.ZodType = z.object({
  "allowedGroupClaims": z.array(z.string()).nullish(),
  "actions": z.array(z.string()).nullish(),
});

const ResourceProviderManagementErrorResponseMessageOptionsCreate: z.ZodType = z
  .object({
    "serverFailureResponseMessageType": z.string().nullish(),
  });

const ResourceProviderManagementExpeditedRolloutMetadataCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "expeditedRolloutIntent": z.string().nullish(),
  });

const ResourceProviderManifestPropertiesManagementCreate: z.ZodType = z.object({
  "schemaOwners": z.array(z.string()).nullish(),
  "manifestOwners": z.array(z.string()).nullish(),
  "authorizationOwners": z.array(z.string()).nullish(),
  "incidentRoutingService": z.string().nullish(),
  "incidentRoutingTeam": z.string().nullish(),
  "incidentContactEmail": z.string().nullish(),
  "resourceAccessPolicy": z.string().nullish(),
  "resourceAccessRoles": z.array(ResourceAccessRoleCreate).nullish(),
  "expeditedRolloutSubmitters": z.array(z.string()).nullish(),
  "errorResponseMessageOptions":
    ResourceProviderManagementErrorResponseMessageOptionsCreate.nullish(),
  "expeditedRolloutMetadata":
    ResourceProviderManagementExpeditedRolloutMetadataCreate.nullish(),
  "canaryManifestOwners": z.array(z.string()).nullish(),
  "pcCode": z.string().nullish(),
  "profitCenterProgramId": z.string().nullish(),
  "featureManagementOwners": z.array(z.string()).nullish(),
  "featureApprovalClaims": z.array(z.string()).nullish(),
});

const ResourceProviderCapabilitiesCreate: z.ZodType = z.object({
  "quotaId": z.string().nullish(),
  "effect": z.string().nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
});

const ResourceProviderManifestPropertiesTemplateDeploymentOptionsCreate:
  z.ZodType = z.object({
    "preflightSupported": z.boolean().nullish(),
    "preflightOptions": z.array(z.string()).nullish(),
  });

const ResourceProviderEndpointFeaturesRuleCreate: z.ZodType = z.object({
  "requiredFeaturesPolicy": z.string().nullish(),
});

const ResourceProviderEndpointCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "apiVersions": z.array(z.string()).nullish(),
  "endpointUri": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "featuresRule": ResourceProviderEndpointFeaturesRuleCreate.nullish(),
  "timeout": z.string().nullish(),
  "endpointType": z.string().nullish(),
  "skuLink": z.string().nullish(),
});

const NotificationCreate: z.ZodType = z.object({
  "notificationType": z.string().nullish(),
  "skipNotifications": z.string().nullish(),
});

const TokenAuthConfigurationCreate: z.ZodType = z.object({
  "authenticationScheme": z.string().nullish(),
  "signedRequestScope": z.string().nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().nullish(),
});

const FanoutLinkedNotificationRuleCreate: z.ZodType = z.object({
  "tokenAuthConfiguration": TokenAuthConfigurationCreate.nullish(),
  "actions": z.array(z.string()).nullish(),
  "endpoints": z.array(ResourceProviderEndpointCreate).nullish(),
});

const AsyncOperationPollingRulesCreate: z.ZodType = z.object({
  "authorizationActions": z.array(z.string()).nullish(),
  "additionalOptions": z.string().nullish(),
});

const ResourceProviderAuthorizationRulesCreate: z.ZodType = z.object({
  "asyncOperationPollingRules": AsyncOperationPollingRulesCreate.nullish(),
});

const ResourceHydrationAccountCreate: z.ZodType = z.object({
  "maxChildResourceConsistencyJobLimit": z.number().int().nullish(),
  "encryptedKey": z.string().nullish(),
  "accountName": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
});

const EndpointInformationCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "endpointType": z.string().nullish(),
  "schemaVersion": z.string().nullish(),
});

const FilterRuleCreate: z.ZodType = z.object({
  "filterQuery": z.string().nullish(),
  "endpointInformation": z.array(EndpointInformationCreate).nullish(),
});

const SubscriberSettingCreate: z.ZodType = z.object({
  "filterRules": z.array(FilterRuleCreate).nullish(),
});

const ResourceProviderManifestPropertiesNotificationSettingsCreate: z.ZodType =
  z.object({
    "subscriberSettings": z.array(SubscriberSettingCreate).nullish(),
  });

const ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMoveCreate:
  z.ZodType = z.object({
    "blockActionVerb": z.string().nullish(),
  });

const ResourceProviderManifestPropertiesResponseOptionsCreate: z.ZodType = z
  .object({
    "serviceClientOptionsType": z.string().nullish(),
  });

const ProviderHubMetadataProviderAuthenticationCreate: z.ZodType = z.object({
  "allowedAudiences": z.array(z.string()).nullish(),
});

const LightHouseAuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ProviderHubMetadataThirdPartyProviderAuthorizationCreate: z.ZodType = z
  .object({
    "authorizations": z.array(LightHouseAuthorizationCreate).nullish(),
    "managedByTenantId": z.string().nullish(),
  });

const ProviderRegistrationPropertiesProviderHubMetadataCreate: z.ZodType = z
  .object({
    "providerAuthorizations": z.array(ResourceProviderAuthorizationCreate)
      .nullish(),
    "providerAuthentication": ProviderHubMetadataProviderAuthenticationCreate
      .nullish(),
    "thirdPartyProviderAuthorization":
      ProviderHubMetadataThirdPartyProviderAuthorizationCreate.nullish(),
    "directRpRoleDefinitionId": z.string().nullish(),
    "regionalAsyncOperationResourceTypeName": z.string().nullish(),
    "globalAsyncOperationResourceTypeName": z.string().nullish(),
  });

const SubscriptionStateOverrideActionCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "action": z.string().nullish(),
});

const ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsCreate:
  z.ZodType = z.object({
    "subscriptionStateOverrideActions": z.array(
      SubscriptionStateOverrideActionCreate,
    ).nullish(),
    "softDeleteTTL": z.string().nullish(),
  });

const ProviderRegistrationPropertiesPrivateResourceProviderConfigurationCreate:
  z.ZodType = z.object({
    "allowedSubscriptions": z.array(z.string()).nullish(),
  });

const ResourceProviderLifecycleInfoCreate: z.ZodType = z.object({
  "isolationType": z.string().nullish(),
  "partnerCategory": z.string().nullish(),
  "lifecycleStage": z.string().nullish(),
  "allowedSubscriptions": z.array(z.string()).nullish(),
});

const ProviderRegistrationPropertiesCreate: z.ZodType = z.object({
  "providerAuthentication":
    ResourceProviderManifestPropertiesProviderAuthenticationCreate.nullish(),
  "providerAuthorizations": z.array(ResourceProviderAuthorizationCreate)
    .nullish(),
  "namespace": z.string().nullish(),
  "services": z.array(ResourceProviderServiceCreate).nullish(),
  "serviceName": z.string().nullish(),
  "providerVersion": z.string().nullish(),
  "providerType": z.string().nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "featuresRule": ResourceProviderManifestPropertiesFeaturesRuleCreate
    .nullish(),
  "requestHeaderOptions":
    ResourceProviderManifestPropertiesRequestHeaderOptionsCreate.nullish(),
  "management": ResourceProviderManifestPropertiesManagementCreate.nullish(),
  "capabilities": z.array(ResourceProviderCapabilitiesCreate).nullish(),
  "crossTenantTokenValidation": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "templateDeploymentOptions":
    ResourceProviderManifestPropertiesTemplateDeploymentOptionsCreate.nullish(),
  "globalNotificationEndpoints": z.array(ResourceProviderEndpointCreate)
    .nullish(),
  "enableTenantLinkedNotification": z.boolean().nullable().nullish(),
  "notifications": z.array(NotificationCreate).nullish(),
  "linkedNotificationRules": z.array(FanoutLinkedNotificationRuleCreate)
    .nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRulesCreate
    .nullish(),
  "notificationOptions": z.string().nullish(),
  "resourceHydrationAccounts": z.array(ResourceHydrationAccountCreate)
    .nullish(),
  "notificationSettings":
    ResourceProviderManifestPropertiesNotificationSettingsCreate.nullish(),
  "managementGroupGlobalNotificationEndpoints": z.array(
    ResourceProviderEndpointCreate,
  ).nullish(),
  "optionalFeatures": z.array(z.string()).nullish(),
  "resourceGroupLockOptionDuringMove":
    ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMoveCreate
      .nullish(),
  "responseOptions": ResourceProviderManifestPropertiesResponseOptionsCreate
    .nullish(),
  "legacyNamespace": z.string().nullish(),
  "legacyRegistrations": z.array(z.string()).nullish(),
  "customManifestVersion": z.string().nullish(),
  "providerHubMetadata": ProviderRegistrationPropertiesProviderHubMetadataCreate
    .nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsCreate
      .nullish(),
  "privateResourceProviderConfiguration":
    ProviderRegistrationPropertiesPrivateResourceProviderConfigurationCreate
      .nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationCreate.nullish(),
  "oboSubscriptionId": z.string().nullish(),
  "enablePresetResourceTypes": z.boolean().nullish(),
  "lifecycleInfo": ResourceProviderLifecycleInfoCreate.nullish(),
});

const ResourceManagementEntityInput = z.object({
  "resourceId": z.string().describe("The resource id."),
  "homeTenantId": z.string().describe("The home tenant id.").nullish(),
  "location": z.string().describe("The location.").nullish(),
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

const ResourceProviderManifestPropertiesProviderAuthentication = z.looseObject({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences.")
    .nullish(),
});

const AdditionalAuthorization = z.looseObject({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ResourceProviderAuthorizationManagedByAuthorization = z.looseObject({
  "additionalAuthorizations": z.array(AdditionalAuthorization).nullish(),
  "managedByResourceRoleDefinitionId": z.string().describe(
    "The managed by resource role definition ID for the application.",
  ).nullish(),
  "allowManagedByInheritance": z.boolean().describe(
    "Indicates whether the managed by resource role definition ID should be inherited.",
  ).nullish(),
});

const ThirdPartyExtension = z.looseObject({
  "name": z.string().describe("Name of third party extension.").nullish(),
});

const ResourceProviderAuthorization = z.looseObject({
  "applicationId": z.string().describe("The application id.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition id.").nullish(),
  "managedByRoleDefinitionId": z.string().describe(
    "The managed by role definition id.",
  ).nullish(),
  "managedByAuthorization": ResourceProviderAuthorizationManagedByAuthorization
    .describe("Managed by authorization.").nullish(),
  "allowedThirdPartyExtensions": z.array(ThirdPartyExtension).describe(
    "The allowed third party extensions.",
  ).nullish(),
  "groupingTag": z.string().describe("The grouping tag.").nullish(),
});

const ResourceProviderService = z.looseObject({
  "serviceName": z.string().describe("The service name.").nullish(),
  "status": z.string().describe("The status.").nullish(),
});

const ResourceProviderManifestPropertiesFeaturesRule = z.looseObject({
  "requiredFeaturesPolicy": z.string().describe("The required feature policy.")
    .nullish(),
});

const ResourceProviderManifestPropertiesRequestHeaderOptions = z.looseObject({
  "optInHeaders": z.string().describe("The opt in headers.").nullish(),
  "optOutHeaders": z.string().describe("The opt out headers.").nullish(),
});

const ResourceAccessRole = z.looseObject({
  "allowedGroupClaims": z.array(z.string()).describe(
    "The allowed group claims.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
});

const ResourceProviderManagementErrorResponseMessageOptions = z.looseObject({
  "serverFailureResponseMessageType": z.string().describe(
    "Type of server failure response message.",
  ).nullish(),
});

const ResourceProviderManagementExpeditedRolloutMetadata = z.looseObject({
  "enabled": z.boolean().describe("Expedited rollout enabled?").nullish(),
  "expeditedRolloutIntent": z.string().describe("Expedited rollout intent.")
    .nullish(),
});

const ResourceProviderManifestPropertiesManagement = z.looseObject({
  "schemaOwners": z.array(z.string()).describe("The schema owners.").nullish(),
  "manifestOwners": z.array(z.string()).describe("The manifest owners.")
    .nullish(),
  "authorizationOwners": z.array(z.string()).describe(
    "The authorization owners.",
  ).nullish(),
  "incidentRoutingService": z.string().describe("The incident routing service.")
    .nullish(),
  "incidentRoutingTeam": z.string().describe("The incident routing team.")
    .nullish(),
  "incidentContactEmail": z.string().describe("The incident contact email.")
    .nullish(),
  "resourceAccessPolicy": z.string().describe("The resource access policy.")
    .nullish(),
  "resourceAccessRoles": z.array(ResourceAccessRole).describe(
    "The resource access roles.",
  ).nullish(),
  "expeditedRolloutSubmitters": z.array(z.string()).describe(
    "List of expedited rollout submitters.",
  ).nullish(),
  "errorResponseMessageOptions":
    ResourceProviderManagementErrorResponseMessageOptions.describe(
      "Options for error response messages.",
    ).nullish(),
  "expeditedRolloutMetadata": ResourceProviderManagementExpeditedRolloutMetadata
    .describe("Metadata for expedited rollout.").nullish(),
  "canaryManifestOwners": z.array(z.string()).describe(
    "List of manifest owners for canary.",
  ).nullish(),
  "pcCode": z.string().describe("The profit center code for the subscription.")
    .nullish(),
  "profitCenterProgramId": z.string().describe(
    "The profit center program id for the subscription.",
  ).nullish(),
  "featureManagementOwners": z.array(z.string()).describe(
    "List of feature management owners.",
  ).nullish(),
  "featureApprovalClaims": z.array(z.string()).describe(
    "List of claims to approve or reject feature registration.",
  ).nullish(),
});

const ResourceProviderCapabilities = z.looseObject({
  "quotaId": z.string().describe("The quota id.").nullish(),
  "effect": z.string().describe("The effect.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const ResourceProviderManifestPropertiesTemplateDeploymentOptions = z
  .looseObject({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ResourceProviderEndpointFeaturesRule = z.looseObject({
  "requiredFeaturesPolicy": z.string().describe("The required feature policy.")
    .nullish(),
});

const ResourceProviderEndpoint = z.looseObject({
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceProviderEndpointFeaturesRule.describe(
    "The feature rules.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe("The endpoint type.").nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
});

const Notification = z.looseObject({
  "notificationType": z.string().describe("The notification type.").nullish(),
  "skipNotifications": z.string().describe(
    "Whether notifications should be skipped.",
  ).nullish(),
});

const TokenAuthConfiguration = z.looseObject({
  "authenticationScheme": z.string().describe("The authentication scheme.")
    .nullish(),
  "signedRequestScope": z.string().describe("The signed request scope.")
    .nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().describe(
    "Whether certification authentication fallback is disabled.",
  ).nullish(),
});

const FanoutLinkedNotificationRule = z.looseObject({
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "endpoints": z.array(ResourceProviderEndpoint).describe("The endpoints.")
    .nullish(),
});

const AsyncOperationPollingRules = z.looseObject({
  "authorizationActions": z.array(z.string()).describe(
    "The authorization actions.",
  ).nullish(),
  "additionalOptions": z.string().describe("The additional options.").nullish(),
});

const ResourceProviderAuthorizationRules = z.looseObject({
  "asyncOperationPollingRules": AsyncOperationPollingRules.describe(
    "The async operation polling rules.",
  ).nullish(),
});

const ResourceHydrationAccount = z.looseObject({
  "maxChildResourceConsistencyJobLimit": z.number().int().describe(
    "The max child resource consistency job limit.",
  ).nullish(),
  "encryptedKey": z.string().meta({ sensitive: true }).describe(
    "The encrypted key.",
  ).nullish(),
  "accountName": z.string().describe("The account name.").nullish(),
  "subscriptionId": z.string().describe("The subscription id.").nullish(),
});

const EndpointInformation = z.looseObject({
  "endpoint": z.string().describe("The endpoint.").nullish(),
  "endpointType": z.string().describe("The endpoint type.").nullish(),
  "schemaVersion": z.string().describe("The schema version.").nullish(),
});

const FilterRule = z.looseObject({
  "filterQuery": z.string().describe("The filter query.").nullish(),
  "endpointInformation": z.array(EndpointInformation).describe(
    "The endpoint information.",
  ).nullish(),
});

const SubscriberSetting = z.looseObject({
  "filterRules": z.array(FilterRule).describe("The filter rules.").nullish(),
});

const ResourceProviderManifestPropertiesNotificationSettings = z.looseObject({
  "subscriberSettings": z.array(SubscriberSetting).nullish(),
});

const ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMove = z
  .looseObject({
    "blockActionVerb": z.string().describe(
      "The action verb that will be blocked when the resource group is locked during move.",
    ).nullish(),
  });

const ResourceProviderManifestPropertiesResponseOptions = z.looseObject({
  "serviceClientOptionsType": z.string().nullish(),
});

const ProviderHubMetadataProviderAuthentication = z.looseObject({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences.")
    .nullish(),
});

const LightHouseAuthorization = z.looseObject({
  "principalId": z.string().describe("The principal id.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition id.").nullish(),
});

const ProviderHubMetadataThirdPartyProviderAuthorization = z.looseObject({
  "authorizations": z.array(LightHouseAuthorization).describe(
    "The authorizations.",
  ).nullish(),
  "managedByTenantId": z.string().describe("The managed by tenant id.")
    .nullish(),
});

const ProviderRegistrationPropertiesProviderHubMetadata = z.looseObject({
  "providerAuthorizations": z.array(ResourceProviderAuthorization).describe(
    "The provider authorizations.",
  ).nullish(),
  "providerAuthentication": ProviderHubMetadataProviderAuthentication.describe(
    "The provider authentication.",
  ).nullish(),
  "thirdPartyProviderAuthorization":
    ProviderHubMetadataThirdPartyProviderAuthorization.describe(
      "The third party provider authorization.",
    ).nullish(),
  "directRpRoleDefinitionId": z.string().describe(
    "The direct RP role definition id.",
  ).nullish(),
  "regionalAsyncOperationResourceTypeName": z.string().describe(
    "The regional async operation resource type name.",
  ).nullish(),
  "globalAsyncOperationResourceTypeName": z.string().describe(
    "The global async operation resource type name.",
  ).nullish(),
});

const SubscriptionStateOverrideAction = z.looseObject({
  "state": z.string().describe("The state.").nullish(),
  "action": z.string().describe("The action.").nullish(),
});

const ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecifications =
  z.looseObject({
    "subscriptionStateOverrideActions": z.array(SubscriptionStateOverrideAction)
      .describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ProviderRegistrationPropertiesPrivateResourceProviderConfiguration = z
  .looseObject({
    "allowedSubscriptions": z.array(z.string()).describe(
      "The allowed subscriptions.",
    ).nullish(),
  });

const ResourceProviderLifecycleInfo = z.looseObject({
  "isolationType": z.string().describe("The isolation type.").nullish(),
  "partnerCategory": z.string().describe("The partner category.").nullish(),
  "lifecycleStage": z.string().describe("The lifecycle stage.").nullish(),
  "allowedSubscriptions": z.array(z.string()).describe(
    "The list of allowed subscriptions for this resource provider.",
  ).nullish(),
});

const ProviderRegistrationProperties = z.looseObject({
  "providerAuthentication":
    ResourceProviderManifestPropertiesProviderAuthentication.describe(
      "The provider authentication.",
    ).nullish(),
  "providerAuthorizations": z.array(ResourceProviderAuthorization).describe(
    "The provider authorizations.",
  ).nullish(),
  "namespace": z.string().describe("The namespace.").nullish(),
  "services": z.array(ResourceProviderService).describe("The services.")
    .nullish(),
  "serviceName": z.string().describe("The service name.").nullish(),
  "providerVersion": z.string().describe("The provider version.").nullish(),
  "providerType": z.string().describe("The provider type.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceProviderManifestPropertiesFeaturesRule.describe(
    "The features rule.",
  ).nullish(),
  "requestHeaderOptions": ResourceProviderManifestPropertiesRequestHeaderOptions
    .describe("The request header options.").nullish(),
  "management": ResourceProviderManifestPropertiesManagement.describe(
    "The resource provider management.",
  ).nullish(),
  "capabilities": z.array(ResourceProviderCapabilities).describe(
    "The capabilities.",
  ).nullish(),
  "crossTenantTokenValidation": z.string().describe(
    "The cross tenant token validation.",
  ).nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "templateDeploymentOptions":
    ResourceProviderManifestPropertiesTemplateDeploymentOptions.describe(
      "The template deployment options.",
    ).nullish(),
  "globalNotificationEndpoints": z.array(ResourceProviderEndpoint).describe(
    "The global notification endpoints.",
  ).nullish(),
  "enableTenantLinkedNotification": z.boolean().nullable().describe(
    "The enable tenant linked notification.",
  ).nullish(),
  "notifications": z.array(Notification).describe("The notifications.")
    .nullish(),
  "linkedNotificationRules": z.array(FanoutLinkedNotificationRule).describe(
    "The linked notification rules.",
  ).nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRules
    .describe("The resource provider authorization rules.").nullish(),
  "notificationOptions": z.string().describe("Notification options.").nullish(),
  "resourceHydrationAccounts": z.array(ResourceHydrationAccount).describe(
    "resource hydration accounts",
  ).nullish(),
  "notificationSettings": ResourceProviderManifestPropertiesNotificationSettings
    .describe("Notification settings.").nullish(),
  "managementGroupGlobalNotificationEndpoints": z.array(
    ResourceProviderEndpoint,
  ).describe("Management groups global notification endpoints.").nullish(),
  "optionalFeatures": z.array(z.string()).describe("Optional features.")
    .nullish(),
  "resourceGroupLockOptionDuringMove":
    ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMove
      .describe("Resource group lock option during move.").nullish(),
  "responseOptions": ResourceProviderManifestPropertiesResponseOptions.describe(
    "Response options.",
  ).nullish(),
  "legacyNamespace": z.string().describe("Legacy namespace.").nullish(),
  "legacyRegistrations": z.array(z.string()).describe("Legacy registrations.")
    .nullish(),
  "customManifestVersion": z.string().describe("Custom manifest version.")
    .nullish(),
  "providerHubMetadata": ProviderRegistrationPropertiesProviderHubMetadata
    .describe("The provider hub metadata.").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecifications
      .describe("The subscription lifecycle notification specifications.")
      .nullish(),
  "privateResourceProviderConfiguration":
    ProviderRegistrationPropertiesPrivateResourceProviderConfiguration.describe(
      "The private resource provider configuration.",
    ).nullish(),
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "oboSubscriptionId": z.string().describe(
    "The on behalf of subscription id for the resource provider.",
  ).nullish(),
  "enablePresetResourceTypes": z.boolean().describe(
    "Indicates whether automatic registration for the preset resource types is enabled or disabled.",
  ).nullish(),
  "lifecycleInfo": ResourceProviderLifecycleInfo.describe(
    "The resource provider lifecycle information.",
  ).nullish(),
});

const ProviderRegistration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource provider hosted within ProviderHub.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProviderRegistrationProperties.nullish(),
  "kind": z.string().describe(
    "Provider registration kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProviderRegistrationPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the provider-registration (path parameter providerNamespace).",
  ).optional(),
  "properties": ProviderRegistrationPropertiesInput.nullish(),
  "kind": z.string().describe(
    "Provider registration kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type. Known values: Managed, Hybrid, Direct.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations. Registered at `@swamp/azure/providerhub/provider-registration`. */
export const model = {
  type: "@swamp/azure/providerhub/provider-registration",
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
        "Microsoft.ProviderHub/providerRegistrations as last read from Azure",
      schema: ProviderRegistration,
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
        "A provider-registration found by list, named from its ARM ID",
      schema: ProviderRegistration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provider-registration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the provider registration details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a provider registration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provider-registration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "generateManifest": {
      description: "Generates the manifest for the given provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateManifest"],
          "generateManifest",
          args,
          true,
        ),
    },
    "checkinManifest": {
      description: "Checkin the manifest.",
      arguments: z.object({
        "environment": z.string().describe(
          "The environment supplied to the checkin manifest operation.",
        ).nullish(),
        "baselineArmManifestLocation": z.string().describe(
          "The baseline ARM manifest location supplied to the checkin manifest operation.",
        ).nullish(),
        "swaggerUri": z.string().describe(
          "The URI of the signed-off OpenAPI specification pull request associated with the manifest check-in.",
        ).nullish(),
        "checkinComment": z.string().describe(
          "The comment associated with the manifest check-in.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkinManifest"],
          "checkinManifest",
          args,
          true,
        ),
    },
    "generateOperations": {
      description: "Generates the operations api for the given provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateOperations"],
          "generateOperations",
          args,
          true,
        ),
    },
    "deleteResources": {
      description: "Deletes resources.",
      arguments: z.object({
        "resourceActionName": z.string().describe(
          "Path parameter resourceActionName.",
        ),
        "resources": z.array(ResourceManagementEntityInput).describe(
          "resource management action content.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteResources"],
          "deleteResources",
          args,
          true,
        ),
    },
  },
};
