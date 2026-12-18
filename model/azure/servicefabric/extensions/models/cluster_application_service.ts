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

// Auto-generated extension model for @swamp/azure/servicefabric/cluster-application-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/clusters/applications/services.
 *
 * The service resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "clusters/applications/services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/clusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "applicationName": "applicationName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2017-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-11-01-preview",
        null,
      ],
      [
        "properties",
        "2019-03-01",
        null,
      ],
      [
        "properties.placementConstraints",
        "2019-03-01",
        null,
      ],
      [
        "properties.correlationScheme",
        "2019-03-01",
        null,
      ],
      [
        "properties.correlationScheme[].scheme",
        "2019-03-01",
        null,
      ],
      [
        "properties.correlationScheme[].serviceName",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].name",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].weight",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].primaryDefaultLoad",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].secondaryDefaultLoad",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].defaultLoad",
        "2019-03-01",
        null,
      ],
      [
        "properties.servicePlacementPolicies",
        "2019-03-01",
        null,
      ],
      [
        "properties.servicePlacementPolicies[].type",
        "2020-03-01",
        null,
      ],
      [
        "properties.defaultMoveCost",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceKind",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceTypeName",
        "2019-03-01",
        null,
      ],
      [
        "properties.partitionDescription",
        "2019-03-01",
        null,
      ],
      [
        "properties.partitionDescription.partitionScheme",
        "2019-03-01",
        null,
      ],
      [
        "properties.servicePackageActivationMode",
        "2019-03-01",
        null,
      ],
      [
        "properties.serviceDnsName",
        "2020-03-01",
        null,
      ],
      [
        "location",
        "2019-03-01",
        null,
      ],
      [
        "tags",
        "2019-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceCorrelationDescriptionInput = z.object({
  "scheme": z.string().describe(
    "The ServiceCorrelationScheme which describes the relationship between this service and the service specified via ServiceName. Known values: Invalid, Affinity, AlignedAffinity, NonAlignedAffinity.",
  ),
  "serviceName": z.string().describe(
    "The full name of the service with 'fabric:' URI scheme.",
  ),
});

const ServiceLoadMetricDescriptionInput = z.object({
  "name": z.string().describe(
    "The name of the metric. If the service chooses to report load during runtime, the load metric name should match the name that is specified in Name exactly. Note that metric names are case sensitive.",
  ),
  "weight": z.string().describe(
    "The service load metric relative weight, compared to other metrics configured for this service, as a number. Known values: Zero, Low, Medium, High.",
  ).nullish(),
  "primaryDefaultLoad": z.number().int().describe(
    "Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Primary replica.",
  ).nullish(),
  "secondaryDefaultLoad": z.number().int().describe(
    "Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Secondary replica.",
  ).nullish(),
  "defaultLoad": z.number().int().describe(
    "Used only for Stateless services. The default amount of load, as a number, that this service creates for this metric.",
  ).nullish(),
});

const ServicePlacementPolicyDescriptionInput = z.looseObject({
  "type": z.string().describe(
    "The type of placement policy for a service fabric service. Following are the possible values. Known values: Invalid, InvalidDomain, RequiredDomain, PreferredPrimaryDomain, RequiredDomainDistribution, NonPartiallyPlaceService.",
  ),
});

const PartitionSchemeDescriptionInput = z.looseObject({
  "partitionScheme": z.string().describe(
    "Specifies how the service is partitioned. Known values: Invalid, Singleton, UniformInt64Range, Named.",
  ),
});

const ServiceResourcePropertiesInput = z.looseObject({
  "placementConstraints": z.string().describe(
    'The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".',
  ).nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescriptionInput).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionInput).describe(
    "The service load metrics is given as an array of ServiceLoadMetricDescription objects.",
  ).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionInput)
    .describe(
      "A list that describes the correlation of the service with other services.",
    ).nullish(),
  "defaultMoveCost": z.string().describe(
    "Specifies the move cost for the service. Known values: Zero, Low, Medium, High.",
  ).nullish(),
  "serviceKind": z.string().describe(
    "The kind of service (Stateless or Stateful). Known values: Invalid, Stateless, Stateful.",
  ),
  "serviceTypeName": z.string().describe("The name of the service type")
    .nullish(),
  "partitionDescription": PartitionSchemeDescriptionInput.describe(
    "Describes how the service is partitioned.",
  ).nullish(),
  "servicePackageActivationMode": z.string().describe(
    "The activation Mode of the service package Known values: SharedProcess, ExclusiveProcess.",
  ).nullish(),
  "serviceDnsName": z.string().describe(
    "Dns name used for the service. If this is specified, then the DNS name can be used to return the IP addresses of service endpoints for application layer protocols (e.g., HTTP).\nWhen updating serviceDnsName, old name may be temporarily resolvable. However, rely on new name.\nWhen removing serviceDnsName, removed name may temporarily be resolvable. Do not rely on the name being unresolvable.",
  ).nullish(),
});

const SystemDataInput = z.object({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource. Known values: User, Application, ManagedIdentity, Key.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource. Known values: User, Application, ManagedIdentity, Key.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const ServiceCorrelationDescriptionCreate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "serviceName": z.string().nullish(),
});

const ServiceLoadMetricDescriptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "weight": z.string().nullish(),
  "primaryDefaultLoad": z.number().int().nullish(),
  "secondaryDefaultLoad": z.number().int().nullish(),
  "defaultLoad": z.number().int().nullish(),
});

const ServicePlacementPolicyDescriptionCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
});

const NamedPartitionSchemeDescriptionCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("Named"),
  "count": z.number().int().nullish(),
  "names": z.array(z.string()).nullish(),
});

const SingletonPartitionSchemeDescriptionCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("Singleton"),
});

const UniformInt64RangePartitionSchemeDescriptionCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("UniformInt64Range"),
  "count": z.number().int().nullish(),
  "lowKey": z.string().nullish(),
  "highKey": z.string().nullish(),
});

const PartitionSchemeDescriptionCreate: z.ZodType = z.union([
  NamedPartitionSchemeDescriptionCreate,
  SingletonPartitionSchemeDescriptionCreate,
  UniformInt64RangePartitionSchemeDescriptionCreate,
  z.object({
    "partitionScheme": z.string().nullish(),
  }),
]);

const StatefulServicePropertiesCreate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescriptionCreate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionCreate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionCreate)
    .nullish(),
  "defaultMoveCost": z.string().nullish(),
  "serviceKind": z.literal("Stateful"),
  "serviceTypeName": z.string().nullish(),
  "partitionDescription": PartitionSchemeDescriptionCreate.nullish(),
  "servicePackageActivationMode": z.string().nullish(),
  "serviceDnsName": z.string().nullish(),
  "hasPersistedState": z.boolean().nullish(),
  "targetReplicaSetSize": z.number().int().nullish(),
  "minReplicaSetSize": z.number().int().nullish(),
  "replicaRestartWaitDuration": z.string().nullish(),
  "quorumLossWaitDuration": z.string().nullish(),
  "standByReplicaKeepDuration": z.string().nullish(),
});

const StatelessServicePropertiesCreate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescriptionCreate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionCreate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionCreate)
    .nullish(),
  "defaultMoveCost": z.string().nullish(),
  "serviceKind": z.literal("Stateless"),
  "serviceTypeName": z.string().nullish(),
  "partitionDescription": PartitionSchemeDescriptionCreate.nullish(),
  "servicePackageActivationMode": z.string().nullish(),
  "serviceDnsName": z.string().nullish(),
  "instanceCount": z.number().int().nullish(),
  "instanceCloseDelayDuration": z.string().nullish(),
  "minInstanceCount": z.number().int().nullish(),
  "minInstancePercentage": z.string().nullish(),
});

const ServiceResourcePropertiesCreate: z.ZodType = z.union([
  StatefulServicePropertiesCreate,
  StatelessServicePropertiesCreate,
  z.object({
    "placementConstraints": z.string().nullish(),
    "correlationScheme": z.array(ServiceCorrelationDescriptionCreate).nullish(),
    "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionCreate).nullish(),
    "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionCreate)
      .nullish(),
    "defaultMoveCost": z.string().nullish(),
    "serviceKind": z.string().nullish(),
    "serviceTypeName": z.string().nullish(),
    "partitionDescription": PartitionSchemeDescriptionCreate.nullish(),
    "servicePackageActivationMode": z.string().nullish(),
    "serviceDnsName": z.string().nullish(),
  }),
]);

const SystemDataUpdate: z.ZodType = z.object({
  "createdBy": z.string().nullish(),
  "createdByType": z.string().nullish(),
  "createdAt": z.string().nullish(),
  "lastModifiedBy": z.string().nullish(),
  "lastModifiedByType": z.string().nullish(),
  "lastModifiedAt": z.string().nullish(),
});

const ServiceCorrelationDescriptionUpdate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "serviceName": z.string().nullish(),
});

const ServiceLoadMetricDescriptionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "weight": z.string().nullish(),
  "primaryDefaultLoad": z.number().int().nullish(),
  "secondaryDefaultLoad": z.number().int().nullish(),
  "defaultLoad": z.number().int().nullish(),
});

const ServicePlacementPolicyDescriptionUpdate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
});

const StatefulServiceUpdatePropertiesUpdate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescriptionUpdate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionUpdate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionUpdate)
    .nullish(),
  "defaultMoveCost": z.string().nullish(),
  "serviceKind": z.literal("Stateful"),
  "targetReplicaSetSize": z.number().int().nullish(),
  "minReplicaSetSize": z.number().int().nullish(),
  "replicaRestartWaitDuration": z.string().nullish(),
  "quorumLossWaitDuration": z.string().nullish(),
  "standByReplicaKeepDuration": z.string().nullish(),
});

const StatelessServiceUpdatePropertiesUpdate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescriptionUpdate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionUpdate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionUpdate)
    .nullish(),
  "defaultMoveCost": z.string().nullish(),
  "serviceKind": z.literal("Stateless"),
  "instanceCount": z.number().int().nullish(),
  "instanceCloseDelayDuration": z.string().nullish(),
});

const ServiceResourceUpdatePropertiesUpdate: z.ZodType = z.union([
  StatefulServiceUpdatePropertiesUpdate,
  StatelessServiceUpdatePropertiesUpdate,
  z.object({
    "placementConstraints": z.string().nullish(),
    "correlationScheme": z.array(ServiceCorrelationDescriptionUpdate).nullish(),
    "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionUpdate).nullish(),
    "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionUpdate)
      .nullish(),
    "defaultMoveCost": z.string().nullish(),
    "serviceKind": z.string().nullish(),
  }),
]);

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

const ServiceCorrelationDescription = z.looseObject({
  "scheme": z.string().describe(
    "The ServiceCorrelationScheme which describes the relationship between this service and the service specified via ServiceName.",
  ).nullish(),
  "serviceName": z.string().describe(
    "The full name of the service with 'fabric:' URI scheme.",
  ).nullish(),
});

const ServiceLoadMetricDescription = z.looseObject({
  "name": z.string().describe(
    "The name of the metric. If the service chooses to report load during runtime, the load metric name should match the name that is specified in Name exactly. Note that metric names are case sensitive.",
  ).nullish(),
  "weight": z.string().describe(
    "The service load metric relative weight, compared to other metrics configured for this service, as a number.",
  ).nullish(),
  "primaryDefaultLoad": z.number().int().describe(
    "Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Primary replica.",
  ).nullish(),
  "secondaryDefaultLoad": z.number().int().describe(
    "Used only for Stateful services. The default amount of load, as a number, that this service creates for this metric when it is a Secondary replica.",
  ).nullish(),
  "defaultLoad": z.number().int().describe(
    "Used only for Stateless services. The default amount of load, as a number, that this service creates for this metric.",
  ).nullish(),
});

const ServicePlacementPolicyDescription = z.looseObject({
  "type": z.string().describe(
    "The type of placement policy for a service fabric service. Following are the possible values.",
  ).nullish(),
});

const PartitionSchemeDescription = z.looseObject({
  "partitionScheme": z.string().describe(
    "Specifies how the service is partitioned.",
  ).nullish(),
});

const ServiceResourceProperties = z.looseObject({
  "placementConstraints": z.string().describe(
    'The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".',
  ).nullish(),
  "correlationScheme": z.array(ServiceCorrelationDescription).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricDescription).describe(
    "The service load metrics is given as an array of ServiceLoadMetricDescription objects.",
  ).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyDescription)
    .describe(
      "A list that describes the correlation of the service with other services.",
    ).nullish(),
  "defaultMoveCost": z.string().describe(
    "Specifies the move cost for the service.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response",
  ).nullish(),
  "serviceKind": z.string().describe(
    "The kind of service (Stateless or Stateful).",
  ).nullish(),
  "serviceTypeName": z.string().describe("The name of the service type")
    .nullish(),
  "partitionDescription": PartitionSchemeDescription.describe(
    "Describes how the service is partitioned.",
  ).nullish(),
  "servicePackageActivationMode": z.string().describe(
    "The activation Mode of the service package",
  ).nullish(),
  "serviceDnsName": z.string().describe(
    "Dns name used for the service. If this is specified, then the DNS name can be used to return the IP addresses of service endpoints for application layer protocols (e.g., HTTP).\nWhen updating serviceDnsName, old name may be temporarily resolvable. However, rely on new name.\nWhen removing serviceDnsName, removed name may temporarily be resolvable. Do not rely on the name being unresolvable.",
  ).nullish(),
});

const ServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the service resource in the format of {applicationName}~{serviceName}.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ServiceResourceProperties.describe(
    "The service resource properties.",
  ).nullish(),
  "location": z.string().describe(
    "It will be deprecated in New API, resource location depends on the parent resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Azure resource tags.",
  ).nullish(),
  "etag": z.string().describe("Azure resource etag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServiceResourcePropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "systemData": SystemDataUpdate.nullish(),
  "properties": ServiceResourceUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "applicationName": z.string().describe("Path parameter applicationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-application-service (path parameter serviceName).",
  ).optional(),
  "properties": z.looseObject({
    "placementConstraints": z.string().describe(
      'The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".',
    ).nullish(),
    "correlationScheme": z.array(ServiceCorrelationDescriptionInput).describe(
      "A list that describes the correlation of the service with other services.",
    ).nullish(),
    "serviceLoadMetrics": z.array(ServiceLoadMetricDescriptionInput).describe(
      "The service load metrics is given as an array of ServiceLoadMetricDescription objects.",
    ).nullish(),
    "servicePlacementPolicies": z.array(ServicePlacementPolicyDescriptionInput)
      .describe(
        "A list that describes the correlation of the service with other services.",
      ).nullish(),
    "defaultMoveCost": z.string().describe(
      "Specifies the move cost for the service. Known values: Zero, Low, Medium, High.",
    ).nullish(),
    "serviceKind": z.union([
      z.string(),
      z.literal("Stateful"),
      z.literal("Stateless"),
    ]).describe(
      "The kind of service (Stateless or Stateful). Known values: Invalid, Stateless, Stateful.",
    ).nullish(),
    "serviceTypeName": z.string().describe("The name of the service type")
      .nullish(),
    "partitionDescription": z.looseObject({
      "partitionScheme": z.union([
        z.string(),
        z.literal("Named"),
        z.literal("Singleton"),
        z.literal("UniformInt64Range"),
      ]).describe(
        "Specifies how the service is partitioned. Known values: Invalid, Singleton, UniformInt64Range, Named.",
      ).nullish(),
      "count": z.number().int().describe("The number of partitions.").nullish(),
      "names": z.array(z.string()).describe(
        "Array of size specified by the ‘count’ parameter, for the names of the partitions.",
      ).nullish(),
      "lowKey": z.string().describe(
        "String indicating the lower bound of the partition key range that\nshould be split between the partition ‘count’",
      ).nullish(),
      "highKey": z.string().describe(
        "String indicating the upper bound of the partition key range that\nshould be split between the partition ‘count’",
      ).nullish(),
    }).describe("Describes how the service is partitioned.").nullish(),
    "servicePackageActivationMode": z.string().describe(
      "The activation Mode of the service package Known values: SharedProcess, ExclusiveProcess.",
    ).nullish(),
    "serviceDnsName": z.string().describe(
      "Dns name used for the service. If this is specified, then the DNS name can be used to return the IP addresses of service endpoints for application layer protocols (e.g., HTTP).\nWhen updating serviceDnsName, old name may be temporarily resolvable. However, rely on new name.\nWhen removing serviceDnsName, removed name may temporarily be resolvable. Do not rely on the name being unresolvable.",
    ).nullish(),
    "hasPersistedState": z.boolean().describe(
      "A flag indicating whether this is a persistent service which stores states on the local disk. If it is then the value of this property is true, if not it is false.",
    ).nullish(),
    "targetReplicaSetSize": z.number().int().describe(
      "The target replica set size as a number.",
    ).nullish(),
    "minReplicaSetSize": z.number().int().describe(
      "The minimum replica set size as a number.",
    ).nullish(),
    "replicaRestartWaitDuration": z.string().describe(
      "The duration between when a replica goes down and when a new replica is created, represented in ISO 8601 format (hh:mm:ss.s).",
    ).nullish(),
    "quorumLossWaitDuration": z.string().describe(
      "The maximum duration for which a partition is allowed to be in a state of quorum loss, represented in ISO 8601 format (hh:mm:ss.s).",
    ).nullish(),
    "standByReplicaKeepDuration": z.string().describe(
      "The definition on how long StandBy replicas should be maintained before being removed, represented in ISO 8601 format (hh:mm:ss.s).",
    ).nullish(),
    "instanceCount": z.number().int().describe("The instance count.").nullish(),
    "instanceCloseDelayDuration": z.string().describe(
      "Delay duration for RequestDrain feature to ensures that the endpoint advertised by the stateless instance is removed before the delay starts prior to closing the instance. This delay enables existing requests to drain gracefully before the instance actually goes down (https://docs.microsoft.com/en-us/azure/service-fabric/service-fabric-application-upgrade-advanced#avoid-connection-drops-during-stateless-service-planned-downtime-preview). It is represented in ISO 8601 format (hh:mm:ss.s).",
    ).nullish(),
    "minInstanceCount": z.number().int().describe(
      "MinInstanceCount is the minimum number of instances that must be up to meet the EnsureAvailability safety check during operations like upgrade or deactivate node. The actual number that is used is max( MinInstanceCount, ceil( MinInstancePercentage/100.0 * InstanceCount) ). Note, if InstanceCount is set to -1, during MinInstanceCount computation -1 is first converted into the number of nodes on which the instances are allowed to be placed according to the placement constraints on the service.",
    ).nullish(),
    "minInstancePercentage": z.string().describe(
      "MinInstancePercentage is the minimum percentage of InstanceCount that must be up to meet the EnsureAvailability safety check during operations like upgrade or deactivate node. The actual number that is used is max( MinInstanceCount, ceil( MinInstancePercentage/100.0 * InstanceCount) ). Note, if InstanceCount is set to -1, during MinInstancePercentage computation, -1 is first converted into the number of nodes on which the instances are allowed to be placed according to the placement constraints on the service.",
    ).nullish(),
  }).describe("The service resource properties.").nullish(),
  "location": z.string().describe(
    "It will be deprecated in New API, resource location depends on the parent resource. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Azure resource tags. Set at create; cannot change.",
  ).nullish(),
  "systemData": SystemDataInput.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/clusters/applications/services. Registered at `@swamp/azure/servicefabric/cluster-application-service`. */
export const model = {
  type: "@swamp/azure/servicefabric/cluster-application-service",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ServiceFabric/clusters/applications/services as last read from Azure",
      schema: ServiceResource,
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
        "A cluster-application-service found by list, named from its ARM ID",
      schema: ServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-application-service, or converge it to the definition (PUT is idempotent).",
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
        "Get a Service Fabric service resource created or in the process of being created in the Service Fabric application resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-application-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a Service Fabric service resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric service resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-application-service resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
