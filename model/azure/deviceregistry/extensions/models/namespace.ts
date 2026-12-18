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

// Auto-generated extension model for @swamp/azure/deviceregistry/namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/namespaces.
 *
 * Namespace definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DeviceRegistry/namespaces",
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
  "migrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/migrate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "scope",
        "wire": "scope",
      },
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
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
  "generateReport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/generateReport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportType",
        "wire": "reportType",
      },
      {
        "arg": "reportTarget",
        "wire": "reportTarget",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
    ],
  },
  "getLatestReport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/getLatestReport",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportType",
        "wire": "reportType",
      },
      {
        "arg": "reportTarget",
        "wire": "reportTarget",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "name",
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
        "properties.management",
        "2026-04-01",
        null,
      ],
      [
        "properties.provisioning",
        "2026-11-01",
        null,
      ],
      [
        "properties.outboundIdentity",
        "2026-11-01",
        null,
      ],
      [
        "properties.observability",
        "2026-11-02-preview",
        null,
      ],
      [
        "properties.updating",
        "2026-11-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InboundCallerIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The resource ID of the user-assigned managed identity. Required when type is UserAssigned.",
  ).nullish(),
});

const MessagingEndpointProvisioningInput = z.object({
  "availability": z.string().describe(
    "The availability status of the messaging endpoint. Known values: Available, Disabled.",
  ).nullish(),
  "allocationWeight": z.number().int().describe(
    "The allocation weight for this messaging endpoint.",
  ).nullish(),
});

const MessagingEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of connection used for messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to.")
    .nullish(),
  "resourceId": z.string().describe("The messaging endpoint Azure resource Id.")
    .nullish(),
  "inboundCallerIdentity": InboundCallerIdentityInput.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ).nullish(),
  "provisioning": MessagingEndpointProvisioningInput.describe(
    "The provisioning configuration for this messaging endpoint.",
  ).nullish(),
});

const MessagingInput = z.object({
  "endpoints": z.record(z.string(), MessagingEndpointInput.nullable()).describe(
    "Dictionary of messaging endpoints.",
  ).nullish(),
});

const ManagementEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of connection used for management endpoint.",
  ),
  "address": z.string().describe("The endpoint address to connect to."),
  "scopeId": z.string().describe("The scope ID for the management endpoint."),
  "resourceId": z.string().describe(
    "The messaging endpoint Azure resource Id.",
  ),
});

const ManagementInput = z.object({
  "endpoints": z.record(z.string(), ManagementEndpointInput.nullable())
    .describe("Dictionary of management endpoints.").nullish(),
});

const ProvisioningEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of provisioning resource. Known values: Microsoft.Devices/provisioningServices.",
  ),
  "resourceId": z.string().describe(
    "The provisioning endpoint Azure resource Id.",
  ),
  "inboundCallerIdentity": InboundCallerIdentityInput.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ),
});

const NamespaceProvisioningInput = z.object({
  "endpoints": z.record(z.string(), ProvisioningEndpointInput.nullable())
    .describe("Dictionary of provisioning endpoints.").nullish(),
});

const OutboundIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The resource ID of the user-assigned managed identity. Required when type is UserAssigned.",
  ).nullish(),
});

const ObservabilityEndpointInput = z.object({
  "endpointType": z.string().describe(
    "The Azure resource type of the observability endpoint. Known values: Microsoft.EventGrid/namespaces.",
  ),
  "address": z.string().describe("The Event Grid namespace MQTT hostname."),
  "scopeId": z.string().describe(
    "The Azure IoT Operations instance scope ID used for MQTT authentication and Live Data topic construction.",
  ),
  "resourceId": z.string().describe(
    "The full Azure resource ID of the Event Grid namespace.",
  ),
});

const NamespaceObservabilityInput = z.object({
  "enabled": z.boolean().describe(
    "Whether observability features are enabled. When omitted during create or\nreplace, the effective value is false. On PATCH, omission preserves the\ncurrent value. Setting this property to false prevents new Live Data\nsessions while preserving the configured endpoints.",
  ).nullish(),
  "endpoints": z.record(z.string(), ObservabilityEndpointInput.nullable())
    .describe(
      "Event Grid MQTT endpoints keyed by custom location resource ID. The key is\nthe full ARM resource ID of the Azure Custom Location for one AIO site.\nOn PATCH, omission preserves the existing endpoint map. Supplying this\nproperty replaces the complete endpoint map.",
    ).nullish(),
});

const UpdatingEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of device update resource. Known values: Microsoft.DeviceUpdate/updateInstances.",
  ),
  "resourceId": z.string().describe(
    "The device update endpoint Azure resource Id.",
  ),
  "inboundCallerIdentity": InboundCallerIdentityInput.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ),
});

const NamespaceUpdatingInput = z.object({
  "endpoints": z.record(z.string(), UpdatingEndpointInput.nullable()).describe(
    "Dictionary of device update endpoints.",
  ).nullish(),
});

const NamespacePropertiesInput = z.object({
  "messaging": MessagingInput.describe(
    "Assigned and unassigned messaging endpoints.",
  ).nullish(),
  "management": ManagementInput.describe(
    "Assigned and unassigned management endpoints.",
  ).nullish(),
  "provisioning": NamespaceProvisioningInput.describe(
    "The provisioning endpoints associated with this namespace.",
  ).nullish(),
  "outboundIdentity": OutboundIdentityInput.describe(
    "The identity used for outbound calls from the ADR namespace. If not specified and the namespace has a system-assigned identity enabled, the system-assigned identity is used by default.",
  ).nullish(),
  "observability": NamespaceObservabilityInput.describe(
    "The observability configuration associated with this namespace.\nOn create or replace, this property replaces the complete observability\nconfiguration. Omitting it removes any existing configuration. On PATCH,\nomitting it preserves the existing configuration.",
  ).nullish(),
  "updating": NamespaceUpdatingInput.describe(
    "The device update endpoints associated with this namespace.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const InboundCallerIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const MessagingEndpointProvisioningCreate: z.ZodType = z.object({
  "availability": z.string().nullish(),
  "allocationWeight": z.number().int().nullish(),
});

const MessagingEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityCreate.nullish(),
  "provisioning": MessagingEndpointProvisioningCreate.nullish(),
});

const MessagingCreate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), MessagingEndpointCreate.nullable())
    .nullish(),
});

const ManagementEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "scopeId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagementCreate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), ManagementEndpointCreate.nullable())
    .nullish(),
});

const ProvisioningEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityCreate.nullish(),
});

const NamespaceProvisioningCreate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), ProvisioningEndpointCreate.nullable())
    .nullish(),
});

const OutboundIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const ObservabilityEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "scopeId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const NamespaceObservabilityCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "endpoints": z.record(z.string(), ObservabilityEndpointCreate.nullable())
    .nullish(),
});

const UpdatingEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityCreate.nullish(),
});

const NamespaceUpdatingCreate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), UpdatingEndpointCreate.nullable())
    .nullish(),
});

const NamespacePropertiesCreate: z.ZodType = z.object({
  "messaging": MessagingCreate.nullish(),
  "management": ManagementCreate.nullish(),
  "provisioning": NamespaceProvisioningCreate.nullish(),
  "outboundIdentity": OutboundIdentityCreate.nullish(),
  "observability": NamespaceObservabilityCreate.nullish(),
  "updating": NamespaceUpdatingCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const InboundCallerIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const MessagingEndpointProvisioningUpdate: z.ZodType = z.object({
  "availability": z.string().nullish(),
  "allocationWeight": z.number().int().nullish(),
});

const MessagingEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityUpdate.nullish(),
  "provisioning": MessagingEndpointProvisioningUpdate.nullish(),
});

const MessagingUpdate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), MessagingEndpointUpdate.nullable())
    .nullish(),
});

const ManagementEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "scopeId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const ManagementUpdate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), ManagementEndpointUpdate.nullable())
    .nullish(),
});

const ProvisioningEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityUpdate.nullish(),
});

const NamespaceProvisioningUpdate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), ProvisioningEndpointUpdate.nullable())
    .nullish(),
});

const OutboundIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const ObservabilityEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "scopeId": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const NamespaceObservabilityUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "endpoints": z.record(z.string(), ObservabilityEndpointUpdate.nullable())
    .nullish(),
});

const UpdatingEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "inboundCallerIdentity": InboundCallerIdentityUpdate.nullish(),
});

const NamespaceUpdatingUpdate: z.ZodType = z.object({
  "endpoints": z.record(z.string(), UpdatingEndpointUpdate.nullable())
    .nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "messaging": MessagingUpdate.nullish(),
  "management": ManagementUpdate.nullish(),
  "provisioning": NamespaceProvisioningUpdate.nullish(),
  "outboundIdentity": OutboundIdentityUpdate.nullish(),
  "observability": NamespaceObservabilityUpdate.nullish(),
  "updating": NamespaceUpdatingUpdate.nullish(),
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

const InboundCallerIdentity = z.looseObject({
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The resource ID of the user-assigned managed identity. Required when type is UserAssigned.",
  ).nullish(),
});

const NamespaceLinkingError = z.looseObject({
  "code": z.string().describe("Error code that classifies the linking failure.")
    .nullish(),
  "message": z.string().describe(
    "Human-readable message describing the linking failure.",
  ).nullish(),
});

const MessagingEndpointProvisioning = z.looseObject({
  "availability": z.string().describe(
    "The availability status of the messaging endpoint.",
  ).nullish(),
  "allocationWeight": z.number().int().describe(
    "The allocation weight for this messaging endpoint.",
  ).nullish(),
});

const MessagingEndpoint = z.looseObject({
  "endpointType": z.string().describe(
    "Type of connection used for messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to.")
    .nullish(),
  "resourceId": z.string().describe("The messaging endpoint Azure resource Id.")
    .nullish(),
  "deviceAddress": z.string().describe("The endpoint address used by devices.")
    .nullish(),
  "inboundCallerIdentity": InboundCallerIdentity.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ).nullish(),
  "linkingState": z.string().describe(
    "The linking state of this messaging endpoint.",
  ).nullish(),
  "linkingError": NamespaceLinkingError.describe(
    "The error detail surfaced when this messaging endpoint is in the Failed linking state.",
  ).nullish(),
  "provisioning": MessagingEndpointProvisioning.describe(
    "The provisioning configuration for this messaging endpoint.",
  ).nullish(),
});

const Messaging = z.looseObject({
  "endpoints": z.record(z.string(), MessagingEndpoint.nullable()).describe(
    "Dictionary of messaging endpoints.",
  ).nullish(),
});

const ManagementEndpoint = z.looseObject({
  "endpointType": z.string().describe(
    "Type of connection used for management endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to.")
    .nullish(),
  "scopeId": z.string().describe("The scope ID for the management endpoint.")
    .nullish(),
  "resourceId": z.string().describe("The messaging endpoint Azure resource Id.")
    .nullish(),
});

const Management = z.looseObject({
  "endpoints": z.record(z.string(), ManagementEndpoint.nullable()).describe(
    "Dictionary of management endpoints.",
  ).nullish(),
});

const ProvisioningEndpoint = z.looseObject({
  "endpointType": z.string().describe("Type of provisioning resource.")
    .nullish(),
  "resourceId": z.string().describe(
    "The provisioning endpoint Azure resource Id.",
  ).nullish(),
  "inboundCallerIdentity": InboundCallerIdentity.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ).nullish(),
  "linkingState": z.string().describe(
    "The linking state of this provisioning endpoint.",
  ).nullish(),
  "linkingError": NamespaceLinkingError.describe(
    "The error detail surfaced when this provisioning endpoint is in the Failed linking state.",
  ).nullish(),
});

const NamespaceProvisioning = z.looseObject({
  "endpoints": z.record(z.string(), ProvisioningEndpoint.nullable()).describe(
    "Dictionary of provisioning endpoints.",
  ).nullish(),
});

const OutboundIdentity = z.looseObject({
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The resource ID of the user-assigned managed identity. Required when type is UserAssigned.",
  ).nullish(),
});

const ObservabilityEndpoint = z.looseObject({
  "endpointType": z.string().describe(
    "The Azure resource type of the observability endpoint.",
  ).nullish(),
  "address": z.string().describe("The Event Grid namespace MQTT hostname.")
    .nullish(),
  "scopeId": z.string().describe(
    "The Azure IoT Operations instance scope ID used for MQTT authentication and Live Data topic construction.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The full Azure resource ID of the Event Grid namespace.",
  ).nullish(),
});

const NamespaceObservability = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether observability features are enabled. When omitted during create or\nreplace, the effective value is false. On PATCH, omission preserves the\ncurrent value. Setting this property to false prevents new Live Data\nsessions while preserving the configured endpoints.",
  ).nullish(),
  "endpoints": z.record(z.string(), ObservabilityEndpoint.nullable()).describe(
    "Event Grid MQTT endpoints keyed by custom location resource ID. The key is\nthe full ARM resource ID of the Azure Custom Location for one AIO site.\nOn PATCH, omission preserves the existing endpoint map. Supplying this\nproperty replaces the complete endpoint map.",
  ).nullish(),
});

const UpdatingEndpoint = z.looseObject({
  "endpointType": z.string().describe("Type of device update resource.")
    .nullish(),
  "resourceId": z.string().describe(
    "The device update endpoint Azure resource Id.",
  ).nullish(),
  "inboundCallerIdentity": InboundCallerIdentity.describe(
    "The identity the linked resource uses to call the ADR namespace.",
  ).nullish(),
  "linkingState": z.string().describe(
    "The linking state of this device update endpoint.",
  ).nullish(),
  "linkingError": NamespaceLinkingError.describe(
    "The error detail surfaced when this device update endpoint is in the Failed linking state.",
  ).nullish(),
  "serviceAddress": z.string().describe("The service-facing endpoint address.")
    .nullish(),
});

const NamespaceUpdating = z.looseObject({
  "endpoints": z.record(z.string(), UpdatingEndpoint.nullable()).describe(
    "Dictionary of device update endpoints.",
  ).nullish(),
});

const NamespaceProperties = z.looseObject({
  "uuid": z.string().describe("Globally unique, immutable, non-reusable ID.")
    .nullish(),
  "messaging": Messaging.describe(
    "Assigned and unassigned messaging endpoints.",
  ).nullish(),
  "management": Management.describe(
    "Assigned and unassigned management endpoints.",
  ).nullish(),
  "provisioning": NamespaceProvisioning.describe(
    "The provisioning endpoints associated with this namespace.",
  ).nullish(),
  "outboundIdentity": OutboundIdentity.describe(
    "The identity used for outbound calls from the ADR namespace. If not specified and the namespace has a system-assigned identity enabled, the system-assigned identity is used by default.",
  ).nullish(),
  "observability": NamespaceObservability.describe(
    "The observability configuration associated with this namespace.\nOn create or replace, this property replaces the complete observability\nconfiguration. Omitting it removes any existing configuration. On PATCH,\nomitting it preserves the existing configuration.",
  ).nullish(),
  "updating": NamespaceUpdating.describe(
    "The device update endpoints associated with this namespace.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Namespace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the namespace.").nullish(),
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
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespacePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the namespace (path parameter namespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "messaging": MessagingInput.describe(
      "Assigned and unassigned messaging endpoints.",
    ).nullish(),
    "management": ManagementInput.describe(
      "Assigned and unassigned management endpoints.",
    ).nullish(),
    "provisioning": NamespaceProvisioningInput.describe(
      "The provisioning endpoints associated with this namespace.",
    ).nullish(),
    "outboundIdentity": OutboundIdentityInput.describe(
      "The identity used for outbound calls from the ADR namespace. If not specified and the namespace has a system-assigned identity enabled, the system-assigned identity is used by default.",
    ).nullish(),
    "observability": NamespaceObservabilityInput.describe(
      "The observability configuration associated with this namespace.\nOn create or replace, this property replaces the complete observability\nconfiguration. Omitting it removes any existing configuration. On PATCH,\nomitting it preserves the existing configuration.",
    ).nullish(),
    "updating": NamespaceUpdatingInput.describe(
      "The device update endpoints associated with this namespace.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/namespaces. Registered at `@swamp/azure/deviceregistry/namespace`. */
export const model = {
  type: "@swamp/azure/deviceregistry/namespace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/namespaces as last read from Azure",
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
      description: "Get a Namespace",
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
      description: "Update a Namespace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Namespace",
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
    "migrate": {
      description: "Migrate the resources into Namespace",
      arguments: z.object({
        "scope": z.string().describe(
          "Scope of the migrate resources operation. Known values: Resources.",
        ).nullish(),
        "resourceIds": z.array(z.string()).describe(
          "List of asset resources to be migrated.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["migrate"], "migrate", args, true),
    },
    "generateReport": {
      description:
        "Generate a report for a namespace. The generated report is retrieved separately via the getLatestReport action.",
      arguments: z.object({
        "reportType": z.union([
          z.string(),
          z.literal("NamespaceUpdateComplianceReport"),
          z.literal("GroupBestUpdatesComplianceReport"),
          z.literal("GroupInstallableUpdatesReport"),
        ]).describe(
          "The type of report. Known values: NamespaceUpdateComplianceReport, GroupBestUpdatesComplianceReport, GroupInstallableUpdatesReport.",
        ).nullish(),
        "reportTarget": z.string().describe(
          "The target of this report (e.g. group resource).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateReport"],
          "generateReport",
          args,
          true,
        ),
    },
    "getLatestReport": {
      description:
        "Get the most recently generated report of the given type and target without triggering a new report generation.",
      arguments: z.object({
        "reportType": z.union([
          z.string(),
          z.literal("NamespaceUpdateComplianceReport"),
          z.literal("GroupBestUpdatesComplianceReport"),
          z.literal("GroupInstallableUpdatesReport"),
        ]).describe(
          "The type of report. Known values: NamespaceUpdateComplianceReport, GroupBestUpdatesComplianceReport, GroupInstallableUpdatesReport.",
        ).nullish(),
        "reportTarget": z.string().describe(
          "The target of this report (e.g. group resource).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLatestReport"],
          "getLatestReport",
          args,
          false,
        ),
    },
  },
};
