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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/kubernetes-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/kubernetesResources.
 *
 * ARM resource representing a Kubernetes Resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/kubernetesResources/{kubernetesResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/kubernetesResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "kubernetesResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/kubernetesResources/{kubernetesResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "kubernetesResourceName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const KubernetesMapEntry = z.looseObject({
  "name": z.string().describe("Map key.").nullish(),
  "value": z.string().describe("Map value.").nullish(),
});

const OwnerReference = z.looseObject({
  "apiVersion": z.string().describe(
    "API version of the owner (e.g., 'apps/v1').",
  ).nullish(),
  "kind": z.string().describe("Kind of the owner (e.g., 'ReplicaSet').")
    .nullish(),
  "name": z.string().describe("Name of the owner object.").nullish(),
  "uid": z.string().describe("UID of the owner object.").nullish(),
  "controller": z.boolean().describe(
    "True when this owner manages the lifecycle of the referencing object.",
  ).nullish(),
  "blockOwnerDeletion": z.boolean().describe(
    "If true, deletion of the owner is blocked until this reference is removed.",
  ).nullish(),
});

const KubernetesObjectMeta = z.looseObject({
  "name": z.string().describe(
    "Name of the Kubernetes object, unique within its namespace.",
  ).nullish(),
  "namespaceName": z.string().describe(
    "Namespace the object belongs to.\nEmpty for cluster-scoped resources such as Node and Namespace.",
  ).nullish(),
  "uid": z.string().describe(
    "Immutable UID assigned by the Kubernetes API server.",
  ).nullish(),
  "resourceVersion": z.string().describe(
    "Opaque version string used for optimistic concurrency.\nClients must treat this as opaque and pass it unmodified on updates.",
  ).nullish(),
  "generation": z.number().int().describe(
    "Sequence number incremented each time the object spec changes.",
  ).nullish(),
  "creationTimestamp": z.string().describe(
    "UTC timestamp when the object was created.",
  ).nullish(),
  "deletionTimestamp": z.string().describe(
    "UTC timestamp set when a graceful deletion has been requested.\nAbsent when the object is not being deleted.",
  ).nullish(),
  "labels": z.array(KubernetesMapEntry).describe(
    "User-defined key/value pairs used for selection and grouping.",
  ).nullish(),
  "annotations": z.array(KubernetesMapEntry).describe(
    "Key/value pairs for non-identifying auxiliary metadata.",
  ).nullish(),
  "ownerReferences": z.array(OwnerReference).describe(
    "References to the objects that own this object (e.g., the ReplicaSet that owns a Pod).",
  ).nullish(),
  "finalizers": z.array(z.string()).describe(
    "Named lifecycle hooks that must be resolved before the object is deleted.",
  ).nullish(),
});

const ContainerPortInfo = z.looseObject({
  "containerPort": z.number().int().describe(
    "Port number exposed inside the container.",
  ).nullish(),
  "protocol": z.string().describe("Network protocol for this port.").nullish(),
  "name": z.string().describe("Optional name for this port.").nullish(),
  "hostPort": z.number().int().describe(
    "Port number to expose on the host node.",
  ).nullish(),
  "hostIp": z.string().describe("Host IP to bind the hostPort on.").nullish(),
});

const EnvVar = z.looseObject({
  "name": z.string().describe("Name of the environment variable.").nullish(),
  "value": z.string().describe(
    "Literal string value. Non-secret environment variables only.",
  ).nullish(),
});

const EnvFromSource = z.looseObject({
  "configMapRef": z.string().describe(
    "Name of the ConfigMap whose keys are imported as environment variables.",
  ).nullish(),
  "secretRef": z.string().describe(
    "Name of the Secret whose keys are imported as environment variables.",
  ).nullish(),
  "prefix": z.string().describe(
    "Optional prefix prepended to each imported environment variable name.",
  ).nullish(),
});

const ContainerResourceQuantity = z.looseObject({
  "cpu": z.string().describe("CPU quantity (e.g., '500m', '2').").nullish(),
  "memory": z.string().describe("Memory quantity (e.g., '256Mi', '1Gi').")
    .nullish(),
});

const ContainerResourceRequirements = z.looseObject({
  "limits": ContainerResourceQuantity.describe(
    "Maximum resources the container may consume.",
  ).nullish(),
  "requests": ContainerResourceQuantity.describe(
    "Minimum resources the container requires to be scheduled.",
  ).nullish(),
});

const VolumeMount = z.looseObject({
  "name": z.string().describe(
    "Name matching a volume declared in the pod spec.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Absolute path inside the container where the volume is mounted.",
  ).nullish(),
  "readOnly": z.boolean().describe("Mount the volume as read-only when true.")
    .nullish(),
  "subPath": z.string().describe(
    "Sub-path within the volume to mount instead of the volume root.",
  ).nullish(),
});

const Capabilities = z.looseObject({
  "add": z.array(z.string()).describe(
    "Capabilities to add (e.g., 'NET_ADMIN').",
  ).nullish(),
  "drop": z.array(z.string()).describe("Capabilities to remove (e.g., 'ALL').")
    .nullish(),
});

const ContainerSecurityContext = z.looseObject({
  "capabilities": Capabilities.describe(
    "Linux capability adjustments for this container.",
  ).nullish(),
  "privileged": z.boolean().describe(
    "When true, the container runs with full host privileges (root + all Linux capabilities).",
  ).nullish(),
  "readOnlyRootFilesystem": z.boolean().describe(
    "Mount the container's root filesystem as read-only when true.",
  ).nullish(),
  "allowPrivilegeEscalation": z.boolean().describe(
    "Prevent the container process from gaining more privileges than its parent when false.",
  ).nullish(),
  "runAsNonRoot": z.boolean().describe(
    "Require the container to run as a non-root user when true.",
  ).nullish(),
  "runAsUser": z.number().int().describe("UID to run the container process as.")
    .nullish(),
  "runAsGroup": z.number().int().describe(
    "GID to run the container process as.",
  ).nullish(),
  "seccompProfile": z.string().describe(
    "Seccomp profile type applied to this container ('RuntimeDefault', 'Unconfined', or 'Localhost').",
  ).nullish(),
});

const ContainerProbe = z.looseObject({
  "type": z.string().describe(
    "Probe mechanism: 'HTTPGet', 'TCPSocket', 'Exec', or 'GRPC'.",
  ).nullish(),
  "path": z.string().describe("URL path for HTTPGet probes.").nullish(),
  "port": z.number().int().describe(
    "Port number for HTTPGet or TCPSocket probes.",
  ).nullish(),
});

const ContainerSpec = z.looseObject({
  "name": z.string().describe("Name of the container, unique within the pod.")
    .nullish(),
  "image": z.string().describe(
    "Container image reference (e.g., 'nginx:1.25').",
  ).nullish(),
  "imagePullPolicy": z.string().describe(
    "Image pull policy for this container ('Always', 'IfNotPresent', or 'Never').",
  ).nullish(),
  "ports": z.array(ContainerPortInfo).describe(
    "Ports to expose from the container.",
  ).nullish(),
  "env": z.array(EnvVar).describe(
    "Environment variables to set in the container.",
  ).nullish(),
  "envFrom": z.array(EnvFromSource).describe(
    "Sources that populate environment variables in bulk from ConfigMaps or Secrets.",
  ).nullish(),
  "resources": ContainerResourceRequirements.describe(
    "Compute resource requests and limits.",
  ).nullish(),
  "command": z.array(z.string()).describe(
    "Command to override the container default ENTRYPOINT.",
  ).nullish(),
  "args": z.array(z.string()).describe(
    "Arguments to override the container default CMD.",
  ).nullish(),
  "volumeMounts": z.array(VolumeMount).describe(
    "Volume paths to mount inside the container.",
  ).nullish(),
  "securityContext": ContainerSecurityContext.describe(
    "Security context applied to this container.",
  ).nullish(),
  "livenessProbe": ContainerProbe.describe(
    "Liveness probe that determines when to restart the container.",
  ).nullish(),
  "readinessProbe": ContainerProbe.describe(
    "Readiness probe that determines when the container is ready to accept traffic.",
  ).nullish(),
});

const VolumeClaimTemplate = z.looseObject({
  "name": z.string().describe(
    "Name of the volume claim template, referenced by container volumeMounts.",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "Requested storage access modes (e.g., 'ReadWriteOnce').",
  ).nullish(),
  "storageClassName": z.string().describe(
    "StorageClass used for dynamic provisioning.",
  ).nullish(),
  "storageRequest": z.string().describe(
    "Storage quantity requested per replica (e.g., '10Gi').",
  ).nullish(),
  "volumeMode": z.string().describe("Volume mode ('Filesystem' or 'Block').")
    .nullish(),
});

const ServicePort = z.looseObject({
  "port": z.number().int().describe(
    "Port number the Service listens on (cluster-internal).",
  ).nullish(),
  "targetPort": z.string().describe(
    "Port or named port on the target pod the traffic is forwarded to.",
  ).nullish(),
  "nodePort": z.number().int().describe(
    "NodePort allocated for NodePort and LoadBalancer Services.",
  ).nullish(),
  "protocol": z.string().describe("Network protocol for this port.").nullish(),
  "name": z.string().describe(
    "Optional name for this port, unique within the Service.",
  ).nullish(),
  "appProtocol": z.string().describe(
    "Application-level protocol hint (e.g., 'http', 'https', 'grpc').",
  ).nullish(),
});

const Toleration = z.looseObject({
  "key": z.string().describe(
    "Taint key the toleration applies to. Empty matches all keys.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator to use when matching: 'Equal' matches when key and value both match;\n'Exists' matches when the key is present regardless of value.",
  ).nullish(),
  "value": z.string().describe("Taint value matched when operator is 'Equal'.")
    .nullish(),
  "effect": z.string().describe(
    "Taint effect this toleration applies to\n('NoSchedule', 'PreferNoSchedule', or 'NoExecute'). Empty matches all effects.",
  ).nullish(),
  "tolerationSeconds": z.number().int().describe(
    "Seconds a pod tolerates a NoExecute taint before being evicted.",
  ).nullish(),
});

const Volume = z.looseObject({
  "name": z.string().describe(
    "Name of the volume, referenced by container volumeMounts.",
  ).nullish(),
  "sourceType": z.string().describe(
    "Kind of volume source\n(e.g., 'emptyDir', 'configMap', 'secret', 'persistentVolumeClaim', 'projected').",
  ).nullish(),
  "source": z.string().describe(
    "Primary reference for the volume source (e.g., ConfigMap name or PVC name).",
  ).nullish(),
  "sizeLimit": z.string().describe(
    "Storage size limit for emptyDir volumes (e.g., '50Mi').",
  ).nullish(),
});

const PodSecurityContext = z.looseObject({
  "fsGroup": z.number().int().describe(
    "GID of the owning group for volume mounts; processes also run as this GID.",
  ).nullish(),
  "runAsUser": z.number().int().describe(
    "UID to run all containers as. Overridden per-container by ContainerSecurityContext.runAsUser.",
  ).nullish(),
  "runAsGroup": z.number().int().describe("GID to run all containers as.")
    .nullish(),
  "runAsNonRoot": z.boolean().describe(
    "Require all containers to run as non-root when true.",
  ).nullish(),
  "supplementalGroups": z.array(z.number().int()).describe(
    "Supplemental GIDs applied to each container in addition to the primary GID.",
  ).nullish(),
  "seccompProfile": z.string().describe(
    "Seccomp profile type applied to all containers ('RuntimeDefault', 'Unconfined', or 'Localhost').",
  ).nullish(),
  "appArmorProfile": z.string().describe(
    "AppArmor profile type applied to all containers ('RuntimeDefault', 'Unconfined', or 'Localhost').",
  ).nullish(),
});

const IngressPath = z.looseObject({
  "path": z.string().describe("URL path to match (e.g., '/api', '/').")
    .nullish(),
  "pathType": z.string().describe(
    "Path matching semantics ('Exact', 'Prefix', or 'ImplementationSpecific').",
  ).nullish(),
  "serviceName": z.string().describe(
    "Name of the backend Service receiving matched traffic.",
  ).nullish(),
  "servicePort": z.string().describe(
    "Port of the backend Service (numeric string or named port).",
  ).nullish(),
});

const IngressRule = z.looseObject({
  "host": z.string().describe(
    "Fully qualified domain name or wildcard host (e.g., 'api.example.com', '*.example.com').",
  ).nullish(),
  "paths": z.array(IngressPath).describe(
    "HTTP path rules mapping URL paths to backend Services.",
  ).nullish(),
});

const IngressTls = z.looseObject({
  "hosts": z.array(z.string()).describe(
    "Hostnames covered by this TLS certificate.",
  ).nullish(),
  "secretName": z.string().describe(
    "Name of the Secret containing the TLS certificate and private key.",
  ).nullish(),
});

const PolicyRule = z.looseObject({
  "apiGroups": z.array(z.string()).describe(
    "API groups the rule applies to (use '' for the core group).",
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "Resource types the rule applies to (e.g., 'pods', 'deployments', 'secrets').",
  ).nullish(),
  "verbs": z.array(z.string()).describe(
    "Actions permitted (e.g., 'get', 'list', 'watch', 'create', 'update', 'patch', 'delete').",
  ).nullish(),
  "resourceNames": z.array(z.string()).describe(
    "Specific resource names this rule applies to. Empty means all instances.",
  ).nullish(),
});

const RbacSubject = z.looseObject({
  "kind": z.string().describe(
    "Kind of the subject: 'User', 'Group', or 'ServiceAccount'.",
  ).nullish(),
  "name": z.string().describe("Name of the subject.").nullish(),
  "namespaceName": z.string().describe(
    "Namespace of the ServiceAccount. Required when kind is ServiceAccount.",
  ).nullish(),
});

const NodeTaint = z.looseObject({
  "key": z.string().describe(
    "Taint key (e.g., 'node.kubernetes.io/not-ready').",
  ).nullish(),
  "value": z.string().describe(
    "Taint value matched by tolerations using the 'Equal' operator.",
  ).nullish(),
  "effect": z.string().describe("Effect applied to non-tolerating pods.")
    .nullish(),
});

const EndpointSliceEndpoint = z.looseObject({
  "addresses": z.array(z.string()).describe(
    "IP addresses (IPv4/IPv6) or FQDNs serving this endpoint.",
  ).nullish(),
  "ready": z.boolean().describe(
    "True when the endpoint is ready to receive traffic.",
  ).nullish(),
  "nodeName": z.string().describe("Name of the node hosting this endpoint.")
    .nullish(),
  "targetRefKind": z.string().describe(
    "Kind of the backing object (typically 'Pod').",
  ).nullish(),
  "targetRefName": z.string().describe("Name of the backing object.").nullish(),
  "targetRefNamespace": z.string().describe("Namespace of the backing object.")
    .nullish(),
});

const EndpointSlicePort = z.looseObject({
  "port": z.number().int().describe("Port number.").nullish(),
  "protocol": z.string().describe("Network protocol ('TCP', 'UDP', or 'SCTP').")
    .nullish(),
  "name": z.string().describe("Optional name for this port.").nullish(),
});

const KubernetesGenericField = z.looseObject({
  "name": z.string().describe("Field name.").nullish(),
  "value": z.string().describe("The string value of the field.").nullish(),
});

const KubernetesResourceSpec = z.looseObject({
  "nodeName": z.string().describe(
    "Name of the node the pod is scheduled on. Populated for Pod resources.",
  ).nullish(),
  "restartPolicy": z.string().describe(
    "Pod restart policy (e.g., 'Always', 'OnFailure', 'Never'). Populated for Pod resources.",
  ).nullish(),
  "containers": z.array(ContainerSpec).describe(
    "Containers belonging to the pod or pod template.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "initContainers": z.array(ContainerSpec).describe(
    "Init containers that run before app containers start.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Grace period in seconds before forcibly terminating the pod on deletion.",
  ).nullish(),
  "nodeSelector": z.array(KubernetesMapEntry).describe(
    "Node label selector constraining which nodes this pod may be scheduled on.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "priorityClassName": z.string().describe(
    "Name of the PriorityClass governing scheduling priority and preemption for this pod.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "hostNetwork": z.boolean().describe(
    "When true, the pod uses the host network namespace (disables pod network isolation).\nPopulated for Pod resources.",
  ).nullish(),
  "hostPid": z.boolean().describe(
    "When true, the pod shares the host PID namespace. Populated for Pod resources.",
  ).nullish(),
  "hostIpc": z.boolean().describe(
    "When true, the pod shares the host IPC namespace. Populated for Pod resources.",
  ).nullish(),
  "runtimeClassName": z.string().describe(
    "Name of the RuntimeClass for specialized container runtimes. Populated for Pod resources.",
  ).nullish(),
  "imagePullSecrets": z.array(z.string()).describe(
    "Names of Secrets used to authenticate image pulls from private registries.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "podOs": z.string().describe(
    "Operating system of the containers ('linux' or 'windows').\nPopulated for Pod resources.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "Desired number of pod replicas. Populated for Deployment and StatefulSet resources.",
  ).nullish(),
  "serviceName": z.string().describe(
    "Headless service name governing StatefulSet pod network identity.\nPopulated for StatefulSet resources.",
  ).nullish(),
  "selector": z.array(KubernetesMapEntry).describe(
    "Label selector identifying which pods are managed by this workload.\nPopulated for Deployment, StatefulSet, DaemonSet, and ReplicaSet resources.",
  ).nullish(),
  "strategyType": z.string().describe(
    "Rollout strategy type.\n'RollingUpdate' or 'Recreate' for Deployment;\n'RollingUpdate' or 'OnDelete' for StatefulSet and DaemonSet.",
  ).nullish(),
  "maxUnavailable": z.string().describe(
    "Maximum number of pods that can be unavailable during a rolling update\n(absolute number or percentage string, e.g., '25%').\nPopulated for Deployment and DaemonSet resources.",
  ).nullish(),
  "maxSurge": z.string().describe(
    "Maximum number of pods that can be created above the desired count during a rolling update\n(absolute number or percentage string, e.g., '25%').\nPopulated for Deployment resources.",
  ).nullish(),
  "paused": z.boolean().describe(
    "When true, the Deployment rollout is paused. Populated for Deployment resources.",
  ).nullish(),
  "podManagementPolicy": z.string().describe(
    "Pod creation and deletion ordering policy for a StatefulSet\n('OrderedReady' for sequential or 'Parallel' for simultaneous).\nPopulated for StatefulSet resources.",
  ).nullish(),
  "volumeClaimTemplates": z.array(VolumeClaimTemplate).describe(
    "PVC templates stamped out per StatefulSet replica to provide stable per-pod storage.\nPopulated for StatefulSet resources.",
  ).nullish(),
  "maxUnavailableReplicas": z.string().describe(
    "Maximum number of pods that can be unavailable during a StatefulSet rolling update\n(absolute number or percentage string, e.g., '1', '25%'). Beta as of Kubernetes 1.24.\nPopulated for StatefulSet resources.",
  ).nullish(),
  "serviceType": z.string().describe(
    "How the service is exposed (e.g., 'ClusterIP', 'NodePort', 'LoadBalancer').\nPopulated for Service resources.",
  ).nullish(),
  "clusterIp": z.string().describe(
    "Cluster-internal IP assigned to the service. Populated for Service resources.",
  ).nullish(),
  "servicePorts": z.array(ServicePort).describe(
    "Ports exposed by the Service. Populated for Service resources.",
  ).nullish(),
  "serviceSelector": z.array(KubernetesMapEntry).describe(
    "Label selector routing traffic to pods backing this Service.\nPopulated for Service resources.",
  ).nullish(),
  "externalIps": z.array(z.string()).describe(
    "External IP addresses accepted by cluster nodes for this Service. Populated for Service resources.",
  ).nullish(),
  "externalName": z.string().describe(
    "DNS CNAME alias target for ExternalName Services. Populated for Service resources.",
  ).nullish(),
  "externalTrafficPolicy": z.string().describe(
    "Traffic routing policy for externally-facing addresses ('Cluster' or 'Local').\nPopulated for Service resources.",
  ).nullish(),
  "loadBalancerClass": z.string().describe(
    "Load balancer implementation class identifier. Populated for LoadBalancer Service resources.",
  ).nullish(),
  "loadBalancerIp": z.string().describe(
    "Static IP address requested from the cloud provider for a LoadBalancer Service.\nDeprecated in Kubernetes 1.24 in favor of spec.loadBalancerIP on the Service.\nPopulated for LoadBalancer Service resources.",
  ).nullish(),
  "serviceAccountName": z.string().describe(
    "Name of the ServiceAccount the pod runs as.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "tolerations": z.array(Toleration).describe(
    "Tolerations allowing the pod to be scheduled on nodes with matching taints.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "volumes": z.array(Volume).describe(
    "Volumes available to containers in the pod or pod template.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "dnsPolicy": z.string().describe(
    "DNS policy for the pod (e.g., 'ClusterFirst', 'Default', 'None').\nPopulated for Pod resources.",
  ).nullish(),
  "securityContext": PodSecurityContext.describe(
    "Security context applied at the pod level.\nPopulated for Pod, Deployment, StatefulSet, and DaemonSet resources.",
  ).nullish(),
  "completions": z.number().int().describe(
    "Total successful pod completions required for the Job to succeed.\nPopulated for Job resources.",
  ).nullish(),
  "parallelism": z.number().int().describe(
    "Maximum number of pods running concurrently for a Job.\nPopulated for Job resources.",
  ).nullish(),
  "backoffLimit": z.number().int().describe(
    "Number of retries before marking the Job as failed.\nPopulated for Job resources.",
  ).nullish(),
  "schedule": z.string().describe(
    "Cron schedule expression.\nPopulated for CronJob resources.",
  ).nullish(),
  "concurrencyPolicy": z.string().describe(
    "Concurrency policy for simultaneous CronJob runs ('Allow', 'Forbid', or 'Replace').\nPopulated for CronJob resources.",
  ).nullish(),
  "suspend": z.boolean().describe(
    "When true, future executions are suspended.\nPopulated for CronJob and Job resources.",
  ).nullish(),
  "activeDeadlineSeconds": z.number().int().describe(
    "Maximum duration in seconds before the Job is terminated regardless of its success.\nPopulated for Job resources.",
  ).nullish(),
  "completionMode": z.string().describe(
    "Completion tracking mode for Job pods: 'NonIndexed' (default) or 'Indexed'.\nPopulated for Job resources.",
  ).nullish(),
  "ttlSecondsAfterFinished": z.number().int().describe(
    "Seconds after Job completion before the Job and its pods are deleted automatically.\nPopulated for Job resources.",
  ).nullish(),
  "timeZone": z.string().describe(
    "IANA time zone name for CronJob scheduling (e.g., 'America/New_York', 'UTC').\nPopulated for CronJob resources.",
  ).nullish(),
  "startingDeadlineSeconds": z.number().int().describe(
    "Deadline in seconds for a CronJob run to start if missed; missed runs are ignored beyond this window.\nPopulated for CronJob resources.",
  ).nullish(),
  "accessModes": z.array(z.string()).describe(
    "Storage access modes requested or granted\n(e.g., 'ReadWriteOnce', 'ReadOnlyMany', 'ReadWriteMany').\nPopulated for PersistentVolumeClaim and PersistentVolume resources.",
  ).nullish(),
  "storageClassName": z.string().describe(
    "Name of the StorageClass for dynamic provisioning or PVC-to-PV binding.\nPopulated for PVC, PV, and StorageClass resources.",
  ).nullish(),
  "storageRequest": z.string().describe(
    "Storage quantity requested by a PVC (e.g., '10Gi').\nPopulated for PersistentVolumeClaim resources.",
  ).nullish(),
  "storageCapacity": z.string().describe(
    "Total storage capacity of a PV (e.g., '100Gi').\nPopulated for PersistentVolume resources.",
  ).nullish(),
  "reclaimPolicy": z.string().describe(
    "Reclaim policy for a PV after its claim is released ('Retain', 'Delete', or 'Recycle').\nPopulated for PersistentVolume and StorageClass resources.",
  ).nullish(),
  "volumeMode": z.string().describe(
    "Volume mode describing how the volume is used ('Filesystem' or 'Block').\nPopulated for PVC and PV resources.",
  ).nullish(),
  "boundVolumeName": z.string().describe(
    "For a PVC: the name of the PV it is bound to.\nFor a PV: the name of the PVC bound to it.",
  ).nullish(),
  "claimRefNamespace": z.string().describe(
    "Namespace of the PVC bound to a PV (populated in PV claimRef).\nPopulated for PersistentVolume resources.",
  ).nullish(),
  "csiDriver": z.string().describe(
    "CSI driver name managing this PersistentVolume (e.g., 'disk.csi.azure.com').\nPopulated for PersistentVolume resources backed by a CSI driver.",
  ).nullish(),
  "csiVolumeHandle": z.string().describe(
    "Unique volume handle assigned by the CSI driver.\nPopulated for PersistentVolume resources backed by a CSI driver.",
  ).nullish(),
  "provisioner": z.string().describe(
    "CSI driver (provisioner) name for a StorageClass (e.g., 'disk.csi.azure.com').\nPopulated for StorageClass resources.",
  ).nullish(),
  "volumeBindingMode": z.string().describe(
    "When to bind a PV to a PVC: 'Immediate' binds on creation;\n'WaitForFirstConsumer' delays until a pod claims the PVC.\nPopulated for StorageClass resources.",
  ).nullish(),
  "allowVolumeExpansion": z.boolean().describe(
    "When true, PVCs using this StorageClass may be expanded after provisioning.\nPopulated for StorageClass resources.",
  ).nullish(),
  "secretType": z.string().describe(
    "Kubernetes Secret type (e.g., 'Opaque', 'kubernetes.io/tls', 'kubernetes.io/service-account-token').\nPopulated for Secret resources.",
  ).nullish(),
  "configMapData": z.array(KubernetesMapEntry).describe(
    "String key-value pairs from the Kubernetes ConfigMap data field (mirrors ConfigMap.data).\nEach entry is a UTF-8 string key and its value.\nPopulated for ConfigMap resources.",
  ).nullish(),
  "configMapBinaryData": z.array(KubernetesMapEntry).describe(
    "String key-value pairs from the Kubernetes ConfigMap binaryData field (mirrors ConfigMap.binaryData).\nBinaryData can contain byte sequences that are not in the UTF-8 range.",
  ).nullish(),
  "configMapImmutable": z.boolean().describe(
    "When true, the ConfigMap is immutable and cannot be updated after creation.\nPopulated for ConfigMap resources.",
  ).nullish(),
  "automountServiceAccountToken": z.boolean().describe(
    "When false, prevents the default Kubernetes service account token from being\nauto-mounted into pods running as this ServiceAccount.\nPopulated for ServiceAccount resources.",
  ).nullish(),
  "attacherName": z.string().describe(
    "Name of the CSI driver that should attach/detach the volume (e.g., 'disk.csi.azure.com').\nPopulated for VolumeAttachment resources.",
  ).nullish(),
  "attachedVolumeName": z.string().describe(
    "Name of the PersistentVolume being attached.\nPopulated for VolumeAttachment resources.",
  ).nullish(),
  "ingressClassName": z.string().describe(
    "Name of the IngressClass that governs this Ingress resource.\nPopulated for Ingress resources.",
  ).nullish(),
  "ingressRules": z.array(IngressRule).describe(
    "Routing rules mapping hostnames and URL paths to backend Services.\nPopulated for Ingress resources.",
  ).nullish(),
  "ingressTls": z.array(IngressTls).describe(
    "TLS termination configuration for Ingress resources.\nPopulated for Ingress resources.",
  ).nullish(),
  "defaultBackendServiceName": z.string().describe(
    "Backend Service name to route traffic when no rule matches.\nPopulated for Ingress resources.",
  ).nullish(),
  "defaultBackendServicePort": z.string().describe(
    "Backend Service port to route traffic when no rule matches (number or named port).\nPopulated for Ingress resources.",
  ).nullish(),
  "ingressController": z.string().describe(
    "Controller class reference for an IngressClass (e.g., 'nginx.ingress.kubernetes.io/controller').\nPopulated for IngressClass resources.",
  ).nullish(),
  "podSelectorLabels": z.array(KubernetesMapEntry).describe(
    "Label selector identifying the pods this NetworkPolicy applies to.\nPopulated for NetworkPolicy resources.",
  ).nullish(),
  "networkPolicyTypes": z.array(z.string()).describe(
    "Policy directions enforced ('Ingress', 'Egress', or both).\nPopulated for NetworkPolicy resources.",
  ).nullish(),
  "rbacRules": z.array(PolicyRule).describe(
    "RBAC permission rules granting access to Kubernetes API resources.\nPopulated for Role and ClusterRole resources.",
  ).nullish(),
  "rbacSubjects": z.array(RbacSubject).describe(
    "Subjects (users, groups, service accounts) granted permissions by this binding.\nPopulated for RoleBinding and ClusterRoleBinding resources.",
  ).nullish(),
  "rbacRoleRefKind": z.string().describe(
    "Kind of the role referenced by a binding ('Role' or 'ClusterRole').\nPopulated for RoleBinding and ClusterRoleBinding resources.",
  ).nullish(),
  "rbacRoleRefName": z.string().describe(
    "Name of the role referenced by a binding.\nPopulated for RoleBinding and ClusterRoleBinding resources.",
  ).nullish(),
  "scaleTargetRefKind": z.string().describe(
    "Kind of the resource being autoscaled (e.g., 'Deployment', 'StatefulSet').\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "scaleTargetRefName": z.string().describe(
    "Name of the resource being autoscaled.\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "minReplicas": z.number().int().describe(
    "Minimum replica count for autoscaling.\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Maximum replica count for autoscaling.\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "minAvailable": z.string().describe(
    "Minimum number of pods that must remain available during voluntary disruptions\n(absolute number or percentage string, e.g., '2', '50%').\nPopulated for PodDisruptionBudget resources.",
  ).nullish(),
  "maxUnavailablePods": z.string().describe(
    "Maximum number of pods that may be simultaneously unavailable during voluntary disruptions.\nPopulated for PodDisruptionBudget resources.",
  ).nullish(),
  "priorityValue": z.number().int().describe(
    "Numeric scheduling priority value for a PriorityClass.\nPopulated for PriorityClass resources.",
  ).nullish(),
  "globalDefault": z.boolean().describe(
    "When true, this PriorityClass is the cluster default for pods without an explicit priorityClassName.\nPopulated for PriorityClass resources.",
  ).nullish(),
  "preemptionPolicy": z.string().describe(
    "Preemption policy for pods with this priority class when system resources are scarce\n('PreemptLowerPriority' or 'Never').\nPopulated for PriorityClass resources.",
  ).nullish(),
  "taints": z.array(NodeTaint).describe(
    "Taints applied to the node, repelling pods that lack a matching toleration.\nPopulated for Node resources.",
  ).nullish(),
  "unschedulable": z.boolean().describe(
    "When true, the node is cordoned and will not accept new pod scheduling.\nPopulated for Node resources.",
  ).nullish(),
  "providerId": z.string().describe(
    "Cloud provider identifier for the node\n(e.g., 'azure:///subscriptions/.../virtualMachines/vm-0').\nPopulated for Node resources.",
  ).nullish(),
  "podCidr": z.string().describe(
    "IP range assigned to pods running on this node.\nPopulated for Node resources.",
  ).nullish(),
  "endpointSliceAddressType": z.string().describe(
    "Address family for all endpoints in this EndpointSlice ('IPv4', 'IPv6', or 'FQDN').\nPopulated for EndpointSlice resources.",
  ).nullish(),
  "endpointSliceEndpoints": z.array(EndpointSliceEndpoint).describe(
    "Endpoints contained in this EndpointSlice.\nPopulated for EndpointSlice resources.",
  ).nullish(),
  "endpointSlicePorts": z.array(EndpointSlicePort).describe(
    "Ports exposed by the endpoints in this EndpointSlice.\nPopulated for EndpointSlice resources.",
  ).nullish(),
  "csrSignerName": z.string().describe(
    "Name of the signer that will sign the certificate (e.g., 'kubernetes.io/kube-apiserver-client').\nPopulated for CertificateSigningRequest resources.",
  ).nullish(),
  "csrUsername": z.string().describe(
    "Name of the user that created the CertificateSigningRequest.\nPopulated for CertificateSigningRequest resources.",
  ).nullish(),
  "csrUsages": z.array(z.string()).describe(
    "Key usages requested for the certificate (e.g., 'client auth', 'server auth', 'digital signature').\nPopulated for CertificateSigningRequest resources.",
  ).nullish(),
  "csrExpirationSeconds": z.number().int().describe(
    "Requested duration in seconds for the issued certificate.\nPopulated for CertificateSigningRequest resources.",
  ).nullish(),
  "storageCapacityAvailable": z.string().describe(
    "Available storage capacity for the StorageClass in this topology segment (e.g., '500Gi').\nPopulated for CSIStorageCapacity resources.",
  ).nullish(),
  "maximumVolumeSize": z.string().describe(
    "Maximum size of a single volume that can be created in this topology segment.\nPopulated for CSIStorageCapacity resources.",
  ).nullish(),
  "admissionPolicyFailurePolicy": z.string().describe(
    "What happens when a policy evaluation fails: 'Fail' rejects the request; 'Ignore' allows it.\nPopulated for ValidatingAdmissionPolicy resources.",
  ).nullish(),
  "admissionPolicyMatchConstraints": z.array(z.string()).describe(
    "API resource rules that trigger this ValidatingAdmissionPolicy\n(e.g., 'CREATE pods', 'UPDATE deployments').\nEach entry is a human-readable summary of a resource rule.\nPopulated for ValidatingAdmissionPolicy resources.",
  ).nullish(),
  "admissionPolicyBindingPolicyName": z.string().describe(
    "Name of the ValidatingAdmissionPolicy this binding applies.\nPopulated for ValidatingAdmissionPolicyBinding resources.",
  ).nullish(),
  "admissionPolicyValidationActions": z.array(z.string()).describe(
    "How validation failures are enforced: 'Deny', 'Warn', or 'Audit'.\nPopulated for ValidatingAdmissionPolicyBinding resources.",
  ).nullish(),
  "additionalFields": z.array(KubernetesGenericField).describe(
    "Additional resource-specific fields not represented by the typed properties above.\nUsed for uncommon fields and custom resource definition instances.",
  ).nullish(),
});

const KubernetesCondition = z.looseObject({
  "type": z.string().describe(
    "Type of the condition (e.g., 'Ready', 'Available', 'Progressing').",
  ).nullish(),
  "status": z.string().describe("Whether the condition is currently active.")
    .nullish(),
  "reason": z.string().describe(
    "Machine-readable reason code for the current status.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable explanation of the current status.",
  ).nullish(),
  "lastTransitionTime": z.string().describe(
    "UTC timestamp of the last status transition.",
  ).nullish(),
});

const ContainerStateRunning = z.looseObject({
  "startedAt": z.string().describe("UTC timestamp when the container started.")
    .nullish(),
});

const ContainerStateTerminated = z.looseObject({
  "exitCode": z.number().int().describe("Exit code of the container process.")
    .nullish(),
  "signal": z.number().int().describe(
    "Signal that caused the container to terminate, if applicable.",
  ).nullish(),
  "reason": z.string().describe(
    "Machine-readable reason for termination (e.g., 'OOMKilled', 'Completed').",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message about the termination.",
  ).nullish(),
  "startedAt": z.string().describe(
    "UTC timestamp when the container started its last execution.",
  ).nullish(),
  "finishedAt": z.string().describe(
    "UTC timestamp when the container terminated.",
  ).nullish(),
});

const ContainerStateWaiting = z.looseObject({
  "reason": z.string().describe(
    "Machine-readable reason the container is not running (e.g., 'ContainerCreating', 'ImagePullBackOff').",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message about the waiting state.",
  ).nullish(),
});

const ContainerState = z.looseObject({
  "running": ContainerStateRunning.describe(
    "Populated when the container is currently executing.",
  ).nullish(),
  "terminated": ContainerStateTerminated.describe(
    "Populated when the container has exited.",
  ).nullish(),
  "waiting": ContainerStateWaiting.describe(
    "Populated when the container is not yet running.",
  ).nullish(),
});

const ContainerStatus = z.looseObject({
  "name": z.string().describe("Name of the container.").nullish(),
  "ready": z.boolean().describe(
    "True when the container has passed its readiness probe.",
  ).nullish(),
  "restartCount": z.number().int().describe(
    "Number of times the container has restarted since the pod was started.",
  ).nullish(),
  "image": z.string().describe(
    "Container image including digest as resolved by the runtime.",
  ).nullish(),
  "started": z.boolean().describe(
    "Whether the container has passed its startup probe and is considered started.",
  ).nullish(),
  "state": ContainerState.describe("Current state of the container.").nullish(),
  "lastState": ContainerState.describe(
    "Previous termination state of the container; populated after a restart.",
  ).nullish(),
  "containerId": z.string().describe(
    "Opaque container runtime identifier (e.g., 'containerd://sha256:...').",
  ).nullish(),
});

const NodeAddress = z.looseObject({
  "type": z.string().describe(
    "Address type (e.g., 'InternalIP', 'ExternalIP', 'Hostname').",
  ).nullish(),
  "address": z.string().describe("The address value (IP address or hostname).")
    .nullish(),
});

const NodeSystemInfo = z.looseObject({
  "kernelVersion": z.string().describe(
    "Kernel version of the node OS (e.g., '5.15.0-1041-azure').",
  ).nullish(),
  "osImage": z.string().describe(
    "Human-readable OS image string (e.g., 'Ubuntu 22.04.3 LTS').",
  ).nullish(),
  "containerRuntimeVersion": z.string().describe(
    "Container runtime name and version (e.g., 'containerd://1.7.2').",
  ).nullish(),
  "kubeletVersion": z.string().describe(
    "Node agent version running on the node (e.g., 'v1.29.2').",
  ).nullish(),
  "kubeProxyVersion": z.string().describe(
    "kube-proxy version running on the node.",
  ).nullish(),
  "architecture": z.string().describe(
    "CPU architecture of the node (e.g., 'amd64', 'arm64').",
  ).nullish(),
  "operatingSystem": z.string().describe(
    "Operating system family ('linux' or 'windows').",
  ).nullish(),
});

const NodeResourceMap = z.looseObject({
  "cpu": z.string().describe("CPU quantity (e.g., '4', '3850m').").nullish(),
  "memory": z.string().describe("Memory quantity (e.g., '16Gi', '14902Mi').")
    .nullish(),
  "pods": z.string().describe("Maximum number of pods the node supports.")
    .nullish(),
  "ephemeralStorage": z.string().describe(
    "Ephemeral storage quantity (e.g., '119Gi').",
  ).nullish(),
});

const AttachedVolume = z.looseObject({
  "name": z.string().describe(
    "Name of the attached volume (matches the PersistentVolume name).",
  ).nullish(),
  "devicePath": z.string().describe(
    "Device path on the node where the volume is attached (e.g., '/dev/sdc').",
  ).nullish(),
});

const KubernetesResourceStatus = z.looseObject({
  "conditions": z.array(KubernetesCondition).describe(
    "Conditions reported by the controller managing this resource.",
  ).nullish(),
  "phase": z.string().describe(
    "High-level lifecycle phase of the resource.\nExamples: 'Running' / 'Pending' / 'Succeeded' / 'Failed' for Pod;\n'Bound' / 'Pending' / 'Lost' for PersistentVolumeClaim;\n'Active' / 'Terminating' for Namespace.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable message summarizing the resource state.",
  ).nullish(),
  "replicas": z.number().int().describe(
    "Total non-terminating pods targeted by this workload. Populated for Deployment, StatefulSet, ReplicaSet.",
  ).nullish(),
  "readyReplicas": z.number().int().describe(
    "Number of pods ready to serve requests. Populated for Deployment, StatefulSet, DaemonSet.",
  ).nullish(),
  "availableReplicas": z.number().int().describe(
    "Number of pods available for at least minReadySeconds. Populated for Deployment, DaemonSet, StatefulSet.",
  ).nullish(),
  "updatedReplicas": z.number().int().describe(
    "Pods running the current (desired) template spec. Populated for Deployment, StatefulSet, DaemonSet.",
  ).nullish(),
  "unavailableReplicas": z.number().int().describe(
    "Pods required but not yet available. Populated for Deployment resources.",
  ).nullish(),
  "currentReplicas": z.number().int().describe(
    "Pods running the previous revision (before update completes).\nPopulated for StatefulSet resources.",
  ).nullish(),
  "currentRevision": z.string().describe(
    "Name of the StatefulSet revision corresponding to currentReplicas.\nPopulated for StatefulSet resources.",
  ).nullish(),
  "updateRevision": z.string().describe(
    "Name of the StatefulSet revision applied to updatedReplicas.\nPopulated for StatefulSet resources.",
  ).nullish(),
  "desiredReplicas": z.number().int().describe(
    "Desired replica count calculated by the HorizontalPodAutoscaler.\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "terminatingReplicas": z.number().int().describe(
    "Pods that are terminating but not yet removed from the endpoints.\nPopulated for Deployment and ReplicaSet resources.",
  ).nullish(),
  "desiredNumberScheduled": z.number().int().describe(
    "Total nodes that should run the daemon pod. Populated for DaemonSet resources.",
  ).nullish(),
  "currentNumberScheduled": z.number().int().describe(
    "Nodes running at least one daemon pod. Populated for DaemonSet resources.",
  ).nullish(),
  "numberReady": z.number().int().describe(
    "Nodes with a Ready daemon pod. Populated for DaemonSet resources.",
  ).nullish(),
  "numberMisscheduled": z.number().int().describe(
    "Nodes running the daemon pod that should not be running it.\nPopulated for DaemonSet resources.",
  ).nullish(),
  "numberUnavailable": z.number().int().describe(
    "Nodes missing an available daemon pod. Populated for DaemonSet resources.",
  ).nullish(),
  "podIp": z.string().describe(
    "IP address allocated to the pod within the cluster. Populated for Pod resources.",
  ).nullish(),
  "podIps": z.array(z.string()).describe(
    "Additional pod IPs assigned in multi-network or dual-stack clusters. Populated for Pod resources.",
  ).nullish(),
  "hostIp": z.string().describe(
    "IP address of the node hosting the pod. Populated for Pod resources.",
  ).nullish(),
  "hostIps": z.array(z.string()).describe(
    "Additional host IPs for dual-stack nodes. Populated for Pod resources.",
  ).nullish(),
  "startTime": z.string().describe(
    "UTC timestamp when the pod was accepted by the scheduler. Populated for Pod resources.",
  ).nullish(),
  "containerStatuses": z.array(ContainerStatus).describe(
    "Runtime status of each container in the pod.\nPopulated for Pod resources.",
  ).nullish(),
  "initContainerStatuses": z.array(ContainerStatus).describe(
    "Runtime status of each init container in the pod.\nPopulated for Pod resources.",
  ).nullish(),
  "qosClass": z.string().describe(
    "QoS class assigned by Kubernetes based on resource requests and limits.\nOne of 'Guaranteed', 'Burstable', or 'BestEffort'. Populated for Pod resources.",
  ).nullish(),
  "reason": z.string().describe(
    "Brief CamelCase reason for the pod's current state (e.g., 'Evicted', 'OOMKilled').\nPopulated for Pod resources.",
  ).nullish(),
  "observedGeneration": z.number().int().describe(
    "Most recent generation observed by the controller.\nPopulated for Deployment, StatefulSet, DaemonSet, and Pod resources.",
  ).nullish(),
  "activeJobCount": z.number().int().describe(
    "Number of currently active (running or pending) pods. Populated for Job resources.",
  ).nullish(),
  "succeededJobCount": z.number().int().describe(
    "Number of pods that completed successfully. Populated for Job resources.",
  ).nullish(),
  "failedJobCount": z.number().int().describe(
    "Number of pods that failed. Populated for Job resources.",
  ).nullish(),
  "readyPods": z.number().int().describe(
    "Number of pods in ready state for a Job. Populated for Job resources.",
  ).nullish(),
  "jobStartTime": z.string().describe(
    "UTC timestamp when the Job started executing. Populated for Job resources.",
  ).nullish(),
  "jobCompletionTime": z.string().describe(
    "UTC timestamp when the Job completed successfully. Populated for Job resources.",
  ).nullish(),
  "lastScheduleTime": z.string().describe(
    "UTC timestamp when the CronJob last successfully scheduled a Job.",
  ).nullish(),
  "lastSuccessfulTime": z.string().describe(
    "UTC timestamp when the last Job triggered by this CronJob completed successfully.",
  ).nullish(),
  "loadBalancerIngress": z.array(z.string()).describe(
    "External IP addresses or hostnames assigned to LoadBalancer Services or Ingress resources.\nPopulated for Service (type LoadBalancer) and Ingress resources.",
  ).nullish(),
  "lastScaleTime": z.string().describe(
    "UTC timestamp of the most recent scaling event triggered by the HPA.\nPopulated for HorizontalPodAutoscaler resources.",
  ).nullish(),
  "nodeAddresses": z.array(NodeAddress).describe(
    "Network addresses of the node (InternalIP, ExternalIP, Hostname).\nPopulated for Node resources.",
  ).nullish(),
  "nodeInfo": NodeSystemInfo.describe(
    "Operating system and runtime information for the node.\nPopulated for Node resources.",
  ).nullish(),
  "nodeCapacity": NodeResourceMap.describe(
    "Total hardware resources of the node (cpu, memory, pods, ephemeral-storage).\nPopulated for Node resources.",
  ).nullish(),
  "nodeAllocatable": NodeResourceMap.describe(
    "Resources available for scheduling after system reservation.\nPopulated for Node resources.",
  ).nullish(),
  "volumesAttached": z.array(AttachedVolume).describe(
    "Volumes that have been successfully attached to the node by the attach/detach controller.\nPopulated for Node resources.",
  ).nullish(),
  "currentHealthy": z.number().int().describe(
    "Currently healthy (Ready) pods counted by the PodDisruptionBudget.",
  ).nullish(),
  "desiredHealthy": z.number().int().describe(
    "Minimum healthy pods required by the PodDisruptionBudget.",
  ).nullish(),
  "disruptionsAllowed": z.number().int().describe(
    "Number of pod disruptions currently allowed by the PodDisruptionBudget.",
  ).nullish(),
  "expectedPods": z.number().int().describe(
    "Total number of pods counted by the PodDisruptionBudget (ready + not ready).",
  ).nullish(),
  "pvcCapacity": z.string().describe(
    "Actual provisioned storage capacity for the PVC after binding (e.g., '10Gi').\nPopulated for PersistentVolumeClaim resources.",
  ).nullish(),
  "pvcAccessModes": z.array(z.string()).describe(
    "Access modes granted to the PVC after it is bound to a PV.\nPopulated for PersistentVolumeClaim resources.",
  ).nullish(),
  "volumeAttached": z.boolean().describe(
    "When true, the volume is successfully attached to the target node.\nPopulated for VolumeAttachment resources.",
  ).nullish(),
  "additionalFields": z.array(KubernetesGenericField).describe(
    "Additional resource-specific status fields not represented by the typed properties above.\nUsed for uncommon fields and custom resource definition instances.",
  ).nullish(),
});

const KubernetesEvent = z.looseObject({
  "type": z.string().describe("Event type: 'Normal' or 'Warning'.").nullish(),
  "reason": z.string().describe(
    "Short machine-readable reason for the event (e.g., 'Scheduled', 'Pulled', 'Failed').",
  ).nullish(),
  "age": z.string().describe(
    "Human-readable elapsed time since the event last occurred\nas reported by the Kubernetes API (e.g., '2m28s', '5h').",
  ).nullish(),
  "from": z.string().describe("Component that emitted the event.").nullish(),
  "message": z.string().describe("Human-readable description of the event.")
    .nullish(),
});

const KubernetesResourceProperties = z.looseObject({
  "apiVersion": z.string().describe(
    "Kubernetes API version of the represented resource\n(e.g., 'v1', 'apps/v1', 'upgrade.config.io/v1alpha1').",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of the Kubernetes resource (e.g., 'Pod', 'Deployment', 'Service').",
  ).nullish(),
  "metadata": KubernetesObjectMeta.describe(
    "Standard Kubernetes object metadata.",
  ).nullish(),
  "spec": KubernetesResourceSpec.describe(
    "Desired state of the Kubernetes resource.",
  ).nullish(),
  "status": KubernetesResourceStatus.describe(
    "Observed state of the Kubernetes resource, written by the controller.",
  ).nullish(),
  "events": z.array(KubernetesEvent).describe(
    "Kubernetes events recorded against this resource.",
  ).nullish(),
  "attachedToExtension": z.string().describe(
    "Name of the extension this inventory resource is attached to.",
  ).nullish(),
});

const KubernetesResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the KubernetesResources resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": KubernetesResourceProperties.describe(
    "Properties of the KubernetesResources resource.",
  ).nullish(),
});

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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the kubernetes-resource (path parameter kubernetesResourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/kubernetesResources. Registered at `@swamp/azure/kubernetesconfiguration/kubernetes-resource`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/kubernetes-resource",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterRp, clusterResourceName, clusterName, name",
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
        "Microsoft.KubernetesConfiguration/kubernetesResources as last read from Azure",
      schema: KubernetesResource,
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
      description: "A kubernetes-resource found by list, named from its ARM ID",
      schema: KubernetesResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the KubernetesResources for a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the kubernetes-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List kubernetes-resource resources; each is stored as an item named from its ARM ID. Operations: list.",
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
