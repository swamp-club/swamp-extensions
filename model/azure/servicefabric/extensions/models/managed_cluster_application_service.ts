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

// Auto-generated extension model for @swamp/azure/servicefabric/managed-cluster-application-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric/managedClusters/applications/services.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "list:listByApplications": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
  },
  "restartReplica": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}/restartReplica",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "partitionId",
        "wire": "partitionId",
      },
      {
        "arg": "replicaIds",
        "wire": "replicaIds",
      },
      {
        "arg": "restartKind",
        "wire": "restartKind",
      },
      {
        "arg": "forceRestart",
        "wire": "forceRestart",
      },
      {
        "arg": "timeout",
        "wire": "timeout",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "managedClusters/applications/services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabric/managedClusters/{clusterName}/applications/{applicationName}/services/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "applicationName": "applicationName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
      "2021-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.placementConstraints",
        "2021-05-01",
        null,
      ],
      [
        "properties.correlationScheme",
        "2021-05-01",
        null,
      ],
      [
        "properties.correlationScheme[].scheme",
        "2021-05-01",
        null,
      ],
      [
        "properties.correlationScheme[].serviceName",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].weight",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].primaryDefaultLoad",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].secondaryDefaultLoad",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceLoadMetrics[].defaultLoad",
        "2021-05-01",
        null,
      ],
      [
        "properties.servicePlacementPolicies",
        "2021-05-01",
        null,
      ],
      [
        "properties.servicePlacementPolicies[].type",
        "2021-05-01",
        null,
      ],
      [
        "properties.defaultMoveCost",
        "2021-05-01",
        null,
      ],
      [
        "properties.scalingPolicies",
        "2021-05-01",
        null,
      ],
      [
        "properties.scalingPolicies[].scalingMechanism",
        "2021-05-01",
        null,
      ],
      [
        "properties.scalingPolicies[].scalingMechanism.kind",
        "2021-05-01",
        null,
      ],
      [
        "properties.scalingPolicies[].scalingTrigger",
        "2021-05-01",
        null,
      ],
      [
        "properties.scalingPolicies[].scalingTrigger.kind",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceKind",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceTypeName",
        "2021-05-01",
        null,
      ],
      [
        "properties.partitionDescription",
        "2021-05-01",
        null,
      ],
      [
        "properties.partitionDescription.partitionScheme",
        "2021-05-01",
        null,
      ],
      [
        "properties.servicePackageActivationMode",
        "2021-05-01",
        null,
      ],
      [
        "properties.serviceDnsName",
        "2024-04-01",
        null,
      ],
      [
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "location",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceCorrelationInput = z.object({
  "scheme": z.string().describe(
    "The ServiceCorrelationScheme which describes the relationship between this service and the service specified via ServiceName. Known values: AlignedAffinity, NonAlignedAffinity.",
  ),
  "serviceName": z.string().describe(
    "The Arm Resource ID of the service that the correlation relationship is established with.",
  ),
});

const ServiceLoadMetricInput = z.object({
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

const ServicePlacementPolicyInput = z.looseObject({
  "type": z.string().describe(
    "Known values: InvalidDomain, RequiredDomain, PreferredPrimaryDomain, RequiredDomainDistribution, NonPartiallyPlaceService.",
  ),
});

const ScalingMechanismInput = z.looseObject({
  "kind": z.string().describe(
    "Known values: ScalePartitionInstanceCount, AddRemoveIncrementalNamedPartition.",
  ),
});

const ScalingTriggerInput = z.looseObject({
  "kind": z.string().describe(
    "Known values: AveragePartitionLoadTrigger, AverageServiceLoadTrigger.",
  ),
});

const ScalingPolicyInput = z.object({
  "scalingMechanism": ScalingMechanismInput.describe(
    "Specifies the mechanism associated with this scaling policy",
  ),
  "scalingTrigger": ScalingTriggerInput.describe(
    "Specifies the trigger associated with this scaling policy.",
  ),
});

const PartitionInput = z.looseObject({
  "partitionScheme": z.string().describe(
    "Known values: Singleton, UniformInt64Range, Named.",
  ),
});

const ServiceResourcePropertiesInput = z.looseObject({
  "placementConstraints": z.string().describe(
    'The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".',
  ).nullish(),
  "correlationScheme": z.array(ServiceCorrelationInput).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricInput).describe(
    "The service load metrics is given as an array of ServiceLoadMetric objects.",
  ).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyInput).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "defaultMoveCost": z.string().describe(
    "Specifies the move cost for the service. Known values: Zero, Low, Medium, High.",
  ).nullish(),
  "scalingPolicies": z.array(ScalingPolicyInput).describe(
    "Scaling policies for this service.",
  ).nullish(),
  "serviceKind": z.string().describe(
    "The kind of service (Stateless or Stateful). Known values: Stateless, Stateful.",
  ),
  "serviceTypeName": z.string().describe("The name of the service type"),
  "partitionDescription": PartitionInput.describe(
    "Describes how the service is partitioned.",
  ),
  "servicePackageActivationMode": z.string().describe(
    "The activation Mode of the service package Known values: SharedProcess, ExclusiveProcess.",
  ).nullish(),
  "serviceDnsName": z.string().describe(
    "Dns name used for the service. If this is specified, then the DNS name can be used to return the IP addresses of service endpoints for application layer protocols (e.g., HTTP).\nWhen updating serviceDnsName, old name may be temporarily resolvable. However, rely on new name.\nWhen removing serviceDnsName, removed name may temporarily be resolvable. Do not rely on the name being unresolvable.",
  ).nullish(),
});

const ServiceCorrelationCreate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "serviceName": z.string().nullish(),
});

const ServiceLoadMetricCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "weight": z.string().nullish(),
  "primaryDefaultLoad": z.number().int().nullish(),
  "secondaryDefaultLoad": z.number().int().nullish(),
  "defaultLoad": z.number().int().nullish(),
});

const ServicePlacementInvalidDomainPolicyCreate: z.ZodType = z.object({
  "type": z.literal("InvalidDomain"),
  "domainName": z.string().nullish(),
});

const ServicePlacementRequiredDomainPolicyCreate: z.ZodType = z.object({
  "type": z.literal("RequiredDomain"),
  "domainName": z.string().nullish(),
});

const ServicePlacementPreferPrimaryDomainPolicyCreate: z.ZodType = z.object({
  "type": z.literal("PreferredPrimaryDomain"),
  "domainName": z.string().nullish(),
});

const ServicePlacementRequireDomainDistributionPolicyCreate: z.ZodType = z
  .object({
    "type": z.literal("RequiredDomainDistribution"),
    "domainName": z.string().nullish(),
  });

const ServicePlacementNonPartiallyPlaceServicePolicyCreate: z.ZodType = z
  .object({
    "type": z.literal("NonPartiallyPlaceService"),
  });

const ServicePlacementPolicyCreate: z.ZodType = z.union([
  ServicePlacementInvalidDomainPolicyCreate,
  ServicePlacementRequiredDomainPolicyCreate,
  ServicePlacementPreferPrimaryDomainPolicyCreate,
  ServicePlacementRequireDomainDistributionPolicyCreate,
  ServicePlacementNonPartiallyPlaceServicePolicyCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AddRemoveIncrementalNamedPartitionScalingMechanismCreate: z.ZodType = z
  .object({
    "kind": z.literal("AddRemoveIncrementalNamedPartition"),
    "minPartitionCount": z.number().int().nullish(),
    "maxPartitionCount": z.number().int().nullish(),
    "scaleIncrement": z.number().int().nullish(),
  });

const PartitionInstanceCountScaleMechanismCreate: z.ZodType = z.object({
  "kind": z.literal("ScalePartitionInstanceCount"),
  "minInstanceCount": z.number().int().nullish(),
  "maxInstanceCount": z.number().int().nullish(),
  "scaleIncrement": z.number().int().nullish(),
});

const ScalingMechanismCreate: z.ZodType = z.union([
  AddRemoveIncrementalNamedPartitionScalingMechanismCreate,
  PartitionInstanceCountScaleMechanismCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const AveragePartitionLoadScalingTriggerCreate: z.ZodType = z.object({
  "kind": z.literal("AveragePartitionLoadTrigger"),
  "metricName": z.string().nullish(),
  "lowerLoadThreshold": z.number().nullish(),
  "upperLoadThreshold": z.number().nullish(),
  "scaleInterval": z.string().nullish(),
});

const AverageServiceLoadScalingTriggerCreate: z.ZodType = z.object({
  "kind": z.literal("AverageServiceLoadTrigger"),
  "metricName": z.string().nullish(),
  "lowerLoadThreshold": z.number().nullish(),
  "upperLoadThreshold": z.number().nullish(),
  "scaleInterval": z.string().nullish(),
  "useOnlyPrimaryLoad": z.boolean().nullish(),
});

const ScalingTriggerCreate: z.ZodType = z.union([
  AveragePartitionLoadScalingTriggerCreate,
  AverageServiceLoadScalingTriggerCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const ScalingPolicyCreate: z.ZodType = z.object({
  "scalingMechanism": ScalingMechanismCreate.nullish(),
  "scalingTrigger": ScalingTriggerCreate.nullish(),
});

const UniformInt64RangePartitionSchemeCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("UniformInt64Range"),
  "count": z.number().int().nullish(),
  "lowKey": z.number().int().nullish(),
  "highKey": z.number().int().nullish(),
});

const SingletonPartitionSchemeCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("Singleton"),
});

const NamedPartitionSchemeCreate: z.ZodType = z.object({
  "partitionScheme": z.literal("Named"),
  "names": z.array(z.string()).nullish(),
});

const PartitionCreate: z.ZodType = z.union([
  UniformInt64RangePartitionSchemeCreate,
  SingletonPartitionSchemeCreate,
  NamedPartitionSchemeCreate,
  z.object({
    "partitionScheme": z.string().nullish(),
  }),
]);

const StatefulServicePropertiesCreate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationCreate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricCreate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyCreate).nullish(),
  "defaultMoveCost": z.string().nullish(),
  "scalingPolicies": z.array(ScalingPolicyCreate).nullish(),
  "serviceKind": z.literal("Stateful"),
  "serviceTypeName": z.string().nullish(),
  "partitionDescription": PartitionCreate.nullish(),
  "servicePackageActivationMode": z.string().nullish(),
  "serviceDnsName": z.string().nullish(),
  "hasPersistedState": z.boolean().nullish(),
  "targetReplicaSetSize": z.number().int().nullish(),
  "minReplicaSetSize": z.number().int().nullish(),
  "replicaRestartWaitDuration": z.string().nullish(),
  "quorumLossWaitDuration": z.string().nullish(),
  "standByReplicaKeepDuration": z.string().nullish(),
  "servicePlacementTimeLimit": z.string().nullish(),
});

const StatelessServicePropertiesCreate: z.ZodType = z.object({
  "placementConstraints": z.string().nullish(),
  "correlationScheme": z.array(ServiceCorrelationCreate).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetricCreate).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicyCreate).nullish(),
  "defaultMoveCost": z.string().nullish(),
  "scalingPolicies": z.array(ScalingPolicyCreate).nullish(),
  "serviceKind": z.literal("Stateless"),
  "serviceTypeName": z.string().nullish(),
  "partitionDescription": PartitionCreate.nullish(),
  "servicePackageActivationMode": z.string().nullish(),
  "serviceDnsName": z.string().nullish(),
  "instanceCount": z.number().int().nullish(),
  "minInstanceCount": z.number().int().nullish(),
  "minInstancePercentage": z.number().int().nullish(),
});

const ServiceResourcePropertiesCreate: z.ZodType = z.union([
  StatefulServicePropertiesCreate,
  StatelessServicePropertiesCreate,
  z.object({
    "placementConstraints": z.string().nullish(),
    "correlationScheme": z.array(ServiceCorrelationCreate).nullish(),
    "serviceLoadMetrics": z.array(ServiceLoadMetricCreate).nullish(),
    "servicePlacementPolicies": z.array(ServicePlacementPolicyCreate).nullish(),
    "defaultMoveCost": z.string().nullish(),
    "scalingPolicies": z.array(ScalingPolicyCreate).nullish(),
    "serviceKind": z.string().nullish(),
    "serviceTypeName": z.string().nullish(),
    "partitionDescription": PartitionCreate.nullish(),
    "servicePackageActivationMode": z.string().nullish(),
    "serviceDnsName": z.string().nullish(),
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

const ServiceCorrelation = z.looseObject({
  "scheme": z.string().describe(
    "The ServiceCorrelationScheme which describes the relationship between this service and the service specified via ServiceName.",
  ).nullish(),
  "serviceName": z.string().describe(
    "The Arm Resource ID of the service that the correlation relationship is established with.",
  ).nullish(),
});

const ServiceLoadMetric = z.looseObject({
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

const ServicePlacementPolicy = z.looseObject({
  "type": z.string().nullish(),
});

const ScalingMechanism = z.looseObject({
  "kind": z.string().nullish(),
});

const ScalingTrigger = z.looseObject({
  "kind": z.string().nullish(),
});

const ScalingPolicy = z.looseObject({
  "scalingMechanism": ScalingMechanism.describe(
    "Specifies the mechanism associated with this scaling policy",
  ).nullish(),
  "scalingTrigger": ScalingTrigger.describe(
    "Specifies the trigger associated with this scaling policy.",
  ).nullish(),
});

const Partition = z.looseObject({
  "partitionScheme": z.string().nullish(),
});

const ServiceResourceProperties = z.looseObject({
  "placementConstraints": z.string().describe(
    'The placement constraints as a string. Placement constraints are boolean expressions on node properties and allow for restricting a service to particular nodes based on the service requirements. For example, to place a service on nodes where NodeType is blue specify the following: "NodeColor == blue)".',
  ).nullish(),
  "correlationScheme": z.array(ServiceCorrelation).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "serviceLoadMetrics": z.array(ServiceLoadMetric).describe(
    "The service load metrics is given as an array of ServiceLoadMetric objects.",
  ).nullish(),
  "servicePlacementPolicies": z.array(ServicePlacementPolicy).describe(
    "A list that describes the correlation of the service with other services.",
  ).nullish(),
  "defaultMoveCost": z.string().describe(
    "Specifies the move cost for the service.",
  ).nullish(),
  "scalingPolicies": z.array(ScalingPolicy).describe(
    "Scaling policies for this service.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response",
  ).nullish(),
  "serviceKind": z.string().describe(
    "The kind of service (Stateless or Stateful).",
  ).nullish(),
  "serviceTypeName": z.string().describe("The name of the service type")
    .nullish(),
  "partitionDescription": Partition.describe(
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServiceResourcePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the managed-cluster-application-service (path parameter serviceName).",
  ).optional(),
  "properties": ServiceResourcePropertiesInput.describe(
    "The service resource properties.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabric/managedClusters/applications/services. Registered at `@swamp/azure/servicefabric/managed-cluster-application-service`. */
export const model = {
  type: "@swamp/azure/servicefabric/managed-cluster-application-service",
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
        "Microsoft.ServiceFabric/managedClusters/applications/services as last read from Azure",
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
        "A managed-cluster-application-service found by list, named from its ARM ID",
      schema: ServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-cluster-application-service, or converge it to the definition (PUT is idempotent).",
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
        "Get a Service Fabric service resource created or in the process of being created in the Service Fabric managed application resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-application-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the tags of a service resource of a given managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Service Fabric managed service resource with the specified name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster-application-service resources; each is stored as an item named from its ARM ID. Operations: listByApplications.",
      arguments: z.object({
        listOperation: z.enum(["listByApplications"]).default(
          "listByApplications",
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
    "restartReplica": {
      description:
        "Restarts one or more replicas of a Service Fabric managed service.",
      arguments: z.object({
        "partitionId": z.string().describe("The ID of the partition.")
          .nullish(),
        "replicaIds": z.array(z.number().int()).describe(
          "The IDs of the replicas to be restarted.",
        ).nullish(),
        "restartKind": z.string().describe(
          "The kind of restart to perform. Known values: Simultaneous.",
        ).nullish(),
        "forceRestart": z.boolean().describe(
          "If true, the restart operation will be forced. Use this option with care, as it may cause data loss.",
        ).nullish(),
        "timeout": z.number().int().describe(
          "The server timeout for performing the operation in seconds. This timeout specifies the time duration that the client is willing to wait for the requested operation to complete. The default value for this parameter is 60 seconds.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartReplica"],
          "restartReplica",
          args,
          true,
        ),
    },
  },
};
