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

// Auto-generated extension model for @swamp/azure/monitor/pipeline-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/pipelineGroups.
 *
 * A pipeline group definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups/{pipelineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups/{pipelineGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups/{pipelineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups/{pipelineGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Monitor/pipelineGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "pipelineGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Monitor/pipelineGroups/{pipelineGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "pipelineGroupName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2023-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-01",
        null,
      ],
      [
        "tags",
        "2026-04-01",
        null,
      ],
      [
        "location",
        "2026-04-01",
        null,
      ],
      [
        "properties",
        "2026-04-01",
        null,
      ],
      [
        "properties.replicas",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].type",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].name",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].tlsConfiguration",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].syslog",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].syslog.endpoint",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].syslog.protocol",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.receivers[].syslog.allowedFormats",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].syslog.transportProtocol",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].syslog.allowSkipPriHeader",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].otlp",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].otlp.endpoint",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.receivers[].udp.endpoint",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.encoding",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.readQueueLength",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.sourceField",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.sourceField.fieldName",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.destinationField",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.destinationField.destination",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.destinationField.fieldName",
        "2026-04-01",
        null,
      ],
      [
        "properties.receivers[].udp.jsonArrayMapper.keys",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].type",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].name",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].batch",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].batch.batchSize",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].batch.timeout",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].transformLanguage",
        "2026-04-01",
        null,
      ],
      [
        "properties.processors[].transformLanguage.transformStatement",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].type",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].name",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.dataCollectionEndpointUrl",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.stream",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.dataCollectionRule",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.recordMap",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.recordMap[].from",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.recordMap[].to",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.resourceMap",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.resourceMap[].from",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.resourceMap[].to",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.scopeMap",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.scopeMap[].from",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.api.schema.scopeMap[].to",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.concurrency",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.concurrency.workerCount",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.concurrency.batchQueueSize",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.cache",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.cache.maxStorageUsage",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.cache.retentionPeriod",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.persistence",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.persistence.maxStorageUsage",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].azureMonitorWorkspaceLogs.persistence.retentionPeriod",
        "2026-04-01",
        null,
      ],
      [
        "properties.exporters[].tcp",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.exporters[].tcp.url",
        "2026-04-01",
        null,
      ],
      [
        "properties.service",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines[].name",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines[].type",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines[].receivers",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines[].processors",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.pipelines[].exporters",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.persistence",
        "2026-04-01",
        null,
      ],
      [
        "properties.service.persistence.persistentVolumeName",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.networkingConfigurations[].externalNetworkingMode",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].host",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].routes",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].routes[].receiver",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].routes[].port",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].routes[].path",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkingConfigurations[].routes[].subdomain",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.constraints",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.constraints[].capability",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.constraints[].operator",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.constraints[].values",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.distribution",
        "2026-04-01",
        null,
      ],
      [
        "properties.executionPlacement.distribution.maxInstancesPerHost",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].name",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].mode",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.certificate",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.certificate.type",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.certificate.location",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.certificate.subLocation",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.privateKey",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.privateKey.type",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.privateKey.location",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].tlsCertificate.privateKey.subLocation",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].clientCa",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].clientCa.type",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].clientCa.location",
        "2026-04-01",
        null,
      ],
      [
        "properties.tlsConfigurations[].clientCa.subLocation",
        "2026-04-01",
        null,
      ],
      [
        "extendedLocation",
        "2026-04-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2026-04-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SyslogReceiverInput = z.object({
  "endpoint": z.string().describe(
    "Syslog receiver endpoint definition. Example: 0.0.0.0:<port>.",
  ),
  "protocol": z.string().describe(
    "Protocol to parse syslog messages. Default rfc3164 Known values: rfc3164, rfc5424.",
  ).nullish(),
  "allowedFormats": z.array(z.string()).describe(
    "List of allowed message formats for syslog/CEF ingestion. Default 'all'.",
  ).nullish(),
  "transportProtocol": z.string().describe(
    "Transport protocol. Default tcp. Known values: tcp, udp.",
  ).nullish(),
  "allowSkipPriHeader": z.boolean().describe(
    "Configure the receiver to allow parsing of messages without the PRI header. Default false.",
  ).nullish(),
});

const OtlpReceiverInput = z.object({
  "endpoint": z.string().describe(
    "OTLP GRPC endpoint definition. Example: 0.0.0.0:<port>.",
  ),
});

const JsonMapperSourceFieldInput = z.object({
  "fieldName": z.string().describe(
    "Define a source field name from which the json array mapper will read the json array. Leaving this empty, means reading the body of the message itself.",
  ).nullish(),
});

const JsonMapperDestinationFieldInput = z.object({
  "destination": z.string().describe(
    "Define the destination's element. The element is the body or the attributes of the message, to which the json array mapper will write the output map. Known values: body, attributes.",
  ).nullish(),
  "fieldName": z.string().describe(
    "Define a destination field name under the given element. Leaving this empty, means the root of the element. In case element=attributes and fieldName is empty, the object's attributes themselves will contain the key value output pairs.",
  ).nullish(),
});

const JsonArrayMapperInput = z.object({
  "sourceField": JsonMapperSourceFieldInput.describe(
    "Define a source field from which a json array will be read and parsed to it's elements. The number of elements in the json array is expected to be the same as the length of keys.",
  ).nullish(),
  "destinationField": JsonMapperDestinationFieldInput.describe(
    "Define a destination field to which the parsed output will be written. The output is a map, it's keys is the given keys array and the matching values are the parsed json array elements.",
  ).nullish(),
  "keys": z.array(z.string()).describe(
    "Define the names of the keys in the resulting map. The input json array elements are mapped in order, one for every key.",
  ),
});

const UdpReceiverInput = z.object({
  "endpoint": z.string().describe(
    "TCP endpoint definition. Example: 0.0.0.0:<port>.",
  ),
  "encoding": z.string().describe(
    "The encoding of the stream being received. Known values: nop, utf-8, utf-16le, utf-16be, ascii, big5.",
  ).nullish(),
  "readQueueLength": z.number().int().describe("Max read queue length.")
    .nullish(),
  "jsonArrayMapper": JsonArrayMapperInput.describe(
    "Json array mapper - allows this udp receiver to parse a value from a given source field as a json array, match a key to each parsed value and output the key-value map to a given output field.",
  ).nullish(),
});

const ReceiverInput = z.object({
  "type": z.string().describe(
    "The type of receiver. Known values: Syslog, Ama, PipelineGroup, OTLP, UDP.",
  ),
  "name": z.string().describe("The name of receiver."),
  "tlsConfiguration": z.string().describe(
    "Reference to a named TLS configuration. If not specified, default TLS configuration is used.",
  ).nullish(),
  "syslog": SyslogReceiverInput.describe(
    "Syslog configurations. This field is mandatory for syslog type receivers.",
  ).nullish(),
  "otlp": OtlpReceiverInput.describe(
    "OTLP receiver configurations. This field is mandatory for OTLP receivers.",
  ).nullish(),
  "udp": UdpReceiverInput.describe(
    "UDP receiver configurations. This field is mandatory for UDP receivers.",
  ).nullish(),
});

const BatchProcessorInput = z.object({
  "batchSize": z.number().int().describe("Size of the batch.").nullish(),
  "timeout": z.number().int().describe("Timeout in milliseconds.").nullish(),
});

const TransformLanguageProcessorInput = z.object({
  "transformStatement": z.string().describe(
    "Transform statement to execute over the data passing through the processor.",
  ),
});

const ProcessorInput = z.object({
  "type": z.string().describe(
    "The type of processor. Known values: Batch, TransformLanguage, MicrosoftSyslog, MicrosoftCommonSecurityLog.",
  ),
  "name": z.string().describe("The name of processor."),
  "batch": BatchProcessorInput.describe("Batch processor configurations.")
    .nullish(),
  "transformLanguage": TransformLanguageProcessorInput.describe(
    "Transform language processor configurations.",
  ).nullish(),
});

const RecordMapInput = z.object({
  "from": z.string().describe("Record Map Key."),
  "to": z.string().describe("Record Map Value."),
});

const ResourceMapInput = z.object({
  "from": z.string().describe("Resource Map Key."),
  "to": z.string().describe("Resource Map Value."),
});

const ScopeMapInput = z.object({
  "from": z.string().describe("Scope Map Key."),
  "to": z.string().describe("Scope Map Value."),
});

const SchemaMapInput = z.object({
  "recordMap": z.array(RecordMapInput).describe("Record Map."),
  "resourceMap": z.array(ResourceMapInput).describe(
    "Resource Map captures information about the entity for which telemetry is recorded. For example, metrics exposed by a Kubernetes container can be linked to a resource that specifies the cluster, namespace, pod, and container name.Resource may capture an entire hierarchy of entity identification. It may describe the host in the cloud and specific container or an application running in the process.",
  ).nullish(),
  "scopeMap": z.array(ScopeMapInput).describe(
    "A scope map is a logical unit of the application code with which the emitted telemetry can be associated.",
  ).nullish(),
});

const AzureMonitorWorkspaceLogsApiConfigInput = z.object({
  "dataCollectionEndpointUrl": z.string().describe(
    "Data collection endpoint ingestion url.",
  ),
  "stream": z.string().describe(
    "Stream name in destination. Azure Monitor stream is related to the destination table.",
  ),
  "dataCollectionRule": z.string().describe(
    "Data Collection Rule (DCR) immutable id.",
  ),
  "schema": SchemaMapInput.describe("The schema mapping for incoming data."),
});

const ConcurrencyConfigurationInput = z.object({
  "workerCount": z.number().int().describe(
    "Number of parallel workers processing the log queues.",
  ).nullish(),
  "batchQueueSize": z.number().int().describe(
    "Size of the queue for log batches.",
  ).nullish(),
});

const CacheConfigurationInput = z.object({
  "maxStorageUsage": z.number().int().describe(
    "Max storage usage in megabytes.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe("Retention period in minutes.")
    .nullish(),
});

const ExporterPersistenceConfigurationInput = z.object({
  "maxStorageUsage": z.number().int().describe(
    "Max storage usage in gigabytes.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe("Retention period in minutes.")
    .nullish(),
});

const AzureMonitorWorkspaceLogsExporterInput = z.object({
  "api": AzureMonitorWorkspaceLogsApiConfigInput.describe(
    "API configurations for Azure Monitor workspace exporter.",
  ),
  "concurrency": ConcurrencyConfigurationInput.describe(
    "Concurrency configuration for the exporter.",
  ).nullish(),
  "cache": CacheConfigurationInput.describe("Cache configurations.").nullish(),
  "persistence": ExporterPersistenceConfigurationInput.describe(
    "Persistence options for the exporter.",
  ).nullish(),
});

const TcpExporterInput = z.object({
  "url": z.string().describe("TCP url to export."),
});

const ExporterInput = z.object({
  "type": z.string().describe(
    "The type of exporter. Known values: AzureMonitorWorkspaceLogs, PipelineGroup.",
  ),
  "name": z.string().describe("The name of exporter."),
  "azureMonitorWorkspaceLogs": AzureMonitorWorkspaceLogsExporterInput.describe(
    "Azure Monitor Workspace Logs specific configurations.",
  ).nullish(),
  "tcp": TcpExporterInput.describe(
    "TCP based exporter. Used for pipelineGroup exporter.",
  ).nullish(),
});

const PipelineInput = z.object({
  "name": z.string().describe("Name of the pipeline."),
  "type": z.string().describe("The type of pipeline Known values: Logs."),
  "receivers": z.array(z.string()).describe(
    "Reference to receivers configured for the pipeline.",
  ),
  "processors": z.array(z.string()).describe(
    "Reference to processors configured for the pipeline.",
  ).nullish(),
  "exporters": z.array(z.string()).describe(
    "Reference to exporters configured for the pipeline.",
  ),
});

const PersistenceConfigurationsInput = z.object({
  "persistentVolumeName": z.string().describe(
    "The name of the mounted persistent volume.",
  ),
});

const ServiceInput = z.object({
  "pipelines": z.array(PipelineInput).describe(
    "Pipelines belonging to a given pipeline group.",
  ),
  "persistence": PersistenceConfigurationsInput.describe(
    "Persistence options to all pipelines in the instance.",
  ).nullish(),
});

const NetworkingRouteInput = z.object({
  "receiver": z.string().describe(
    "The name of the previously defined receiver.",
  ),
  "port": z.number().int().describe(
    "The port that will be configured externally. If not specified, it will use the port from the receiver definition.",
  ).nullish(),
  "path": z.string().describe("Route path.").nullish(),
  "subdomain": z.string().describe("Route subdomain.").nullish(),
});

const NetworkingConfigurationInput = z.object({
  "externalNetworkingMode": z.string().describe(
    "External networking mode. Known values: LoadBalancerOnly.",
  ),
  "host": z.string().describe(
    "The address exposed on the cluster. Example: azuremonitorpipeline.contoso.com.",
  ).nullish(),
  "routes": z.array(NetworkingRouteInput).describe(
    "Networking routes configuration.",
  ),
});

const PlacementConstraintInput = z.object({
  "capability": z.string().describe(
    "The capability or attribute key used to match compute unit properties.",
  ),
  "operator": z.string().describe(
    "The match operator, e.g., In, NotIn, Exists, DoesNotExist. Known values: In, NotIn, Exists, DoesNotExist.",
  ),
  "values": z.array(z.string()).describe(
    "The values to match against. Not required for Exists/DoesNotExist.",
  ).nullish(),
});

const DistributionPolicyInput = z.object({
  "maxInstancesPerHost": z.number().int().describe(
    "Maximum number of instances allowed per compute unit (node/VM). If not specified, default scheduling applies.",
  ).nullish(),
});

const ExecutionPlacementInput = z.object({
  "constraints": z.array(PlacementConstraintInput).describe(
    "A list of placement constraints to guide where pipelineGroup instances should run.",
  ).nullish(),
  "distribution": DistributionPolicyInput.describe(
    "Distribution policy for spreading instances across compute units (nodes/VMs).",
  ).nullish(),
});

const CertificateSourceInput = z.object({
  "type": z.string().describe(
    "The type of certificate source. Known values: kubernetesSecret, kubernetesConfigMap.",
  ),
  "location": z.string().describe("Location of the certificate source."),
  "subLocation": z.string().describe(
    "Sub-location within the certificate source.",
  ),
});

const PrivateKeySourceInput = z.object({
  "type": z.string().describe(
    "The type of private key source. Only kubernetesSecret is supported for security reasons. Known values: kubernetesSecret.",
  ),
  "location": z.string().describe("Location of the private key source."),
  "subLocation": z.string().describe(
    "Sub-location within the private key source.",
  ),
});

const CertificateWithKeyInput = z.object({
  "certificate": CertificateSourceInput.describe(
    "Source configuration for the TLS certificate.",
  ),
  "privateKey": PrivateKeySourceInput.describe(
    "Source configuration for the private key. Private keys must be stored in Kubernetes secrets for security reasons.",
  ),
});

const TlsConfigurationInput = z.object({
  "name": z.string().describe("The name of the TLS configuration."),
  "mode": z.string().describe(
    "The TLS security mode for receivers using this configuration. Default is 'mutualTls'. Known values: disabled, serverOnly, mutualTls.",
  ).nullish(),
  "tlsCertificate": CertificateWithKeyInput.describe(
    "TLS certificate and its private key. If not specified, default TLS certificate is used.",
  ).nullish(),
  "clientCa": CertificateSourceInput.describe(
    "Certificate source configuration for the client CA certificate for validating client certificates. If not specified, default CA certificates are used.",
  ).nullish(),
});

const PipelineGroupPropertiesInput = z.object({
  "replicas": z.number().int().describe(
    "Defines the amount of replicas of the pipeline group instance.",
  ).nullish(),
  "receivers": z.array(ReceiverInput).describe(
    "The receivers specified for a pipeline group instance.",
  ),
  "processors": z.array(ProcessorInput).describe(
    "The processors specified for a pipeline group instance.",
  ),
  "exporters": z.array(ExporterInput).describe(
    "The exporters specified for a pipeline group instance.",
  ),
  "service": ServiceInput.describe(
    "The service section for a given pipeline group instance.",
  ),
  "networkingConfigurations": z.array(NetworkingConfigurationInput).describe(
    "Networking configurations for the pipeline group instance.",
  ).nullish(),
  "executionPlacement": ExecutionPlacementInput.describe(
    "Constraints for guiding the execution environment of the pipeline group.",
  ).nullish(),
  "tlsConfigurations": z.array(TlsConfigurationInput).describe(
    "TLS configurations for the pipeline group instance.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const SyslogReceiverCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "protocol": z.string().nullish(),
  "allowedFormats": z.array(z.string()).nullish(),
  "transportProtocol": z.string().nullish(),
  "allowSkipPriHeader": z.boolean().nullish(),
});

const OtlpReceiverCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
});

const JsonMapperSourceFieldCreate: z.ZodType = z.object({
  "fieldName": z.string().nullish(),
});

const JsonMapperDestinationFieldCreate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "fieldName": z.string().nullish(),
});

const JsonArrayMapperCreate: z.ZodType = z.object({
  "sourceField": JsonMapperSourceFieldCreate.nullish(),
  "destinationField": JsonMapperDestinationFieldCreate.nullish(),
  "keys": z.array(z.string()).nullish(),
});

const UdpReceiverCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "encoding": z.string().nullish(),
  "readQueueLength": z.number().int().nullish(),
  "jsonArrayMapper": JsonArrayMapperCreate.nullish(),
});

const ReceiverCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "tlsConfiguration": z.string().nullish(),
  "syslog": SyslogReceiverCreate.nullish(),
  "otlp": OtlpReceiverCreate.nullish(),
  "udp": UdpReceiverCreate.nullish(),
});

const BatchProcessorCreate: z.ZodType = z.object({
  "batchSize": z.number().int().nullish(),
  "timeout": z.number().int().nullish(),
});

const TransformLanguageProcessorCreate: z.ZodType = z.object({
  "transformStatement": z.string().nullish(),
});

const ProcessorCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "batch": BatchProcessorCreate.nullish(),
  "transformLanguage": TransformLanguageProcessorCreate.nullish(),
});

const RecordMapCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ResourceMapCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ScopeMapCreate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const SchemaMapCreate: z.ZodType = z.object({
  "recordMap": z.array(RecordMapCreate).nullish(),
  "resourceMap": z.array(ResourceMapCreate).nullish(),
  "scopeMap": z.array(ScopeMapCreate).nullish(),
});

const AzureMonitorWorkspaceLogsApiConfigCreate: z.ZodType = z.object({
  "dataCollectionEndpointUrl": z.string().nullish(),
  "stream": z.string().nullish(),
  "dataCollectionRule": z.string().nullish(),
  "schema": SchemaMapCreate.nullish(),
});

const ConcurrencyConfigurationCreate: z.ZodType = z.object({
  "workerCount": z.number().int().nullish(),
  "batchQueueSize": z.number().int().nullish(),
});

const CacheConfigurationCreate: z.ZodType = z.object({
  "maxStorageUsage": z.number().int().nullish(),
  "retentionPeriod": z.number().int().nullish(),
});

const ExporterPersistenceConfigurationCreate: z.ZodType = z.object({
  "maxStorageUsage": z.number().int().nullish(),
  "retentionPeriod": z.number().int().nullish(),
});

const AzureMonitorWorkspaceLogsExporterCreate: z.ZodType = z.object({
  "api": AzureMonitorWorkspaceLogsApiConfigCreate.nullish(),
  "concurrency": ConcurrencyConfigurationCreate.nullish(),
  "cache": CacheConfigurationCreate.nullish(),
  "persistence": ExporterPersistenceConfigurationCreate.nullish(),
});

const TcpExporterCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ExporterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "azureMonitorWorkspaceLogs": AzureMonitorWorkspaceLogsExporterCreate
    .nullish(),
  "tcp": TcpExporterCreate.nullish(),
});

const PipelineCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "receivers": z.array(z.string()).nullish(),
  "processors": z.array(z.string()).nullish(),
  "exporters": z.array(z.string()).nullish(),
});

const PersistenceConfigurationsCreate: z.ZodType = z.object({
  "persistentVolumeName": z.string().nullish(),
});

const ServiceCreate: z.ZodType = z.object({
  "pipelines": z.array(PipelineCreate).nullish(),
  "persistence": PersistenceConfigurationsCreate.nullish(),
});

const NetworkingRouteCreate: z.ZodType = z.object({
  "receiver": z.string().nullish(),
  "port": z.number().int().nullish(),
  "path": z.string().nullish(),
  "subdomain": z.string().nullish(),
});

const NetworkingConfigurationCreate: z.ZodType = z.object({
  "externalNetworkingMode": z.string().nullish(),
  "host": z.string().nullish(),
  "routes": z.array(NetworkingRouteCreate).nullish(),
});

const PlacementConstraintCreate: z.ZodType = z.object({
  "capability": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const DistributionPolicyCreate: z.ZodType = z.object({
  "maxInstancesPerHost": z.number().int().nullish(),
});

const ExecutionPlacementCreate: z.ZodType = z.object({
  "constraints": z.array(PlacementConstraintCreate).nullish(),
  "distribution": DistributionPolicyCreate.nullish(),
});

const CertificateSourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "subLocation": z.string().nullish(),
});

const PrivateKeySourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "subLocation": z.string().nullish(),
});

const CertificateWithKeyCreate: z.ZodType = z.object({
  "certificate": CertificateSourceCreate.nullish(),
  "privateKey": PrivateKeySourceCreate.nullish(),
});

const TlsConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "mode": z.string().nullish(),
  "tlsCertificate": CertificateWithKeyCreate.nullish(),
  "clientCa": CertificateSourceCreate.nullish(),
});

const PipelineGroupPropertiesCreate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "receivers": z.array(ReceiverCreate).nullish(),
  "processors": z.array(ProcessorCreate).nullish(),
  "exporters": z.array(ExporterCreate).nullish(),
  "service": ServiceCreate.nullish(),
  "networkingConfigurations": z.array(NetworkingConfigurationCreate).nullish(),
  "executionPlacement": ExecutionPlacementCreate.nullish(),
  "tlsConfigurations": z.array(TlsConfigurationCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SyslogReceiverUpdate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "protocol": z.string().nullish(),
  "allowedFormats": z.array(z.string()).nullish(),
  "transportProtocol": z.string().nullish(),
  "allowSkipPriHeader": z.boolean().nullish(),
});

const OtlpReceiverUpdate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
});

const JsonMapperSourceFieldUpdate: z.ZodType = z.object({
  "fieldName": z.string().nullish(),
});

const JsonMapperDestinationFieldUpdate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "fieldName": z.string().nullish(),
});

const JsonArrayMapperUpdate: z.ZodType = z.object({
  "sourceField": JsonMapperSourceFieldUpdate.nullish(),
  "destinationField": JsonMapperDestinationFieldUpdate.nullish(),
  "keys": z.array(z.string()).nullish(),
});

const UdpReceiverUpdate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "encoding": z.string().nullish(),
  "readQueueLength": z.number().int().nullish(),
  "jsonArrayMapper": JsonArrayMapperUpdate.nullish(),
});

const ReceiverUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "tlsConfiguration": z.string().nullish(),
  "syslog": SyslogReceiverUpdate.nullish(),
  "otlp": OtlpReceiverUpdate.nullish(),
  "udp": UdpReceiverUpdate.nullish(),
});

const BatchProcessorUpdate: z.ZodType = z.object({
  "batchSize": z.number().int().nullish(),
  "timeout": z.number().int().nullish(),
});

const TransformLanguageProcessorUpdate: z.ZodType = z.object({
  "transformStatement": z.string().nullish(),
});

const ProcessorUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "batch": BatchProcessorUpdate.nullish(),
  "transformLanguage": TransformLanguageProcessorUpdate.nullish(),
});

const RecordMapUpdate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ResourceMapUpdate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const ScopeMapUpdate: z.ZodType = z.object({
  "from": z.string().nullish(),
  "to": z.string().nullish(),
});

const SchemaMapUpdate: z.ZodType = z.object({
  "recordMap": z.array(RecordMapUpdate).nullish(),
  "resourceMap": z.array(ResourceMapUpdate).nullish(),
  "scopeMap": z.array(ScopeMapUpdate).nullish(),
});

const AzureMonitorWorkspaceLogsApiConfigUpdate: z.ZodType = z.object({
  "dataCollectionEndpointUrl": z.string().nullish(),
  "stream": z.string().nullish(),
  "dataCollectionRule": z.string().nullish(),
  "schema": SchemaMapUpdate.nullish(),
});

const ConcurrencyConfigurationUpdate: z.ZodType = z.object({
  "workerCount": z.number().int().nullish(),
  "batchQueueSize": z.number().int().nullish(),
});

const CacheConfigurationUpdate: z.ZodType = z.object({
  "maxStorageUsage": z.number().int().nullish(),
  "retentionPeriod": z.number().int().nullish(),
});

const ExporterPersistenceConfigurationUpdate: z.ZodType = z.object({
  "maxStorageUsage": z.number().int().nullish(),
  "retentionPeriod": z.number().int().nullish(),
});

const AzureMonitorWorkspaceLogsExporterUpdate: z.ZodType = z.object({
  "api": AzureMonitorWorkspaceLogsApiConfigUpdate.nullish(),
  "concurrency": ConcurrencyConfigurationUpdate.nullish(),
  "cache": CacheConfigurationUpdate.nullish(),
  "persistence": ExporterPersistenceConfigurationUpdate.nullish(),
});

const TcpExporterUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ExporterUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "azureMonitorWorkspaceLogs": AzureMonitorWorkspaceLogsExporterUpdate
    .nullish(),
  "tcp": TcpExporterUpdate.nullish(),
});

const PipelineUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "receivers": z.array(z.string()).nullish(),
  "processors": z.array(z.string()).nullish(),
  "exporters": z.array(z.string()).nullish(),
});

const PersistenceConfigurationsUpdate: z.ZodType = z.object({
  "persistentVolumeName": z.string().nullish(),
});

const ServiceUpdate: z.ZodType = z.object({
  "pipelines": z.array(PipelineUpdate).nullish(),
  "persistence": PersistenceConfigurationsUpdate.nullish(),
});

const NetworkingRouteUpdate: z.ZodType = z.object({
  "receiver": z.string().nullish(),
  "port": z.number().int().nullish(),
  "path": z.string().nullish(),
  "subdomain": z.string().nullish(),
});

const NetworkingConfigurationUpdate: z.ZodType = z.object({
  "externalNetworkingMode": z.string().nullish(),
  "host": z.string().nullish(),
  "routes": z.array(NetworkingRouteUpdate).nullish(),
});

const PlacementConstraintUpdate: z.ZodType = z.object({
  "capability": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const DistributionPolicyUpdate: z.ZodType = z.object({
  "maxInstancesPerHost": z.number().int().nullish(),
});

const ExecutionPlacementUpdate: z.ZodType = z.object({
  "constraints": z.array(PlacementConstraintUpdate).nullish(),
  "distribution": DistributionPolicyUpdate.nullish(),
});

const CertificateSourceUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "subLocation": z.string().nullish(),
});

const PrivateKeySourceUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "location": z.string().nullish(),
  "subLocation": z.string().nullish(),
});

const CertificateWithKeyUpdate: z.ZodType = z.object({
  "certificate": CertificateSourceUpdate.nullish(),
  "privateKey": PrivateKeySourceUpdate.nullish(),
});

const TlsConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "mode": z.string().nullish(),
  "tlsCertificate": CertificateWithKeyUpdate.nullish(),
  "clientCa": CertificateSourceUpdate.nullish(),
});

const PipelineGroupPropertiesUpdate: z.ZodType = z.object({
  "replicas": z.number().int().nullish(),
  "receivers": z.array(ReceiverUpdate).nullish(),
  "processors": z.array(ProcessorUpdate).nullish(),
  "exporters": z.array(ExporterUpdate).nullish(),
  "service": ServiceUpdate.nullish(),
  "networkingConfigurations": z.array(NetworkingConfigurationUpdate).nullish(),
  "executionPlacement": ExecutionPlacementUpdate.nullish(),
  "tlsConfigurations": z.array(TlsConfigurationUpdate).nullish(),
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

const SyslogReceiver = z.looseObject({
  "endpoint": z.string().describe(
    "Syslog receiver endpoint definition. Example: 0.0.0.0:<port>.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol to parse syslog messages. Default rfc3164",
  ).nullish(),
  "allowedFormats": z.array(z.string()).describe(
    "List of allowed message formats for syslog/CEF ingestion. Default 'all'.",
  ).nullish(),
  "transportProtocol": z.string().describe("Transport protocol. Default tcp.")
    .nullish(),
  "allowSkipPriHeader": z.boolean().describe(
    "Configure the receiver to allow parsing of messages without the PRI header. Default false.",
  ).nullish(),
});

const OtlpReceiver = z.looseObject({
  "endpoint": z.string().describe(
    "OTLP GRPC endpoint definition. Example: 0.0.0.0:<port>.",
  ).nullish(),
});

const JsonMapperSourceField = z.looseObject({
  "fieldName": z.string().describe(
    "Define a source field name from which the json array mapper will read the json array. Leaving this empty, means reading the body of the message itself.",
  ).nullish(),
});

const JsonMapperDestinationField = z.looseObject({
  "destination": z.string().describe(
    "Define the destination's element. The element is the body or the attributes of the message, to which the json array mapper will write the output map.",
  ).nullish(),
  "fieldName": z.string().describe(
    "Define a destination field name under the given element. Leaving this empty, means the root of the element. In case element=attributes and fieldName is empty, the object's attributes themselves will contain the key value output pairs.",
  ).nullish(),
});

const JsonArrayMapper = z.looseObject({
  "sourceField": JsonMapperSourceField.describe(
    "Define a source field from which a json array will be read and parsed to it's elements. The number of elements in the json array is expected to be the same as the length of keys.",
  ).nullish(),
  "destinationField": JsonMapperDestinationField.describe(
    "Define a destination field to which the parsed output will be written. The output is a map, it's keys is the given keys array and the matching values are the parsed json array elements.",
  ).nullish(),
  "keys": z.array(z.string()).describe(
    "Define the names of the keys in the resulting map. The input json array elements are mapped in order, one for every key.",
  ).nullish(),
});

const UdpReceiver = z.looseObject({
  "endpoint": z.string().describe(
    "TCP endpoint definition. Example: 0.0.0.0:<port>.",
  ).nullish(),
  "encoding": z.string().describe("The encoding of the stream being received.")
    .nullish(),
  "readQueueLength": z.number().int().describe("Max read queue length.")
    .nullish(),
  "jsonArrayMapper": JsonArrayMapper.describe(
    "Json array mapper - allows this udp receiver to parse a value from a given source field as a json array, match a key to each parsed value and output the key-value map to a given output field.",
  ).nullish(),
});

const Receiver = z.looseObject({
  "type": z.string().describe("The type of receiver.").nullish(),
  "name": z.string().describe("The name of receiver.").nullish(),
  "tlsConfiguration": z.string().describe(
    "Reference to a named TLS configuration. If not specified, default TLS configuration is used.",
  ).nullish(),
  "syslog": SyslogReceiver.describe(
    "Syslog configurations. This field is mandatory for syslog type receivers.",
  ).nullish(),
  "otlp": OtlpReceiver.describe(
    "OTLP receiver configurations. This field is mandatory for OTLP receivers.",
  ).nullish(),
  "udp": UdpReceiver.describe(
    "UDP receiver configurations. This field is mandatory for UDP receivers.",
  ).nullish(),
});

const BatchProcessor = z.looseObject({
  "batchSize": z.number().int().describe("Size of the batch.").nullish(),
  "timeout": z.number().int().describe("Timeout in milliseconds.").nullish(),
});

const TransformLanguageProcessor = z.looseObject({
  "transformStatement": z.string().describe(
    "Transform statement to execute over the data passing through the processor.",
  ).nullish(),
});

const Processor = z.looseObject({
  "type": z.string().describe("The type of processor.").nullish(),
  "name": z.string().describe("The name of processor.").nullish(),
  "batch": BatchProcessor.describe("Batch processor configurations.").nullish(),
  "transformLanguage": TransformLanguageProcessor.describe(
    "Transform language processor configurations.",
  ).nullish(),
});

const RecordMap = z.looseObject({
  "from": z.string().describe("Record Map Key.").nullish(),
  "to": z.string().describe("Record Map Value.").nullish(),
});

const ResourceMap = z.looseObject({
  "from": z.string().describe("Resource Map Key.").nullish(),
  "to": z.string().describe("Resource Map Value.").nullish(),
});

const ScopeMap = z.looseObject({
  "from": z.string().describe("Scope Map Key.").nullish(),
  "to": z.string().describe("Scope Map Value.").nullish(),
});

const SchemaMap = z.looseObject({
  "recordMap": z.array(RecordMap).describe("Record Map.").nullish(),
  "resourceMap": z.array(ResourceMap).describe(
    "Resource Map captures information about the entity for which telemetry is recorded. For example, metrics exposed by a Kubernetes container can be linked to a resource that specifies the cluster, namespace, pod, and container name.Resource may capture an entire hierarchy of entity identification. It may describe the host in the cloud and specific container or an application running in the process.",
  ).nullish(),
  "scopeMap": z.array(ScopeMap).describe(
    "A scope map is a logical unit of the application code with which the emitted telemetry can be associated.",
  ).nullish(),
});

const AzureMonitorWorkspaceLogsApiConfig = z.looseObject({
  "dataCollectionEndpointUrl": z.string().describe(
    "Data collection endpoint ingestion url.",
  ).nullish(),
  "stream": z.string().describe(
    "Stream name in destination. Azure Monitor stream is related to the destination table.",
  ).nullish(),
  "dataCollectionRule": z.string().describe(
    "Data Collection Rule (DCR) immutable id.",
  ).nullish(),
  "schema": SchemaMap.describe("The schema mapping for incoming data.")
    .nullish(),
});

const ConcurrencyConfiguration = z.looseObject({
  "workerCount": z.number().int().describe(
    "Number of parallel workers processing the log queues.",
  ).nullish(),
  "batchQueueSize": z.number().int().describe(
    "Size of the queue for log batches.",
  ).nullish(),
});

const CacheConfiguration = z.looseObject({
  "maxStorageUsage": z.number().int().describe(
    "Max storage usage in megabytes.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe("Retention period in minutes.")
    .nullish(),
});

const ExporterPersistenceConfiguration = z.looseObject({
  "maxStorageUsage": z.number().int().describe(
    "Max storage usage in gigabytes.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe("Retention period in minutes.")
    .nullish(),
});

const AzureMonitorWorkspaceLogsExporter = z.looseObject({
  "api": AzureMonitorWorkspaceLogsApiConfig.describe(
    "API configurations for Azure Monitor workspace exporter.",
  ).nullish(),
  "concurrency": ConcurrencyConfiguration.describe(
    "Concurrency configuration for the exporter.",
  ).nullish(),
  "cache": CacheConfiguration.describe("Cache configurations.").nullish(),
  "persistence": ExporterPersistenceConfiguration.describe(
    "Persistence options for the exporter.",
  ).nullish(),
});

const TcpExporter = z.looseObject({
  "url": z.string().describe("TCP url to export.").nullish(),
});

const Exporter = z.looseObject({
  "type": z.string().describe("The type of exporter.").nullish(),
  "name": z.string().describe("The name of exporter.").nullish(),
  "azureMonitorWorkspaceLogs": AzureMonitorWorkspaceLogsExporter.describe(
    "Azure Monitor Workspace Logs specific configurations.",
  ).nullish(),
  "tcp": TcpExporter.describe(
    "TCP based exporter. Used for pipelineGroup exporter.",
  ).nullish(),
});

const Pipeline = z.looseObject({
  "name": z.string().describe("Name of the pipeline.").nullish(),
  "type": z.string().describe("The type of pipeline").nullish(),
  "receivers": z.array(z.string()).describe(
    "Reference to receivers configured for the pipeline.",
  ).nullish(),
  "processors": z.array(z.string()).describe(
    "Reference to processors configured for the pipeline.",
  ).nullish(),
  "exporters": z.array(z.string()).describe(
    "Reference to exporters configured for the pipeline.",
  ).nullish(),
});

const PersistenceConfigurations = z.looseObject({
  "persistentVolumeName": z.string().describe(
    "The name of the mounted persistent volume.",
  ).nullish(),
});

const Service = z.looseObject({
  "pipelines": z.array(Pipeline).describe(
    "Pipelines belonging to a given pipeline group.",
  ).nullish(),
  "persistence": PersistenceConfigurations.describe(
    "Persistence options to all pipelines in the instance.",
  ).nullish(),
});

const NetworkingRoute = z.looseObject({
  "receiver": z.string().describe(
    "The name of the previously defined receiver.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port that will be configured externally. If not specified, it will use the port from the receiver definition.",
  ).nullish(),
  "path": z.string().describe("Route path.").nullish(),
  "subdomain": z.string().describe("Route subdomain.").nullish(),
});

const NetworkingConfiguration = z.looseObject({
  "externalNetworkingMode": z.string().describe("External networking mode.")
    .nullish(),
  "host": z.string().describe(
    "The address exposed on the cluster. Example: azuremonitorpipeline.contoso.com.",
  ).nullish(),
  "routes": z.array(NetworkingRoute).describe(
    "Networking routes configuration.",
  ).nullish(),
});

const PlacementConstraint = z.looseObject({
  "capability": z.string().describe(
    "The capability or attribute key used to match compute unit properties.",
  ).nullish(),
  "operator": z.string().describe(
    "The match operator, e.g., In, NotIn, Exists, DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "The values to match against. Not required for Exists/DoesNotExist.",
  ).nullish(),
});

const DistributionPolicy = z.looseObject({
  "maxInstancesPerHost": z.number().int().describe(
    "Maximum number of instances allowed per compute unit (node/VM). If not specified, default scheduling applies.",
  ).nullish(),
});

const ExecutionPlacement = z.looseObject({
  "constraints": z.array(PlacementConstraint).describe(
    "A list of placement constraints to guide where pipelineGroup instances should run.",
  ).nullish(),
  "distribution": DistributionPolicy.describe(
    "Distribution policy for spreading instances across compute units (nodes/VMs).",
  ).nullish(),
});

const CertificateSource = z.looseObject({
  "type": z.string().describe("The type of certificate source.").nullish(),
  "location": z.string().describe("Location of the certificate source.")
    .nullish(),
  "subLocation": z.string().describe(
    "Sub-location within the certificate source.",
  ).nullish(),
});

const PrivateKeySource = z.looseObject({
  "type": z.string().describe(
    "The type of private key source. Only kubernetesSecret is supported for security reasons.",
  ).nullish(),
  "location": z.string().describe("Location of the private key source.")
    .nullish(),
  "subLocation": z.string().describe(
    "Sub-location within the private key source.",
  ).nullish(),
});

const CertificateWithKey = z.looseObject({
  "certificate": CertificateSource.describe(
    "Source configuration for the TLS certificate.",
  ).nullish(),
  "privateKey": PrivateKeySource.describe(
    "Source configuration for the private key. Private keys must be stored in Kubernetes secrets for security reasons.",
  ).nullish(),
});

const TlsConfiguration = z.looseObject({
  "name": z.string().describe("The name of the TLS configuration.").nullish(),
  "mode": z.string().describe(
    "The TLS security mode for receivers using this configuration. Default is 'mutualTls'.",
  ).nullish(),
  "tlsCertificate": CertificateWithKey.describe(
    "TLS certificate and its private key. If not specified, default TLS certificate is used.",
  ).nullish(),
  "clientCa": CertificateSource.describe(
    "Certificate source configuration for the client CA certificate for validating client certificates. If not specified, default CA certificates are used.",
  ).nullish(),
});

const PipelineGroupProperties = z.looseObject({
  "replicas": z.number().int().describe(
    "Defines the amount of replicas of the pipeline group instance.",
  ).nullish(),
  "receivers": z.array(Receiver).describe(
    "The receivers specified for a pipeline group instance.",
  ).nullish(),
  "processors": z.array(Processor).describe(
    "The processors specified for a pipeline group instance.",
  ).nullish(),
  "exporters": z.array(Exporter).describe(
    "The exporters specified for a pipeline group instance.",
  ).nullish(),
  "service": Service.describe(
    "The service section for a given pipeline group instance.",
  ).nullish(),
  "networkingConfigurations": z.array(NetworkingConfiguration).describe(
    "Networking configurations for the pipeline group instance.",
  ).nullish(),
  "executionPlacement": ExecutionPlacement.describe(
    "Constraints for guiding the execution environment of the pipeline group.",
  ).nullish(),
  "tlsConfigurations": z.array(TlsConfiguration).describe(
    "TLS configurations for the pipeline group instance.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Deleting"),
  ]).describe(
    "The provisioning state of a pipeline group instance. Set to Succeeded if everything is healthy.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const PipelineGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of pipeline group. The name is case insensitive.",
  ).nullish(),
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
  "properties": PipelineGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PipelineGroupPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PipelineGroupPropertiesUpdate.nullish(),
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
    "Name of the pipeline-group (path parameter pipelineGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PipelineGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/pipelineGroups. Registered at `@swamp/azure/monitor/pipeline-group`. */
export const model = {
  type: "@swamp/azure/monitor/pipeline-group",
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
      description: "Microsoft.Monitor/pipelineGroups as last read from Azure",
      schema: PipelineGroup,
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
      description: "A pipeline-group found by list, named from its ARM ID",
      schema: PipelineGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the pipeline-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the specific pipeline group instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pipeline-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a pipeline group instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a pipeline group instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pipeline-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
