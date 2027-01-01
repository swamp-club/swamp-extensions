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

// Auto-generated extension model for @swamp/azure/iotoperations/instance-broker
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperations/instances/brokers.
 *
 * Instance broker resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperations",
    "resourceType": "instances/brokers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperations/instances/{instanceName}/brokers/{brokerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "instanceName",
      "brokerName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-11-01-preview",
      "2026-10-01",
      "2026-07-01",
      "2026-03-01",
      "2025-10-01",
      "2025-07-01-preview",
      "2025-04-01",
      "2024-11-01",
      "2024-09-15-preview",
      "2024-08-15-preview",
      "2024-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.maxSessionExpirySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.maxMessageExpirySeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.maxPacketSizeBytes",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.subscriberQueueLimit",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.subscriberQueueLimit.length",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.subscriberQueueLimit.strategy",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.maxReceiveMaximum",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.clients.maxKeepAliveSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.encryptInternalTraffic",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts.duration",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts.renewBefore",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts.privateKey",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts.privateKey.algorithm",
        "2024-11-01",
        null,
      ],
      [
        "properties.advanced.internalCerts.privateKey.rotationPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.backendChain",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.backendChain.partitions",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.backendChain.redundancyFactor",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.backendChain.workers",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.frontend",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.frontend.replicas",
        "2024-11-01",
        null,
      ],
      [
        "properties.cardinality.frontend.workers",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.logs",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.logs.level",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.metrics",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.metrics.prometheusPort",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.selfCheck",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.selfCheck.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.selfCheck.intervalSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.selfCheck.timeoutSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.cacheSizeMegabytes",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.selfTracing",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.selfTracing.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.selfTracing.intervalSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.diagnostics.traces.spanChannelCapacity",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.maxSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.volumeName",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.volumeMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.storageClassName",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.accessModes",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSource",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSource.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSource.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSource.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSourceRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSourceRef.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSourceRef.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSourceRef.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.dataSourceRef.namespace",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.resources",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.resources.limits",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.resources.requests",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.resources.claims",
        "2025-10-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.resources.claims[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector.matchExpressions",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector.matchExpressions[].key",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector.matchExpressions[].operator",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector.matchExpressions[].values",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.ephemeralVolumeClaimSpec.selector.matchLabels",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.volumeName",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.volumeMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.storageClassName",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.accessModes",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSource",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSource.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSource.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSource.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSourceRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSourceRef.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSourceRef.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSourceRef.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.dataSourceRef.namespace",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.resources",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.resources.limits",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.resources.requests",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.resources.claims",
        "2025-10-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.resources.claims[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector.matchExpressions",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector.matchExpressions[].key",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector.matchExpressions[].operator",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector.matchExpressions[].values",
        "2024-11-01",
        null,
      ],
      [
        "properties.diskBackedMessageBuffer.persistentVolumeClaimSpec.selector.matchLabels",
        "2024-11-01",
        null,
      ],
      [
        "properties.generateResourceLimits",
        "2024-11-01",
        null,
      ],
      [
        "properties.generateResourceLimits.cpu",
        "2024-11-01",
        null,
      ],
      [
        "properties.highPriorityMessagesBackpressureHandling",
        "2026-07-01",
        null,
      ],
      [
        "properties.memoryProfile",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence",
        "2025-10-01",
        null,
      ],
      [
        "properties.persistence.dynamicSettings",
        "2024-11-01",
        "2025-10-01",
      ],
      [
        "properties.persistence.dynamicSettings.userPropertyKey",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.dynamicSettings.userPropertyValue",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.maxSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.volumeName",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.volumeMode",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.storageClassName",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.accessModes",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSource",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSource.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSource.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSource.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSourceRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSourceRef.apiGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSourceRef.kind",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSourceRef.name",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.dataSourceRef.namespace",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.resources",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.resources.limits",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.resources.requests",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.resources.claims",
        "2025-10-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.resources.claims[].name",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector.matchExpressions",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector.matchExpressions[].key",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector.matchExpressions[].operator",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector.matchExpressions[].values",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.persistentVolumeClaimSpec.selector.matchLabels",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.retain",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.retain.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.stateStore",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.stateStore.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.subscriberQueue",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.subscriberQueue.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.encryption",
        "2024-11-01",
        null,
      ],
      [
        "properties.persistence.encryption.mode",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-11-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubscriberQueueLimitInput = z.object({
  "length": z.number().int().describe(
    "The maximum length of the queue before messages start getting dropped.",
  ).nullish(),
  "strategy": z.string().describe(
    "The strategy to use for dropping messages from the queue. Known values: None, DropOldest.",
  ).nullish(),
});

const ClientConfigInput = z.object({
  "maxSessionExpirySeconds": z.number().int().describe(
    "Upper bound of Session Expiry Interval, in seconds.",
  ).nullish(),
  "maxMessageExpirySeconds": z.number().int().describe(
    "Upper bound of Message Expiry Interval, in seconds.",
  ).nullish(),
  "maxPacketSizeBytes": z.number().int().describe(
    "Max message size for a packet in Bytes.",
  ).nullish(),
  "subscriberQueueLimit": SubscriberQueueLimitInput.describe(
    "The limit on the number of queued messages for a subscriber.",
  ).nullish(),
  "maxReceiveMaximum": z.number().int().describe(
    "Upper bound of Receive Maximum that a client can request in the CONNECT packet.",
  ).nullish(),
  "maxKeepAliveSeconds": z.number().int().describe(
    "Upper bound of a client's Keep Alive, in seconds.",
  ).nullish(),
});

const CertManagerPrivateKeyInput = z.object({
  "algorithm": z.string().describe(
    "algorithm for private key. Known values: Ec256, Ec384, Ec521, Ed25519, Rsa2048, Rsa4096, Rsa8192.",
  ),
  "rotationPolicy": z.string().describe(
    "cert-manager private key rotationPolicy. Known values: Always, Never.",
  ),
});

const CertManagerCertOptionsInput = z.object({
  "duration": z.string().describe(
    "Lifetime of certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ),
  "renewBefore": z.string().describe(
    "When to begin renewing certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ),
  "privateKey": CertManagerPrivateKeyInput.describe(
    "Configuration of certificate private key.",
  ),
});

const AdvancedSettingsInput = z.object({
  "clients": ClientConfigInput.describe(
    "Configurations related to All Clients.",
  ).nullish(),
  "encryptInternalTraffic": z.string().describe(
    "The setting to enable or disable encryption of internal Traffic. Known values: Enabled, Disabled.",
  ).nullish(),
  "internalCerts": CertManagerCertOptionsInput.describe(
    "Certificate rotation and private key configuration.",
  ).nullish(),
});

const BackendChainInput = z.object({
  "partitions": z.number().int().describe(
    "The desired number of physical backend partitions.",
  ),
  "redundancyFactor": z.number().int().describe(
    "The desired numbers of backend replicas (pods) in a physical partition.",
  ),
  "workers": z.number().int().describe(
    "Number of logical backend workers per replica (pod).",
  ).nullish(),
});

const FrontendInput = z.object({
  "replicas": z.number().int().describe(
    "The desired number of frontend instances (pods).",
  ),
  "workers": z.number().int().describe(
    "Number of logical frontend workers per instance (pod).",
  ).nullish(),
});

const CardinalityInput = z.object({
  "backendChain": BackendChainInput.describe(
    "The backend broker desired properties",
  ),
  "frontend": FrontendInput.describe("The frontend desired properties"),
});

const DiagnosticsLogsInput = z.object({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const MetricsInput = z.object({
  "prometheusPort": z.number().int().describe(
    "The prometheus port to expose the metrics.",
  ).nullish(),
});

const SelfCheckInput = z.object({
  "mode": z.string().describe(
    "The toggle to enable/disable self check. Known values: Enabled, Disabled.",
  ).nullish(),
  "intervalSeconds": z.number().int().describe("The self check interval.")
    .nullish(),
  "timeoutSeconds": z.number().int().describe("The timeout for self check.")
    .nullish(),
});

const SelfTracingInput = z.object({
  "mode": z.string().describe(
    "The toggle to enable/disable self tracing. Known values: Enabled, Disabled.",
  ).nullish(),
  "intervalSeconds": z.number().int().describe("The self tracing interval.")
    .nullish(),
});

const TracesInput = z.object({
  "mode": z.string().describe(
    "The toggle to enable/disable traces. Known values: Enabled, Disabled.",
  ).nullish(),
  "cacheSizeMegabytes": z.number().int().describe(
    "The cache size in megabytes.",
  ).nullish(),
  "selfTracing": SelfTracingInput.describe("The self tracing properties.")
    .nullish(),
  "spanChannelCapacity": z.number().int().describe("The span channel capacity.")
    .nullish(),
});

const BrokerDiagnosticsInput = z.object({
  "logs": DiagnosticsLogsInput.describe(
    "Diagnostic log settings for the resource.",
  ).nullish(),
  "metrics": MetricsInput.describe("The metrics settings for the resource.")
    .nullish(),
  "selfCheck": SelfCheckInput.describe("The self check properties.").nullish(),
  "traces": TracesInput.describe("The trace properties.").nullish(),
});

const LocalKubernetesReferenceInput = z.object({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced"),
  "name": z.string().describe("Name is the name of resource being referenced"),
});

const KubernetesReferenceInput = z.object({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced"),
  "name": z.string().describe("Name is the name of resource being referenced"),
  "namespace": z.string().describe(
    "Namespace is the namespace of the resource being referenced. This field is required when the resource has a namespace.",
  ).nullish(),
});

const VolumeClaimResourceRequirementsClaimsInput = z.object({
  "name": z.string().describe(
    "Name of the resource. This must match the name of a resource in spec.resourceClaims.",
  ),
});

const VolumeClaimResourceRequirementsInput = z.object({
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "claims": z.array(VolumeClaimResourceRequirementsClaimsInput).describe(
    "Claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis is an alpha field and requires enabling the DynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
  ).nullish(),
});

const VolumeClaimSpecSelectorMatchExpressionsInput = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist. Known values: In, NotIn, Exists, DoesNotExist.",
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
  "volumeName": z.string().describe(
    "VolumeName is the binding reference to the PersistentVolume backing this claim.",
  ).nullish(),
  "volumeMode": z.string().describe(
    "volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec. This is a beta feature.",
  ).nullish(),
  "storageClassName": z.string().describe(
    "Name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "AccessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1",
  ).nullish(),
  "dataSource": LocalKubernetesReferenceInput.describe(
    "This field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. If the AnyVolumeDataSource feature gate is enabled, this field will always have the same contents as the DataSourceRef field.",
  ).nullish(),
  "dataSourceRef": KubernetesReferenceInput.describe(
    "Specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any local object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the DataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, both fields (DataSource and DataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. There are two important differences between DataSource and DataSourceRef: * While DataSource only allows two specific types of objects, DataSourceRef allows any non-core object, as well as PersistentVolumeClaim objects. * While DataSource ignores disallowed values (dropping them), DataSourceRef preserves all values, and generates an error if a disallowed value is specified. (Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.",
  ).nullish(),
  "resources": VolumeClaimResourceRequirementsInput.describe(
    "Resources represents the minimum resources the volume should have. If RecoverVolumeExpansionFailure feature is enabled users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources",
  ).nullish(),
  "selector": VolumeClaimSpecSelectorInput.describe(
    "A label query over volumes to consider for binding.",
  ).nullish(),
});

const DiskBackedMessageBufferInput = z.object({
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using one of ephemeralVolumeClaimSpec or persistentVolumeClaimSpec, then this size is used as the request and limit sizes of that template. If neither ephemeralVolumeClaimSpec nor persistentVolumeClaimSpec are specified, then an emptyDir volume is mounted with this size as its limit. See <https://kubernetes.io/docs/concepts/storage/volumes/#emptydir> for details.",
  ),
  "ephemeralVolumeClaimSpec": VolumeClaimSpecInput.describe(
    'Use the specified persistent volume claim template to mount a "generic ephemeral volume" for the message buffer. See <https://kubernetes.io/docs/concepts/storage/ephemeral-volumes/#generic-ephemeral-volumes> for details.',
  ).nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpecInput.describe(
    "Use the specified persistent volume claim template to mount a persistent volume for the message buffer.",
  ).nullish(),
});

const GenerateResourceLimitsInput = z.object({
  "cpu": z.string().describe(
    "The toggle to enable/disable cpu resource limits. Known values: Enabled, Disabled.",
  ).nullish(),
});

const BrokerPersistenceDynamicSettingsInput = z.object({
  "userPropertyKey": z.string().describe(
    "The user property key to enable persistence.",
  ),
  "userPropertyValue": z.string().describe(
    "The user property value to enable persistence.",
  ),
});

const BrokerRetainMessagesPolicyInput = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all retain messages, 'None' to not persist any, 'Custom' to persist only the specified topics. Known values: All, None, Custom.",
  ),
});

const BrokerStateStorePolicyInput = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all keys, 'None' to not persist any, 'Custom' to persist only the specified keys. Known values: All, None, Custom.",
  ),
});

const BrokerSubscriberQueuePolicyInput = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all subscriber queues, 'None' to not persist any, 'Custom' to persist only the specified queues. Known values: All, None, Custom.",
  ),
});

const BrokerPersistenceEncryptionInput = z.object({
  "mode": z.string().describe(
    "Determines if encryption is enabled. Known values: Enabled, Disabled.",
  ),
});

const BrokerPersistenceInput = z.object({
  "dynamicSettings": BrokerPersistenceDynamicSettingsInput.describe(
    "Client sets the specified user property key/value in the CONNECT/SUBSCRIBE/PUBLISH. \nOptionally, if the customer specifies a configurable user property, it will work to enable persistence dynamically. The default user property key is 'aio-persistence' and value 'true'.",
  ).nullish(),
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using persistentVolumeClaimSpec Then this size is used as the request and limit sizes of that template. If a PVC template isn't specified Then local-path provisioner is requested with this size limit. Required. Set at create; cannot change.",
  ),
  "persistentVolumeClaimSpec": VolumeClaimSpecInput.describe(
    "Use the specified persistent volume claim template to mount a persistent volume. Same object as in diskBackedMessageBuffer, but with a limitation that access modes field must be set to `ReadWriteOncePod`.\n\nIf unset, a default PVC with default properties will be used. Among other things this PVC will use the cluster default storage class, which may or may not be using a local path provisioner. User is opting in to sub-optimal behavior if they leave this unset or set it without the storage class field, and their cluster default is not a local path class. Set at create; cannot change.",
  ).nullish(),
  "retain": BrokerRetainMessagesPolicyInput.describe(
    "Controls which topic's retained messages should be persisted to disk.",
  ).nullish(),
  "stateStore": BrokerStateStorePolicyInput.describe(
    "Controls which keys should be persisted to disk for the state store.",
  ).nullish(),
  "subscriberQueue": BrokerSubscriberQueuePolicyInput.describe(
    "Controls which subscriber message queues should be persisted to disk. Important: to facilitate reconnection, session state metadata are ALWAYS written to disk if any persistence setting is specified, even if this section isn't set.",
  ).nullish(),
  "encryption": BrokerPersistenceEncryptionInput.describe(
    "Controls settings related to encryption of the persistence database. Optional, defaults to enabling encryption.",
  ).nullish(),
});

const BrokerPropertiesInput = z.object({
  "advanced": AdvancedSettingsInput.describe(
    "Advanced settings of Broker. Set at create; cannot change.",
  ).nullish(),
  "cardinality": CardinalityInput.describe(
    "The cardinality details of the broker. Set at create; cannot change.",
  ).nullish(),
  "diagnostics": BrokerDiagnosticsInput.describe(
    "Spec defines the desired identities of Broker diagnostics settings.",
  ).nullish(),
  "diskBackedMessageBuffer": DiskBackedMessageBufferInput.describe(
    "Settings of Disk Backed Message Buffer. Set at create; cannot change.",
  ).nullish(),
  "generateResourceLimits": GenerateResourceLimitsInput.describe(
    "This setting controls whether Kubernetes CPU resource limits are requested. Increasing the number of replicas or workers proportionally increases the amount of CPU resources requested. If this setting is enabled and there are insufficient CPU resources, an error will be emitted. Set at create; cannot change.",
  ).nullish(),
  "highPriorityMessagesBackpressureHandling": z.string().describe(
    '  Handling of high-priority messages in the event that regular-priority messages are being backpressured.\n\n  When set to "Accept", the broker continues to accept high-priority messages even while regular-priority messages are rejected due to backpressure.\n\n  When set to "Reject", backpressure also affects high-priority messages.\n\n  Defaults to "Accept". Known values: Accept, Reject.',
  ).nullish(),
  "memoryProfile": z.string().describe(
    "Memory profile of Broker. Known values: Tiny, Low, Medium, High. Set at create; cannot change.",
  ).nullish(),
  "persistence": BrokerPersistenceInput.describe(
    "The persistence settings of the Broker.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const SubscriberQueueLimitCreate: z.ZodType = z.object({
  "length": z.number().int().nullish(),
  "strategy": z.string().nullish(),
});

const ClientConfigCreate: z.ZodType = z.object({
  "maxSessionExpirySeconds": z.number().int().nullish(),
  "maxMessageExpirySeconds": z.number().int().nullish(),
  "maxPacketSizeBytes": z.number().int().nullish(),
  "subscriberQueueLimit": SubscriberQueueLimitCreate.nullish(),
  "maxReceiveMaximum": z.number().int().nullish(),
  "maxKeepAliveSeconds": z.number().int().nullish(),
});

const CertManagerPrivateKeyCreate: z.ZodType = z.object({
  "algorithm": z.string().nullish(),
  "rotationPolicy": z.string().nullish(),
});

const CertManagerCertOptionsCreate: z.ZodType = z.object({
  "duration": z.string().nullish(),
  "renewBefore": z.string().nullish(),
  "privateKey": CertManagerPrivateKeyCreate.nullish(),
});

const AdvancedSettingsCreate: z.ZodType = z.object({
  "clients": ClientConfigCreate.nullish(),
  "encryptInternalTraffic": z.string().nullish(),
  "internalCerts": CertManagerCertOptionsCreate.nullish(),
});

const BackendChainCreate: z.ZodType = z.object({
  "partitions": z.number().int().nullish(),
  "redundancyFactor": z.number().int().nullish(),
  "workers": z.number().int().nullish(),
});

const FrontendCreate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "workers": z.number().int().nullish(),
});

const CardinalityCreate: z.ZodType = z.object({
  "backendChain": BackendChainCreate.nullish(),
  "frontend": FrontendCreate.nullish(),
});

const DiagnosticsLogsCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
});

const MetricsCreate: z.ZodType = z.object({
  "prometheusPort": z.number().int().nullish(),
});

const SelfCheckCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "intervalSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
});

const SelfTracingCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "intervalSeconds": z.number().int().nullish(),
});

const TracesCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "cacheSizeMegabytes": z.number().int().nullish(),
  "selfTracing": SelfTracingCreate.nullish(),
  "spanChannelCapacity": z.number().int().nullish(),
});

const BrokerDiagnosticsCreate: z.ZodType = z.object({
  "logs": DiagnosticsLogsCreate.nullish(),
  "metrics": MetricsCreate.nullish(),
  "selfCheck": SelfCheckCreate.nullish(),
  "traces": TracesCreate.nullish(),
});

const LocalKubernetesReferenceCreate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
});

const KubernetesReferenceCreate: z.ZodType = z.object({
  "apiGroup": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
});

const VolumeClaimResourceRequirementsClaimsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const VolumeClaimResourceRequirementsCreate: z.ZodType = z.object({
  "limits": z.record(z.string(), z.string().nullable()).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).nullish(),
  "claims": z.array(VolumeClaimResourceRequirementsClaimsCreate).nullish(),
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
  "volumeName": z.string().nullish(),
  "volumeMode": z.string().nullish(),
  "storageClassName": z.string().nullish(),
  "accessModes": z.array(z.string()).nullish(),
  "dataSource": LocalKubernetesReferenceCreate.nullish(),
  "dataSourceRef": KubernetesReferenceCreate.nullish(),
  "resources": VolumeClaimResourceRequirementsCreate.nullish(),
  "selector": VolumeClaimSpecSelectorCreate.nullish(),
});

const DiskBackedMessageBufferCreate: z.ZodType = z.object({
  "maxSize": z.string().nullish(),
  "ephemeralVolumeClaimSpec": VolumeClaimSpecCreate.nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpecCreate.nullish(),
});

const GenerateResourceLimitsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
});

const BrokerPersistenceDynamicSettingsCreate: z.ZodType = z.object({
  "userPropertyKey": z.string().nullish(),
  "userPropertyValue": z.string().nullish(),
});

const BrokerRetainMessagesDynamicCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const BrokerRetainMessagesSettingsCreate: z.ZodType = z.object({
  "topics": z.array(z.string()).nullish(),
  "dynamic": BrokerRetainMessagesDynamicCreate.nullish(),
});

const BrokerRetainMessagesCustomPolicyCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "retainSettings": BrokerRetainMessagesSettingsCreate.nullish(),
});

const BrokerRetainMessagesPolicyCreate: z.ZodType = z.union([
  BrokerRetainMessagesCustomPolicyCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const BrokerStateStorePolicyResourcesCreate: z.ZodType = z.object({
  "keyType": z.string().nullish(),
  "keys": z.array(z.string()).nullish(),
});

const BrokerStateStoreDynamicCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const BrokerStateStorePolicySettingsCreate: z.ZodType = z.object({
  "stateStoreResources": z.array(BrokerStateStorePolicyResourcesCreate)
    .nullish(),
  "dynamic": BrokerStateStoreDynamicCreate.nullish(),
});

const BrokerStateStoreCustomPolicyCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "stateStoreSettings": BrokerStateStorePolicySettingsCreate.nullish(),
});

const BrokerStateStorePolicyCreate: z.ZodType = z.union([
  BrokerStateStoreCustomPolicyCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const BrokerSubscriberQueueDynamicCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const BrokerSubscriberQueueCustomPolicySettingsCreate: z.ZodType = z.object({
  "subscriberClientIds": z.array(z.string()).nullish(),
  "dynamic": BrokerSubscriberQueueDynamicCreate.nullish(),
  "topics": z.array(z.string()).nullish(),
});

const BrokerSubscriberQueueCustomPolicyCreate: z.ZodType = z.object({
  "mode": z.literal("Custom"),
  "subscriberQueueSettings": BrokerSubscriberQueueCustomPolicySettingsCreate
    .nullish(),
});

const BrokerSubscriberQueuePolicyCreate: z.ZodType = z.union([
  BrokerSubscriberQueueCustomPolicyCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const BrokerPersistenceEncryptionCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const BrokerPersistenceCreate: z.ZodType = z.object({
  "dynamicSettings": BrokerPersistenceDynamicSettingsCreate.nullish(),
  "maxSize": z.string().nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpecCreate.nullish(),
  "retain": BrokerRetainMessagesPolicyCreate.nullish(),
  "stateStore": BrokerStateStorePolicyCreate.nullish(),
  "subscriberQueue": BrokerSubscriberQueuePolicyCreate.nullish(),
  "encryption": BrokerPersistenceEncryptionCreate.nullish(),
});

const BrokerPropertiesCreate: z.ZodType = z.object({
  "advanced": AdvancedSettingsCreate.nullish(),
  "cardinality": CardinalityCreate.nullish(),
  "diagnostics": BrokerDiagnosticsCreate.nullish(),
  "diskBackedMessageBuffer": DiskBackedMessageBufferCreate.nullish(),
  "generateResourceLimits": GenerateResourceLimitsCreate.nullish(),
  "highPriorityMessagesBackpressureHandling": z.string().nullish(),
  "memoryProfile": z.string().nullish(),
  "persistence": BrokerPersistenceCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const SubscriberQueueLimit = z.looseObject({
  "length": z.number().int().describe(
    "The maximum length of the queue before messages start getting dropped.",
  ).nullish(),
  "strategy": z.string().describe(
    "The strategy to use for dropping messages from the queue.",
  ).nullish(),
});

const ClientConfig = z.looseObject({
  "maxSessionExpirySeconds": z.number().int().describe(
    "Upper bound of Session Expiry Interval, in seconds.",
  ).nullish(),
  "maxMessageExpirySeconds": z.number().int().describe(
    "Upper bound of Message Expiry Interval, in seconds.",
  ).nullish(),
  "maxPacketSizeBytes": z.number().int().describe(
    "Max message size for a packet in Bytes.",
  ).nullish(),
  "subscriberQueueLimit": SubscriberQueueLimit.describe(
    "The limit on the number of queued messages for a subscriber.",
  ).nullish(),
  "maxReceiveMaximum": z.number().int().describe(
    "Upper bound of Receive Maximum that a client can request in the CONNECT packet.",
  ).nullish(),
  "maxKeepAliveSeconds": z.number().int().describe(
    "Upper bound of a client's Keep Alive, in seconds.",
  ).nullish(),
});

const CertManagerPrivateKey = z.looseObject({
  "algorithm": z.string().describe("algorithm for private key.").nullish(),
  "rotationPolicy": z.string().describe(
    "cert-manager private key rotationPolicy.",
  ).nullish(),
});

const CertManagerCertOptions = z.looseObject({
  "duration": z.string().describe(
    "Lifetime of certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "renewBefore": z.string().describe(
    "When to begin renewing certificate. Must be specified using a Go time.Duration format (h|m|s). E.g. 240h for 240 hours and 45m for 45 minutes.",
  ).nullish(),
  "privateKey": CertManagerPrivateKey.describe(
    "Configuration of certificate private key.",
  ).nullish(),
});

const AdvancedSettings = z.looseObject({
  "clients": ClientConfig.describe("Configurations related to All Clients.")
    .nullish(),
  "encryptInternalTraffic": z.string().describe(
    "The setting to enable or disable encryption of internal Traffic.",
  ).nullish(),
  "internalCerts": CertManagerCertOptions.describe(
    "Certificate rotation and private key configuration.",
  ).nullish(),
});

const BackendChain = z.looseObject({
  "partitions": z.number().int().describe(
    "The desired number of physical backend partitions.",
  ).nullish(),
  "redundancyFactor": z.number().int().describe(
    "The desired numbers of backend replicas (pods) in a physical partition.",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical backend workers per replica (pod).",
  ).nullish(),
});

const Frontend = z.looseObject({
  "replicas": z.number().int().describe(
    "The desired number of frontend instances (pods).",
  ).nullish(),
  "workers": z.number().int().describe(
    "Number of logical frontend workers per instance (pod).",
  ).nullish(),
});

const Cardinality = z.looseObject({
  "backendChain": BackendChain.describe("The backend broker desired properties")
    .nullish(),
  "frontend": Frontend.describe("The frontend desired properties").nullish(),
});

const DiagnosticsLogs = z.looseObject({
  "level": z.string().describe(
    "The log level. Examples - 'debug', 'info', 'warn', 'error', 'trace'.",
  ).nullish(),
});

const Metrics = z.looseObject({
  "prometheusPort": z.number().int().describe(
    "The prometheus port to expose the metrics.",
  ).nullish(),
});

const SelfCheck = z.looseObject({
  "mode": z.string().describe("The toggle to enable/disable self check.")
    .nullish(),
  "intervalSeconds": z.number().int().describe("The self check interval.")
    .nullish(),
  "timeoutSeconds": z.number().int().describe("The timeout for self check.")
    .nullish(),
});

const SelfTracing = z.looseObject({
  "mode": z.string().describe("The toggle to enable/disable self tracing.")
    .nullish(),
  "intervalSeconds": z.number().int().describe("The self tracing interval.")
    .nullish(),
});

const Traces = z.looseObject({
  "mode": z.string().describe("The toggle to enable/disable traces.").nullish(),
  "cacheSizeMegabytes": z.number().int().describe(
    "The cache size in megabytes.",
  ).nullish(),
  "selfTracing": SelfTracing.describe("The self tracing properties.").nullish(),
  "spanChannelCapacity": z.number().int().describe("The span channel capacity.")
    .nullish(),
});

const BrokerDiagnostics = z.looseObject({
  "logs": DiagnosticsLogs.describe("Diagnostic log settings for the resource.")
    .nullish(),
  "metrics": Metrics.describe("The metrics settings for the resource.")
    .nullish(),
  "selfCheck": SelfCheck.describe("The self check properties.").nullish(),
  "traces": Traces.describe("The trace properties.").nullish(),
});

const LocalKubernetesReference = z.looseObject({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced")
    .nullish(),
  "name": z.string().describe("Name is the name of resource being referenced")
    .nullish(),
});

const KubernetesReference = z.looseObject({
  "apiGroup": z.string().describe(
    "APIGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.",
  ).nullish(),
  "kind": z.string().describe("Kind is the type of resource being referenced")
    .nullish(),
  "name": z.string().describe("Name is the name of resource being referenced")
    .nullish(),
  "namespace": z.string().describe(
    "Namespace is the namespace of the resource being referenced. This field is required when the resource has a namespace.",
  ).nullish(),
});

const VolumeClaimResourceRequirementsClaims = z.looseObject({
  "name": z.string().describe(
    "Name of the resource. This must match the name of a resource in spec.resourceClaims.",
  ).nullish(),
});

const VolumeClaimResourceRequirements = z.looseObject({
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",
  ).nullish(),
  "claims": z.array(VolumeClaimResourceRequirementsClaims).describe(
    "Claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis is an alpha field and requires enabling the DynamicResourceAllocation feature gate.\n\nThis field is immutable. It can only be set for containers.",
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
  "volumeName": z.string().describe(
    "VolumeName is the binding reference to the PersistentVolume backing this claim.",
  ).nullish(),
  "volumeMode": z.string().describe(
    "volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec. This is a beta feature.",
  ).nullish(),
  "storageClassName": z.string().describe(
    "Name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "AccessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1",
  ).nullish(),
  "dataSource": LocalKubernetesReference.describe(
    "This field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. If the AnyVolumeDataSource feature gate is enabled, this field will always have the same contents as the DataSourceRef field.",
  ).nullish(),
  "dataSourceRef": KubernetesReference.describe(
    "Specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any local object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the DataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, both fields (DataSource and DataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. There are two important differences between DataSource and DataSourceRef: * While DataSource only allows two specific types of objects, DataSourceRef allows any non-core object, as well as PersistentVolumeClaim objects. * While DataSource ignores disallowed values (dropping them), DataSourceRef preserves all values, and generates an error if a disallowed value is specified. (Beta) Using this field requires the AnyVolumeDataSource feature gate to be enabled.",
  ).nullish(),
  "resources": VolumeClaimResourceRequirements.describe(
    "Resources represents the minimum resources the volume should have. If RecoverVolumeExpansionFailure feature is enabled users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources",
  ).nullish(),
  "selector": VolumeClaimSpecSelector.describe(
    "A label query over volumes to consider for binding.",
  ).nullish(),
});

const DiskBackedMessageBuffer = z.looseObject({
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using one of ephemeralVolumeClaimSpec or persistentVolumeClaimSpec, then this size is used as the request and limit sizes of that template. If neither ephemeralVolumeClaimSpec nor persistentVolumeClaimSpec are specified, then an emptyDir volume is mounted with this size as its limit. See <https://kubernetes.io/docs/concepts/storage/volumes/#emptydir> for details.",
  ).nullish(),
  "ephemeralVolumeClaimSpec": VolumeClaimSpec.describe(
    'Use the specified persistent volume claim template to mount a "generic ephemeral volume" for the message buffer. See <https://kubernetes.io/docs/concepts/storage/ephemeral-volumes/#generic-ephemeral-volumes> for details.',
  ).nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpec.describe(
    "Use the specified persistent volume claim template to mount a persistent volume for the message buffer.",
  ).nullish(),
});

const GenerateResourceLimits = z.looseObject({
  "cpu": z.string().describe(
    "The toggle to enable/disable cpu resource limits.",
  ).nullish(),
});

const BrokerPersistenceDynamicSettings = z.looseObject({
  "userPropertyKey": z.string().describe(
    "The user property key to enable persistence.",
  ).nullish(),
  "userPropertyValue": z.string().describe(
    "The user property value to enable persistence.",
  ).nullish(),
});

const BrokerRetainMessagesPolicy = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all retain messages, 'None' to not persist any, 'Custom' to persist only the specified topics.",
  ).nullish(),
});

const BrokerStateStorePolicy = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all keys, 'None' to not persist any, 'Custom' to persist only the specified keys.",
  ).nullish(),
});

const BrokerSubscriberQueuePolicy = z.looseObject({
  "mode": z.string().describe(
    "'All' to persist all subscriber queues, 'None' to not persist any, 'Custom' to persist only the specified queues.",
  ).nullish(),
});

const BrokerPersistenceEncryption = z.looseObject({
  "mode": z.string().describe("Determines if encryption is enabled.").nullish(),
});

const BrokerPersistence = z.looseObject({
  "dynamicSettings": BrokerPersistenceDynamicSettings.describe(
    "Client sets the specified user property key/value in the CONNECT/SUBSCRIBE/PUBLISH. \nOptionally, if the customer specifies a configurable user property, it will work to enable persistence dynamically. The default user property key is 'aio-persistence' and value 'true'.",
  ).nullish(),
  "maxSize": z.string().describe(
    "The max size of the message buffer on disk. If a PVC template is specified using persistentVolumeClaimSpec Then this size is used as the request and limit sizes of that template. If a PVC template isn't specified Then local-path provisioner is requested with this size limit. Required.",
  ).nullish(),
  "persistentVolumeClaimSpec": VolumeClaimSpec.describe(
    "Use the specified persistent volume claim template to mount a persistent volume. Same object as in diskBackedMessageBuffer, but with a limitation that access modes field must be set to `ReadWriteOncePod`.\n\nIf unset, a default PVC with default properties will be used. Among other things this PVC will use the cluster default storage class, which may or may not be using a local path provisioner. User is opting in to sub-optimal behavior if they leave this unset or set it without the storage class field, and their cluster default is not a local path class.",
  ).nullish(),
  "retain": BrokerRetainMessagesPolicy.describe(
    "Controls which topic's retained messages should be persisted to disk.",
  ).nullish(),
  "stateStore": BrokerStateStorePolicy.describe(
    "Controls which keys should be persisted to disk for the state store.",
  ).nullish(),
  "subscriberQueue": BrokerSubscriberQueuePolicy.describe(
    "Controls which subscriber message queues should be persisted to disk. Important: to facilitate reconnection, session state metadata are ALWAYS written to disk if any persistence setting is specified, even if this section isn't set.",
  ).nullish(),
  "encryption": BrokerPersistenceEncryption.describe(
    "Controls settings related to encryption of the persistence database. Optional, defaults to enabling encryption.",
  ).nullish(),
});

const ResourceHealthStatus = z.looseObject({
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

const BrokerStatus = z.looseObject({
  "healthState": ResourceHealthStatus.describe(
    "The health state of the Broker.",
  ).nullish(),
});

const BrokerProperties = z.looseObject({
  "advanced": AdvancedSettings.describe("Advanced settings of Broker.")
    .nullish(),
  "cardinality": Cardinality.describe("The cardinality details of the broker.")
    .nullish(),
  "diagnostics": BrokerDiagnostics.describe(
    "Spec defines the desired identities of Broker diagnostics settings.",
  ).nullish(),
  "diskBackedMessageBuffer": DiskBackedMessageBuffer.describe(
    "Settings of Disk Backed Message Buffer.",
  ).nullish(),
  "generateResourceLimits": GenerateResourceLimits.describe(
    "This setting controls whether Kubernetes CPU resource limits are requested. Increasing the number of replicas or workers proportionally increases the amount of CPU resources requested. If this setting is enabled and there are insufficient CPU resources, an error will be emitted.",
  ).nullish(),
  "highPriorityMessagesBackpressureHandling": z.string().describe(
    '  Handling of high-priority messages in the event that regular-priority messages are being backpressured.\n\n  When set to "Accept", the broker continues to accept high-priority messages even while regular-priority messages are rejected due to backpressure.\n\n  When set to "Reject", backpressure also affects high-priority messages.\n\n  Defaults to "Accept".',
  ).nullish(),
  "memoryProfile": z.string().describe("Memory profile of Broker.").nullish(),
  "persistence": BrokerPersistence.describe(
    "The persistence settings of the Broker.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "status": BrokerStatus.describe("The status for the broker.").nullish(),
  "healthState": z.string().describe("The health state of the resource.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const BrokerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of broker.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BrokerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Edge location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BrokerPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "instanceName": z.string().describe("Path parameter instanceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the instance-broker (path parameter brokerName).",
  ).optional(),
  "properties": BrokerPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Edge location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperations/instances/brokers. Registered at `@swamp/azure/iotoperations/instance-broker`. */
export const model = {
  type: "@swamp/azure/iotoperations/instance-broker",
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
        "Microsoft.IoTOperations/instances/brokers as last read from Azure",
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
      description: "A instance-broker found by list, named from its ARM ID",
      schema: BrokerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the instance-broker, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the instance-broker is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a BrokerResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List instance-broker resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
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
  },
};
