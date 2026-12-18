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

// Auto-generated extension model for @swamp/azure/deviceregistry/namespace-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/namespaces/devices.
 *
 * Device definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "revoke": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}/revoke",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "disable",
        "wire": "disable",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "namespaces/devices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/devices/{deviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "deviceName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
    "fieldVersions": [
      [
        "properties.policy",
        "2026-04-01",
        "2026-04-01",
      ],
    ],
  },
  read: OPS.get,
};

const UsernamePasswordCredentialsInput = z.object({
  "usernameReference": z.string().describe(
    "A reference to secret containing the username.",
  ),
  "usernameSecretName": z.string().describe(
    "The name of the secret containing the username.",
  ),
  "passwordReference": z.string().describe(
    "A reference to secret containing the password.",
  ),
  "passwordSecretName": z.string().describe(
    "The name of the secret containing the password.",
  ),
});

const X509CertificateCredentialsInput = z.object({
  "certificateSecretName": z.string().describe(
    "The name of the secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ),
  "keySecretName": z.string().describe(
    "The name of the secret containing the certificate private key in PEM or DER format.",
  ).nullish(),
  "intermediateCertificatesSecretName": z.string().describe(
    "The name of the secret containing the combined intermediate certificates in PEM format.",
  ).nullish(),
});

const HostAuthenticationInput = z.object({
  "method": z.string().describe(
    "Defines the method to authenticate the user of the client at the server. Known values: Anonymous, Certificate, UsernamePassword.",
  ),
  "usernamePasswordCredentials": UsernamePasswordCredentialsInput.describe(
    "Defines the username and password references when UsernamePassword user authentication mode is selected.",
  ).nullish(),
  "x509Credentials": X509CertificateCredentialsInput.describe(
    "Defines the certificate reference when Certificate user authentication mode is selected.",
  ).nullish(),
});

const TrustSettingsInput = z.object({
  "trustList": z.string().describe(
    "Defines a secret reference for certificates to trust.",
  ).nullish(),
});

const InboundEndpointsInput = z.object({
  "endpointType": z.string().describe("Type of connection endpoint."),
  "address": z.string().describe(
    "The endpoint address & port. This can be either an IP address (e.g., 192.168.1.1) or a fully qualified domain name (FQDN, e.g., server.example.com).",
  ),
  "version": z.string().describe(
    "Protocol version associated with the endpoint e.g. 1 or 2 for endpointType Microsoft.HTTP, and 3.5 or 5.0 for endpointType Microsoft.Mqtt etc.",
  ).nullish(),
  "authentication": HostAuthenticationInput.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "trustSettings": TrustSettingsInput.describe(
    "Defines server trust settings for the endpoint.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains configuration to be used by the connector (e.g., OPC UA, ONVIF).",
  ).nullish(),
});

const DeviceMessagingEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of connection used for the messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to."),
});

const OutboundEndpointsInput = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointInput.nullable())
    .describe("Endpoints the device can connect to."),
  "unassigned": z.record(z.string(), DeviceMessagingEndpointInput.nullable())
    .describe("Set of most recently removed endpoints.").nullish(),
});

const MessagingEndpointsInput = z.object({
  "inbound": z.record(z.string(), InboundEndpointsInput.nullable()).describe(
    "Set of endpoints to connect to the device.",
  ).nullish(),
  "outbound": OutboundEndpointsInput.describe(
    "Set of endpoints a device can connect to.",
  ).nullish(),
});

const DeviceCredentialPolicyInput = z.object({
  "resourceId": z.string().describe("Resource Id of the Policy.").nullish(),
});

const NamespaceDevicePropertiesInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates if the resource is enabled or not.",
  ).nullish(),
  "externalDeviceId": z.string().describe(
    "The Device ID provided by the customer. Set at create; cannot change.",
  ).nullish(),
  "discoveredDeviceRef": z.string().describe(
    "Reference to a device. Populated only if the device had been created from discovery flow. Discovered device name must be provided. Set at create; cannot change.",
  ).nullish(),
  "manufacturer": z.string().describe(
    "Device manufacturer. Set at create; cannot change.",
  ).nullish(),
  "model": z.string().describe("Device model. Set at create; cannot change.")
    .nullish(),
  "operatingSystem": z.string().describe(
    "Device operating system. Set at create; cannot change.",
  ).nullish(),
  "operatingSystemVersion": z.string().describe(
    "Device operating system version.",
  ).nullish(),
  "endpoints": MessagingEndpointsInput.describe(
    "Property bag containing the device's unassigned and assigned endpoints.",
  ).nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes set by the customer.",
  ).nullish(),
  "policy": DeviceCredentialPolicyInput.describe(
    "Policy used to issue device certificates.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type."),
  "name": z.string().describe("The extended location name."),
});

const UsernamePasswordCredentialsCreate: z.ZodType = z.object({
  "usernameReference": z.string().nullish(),
  "usernameSecretName": z.string().nullish(),
  "passwordReference": z.string().nullish(),
  "passwordSecretName": z.string().nullish(),
});

const X509CertificateCredentialsCreate: z.ZodType = z.object({
  "certificateSecretName": z.string().nullish(),
  "keySecretName": z.string().nullish(),
  "intermediateCertificatesSecretName": z.string().nullish(),
});

const HostAuthenticationCreate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentialsCreate.nullish(),
  "x509Credentials": X509CertificateCredentialsCreate.nullish(),
});

const TrustSettingsCreate: z.ZodType = z.object({
  "trustList": z.string().nullish(),
});

const InboundEndpointsCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "version": z.string().nullish(),
  "authentication": HostAuthenticationCreate.nullish(),
  "trustSettings": TrustSettingsCreate.nullish(),
  "additionalConfiguration": z.string().nullish(),
});

const DeviceMessagingEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
});

const OutboundEndpointsCreate: z.ZodType = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointCreate.nullable())
    .nullish(),
  "unassigned": z.record(z.string(), DeviceMessagingEndpointCreate.nullable())
    .nullish(),
});

const MessagingEndpointsCreate: z.ZodType = z.object({
  "inbound": z.record(z.string(), InboundEndpointsCreate.nullable()).nullish(),
  "outbound": OutboundEndpointsCreate.nullish(),
});

const DeviceCredentialPolicyCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const NamespaceDevicePropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "externalDeviceId": z.string().nullish(),
  "discoveredDeviceRef": z.string().nullish(),
  "manufacturer": z.string().nullish(),
  "model": z.string().nullish(),
  "operatingSystem": z.string().nullish(),
  "operatingSystemVersion": z.string().nullish(),
  "endpoints": MessagingEndpointsCreate.nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "policy": DeviceCredentialPolicyCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const UsernamePasswordCredentialsUpdate: z.ZodType = z.object({
  "usernameReference": z.string().nullish(),
  "usernameSecretName": z.string().nullish(),
  "passwordReference": z.string().nullish(),
  "passwordSecretName": z.string().nullish(),
});

const X509CertificateCredentialsUpdate: z.ZodType = z.object({
  "certificateSecretName": z.string().nullish(),
  "keySecretName": z.string().nullish(),
  "intermediateCertificatesSecretName": z.string().nullish(),
});

const HostAuthenticationUpdate: z.ZodType = z.object({
  "method": z.string().nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentialsUpdate.nullish(),
  "x509Credentials": X509CertificateCredentialsUpdate.nullish(),
});

const TrustSettingsUpdate: z.ZodType = z.object({
  "trustList": z.string().nullish(),
});

const InboundEndpointsUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "version": z.string().nullish(),
  "authentication": HostAuthenticationUpdate.nullish(),
  "trustSettings": TrustSettingsUpdate.nullish(),
  "additionalConfiguration": z.string().nullish(),
});

const DeviceMessagingEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
});

const OutboundEndpointsUpdate: z.ZodType = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointUpdate.nullable())
    .nullish(),
  "unassigned": z.record(z.string(), DeviceMessagingEndpointUpdate.nullable())
    .nullish(),
});

const MessagingEndpointsUpdate: z.ZodType = z.object({
  "inbound": z.record(z.string(), InboundEndpointsUpdate.nullable()).nullish(),
  "outbound": OutboundEndpointsUpdate.nullish(),
});

const DeviceCredentialPolicyUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "operatingSystemVersion": z.string().nullish(),
  "endpoints": MessagingEndpointsUpdate.nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "policy": DeviceCredentialPolicyUpdate.nullish(),
  "enabled": z.boolean().nullish(),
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

const UsernamePasswordCredentials = z.looseObject({
  "usernameReference": z.string().describe(
    "A reference to secret containing the username.",
  ).nullish(),
  "usernameSecretName": z.string().describe(
    "The name of the secret containing the username.",
  ).nullish(),
  "passwordReference": z.string().describe(
    "A reference to secret containing the password.",
  ).nullish(),
  "passwordSecretName": z.string().describe(
    "The name of the secret containing the password.",
  ).nullish(),
});

const X509CertificateCredentials = z.looseObject({
  "certificateSecretName": z.string().describe(
    "The name of the secret containing the certificate and private key (e.g. stored as .der/.pem or .der/.pfx).",
  ).nullish(),
  "keySecretName": z.string().describe(
    "The name of the secret containing the certificate private key in PEM or DER format.",
  ).nullish(),
  "intermediateCertificatesSecretName": z.string().describe(
    "The name of the secret containing the combined intermediate certificates in PEM format.",
  ).nullish(),
});

const HostAuthentication = z.looseObject({
  "method": z.string().describe(
    "Defines the method to authenticate the user of the client at the server.",
  ).nullish(),
  "usernamePasswordCredentials": UsernamePasswordCredentials.describe(
    "Defines the username and password references when UsernamePassword user authentication mode is selected.",
  ).nullish(),
  "x509Credentials": X509CertificateCredentials.describe(
    "Defines the certificate reference when Certificate user authentication mode is selected.",
  ).nullish(),
});

const TrustSettings = z.looseObject({
  "trustList": z.string().describe(
    "Defines a secret reference for certificates to trust.",
  ).nullish(),
});

const InboundEndpoints = z.looseObject({
  "endpointType": z.string().describe("Type of connection endpoint.").nullish(),
  "address": z.string().describe(
    "The endpoint address & port. This can be either an IP address (e.g., 192.168.1.1) or a fully qualified domain name (FQDN, e.g., server.example.com).",
  ).nullish(),
  "version": z.string().describe(
    "Protocol version associated with the endpoint e.g. 1 or 2 for endpointType Microsoft.HTTP, and 3.5 or 5.0 for endpointType Microsoft.Mqtt etc.",
  ).nullish(),
  "authentication": HostAuthentication.describe(
    "Defines the client authentication mechanism to the server.",
  ).nullish(),
  "trustSettings": TrustSettings.describe(
    "Defines server trust settings for the endpoint.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains configuration to be used by the connector (e.g., OPC UA, ONVIF).",
  ).nullish(),
});

const DeviceMessagingEndpoint = z.looseObject({
  "endpointType": z.string().describe(
    "Type of connection used for the messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to.")
    .nullish(),
});

const OutboundEndpoints = z.looseObject({
  "assigned": z.record(z.string(), DeviceMessagingEndpoint.nullable()).describe(
    "Endpoints the device can connect to.",
  ).nullish(),
  "unassigned": z.record(z.string(), DeviceMessagingEndpoint.nullable())
    .describe("Set of most recently removed endpoints.").nullish(),
});

const MessagingEndpoints = z.looseObject({
  "inbound": z.record(z.string(), InboundEndpoints.nullable()).describe(
    "Set of endpoints to connect to the device.",
  ).nullish(),
  "outbound": OutboundEndpoints.describe(
    "Set of endpoints a device can connect to.",
  ).nullish(),
});

const ErrorDetails = z.looseObject({
  "code": z.string().describe(
    "Multi-part error code for classification and root causing of errors (ex: 400.200.100.432).",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable helpful error message to provide additional context for error (ex: “Authentication method not supported”).",
  ).nullish(),
  "info": z.string().describe(
    "Human-readable helpful detailed text context for debugging (ex: “The following mechanisms are supported...”).",
  ).nullish(),
  "correlationId": z.string().describe(
    "Unique identifier for the transaction to aid in debugging.",
  ).nullish(),
});

const StatusError = z.looseObject({
  "code": z.string().describe(
    "Error code for classification of errors (ex: '400', '404', '500', etc.).",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable helpful error message to provide additional context for error (e.g.,: “Capability ID 'foo' does not exist”).",
  ).nullish(),
  "details": z.array(ErrorDetails).describe(
    "Array of error details that describe the status of each error.",
  ).nullish(),
});

const StatusConfig = z.looseObject({
  "version": z.number().int().describe(
    "A read-only incremental counter indicating the number of times the configuration has been modified from the perspective of the current actual (edge) state of the CRD. Edge would be the only writer of this value and would sync back up to the cloud. In steady state, this should equal version.",
  ).nullish(),
  "lastTransitionTime": z.string().describe(
    "A read-only timestamp indicating the last time the configuration has been modified from the perspective of the current actual (edge) state of the CRD. Edge would be the only writer of this value and would sync back up to the cloud.",
  ).nullish(),
  "error": StatusError.describe(
    "Object to transfer and persist errors that originate from the edge.",
  ).nullish(),
});

const HealthState = z.looseObject({
  "status": z.string().describe("The high-level health status of the resource.")
    .nullish(),
  "lastTransitionTime": z.string().describe(
    "The timestamp (RFC3339) when the health status last changed.",
  ).nullish(),
  "lastUpdateTime": z.string().describe(
    "The timestamp (RFC3339) when the health status was last updated, even if the status did not change.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable message describing the last transition.",
  ).nullish(),
  "reasonCode": z.string().describe(
    "Unique, CamelCase reason code describing the cause of the last health state transition.",
  ).nullish(),
});

const DeviceStatusEndpoint = z.looseObject({
  "error": StatusError.describe("Defines the error related to this endpoint.")
    .nullish(),
  "healthState": HealthState.describe("Health state of the endpoint.")
    .nullish(),
});

const DeviceStatusEndpoints = z.looseObject({
  "inbound": z.record(z.string(), DeviceStatusEndpoint.nullable()).describe(
    "KeyValue pair representing status of inbound endpoints.",
  ).nullish(),
});

const DeviceStatus = z.looseObject({
  "config": StatusConfig.describe(
    "Defines the device status config properties.",
  ).nullish(),
  "endpoints": DeviceStatusEndpoints.describe(
    "Defines the device status for inbound/outbound endpoints.",
  ).nullish(),
});

const DeviceCredentialPolicy = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the Policy.").nullish(),
});

const NamespaceDeviceProperties = z.looseObject({
  "uuid": z.string().describe("A unique identifier for the device.").nullish(),
  "enabled": z.boolean().describe(
    "Indicates if the resource is enabled or not.",
  ).nullish(),
  "externalDeviceId": z.string().describe(
    "The Device ID provided by the customer.",
  ).nullish(),
  "discoveredDeviceRef": z.string().describe(
    "Reference to a device. Populated only if the device had been created from discovery flow. Discovered device name must be provided.",
  ).nullish(),
  "manufacturer": z.string().describe("Device manufacturer.").nullish(),
  "model": z.string().describe("Device model.").nullish(),
  "operatingSystem": z.string().describe("Device operating system.").nullish(),
  "operatingSystemVersion": z.string().describe(
    "Device operating system version.",
  ).nullish(),
  "endpoints": MessagingEndpoints.describe(
    "Property bag containing the device's unassigned and assigned endpoints.",
  ).nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes set by the customer.",
  ).nullish(),
  "status": DeviceStatus.describe("Device status updates.").nullish(),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ).nullish(),
  "lastTransitionTime": z.string().describe(
    "A timestamp (in UTC) that is updated each time the resource is modified.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of the resource.").nullish(),
  "policy": DeviceCredentialPolicy.describe(
    "Policy used to issue device certificates.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const NamespaceDevice = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the device.").nullish(),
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
  "properties": NamespaceDeviceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "etag": z.string().describe("Resource Tag.").nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespaceDevicePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-device (path parameter deviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "enabled": z.boolean().describe(
      "Indicates if the resource is enabled or not.",
    ).nullish(),
    "externalDeviceId": z.string().describe(
      "The Device ID provided by the customer. Set at create; cannot change.",
    ).nullish(),
    "discoveredDeviceRef": z.string().describe(
      "Reference to a device. Populated only if the device had been created from discovery flow. Discovered device name must be provided. Set at create; cannot change.",
    ).nullish(),
    "manufacturer": z.string().describe(
      "Device manufacturer. Set at create; cannot change.",
    ).nullish(),
    "model": z.string().describe("Device model. Set at create; cannot change.")
      .nullish(),
    "operatingSystem": z.string().describe(
      "Device operating system. Set at create; cannot change.",
    ).nullish(),
    "operatingSystemVersion": z.string().describe(
      "Device operating system version.",
    ).nullish(),
    "endpoints": MessagingEndpointsInput.describe(
      "Property bag containing the device's unassigned and assigned endpoints.",
    ).nullish(),
    "attributes": z.record(z.string(), z.unknown().nullable()).describe(
      "A set of key-value pairs that contain custom attributes set by the customer.",
    ).nullish(),
    "policy": DeviceCredentialPolicyInput.describe(
      "Policy used to issue device certificates.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/namespaces/devices. Registered at `@swamp/azure/deviceregistry/namespace-device`. */
export const model = {
  type: "@swamp/azure/deviceregistry/namespace-device",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/namespaces/devices as last read from Azure",
      schema: NamespaceDevice,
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
      description: "A namespace-device found by list, named from its ARM ID",
      schema: NamespaceDevice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-device, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NamespaceDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-device is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NamespaceDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NamespaceDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-device resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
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
    "revoke": {
      description: "A long-running resource action.",
      arguments: z.object({
        "disable": z.boolean().describe(
          "Indicates whether to disable the device(s) after revoking credentials. Prevents new credentials to be issued.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revoke"], "revoke", args, true),
    },
  },
};
