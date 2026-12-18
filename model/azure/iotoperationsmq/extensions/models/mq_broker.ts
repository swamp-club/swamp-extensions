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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-broker
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker.
 *
 * MQ broker resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByMqResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/broker",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/broker/{brokerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "brokerName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContainerImageInput = z.object({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name."),
  "tag": z.string().describe("The Docker  image tag."),
});

const NodeTolerationsInput = z.object({
  "effect": z.string().describe("Toleration effect."),
  "key": z.string().describe("Toleration key."),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ),
  "value": z.string().describe("Toleration Value."),
});

const TemporaryResourceLimitsConfigInput = z.object({
  "maxInflightMessages": z.number().int().describe(
    "Maximum number of messages a client can have inflight.",
  ),
  "maxInflightPatches": z.number().int().describe(
    "Maximum number of patch inflight per node.",
  ),
  "maxInflightPatchesPerClient": z.number().int().describe(
    "Maximum number of patch a client can have in flight.",
  ),
  "maxMessageExpirySecs": z.number().int().describe(
    "Maximum message expiry interval, in seconds.",
  ).nullish(),
  "maxQueuedMessages": z.number().int().describe(
    "Maximum receive for external clients.",
  ),
  "maxQueuedQos0Messages": z.number().int().describe(
    "Maximum receive QoS0 for external clients.",
  ),
  "maxSessionExpirySecs": z.number().int().describe(
    "Maximum session expiry interval, in seconds.",
  ),
});

const BackendChainInput = z.object({
  "partitions": z.number().int().describe(
    "Partitions is desired number of physical backend chains of the given distributed MQTT broker.",
  ),
  "redundancyFactor": z.number().int().describe(
    "Redundancy Factor is desired numbers of broker instances in one chain.",
  ),
  "temporaryDiskTransferEnabled": z.boolean().describe(
    "Defines whether disk transfer is enabled or not.",
  ).nullish(),
  "temporaryDiskTransferHighWatermarkPercent": z.number().int().describe(
    "Defines the percentage usage of buffer pool above which disk transfer will start.",
  ).nullish(),
  "temporaryDiskTransferLowWatermarkPercent": z.number().int().describe(
    "Defines the percentage usage of buffer pool below which disk transfer will stop.",
  ).nullish(),
  "temporaryMaxBackendMemUsagePercent": z.number().int().describe(
    "Defines the limits for memory usage percent of the backend instances of the MQTT broker.",
  ).nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigInput.describe(
    "Defines the limits for resources of the backend instances of the MQTT broker.",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical backend workers per pod.",
  ).nullish(),
});

const FrontendInput = z.object({
  "replicas": z.number().int().describe(
    "Replicas is desired number of frontend replicas of the given distributed MQTT broker.",
  ),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigInput.describe(
    "Defines the limits for resources of the frontend instances of the MQTT broker.",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical frontend workers per pod.",
  ).nullish(),
});

const CardinalityInput = z.object({
  "backendChain": BackendChainInput.describe(
    "The backend broker desired properties",
  ),
  "frontend": FrontendInput.describe("The frontend broker desired properties"),
});

const BrokerDiagnosticsInput = z.object({
  "diagnosticServiceEndpoint": z.string().describe(
    "Diagnostic Service endpoint",
  ).nullish(),
  "enableMetrics": z.boolean().describe(
    "Knob to enable/disable metrics. Default = true",
  ).nullish(),
  "enableSelfCheck": z.boolean().describe(
    "Enable self check on Broker via Probe.",
  ).nullish(),
  "enableSelfTracing": z.boolean().describe(
    "Enable self tracing on the Broker so that every selfCheckFrequencySeconds a random message is traced even if it didn't have trace context.",
  ).nullish(),
  "enableTracing": z.boolean().describe(
    "Knob to enable/disable entire tracing infrastructure.",
  ).nullish(),
  "logFormat": z.string().describe("Format for the logs generated.").nullish(),
  "logLevel": z.string().describe("Log level for the Broker.").nullish(),
  "maxCellMapLifetime": z.number().int().describe(
    "Maximum time for the CellMap to live.",
  ).nullish(),
  "metricUpdateFrequencySeconds": z.number().int().describe(
    "Metric update frequency in seconds.",
  ).nullish(),
  "probeImage": z.string().describe("Probe Image to run.").nullish(),
  "selfCheckFrequencySeconds": z.number().int().describe(
    "Frequency for the self check to run.",
  ).nullish(),
  "selfCheckTimeoutSeconds": z.number().int().describe(
    "Time out period of the self check.",
  ).nullish(),
  "selfTraceFrequencySeconds": z.number().int().describe(
    "The frequency at which selfTrace should run.",
  ).nullish(),
  "spanChannelCapacity": z.number().int().describe(
    "The number of the spans generated by the Tracing.",
  ).nullish(),
});

const VolumeClaimDataSourceInput = z.object({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced"),
  "name": z.string().describe("Name is the name of resource being referenced"),
});

const VolumeClaimDataSourceRefInput = z.object({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced"),
  "name": z.string().describe("Name is the name of resource being referenced"),
});

const VolumeClaimResourceRequirementsInput = z.object({
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
});

const VolumeClaimSpecSelectorMatchExpressionsInput = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  "values": z.array(z.string()).describe(
    "values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.",
  ).nullish(),
});

const VolumeClaimSpecSelectorInput = z.object({
  "matchExpressions": z.array(VolumeClaimSpecSelectorMatchExpressionsInput)
    .describe(
      "MatchExpressions is a list of label selector requirements. The requirements are ANDed.",
    ).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    'MatchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ).nullish(),
});

const VolumeClaimSpecInput = z.object({
  "accessModes": z.array(z.string()).describe(
    "AccessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1",
  ).nullish(),
  "dataSource": VolumeClaimDataSourceInput.describe(
    "This field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. If the AnyVolumeDataSource feature gate is enabled, this field will always have the same contents as the DataSourceRef field.",
  ).nullish(),
  "dataSourceRef": VolumeClaimDataSourceRefInput.describe(
    "Specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any local object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the DataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, both fields (DataSource and DataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. There are two important differences between DataSource and DataSourceRef: * While DataSource only allows two specific types of objects, DataSourceRef allows any non-core object, as well as PersistentVolumeClaim objects. * While DataSource ignores disallowed values (dropping them), DataSourceRef preserves all values, and generates an error if a disallowed value is specified. (Alpha) Using this field requires the AnyVolumeDataSource feature gate to be enabled.",
  ).nullish(),
  "resources": VolumeClaimResourceRequirementsInput.describe(
    "Resources represents the minimum resources the volume should have. If RecoverVolumeExpansionFailure feature is enabled users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources",
  ).nullish(),
  "selector": VolumeClaimSpecSelectorInput.describe(
    "A label query over volumes to consider for binding.",
  ).nullish(),
  "storageClassName": z.string().describe(
    "Name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1",
  ).nullish(),
  "volumeMode": z.string().describe(
    "volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec. This is a beta feature.",
  ).nullish(),
  "volumeName": z.string().describe(
    "VolumeName is the binding reference to the PersistentVolume backing this claim.",
  ).nullish(),
});

const DiskBackedMessageBufferSettingsInput = z.object({
  "ephemeralVolumeClaimSpec": VolumeClaimSpecInput.describe(
    'Use the specified persistent volume claim template to mount a "generic ephemeral volume" for the message buffer. See <https://kubernetes.io/docs/concepts/storage/ephemeral-volumes/#generic-ephemeral-volumes> for details.',
  ).nullish(),
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using one of ephemeralVolumeClaimSpec or persistentVolumeClaimSpec, then this size is used as the request and limit sizes of that template. If neither ephemeralVolumeClaimSpec nor persistentVolumeClaimSpec are specified, then an emptyDir volume is mounted with this size as its limit. See <https://kubernetes.io/docs/concepts/storage/volumes/#emptydir> for details.",
  ),
  "persistentVolumeClaimSpec": VolumeClaimSpecInput.describe(
    "Use the specified persistent volume claim template to mount a persistent volume for the message buffer.",
  ).nullish(),
});

const CertManagerPrivateKeyInput = z.object({
  "algorithm": z.string().describe("algorithm for private key."),
  "rotationPolicy": z.string().describe("cert-manager rotationPolicy."),
  "size": z.number().int().describe("size of private key."),
});

const CertManagerCertOptionsInput = z.object({
  "duration": z.string().describe("Duration of CA cert."),
  "privateKey": CertManagerPrivateKeyInput.describe(
    "Cert Manager private key.",
  ),
  "renewBefore": z.string().describe("Renew before time of CA cert."),
});

const BrokerPropertiesInput = z.object({
  "authImage": ContainerImageInput.describe(
    "The details of Authentication Docker Image.",
  ),
  "brokerImage": ContainerImageInput.describe(
    "The details of Broker Docker Image.",
  ),
  "brokerNodeTolerations": NodeTolerationsInput.describe(
    "The details of Node Tolerations for Broker Pods.",
  ).nullish(),
  "cardinality": CardinalityInput.describe(
    "The cardinality details of the broker.",
  ).nullish(),
  "diagnostics": BrokerDiagnosticsInput.describe(
    "The diagnostic details of the broker deployment.",
  ).nullish(),
  "diskBackedMessageBufferSettings": DiskBackedMessageBufferSettingsInput
    .describe("The settings of the disk-backed message buffer.").nullish(),
  "encryptInternalTraffic": z.boolean().describe(
    "The setting to enable or disable encryption of internal Traffic.",
  ).nullish(),
  "healthManagerImage": ContainerImageInput.describe(
    "The details of Health Manager Docker Image.",
  ),
  "healthManagerNodeTolerations": NodeTolerationsInput.describe(
    "The details of Node Tolerations for Health Manager Pods.",
  ).nullish(),
  "internalCerts": CertManagerCertOptionsInput.describe(
    "Details of the internal CA cert that will be used to secure communication between pods.",
  ).nullish(),
  "memoryProfile": z.string().describe(
    "Memory profile of broker. Known values: tiny, low, medium, high.",
  ).nullish(),
  "mode": z.string().describe(
    "The Running Mode of the Broker Deployment. Known values: auto, distributed.",
  ),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ContainerImageCreate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const NodeTolerationsCreate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const TemporaryResourceLimitsConfigCreate: z.ZodType = z.object({
  "maxInflightMessages": z.number().int().nullish(),
  "maxInflightPatches": z.number().int().nullish(),
  "maxInflightPatchesPerClient": z.number().int().nullish(),
  "maxMessageExpirySecs": z.number().int().nullish(),
  "maxQueuedMessages": z.number().int().nullish(),
  "maxQueuedQos0Messages": z.number().int().nullish(),
  "maxSessionExpirySecs": z.number().int().nullish(),
});

const BackendChainCreate: z.ZodType = z.object({
  "partitions": z.number().int().nullish(),
  "redundancyFactor": z.number().int().nullish(),
  "temporaryDiskTransferEnabled": z.boolean().nullish(),
  "temporaryDiskTransferHighWatermarkPercent": z.number().int().nullish(),
  "temporaryDiskTransferLowWatermarkPercent": z.number().int().nullish(),
  "temporaryMaxBackendMemUsagePercent": z.number().int().nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigCreate.nullish(),
  "workers": z.number().int().nullish(),
});

const FrontendCreate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigCreate.nullish(),
  "workers": z.number().int().nullish(),
});

const CardinalityCreate: z.ZodType = z.object({
  "backendChain": BackendChainCreate.nullish(),
  "frontend": FrontendCreate.nullish(),
});

const BrokerDiagnosticsCreate: z.ZodType = z.object({
  "diagnosticServiceEndpoint": z.string().nullish(),
  "enableMetrics": z.boolean().nullish(),
  "enableSelfCheck": z.boolean().nullish(),
  "enableSelfTracing": z.boolean().nullish(),
  "enableTracing": z.boolean().nullish(),
  "logFormat": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "maxCellMapLifetime": z.number().int().nullish(),
  "metricUpdateFrequencySeconds": z.number().int().nullish(),
  "probeImage": z.string().nullish(),
  "selfCheckFrequencySeconds": z.number().int().nullish(),
  "selfCheckTimeoutSeconds": z.number().int().nullish(),
  "selfTraceFrequencySeconds": z.number().int().nullish(),
  "spanChannelCapacity": z.number().int().nullish(),
});

const VolumeClaimDataSourceCreate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const VolumeClaimDataSourceRefCreate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const VolumeClaimResourceRequirementsCreate: z.ZodType = z.object({
  "limits": z.record(z.string(), z.string().nullable()).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).nullish(),
});

const VolumeClaimSpecSelectorMatchExpressionsCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const VolumeClaimSpecSelectorCreate: z.ZodType = z.object({
  "matchExpressions": z.array(VolumeClaimSpecSelectorMatchExpressionsCreate)
    .nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
});

const VolumeClaimSpecCreate: z.ZodType = z.object({
  "accessModes": z.array(z.string()).nullish(),
  "dataSource": VolumeClaimDataSourceCreate.nullish(),
  "dataSourceRef": VolumeClaimDataSourceRefCreate.nullish(),
  "resources": VolumeClaimResourceRequirementsCreate.nullish(),
  "selector": VolumeClaimSpecSelectorCreate.nullish(),
  "storageClassName": z.string().nullish(),
  "volumeMode": z.string().nullish(),
  "volumeName": z.string().nullish(),
});

const DiskBackedMessageBufferSettingsCreate: z.ZodType = z.object({
  "ephemeralVolumeClaimSpec": VolumeClaimSpecCreate.nullish(),
  "maxSize": z.string().nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpecCreate.nullish(),
});

const CertManagerPrivateKeyCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "rotationPolicy": z.string().nullish(),
  "size": z.number().int().nullish(),
});

const CertManagerCertOptionsCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "privateKey": CertManagerPrivateKeyCreate.nullish(),
  "renewBefore": z.string().nullish(),
});

const BrokerPropertiesCreate: z.ZodType = z.object({
  "authImage": ContainerImageCreate.nullish(),
  "brokerImage": ContainerImageCreate.nullish(),
  "brokerNodeTolerations": NodeTolerationsCreate.nullish(),
  "cardinality": CardinalityCreate.nullish(),
  "diagnostics": BrokerDiagnosticsCreate.nullish(),
  "diskBackedMessageBufferSettings": DiskBackedMessageBufferSettingsCreate
    .nullish(),
  "encryptInternalTraffic": z.boolean().nullish(),
  "healthManagerImage": ContainerImageCreate.nullish(),
  "healthManagerNodeTolerations": NodeTolerationsCreate.nullish(),
  "internalCerts": CertManagerCertOptionsCreate.nullish(),
  "memoryProfile": z.string().nullish(),
  "mode": z.string().nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ContainerImageUpdate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const NodeTolerationsUpdate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const TemporaryResourceLimitsConfigUpdate: z.ZodType = z.object({
  "maxInflightMessages": z.number().int().nullish(),
  "maxInflightPatches": z.number().int().nullish(),
  "maxInflightPatchesPerClient": z.number().int().nullish(),
  "maxMessageExpirySecs": z.number().int().nullish(),
  "maxQueuedMessages": z.number().int().nullish(),
  "maxQueuedQos0Messages": z.number().int().nullish(),
  "maxSessionExpirySecs": z.number().int().nullish(),
});

const BackendChainUpdate: z.ZodType = z.object({
  "partitions": z.number().int().nullish(),
  "redundancyFactor": z.number().int().nullish(),
  "temporaryDiskTransferEnabled": z.boolean().nullish(),
  "temporaryDiskTransferHighWatermarkPercent": z.number().int().nullish(),
  "temporaryDiskTransferLowWatermarkPercent": z.number().int().nullish(),
  "temporaryMaxBackendMemUsagePercent": z.number().int().nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigUpdate.nullish(),
  "workers": z.number().int().nullish(),
});

const FrontendUpdate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfigUpdate.nullish(),
  "workers": z.number().int().nullish(),
});

const CardinalityUpdate: z.ZodType = z.object({
  "backendChain": BackendChainUpdate.nullish(),
  "frontend": FrontendUpdate.nullish(),
});

const BrokerDiagnosticsUpdate: z.ZodType = z.object({
  "diagnosticServiceEndpoint": z.string().nullish(),
  "enableMetrics": z.boolean().nullish(),
  "enableSelfCheck": z.boolean().nullish(),
  "enableSelfTracing": z.boolean().nullish(),
  "enableTracing": z.boolean().nullish(),
  "logFormat": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "maxCellMapLifetime": z.number().int().nullish(),
  "metricUpdateFrequencySeconds": z.number().int().nullish(),
  "probeImage": z.string().nullish(),
  "selfCheckFrequencySeconds": z.number().int().nullish(),
  "selfCheckTimeoutSeconds": z.number().int().nullish(),
  "selfTraceFrequencySeconds": z.number().int().nullish(),
  "spanChannelCapacity": z.number().int().nullish(),
});

const VolumeClaimDataSourceUpdate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const VolumeClaimDataSourceRefUpdate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const VolumeClaimResourceRequirementsUpdate: z.ZodType = z.object({
  "limits": z.record(z.string(), z.string().nullable()).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).nullish(),
});

const VolumeClaimSpecSelectorMatchExpressionsUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const VolumeClaimSpecSelectorUpdate: z.ZodType = z.object({
  "matchExpressions": z.array(VolumeClaimSpecSelectorMatchExpressionsUpdate)
    .nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
});

const VolumeClaimSpecUpdate: z.ZodType = z.object({
  "accessModes": z.array(z.string()).nullish(),
  "dataSource": VolumeClaimDataSourceUpdate.nullish(),
  "dataSourceRef": VolumeClaimDataSourceRefUpdate.nullish(),
  "resources": VolumeClaimResourceRequirementsUpdate.nullish(),
  "selector": VolumeClaimSpecSelectorUpdate.nullish(),
  "storageClassName": z.string().nullish(),
  "volumeMode": z.string().nullish(),
  "volumeName": z.string().nullish(),
});

const DiskBackedMessageBufferSettingsUpdate: z.ZodType = z.object({
  "ephemeralVolumeClaimSpec": VolumeClaimSpecUpdate.nullish(),
  "maxSize": z.string().nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpecUpdate.nullish(),
});

const CertManagerPrivateKeyUpdate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "rotationPolicy": z.string().nullish(),
  "size": z.number().int().nullish(),
});

const CertManagerCertOptionsUpdate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "privateKey": CertManagerPrivateKeyUpdate.nullish(),
  "renewBefore": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "authImage": ContainerImageUpdate.nullish(),
  "brokerImage": ContainerImageUpdate.nullish(),
  "brokerNodeTolerations": NodeTolerationsUpdate.nullish(),
  "cardinality": CardinalityUpdate.nullish(),
  "diagnostics": BrokerDiagnosticsUpdate.nullish(),
  "diskBackedMessageBufferSettings": DiskBackedMessageBufferSettingsUpdate
    .nullish(),
  "encryptInternalTraffic": z.boolean().nullish(),
  "healthManagerImage": ContainerImageUpdate.nullish(),
  "healthManagerNodeTolerations": NodeTolerationsUpdate.nullish(),
  "internalCerts": CertManagerCertOptionsUpdate.nullish(),
  "memoryProfile": z.string().nullish(),
  "mode": z.string().nullish(),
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

const ContainerImage = z.looseObject({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name.").nullish(),
  "tag": z.string().describe("The Docker  image tag.").nullish(),
});

const NodeTolerations = z.looseObject({
  "effect": z.string().describe("Toleration effect.").nullish(),
  "key": z.string().describe("Toleration key.").nullish(),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ).nullish(),
  "value": z.string().describe("Toleration Value.").nullish(),
});

const TemporaryResourceLimitsConfig = z.looseObject({
  "maxInflightMessages": z.number().int().describe(
    "Maximum number of messages a client can have inflight.",
  ).nullish(),
  "maxInflightPatches": z.number().int().describe(
    "Maximum number of patch inflight per node.",
  ).nullish(),
  "maxInflightPatchesPerClient": z.number().int().describe(
    "Maximum number of patch a client can have in flight.",
  ).nullish(),
  "maxMessageExpirySecs": z.number().int().describe(
    "Maximum message expiry interval, in seconds.",
  ).nullish(),
  "maxQueuedMessages": z.number().int().describe(
    "Maximum receive for external clients.",
  ).nullish(),
  "maxQueuedQos0Messages": z.number().int().describe(
    "Maximum receive QoS0 for external clients.",
  ).nullish(),
  "maxSessionExpirySecs": z.number().int().describe(
    "Maximum session expiry interval, in seconds.",
  ).nullish(),
});

const BackendChain = z.looseObject({
  "partitions": z.number().int().describe(
    "Partitions is desired number of physical backend chains of the given distributed MQTT broker.",
  ).nullish(),
  "redundancyFactor": z.number().int().describe(
    "Redundancy Factor is desired numbers of broker instances in one chain.",
  ).nullish(),
  "temporaryDiskTransferEnabled": z.boolean().describe(
    "Defines whether disk transfer is enabled or not.",
  ).nullish(),
  "temporaryDiskTransferHighWatermarkPercent": z.number().int().describe(
    "Defines the percentage usage of buffer pool above which disk transfer will start.",
  ).nullish(),
  "temporaryDiskTransferLowWatermarkPercent": z.number().int().describe(
    "Defines the percentage usage of buffer pool below which disk transfer will stop.",
  ).nullish(),
  "temporaryMaxBackendMemUsagePercent": z.number().int().describe(
    "Defines the limits for memory usage percent of the backend instances of the MQTT broker.",
  ).nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfig.describe(
    "Defines the limits for resources of the backend instances of the MQTT broker.",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical backend workers per pod.",
  ).nullish(),
});

const Frontend = z.looseObject({
  "replicas": z.number().int().describe(
    "Replicas is desired number of frontend replicas of the given distributed MQTT broker.",
  ).nullish(),
  "temporaryResourceLimits": TemporaryResourceLimitsConfig.describe(
    "Defines the limits for resources of the frontend instances of the MQTT broker.",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical frontend workers per pod.",
  ).nullish(),
});

const Cardinality = z.looseObject({
  "backendChain": BackendChain.describe("The backend broker desired properties")
    .nullish(),
  "frontend": Frontend.describe("The frontend broker desired properties")
    .nullish(),
});

const BrokerDiagnostics = z.looseObject({
  "diagnosticServiceEndpoint": z.string().describe(
    "Diagnostic Service endpoint",
  ).nullish(),
  "enableMetrics": z.boolean().describe(
    "Knob to enable/disable metrics. Default = true",
  ).nullish(),
  "enableSelfCheck": z.boolean().describe(
    "Enable self check on Broker via Probe.",
  ).nullish(),
  "enableSelfTracing": z.boolean().describe(
    "Enable self tracing on the Broker so that every selfCheckFrequencySeconds a random message is traced even if it didn't have trace context.",
  ).nullish(),
  "enableTracing": z.boolean().describe(
    "Knob to enable/disable entire tracing infrastructure.",
  ).nullish(),
  "logFormat": z.string().describe("Format for the logs generated.").nullish(),
  "logLevel": z.string().describe("Log level for the Broker.").nullish(),
  "maxCellMapLifetime": z.number().int().describe(
    "Maximum time for the CellMap to live.",
  ).nullish(),
  "metricUpdateFrequencySeconds": z.number().int().describe(
    "Metric update frequency in seconds.",
  ).nullish(),
  "probeImage": z.string().describe("Probe Image to run.").nullish(),
  "selfCheckFrequencySeconds": z.number().int().describe(
    "Frequency for the self check to run.",
  ).nullish(),
  "selfCheckTimeoutSeconds": z.number().int().describe(
    "Time out period of the self check.",
  ).nullish(),
  "selfTraceFrequencySeconds": z.number().int().describe(
    "The frequency at which selfTrace should run.",
  ).nullish(),
  "spanChannelCapacity": z.number().int().describe(
    "The number of the spans generated by the Tracing.",
  ).nullish(),
});

const VolumeClaimDataSource = z.looseObject({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced")
    .nullish(),
  "name": z.string().describe("Name is the name of resource being referenced")
    .nullish(),
});

const VolumeClaimDataSourceRef = z.looseObject({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced")
    .nullish(),
  "name": z.string().describe("Name is the name of resource being referenced")
    .nullish(),
});

const VolumeClaimResourceRequirements = z.looseObject({
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
});

const VolumeClaimSpecSelectorMatchExpressions = z.looseObject({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.",
  ).nullish(),
});

const VolumeClaimSpecSelector = z.looseObject({
  "matchExpressions": z.array(VolumeClaimSpecSelectorMatchExpressions).describe(
    "MatchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    'MatchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ).nullish(),
});

const VolumeClaimSpec = z.looseObject({
  "accessModes": z.array(z.string()).describe(
    "AccessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1",
  ).nullish(),
  "dataSource": VolumeClaimDataSource.describe(
    "This field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. If the AnyVolumeDataSource feature gate is enabled, this field will always have the same contents as the DataSourceRef field.",
  ).nullish(),
  "dataSourceRef": VolumeClaimDataSourceRef.describe(
    "Specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any local object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the DataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, both fields (DataSource and DataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. There are two important differences between DataSource and DataSourceRef: * While DataSource only allows two specific types of objects, DataSourceRef allows any non-core object, as well as PersistentVolumeClaim objects. * While DataSource ignores disallowed values (dropping them), DataSourceRef preserves all values, and generates an error if a disallowed value is specified. (Alpha) Using this field requires the AnyVolumeDataSource feature gate to be enabled.",
  ).nullish(),
  "resources": VolumeClaimResourceRequirements.describe(
    "Resources represents the minimum resources the volume should have. If RecoverVolumeExpansionFailure feature is enabled users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources",
  ).nullish(),
  "selector": VolumeClaimSpecSelector.describe(
    "A label query over volumes to consider for binding.",
  ).nullish(),
  "storageClassName": z.string().describe(
    "Name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1",
  ).nullish(),
  "volumeMode": z.string().describe(
    "volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec. This is a beta feature.",
  ).nullish(),
  "volumeName": z.string().describe(
    "VolumeName is the binding reference to the PersistentVolume backing this claim.",
  ).nullish(),
});

const DiskBackedMessageBufferSettings = z.looseObject({
  "ephemeralVolumeClaimSpec": VolumeClaimSpec.describe(
    'Use the specified persistent volume claim template to mount a "generic ephemeral volume" for the message buffer. See <https://kubernetes.io/docs/concepts/storage/ephemeral-volumes/#generic-ephemeral-volumes> for details.',
  ).nullish(),
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using one of ephemeralVolumeClaimSpec or persistentVolumeClaimSpec, then this size is used as the request and limit sizes of that template. If neither ephemeralVolumeClaimSpec nor persistentVolumeClaimSpec are specified, then an emptyDir volume is mounted with this size as its limit. See <https://kubernetes.io/docs/concepts/storage/volumes/#emptydir> for details.",
  ).nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpec.describe(
    "Use the specified persistent volume claim template to mount a persistent volume for the message buffer.",
  ).nullish(),
});

const CertManagerPrivateKey = z.looseObject({
  "algorithm": z.string().describe("algorithm for private key.").nullish(),
  "rotationPolicy": z.string().describe("cert-manager rotationPolicy.")
    .nullish(),
  "size": z.number().int().describe("size of private key.").nullish(),
});

const CertManagerCertOptions = z.looseObject({
  "duration": z.string().describe("Duration of CA cert.").nullish(),
  "privateKey": CertManagerPrivateKey.describe("Cert Manager private key.")
    .nullish(),
  "renewBefore": z.string().describe("Renew before time of CA cert.").nullish(),
});

const BrokerProperties = z.looseObject({
  "authImage": ContainerImage.describe(
    "The details of Authentication Docker Image.",
  ).nullish(),
  "brokerImage": ContainerImage.describe("The details of Broker Docker Image.")
    .nullish(),
  "brokerNodeTolerations": NodeTolerations.describe(
    "The details of Node Tolerations for Broker Pods.",
  ).nullish(),
  "cardinality": Cardinality.describe("The cardinality details of the broker.")
    .nullish(),
  "diagnostics": BrokerDiagnostics.describe(
    "The diagnostic details of the broker deployment.",
  ).nullish(),
  "diskBackedMessageBufferSettings": DiskBackedMessageBufferSettings.describe(
    "The settings of the disk-backed message buffer.",
  ).nullish(),
  "encryptInternalTraffic": z.boolean().describe(
    "The setting to enable or disable encryption of internal Traffic.",
  ).nullish(),
  "healthManagerImage": ContainerImage.describe(
    "The details of Health Manager Docker Image.",
  ).nullish(),
  "healthManagerNodeTolerations": NodeTolerations.describe(
    "The details of Node Tolerations for Health Manager Pods.",
  ).nullish(),
  "internalCerts": CertManagerCertOptions.describe(
    "Details of the internal CA cert that will be used to secure communication between pods.",
  ).nullish(),
  "memoryProfile": z.string().describe("Memory profile of broker.").nullish(),
  "mode": z.string().describe("The Running Mode of the Broker Deployment.")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ broker resource").nullish(),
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
  "properties": BrokerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BrokerPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "name": z.string().describe(
    "Name of the mq-broker (path parameter brokerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "authImage": ContainerImageInput.describe(
      "The details of Authentication Docker Image.",
    ).nullish(),
    "brokerImage": ContainerImageInput.describe(
      "The details of Broker Docker Image.",
    ).nullish(),
    "brokerNodeTolerations": NodeTolerationsInput.describe(
      "The details of Node Tolerations for Broker Pods.",
    ).nullish(),
    "cardinality": CardinalityInput.describe(
      "The cardinality details of the broker.",
    ).nullish(),
    "diagnostics": BrokerDiagnosticsInput.describe(
      "The diagnostic details of the broker deployment.",
    ).nullish(),
    "diskBackedMessageBufferSettings": DiskBackedMessageBufferSettingsInput
      .describe("The settings of the disk-backed message buffer.").nullish(),
    "encryptInternalTraffic": z.boolean().describe(
      "The setting to enable or disable encryption of internal Traffic.",
    ).nullish(),
    "healthManagerImage": ContainerImageInput.describe(
      "The details of Health Manager Docker Image.",
    ).nullish(),
    "healthManagerNodeTolerations": NodeTolerationsInput.describe(
      "The details of Node Tolerations for Health Manager Pods.",
    ).nullish(),
    "internalCerts": CertManagerCertOptionsInput.describe(
      "Details of the internal CA cert that will be used to secure communication between pods.",
    ).nullish(),
    "memoryProfile": z.string().describe(
      "Memory profile of broker. Known values: tiny, low, medium, high.",
    ).nullish(),
    "mode": z.string().describe(
      "The Running Mode of the Broker Deployment. Known values: auto, distributed.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/broker. Registered at `@swamp/azure/iotoperationsmq/mq-broker`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-broker",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.IoTOperationsMQ/mq/broker as last read from Azure",
      schema: BrokerResource,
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
      description: "A mq-broker found by list, named from its ARM ID",
      schema: BrokerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-broker, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BrokerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-broker is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BrokerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BrokerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-broker resources; each is stored as an item named from its ARM ID. Operations: listByMqResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMqResource"]).default("listByMqResource")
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
