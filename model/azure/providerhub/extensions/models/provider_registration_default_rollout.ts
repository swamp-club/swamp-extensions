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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration-default-rollout
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations/defaultRollouts.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts/{rolloutName}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts/{rolloutName}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts/{rolloutName}",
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
  "list:listByProviderRegistration": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts",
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
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts/{rolloutName}/stop",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType": "providerRegistrations/defaultRollouts",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/defaultRollouts/{rolloutName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
      "rolloutName": "name",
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
        "properties.specification.expeditedRollout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.expeditedRollout.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.name",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].roleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization.managedByResourceRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].managedByAuthorization.allowManagedByInheritance",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].allowedThirdPartyExtensions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].allowedThirdPartyExtensions[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerAuthorizations[].groupingTag",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.services",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.services[].serviceName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.services[].status",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.serviceName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.requestHeaderOptions.optOutHeaders",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.authorizationOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.resourceAccessRoles[].allowedGroupClaims",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.resourceAccessRoles[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.expeditedRolloutSubmitters",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.errorResponseMessageOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.errorResponseMessageOptions.serverFailureResponseMessageType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.expeditedRolloutMetadata",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.expeditedRolloutMetadata.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.expeditedRolloutMetadata.expeditedRolloutIntent",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.canaryManifestOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.pcCode",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.profitCenterProgramId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.featureManagementOwners",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.management.featureApprovalClaims",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.crossTenantTokenValidation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.globalNotificationEndpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.enableTenantLinkedNotification",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notifications[].notificationType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notifications[].skipNotifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.linkedNotificationRules[].endpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceProviderAuthorizationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceProviderAuthorizationRules.asyncOperationPollingRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.authorizationActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.additionalOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceHydrationAccounts",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceHydrationAccounts[].maxChildResourceConsistencyJobLimit",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceHydrationAccounts[].encryptedKey",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceHydrationAccounts[].accountName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceHydrationAccounts[].subscriptionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules[].filterQuery",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].endpoint",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.notificationSettings.subscriberSettings[].filterRules[].endpointInformation[].schemaVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].apiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].locations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].featuresRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].featuresRule.requiredFeaturesPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.managementGroupGlobalNotificationEndpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.optionalFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceGroupLockOptionDuringMove",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.resourceGroupLockOptionDuringMove.blockActionVerb",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.responseOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.responseOptions.serviceClientOptionsType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.legacyNamespace",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.legacyRegistrations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.customManifestVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.additionalAuthorizations[].roleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.managedByResourceRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].managedByAuthorization.allowManagedByInheritance",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].allowedThirdPartyExtensions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].allowedThirdPartyExtensions[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.providerAuthorizations[].groupingTag",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.directRpRoleDefinitionId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.regionalAsyncOperationResourceTypeName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.providerHubMetadata.globalAsyncOperationResourceTypeName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.privateResourceProviderConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.privateResourceProviderConfiguration.allowedSubscriptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.oboSubscriptionId",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.enablePresetResourceTypes",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.lifecycleInfo",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.lifecycleInfo.isolationType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.lifecycleInfo.partnerCategory",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.lifecycleInfo.lifecycleStage",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.properties.lifecycleInfo.allowedSubscriptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.providerRegistration.kind",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.additionalOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.crossTenantTokenValidation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].kind",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].endpointType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].endpointUri",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].apiVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].zones",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.endpoints[].dataBoundary",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.swaggerSpecifications[].lifecycleInfo",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.swaggerSpecifications[].lifecycleInfo.lifecycleStage",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedUnauthorizedActionsExtensions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedUnauthorizedActionsExtensions[].action",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedUnauthorizedActionsExtensions[].intent",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.throttlingRules[].metrics[].bucketSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.throttlingRules[].applicationId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.identityManagement.applicationIds",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.identityManagement.delegationAppIds",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.requestHeaderOptions.optOutHeaders",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceDeletionPolicies",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceDeletionPolicies[].policyName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceDeletionPolicies[].properties",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceDeletionPolicies[].properties.minimumRetentionTime",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceDeletionPolicies[].properties.maximumRetentionTime",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.resourceGroupLocationOverride",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.applicationIds",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.denyAssignmentConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.denyAssignmentConfiguration.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.managedResourceGroupConfiguration.denyAssignmentConfiguration.notActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.minApiVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.groupConnectivityInformation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.groupConnectivityInformation[].groupId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.groupConnectivityInformation[].requiredMembers",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.groupConnectivityInformation[].requiredZoneNames",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.privateEndpointConfiguration.groupConnectivityInformation[].redirectMapId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.writeLock",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.writeLock.state",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.superScaleEnabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.lifecycleInfo",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.lifecycleInfo.lifecycleStage",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceConcurrencyControlOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceGraphConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceGraphConfiguration.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceGraphConfiguration.apiVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.schemaOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.manifestOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.authorizationOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.incidentRoutingService",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.incidentRoutingTeam",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.incidentContactEmail",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.resourceAccessPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.resourceAccessRoles",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.resourceAccessRoles[].allowedGroupClaims",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.resourceAccessRoles[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.expeditedRolloutSubmitters",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.errorResponseMessageOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.errorResponseMessageOptions.serverFailureResponseMessageType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.expeditedRolloutMetadata",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.expeditedRolloutMetadata.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.expeditedRolloutMetadata.expeditedRolloutIntent",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.canaryManifestOwners",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.pcCode",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.profitCenterProgramId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.featureManagementOwners",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.management.featureApprovalClaims",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.openApiConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.openApiConfiguration.validation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.openApiConfiguration.validation.allowNoncompliantCollectionResponse",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.onBehalfOfTokens",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.onBehalfOfTokens.actionName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.onBehalfOfTokens.lifeTime",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.category",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceValidation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.disallowedEndUserOperations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.metadata",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.skuLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.quotaPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.locationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.locationRules[].policy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.locationRules[].quotaId",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.locationRules[].location",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.quotaRule.requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.notifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.notifications[].notificationType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.notifications[].skipNotifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules[].actions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules[].actionsOnFailedOperation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules[].fastPathActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules[].fastPathActionsOnFailedOperation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedNotificationRules[].linkedNotificationTimeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceProviderAuthorizationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceProviderAuthorizationRules.asyncOperationPollingRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.authorizationActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceProviderAuthorizationRules.asyncOperationPollingRules.additionalOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.tokenAuthConfiguration",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.tokenAuthConfiguration.authenticationScheme",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.tokenAuthConfiguration.signedRequestScope",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.tokenAuthConfiguration.disableCertificateAuthenticationFallback",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.templateDeploymentPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.templateDeploymentPolicy.capabilities",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.templateDeploymentPolicy.preflightOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.templateDeploymentPolicy.preflightNotifications",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowEmptyRoleAssignments",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.policyExecutionType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.availabilityZoneRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.availabilityZoneRule.availabilityZonePolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.asyncTimeoutRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.asyncTimeoutRules[].actionName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.asyncTimeoutRules[].timeout",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.commonApiVersions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.apiProfiles",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.apiProfiles[].profileVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.apiProfiles[].apiVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedOperationRules",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedOperationRules[].linkedOperation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedOperationRules[].linkedAction",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.linkedOperationRules[].dependsOnTypes",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyNames",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedTemplateDeploymentReferenceActions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyPolicy.disallowedLegacyOperations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyPolicy.disallowedConditions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyPolicy.disallowedConditions[].disallowedLegacyOperations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.legacyPolicy.disallowedConditions[].feature",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.manifestLink",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.capacityRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.capacityRule.capacityPolicy",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.capacityRule.skuAlias",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.marketplaceOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.marketplaceOptions.addOnPlanConversionAllowed",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedResourceNames",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedResourceNames[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.allowedResourceNames[].getActionVerb",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceCache",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceCache.enableResourceCache",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceCache.resourceCacheExpirationTimespan",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceQueryManagement",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceQueryManagement.filterOption",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.supportsTags",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.supportedOperations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.maxBatchSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.batchContractVersion",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.maxNestedBatchSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.requiredFeatures",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.actionConfigurations",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.actionConfigurations[].authorizationAction",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.batchProvisioningSupport.actionConfigurations[].maxBatchSize",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.deleteDependencies",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.deleteDependencies[].requiredFeatures",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.deleteDependencies[].linkedProperty",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.deleteDependencies[].linkedType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.nestedProvisioningSupport",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceManagementOptions.nestedProvisioningSupport.minimumApiVersion",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.groupingTag",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.addResourceListTargetLocations",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceTypeCommonAttributeManagement",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceTypeCommonAttributeManagement.commonApiVersionsMergeMode",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.routingRule",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.routingRule.hostResourceType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.frontdoorRequestMode",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.resourceSubType",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].properties.asyncOperationResourceTypeName",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.resourceTypeRegistrations[].kind",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.autoProvisionConfig",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.autoProvisionConfig.storage",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.autoProvisionConfig.resourceGraph",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification",
        "2025-10-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinOption",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinParams",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinParams.environment",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinParams.baselineArmManifestLocation",
        "2024-09-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinParams.swaggerUri",
        "2026-10-01",
        null,
      ],
      [
        "properties.specification.manifestCheckinSpecification.manifestCheckinParams.checkinComment",
        "2026-10-01",
        null,
      ],
      [
        "properties.status.manifestCheckinStatus",
        "2024-09-01",
        null,
      ],
      [
        "properties.status.manifestCheckinStatus.isCheckedIn",
        "2024-09-01",
        null,
      ],
      [
        "properties.status.manifestCheckinStatus.statusMessage",
        "2024-09-01",
        null,
      ],
      [
        "properties.status.manifestCheckinStatus.pullRequest",
        "2024-09-01",
        null,
      ],
      [
        "properties.status.manifestCheckinStatus.commitId",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DefaultRolloutSpecificationExpeditedRolloutInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether expedited rollout is enabled/disabled",
  ).nullish(),
});

const DefaultRolloutSpecificationCanaryInput: z.ZodType = z.object({
  "skipRegions": z.array(z.string()).describe("The skip regions.").nullish(),
  "regions": z.array(z.string()).describe("The regions.").nullish(),
});

const DefaultRolloutSpecificationLowTrafficInput: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationMediumTrafficInput: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationHighTrafficInput: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationRestOfTheWorldGroupOneInput: z.ZodType = z
  .object({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().describe("The wait duration.").nullish(),
  });

const DefaultRolloutSpecificationRestOfTheWorldGroupTwoInput: z.ZodType = z
  .object({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().describe("The wait duration.").nullish(),
  });

const ResourceProviderManifestPropertiesProviderAuthenticationInput: z.ZodType =
  z.object({
    "allowedAudiences": z.array(z.string()).describe("The allowed audiences."),
  });

const AdditionalAuthorizationInput: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ResourceProviderAuthorizationManagedByAuthorizationInput: z.ZodType = z
  .object({
    "additionalAuthorizations": z.array(AdditionalAuthorizationInput).nullish(),
    "managedByResourceRoleDefinitionId": z.string().describe(
      "The managed by resource role definition ID for the application.",
    ).nullish(),
    "allowManagedByInheritance": z.boolean().describe(
      "Indicates whether the managed by resource role definition ID should be inherited.",
    ).nullish(),
  });

const ThirdPartyExtensionInput: z.ZodType = z.object({
  "name": z.string().describe("Name of third party extension.").nullish(),
});

const ResourceProviderAuthorizationInput: z.ZodType = z.object({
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

const ResourceProviderServiceInput: z.ZodType = z.object({
  "serviceName": z.string().describe("The service name.").nullish(),
  "status": z.string().describe("The status. Known values: Active, Inactive.")
    .nullish(),
});

const ResourceProviderManifestPropertiesFeaturesRuleInput: z.ZodType = z.object(
  {
    "requiredFeaturesPolicy": z.string().describe(
      "The required feature policy. Known values: Any, All.",
    ),
  },
);

const ResourceProviderManifestPropertiesRequestHeaderOptionsInput: z.ZodType = z
  .object({
    "optInHeaders": z.string().describe(
      "The opt in headers. Known values: NotSpecified, SignedUserToken, ClientGroupMembership, SignedAuxiliaryTokens, UnboundedClientGroupMembership, PrivateLinkId, PrivateLinkResourceId, ManagementGroupAncestorsEncoded, PrivateLinkVnetTrafficTag, ResourceGroupLocation, ClientPrincipalNameEncoded, MSIResourceIdEncoded, UserContext, AuxiliaryUserContext.",
    ).nullish(),
    "optOutHeaders": z.string().describe(
      "The opt out headers. Known values: NotSpecified, SystemDataCreatedByLastModifiedBy.",
    ).nullish(),
  });

const ResourceAccessRoleInput: z.ZodType = z.object({
  "allowedGroupClaims": z.array(z.string()).describe(
    "The allowed group claims.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
});

const ResourceProviderManagementErrorResponseMessageOptionsInput: z.ZodType = z
  .object({
    "serverFailureResponseMessageType": z.string().describe(
      "Type of server failure response message. Known values: NotSpecified, OutageReporting.",
    ).nullish(),
  });

const ResourceProviderManagementExpeditedRolloutMetadataInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe("Expedited rollout enabled?").nullish(),
    "expeditedRolloutIntent": z.string().describe(
      "Expedited rollout intent. Known values: NotSpecified, Hotfix.",
    ).nullish(),
  });

const ResourceProviderManifestPropertiesManagementInput: z.ZodType = z.object({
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

const ResourceProviderCapabilitiesInput: z.ZodType = z.object({
  "quotaId": z.string().describe("The quota id."),
  "effect": z.string().describe(
    "The effect. Known values: NotSpecified, Allow, Disallow.",
  ),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const ResourceProviderManifestPropertiesTemplateDeploymentOptionsInput:
  z.ZodType = z.object({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ResourceProviderEndpointFeaturesRuleInput: z.ZodType = z.object({
  "requiredFeaturesPolicy": z.string().describe(
    "The required feature policy. Known values: Any, All.",
  ),
});

const ResourceProviderEndpointInput: z.ZodType = z.object({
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

const NotificationInput: z.ZodType = z.object({
  "notificationType": z.string().describe(
    "The notification type. Known values: Unspecified, SubscriptionNotification.",
  ).nullish(),
  "skipNotifications": z.string().describe(
    "Whether notifications should be skipped. Known values: Unspecified, Enabled, Disabled.",
  ).nullish(),
});

const TokenAuthConfigurationInput: z.ZodType = z.object({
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

const FanoutLinkedNotificationRuleInput: z.ZodType = z.object({
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "endpoints": z.array(ResourceProviderEndpointInput).describe("The endpoints.")
    .nullish(),
});

const AsyncOperationPollingRulesInput: z.ZodType = z.object({
  "authorizationActions": z.array(z.string()).describe(
    "The authorization actions.",
  ).nullish(),
  "additionalOptions": z.string().describe(
    "The additional options. Known values: ProtectedAsyncOperationPolling, ProtectedAsyncOperationPollingAuditOnly.",
  ).nullish(),
});

const ResourceProviderAuthorizationRulesInput: z.ZodType = z.object({
  "asyncOperationPollingRules": AsyncOperationPollingRulesInput.describe(
    "The async operation polling rules.",
  ).nullish(),
});

const ResourceHydrationAccountInput: z.ZodType = z.object({
  "maxChildResourceConsistencyJobLimit": z.number().int().describe(
    "The max child resource consistency job limit.",
  ).nullish(),
  "encryptedKey": z.string().meta({ sensitive: true }).describe(
    "The encrypted key.",
  ).nullish(),
  "accountName": z.string().describe("The account name.").nullish(),
  "subscriptionId": z.string().describe("The subscription id.").nullish(),
});

const EndpointInformationInput: z.ZodType = z.object({
  "endpoint": z.string().describe("The endpoint.").nullish(),
  "endpointType": z.string().describe(
    "The endpoint type. Known values: Webhook, Eventhub.",
  ).nullish(),
  "schemaVersion": z.string().describe("The schema version.").nullish(),
});

const FilterRuleInput: z.ZodType = z.object({
  "filterQuery": z.string().describe("The filter query.").nullish(),
  "endpointInformation": z.array(EndpointInformationInput).describe(
    "The endpoint information.",
  ).nullish(),
});

const SubscriberSettingInput: z.ZodType = z.object({
  "filterRules": z.array(FilterRuleInput).describe("The filter rules.")
    .nullish(),
});

const ResourceProviderManifestPropertiesNotificationSettingsInput: z.ZodType = z
  .object({
    "subscriberSettings": z.array(SubscriberSettingInput).nullish(),
  });

const ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMoveInput:
  z.ZodType = z.object({
    "blockActionVerb": z.string().describe(
      "The action verb that will be blocked when the resource group is locked during move. Known values: NotSpecified, Read, Write, Action, Delete, Unrecognized.",
    ).nullish(),
  });

const ResourceProviderManifestPropertiesResponseOptionsInput: z.ZodType = z
  .object({
    "serviceClientOptionsType": z.string().describe(
      "Known values: NotSpecified, DisableAutomaticDecompression.",
    ).nullish(),
  });

const ProviderHubMetadataProviderAuthenticationInput: z.ZodType = z.object({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences."),
});

const LightHouseAuthorizationInput: z.ZodType = z.object({
  "principalId": z.string().describe("The principal id."),
  "roleDefinitionId": z.string().describe("The role definition id."),
});

const ProviderHubMetadataThirdPartyProviderAuthorizationInput: z.ZodType = z
  .object({
    "authorizations": z.array(LightHouseAuthorizationInput).describe(
      "The authorizations.",
    ).nullish(),
    "managedByTenantId": z.string().describe("The managed by tenant id.")
      .nullish(),
  });

const ProviderRegistrationPropertiesProviderHubMetadataInput: z.ZodType = z
  .object({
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

const SubscriptionStateOverrideActionInput: z.ZodType = z.object({
  "state": z.string().describe(
    "The state. Known values: Registered, Unregistered, Warned, Suspended, Deleted, WarnedToRegistered, WarnedToSuspended, WarnedToDeleted, WarnedToUnregistered, SuspendedToRegistered, SuspendedToWarned, SuspendedToDeleted, SuspendedToUnregistered.",
  ),
  "action": z.string().describe(
    "The action. Known values: NotDefined, DeleteAllResources, SoftDeleteAllResources, NoOp, BillingCancellation, UndoSoftDelete.",
  ),
});

const ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsInput:
  z.ZodType = z.object({
    "subscriptionStateOverrideActions": z.array(
      SubscriptionStateOverrideActionInput,
    ).describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ProviderRegistrationPropertiesPrivateResourceProviderConfigurationInput:
  z.ZodType = z.object({
    "allowedSubscriptions": z.array(z.string()).describe(
      "The allowed subscriptions.",
    ).nullish(),
  });

const ResourceProviderLifecycleInfoInput: z.ZodType = z.object({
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

const ProviderRegistrationPropertiesInput: z.ZodType = z.object({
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

const DefaultRolloutSpecificationProviderRegistrationInput: z.ZodType = z
  .object({
    "name": z.string().describe(
      "The name of the resource provider hosted within ProviderHub.",
    ).nullish(),
    "properties": ProviderRegistrationPropertiesInput.nullish(),
    "kind": z.string().describe(
      "Provider registration kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type. Known values: Managed, Hybrid, Direct.",
    ).nullish(),
  });

const ResourceTypeEndpointFeaturesRuleInput: z.ZodType = z.object({
  "requiredFeaturesPolicy": z.string().describe(
    "The required feature policy. Known values: Any, All.",
  ),
});

const ResourceTypeExtensionInput: z.ZodType = z.object({
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "extensionCategories": z.array(z.string()).describe(
    "The extension categories.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
});

const ResourceTypeEndpointInput: z.ZodType = z.object({
  "kind": z.string().describe(
    "Resource type endpoint kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type. Known values: Managed, Direct.",
  ).nullish(),
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRuleInput.describe(
    "The features rule.",
  ).nullish(),
  "extensions": z.array(ResourceTypeExtensionInput).describe("The extensions.")
    .nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe(
    "The endpoint type. Known values: NotSpecified, Canary, Production, TestInProduction.",
  ).nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
  "zones": z.array(z.string()).describe("List of zones.").nullish(),
  "dataBoundary": z.string().describe(
    "The data boundary. Known values: NotDefined, Global, EU, US.",
  ).nullish(),
});

const ResourceTypeExtensionOptionsResourceCreationBeginInput: z.ZodType = z
  .object({
    "request": z.array(z.string()).describe("The request.").nullish(),
    "response": z.array(z.string()).describe("The response.").nullish(),
  });

const ResourceTypeRegistrationPropertiesExtensionOptionsInput: z.ZodType = z
  .object({
    "resourceCreationBegin":
      ResourceTypeExtensionOptionsResourceCreationBeginInput.describe(
        "Resource creation begin.",
      ).nullish(),
  });

const SwaggerSpecificationLifecycleInfoInput: z.ZodType = z.object({
  "lifecycleStage": z.string().describe(
    "The lifecycle stage. Known values: InDevelopment, PrivatePreview, PublicPreview, GA, Retired.",
  ).nullish(),
});

const SwaggerSpecificationInput: z.ZodType = z.object({
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "swaggerSpecFolderUri": z.string().describe("The swagger spec folder uri.")
    .nullish(),
  "lifecycleInfo": SwaggerSpecificationLifecycleInfoInput.describe(
    "The swagger specification lifecycle information.",
  ).nullish(),
});

const AllowedUnauthorizedActionsExtensionInput: z.ZodType = z.object({
  "action": z.string().describe("The action.").nullish(),
  "intent": z.string().describe(
    "The intent. Known values: NOT_SPECIFIED, LOW_PRIVILEGE, DEFERRED_ACCESS_CHECK, RP_CONTRACT.",
  ).nullish(),
});

const AuthorizationActionMappingInput: z.ZodType = z.object({
  "original": z.string().describe("The original action name.").nullish(),
  "desired": z.string().describe("The desired action name.").nullish(),
});

const LinkedAccessCheckInput: z.ZodType = z.object({
  "actionName": z.string().describe("The action name.").nullish(),
  "linkedProperty": z.string().describe("The linked property.").nullish(),
  "linkedAction": z.string().describe("The linked action.").nullish(),
  "linkedActionVerb": z.string().describe("The linked action verb.").nullish(),
  "linkedType": z.string().describe("The linked type.").nullish(),
});

const LoggingRuleHiddenPropertyPathsInput: z.ZodType = z.object({
  "hiddenPathsOnRequest": z.array(z.string()).describe(
    "The hidden paths on request.",
  ).nullish(),
  "hiddenPathsOnResponse": z.array(z.string()).describe(
    "The hidden paths on response.",
  ).nullish(),
});

const LoggingRuleInput: z.ZodType = z.object({
  "action": z.string().describe("The action."),
  "direction": z.string().describe(
    "The direction. Known values: None, Request, Response.",
  ),
  "detailLevel": z.string().describe(
    "The detail level. Known values: None, Body.",
  ),
  "hiddenPropertyPaths": LoggingRuleHiddenPropertyPathsInput.describe(
    "The hidden property paths.",
  ).nullish(),
});

const ThrottlingMetricInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The throttling metric type Known values: NotSpecified, NumberOfRequests, NumberOfResources.",
  ),
  "limit": z.number().int().describe("The limit."),
  "interval": z.string().describe("The interval.").nullish(),
  "bucketSize": z.string().describe("The bucket size.").nullish(),
});

const ThrottlingRuleInput: z.ZodType = z.object({
  "action": z.string().describe("The action."),
  "metrics": z.array(ThrottlingMetricInput).describe("The metrics."),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "applicationId": z.array(z.string()).describe("The application id.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesFeaturesRuleInput: z.ZodType = z.object(
  {
    "requiredFeaturesPolicy": z.string().describe(
      "The required feature policy. Known values: Any, All.",
    ),
  },
);

const ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsInput:
  z.ZodType = z.object({
    "subscriptionStateOverrideActions": z.array(
      SubscriptionStateOverrideActionInput,
    ).describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ResourceTypeRegistrationPropertiesIdentityManagementInput: z.ZodType = z
  .object({
    "type": z.string().describe(
      "The type. Known values: NotSpecified, SystemAssigned, UserAssigned, Actor, DelegatedResourceIdentity.",
    ).nullish(),
    "applicationId": z.string().describe("The application id.").nullish(),
    "applicationIds": z.array(z.string()).describe("The application ids.")
      .nullish(),
    "delegationAppIds": z.array(z.string()).describe("The delegation app ids.")
      .nullish(),
  });

const ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecificationsInput:
  z.ZodType = z.object({
    "enableDefaultValidation": z.boolean().describe(
      "Whether default validation is enabled.",
    ).nullish(),
    "resourceTypesWithCustomValidation": z.array(z.string()).describe(
      "The resource types with custom validation.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesRequestHeaderOptionsInput: z.ZodType = z
  .object({
    "optInHeaders": z.string().describe(
      "The opt in headers. Known values: NotSpecified, SignedUserToken, ClientGroupMembership, SignedAuxiliaryTokens, UnboundedClientGroupMembership, PrivateLinkId, PrivateLinkResourceId, ManagementGroupAncestorsEncoded, PrivateLinkVnetTrafficTag, ResourceGroupLocation, ClientPrincipalNameEncoded, MSIResourceIdEncoded, UserContext, AuxiliaryUserContext.",
    ).nullish(),
    "optOutHeaders": z.string().describe(
      "The opt out headers. Known values: NotSpecified, SystemDataCreatedByLastModifiedBy.",
    ).nullish(),
  });

const SubscriptionStateRuleInput: z.ZodType = z.object({
  "state": z.string().describe(
    "The subscription state. Known values: NotDefined, Enabled, Warned, PastDue, Disabled, Deleted.",
  ).nullish(),
  "allowedActions": z.array(z.string()).describe("The allowed actions.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentOptionsInput:
  z.ZodType = z.object({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ExtendedLocationOptionsInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type. Known values: NotSpecified, CustomLocation, EdgeZone, ArcZone.",
  ).nullish(),
  "supportedPolicy": z.string().describe("Known values: NotSpecified, All.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesResourceMovePolicyInput: z.ZodType = z
  .object({
    "validationRequired": z.boolean().describe(
      "Whether validation is required.",
    ).nullish(),
    "crossResourceGroupMoveEnabled": z.boolean().describe(
      "Whether cross resource group move is enabled.",
    ).nullish(),
    "crossSubscriptionMoveEnabled": z.boolean().describe(
      "Whether cross subscription move is enabled.",
    ).nullish(),
  });

const ResourceDeletionPolicyPropertiesInput: z.ZodType = z.object({
  "minimumRetentionTime": z.string().describe("The minimum retention time.")
    .nullish(),
  "maximumRetentionTime": z.string().describe("The maximum retention time.")
    .nullish(),
});

const ResourceDeletionPolicyAndPropertiesInput: z.ZodType = z.object({
  "policyName": z.string().describe(
    "The resource deletion policy name. Known values: NotSpecified, Cascade, Force, SoftDelete.",
  ).nullish(),
  "properties": ResourceDeletionPolicyPropertiesInput.describe(
    "The resource deletion policy properties.",
  ).nullish(),
});

const ManagedResourceGroupDenyAssignmentConfigurationInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe(
      "Indicates whether the deny assignment configuration is enabled.",
    ).nullish(),
    "notActions": z.array(z.string()).describe(
      "The actions excluded from the deny assignment.",
    ).nullish(),
  });

const ResourceTypeManagedResourceGroupConfigurationInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether the managed resource group configuration is enabled.",
  ).nullish(),
  "resourceGroupLocationOverride": z.string().describe(
    "The resource group location override.",
  ).nullish(),
  "applicationIds": z.array(z.string()).describe("The application ids.")
    .nullish(),
  "denyAssignmentConfiguration":
    ManagedResourceGroupDenyAssignmentConfigurationInput.describe(
      "The deny assignment configuration.",
    ).nullish(),
});

const GroupConnectivityInformationInput: z.ZodType = z.object({
  "groupId": z.string().describe("The group id."),
  "requiredMembers": z.array(z.string()).describe(
    "List of required members for the group id.",
  ),
  "requiredZoneNames": z.array(z.string()).describe(
    "List of required zone names for the group id.",
  ),
  "redirectMapId": z.string().describe("The redirect map id.").nullish(),
});

const PrivateEndpointConfigurationInput: z.ZodType = z.object({
  "minApiVersion": z.string().describe(
    "The first api version that support private endpoint.",
  ),
  "groupConnectivityInformation": z.array(GroupConnectivityInformationInput)
    .describe("The list of group connectivity information."),
});

const WriteLockConfigurationInput: z.ZodType = z.object({
  "state": z.string().describe(
    "The state of write lock feature. The feature will ensure a deterministic sequence of write-operation within and across the verbs. Also the feature will ensure that the semantics of synchronous and long-running operations are honored. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ResourceTypeLifecycleInfoInput: z.ZodType = z.object({
  "lifecycleStage": z.string().describe(
    "The lifecycle stage. Known values: InDevelopment, PrivatePreview, PublicPreview, GA, Retired.",
  ).nullish(),
});

const ResourceConcurrencyControlOptionInput: z.ZodType = z.object({
  "policy": z.string().describe(
    "The policy. Known values: NotSpecified, SynchronizeBeginExtension.",
  ).nullish(),
});

const ResourceTypeRegistrationPropertiesResourceGraphConfigurationInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe("Whether it's enabled.").nullish(),
    "apiVersion": z.string().describe("The api version.").nullish(),
  });

const ResourceTypeRegistrationPropertiesManagementInput: z.ZodType = z.object({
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

const OpenApiValidationInput: z.ZodType = z.object({
  "allowNoncompliantCollectionResponse": z.boolean().describe(
    "Indicates whether a non compliance response is allowed for a LIST call",
  ).nullish(),
});

const OpenApiConfigurationInput: z.ZodType = z.object({
  "validation": OpenApiValidationInput.describe("The open api validation.")
    .nullish(),
});

const ResourceTypeOnBehalfOfTokenInput: z.ZodType = z.object({
  "actionName": z.string().describe("The action name.").nullish(),
  "lifeTime": z.string().describe("This is a TimeSpan property.").nullish(),
});

const LocationQuotaRuleInput: z.ZodType = z.object({
  "policy": z.string().describe(
    "The policy. Known values: Default, None, Restricted.",
  ).nullish(),
  "quotaId": z.string().describe("The quota id.").nullish(),
  "location": z.string().describe("The location.").nullish(),
});

const QuotaRuleInput: z.ZodType = z.object({
  "quotaPolicy": z.string().describe(
    "The quota policy. Known values: Default, None, Restricted.",
  ).nullish(),
  "locationRules": z.array(LocationQuotaRuleInput).describe(
    "The location rules.",
  ).nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const LinkedNotificationRuleInput: z.ZodType = z.object({
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "actionsOnFailedOperation": z.array(z.string()).describe(
    "The actions on failed operation.",
  ).nullish(),
  "fastPathActions": z.array(z.string()).describe("The fast path actions.")
    .nullish(),
  "fastPathActionsOnFailedOperation": z.array(z.string()).describe(
    "The fast path action on failed operation.",
  ).nullish(),
  "linkedNotificationTimeout": z.string().describe(
    "This is a TimeSpan property.",
  ).nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentPolicyInput:
  z.ZodType = z.object({
    "capabilities": z.string().describe(
      "The capabilities. Known values: Default, Preflight.",
    ),
    "preflightOptions": z.string().describe(
      "The preflight options. Known values: None, ValidationRequests, DeploymentRequests, TestOnly, RegisteredOnly.",
    ),
    "preflightNotifications": z.string().describe(
      "The preflight notifications. Known values: None, UnregisteredSubscriptions.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesAvailabilityZoneRuleInput: z.ZodType = z
  .object({
    "availabilityZonePolicy": z.string().describe(
      "Known values: NotSpecified, SingleZoned, MultiZoned.",
    ).nullish(),
  });

const AsyncTimeoutRuleInput: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "timeout": z.string().describe("This is a TimeSpan property").nullish(),
});

const ApiProfileInput: z.ZodType = z.object({
  "profileVersion": z.string().describe("Profile version.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
});

const LinkedOperationRuleInput: z.ZodType = z.object({
  "linkedOperation": z.string().describe(
    "The linked operation. Known values: None, CrossResourceGroupResourceMove, CrossSubscriptionResourceMove.",
  ),
  "linkedAction": z.string().describe(
    "The linked action. Known values: NotSpecified, Blocked, Validate, Enabled.",
  ),
  "dependsOnTypes": z.array(z.string()).describe("Depends on types.").nullish(),
});

const LegacyDisallowedConditionInput: z.ZodType = z.object({
  "disallowedLegacyOperations": z.array(z.string()).describe(
    "The disallowed legacy operations.",
  ).nullish(),
  "feature": z.string().describe("Feature string.").nullish(),
});

const ResourceTypeRegistrationPropertiesLegacyPolicyInput: z.ZodType = z.object(
  {
    "disallowedLegacyOperations": z.array(z.string()).nullish(),
    "disallowedConditions": z.array(LegacyDisallowedConditionInput).nullish(),
  },
);

const ResourceTypeRegistrationPropertiesCapacityRuleInput: z.ZodType = z.object(
  {
    "capacityPolicy": z.string().describe(
      "Capacity policy. Known values: Default, Restricted.",
    ).nullish(),
    "skuAlias": z.string().describe("Sku alias").nullish(),
  },
);

const ResourceTypeRegistrationPropertiesMarketplaceOptionsInput: z.ZodType = z
  .object({
    "addOnPlanConversionAllowed": z.boolean().describe(
      "Add-on plan conversion allowed.",
    ).nullish(),
  });

const AllowedResourceNameInput: z.ZodType = z.object({
  "name": z.string().describe("Resource name.").nullish(),
  "getActionVerb": z.string().describe("Get action verb.").nullish(),
});

const ResourceTypeRegistrationPropertiesResourceCacheInput: z.ZodType = z
  .object({
    "enableResourceCache": z.boolean().describe("Enable resource cache.")
      .nullish(),
    "resourceCacheExpirationTimespan": z.string().describe(
      "Resource cache expiration timespan. This is a TimeSpan property.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceQueryManagementInput:
  z.ZodType = z.object({
    "filterOption": z.string().describe(
      "Filter option. Known values: NotSpecified, EnableSubscriptionFilterOnTenant.",
    ).nullish(),
  });

const ActionConfigurationInput: z.ZodType = z.object({
  "authorizationAction": z.string().describe("Authorization action.").nullish(),
  "maxBatchSize": z.number().int().describe("The maximum batch size.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupportInput:
  z.ZodType = z.object({
    "supportedOperations": z.string().describe(
      "Supported operations. Known values: NotSpecified, Get, Delete.",
    ).nullish(),
    "maxBatchSize": z.number().int().describe("The maximum batch size.")
      .nullish(),
    "batchContractVersion": z.string().describe("Batch contract version.")
      .nullish(),
    "maxNestedBatchSize": z.number().int().describe(
      "The maximum nested batch size.",
    ).nullish(),
    "requiredFeatures": z.array(z.string()).describe("The required features.")
      .nullish(),
    "actionConfigurations": z.array(ActionConfigurationInput).describe(
      "Action Configurations.",
    ).nullish(),
  });

const DeleteDependencyInput: z.ZodType = z.object({
  "requiredFeatures": z.array(z.string()).describe("Required features.")
    .nullish(),
  "linkedProperty": z.string().describe("Linked property.").nullish(),
  "linkedType": z.string().describe("Linked type.").nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupportInput:
  z.ZodType = z.object({
    "minimumApiVersion": z.string().describe("Minimum API version.").nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceManagementOptionsInput:
  z.ZodType = z.object({
    "batchProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupportInput
        .describe("Batch provisioning support.").nullish(),
    "deleteDependencies": z.array(DeleteDependencyInput).describe(
      "Delete dependencies.",
    ).nullish(),
    "nestedProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupportInput
        .describe("Nested provisioning support.").nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagementInput:
  z.ZodType = z.object({
    "commonApiVersionsMergeMode": z.string().describe(
      "Common api versions merge mode. Known values: Merge, Overwrite.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesRoutingRuleInput: z.ZodType = z.object({
  "hostResourceType": z.string().describe("Hosted resource type.").nullish(),
});

const ResourceTypeRegistrationPropertiesInput: z.ZodType = z.object({
  "routingType": z.string().describe(
    "The resource routing type. Known values: Default, ProxyOnly, HostBased, Extension, Tenant, Fanout, LocationBased, Failover, CascadeExtension, ChildFanout, CascadeAuthorizedExtension, BypassEndpointSelectionOptimization, LocationMapping, ServiceFanout.",
  ).nullish(),
  "additionalOptions": z.string().describe(
    "The additional options. Known values: ProtectedAsyncOperationPolling, ProtectedAsyncOperationPollingAuditOnly.",
  ).nullish(),
  "crossTenantTokenValidation": z.string().describe(
    "The cross tenant token validation. Known values: EnsureSecureValidation, PassthroughInsecureToken.",
  ).nullish(),
  "regionality": z.string().describe(
    "The regionality. Known values: NotSpecified, Global, Regional.",
  ).nullish(),
  "endpoints": z.array(ResourceTypeEndpointInput).describe("The extensions.")
    .nullish(),
  "extensionOptions": ResourceTypeRegistrationPropertiesExtensionOptionsInput
    .describe("The extension options.").nullish(),
  "marketplaceType": z.enum([
    "NotSpecified",
    "AddOn",
    "Bypass",
    "Store",
    "ProviderHub",
  ]).describe("The marketplace type.").nullish(),
  "swaggerSpecifications": z.array(SwaggerSpecificationInput).describe(
    "The swagger specifications.",
  ).nullish(),
  "allowedUnauthorizedActions": z.array(z.string()).describe(
    "The allowed unauthorized actions.",
  ).nullish(),
  "allowedUnauthorizedActionsExtensions": z.array(
    AllowedUnauthorizedActionsExtensionInput,
  ).describe("The allowed unauthorized actions extensions.").nullish(),
  "authorizationActionMappings": z.array(AuthorizationActionMappingInput)
    .describe("The authorization action mappings").nullish(),
  "linkedAccessChecks": z.array(LinkedAccessCheckInput).describe(
    "The linked access checks.",
  ).nullish(),
  "defaultApiVersion": z.string().describe("The default api version.")
    .nullish(),
  "loggingRules": z.array(LoggingRuleInput).describe("The logging rules.")
    .nullish(),
  "throttlingRules": z.array(ThrottlingRuleInput).describe(
    "The throttling rules.",
  ).nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeRegistrationPropertiesFeaturesRuleInput.describe(
    "The features rule.",
  ).nullish(),
  "enableAsyncOperation": z.boolean().describe(
    "Whether async operation is enabled.",
  ).nullish(),
  "enableThirdPartyS2S": z.boolean().describe(
    "Whether third party S2S is enabled.",
  ).nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsInput
      .describe("The subscription lifecycle notification specifications.")
      .nullish(),
  "isPureProxy": z.boolean().describe("Whether it is pure proxy.").nullish(),
  "identityManagement":
    ResourceTypeRegistrationPropertiesIdentityManagementInput.describe(
      "The identity management.",
    ).nullish(),
  "checkNameAvailabilitySpecifications":
    ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecificationsInput
      .describe("The check name availability specifications.").nullish(),
  "disallowedActionVerbs": z.array(z.string()).describe(
    "The disallowed action verbs.",
  ).nullish(),
  "requestHeaderOptions":
    ResourceTypeRegistrationPropertiesRequestHeaderOptionsInput.describe(
      "The request header options.",
    ).nullish(),
  "subscriptionStateRules": z.array(SubscriptionStateRuleInput).describe(
    "The subscription state rules.",
  ).nullish(),
  "templateDeploymentOptions":
    ResourceTypeRegistrationPropertiesTemplateDeploymentOptionsInput.describe(
      "The template deployment options.",
    ).nullish(),
  "extendedLocations": z.array(ExtendedLocationOptionsInput).describe(
    "The extended locations.",
  ).nullish(),
  "resourceMovePolicy":
    ResourceTypeRegistrationPropertiesResourceMovePolicyInput.describe(
      "The resource move policy.",
    ).nullish(),
  "resourceDeletionPolicy": z.string().describe(
    "The resource deletion policy. Known values: NotSpecified, CascadeDeleteAll, CascadeDeleteProxyOnlyChildren, Cascade, Force.",
  ).nullish(),
  "resourceDeletionPolicies": z.array(ResourceDeletionPolicyAndPropertiesInput)
    .describe("List of resource deletion policies added.").nullish(),
  "managedResourceGroupConfiguration":
    ResourceTypeManagedResourceGroupConfigurationInput.describe(
      "The managed resource group configuration.",
    ).nullish(),
  "privateEndpointConfiguration": PrivateEndpointConfigurationInput.describe(
    "The private endpoint configuration.",
  ).nullish(),
  "writeLock": WriteLockConfigurationInput.describe(
    "The write lock configuration.",
  ).nullish(),
  "superScaleEnabled": z.boolean().describe(
    "Indicates whether super scale is enabled.",
  ).nullish(),
  "lifecycleInfo": ResourceTypeLifecycleInfoInput.describe(
    "The resource type lifecycle information.",
  ).nullish(),
  "resourceConcurrencyControlOptions": z.record(
    z.string(),
    ResourceConcurrencyControlOptionInput.nullable(),
  ).describe("The resource concurrency control options.").nullish(),
  "resourceGraphConfiguration":
    ResourceTypeRegistrationPropertiesResourceGraphConfigurationInput.describe(
      "The resource graph configuration.",
    ).nullish(),
  "management": ResourceTypeRegistrationPropertiesManagementInput.describe(
    "The resource provider management.",
  ).nullish(),
  "openApiConfiguration": OpenApiConfigurationInput.describe(
    "The open api configuration.",
  ).nullish(),
  "onBehalfOfTokens": ResourceTypeOnBehalfOfTokenInput.describe(
    "The on behalf of tokens.",
  ).nullish(),
  "category": z.string().describe(
    "The category. Known values: None, FreeForm, Internal, PureProxy.",
  ).nullish(),
  "resourceValidation": z.string().describe(
    "The resource validation. Known values: NotSpecified, ReservedWords, ProfaneWords.",
  ).nullish(),
  "disallowedEndUserOperations": z.array(z.string()).describe(
    "The disallowed end user operations.",
  ).nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).describe(
    "The metadata.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "quotaRule": QuotaRuleInput.describe("The quota rule.").nullish(),
  "notifications": z.array(NotificationInput).describe("The notifications.")
    .nullish(),
  "linkedNotificationRules": z.array(LinkedNotificationRuleInput).describe(
    "The linked notification rules.",
  ).nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRulesInput
    .describe("The resource provider authorization rules.").nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "templateDeploymentPolicy":
    ResourceTypeRegistrationPropertiesTemplateDeploymentPolicyInput.describe(
      "The template deployment policy.",
    ).nullish(),
  "allowEmptyRoleAssignments": z.boolean().describe(
    "The allow empty role assignments.",
  ).nullish(),
  "policyExecutionType": z.string().describe(
    "The policy execution type. Known values: NotSpecified, ExecutePolicies, BypassPolicies, ExpectPartialPutRequests.",
  ).nullish(),
  "availabilityZoneRule":
    ResourceTypeRegistrationPropertiesAvailabilityZoneRuleInput.describe(
      "The availability zone rule.",
    ).nullish(),
  "asyncTimeoutRules": z.array(AsyncTimeoutRuleInput).describe(
    "Async timeout rules",
  ).nullish(),
  "commonApiVersions": z.array(z.string()).describe(
    "Common API versions for the resource type.",
  ).nullish(),
  "apiProfiles": z.array(ApiProfileInput).describe("The api profiles.")
    .nullish(),
  "linkedOperationRules": z.array(LinkedOperationRuleInput).describe(
    "The linked operation rules.",
  ).nullish(),
  "legacyName": z.string().describe("The legacy name.").nullish(),
  "legacyNames": z.array(z.string()).describe("The legacy names.").nullish(),
  "allowedTemplateDeploymentReferenceActions": z.array(z.string()).describe(
    "Allowed template deployment reference actions.",
  ).nullish(),
  "legacyPolicy": ResourceTypeRegistrationPropertiesLegacyPolicyInput.describe(
    "The legacy policy.",
  ).nullish(),
  "manifestLink": z.string().describe("Manifest link.").nullish(),
  "capacityRule": ResourceTypeRegistrationPropertiesCapacityRuleInput.describe(
    "Capacity rule.",
  ).nullish(),
  "marketplaceOptions":
    ResourceTypeRegistrationPropertiesMarketplaceOptionsInput.describe(
      "Marketplace options.",
    ).nullish(),
  "allowedResourceNames": z.array(AllowedResourceNameInput).describe(
    "The allowed resource names.",
  ).nullish(),
  "resourceCache": ResourceTypeRegistrationPropertiesResourceCacheInput
    .describe("Resource cache options.").nullish(),
  "resourceQueryManagement":
    ResourceTypeRegistrationPropertiesResourceQueryManagementInput.describe(
      "Resource query management options.",
    ).nullish(),
  "supportsTags": z.boolean().describe("Whether tags are supported.").nullish(),
  "resourceManagementOptions":
    ResourceTypeRegistrationPropertiesResourceManagementOptionsInput.describe(
      "Resource management options.",
    ).nullish(),
  "groupingTag": z.string().describe("Grouping tag.").nullish(),
  "addResourceListTargetLocations": z.boolean().describe(
    "Add resource list target locations?",
  ).nullish(),
  "resourceTypeCommonAttributeManagement":
    ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagementInput
      .describe("Resource type common attribute management.").nullish(),
  "routingRule": ResourceTypeRegistrationPropertiesRoutingRuleInput.describe(
    "Routing rule.",
  ).nullish(),
  "frontdoorRequestMode": z.string().describe(
    "The frontdoor request mode. Known values: NotSpecified, UseManifest.",
  ).nullish(),
  "resourceSubType": z.string().describe(
    "The resource sub type. Known values: NotSpecified, AsyncOperation.",
  ).nullish(),
  "asyncOperationResourceTypeName": z.string().describe(
    "The async operation resource type name.",
  ).nullish(),
});

const ResourceTypeRegistrationInput: z.ZodType = z.object({
  "name": z.string().describe("The resource type.").nullish(),
  "properties": ResourceTypeRegistrationPropertiesInput.nullish(),
  "kind": z.string().describe(
    "Resource type registration kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type. Known values: Managed, Hybrid, Direct.",
  ).nullish(),
});

const DefaultRolloutSpecificationAutoProvisionConfigInput: z.ZodType = z.object(
  {
    "storage": z.boolean().describe(
      "Whether auto provisioning for storage is enabled.",
    ).nullish(),
    "resourceGraph": z.boolean().describe(
      "Whether auto provisioning for resource graph is enabled.",
    ).nullish(),
  },
);

const CheckinManifestParamsInput: z.ZodType = z.object({
  "environment": z.string().describe(
    "The environment supplied to the checkin manifest operation.",
  ),
  "baselineArmManifestLocation": z.string().describe(
    "The baseline ARM manifest location supplied to the checkin manifest operation.",
  ),
  "swaggerUri": z.string().describe(
    "The URI of the signed-off OpenAPI specification pull request associated with the manifest check-in.",
  ).nullish(),
  "checkinComment": z.string().describe(
    "The comment associated with the manifest check-in.",
  ).nullish(),
});

const ManifestCheckinSpecificationInput: z.ZodType = z.object({
  "manifestCheckinOption": z.string().describe(
    "The manifest checkin option. Known values: AttemptAutomaticManifestCheckin, DoNotAttemptAutomaticManifestCheckin.",
  ).nullish(),
  "manifestCheckinParams": CheckinManifestParamsInput.describe(
    "The manifest checkin params.",
  ).nullish(),
});

const DefaultRolloutPropertiesSpecificationInput: z.ZodType = z.object({
  "expeditedRollout": DefaultRolloutSpecificationExpeditedRolloutInput.describe(
    "The expedited rollout definition.",
  ).nullish(),
  "canary": DefaultRolloutSpecificationCanaryInput.describe(
    "The canary traffic region configuration.",
  ).nullish(),
  "lowTraffic": DefaultRolloutSpecificationLowTrafficInput.describe(
    "The low traffic region configuration.",
  ).nullish(),
  "mediumTraffic": DefaultRolloutSpecificationMediumTrafficInput.describe(
    "The medium traffic region configuration.",
  ).nullish(),
  "highTraffic": DefaultRolloutSpecificationHighTrafficInput.describe(
    "The high traffic region configuration.",
  ).nullish(),
  "restOfTheWorldGroupOne":
    DefaultRolloutSpecificationRestOfTheWorldGroupOneInput.describe(
      "The rest of the world group one region configuration.",
    ).nullish(),
  "restOfTheWorldGroupTwo":
    DefaultRolloutSpecificationRestOfTheWorldGroupTwoInput.describe(
      "The rest of the world group two region configuration.",
    ).nullish(),
  "providerRegistration": DefaultRolloutSpecificationProviderRegistrationInput
    .describe("The provider registration.").nullish(),
  "resourceTypeRegistrations": z.array(ResourceTypeRegistrationInput).describe(
    "The resource type registrations.",
  ).nullish(),
  "autoProvisionConfig": DefaultRolloutSpecificationAutoProvisionConfigInput
    .describe("The auto provisioning config.").nullish(),
  "manifestCheckinSpecification": ManifestCheckinSpecificationInput.describe(
    "The manifest checkin specification.",
  ).nullish(),
});

const TypedErrorInfoInput: z.ZodType = z.object({
  "type": z.string().describe("The type of the error."),
});

const ExtendedErrorInfoInput: z.ZodType = z.object({
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the error.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "details": z.array(z.lazy(() => ExtendedErrorInfoInput)).describe(
    "The error details.",
  ).nullish(),
  "additionalInfo": z.array(TypedErrorInfoInput).describe(
    "The additional error information.",
  ).nullish(),
});

const DefaultRolloutStatusManifestCheckinStatusInput: z.ZodType = z.object({
  "isCheckedIn": z.boolean().describe("Whether the manifest is checked in."),
  "statusMessage": z.string().describe("The status message."),
  "pullRequest": z.string().describe("The pull request.").nullish(),
  "commitId": z.string().describe("The commit id.").nullish(),
});

const DefaultRolloutPropertiesStatusInput: z.ZodType = z.object({
  "completedRegions": z.array(z.string()).describe("The completed regions.")
    .nullish(),
  "failedOrSkippedRegions": z.record(
    z.string(),
    ExtendedErrorInfoInput.nullable(),
  ).describe("The failed or skipped regions.").nullish(),
  "nextTrafficRegion": z.string().describe(
    "The next traffic region. Known values: NotSpecified, Canary, LowTraffic, MediumTraffic, HighTraffic, None, RestOfTheWorldGroupOne, RestOfTheWorldGroupTwo.",
  ).nullish(),
  "nextTrafficRegionScheduledTime": z.string().describe(
    "The next traffic region scheduled time.",
  ).nullish(),
  "subscriptionReregistrationResult": z.string().describe(
    "The subscription reregistration result. Known values: NotApplicable, ConditionalUpdate, ForcedUpdate, Failed.",
  ).nullish(),
  "manifestCheckinStatus": DefaultRolloutStatusManifestCheckinStatusInput
    .describe("The manifest checkin status.").nullish(),
});

const DefaultRolloutPropertiesInput: z.ZodType = z.object({
  "specification": DefaultRolloutPropertiesSpecificationInput.describe(
    "The default rollout specification.",
  ).nullish(),
  "status": DefaultRolloutPropertiesStatusInput.describe(
    "The default rollout status.",
  ).nullish(),
});

const DefaultRolloutSpecificationExpeditedRolloutCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const DefaultRolloutSpecificationCanaryCreate: z.ZodType = z.object({
  "skipRegions": z.array(z.string()).nullish(),
  "regions": z.array(z.string()).nullish(),
});

const DefaultRolloutSpecificationLowTrafficCreate: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().nullish(),
});

const DefaultRolloutSpecificationMediumTrafficCreate: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().nullish(),
});

const DefaultRolloutSpecificationHighTrafficCreate: z.ZodType = z.object({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().nullish(),
});

const DefaultRolloutSpecificationRestOfTheWorldGroupOneCreate: z.ZodType = z
  .object({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().nullish(),
  });

const DefaultRolloutSpecificationRestOfTheWorldGroupTwoCreate: z.ZodType = z
  .object({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().nullish(),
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

const DefaultRolloutSpecificationProviderRegistrationCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties": ProviderRegistrationPropertiesCreate.nullish(),
    "kind": z.string().nullish(),
  });

const ResourceTypeEndpointFeaturesRuleCreate: z.ZodType = z.object({
  "requiredFeaturesPolicy": z.string().nullish(),
});

const ResourceTypeExtensionCreate: z.ZodType = z.object({
  "endpointUri": z.string().nullish(),
  "extensionCategories": z.array(z.string()).nullish(),
  "timeout": z.string().nullish(),
});

const ResourceTypeEndpointCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "apiVersions": z.array(z.string()).nullish(),
  "locations": z.array(z.string()).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRuleCreate.nullish(),
  "extensions": z.array(ResourceTypeExtensionCreate).nullish(),
  "timeout": z.string().nullish(),
  "endpointType": z.string().nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationCreate.nullish(),
  "skuLink": z.string().nullish(),
  "endpointUri": z.string().nullish(),
  "apiVersion": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
  "dataBoundary": z.string().nullish(),
});

const ResourceTypeExtensionOptionsResourceCreationBeginCreate: z.ZodType = z
  .object({
    "request": z.array(z.string()).nullish(),
    "response": z.array(z.string()).nullish(),
  });

const ResourceTypeRegistrationPropertiesExtensionOptionsCreate: z.ZodType = z
  .object({
    "resourceCreationBegin":
      ResourceTypeExtensionOptionsResourceCreationBeginCreate.nullish(),
  });

const SwaggerSpecificationLifecycleInfoCreate: z.ZodType = z.object({
  "lifecycleStage": z.string().nullish(),
});

const SwaggerSpecificationCreate: z.ZodType = z.object({
  "apiVersions": z.array(z.string()).nullish(),
  "swaggerSpecFolderUri": z.string().nullish(),
  "lifecycleInfo": SwaggerSpecificationLifecycleInfoCreate.nullish(),
});

const AllowedUnauthorizedActionsExtensionCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "intent": z.string().nullish(),
});

const AuthorizationActionMappingCreate: z.ZodType = z.object({
  "original": z.string().nullish(),
  "desired": z.string().nullish(),
});

const LinkedAccessCheckCreate: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "linkedProperty": z.string().nullish(),
  "linkedAction": z.string().nullish(),
  "linkedActionVerb": z.string().nullish(),
  "linkedType": z.string().nullish(),
});

const LoggingRuleHiddenPropertyPathsCreate: z.ZodType = z.object({
  "hiddenPathsOnRequest": z.array(z.string()).nullish(),
  "hiddenPathsOnResponse": z.array(z.string()).nullish(),
});

const LoggingRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "direction": z.string().nullish(),
  "detailLevel": z.string().nullish(),
  "hiddenPropertyPaths": LoggingRuleHiddenPropertyPathsCreate.nullish(),
});

const ThrottlingMetricCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "limit": z.number().int().nullish(),
  "interval": z.string().nullish(),
  "bucketSize": z.string().nullish(),
});

const ThrottlingRuleCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "metrics": z.array(ThrottlingMetricCreate).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "applicationId": z.array(z.string()).nullish(),
});

const ResourceTypeRegistrationPropertiesFeaturesRuleCreate: z.ZodType = z
  .object({
    "requiredFeaturesPolicy": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsCreate:
  z.ZodType = z.object({
    "subscriptionStateOverrideActions": z.array(
      SubscriptionStateOverrideActionCreate,
    ).nullish(),
    "softDeleteTTL": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesIdentityManagementCreate: z.ZodType = z
  .object({
    "type": z.string().nullish(),
    "applicationId": z.string().nullish(),
    "applicationIds": z.array(z.string()).nullish(),
    "delegationAppIds": z.array(z.string()).nullish(),
  });

const ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecificationsCreate:
  z.ZodType = z.object({
    "enableDefaultValidation": z.boolean().nullish(),
    "resourceTypesWithCustomValidation": z.array(z.string()).nullish(),
  });

const ResourceTypeRegistrationPropertiesRequestHeaderOptionsCreate: z.ZodType =
  z.object({
    "optInHeaders": z.string().nullish(),
    "optOutHeaders": z.string().nullish(),
  });

const SubscriptionStateRuleCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "allowedActions": z.array(z.string()).nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentOptionsCreate:
  z.ZodType = z.object({
    "preflightSupported": z.boolean().nullish(),
    "preflightOptions": z.array(z.string()).nullish(),
  });

const ExtendedLocationOptionsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "supportedPolicy": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceMovePolicyCreate: z.ZodType = z
  .object({
    "validationRequired": z.boolean().nullish(),
    "crossResourceGroupMoveEnabled": z.boolean().nullish(),
    "crossSubscriptionMoveEnabled": z.boolean().nullish(),
  });

const ResourceDeletionPolicyPropertiesCreate: z.ZodType = z.object({
  "minimumRetentionTime": z.string().nullish(),
  "maximumRetentionTime": z.string().nullish(),
});

const ResourceDeletionPolicyAndPropertiesCreate: z.ZodType = z.object({
  "policyName": z.string().nullish(),
  "properties": ResourceDeletionPolicyPropertiesCreate.nullish(),
});

const ManagedResourceGroupDenyAssignmentConfigurationCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "notActions": z.array(z.string()).nullish(),
  });

const ResourceTypeManagedResourceGroupConfigurationCreate: z.ZodType = z.object(
  {
    "enabled": z.boolean().nullish(),
    "resourceGroupLocationOverride": z.string().nullish(),
    "applicationIds": z.array(z.string()).nullish(),
    "denyAssignmentConfiguration":
      ManagedResourceGroupDenyAssignmentConfigurationCreate.nullish(),
  },
);

const GroupConnectivityInformationCreate: z.ZodType = z.object({
  "groupId": z.string().nullish(),
  "requiredMembers": z.array(z.string()).nullish(),
  "requiredZoneNames": z.array(z.string()).nullish(),
  "redirectMapId": z.string().nullish(),
});

const PrivateEndpointConfigurationCreate: z.ZodType = z.object({
  "minApiVersion": z.string().nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformationCreate)
    .nullish(),
});

const WriteLockConfigurationCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const ResourceTypeLifecycleInfoCreate: z.ZodType = z.object({
  "lifecycleStage": z.string().nullish(),
});

const ResourceConcurrencyControlOptionCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceGraphConfigurationCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "apiVersion": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesManagementCreate: z.ZodType = z.object({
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

const OpenApiValidationCreate: z.ZodType = z.object({
  "allowNoncompliantCollectionResponse": z.boolean().nullish(),
});

const OpenApiConfigurationCreate: z.ZodType = z.object({
  "validation": OpenApiValidationCreate.nullish(),
});

const ResourceTypeOnBehalfOfTokenCreate: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "lifeTime": z.string().nullish(),
});

const LocationQuotaRuleCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
  "quotaId": z.string().nullish(),
  "location": z.string().nullish(),
});

const QuotaRuleCreate: z.ZodType = z.object({
  "quotaPolicy": z.string().nullish(),
  "locationRules": z.array(LocationQuotaRuleCreate).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
});

const LinkedNotificationRuleCreate: z.ZodType = z.object({
  "actions": z.array(z.string()).nullish(),
  "actionsOnFailedOperation": z.array(z.string()).nullish(),
  "fastPathActions": z.array(z.string()).nullish(),
  "fastPathActionsOnFailedOperation": z.array(z.string()).nullish(),
  "linkedNotificationTimeout": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentPolicyCreate:
  z.ZodType = z.object({
    "capabilities": z.string().nullish(),
    "preflightOptions": z.string().nullish(),
    "preflightNotifications": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesAvailabilityZoneRuleCreate: z.ZodType =
  z.object({
    "availabilityZonePolicy": z.string().nullish(),
  });

const AsyncTimeoutRuleCreate: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "timeout": z.string().nullish(),
});

const ApiProfileCreate: z.ZodType = z.object({
  "profileVersion": z.string().nullish(),
  "apiVersion": z.string().nullish(),
});

const LinkedOperationRuleCreate: z.ZodType = z.object({
  "linkedOperation": z.string().nullish(),
  "linkedAction": z.string().nullish(),
  "dependsOnTypes": z.array(z.string()).nullish(),
});

const LegacyDisallowedConditionCreate: z.ZodType = z.object({
  "disallowedLegacyOperations": z.array(z.string()).nullish(),
  "feature": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesLegacyPolicyCreate: z.ZodType = z
  .object({
    "disallowedLegacyOperations": z.array(z.string()).nullish(),
    "disallowedConditions": z.array(LegacyDisallowedConditionCreate).nullish(),
  });

const ResourceTypeRegistrationPropertiesCapacityRuleCreate: z.ZodType = z
  .object({
    "capacityPolicy": z.string().nullish(),
    "skuAlias": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesMarketplaceOptionsCreate: z.ZodType = z
  .object({
    "addOnPlanConversionAllowed": z.boolean().nullish(),
  });

const AllowedResourceNameCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "getActionVerb": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceCacheCreate: z.ZodType = z
  .object({
    "enableResourceCache": z.boolean().nullish(),
    "resourceCacheExpirationTimespan": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceQueryManagementCreate:
  z.ZodType = z.object({
    "filterOption": z.string().nullish(),
  });

const ActionConfigurationCreate: z.ZodType = z.object({
  "authorizationAction": z.string().nullish(),
  "maxBatchSize": z.number().int().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupportCreate:
  z.ZodType = z.object({
    "supportedOperations": z.string().nullish(),
    "maxBatchSize": z.number().int().nullish(),
    "batchContractVersion": z.string().nullish(),
    "maxNestedBatchSize": z.number().int().nullish(),
    "requiredFeatures": z.array(z.string()).nullish(),
    "actionConfigurations": z.array(ActionConfigurationCreate).nullish(),
  });

const DeleteDependencyCreate: z.ZodType = z.object({
  "requiredFeatures": z.array(z.string()).nullish(),
  "linkedProperty": z.string().nullish(),
  "linkedType": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupportCreate:
  z.ZodType = z.object({
    "minimumApiVersion": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceManagementOptionsCreate:
  z.ZodType = z.object({
    "batchProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupportCreate
        .nullish(),
    "deleteDependencies": z.array(DeleteDependencyCreate).nullish(),
    "nestedProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupportCreate
        .nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagementCreate:
  z.ZodType = z.object({
    "commonApiVersionsMergeMode": z.string().nullish(),
  });

const ResourceTypeRegistrationPropertiesRoutingRuleCreate: z.ZodType = z.object(
  {
    "hostResourceType": z.string().nullish(),
  },
);

const ResourceTypeRegistrationPropertiesCreate: z.ZodType = z.object({
  "routingType": z.string().nullish(),
  "additionalOptions": z.string().nullish(),
  "crossTenantTokenValidation": z.string().nullish(),
  "regionality": z.string().nullish(),
  "endpoints": z.array(ResourceTypeEndpointCreate).nullish(),
  "extensionOptions": ResourceTypeRegistrationPropertiesExtensionOptionsCreate
    .nullish(),
  "marketplaceType": z.string().nullish(),
  "swaggerSpecifications": z.array(SwaggerSpecificationCreate).nullish(),
  "allowedUnauthorizedActions": z.array(z.string()).nullish(),
  "allowedUnauthorizedActionsExtensions": z.array(
    AllowedUnauthorizedActionsExtensionCreate,
  ).nullish(),
  "authorizationActionMappings": z.array(AuthorizationActionMappingCreate)
    .nullish(),
  "linkedAccessChecks": z.array(LinkedAccessCheckCreate).nullish(),
  "defaultApiVersion": z.string().nullish(),
  "loggingRules": z.array(LoggingRuleCreate).nullish(),
  "throttlingRules": z.array(ThrottlingRuleCreate).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "featuresRule": ResourceTypeRegistrationPropertiesFeaturesRuleCreate
    .nullish(),
  "enableAsyncOperation": z.boolean().nullish(),
  "enableThirdPartyS2S": z.boolean().nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecificationsCreate
      .nullish(),
  "isPureProxy": z.boolean().nullish(),
  "identityManagement":
    ResourceTypeRegistrationPropertiesIdentityManagementCreate.nullish(),
  "checkNameAvailabilitySpecifications":
    ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecificationsCreate
      .nullish(),
  "disallowedActionVerbs": z.array(z.string()).nullish(),
  "requestHeaderOptions":
    ResourceTypeRegistrationPropertiesRequestHeaderOptionsCreate.nullish(),
  "subscriptionStateRules": z.array(SubscriptionStateRuleCreate).nullish(),
  "templateDeploymentOptions":
    ResourceTypeRegistrationPropertiesTemplateDeploymentOptionsCreate.nullish(),
  "extendedLocations": z.array(ExtendedLocationOptionsCreate).nullish(),
  "resourceMovePolicy":
    ResourceTypeRegistrationPropertiesResourceMovePolicyCreate.nullish(),
  "resourceDeletionPolicy": z.string().nullish(),
  "resourceDeletionPolicies": z.array(ResourceDeletionPolicyAndPropertiesCreate)
    .nullish(),
  "managedResourceGroupConfiguration":
    ResourceTypeManagedResourceGroupConfigurationCreate.nullish(),
  "privateEndpointConfiguration": PrivateEndpointConfigurationCreate.nullish(),
  "writeLock": WriteLockConfigurationCreate.nullish(),
  "superScaleEnabled": z.boolean().nullish(),
  "lifecycleInfo": ResourceTypeLifecycleInfoCreate.nullish(),
  "resourceConcurrencyControlOptions": z.record(
    z.string(),
    ResourceConcurrencyControlOptionCreate.nullable(),
  ).nullish(),
  "resourceGraphConfiguration":
    ResourceTypeRegistrationPropertiesResourceGraphConfigurationCreate
      .nullish(),
  "management": ResourceTypeRegistrationPropertiesManagementCreate.nullish(),
  "openApiConfiguration": OpenApiConfigurationCreate.nullish(),
  "onBehalfOfTokens": ResourceTypeOnBehalfOfTokenCreate.nullish(),
  "category": z.string().nullish(),
  "resourceValidation": z.string().nullish(),
  "disallowedEndUserOperations": z.array(z.string()).nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).nullish(),
  "skuLink": z.string().nullish(),
  "quotaRule": QuotaRuleCreate.nullish(),
  "notifications": z.array(NotificationCreate).nullish(),
  "linkedNotificationRules": z.array(LinkedNotificationRuleCreate).nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRulesCreate
    .nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationCreate.nullish(),
  "templateDeploymentPolicy":
    ResourceTypeRegistrationPropertiesTemplateDeploymentPolicyCreate.nullish(),
  "allowEmptyRoleAssignments": z.boolean().nullish(),
  "policyExecutionType": z.string().nullish(),
  "availabilityZoneRule":
    ResourceTypeRegistrationPropertiesAvailabilityZoneRuleCreate.nullish(),
  "asyncTimeoutRules": z.array(AsyncTimeoutRuleCreate).nullish(),
  "commonApiVersions": z.array(z.string()).nullish(),
  "apiProfiles": z.array(ApiProfileCreate).nullish(),
  "linkedOperationRules": z.array(LinkedOperationRuleCreate).nullish(),
  "legacyName": z.string().nullish(),
  "legacyNames": z.array(z.string()).nullish(),
  "allowedTemplateDeploymentReferenceActions": z.array(z.string()).nullish(),
  "legacyPolicy": ResourceTypeRegistrationPropertiesLegacyPolicyCreate
    .nullish(),
  "manifestLink": z.string().nullish(),
  "capacityRule": ResourceTypeRegistrationPropertiesCapacityRuleCreate
    .nullish(),
  "marketplaceOptions":
    ResourceTypeRegistrationPropertiesMarketplaceOptionsCreate.nullish(),
  "allowedResourceNames": z.array(AllowedResourceNameCreate).nullish(),
  "resourceCache": ResourceTypeRegistrationPropertiesResourceCacheCreate
    .nullish(),
  "resourceQueryManagement":
    ResourceTypeRegistrationPropertiesResourceQueryManagementCreate.nullish(),
  "supportsTags": z.boolean().nullish(),
  "resourceManagementOptions":
    ResourceTypeRegistrationPropertiesResourceManagementOptionsCreate.nullish(),
  "groupingTag": z.string().nullish(),
  "addResourceListTargetLocations": z.boolean().nullish(),
  "resourceTypeCommonAttributeManagement":
    ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagementCreate
      .nullish(),
  "routingRule": ResourceTypeRegistrationPropertiesRoutingRuleCreate.nullish(),
  "frontdoorRequestMode": z.string().nullish(),
  "resourceSubType": z.string().nullish(),
  "asyncOperationResourceTypeName": z.string().nullish(),
});

const ResourceTypeRegistrationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ResourceTypeRegistrationPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const DefaultRolloutSpecificationAutoProvisionConfigCreate: z.ZodType = z
  .object({
    "storage": z.boolean().nullish(),
    "resourceGraph": z.boolean().nullish(),
  });

const CheckinManifestParamsCreate: z.ZodType = z.object({
  "environment": z.string().nullish(),
  "baselineArmManifestLocation": z.string().nullish(),
  "swaggerUri": z.string().nullish(),
  "checkinComment": z.string().nullish(),
});

const ManifestCheckinSpecificationCreate: z.ZodType = z.object({
  "manifestCheckinOption": z.string().nullish(),
  "manifestCheckinParams": CheckinManifestParamsCreate.nullish(),
});

const DefaultRolloutPropertiesSpecificationCreate: z.ZodType = z.object({
  "expeditedRollout": DefaultRolloutSpecificationExpeditedRolloutCreate
    .nullish(),
  "canary": DefaultRolloutSpecificationCanaryCreate.nullish(),
  "lowTraffic": DefaultRolloutSpecificationLowTrafficCreate.nullish(),
  "mediumTraffic": DefaultRolloutSpecificationMediumTrafficCreate.nullish(),
  "highTraffic": DefaultRolloutSpecificationHighTrafficCreate.nullish(),
  "restOfTheWorldGroupOne":
    DefaultRolloutSpecificationRestOfTheWorldGroupOneCreate.nullish(),
  "restOfTheWorldGroupTwo":
    DefaultRolloutSpecificationRestOfTheWorldGroupTwoCreate.nullish(),
  "providerRegistration": DefaultRolloutSpecificationProviderRegistrationCreate
    .nullish(),
  "resourceTypeRegistrations": z.array(ResourceTypeRegistrationCreate)
    .nullish(),
  "autoProvisionConfig": DefaultRolloutSpecificationAutoProvisionConfigCreate
    .nullish(),
  "manifestCheckinSpecification": ManifestCheckinSpecificationCreate.nullish(),
});

const TypedErrorInfoCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ExtendedErrorInfoCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "target": z.string().nullish(),
  "message": z.string().nullish(),
  "details": z.array(z.lazy(() => ExtendedErrorInfoCreate)).nullish(),
  "additionalInfo": z.array(TypedErrorInfoCreate).nullish(),
});

const DefaultRolloutStatusManifestCheckinStatusCreate: z.ZodType = z.object({
  "isCheckedIn": z.boolean().nullish(),
  "statusMessage": z.string().nullish(),
  "pullRequest": z.string().nullish(),
  "commitId": z.string().nullish(),
});

const DefaultRolloutPropertiesStatusCreate: z.ZodType = z.object({
  "completedRegions": z.array(z.string()).nullish(),
  "failedOrSkippedRegions": z.record(
    z.string(),
    ExtendedErrorInfoCreate.nullable(),
  ).nullish(),
  "nextTrafficRegion": z.string().nullish(),
  "nextTrafficRegionScheduledTime": z.string().nullish(),
  "subscriptionReregistrationResult": z.string().nullish(),
  "manifestCheckinStatus": DefaultRolloutStatusManifestCheckinStatusCreate
    .nullish(),
});

const DefaultRolloutPropertiesCreate: z.ZodType = z.object({
  "specification": DefaultRolloutPropertiesSpecificationCreate.nullish(),
  "status": DefaultRolloutPropertiesStatusCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const DefaultRolloutSpecificationExpeditedRollout: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether expedited rollout is enabled/disabled",
  ).nullish(),
});

const DefaultRolloutSpecificationCanary: z.ZodType = z.looseObject({
  "skipRegions": z.array(z.string()).describe("The skip regions.").nullish(),
  "regions": z.array(z.string()).describe("The regions.").nullish(),
});

const DefaultRolloutSpecificationLowTraffic: z.ZodType = z.looseObject({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationMediumTraffic: z.ZodType = z.looseObject({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationHighTraffic: z.ZodType = z.looseObject({
  "regions": z.array(z.string()).nullish(),
  "waitDuration": z.string().describe("The wait duration.").nullish(),
});

const DefaultRolloutSpecificationRestOfTheWorldGroupOne: z.ZodType = z
  .looseObject({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().describe("The wait duration.").nullish(),
  });

const DefaultRolloutSpecificationRestOfTheWorldGroupTwo: z.ZodType = z
  .looseObject({
    "regions": z.array(z.string()).nullish(),
    "waitDuration": z.string().describe("The wait duration.").nullish(),
  });

const ResourceProviderManifestPropertiesProviderAuthentication: z.ZodType = z
  .looseObject({
    "allowedAudiences": z.array(z.string()).describe("The allowed audiences.")
      .nullish(),
  });

const AdditionalAuthorization: z.ZodType = z.looseObject({
  "applicationId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ResourceProviderAuthorizationManagedByAuthorization: z.ZodType = z
  .looseObject({
    "additionalAuthorizations": z.array(AdditionalAuthorization).nullish(),
    "managedByResourceRoleDefinitionId": z.string().describe(
      "The managed by resource role definition ID for the application.",
    ).nullish(),
    "allowManagedByInheritance": z.boolean().describe(
      "Indicates whether the managed by resource role definition ID should be inherited.",
    ).nullish(),
  });

const ThirdPartyExtension: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of third party extension.").nullish(),
});

const ResourceProviderAuthorization: z.ZodType = z.looseObject({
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

const ResourceProviderService: z.ZodType = z.looseObject({
  "serviceName": z.string().describe("The service name.").nullish(),
  "status": z.string().describe("The status.").nullish(),
});

const ResourceProviderManifestPropertiesFeaturesRule: z.ZodType = z.looseObject(
  {
    "requiredFeaturesPolicy": z.string().describe(
      "The required feature policy.",
    ).nullish(),
  },
);

const ResourceProviderManifestPropertiesRequestHeaderOptions: z.ZodType = z
  .looseObject({
    "optInHeaders": z.string().describe("The opt in headers.").nullish(),
    "optOutHeaders": z.string().describe("The opt out headers.").nullish(),
  });

const ResourceAccessRole: z.ZodType = z.looseObject({
  "allowedGroupClaims": z.array(z.string()).describe(
    "The allowed group claims.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
});

const ResourceProviderManagementErrorResponseMessageOptions: z.ZodType = z
  .looseObject({
    "serverFailureResponseMessageType": z.string().describe(
      "Type of server failure response message.",
    ).nullish(),
  });

const ResourceProviderManagementExpeditedRolloutMetadata: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe("Expedited rollout enabled?").nullish(),
    "expeditedRolloutIntent": z.string().describe("Expedited rollout intent.")
      .nullish(),
  });

const ResourceProviderManifestPropertiesManagement: z.ZodType = z.looseObject({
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

const ResourceProviderCapabilities: z.ZodType = z.looseObject({
  "quotaId": z.string().describe("The quota id.").nullish(),
  "effect": z.string().describe("The effect.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const ResourceProviderManifestPropertiesTemplateDeploymentOptions: z.ZodType = z
  .looseObject({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ResourceProviderEndpointFeaturesRule: z.ZodType = z.looseObject({
  "requiredFeaturesPolicy": z.string().describe("The required feature policy.")
    .nullish(),
});

const ResourceProviderEndpoint: z.ZodType = z.looseObject({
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

const Notification: z.ZodType = z.looseObject({
  "notificationType": z.string().describe("The notification type.").nullish(),
  "skipNotifications": z.string().describe(
    "Whether notifications should be skipped.",
  ).nullish(),
});

const TokenAuthConfiguration: z.ZodType = z.looseObject({
  "authenticationScheme": z.string().describe("The authentication scheme.")
    .nullish(),
  "signedRequestScope": z.string().describe("The signed request scope.")
    .nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().describe(
    "Whether certification authentication fallback is disabled.",
  ).nullish(),
});

const FanoutLinkedNotificationRule: z.ZodType = z.looseObject({
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "endpoints": z.array(ResourceProviderEndpoint).describe("The endpoints.")
    .nullish(),
});

const AsyncOperationPollingRules: z.ZodType = z.looseObject({
  "authorizationActions": z.array(z.string()).describe(
    "The authorization actions.",
  ).nullish(),
  "additionalOptions": z.string().describe("The additional options.").nullish(),
});

const ResourceProviderAuthorizationRules: z.ZodType = z.looseObject({
  "asyncOperationPollingRules": AsyncOperationPollingRules.describe(
    "The async operation polling rules.",
  ).nullish(),
});

const ResourceHydrationAccount: z.ZodType = z.looseObject({
  "maxChildResourceConsistencyJobLimit": z.number().int().describe(
    "The max child resource consistency job limit.",
  ).nullish(),
  "encryptedKey": z.string().meta({ sensitive: true }).describe(
    "The encrypted key.",
  ).nullish(),
  "accountName": z.string().describe("The account name.").nullish(),
  "subscriptionId": z.string().describe("The subscription id.").nullish(),
});

const EndpointInformation: z.ZodType = z.looseObject({
  "endpoint": z.string().describe("The endpoint.").nullish(),
  "endpointType": z.string().describe("The endpoint type.").nullish(),
  "schemaVersion": z.string().describe("The schema version.").nullish(),
});

const FilterRule: z.ZodType = z.looseObject({
  "filterQuery": z.string().describe("The filter query.").nullish(),
  "endpointInformation": z.array(EndpointInformation).describe(
    "The endpoint information.",
  ).nullish(),
});

const SubscriberSetting: z.ZodType = z.looseObject({
  "filterRules": z.array(FilterRule).describe("The filter rules.").nullish(),
});

const ResourceProviderManifestPropertiesNotificationSettings: z.ZodType = z
  .looseObject({
    "subscriberSettings": z.array(SubscriberSetting).nullish(),
  });

const ResourceProviderManifestPropertiesResourceGroupLockOptionDuringMove:
  z.ZodType = z.looseObject({
    "blockActionVerb": z.string().describe(
      "The action verb that will be blocked when the resource group is locked during move.",
    ).nullish(),
  });

const ResourceProviderManifestPropertiesResponseOptions: z.ZodType = z
  .looseObject({
    "serviceClientOptionsType": z.string().nullish(),
  });

const ProviderHubMetadataProviderAuthentication: z.ZodType = z.looseObject({
  "allowedAudiences": z.array(z.string()).describe("The allowed audiences.")
    .nullish(),
});

const LightHouseAuthorization: z.ZodType = z.looseObject({
  "principalId": z.string().describe("The principal id.").nullish(),
  "roleDefinitionId": z.string().describe("The role definition id.").nullish(),
});

const ProviderHubMetadataThirdPartyProviderAuthorization: z.ZodType = z
  .looseObject({
    "authorizations": z.array(LightHouseAuthorization).describe(
      "The authorizations.",
    ).nullish(),
    "managedByTenantId": z.string().describe("The managed by tenant id.")
      .nullish(),
  });

const ProviderRegistrationPropertiesProviderHubMetadata: z.ZodType = z
  .looseObject({
    "providerAuthorizations": z.array(ResourceProviderAuthorization).describe(
      "The provider authorizations.",
    ).nullish(),
    "providerAuthentication": ProviderHubMetadataProviderAuthentication
      .describe("The provider authentication.").nullish(),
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

const SubscriptionStateOverrideAction: z.ZodType = z.looseObject({
  "state": z.string().describe("The state.").nullish(),
  "action": z.string().describe("The action.").nullish(),
});

const ProviderRegistrationPropertiesSubscriptionLifecycleNotificationSpecifications:
  z.ZodType = z.looseObject({
    "subscriptionStateOverrideActions": z.array(SubscriptionStateOverrideAction)
      .describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ProviderRegistrationPropertiesPrivateResourceProviderConfiguration:
  z.ZodType = z.looseObject({
    "allowedSubscriptions": z.array(z.string()).describe(
      "The allowed subscriptions.",
    ).nullish(),
  });

const ResourceProviderLifecycleInfo: z.ZodType = z.looseObject({
  "isolationType": z.string().describe("The isolation type.").nullish(),
  "partnerCategory": z.string().describe("The partner category.").nullish(),
  "lifecycleStage": z.string().describe("The lifecycle stage.").nullish(),
  "allowedSubscriptions": z.array(z.string()).describe(
    "The list of allowed subscriptions for this resource provider.",
  ).nullish(),
});

const ProviderRegistrationProperties: z.ZodType = z.looseObject({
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

const DefaultRolloutSpecificationProviderRegistration: z.ZodType = z
  .looseObject({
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

const ResourceTypeEndpointFeaturesRule: z.ZodType = z.looseObject({
  "requiredFeaturesPolicy": z.string().describe("The required feature policy.")
    .nullish(),
});

const ResourceTypeExtension: z.ZodType = z.looseObject({
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "extensionCategories": z.array(z.string()).describe(
    "The extension categories.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
});

const ResourceTypeEndpoint: z.ZodType = z.looseObject({
  "kind": z.string().describe(
    "Resource type endpoint kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRule.describe(
    "The features rule.",
  ).nullish(),
  "extensions": z.array(ResourceTypeExtension).describe("The extensions.")
    .nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe("The endpoint type.").nullish(),
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
  "zones": z.array(z.string()).describe("List of zones.").nullish(),
  "dataBoundary": z.string().describe("The data boundary.").nullish(),
});

const ResourceTypeExtensionOptionsResourceCreationBegin: z.ZodType = z
  .looseObject({
    "request": z.array(z.string()).describe("The request.").nullish(),
    "response": z.array(z.string()).describe("The response.").nullish(),
  });

const ResourceTypeRegistrationPropertiesExtensionOptions: z.ZodType = z
  .looseObject({
    "resourceCreationBegin": ResourceTypeExtensionOptionsResourceCreationBegin
      .describe("Resource creation begin.").nullish(),
  });

const SwaggerSpecificationLifecycleInfo: z.ZodType = z.looseObject({
  "lifecycleStage": z.string().describe("The lifecycle stage.").nullish(),
});

const SwaggerSpecification: z.ZodType = z.looseObject({
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "swaggerSpecFolderUri": z.string().describe("The swagger spec folder uri.")
    .nullish(),
  "lifecycleInfo": SwaggerSpecificationLifecycleInfo.describe(
    "The swagger specification lifecycle information.",
  ).nullish(),
});

const AllowedUnauthorizedActionsExtension: z.ZodType = z.looseObject({
  "action": z.string().describe("The action.").nullish(),
  "intent": z.string().describe("The intent.").nullish(),
});

const AuthorizationActionMapping: z.ZodType = z.looseObject({
  "original": z.string().describe("The original action name.").nullish(),
  "desired": z.string().describe("The desired action name.").nullish(),
});

const LinkedAccessCheck: z.ZodType = z.looseObject({
  "actionName": z.string().describe("The action name.").nullish(),
  "linkedProperty": z.string().describe("The linked property.").nullish(),
  "linkedAction": z.string().describe("The linked action.").nullish(),
  "linkedActionVerb": z.string().describe("The linked action verb.").nullish(),
  "linkedType": z.string().describe("The linked type.").nullish(),
  "options": z.string().describe("The options for the linked access check.")
    .nullish(),
});

const LoggingRuleHiddenPropertyPaths: z.ZodType = z.looseObject({
  "hiddenPathsOnRequest": z.array(z.string()).describe(
    "The hidden paths on request.",
  ).nullish(),
  "hiddenPathsOnResponse": z.array(z.string()).describe(
    "The hidden paths on response.",
  ).nullish(),
});

const LoggingRule: z.ZodType = z.looseObject({
  "action": z.string().describe("The action.").nullish(),
  "direction": z.string().describe("The direction.").nullish(),
  "detailLevel": z.string().describe("The detail level.").nullish(),
  "hiddenPropertyPaths": LoggingRuleHiddenPropertyPaths.describe(
    "The hidden property paths.",
  ).nullish(),
});

const ThrottlingMetric: z.ZodType = z.looseObject({
  "type": z.string().describe("The throttling metric type").nullish(),
  "limit": z.number().int().describe("The limit.").nullish(),
  "interval": z.string().describe("The interval.").nullish(),
  "bucketSize": z.string().describe("The bucket size.").nullish(),
});

const ThrottlingRule: z.ZodType = z.looseObject({
  "action": z.string().describe("The action.").nullish(),
  "metrics": z.array(ThrottlingMetric).describe("The metrics.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "applicationId": z.array(z.string()).describe("The application id.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesFeaturesRule: z.ZodType = z.looseObject(
  {
    "requiredFeaturesPolicy": z.string().describe(
      "The required feature policy.",
    ).nullish(),
  },
);

const ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecifications:
  z.ZodType = z.looseObject({
    "subscriptionStateOverrideActions": z.array(SubscriptionStateOverrideAction)
      .describe("The subscription state override actions.").nullish(),
    "softDeleteTTL": z.string().describe("The soft delete TTL.").nullish(),
  });

const ResourceTypeRegistrationPropertiesIdentityManagement: z.ZodType = z
  .looseObject({
    "type": z.string().describe("The type.").nullish(),
    "applicationId": z.string().describe("The application id.").nullish(),
    "applicationIds": z.array(z.string()).describe("The application ids.")
      .nullish(),
    "delegationAppIds": z.array(z.string()).describe("The delegation app ids.")
      .nullish(),
  });

const ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecifications:
  z.ZodType = z.looseObject({
    "enableDefaultValidation": z.boolean().describe(
      "Whether default validation is enabled.",
    ).nullish(),
    "resourceTypesWithCustomValidation": z.array(z.string()).describe(
      "The resource types with custom validation.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesRequestHeaderOptions: z.ZodType = z
  .looseObject({
    "optInHeaders": z.string().describe("The opt in headers.").nullish(),
    "optOutHeaders": z.string().describe("The opt out headers.").nullish(),
  });

const SubscriptionStateRule: z.ZodType = z.looseObject({
  "state": z.string().describe("The subscription state.").nullish(),
  "allowedActions": z.array(z.string()).describe("The allowed actions.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentOptions: z.ZodType = z
  .looseObject({
    "preflightSupported": z.boolean().describe(
      "Whether preflight is supported.",
    ).nullish(),
    "preflightOptions": z.array(z.string()).describe("The preflight options.")
      .nullish(),
  });

const ExtendedLocationOptions: z.ZodType = z.looseObject({
  "type": z.string().describe("The type.").nullish(),
  "supportedPolicy": z.string().nullish(),
});

const ResourceTypeRegistrationPropertiesResourceMovePolicy: z.ZodType = z
  .looseObject({
    "validationRequired": z.boolean().describe(
      "Whether validation is required.",
    ).nullish(),
    "crossResourceGroupMoveEnabled": z.boolean().describe(
      "Whether cross resource group move is enabled.",
    ).nullish(),
    "crossSubscriptionMoveEnabled": z.boolean().describe(
      "Whether cross subscription move is enabled.",
    ).nullish(),
  });

const ResourceDeletionPolicyProperties: z.ZodType = z.looseObject({
  "minimumRetentionTime": z.string().describe("The minimum retention time.")
    .nullish(),
  "maximumRetentionTime": z.string().describe("The maximum retention time.")
    .nullish(),
});

const ResourceDeletionPolicyAndProperties: z.ZodType = z.looseObject({
  "policyName": z.string().describe("The resource deletion policy name.")
    .nullish(),
  "properties": ResourceDeletionPolicyProperties.describe(
    "The resource deletion policy properties.",
  ).nullish(),
});

const ManagedResourceGroupDenyAssignmentConfiguration: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Indicates whether the deny assignment configuration is enabled.",
    ).nullish(),
    "notActions": z.array(z.string()).describe(
      "The actions excluded from the deny assignment.",
    ).nullish(),
  });

const ResourceTypeManagedResourceGroupConfiguration: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether the managed resource group configuration is enabled.",
  ).nullish(),
  "resourceGroupLocationOverride": z.string().describe(
    "The resource group location override.",
  ).nullish(),
  "applicationIds": z.array(z.string()).describe("The application ids.")
    .nullish(),
  "denyAssignmentConfiguration": ManagedResourceGroupDenyAssignmentConfiguration
    .describe("The deny assignment configuration.").nullish(),
});

const GroupConnectivityInformation: z.ZodType = z.looseObject({
  "groupId": z.string().describe("The group id.").nullish(),
  "requiredMembers": z.array(z.string()).describe(
    "List of required members for the group id.",
  ).nullish(),
  "requiredZoneNames": z.array(z.string()).describe(
    "List of required zone names for the group id.",
  ).nullish(),
  "redirectMapId": z.string().describe("The redirect map id.").nullish(),
});

const PrivateEndpointConfiguration: z.ZodType = z.looseObject({
  "minApiVersion": z.string().describe(
    "The first api version that support private endpoint.",
  ).nullish(),
  "groupConnectivityInformation": z.array(GroupConnectivityInformation)
    .describe("The list of group connectivity information.").nullish(),
});

const WriteLockConfiguration: z.ZodType = z.looseObject({
  "state": z.string().describe(
    "The state of write lock feature. The feature will ensure a deterministic sequence of write-operation within and across the verbs. Also the feature will ensure that the semantics of synchronous and long-running operations are honored.",
  ).nullish(),
});

const ResourceTypeLifecycleInfo: z.ZodType = z.looseObject({
  "lifecycleStage": z.string().describe("The lifecycle stage.").nullish(),
});

const ResourceConcurrencyControlOption: z.ZodType = z.looseObject({
  "policy": z.string().describe("The policy.").nullish(),
});

const ResourceTypeRegistrationPropertiesResourceGraphConfiguration: z.ZodType =
  z.looseObject({
    "enabled": z.boolean().describe("Whether it's enabled.").nullish(),
    "apiVersion": z.string().describe("The api version.").nullish(),
  });

const ResourceTypeRegistrationPropertiesManagement: z.ZodType = z.looseObject({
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

const OpenApiValidation: z.ZodType = z.looseObject({
  "allowNoncompliantCollectionResponse": z.boolean().describe(
    "Indicates whether a non compliance response is allowed for a LIST call",
  ).nullish(),
});

const OpenApiConfiguration: z.ZodType = z.looseObject({
  "validation": OpenApiValidation.describe("The open api validation.")
    .nullish(),
});

const ResourceTypeOnBehalfOfToken: z.ZodType = z.looseObject({
  "actionName": z.string().describe("The action name.").nullish(),
  "lifeTime": z.string().describe("This is a TimeSpan property.").nullish(),
});

const LocationQuotaRule: z.ZodType = z.looseObject({
  "policy": z.string().describe("The policy.").nullish(),
  "quotaId": z.string().describe("The quota id.").nullish(),
  "location": z.string().describe("The location.").nullish(),
});

const QuotaRule: z.ZodType = z.looseObject({
  "quotaPolicy": z.string().describe("The quota policy.").nullish(),
  "locationRules": z.array(LocationQuotaRule).describe("The location rules.")
    .nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
});

const LinkedNotificationRule: z.ZodType = z.looseObject({
  "actions": z.array(z.string()).describe("The actions.").nullish(),
  "actionsOnFailedOperation": z.array(z.string()).describe(
    "The actions on failed operation.",
  ).nullish(),
  "fastPathActions": z.array(z.string()).describe("The fast path actions.")
    .nullish(),
  "fastPathActionsOnFailedOperation": z.array(z.string()).describe(
    "The fast path action on failed operation.",
  ).nullish(),
  "linkedNotificationTimeout": z.string().describe(
    "This is a TimeSpan property.",
  ).nullish(),
});

const ResourceTypeRegistrationPropertiesTemplateDeploymentPolicy: z.ZodType = z
  .looseObject({
    "capabilities": z.string().describe("The capabilities.").nullish(),
    "preflightOptions": z.string().describe("The preflight options.").nullish(),
    "preflightNotifications": z.string().describe(
      "The preflight notifications.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesAvailabilityZoneRule: z.ZodType = z
  .looseObject({
    "availabilityZonePolicy": z.string().nullish(),
  });

const AsyncTimeoutRule: z.ZodType = z.looseObject({
  "actionName": z.string().nullish(),
  "timeout": z.string().describe("This is a TimeSpan property").nullish(),
});

const ApiProfile: z.ZodType = z.looseObject({
  "profileVersion": z.string().describe("Profile version.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
});

const LinkedOperationRule: z.ZodType = z.looseObject({
  "linkedOperation": z.string().describe("The linked operation.").nullish(),
  "linkedAction": z.string().describe("The linked action.").nullish(),
  "dependsOnTypes": z.array(z.string()).describe("Depends on types.").nullish(),
});

const LegacyDisallowedCondition: z.ZodType = z.looseObject({
  "disallowedLegacyOperations": z.array(z.string()).describe(
    "The disallowed legacy operations.",
  ).nullish(),
  "feature": z.string().describe("Feature string.").nullish(),
});

const ResourceTypeRegistrationPropertiesLegacyPolicy: z.ZodType = z.looseObject(
  {
    "disallowedLegacyOperations": z.array(z.string()).nullish(),
    "disallowedConditions": z.array(LegacyDisallowedCondition).nullish(),
  },
);

const ResourceTypeRegistrationPropertiesCapacityRule: z.ZodType = z.looseObject(
  {
    "capacityPolicy": z.string().describe("Capacity policy.").nullish(),
    "skuAlias": z.string().describe("Sku alias").nullish(),
  },
);

const ResourceTypeRegistrationPropertiesMarketplaceOptions: z.ZodType = z
  .looseObject({
    "addOnPlanConversionAllowed": z.boolean().describe(
      "Add-on plan conversion allowed.",
    ).nullish(),
  });

const AllowedResourceName: z.ZodType = z.looseObject({
  "name": z.string().describe("Resource name.").nullish(),
  "getActionVerb": z.string().describe("Get action verb.").nullish(),
});

const ResourceTypeRegistrationPropertiesResourceCache: z.ZodType = z
  .looseObject({
    "enableResourceCache": z.boolean().describe("Enable resource cache.")
      .nullish(),
    "resourceCacheExpirationTimespan": z.string().describe(
      "Resource cache expiration timespan. This is a TimeSpan property.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceQueryManagement: z.ZodType = z
  .looseObject({
    "filterOption": z.string().describe("Filter option.").nullish(),
  });

const ActionConfiguration: z.ZodType = z.looseObject({
  "authorizationAction": z.string().describe("Authorization action.").nullish(),
  "maxBatchSize": z.number().int().describe("The maximum batch size.")
    .nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupport:
  z.ZodType = z.looseObject({
    "supportedOperations": z.string().describe("Supported operations.")
      .nullish(),
    "maxBatchSize": z.number().int().describe("The maximum batch size.")
      .nullish(),
    "batchContractVersion": z.string().describe("Batch contract version.")
      .nullish(),
    "maxNestedBatchSize": z.number().int().describe(
      "The maximum nested batch size.",
    ).nullish(),
    "requiredFeatures": z.array(z.string()).describe("The required features.")
      .nullish(),
    "actionConfigurations": z.array(ActionConfiguration).describe(
      "Action Configurations.",
    ).nullish(),
  });

const DeleteDependency: z.ZodType = z.looseObject({
  "requiredFeatures": z.array(z.string()).describe("Required features.")
    .nullish(),
  "linkedProperty": z.string().describe("Linked property.").nullish(),
  "linkedType": z.string().describe("Linked type.").nullish(),
});

const ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupport:
  z.ZodType = z.looseObject({
    "minimumApiVersion": z.string().describe("Minimum API version.").nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceManagementOptions: z.ZodType = z
  .looseObject({
    "batchProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsBatchProvisioningSupport
        .describe("Batch provisioning support.").nullish(),
    "deleteDependencies": z.array(DeleteDependency).describe(
      "Delete dependencies.",
    ).nullish(),
    "nestedProvisioningSupport":
      ResourceTypeRegistrationPropertiesResourceManagementOptionsNestedProvisioningSupport
        .describe("Nested provisioning support.").nullish(),
  });

const ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagement:
  z.ZodType = z.looseObject({
    "commonApiVersionsMergeMode": z.string().describe(
      "Common api versions merge mode.",
    ).nullish(),
  });

const ResourceTypeRegistrationPropertiesRoutingRule: z.ZodType = z.looseObject({
  "hostResourceType": z.string().describe("Hosted resource type.").nullish(),
});

const ResourceTypeRegistrationProperties: z.ZodType = z.looseObject({
  "routingType": z.string().describe("The resource routing type.").nullish(),
  "additionalOptions": z.string().describe("The additional options.").nullish(),
  "crossTenantTokenValidation": z.string().describe(
    "The cross tenant token validation.",
  ).nullish(),
  "regionality": z.string().describe("The regionality.").nullish(),
  "endpoints": z.array(ResourceTypeEndpoint).describe("The extensions.")
    .nullish(),
  "extensionOptions": ResourceTypeRegistrationPropertiesExtensionOptions
    .describe("The extension options.").nullish(),
  "marketplaceType": z.string().describe("The marketplace type.").nullish(),
  "swaggerSpecifications": z.array(SwaggerSpecification).describe(
    "The swagger specifications.",
  ).nullish(),
  "allowedUnauthorizedActions": z.array(z.string()).describe(
    "The allowed unauthorized actions.",
  ).nullish(),
  "allowedUnauthorizedActionsExtensions": z.array(
    AllowedUnauthorizedActionsExtension,
  ).describe("The allowed unauthorized actions extensions.").nullish(),
  "authorizationActionMappings": z.array(AuthorizationActionMapping).describe(
    "The authorization action mappings",
  ).nullish(),
  "linkedAccessChecks": z.array(LinkedAccessCheck).describe(
    "The linked access checks.",
  ).nullish(),
  "defaultApiVersion": z.string().describe("The default api version.")
    .nullish(),
  "loggingRules": z.array(LoggingRule).describe("The logging rules.").nullish(),
  "throttlingRules": z.array(ThrottlingRule).describe("The throttling rules.")
    .nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeRegistrationPropertiesFeaturesRule.describe(
    "The features rule.",
  ).nullish(),
  "enableAsyncOperation": z.boolean().describe(
    "Whether async operation is enabled.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "enableThirdPartyS2S": z.boolean().describe(
    "Whether third party S2S is enabled.",
  ).nullish(),
  "subscriptionLifecycleNotificationSpecifications":
    ResourceTypeRegistrationPropertiesSubscriptionLifecycleNotificationSpecifications
      .describe("The subscription lifecycle notification specifications.")
      .nullish(),
  "isPureProxy": z.boolean().describe("Whether it is pure proxy.").nullish(),
  "identityManagement": ResourceTypeRegistrationPropertiesIdentityManagement
    .describe("The identity management.").nullish(),
  "checkNameAvailabilitySpecifications":
    ResourceTypeRegistrationPropertiesCheckNameAvailabilitySpecifications
      .describe("The check name availability specifications.").nullish(),
  "disallowedActionVerbs": z.array(z.string()).describe(
    "The disallowed action verbs.",
  ).nullish(),
  "requestHeaderOptions": ResourceTypeRegistrationPropertiesRequestHeaderOptions
    .describe("The request header options.").nullish(),
  "subscriptionStateRules": z.array(SubscriptionStateRule).describe(
    "The subscription state rules.",
  ).nullish(),
  "templateDeploymentOptions":
    ResourceTypeRegistrationPropertiesTemplateDeploymentOptions.describe(
      "The template deployment options.",
    ).nullish(),
  "extendedLocations": z.array(ExtendedLocationOptions).describe(
    "The extended locations.",
  ).nullish(),
  "resourceMovePolicy": ResourceTypeRegistrationPropertiesResourceMovePolicy
    .describe("The resource move policy.").nullish(),
  "resourceDeletionPolicy": z.string().describe("The resource deletion policy.")
    .nullish(),
  "resourceDeletionPolicies": z.array(ResourceDeletionPolicyAndProperties)
    .describe("List of resource deletion policies added.").nullish(),
  "managedResourceGroupConfiguration":
    ResourceTypeManagedResourceGroupConfiguration.describe(
      "The managed resource group configuration.",
    ).nullish(),
  "privateEndpointConfiguration": PrivateEndpointConfiguration.describe(
    "The private endpoint configuration.",
  ).nullish(),
  "writeLock": WriteLockConfiguration.describe("The write lock configuration.")
    .nullish(),
  "superScaleEnabled": z.boolean().describe(
    "Indicates whether super scale is enabled.",
  ).nullish(),
  "lifecycleInfo": ResourceTypeLifecycleInfo.describe(
    "The resource type lifecycle information.",
  ).nullish(),
  "resourceConcurrencyControlOptions": z.record(
    z.string(),
    ResourceConcurrencyControlOption.nullable(),
  ).describe("The resource concurrency control options.").nullish(),
  "resourceGraphConfiguration":
    ResourceTypeRegistrationPropertiesResourceGraphConfiguration.describe(
      "The resource graph configuration.",
    ).nullish(),
  "management": ResourceTypeRegistrationPropertiesManagement.describe(
    "The resource provider management.",
  ).nullish(),
  "openApiConfiguration": OpenApiConfiguration.describe(
    "The open api configuration.",
  ).nullish(),
  "onBehalfOfTokens": ResourceTypeOnBehalfOfToken.describe(
    "The on behalf of tokens.",
  ).nullish(),
  "category": z.string().describe("The category.").nullish(),
  "resourceValidation": z.string().describe("The resource validation.")
    .nullish(),
  "disallowedEndUserOperations": z.array(z.string()).describe(
    "The disallowed end user operations.",
  ).nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).describe(
    "The metadata.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "quotaRule": QuotaRule.describe("The quota rule.").nullish(),
  "notifications": z.array(Notification).describe("The notifications.")
    .nullish(),
  "linkedNotificationRules": z.array(LinkedNotificationRule).describe(
    "The linked notification rules.",
  ).nullish(),
  "resourceProviderAuthorizationRules": ResourceProviderAuthorizationRules
    .describe("The resource provider authorization rules.").nullish(),
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "templateDeploymentPolicy":
    ResourceTypeRegistrationPropertiesTemplateDeploymentPolicy.describe(
      "The template deployment policy.",
    ).nullish(),
  "allowEmptyRoleAssignments": z.boolean().describe(
    "The allow empty role assignments.",
  ).nullish(),
  "policyExecutionType": z.string().describe("The policy execution type.")
    .nullish(),
  "availabilityZoneRule": ResourceTypeRegistrationPropertiesAvailabilityZoneRule
    .describe("The availability zone rule.").nullish(),
  "asyncTimeoutRules": z.array(AsyncTimeoutRule).describe("Async timeout rules")
    .nullish(),
  "commonApiVersions": z.array(z.string()).describe(
    "Common API versions for the resource type.",
  ).nullish(),
  "apiProfiles": z.array(ApiProfile).describe("The api profiles.").nullish(),
  "linkedOperationRules": z.array(LinkedOperationRule).describe(
    "The linked operation rules.",
  ).nullish(),
  "legacyName": z.string().describe("The legacy name.").nullish(),
  "legacyNames": z.array(z.string()).describe("The legacy names.").nullish(),
  "allowedTemplateDeploymentReferenceActions": z.array(z.string()).describe(
    "Allowed template deployment reference actions.",
  ).nullish(),
  "legacyPolicy": ResourceTypeRegistrationPropertiesLegacyPolicy.describe(
    "The legacy policy.",
  ).nullish(),
  "manifestLink": z.string().describe("Manifest link.").nullish(),
  "capacityRule": ResourceTypeRegistrationPropertiesCapacityRule.describe(
    "Capacity rule.",
  ).nullish(),
  "marketplaceOptions": ResourceTypeRegistrationPropertiesMarketplaceOptions
    .describe("Marketplace options.").nullish(),
  "allowedResourceNames": z.array(AllowedResourceName).describe(
    "The allowed resource names.",
  ).nullish(),
  "resourceCache": ResourceTypeRegistrationPropertiesResourceCache.describe(
    "Resource cache options.",
  ).nullish(),
  "resourceQueryManagement":
    ResourceTypeRegistrationPropertiesResourceQueryManagement.describe(
      "Resource query management options.",
    ).nullish(),
  "supportsTags": z.boolean().describe("Whether tags are supported.").nullish(),
  "resourceManagementOptions":
    ResourceTypeRegistrationPropertiesResourceManagementOptions.describe(
      "Resource management options.",
    ).nullish(),
  "groupingTag": z.string().describe("Grouping tag.").nullish(),
  "addResourceListTargetLocations": z.boolean().describe(
    "Add resource list target locations?",
  ).nullish(),
  "resourceTypeCommonAttributeManagement":
    ResourceTypeRegistrationPropertiesResourceTypeCommonAttributeManagement
      .describe("Resource type common attribute management.").nullish(),
  "routingRule": ResourceTypeRegistrationPropertiesRoutingRule.describe(
    "Routing rule.",
  ).nullish(),
  "frontdoorRequestMode": z.string().describe("The frontdoor request mode.")
    .nullish(),
  "resourceSubType": z.string().describe("The resource sub type.").nullish(),
  "asyncOperationResourceTypeName": z.string().describe(
    "The async operation resource type name.",
  ).nullish(),
});

const ResourceTypeRegistration: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The resource type.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ResourceTypeRegistrationProperties.nullish(),
  "kind": z.string().describe(
    "Resource type registration kind. This Metadata is also used by portal/tooling/etc to render different UX experiences for resources of the same type.",
  ).nullish(),
});

const DefaultRolloutSpecificationAutoProvisionConfig: z.ZodType = z.looseObject(
  {
    "storage": z.boolean().describe(
      "Whether auto provisioning for storage is enabled.",
    ).nullish(),
    "resourceGraph": z.boolean().describe(
      "Whether auto provisioning for resource graph is enabled.",
    ).nullish(),
  },
);

const CheckinManifestParams: z.ZodType = z.looseObject({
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
});

const ManifestCheckinSpecification: z.ZodType = z.looseObject({
  "manifestCheckinOption": z.string().describe("The manifest checkin option.")
    .nullish(),
  "manifestCheckinParams": CheckinManifestParams.describe(
    "The manifest checkin params.",
  ).nullish(),
});

const DefaultRolloutPropertiesSpecification: z.ZodType = z.looseObject({
  "expeditedRollout": DefaultRolloutSpecificationExpeditedRollout.describe(
    "The expedited rollout definition.",
  ).nullish(),
  "canary": DefaultRolloutSpecificationCanary.describe(
    "The canary traffic region configuration.",
  ).nullish(),
  "lowTraffic": DefaultRolloutSpecificationLowTraffic.describe(
    "The low traffic region configuration.",
  ).nullish(),
  "mediumTraffic": DefaultRolloutSpecificationMediumTraffic.describe(
    "The medium traffic region configuration.",
  ).nullish(),
  "highTraffic": DefaultRolloutSpecificationHighTraffic.describe(
    "The high traffic region configuration.",
  ).nullish(),
  "restOfTheWorldGroupOne": DefaultRolloutSpecificationRestOfTheWorldGroupOne
    .describe("The rest of the world group one region configuration.")
    .nullish(),
  "restOfTheWorldGroupTwo": DefaultRolloutSpecificationRestOfTheWorldGroupTwo
    .describe("The rest of the world group two region configuration.")
    .nullish(),
  "providerRegistration": DefaultRolloutSpecificationProviderRegistration
    .describe("The provider registration.").nullish(),
  "resourceTypeRegistrations": z.array(ResourceTypeRegistration).describe(
    "The resource type registrations.",
  ).nullish(),
  "autoProvisionConfig": DefaultRolloutSpecificationAutoProvisionConfig
    .describe("The auto provisioning config.").nullish(),
  "manifestCheckinSpecification": ManifestCheckinSpecification.describe(
    "The manifest checkin specification.",
  ).nullish(),
});

const TypedErrorInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of the error.").nullish(),
  "info": z.unknown().describe("The error information.").nullish(),
});

const ExtendedErrorInfo: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the error.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "details": z.array(z.lazy(() => ExtendedErrorInfo)).describe(
    "The error details.",
  ).nullish(),
  "additionalInfo": z.array(TypedErrorInfo).describe(
    "The additional error information.",
  ).nullish(),
});

const DefaultRolloutStatusManifestCheckinStatus: z.ZodType = z.looseObject({
  "isCheckedIn": z.boolean().describe("Whether the manifest is checked in.")
    .nullish(),
  "statusMessage": z.string().describe("The status message.").nullish(),
  "pullRequest": z.string().describe("The pull request.").nullish(),
  "commitId": z.string().describe("The commit id.").nullish(),
});

const DefaultRolloutPropertiesStatus: z.ZodType = z.looseObject({
  "completedRegions": z.array(z.string()).describe("The completed regions.")
    .nullish(),
  "failedOrSkippedRegions": z.record(z.string(), ExtendedErrorInfo.nullable())
    .describe("The failed or skipped regions.").nullish(),
  "nextTrafficRegion": z.string().describe("The next traffic region.")
    .nullish(),
  "nextTrafficRegionScheduledTime": z.string().describe(
    "The next traffic region scheduled time.",
  ).nullish(),
  "subscriptionReregistrationResult": z.string().describe(
    "The subscription reregistration result.",
  ).nullish(),
  "manifestCheckinStatus": DefaultRolloutStatusManifestCheckinStatus.describe(
    "The manifest checkin status.",
  ).nullish(),
});

const DefaultRolloutProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "specification": DefaultRolloutPropertiesSpecification.describe(
    "The default rollout specification.",
  ).nullish(),
  "status": DefaultRolloutPropertiesStatus.describe(
    "The default rollout status.",
  ).nullish(),
});

const DefaultRollout: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The rollout name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DefaultRolloutProperties.describe("Properties of the rollout.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DefaultRolloutPropertiesCreate.nullish(),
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
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "name": z.string().describe(
    "Name of the provider-registration-default-rollout (path parameter rolloutName).",
  ).optional(),
  "properties": DefaultRolloutPropertiesInput.describe(
    "Properties of the rollout.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations/defaultRollouts. Registered at `@swamp/azure/providerhub/provider-registration-default-rollout`. */
export const model = {
  type: "@swamp/azure/providerhub/provider-registration-default-rollout",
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
        "Microsoft.ProviderHub/providerRegistrations/defaultRollouts as last read from Azure",
      schema: DefaultRollout,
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
        "A provider-registration-default-rollout found by list, named from its ARM ID",
      schema: DefaultRollout,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provider-registration-default-rollout, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the default rollout details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration-default-rollout is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the rollout resource. Rollout must be in terminal state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provider-registration-default-rollout resources; each is stored as an item named from its ARM ID. Operations: listByProviderRegistration.",
      arguments: z.object({
        listOperation: z.enum(["listByProviderRegistration"]).default(
          "listByProviderRegistration",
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
    "stop": {
      description: "Stops or cancels the rollout, if in progress.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
