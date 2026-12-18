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

// Auto-generated extension model for @swamp/azure/eventgrid/namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/namespaces.
 *
 * Namespace resource.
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/namespaces",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "listSharedAccessKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/regenerateKey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "validateCustomDomainOwnership": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/validateCustomDomainOwnership",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "tags",
        "2025-02-15",
        null,
      ],
      [
        "location",
        "2025-02-15",
        null,
      ],
      [
        "properties",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint.id",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.groupIds",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2025-02-15",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.provisioningState",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].fullyQualifiedDomainName",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].validationState",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].identity",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].identity.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].identity.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].certificateUrl",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].expectedTxtRecordName",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicsConfiguration.customDomains[].expectedTxtRecordValue",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.state",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routeTopicResourceId",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.static",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.static[].key",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.static[].valueType",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.dynamic",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.dynamic[].key",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingEnrichments.dynamic[].value",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication",
        "2023-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.alternativeAuthenticationNameSources",
        "2023-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.tokenIssuer",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.issuerCertificates",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.issuerCertificates[].certificateUrl",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.issuerCertificates[].identity",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.issuerCertificates[].identity.type",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.issuerCertificates[].identity.userAssignedIdentity",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.encodedIssuerCertificates",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.encodedIssuerCertificates[].kid",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.customJwtAuthentication.encodedIssuerCertificates[].encodedCertificate",
        "2024-12-15-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.identity",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.identity.type",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.identity.userAssignedIdentity",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.endpointUrl",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.endpointBaseUrl",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.azureActiveDirectoryApplicationIdOrUri",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.clientAuthentication.webhookAuthentication.azureActiveDirectoryTenantId",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.maximumSessionExpiryInHours",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.maximumClientSessionsPerAuthenticationName",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingIdentityInfo",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingIdentityInfo.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.routingIdentityInfo.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].fullyQualifiedDomainName",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].validationState",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].identity",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].identity.type",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].identity.userAssignedIdentity",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].certificateUrl",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].expectedTxtRecordName",
        "2025-02-15",
        null,
      ],
      [
        "properties.topicSpacesConfiguration.customDomains[].expectedTxtRecordValue",
        "2025-02-15",
        null,
      ],
      [
        "properties.isZoneRedundant",
        "2025-02-15",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-02-15",
        null,
      ],
      [
        "properties.inboundIpRules",
        "2025-02-15",
        null,
      ],
      [
        "properties.inboundIpRules[].ipMask",
        "2025-02-15",
        null,
      ],
      [
        "properties.inboundIpRules[].action",
        "2025-02-15",
        null,
      ],
      [
        "properties.minimumTlsVersionAllowed",
        "2025-02-15",
        null,
      ],
      [
        "properties.ipAddressType",
        "2026-06-15-preview",
        null,
      ],
      [
        "properties.autoScaleConfiguration",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties.autoScaleConfiguration.enableAutoScale",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties.autoScaleConfiguration.minimumThroughputUnits",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties.autoScaleConfiguration.maximumThroughputUnits",
        "2025-11-15-preview",
        null,
      ],
      [
        "sku",
        "2025-02-15",
        null,
      ],
      [
        "sku.name",
        "2025-02-15",
        null,
      ],
      [
        "sku.capacity",
        "2025-02-15",
        null,
      ],
      [
        "identity",
        "2025-02-15",
        null,
      ],
      [
        "identity.type",
        "2025-02-15",
        null,
      ],
      [
        "identity.principalId",
        "2025-02-15",
        null,
      ],
      [
        "identity.tenantId",
        "2025-02-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-02-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PrivateEndpointInput = z.object({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionStateInput = z.object({
  "status": z.string().describe(
    "Status of the connection. Known values: Pending, Approved, Rejected, Disconnected.",
  ).nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateInput.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
  ).nullish(),
});

const PrivateEndpointConnectionInput = z.object({
  "name": z.string().describe(
    "The name of the private endpoint connection connection.",
  ).nullish(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

const CustomDomainIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const CustomDomainConfigurationInput = z.object({
  "fullyQualifiedDomainName": z.string().describe(
    "Fully Qualified Domain Name (FQDN) for the custom domain.",
  ),
  "validationState": z.string().describe(
    "Validation state for the custom domain. This is a read only property and is initially set to 'Pending' and will be updated to 'Approved' by Event Grid only after ownership of the domain name has been successfully validated. Known values: Pending, Approved, ErrorRetrievingDnsRecord.",
  ).nullish(),
  "identity": CustomDomainIdentityInput.describe(
    "Identity info for accessing the certificate for the custom domain. This identity info must match an identity that has been set on the namespace.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    "The URL for the certificate that is used for publishing to the custom domain. We currently support certificates stored in Azure Key Vault only. While certificate URL can be either\nversioned URL of the following format https://{key-vault-name}.vault.azure.net/certificates/{certificate-name}/{version-id}, or unversioned URL of the following format (e.g.,\nhttps://contosovault.vault.azure.net/certificates/contosocert, we support unversioned certificate URL only (e.g., https://contosovault.vault.azure.net/certificates/contosocert)",
  ).nullish(),
  "expectedTxtRecordName": z.string().describe(
    "Expected DNS TXT record name. Event Grid will check for a TXT record with this name in the DNS record set of the custom domain name to prove ownership over the domain.\nThe values under this TXT record must contain the expected TXT record value.",
  ).nullish(),
  "expectedTxtRecordValue": z.string().describe(
    "Expected DNS TXT record value. Event Grid will check for a TXT record with this value in the DNS record set of the custom domain name to prove ownership over the domain.",
  ).nullish(),
});

const TopicsConfigurationInput = z.object({
  "customDomains": z.array(CustomDomainConfigurationInput).describe(
    "List of custom domain configurations for the namespace.",
  ).nullish(),
});

const StaticRoutingEnrichmentInput = z.looseObject({
  "key": z.string().describe("Static routing enrichment key.").nullish(),
  "valueType": z.string().describe(
    "Static routing enrichment value type. For e.g. this property value can be 'String'. Known values: String.",
  ),
});

const DynamicRoutingEnrichmentInput = z.object({
  "key": z.string().describe("Dynamic routing enrichment key.").nullish(),
  "value": z.string().describe("Dynamic routing enrichment value.").nullish(),
});

const RoutingEnrichmentsInput = z.object({
  "static": z.array(StaticRoutingEnrichmentInput).nullish(),
  "dynamic": z.array(DynamicRoutingEnrichmentInput).nullish(),
});

const CustomJwtAuthenticationManagedIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const IssuerCertificateInfoInput = z.object({
  "certificateUrl": z.string().describe(
    "Keyvault certificate URL in https://keyvaultname.vault.azure.net/certificates/certificateName/certificateVersion format.",
  ),
  "identity": CustomJwtAuthenticationManagedIdentityInput.describe(
    "The identity that will be used to access the certificate.",
  ).nullish(),
});

const EncodedIssuerCertificateInfoInput = z.object({
  "kid": z.string().describe("Identifier for the certificate."),
  "encodedCertificate": z.string().describe("Certificate in pem format."),
});

const CustomJwtAuthenticationSettingsInput = z.object({
  "tokenIssuer": z.string().describe("Expected JWT token issuer.").nullish(),
  "issuerCertificates": z.array(IssuerCertificateInfoInput).describe(
    "Information about the certificates that are used for token validation. We currently support maximum 2 certificates.",
  ).nullish(),
  "encodedIssuerCertificates": z.array(EncodedIssuerCertificateInfoInput)
    .describe(
      "Information about the encoded public certificates that are used for custom authentication.",
    ).nullish(),
});

const CustomWebhookAuthenticationManagedIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const WebhookAuthenticationSettingsInput = z.object({
  "identity": CustomWebhookAuthenticationManagedIdentityInput.describe(
    "The identity configuration required for authenticating a custom webhook.",
  ),
  "endpointUrl": z.string().describe(
    "The URL endpoint where the Event Grid service sends authenticated webhook requests using the specified managed identity.",
  ),
  "endpointBaseUrl": z.string().describe(
    "The base URL endpoint where the Event Grid service sends authenticated webhook requests using the specified managed identity.",
  ).nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().describe(
    "Microsoft Entra ID Application ID or URI to get the access token that will be included as the bearer token in delivery requests.",
  ),
  "azureActiveDirectoryTenantId": z.string().describe(
    "Microsoft Entra ID Tenant ID to get the access token that will be included as the bearer token in delivery requests.",
  ),
});

const ClientAuthenticationSettingsInput = z.object({
  "alternativeAuthenticationNameSources": z.array(z.string()).describe(
    "Alternative authentication name sources related to client authentication settings for namespace resource.",
  ).nullish(),
  "customJwtAuthentication": CustomJwtAuthenticationSettingsInput.describe(
    "Custom JWT authentication settings for namespace resource.",
  ).nullish(),
  "webhookAuthentication": WebhookAuthenticationSettingsInput.describe(
    "Authentication settings for a webhook endpoint within a Namespace resource.",
  ).nullish(),
});

const RoutingIdentityInfoInput = z.object({
  "type": z.string().describe(
    "Routing identity type for topic spaces configuration. Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const TopicSpacesConfigurationInput = z.object({
  "state": z.string().describe(
    "Indicate if Topic Spaces Configuration is enabled for the namespace. Default is Disabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "routeTopicResourceId": z.string().describe(
    "Fully qualified Azure Resource Id for the Event Grid Topic to which events will be routed to from TopicSpaces under a namespace.\nThis property should be in the following format '/subscriptions/{subId}/resourcegroups/{resourceGroupName}/providers/microsoft.EventGrid/topics/{topicName}'.\nThis topic should reside in the same region where namespace is located.",
  ).nullish(),
  "routingEnrichments": RoutingEnrichmentsInput.describe(
    "Routing enrichments for topic spaces configuration",
  ).nullish(),
  "clientAuthentication": ClientAuthenticationSettingsInput.describe(
    "Client authentication settings for topic spaces configuration.",
  ).nullish(),
  "maximumSessionExpiryInHours": z.number().int().describe(
    "The maximum session expiry in hours. The property default value is 1 hour.\nMin allowed value is 1 hour and max allowed value is 8 hours.",
  ).nullish(),
  "maximumClientSessionsPerAuthenticationName": z.number().int().describe(
    "The maximum number of sessions per authentication name. The property default value is 1.\nMin allowed value is 1 and max allowed value is 100.",
  ).nullish(),
  "routingIdentityInfo": RoutingIdentityInfoInput.describe(
    "Routing identity info for topic spaces configuration.",
  ).nullish(),
  "customDomains": z.array(CustomDomainConfigurationInput).describe(
    "List of custom domain configurations for the namespace.",
  ).nullish(),
});

const InboundIpRuleInput = z.object({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask. Known values: Allow.",
  ).nullish(),
});

const AutoScaleConfigurationInput = z.object({
  "enableAutoScale": z.boolean().describe(
    "Indicates whether auto-scaling is enabled for the namespace. When enabled, the namespace will automatically scale\nbetween minimumThroughputUnits and maximumThroughputUnits based on usage patterns.",
  ).nullish(),
  "minimumThroughputUnits": z.number().int().describe(
    "Minimum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
  ).nullish(),
  "maximumThroughputUnits": z.number().int().describe(
    "Maximum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
  ).nullish(),
});

const NamespacePropertiesInput = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe("List of private endpoint connections.").nullish(),
  "topicsConfiguration": TopicsConfigurationInput.describe(
    "Topics configuration information for the namespace resource",
  ).nullish(),
  "topicSpacesConfiguration": TopicSpacesConfigurationInput.describe(
    "Topic spaces configuration information for the namespace resource",
  ).nullish(),
  "isZoneRedundant": z.boolean().describe(
    "This is an optional property and it allows the user to specify if the namespace resource supports zone-redundancy capability or not. If this\nproperty is not specified explicitly by the user, its default value depends on the following conditions:\na. For Availability Zones enabled regions - The default property value would be true.\nb. For non-Availability Zones enabled regions - The default property value would be false.\nOnce specified, this property cannot be updated.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PubSub.NamespaceProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRuleInput).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this namespace. The TlsVersion values are shared with topics and domains; for namespaces, only TLS version 1.2 is currently supported. Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "IP address type for the namespace resource. Known values: IPv4, DualStack.",
  ).nullish(),
  "autoScaleConfiguration": AutoScaleConfigurationInput.describe(
    "Auto-scale configuration for the namespace resource",
  ).nullish(),
});

const NamespaceSkuInput = z.object({
  "name": z.string().describe("The name of the SKU. Known values: Standard.")
    .nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of Throughput Units that defines the capacity for the namespace. The property default value is\n1 which signifies 1 Throughput Unit = 1MB/s ingress and 2MB/s egress per namespace. Min capacity is 1 and\nmax allowed capacity is 20.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfoInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "groupIds": z.array(z.string()).nullish(),
  "privateLinkServiceConnectionState": ConnectionStateCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const CustomDomainIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const CustomDomainConfigurationCreate: z.ZodType = z.object({
  "fullyQualifiedDomainName": z.string().nullish(),
  "validationState": z.string().nullish(),
  "identity": CustomDomainIdentityCreate.nullish(),
  "certificateUrl": z.string().nullish(),
  "expectedTxtRecordName": z.string().nullish(),
  "expectedTxtRecordValue": z.string().nullish(),
});

const TopicsConfigurationCreate: z.ZodType = z.object({
  "customDomains": z.array(CustomDomainConfigurationCreate).nullish(),
});

const StaticStringRoutingEnrichmentCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "valueType": z.literal("String"),
  "value": z.string().nullish(),
});

const StaticRoutingEnrichmentCreate: z.ZodType = z.union([
  StaticStringRoutingEnrichmentCreate,
  z.object({
    "key": z.string().nullish(),
    "valueType": z.string().nullish(),
  }),
]);

const DynamicRoutingEnrichmentCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RoutingEnrichmentsCreate: z.ZodType = z.object({
  "static": z.array(StaticRoutingEnrichmentCreate).nullish(),
  "dynamic": z.array(DynamicRoutingEnrichmentCreate).nullish(),
});

const CustomJwtAuthenticationManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const IssuerCertificateInfoCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "identity": CustomJwtAuthenticationManagedIdentityCreate.nullish(),
});

const EncodedIssuerCertificateInfoCreate: z.ZodType = z.object({
  "kid": z.string().nullish(),
  "encodedCertificate": z.string().nullish(),
});

const CustomJwtAuthenticationSettingsCreate: z.ZodType = z.object({
  "tokenIssuer": z.string().nullish(),
  "issuerCertificates": z.array(IssuerCertificateInfoCreate).nullish(),
  "encodedIssuerCertificates": z.array(EncodedIssuerCertificateInfoCreate)
    .nullish(),
});

const CustomWebhookAuthenticationManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const WebhookAuthenticationSettingsCreate: z.ZodType = z.object({
  "identity": CustomWebhookAuthenticationManagedIdentityCreate.nullish(),
  "endpointUrl": z.string().nullish(),
  "endpointBaseUrl": z.string().nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
  "azureActiveDirectoryTenantId": z.string().nullish(),
});

const ClientAuthenticationSettingsCreate: z.ZodType = z.object({
  "alternativeAuthenticationNameSources": z.array(z.string()).nullish(),
  "customJwtAuthentication": CustomJwtAuthenticationSettingsCreate.nullish(),
  "webhookAuthentication": WebhookAuthenticationSettingsCreate.nullish(),
});

const RoutingIdentityInfoCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const TopicSpacesConfigurationCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "routeTopicResourceId": z.string().nullish(),
  "routingEnrichments": RoutingEnrichmentsCreate.nullish(),
  "clientAuthentication": ClientAuthenticationSettingsCreate.nullish(),
  "maximumSessionExpiryInHours": z.number().int().nullish(),
  "maximumClientSessionsPerAuthenticationName": z.number().int().nullish(),
  "routingIdentityInfo": RoutingIdentityInfoCreate.nullish(),
  "customDomains": z.array(CustomDomainConfigurationCreate).nullish(),
});

const InboundIpRuleCreate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const AutoScaleConfigurationCreate: z.ZodType = z.object({
  "enableAutoScale": z.boolean().nullish(),
  "minimumThroughputUnits": z.number().int().nullish(),
  "maximumThroughputUnits": z.number().int().nullish(),
});

const NamespacePropertiesCreate: z.ZodType = z.object({
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "topicsConfiguration": TopicsConfigurationCreate.nullish(),
  "topicSpacesConfiguration": TopicSpacesConfigurationCreate.nullish(),
  "isZoneRedundant": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleCreate).nullish(),
  "minimumTlsVersionAllowed": z.string().nullish(),
  "ipAddressType": z.string().nullish(),
  "autoScaleConfiguration": AutoScaleConfigurationCreate.nullish(),
});

const NamespaceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const NamespaceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const StaticStringRoutingEnrichmentUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "valueType": z.literal("String"),
  "value": z.string().nullish(),
});

const StaticRoutingEnrichmentUpdate: z.ZodType = z.union([
  StaticStringRoutingEnrichmentUpdate,
  z.object({
    "key": z.string().nullish(),
    "valueType": z.string().nullish(),
  }),
]);

const DynamicRoutingEnrichmentUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const RoutingEnrichmentsUpdate: z.ZodType = z.object({
  "static": z.array(StaticRoutingEnrichmentUpdate).nullish(),
  "dynamic": z.array(DynamicRoutingEnrichmentUpdate).nullish(),
});

const CustomJwtAuthenticationManagedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const IssuerCertificateInfoUpdate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "identity": CustomJwtAuthenticationManagedIdentityUpdate.nullish(),
});

const EncodedIssuerCertificateInfoUpdate: z.ZodType = z.object({
  "kid": z.string().nullish(),
  "encodedCertificate": z.string().nullish(),
});

const CustomJwtAuthenticationSettingsUpdate: z.ZodType = z.object({
  "tokenIssuer": z.string().nullish(),
  "issuerCertificates": z.array(IssuerCertificateInfoUpdate).nullish(),
  "encodedIssuerCertificates": z.array(EncodedIssuerCertificateInfoUpdate)
    .nullish(),
});

const CustomWebhookAuthenticationManagedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const WebhookAuthenticationSettingsUpdate: z.ZodType = z.object({
  "identity": CustomWebhookAuthenticationManagedIdentityUpdate.nullish(),
  "endpointUrl": z.string().nullish(),
  "endpointBaseUrl": z.string().nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().nullish(),
  "azureActiveDirectoryTenantId": z.string().nullish(),
});

const ClientAuthenticationSettingsUpdate: z.ZodType = z.object({
  "alternativeAuthenticationNameSources": z.array(z.string()).nullish(),
  "customJwtAuthentication": CustomJwtAuthenticationSettingsUpdate.nullish(),
  "webhookAuthentication": WebhookAuthenticationSettingsUpdate.nullish(),
});

const RoutingIdentityInfoUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const CustomDomainIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const CustomDomainConfigurationUpdate: z.ZodType = z.object({
  "fullyQualifiedDomainName": z.string().nullish(),
  "validationState": z.string().nullish(),
  "identity": CustomDomainIdentityUpdate.nullish(),
  "certificateUrl": z.string().nullish(),
  "expectedTxtRecordName": z.string().nullish(),
  "expectedTxtRecordValue": z.string().nullish(),
});

const UpdateTopicSpacesConfigurationInfoUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "routeTopicResourceId": z.string().nullish(),
  "routingEnrichments": RoutingEnrichmentsUpdate.nullish(),
  "clientAuthentication": ClientAuthenticationSettingsUpdate.nullish(),
  "maximumSessionExpiryInHours": z.number().int().nullish(),
  "maximumClientSessionsPerAuthenticationName": z.number().int().nullish(),
  "routingIdentityInfo": RoutingIdentityInfoUpdate.nullish(),
  "customDomains": z.array(CustomDomainConfigurationUpdate).nullish(),
});

const UpdateTopicsConfigurationInfoUpdate: z.ZodType = z.object({
  "customDomains": z.array(CustomDomainConfigurationUpdate).nullish(),
});

const InboundIpRuleUpdate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "action": z.string().nullish(),
});

const UpdateAutoScaleConfigurationUpdate: z.ZodType = z.object({
  "enableAutoScale": z.boolean().nullish(),
  "minimumThroughputUnits": z.number().int().nullish(),
  "maximumThroughputUnits": z.number().int().nullish(),
});

const NamespaceUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "topicSpacesConfiguration": UpdateTopicSpacesConfigurationInfoUpdate
    .nullish(),
  "topicsConfiguration": UpdateTopicsConfigurationInfoUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "inboundIpRules": z.array(InboundIpRuleUpdate).nullish(),
  "ipAddressType": z.string().nullish(),
  "autoScaleConfiguration": UpdateAutoScaleConfigurationUpdate.nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint.")
    .nullish(),
});

const ConnectionState = z.looseObject({
  "status": z.string().describe("Status of the connection.").nullish(),
  "description": z.string().describe("Description of the connection state.")
    .nullish(),
  "actionsRequired": z.string().describe("Actions required (if any).")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint resource for this Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": ConnectionState.describe(
    "Details about the state of the connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Private Endpoint Connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection connection.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the PrivateEndpointConnection.",
  ).nullish(),
});

const CustomDomainIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const CustomDomainConfiguration = z.looseObject({
  "fullyQualifiedDomainName": z.string().describe(
    "Fully Qualified Domain Name (FQDN) for the custom domain.",
  ).nullish(),
  "validationState": z.string().describe(
    "Validation state for the custom domain. This is a read only property and is initially set to 'Pending' and will be updated to 'Approved' by Event Grid only after ownership of the domain name has been successfully validated.",
  ).nullish(),
  "identity": CustomDomainIdentity.describe(
    "Identity info for accessing the certificate for the custom domain. This identity info must match an identity that has been set on the namespace.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    "The URL for the certificate that is used for publishing to the custom domain. We currently support certificates stored in Azure Key Vault only. While certificate URL can be either\nversioned URL of the following format https://{key-vault-name}.vault.azure.net/certificates/{certificate-name}/{version-id}, or unversioned URL of the following format (e.g.,\nhttps://contosovault.vault.azure.net/certificates/contosocert, we support unversioned certificate URL only (e.g., https://contosovault.vault.azure.net/certificates/contosocert)",
  ).nullish(),
  "expectedTxtRecordName": z.string().describe(
    "Expected DNS TXT record name. Event Grid will check for a TXT record with this name in the DNS record set of the custom domain name to prove ownership over the domain.\nThe values under this TXT record must contain the expected TXT record value.",
  ).nullish(),
  "expectedTxtRecordValue": z.string().describe(
    "Expected DNS TXT record value. Event Grid will check for a TXT record with this value in the DNS record set of the custom domain name to prove ownership over the domain.",
  ).nullish(),
});

const TopicsConfiguration = z.looseObject({
  "hostname": z.string().describe(
    "The hostname for the topics configuration. This is a read-only property.",
  ).nullish(),
  "customDomains": z.array(CustomDomainConfiguration).describe(
    "List of custom domain configurations for the namespace.",
  ).nullish(),
});

const StaticRoutingEnrichment = z.looseObject({
  "key": z.string().describe("Static routing enrichment key.").nullish(),
  "valueType": z.string().describe(
    "Static routing enrichment value type. For e.g. this property value can be 'String'.",
  ).nullish(),
});

const DynamicRoutingEnrichment = z.looseObject({
  "key": z.string().describe("Dynamic routing enrichment key.").nullish(),
  "value": z.string().describe("Dynamic routing enrichment value.").nullish(),
});

const RoutingEnrichments = z.looseObject({
  "static": z.array(StaticRoutingEnrichment).nullish(),
  "dynamic": z.array(DynamicRoutingEnrichment).nullish(),
});

const CustomJwtAuthenticationManagedIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const IssuerCertificateInfo = z.looseObject({
  "certificateUrl": z.string().describe(
    "Keyvault certificate URL in https://keyvaultname.vault.azure.net/certificates/certificateName/certificateVersion format.",
  ).nullish(),
  "identity": CustomJwtAuthenticationManagedIdentity.describe(
    "The identity that will be used to access the certificate.",
  ).nullish(),
});

const EncodedIssuerCertificateInfo = z.looseObject({
  "kid": z.string().describe("Identifier for the certificate.").nullish(),
  "encodedCertificate": z.string().describe("Certificate in pem format.")
    .nullish(),
});

const CustomJwtAuthenticationSettings = z.looseObject({
  "tokenIssuer": z.string().describe("Expected JWT token issuer.").nullish(),
  "issuerCertificates": z.array(IssuerCertificateInfo).describe(
    "Information about the certificates that are used for token validation. We currently support maximum 2 certificates.",
  ).nullish(),
  "encodedIssuerCertificates": z.array(EncodedIssuerCertificateInfo).describe(
    "Information about the encoded public certificates that are used for custom authentication.",
  ).nullish(),
});

const CustomWebhookAuthenticationManagedIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Can be either 'SystemAssigned' or 'UserAssigned'.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity associated with the resource.",
  ).nullish(),
});

const WebhookAuthenticationSettings = z.looseObject({
  "identity": CustomWebhookAuthenticationManagedIdentity.describe(
    "The identity configuration required for authenticating a custom webhook.",
  ).nullish(),
  "endpointUrl": z.string().describe(
    "The URL endpoint where the Event Grid service sends authenticated webhook requests using the specified managed identity.",
  ).nullish(),
  "endpointBaseUrl": z.string().describe(
    "The base URL endpoint where the Event Grid service sends authenticated webhook requests using the specified managed identity.",
  ).nullish(),
  "azureActiveDirectoryApplicationIdOrUri": z.string().describe(
    "Microsoft Entra ID Application ID or URI to get the access token that will be included as the bearer token in delivery requests.",
  ).nullish(),
  "azureActiveDirectoryTenantId": z.string().describe(
    "Microsoft Entra ID Tenant ID to get the access token that will be included as the bearer token in delivery requests.",
  ).nullish(),
});

const ClientAuthenticationSettings = z.looseObject({
  "alternativeAuthenticationNameSources": z.array(z.string()).describe(
    "Alternative authentication name sources related to client authentication settings for namespace resource.",
  ).nullish(),
  "customJwtAuthentication": CustomJwtAuthenticationSettings.describe(
    "Custom JWT authentication settings for namespace resource.",
  ).nullish(),
  "webhookAuthentication": WebhookAuthenticationSettings.describe(
    "Authentication settings for a webhook endpoint within a Namespace resource.",
  ).nullish(),
});

const RoutingIdentityInfo = z.looseObject({
  "type": z.string().describe(
    "Routing identity type for topic spaces configuration.",
  ).nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const TopicSpacesConfiguration = z.looseObject({
  "state": z.string().describe(
    "Indicate if Topic Spaces Configuration is enabled for the namespace. Default is Disabled.",
  ).nullish(),
  "routeTopicResourceId": z.string().describe(
    "Fully qualified Azure Resource Id for the Event Grid Topic to which events will be routed to from TopicSpaces under a namespace.\nThis property should be in the following format '/subscriptions/{subId}/resourcegroups/{resourceGroupName}/providers/microsoft.EventGrid/topics/{topicName}'.\nThis topic should reside in the same region where namespace is located.",
  ).nullish(),
  "hostname": z.string().describe(
    "The endpoint for the topic spaces configuration. This is a read-only property.",
  ).nullish(),
  "routingEnrichments": RoutingEnrichments.describe(
    "Routing enrichments for topic spaces configuration",
  ).nullish(),
  "clientAuthentication": ClientAuthenticationSettings.describe(
    "Client authentication settings for topic spaces configuration.",
  ).nullish(),
  "maximumSessionExpiryInHours": z.number().int().describe(
    "The maximum session expiry in hours. The property default value is 1 hour.\nMin allowed value is 1 hour and max allowed value is 8 hours.",
  ).nullish(),
  "maximumClientSessionsPerAuthenticationName": z.number().int().describe(
    "The maximum number of sessions per authentication name. The property default value is 1.\nMin allowed value is 1 and max allowed value is 100.",
  ).nullish(),
  "routingIdentityInfo": RoutingIdentityInfo.describe(
    "Routing identity info for topic spaces configuration.",
  ).nullish(),
  "customDomains": z.array(CustomDomainConfiguration).describe(
    "List of custom domain configurations for the namespace.",
  ).nullish(),
});

const InboundIpRule = z.looseObject({
  "ipMask": z.string().describe("IP Address in CIDR notation e.g., 10.0.0.0/8.")
    .nullish(),
  "action": z.string().describe(
    "Action to perform based on the match or no match of the IpMask.",
  ).nullish(),
});

const AutoScaleConfiguration = z.looseObject({
  "enableAutoScale": z.boolean().describe(
    "Indicates whether auto-scaling is enabled for the namespace. When enabled, the namespace will automatically scale\nbetween minimumThroughputUnits and maximumThroughputUnits based on usage patterns.",
  ).nullish(),
  "minimumThroughputUnits": z.number().int().describe(
    "Minimum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
  ).nullish(),
  "maximumThroughputUnits": z.number().int().describe(
    "Maximum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
  ).nullish(),
});

const NamespaceProperties = z.looseObject({
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the namespace resource.",
  ).nullish(),
  "topicsConfiguration": TopicsConfiguration.describe(
    "Topics configuration information for the namespace resource",
  ).nullish(),
  "topicSpacesConfiguration": TopicSpacesConfiguration.describe(
    "Topic spaces configuration information for the namespace resource",
  ).nullish(),
  "isZoneRedundant": z.boolean().describe(
    "This is an optional property and it allows the user to specify if the namespace resource supports zone-redundancy capability or not. If this\nproperty is not specified explicitly by the user, its default value depends on the following conditions:\na. For Availability Zones enabled regions - The default property value would be true.\nb. For non-Availability Zones enabled regions - The default property value would be false.\nOnce specified, this property cannot be updated.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PubSub.NamespaceProperties.InboundIpRules" />',
  ).nullish(),
  "inboundIpRules": z.array(InboundIpRule).describe(
    "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
  ).nullish(),
  "minimumTlsVersionAllowed": z.string().describe(
    "Minimum TLS version of the publisher allowed to publish to this namespace. The TlsVersion values are shared with topics and domains; for namespaces, only TLS version 1.2 is currently supported.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "IP address type for the namespace resource.",
  ).nullish(),
  "autoScaleConfiguration": AutoScaleConfiguration.describe(
    "Auto-scale configuration for the namespace resource",
  ).nullish(),
});

const NamespaceSku = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of Throughput Units that defines the capacity for the namespace. The property default value is\n1 which signifies 1 Throughput Unit = 1MB/s ingress and 2MB/s egress per namespace. Min capacity is 1 and\nmax allowed capacity is 20.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfo = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const Namespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the namespace.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": NamespaceProperties.describe(
    "Properties of the Namespace resource.",
  ).nullish(),
  "sku": NamespaceSku.describe("Represents available Sku pricing tiers.")
    .nullish(),
  "identity": IdentityInfo.describe(
    "Identity information for the Namespace resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespacePropertiesCreate.nullish(),
  "sku": NamespaceSkuCreate.nullish(),
  "identity": IdentityInfoCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityInfoUpdate.nullish(),
  "sku": NamespaceSkuUpdate.nullish(),
  "properties": NamespaceUpdateParameterPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "name": z.string().describe(
    "Name of the namespace (path parameter namespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe("List of private endpoint connections.").nullish(),
    "topicsConfiguration": z.object({
      "customDomains": z.array(CustomDomainConfigurationInput).describe(
        "List of custom domain configurations for the namespace.",
      ).nullish(),
    }).describe("Topics configuration information for the namespace resource")
      .nullish(),
    "topicSpacesConfiguration": z.object({
      "state": z.string().describe(
        "Indicate if Topic Spaces Configuration is enabled for the namespace. Default is Disabled. Known values: Disabled, Enabled.",
      ).nullish(),
      "routeTopicResourceId": z.string().describe(
        "Fully qualified Azure Resource Id for the Event Grid Topic to which events will be routed to from TopicSpaces under a namespace.\nThis property should be in the following format '/subscriptions/{subId}/resourcegroups/{resourceGroupName}/providers/microsoft.EventGrid/topics/{topicName}'.\nThis topic should reside in the same region where namespace is located.",
      ).nullish(),
      "routingEnrichments": RoutingEnrichmentsInput.describe(
        "Routing enrichments for topic spaces configuration",
      ).nullish(),
      "clientAuthentication": ClientAuthenticationSettingsInput.describe(
        "Client authentication settings for topic spaces configuration.",
      ).nullish(),
      "maximumSessionExpiryInHours": z.number().int().describe(
        "The maximum session expiry in hours. The property default value is 1 hour.\nMin allowed value is 1 hour and max allowed value is 8 hours.",
      ).nullish(),
      "maximumClientSessionsPerAuthenticationName": z.number().int().describe(
        "The maximum number of sessions per authentication name. The property default value is 1.\nMin allowed value is 1 and max allowed value is 100.",
      ).nullish(),
      "routingIdentityInfo": RoutingIdentityInfoInput.describe(
        "Routing identity info for topic spaces configuration.",
      ).nullish(),
      "customDomains": z.array(CustomDomainConfigurationInput).describe(
        "List of custom domain configurations for the namespace.",
      ).nullish(),
    }).describe(
      "Topic spaces configuration information for the namespace resource",
    ).nullish(),
    "isZoneRedundant": z.boolean().describe(
      "This is an optional property and it allows the user to specify if the namespace resource supports zone-redundancy capability or not. If this\nproperty is not specified explicitly by the user, its default value depends on the following conditions:\na. For Availability Zones enabled regions - The default property value would be true.\nb. For non-Availability Zones enabled regions - The default property value would be false.\nOnce specified, this property cannot be updated.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      'This determines if traffic is allowed over public network. By default it is enabled.\nYou can further restrict to specific IPs by configuring <seealso cref="P:Microsoft.Azure.Events.ResourceProvider.Common.Contracts.PubSub.NamespaceProperties.InboundIpRules" /> Known values: Enabled, Disabled, SecuredByPerimeter.',
    ).nullish(),
    "inboundIpRules": z.array(InboundIpRuleInput).describe(
      "This can be used to restrict traffic from specific IPs instead of all IPs. Note: These are considered only if PublicNetworkAccess is enabled.",
    ).nullish(),
    "minimumTlsVersionAllowed": z.string().describe(
      "Minimum TLS version of the publisher allowed to publish to this namespace. The TlsVersion values are shared with topics and domains; for namespaces, only TLS version 1.2 is currently supported. Known values: 1.0, 1.1, 1.2, 1.3.",
    ).nullish(),
    "ipAddressType": z.string().describe(
      "IP address type for the namespace resource. Known values: IPv4, DualStack.",
    ).nullish(),
    "autoScaleConfiguration": z.object({
      "enableAutoScale": z.boolean().describe(
        "Indicates whether auto-scaling is enabled for the namespace. When enabled, the namespace will automatically scale\nbetween minimumThroughputUnits and maximumThroughputUnits based on usage patterns.",
      ).nullish(),
      "minimumThroughputUnits": z.number().int().describe(
        "Minimum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
      ).nullish(),
      "maximumThroughputUnits": z.number().int().describe(
        "Maximum number of Throughput Units for auto-scaling. Valid only when EnableAutoScale is true.",
      ).nullish(),
    }).describe("Auto-scale configuration for the namespace resource")
      .nullish(),
  }).describe("Properties of the Namespace resource.").nullish(),
  "sku": NamespaceSkuInput.describe("Represents available Sku pricing tiers.")
    .nullish(),
  "identity": IdentityInfoInput.describe(
    "Identity information for the Namespace resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/namespaces. Registered at `@swamp/azure/eventgrid/namespace`. */
export const model = {
  type: "@swamp/azure/eventgrid/namespace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.EventGrid/namespaces as last read from Azure",
      schema: Namespace,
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
      description: "A namespace found by list, named from its ARM ID",
      schema: Namespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a namespace with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
    "listSharedAccessKeys": {
      description: "List the two keys used to publish to a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSharedAccessKeys"],
          "listSharedAccessKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description: "Regenerate a shared access key for a namespace.",
      arguments: z.object({
        "keyName": z.string().describe("Key name to regenerate key1 or key2.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
    "validateCustomDomainOwnership": {
      description:
        "Performs ownership validation via checking TXT records for all custom domains in a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateCustomDomainOwnership"],
          "validateCustomDomainOwnership",
          args,
          true,
        ),
    },
  },
};
