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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-managed-namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/managedNamespaces.
 *
 * A fleet managed namespace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces/{managedNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces/{managedNamespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces/{managedNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces/{managedNamespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/managedNamespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/managedNamespaces/{managedNamespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "managedNamespaceName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.propagationPolicy.placementProfile.defaultClusterResourcePlacement.rolloutStrategy",
        "2026-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceQuotaInput: z.ZodType = z.object({
  "cpuRequest": z.string().describe(
    "The CPU request for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu",
  ).nullish(),
  "cpuLimit": z.string().describe(
    "The CPU limit for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu",
  ).nullish(),
  "memoryRequest": z.string().describe(
    "The memory request for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory",
  ).nullish(),
  "memoryLimit": z.string().describe(
    "The memory limit for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory",
  ).nullish(),
});

const NetworkPolicyInput: z.ZodType = z.object({
  "ingress": z.string().describe(
    "The ingress policy for the managed namespace. Known values: AllowAll, DenyAll, AllowSameNamespace.",
  ).nullish(),
  "egress": z.string().describe(
    "The egress policy for the managed namespace. Known values: AllowAll, DenyAll, AllowSameNamespace.",
  ).nullish(),
});

const ManagedNamespacePropertiesInput: z.ZodType = z.object({
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels for the fleet managed namespace.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations for the fleet managed namespace.",
  ).nullish(),
  "defaultResourceQuota": ResourceQuotaInput.describe(
    "The default resource quota for the fleet managed namespace.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPolicyInput.describe(
    "The default network policy for the fleet managed namespace.",
  ).nullish(),
});

const LabelSelectorRequirementInput: z.ZodType = z.object({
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

const LabelSelectorInput: z.ZodType = z.object({
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementInput).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const PropertySelectorRequirementInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Name is the name of the property; it should be a Kubernetes label name.",
  ),
  "operator": z.string().describe(
    "Operator specifies the relationship between a cluster's observed value of the specified property and the values given in the requirement. Known values: Gt, Ge, Eq, Ne, Lt, Le.",
  ),
  "values": z.array(z.string()).describe(
    "Values are a list of values of the specified property which Fleet will compare against the observed values of individual member clusters in accordance with the given operator. At this moment, each value should be a Kubernetes quantity. For more information, see https://pkg.go.dev/k8s.io/apimachinery/pkg/api/resource#Quantity. If the operator is Gt (greater than), Ge (greater than or equal to), Lt (less than), or `Le` (less than or equal to), Eq (equal to), or Ne (ne), exactly one value must be specified in the list.",
  ),
});

const PropertySelectorInput: z.ZodType = z.object({
  "matchExpressions": z.array(PropertySelectorRequirementInput).describe(
    "MatchExpressions is an array of PropertySelectorRequirements. The requirements are AND'd.",
  ),
});

const ClusterSelectorTermInput: z.ZodType = z.object({
  "labelSelector": LabelSelectorInput.describe(
    "LabelSelector is a label query over all the joined member clusters. Clusters matching the query are selected. If you specify both label and property selectors in the same term, the results are AND'd.",
  ).nullish(),
  "propertySelector": PropertySelectorInput.describe(
    "PropertySelector is a property query over all joined member clusters. Clusters matching the query are selected. If you specify both label and property selectors in the same term, the results are AND'd. At this moment, PropertySelector can only be used with `RequiredDuringSchedulingIgnoredDuringExecution` affinity terms. This field is beta-level; it is for the property-based scheduling feature and is only functional when a property provider is enabled in the deployment.",
  ).nullish(),
});

const ClusterSelectorInput: z.ZodType = z.object({
  "clusterSelectorTerms": z.array(ClusterSelectorTermInput).describe(
    "ClusterSelectorTerms is a list of cluster selector terms. The terms are `ORed`.",
  ),
});

const ClusterAffinityInput: z.ZodType = z.object({
  "requiredDuringSchedulingIgnoredDuringExecution": ClusterSelectorInput
    .describe(
      "If the affinity requirements specified by this field are not met at scheduling time, the resource will not be scheduled onto the cluster. If the affinity requirements specified by this field cease to be met at some point after the placement (e.g. due to an update), the system may or may not try to eventually remove the resource from the cluster.",
    ).nullish(),
});

const AffinityInput: z.ZodType = z.object({
  "clusterAffinity": ClusterAffinityInput.describe(
    "ClusterAffinity contains cluster affinity scheduling rules for the selected resources.",
  ).nullish(),
});

const TolerationInput: z.ZodType = z.object({
  "key": z.string().describe(
    "Key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator represents a key's relationship to the value. Valid operators are Exists and Equal. Defaults to Equal. Exists is equivalent to wildcard for value, so that a ClusterResourcePlacement can tolerate all taints of a particular category. Known values: Exists, Equal.",
  ).nullish(),
  "value": z.string().describe(
    "Value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.",
  ).nullish(),
  "effect": z.string().describe(
    "Effect indicates the taint effect to match. Empty means match all taint effects. When specified, only allowed value is NoSchedule. Known values: NoSchedule.",
  ).nullish(),
});

const PlacementPolicyInput: z.ZodType = z.object({
  "placementType": z.string().describe(
    'Type of placement. Can be "PickAll", "PickN" or "PickFixed". Default is PickAll. Known values: PickAll, PickFixed.',
  ).nullish(),
  "clusterNames": z.array(z.string()).describe(
    'ClusterNames contains a list of names of MemberCluster to place the selected resources. Only valid if the placement type is "PickFixed"',
  ).nullish(),
  "affinity": AffinityInput.describe(
    'Affinity contains cluster affinity scheduling rules. Defines which member clusters to place the selected resources. Only valid if the placement type is "PickAll" or "PickN".',
  ).nullish(),
  "tolerations": z.array(TolerationInput).describe(
    "If specified, the ClusterResourcePlacement's Tolerations. Tolerations cannot be updated or deleted. This field is beta-level and is for the taints and tolerations feature.",
  ).nullish(),
});

const ClusterUpdateStrategyReferenceInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of an existing cluster staged update strategy.",
  ).nullish(),
});

const RolloutStrategyInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of rollout strategy. Default is RollingUpdate. Known values: RollingUpdate, External.",
  ).nullish(),
  "clusterUpdateStrategy": ClusterUpdateStrategyReferenceInput.describe(
    "Reference to an existing cluster update strategy. Required when type is External.",
  ).nullish(),
});

const ClusterResourcePlacementSpecInput: z.ZodType = z.object({
  "policy": PlacementPolicyInput.describe(
    "Policy defines how to select member clusters to place the selected resources. If unspecified, all the joined member clusters are selected.",
  ).nullish(),
  "rolloutStrategy": RolloutStrategyInput.describe(
    "The rollout strategy configuration for the cluster resource placement.",
  ).nullish(),
});

const PlacementProfileInput: z.ZodType = z.object({
  "defaultClusterResourcePlacement": ClusterResourcePlacementSpecInput.describe(
    "The default ClusterResourcePlacement policy configuration.",
  ).nullish(),
});

const PropagationPolicyInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of the policy to be used. Default is Placement. Known values: Placement.",
  ),
  "placementProfile": PlacementProfileInput.describe(
    "The profile to be used for propagation via placement.",
  ).nullish(),
});

const FleetManagedNamespacePropertiesInput: z.ZodType = z.object({
  "managedNamespaceProperties": ManagedNamespacePropertiesInput.describe(
    "The namespace properties for the fleet managed namespace.",
  ).nullish(),
  "adoptionPolicy": z.string().describe(
    "Action if the managed namespace with the same name already exists. Default is Never. Known values: Never, IfIdentical, Always.",
  ),
  "deletePolicy": z.string().describe(
    "Delete options of a fleet managed namespace. Default is Keep. Known values: Keep, Delete.",
  ),
  "propagationPolicy": PropagationPolicyInput.describe(
    "The profile of the propagation to create the namespace.",
  ).nullish(),
});

const LabelSelectorRequirementPatchInput: z.ZodType = z.object({
  "key": z.string().describe(
    "key is the label key that the selector applies to.",
  ).nullish(),
  "operator": z.string().describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist. Known values: In, NotIn, Exists, DoesNotExist.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.",
  ).nullish(),
});

const LabelSelectorPatchInput: z.ZodType = z.object({
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementPatchInput).describe(
    "The label selector requirements that can be patched.",
  ).nullish(),
});

const PropertySelectorRequirementPatchInput: z.ZodType = z.object({
  "name": z.string().describe("The property name that can be patched.")
    .nullish(),
  "operator": z.string().describe(
    "The property selector operator that can be patched. Known values: Gt, Ge, Eq, Ne, Lt, Le.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "The property values that can be patched.",
  ).nullish(),
});

const PropertySelectorPatchInput: z.ZodType = z.object({
  "matchExpressions": z.array(PropertySelectorRequirementPatchInput).describe(
    "The property selector requirements that can be patched.",
  ).nullish(),
});

const ClusterSelectorTermPatchInput: z.ZodType = z.object({
  "labelSelector": LabelSelectorPatchInput.describe(
    "The label selector that can be patched.",
  ).nullish(),
  "propertySelector": PropertySelectorPatchInput.describe(
    "The property selector that can be patched.",
  ).nullish(),
});

const ResourceQuotaCreate: z.ZodType = z.object({
  "cpuRequest": z.string().nullish(),
  "cpuLimit": z.string().nullish(),
  "memoryRequest": z.string().nullish(),
  "memoryLimit": z.string().nullish(),
});

const NetworkPolicyCreate: z.ZodType = z.object({
  "ingress": z.string().nullish(),
  "egress": z.string().nullish(),
});

const ManagedNamespacePropertiesCreate: z.ZodType = z.object({
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).nullish(),
  "defaultResourceQuota": ResourceQuotaCreate.nullish(),
  "defaultNetworkPolicy": NetworkPolicyCreate.nullish(),
});

const LabelSelectorRequirementCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const LabelSelectorCreate: z.ZodType = z.object({
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementCreate).nullish(),
});

const PropertySelectorRequirementCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const PropertySelectorCreate: z.ZodType = z.object({
  "matchExpressions": z.array(PropertySelectorRequirementCreate).nullish(),
});

const ClusterSelectorTermCreate: z.ZodType = z.object({
  "labelSelector": LabelSelectorCreate.nullish(),
  "propertySelector": PropertySelectorCreate.nullish(),
});

const ClusterSelectorCreate: z.ZodType = z.object({
  "clusterSelectorTerms": z.array(ClusterSelectorTermCreate).nullish(),
});

const ClusterAffinityCreate: z.ZodType = z.object({
  "requiredDuringSchedulingIgnoredDuringExecution": ClusterSelectorCreate
    .nullish(),
});

const AffinityCreate: z.ZodType = z.object({
  "clusterAffinity": ClusterAffinityCreate.nullish(),
});

const TolerationCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
});

const PlacementPolicyCreate: z.ZodType = z.object({
  "placementType": z.string().nullish(),
  "clusterNames": z.array(z.string()).nullish(),
  "affinity": AffinityCreate.nullish(),
  "tolerations": z.array(TolerationCreate).nullish(),
});

const ClusterUpdateStrategyReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const RolloutStrategyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "clusterUpdateStrategy": ClusterUpdateStrategyReferenceCreate.nullish(),
});

const ClusterResourcePlacementSpecCreate: z.ZodType = z.object({
  "policy": PlacementPolicyCreate.nullish(),
  "rolloutStrategy": RolloutStrategyCreate.nullish(),
});

const PlacementProfileCreate: z.ZodType = z.object({
  "defaultClusterResourcePlacement": ClusterResourcePlacementSpecCreate
    .nullish(),
});

const PropagationPolicyCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "placementProfile": PlacementProfileCreate.nullish(),
});

const FleetManagedNamespacePropertiesCreate: z.ZodType = z.object({
  "managedNamespaceProperties": ManagedNamespacePropertiesCreate.nullish(),
  "adoptionPolicy": z.string().nullish(),
  "deletePolicy": z.string().nullish(),
  "propagationPolicy": PropagationPolicyCreate.nullish(),
});

const ResourceQuotaUpdate: z.ZodType = z.object({
  "cpuRequest": z.string().nullish(),
  "cpuLimit": z.string().nullish(),
  "memoryRequest": z.string().nullish(),
  "memoryLimit": z.string().nullish(),
});

const NetworkPolicyUpdate: z.ZodType = z.object({
  "ingress": z.string().nullish(),
  "egress": z.string().nullish(),
});

const ManagedNamespacePropertiesUpdate: z.ZodType = z.object({
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).nullish(),
  "defaultResourceQuota": ResourceQuotaUpdate.nullish(),
  "defaultNetworkPolicy": NetworkPolicyUpdate.nullish(),
});

const LabelSelectorRequirementPatchUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const LabelSelectorPatchUpdate: z.ZodType = z.object({
  "matchLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirementPatchUpdate).nullish(),
});

const PropertySelectorRequirementPatchUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const PropertySelectorPatchUpdate: z.ZodType = z.object({
  "matchExpressions": z.array(PropertySelectorRequirementPatchUpdate).nullish(),
});

const ClusterSelectorTermPatchUpdate: z.ZodType = z.object({
  "labelSelector": LabelSelectorPatchUpdate.nullish(),
  "propertySelector": PropertySelectorPatchUpdate.nullish(),
});

const ClusterSelectorPatchUpdate: z.ZodType = z.object({
  "clusterSelectorTerms": z.array(ClusterSelectorTermPatchUpdate).nullish(),
});

const ClusterAffinityPatchUpdate: z.ZodType = z.object({
  "requiredDuringSchedulingIgnoredDuringExecution": ClusterSelectorPatchUpdate
    .nullish(),
});

const AffinityPatchUpdate: z.ZodType = z.object({
  "clusterAffinity": ClusterAffinityPatchUpdate.nullish(),
});

const TolerationUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
  "effect": z.string().nullish(),
});

const PlacementPolicyPatchUpdate: z.ZodType = z.object({
  "placementType": z.string().nullish(),
  "clusterNames": z.array(z.string()).nullish(),
  "affinity": AffinityPatchUpdate.nullish(),
  "tolerations": z.array(TolerationUpdate).nullish(),
});

const ClusterUpdateStrategyReferenceUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const RolloutStrategyUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "clusterUpdateStrategy": ClusterUpdateStrategyReferenceUpdate.nullish(),
});

const ClusterResourcePlacementSpecPatchUpdate: z.ZodType = z.object({
  "policy": PlacementPolicyPatchUpdate.nullish(),
  "rolloutStrategy": RolloutStrategyUpdate.nullish(),
});

const PlacementProfilePatchUpdate: z.ZodType = z.object({
  "defaultClusterResourcePlacement": ClusterResourcePlacementSpecPatchUpdate
    .nullish(),
});

const PropagationPolicyPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "placementProfile": PlacementProfilePatchUpdate.nullish(),
});

const FleetManagedNamespacePropertiesPatchUpdate: z.ZodType = z.object({
  "managedNamespaceProperties": ManagedNamespacePropertiesUpdate.nullish(),
  "adoptionPolicy": z.string().nullish(),
  "deletePolicy": z.string().nullish(),
  "propagationPolicy": PropagationPolicyPatchUpdate.nullish(),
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

const ResourceQuota: z.ZodType = z.looseObject({
  "cpuRequest": z.string().describe(
    "The CPU request for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu",
  ).nullish(),
  "cpuLimit": z.string().describe(
    "The CPU limit for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-cpu",
  ).nullish(),
  "memoryRequest": z.string().describe(
    "The memory request for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory",
  ).nullish(),
  "memoryLimit": z.string().describe(
    "The memory limit for the managed namespace. See more at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#meaning-of-memory",
  ).nullish(),
});

const NetworkPolicy: z.ZodType = z.looseObject({
  "ingress": z.string().describe(
    "The ingress policy for the managed namespace.",
  ).nullish(),
  "egress": z.string().describe("The egress policy for the managed namespace.")
    .nullish(),
});

const ManagedNamespaceProperties: z.ZodType = z.looseObject({
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels for the fleet managed namespace.",
  ).nullish(),
  "annotations": z.record(z.string(), z.string().nullable()).describe(
    "The annotations for the fleet managed namespace.",
  ).nullish(),
  "defaultResourceQuota": ResourceQuota.describe(
    "The default resource quota for the fleet managed namespace.",
  ).nullish(),
  "defaultNetworkPolicy": NetworkPolicy.describe(
    "The default network policy for the fleet managed namespace.",
  ).nullish(),
});

const LabelSelectorRequirement: z.ZodType = z.looseObject({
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

const LabelSelector: z.ZodType = z.looseObject({
  "matchLabels": z.record(z.string(), z.string().nullable()).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ).nullish(),
  "matchExpressions": z.array(LabelSelectorRequirement).describe(
    "matchExpressions is a list of label selector requirements. The requirements are ANDed.",
  ).nullish(),
});

const PropertySelectorRequirement: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "Name is the name of the property; it should be a Kubernetes label name.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator specifies the relationship between a cluster's observed value of the specified property and the values given in the requirement.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Values are a list of values of the specified property which Fleet will compare against the observed values of individual member clusters in accordance with the given operator. At this moment, each value should be a Kubernetes quantity. For more information, see https://pkg.go.dev/k8s.io/apimachinery/pkg/api/resource#Quantity. If the operator is Gt (greater than), Ge (greater than or equal to), Lt (less than), or `Le` (less than or equal to), Eq (equal to), or Ne (ne), exactly one value must be specified in the list.",
  ).nullish(),
});

const PropertySelector: z.ZodType = z.looseObject({
  "matchExpressions": z.array(PropertySelectorRequirement).describe(
    "MatchExpressions is an array of PropertySelectorRequirements. The requirements are AND'd.",
  ).nullish(),
});

const ClusterSelectorTerm: z.ZodType = z.looseObject({
  "labelSelector": LabelSelector.describe(
    "LabelSelector is a label query over all the joined member clusters. Clusters matching the query are selected. If you specify both label and property selectors in the same term, the results are AND'd.",
  ).nullish(),
  "propertySelector": PropertySelector.describe(
    "PropertySelector is a property query over all joined member clusters. Clusters matching the query are selected. If you specify both label and property selectors in the same term, the results are AND'd. At this moment, PropertySelector can only be used with `RequiredDuringSchedulingIgnoredDuringExecution` affinity terms. This field is beta-level; it is for the property-based scheduling feature and is only functional when a property provider is enabled in the deployment.",
  ).nullish(),
});

const ClusterSelector: z.ZodType = z.looseObject({
  "clusterSelectorTerms": z.array(ClusterSelectorTerm).describe(
    "ClusterSelectorTerms is a list of cluster selector terms. The terms are `ORed`.",
  ).nullish(),
});

const ClusterAffinity: z.ZodType = z.looseObject({
  "requiredDuringSchedulingIgnoredDuringExecution": ClusterSelector.describe(
    "If the affinity requirements specified by this field are not met at scheduling time, the resource will not be scheduled onto the cluster. If the affinity requirements specified by this field cease to be met at some point after the placement (e.g. due to an update), the system may or may not try to eventually remove the resource from the cluster.",
  ).nullish(),
});

const Affinity: z.ZodType = z.looseObject({
  "clusterAffinity": ClusterAffinity.describe(
    "ClusterAffinity contains cluster affinity scheduling rules for the selected resources.",
  ).nullish(),
});

const Toleration: z.ZodType = z.looseObject({
  "key": z.string().describe(
    "Key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator represents a key's relationship to the value. Valid operators are Exists and Equal. Defaults to Equal. Exists is equivalent to wildcard for value, so that a ClusterResourcePlacement can tolerate all taints of a particular category.",
  ).nullish(),
  "value": z.string().describe(
    "Value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.",
  ).nullish(),
  "effect": z.string().describe(
    "Effect indicates the taint effect to match. Empty means match all taint effects. When specified, only allowed value is NoSchedule.",
  ).nullish(),
});

const PlacementPolicy: z.ZodType = z.looseObject({
  "placementType": z.string().describe(
    'Type of placement. Can be "PickAll", "PickN" or "PickFixed". Default is PickAll.',
  ).nullish(),
  "clusterNames": z.array(z.string()).describe(
    'ClusterNames contains a list of names of MemberCluster to place the selected resources. Only valid if the placement type is "PickFixed"',
  ).nullish(),
  "affinity": Affinity.describe(
    'Affinity contains cluster affinity scheduling rules. Defines which member clusters to place the selected resources. Only valid if the placement type is "PickAll" or "PickN".',
  ).nullish(),
  "tolerations": z.array(Toleration).describe(
    "If specified, the ClusterResourcePlacement's Tolerations. Tolerations cannot be updated or deleted. This field is beta-level and is for the taints and tolerations feature.",
  ).nullish(),
});

const ClusterUpdateStrategyReference: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of an existing cluster staged update strategy.",
  ).nullish(),
});

const RolloutStrategy: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of rollout strategy. Default is RollingUpdate.",
  ).nullish(),
  "clusterUpdateStrategy": ClusterUpdateStrategyReference.describe(
    "Reference to an existing cluster update strategy. Required when type is External.",
  ).nullish(),
});

const ClusterResourcePlacementSpec: z.ZodType = z.looseObject({
  "policy": PlacementPolicy.describe(
    "Policy defines how to select member clusters to place the selected resources. If unspecified, all the joined member clusters are selected.",
  ).nullish(),
  "rolloutStrategy": RolloutStrategy.describe(
    "The rollout strategy configuration for the cluster resource placement.",
  ).nullish(),
});

const PlacementProfile: z.ZodType = z.looseObject({
  "defaultClusterResourcePlacement": ClusterResourcePlacementSpec.describe(
    "The default ClusterResourcePlacement policy configuration.",
  ).nullish(),
});

const PropagationPolicy: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of the policy to be used. Default is Placement.",
  ).nullish(),
  "placementProfile": PlacementProfile.describe(
    "The profile to be used for propagation via placement.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const FleetManagedNamespaceStatus: z.ZodType = z.looseObject({
  "lastOperationId": z.string().describe(
    "The last operation ID for the fleet managed namespace",
  ).nullish(),
  "lastOperationError": ErrorDetail.describe(
    "The last operation error of the fleet managed namespace",
  ).nullish(),
});

const FleetManagedNamespaceProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "managedNamespaceProperties": ManagedNamespaceProperties.describe(
    "The namespace properties for the fleet managed namespace.",
  ).nullish(),
  "adoptionPolicy": z.string().describe(
    "Action if the managed namespace with the same name already exists. Default is Never.",
  ).nullish(),
  "deletePolicy": z.string().describe(
    "Delete options of a fleet managed namespace. Default is Keep.",
  ).nullish(),
  "propagationPolicy": PropagationPolicy.describe(
    "The profile of the propagation to create the namespace.",
  ).nullish(),
  "status": FleetManagedNamespaceStatus.describe(
    "Status information of the last operation for fleet managed namespace.",
  ).nullish(),
  "portalFqdn": z.string().describe("The Azure Portal FQDN of the Fleet hub.")
    .nullish(),
});

const FleetManagedNamespace: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the fleet managed namespace resource.",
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
  "properties": FleetManagedNamespaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FleetManagedNamespacePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FleetManagedNamespacePropertiesPatchUpdate.nullish(),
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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-managed-namespace (path parameter managedNamespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "managedNamespaceProperties": ManagedNamespacePropertiesInput.describe(
      "The namespace properties for the fleet managed namespace.",
    ).nullish(),
    "adoptionPolicy": z.string().describe(
      "Action if the managed namespace with the same name already exists. Default is Never. Known values: Never, IfIdentical, Always.",
    ).nullish(),
    "deletePolicy": z.string().describe(
      "Delete options of a fleet managed namespace. Default is Keep. Known values: Keep, Delete.",
    ).nullish(),
    "propagationPolicy": z.object({
      "type": z.string().describe(
        "The type of the policy to be used. Default is Placement. Known values: Placement.",
      ).nullish(),
      "placementProfile": z.object({
        "defaultClusterResourcePlacement": z.object({
          "policy": z.object({
            "placementType": z.string().describe(
              'Type of placement. Can be "PickAll", "PickN" or "PickFixed". Default is PickAll. Known values: PickAll, PickFixed.',
            ).nullish(),
            "clusterNames": z.array(z.string()).describe(
              'ClusterNames contains a list of names of MemberCluster to place the selected resources. Only valid if the placement type is "PickFixed"',
            ).nullish(),
            "affinity": z.object({
              "clusterAffinity": z.object({
                "requiredDuringSchedulingIgnoredDuringExecution": z.object({
                  "clusterSelectorTerms": z.union([
                    z.array(ClusterSelectorTermInput),
                    z.array(ClusterSelectorTermPatchInput),
                  ]).describe(
                    "ClusterSelectorTerms is a list of cluster selector terms. The terms are `ORed`.",
                  ).nullish(),
                }).describe(
                  "If the affinity requirements specified by this field are not met at scheduling time, the resource will not be scheduled onto the cluster. If the affinity requirements specified by this field cease to be met at some point after the placement (e.g. due to an update), the system may or may not try to eventually remove the resource from the cluster.",
                ).nullish(),
              }).describe(
                "ClusterAffinity contains cluster affinity scheduling rules for the selected resources.",
              ).nullish(),
            }).describe(
              'Affinity contains cluster affinity scheduling rules. Defines which member clusters to place the selected resources. Only valid if the placement type is "PickAll" or "PickN".',
            ).nullish(),
            "tolerations": z.array(TolerationInput).describe(
              "If specified, the ClusterResourcePlacement's Tolerations. Tolerations cannot be updated or deleted. This field is beta-level and is for the taints and tolerations feature.",
            ).nullish(),
          }).describe(
            "Policy defines how to select member clusters to place the selected resources. If unspecified, all the joined member clusters are selected.",
          ).nullish(),
          "rolloutStrategy": RolloutStrategyInput.describe(
            "The rollout strategy configuration for the cluster resource placement.",
          ).nullish(),
        }).describe(
          "The default ClusterResourcePlacement policy configuration.",
        ).nullish(),
      }).describe("The profile to be used for propagation via placement.")
        .nullish(),
    }).describe("The profile of the propagation to create the namespace.")
      .nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/managedNamespaces. Registered at `@swamp/azure/containerservice/fleet-managed-namespace`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-managed-namespace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ContainerService/fleets/managedNamespaces as last read from Azure",
      schema: FleetManagedNamespace,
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
        "A fleet-managed-namespace found by list, named from its ARM ID",
      schema: FleetManagedNamespace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-managed-namespace, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a FleetManagedNamespace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-managed-namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FleetManagedNamespace",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FleetManagedNamespace",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-managed-namespace resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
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
