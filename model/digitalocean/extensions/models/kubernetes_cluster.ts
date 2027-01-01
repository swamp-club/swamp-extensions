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

// Auto-generated extension model for @swamp/digitalocean/kubernetes-cluster
// Do not edit manually. Re-generate with: deno task generate:digitalocean

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for a DigitalOcean kubernetes cluster.
 *
 * Wraps the `/v2/kubernetes/clusters` API as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  create,
  discover,
  pollResourceReady,
  read,
  remove,
  storeDeleted,
  tryFindByField,
  tryRead,
  update,
} from "./_lib/digitalocean.ts";

const GlobalArgsSchema = z.object({
  name: z.string().describe("A human-readable name for a Kubernetes cluster."),
  tags: z.array(z.string()).describe(
    "An array of tags to apply to the Kubernetes cluster. All clusters are automatically tagged `k8s` and `k8s:$K8S_CLUSTER_ID`. <br><br>Requires `tag:read` and `tag:create` scope, as well as `tag:delete` if existing tags are getting removed.",
  ).optional(),
  maintenance_policy: z.object({
    start_time: z.string().optional(),
    duration: z.string().optional(),
    day: z.enum([
      "any",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ]).optional(),
  }).describe(
    "An object specifying the maintenance window policy for the Kubernetes cluster.",
  ).optional(),
  auto_upgrade: z.boolean().describe(
    "A boolean value indicating whether the cluster will be automatically upgraded to new patch releases during its maintenance window.",
  ).optional(),
  surge_upgrade: z.boolean().describe(
    "A boolean value indicating whether surge upgrade is enabled/disabled for the cluster. Surge upgrade makes cluster upgrades fast and reliable by bringing up new nodes before destroying the outdated nodes.",
  ).optional(),
  ha: z.boolean().describe(
    "A boolean value indicating whether the control plane is run in a highly available configuration in the cluster. Highly available control planes incur less downtime. The property cannot be disabled. When omitted on create, the default is version-dependent; for DOKS 1.36.0 and later, the default is true; for earlier versions, the default is false.",
  ).optional(),
  gpu_operator_ready: z.boolean().describe(
    "A boolean value indicating whether GPU nodes in the cluster are launched with images that do not include pre-installed GPU drivers, allowing GPU drivers to be managed by a GPU operator instead. Mutually exclusive with other GPU-related cluster options, such as `nvidia_gpu_dra_driver` and `amd_gpu_dra_driver`. When omitted on create, the default value is false.",
  ).optional(),
  disable_managed_gateway_api: z.boolean().describe(
    "A boolean value indicating whether the managed Gateway API is disabled for the cluster. Set to `true` to opt out of the managed Gateway API. Once a cluster has opted out, DOKS stops reconciling the Gateway API CRDs, and you become responsible for installing, upgrading, and maintaining them. While you run your own versions of the Gateway API CRDs, using Gateway API with the `cilium` GatewayClass is not supported. This cannot be set back to `false`. When omitted, the current value is left unchanged.",
  ).optional(),
  control_plane_firewall: z.object({
    enabled: z.boolean().optional(),
    allowed_addresses: z.array(z.string()).optional(),
  }).describe(
    "An object specifying the control plane firewall for the Kubernetes cluster. Control plane firewall is in early availability (invite only).",
  ).optional(),
  cluster_autoscaler_configuration: z.object({
    scale_down_utilization_threshold: z.number().optional(),
    scale_down_unneeded_time: z.string().optional(),
    expanders: z.array(z.enum(["random", "priority", "least_waste"]))
      .optional(),
  }).describe("An object specifying custom cluster autoscaler configuration.")
    .optional(),
  sso: z.object({
    enabled: z.boolean().optional(),
    required: z.boolean().optional(),
    issuer_url: z.string().optional(),
    client_id: z.string().optional(),
  }).describe(
    "An object specifying Single Sign-On (SSO) configuration for the Kubernetes cluster.",
  ).optional(),
  routing_agent: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the routing-agent component should be enabled for the Kubernetes cluster.",
  ).optional(),
  p2p_oci_registry_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the Peer-to-peer OCI registry component should be enabled for the Kubernetes cluster.",
  ).optional(),
  nfs_csi_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the NFS CSI plugin should be enabled for the Kubernetes cluster.",
  ).optional(),
  amd_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the AMD GPU Device Plugin should be enabled in the Kubernetes cluster. It's enabled by default for clusters with an AMD GPU node pool.",
  ).optional(),
  amd_gpu_device_metrics_exporter_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the AMD Device Metrics Exporter should be enabled in the Kubernetes cluster.",
  ).optional(),
  nvidia_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the Nvidia GPU Device Plugin should be enabled in the Kubernetes cluster. It's enabled by default for clusters with an Nvidia GPU node pool.",
  ).optional(),
  nvidia_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the NVIDIA GPU DRA Driver should be enabled in the Kubernetes cluster. Mutually exclusive with `nvidia_gpu_device_plugin`.",
  ).optional(),
  amd_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the AMD GPU DRA Driver should be enabled in the Kubernetes cluster. Mutually exclusive with `amd_gpu_device_plugin`.",
  ).optional(),
  rdma_shared_dev_plugin: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the RDMA shared device plugin should be enabled in the Kubernetes cluster.",
  ).optional(),
  coredns_autoscaler: z.object({
    enabled: z.boolean().optional(),
  }).describe(
    "An object specifying whether the Cluster Proportional Autoscaler (CPA) add-on for CoreDNS should be enabled for the Kubernetes cluster.",
  ).optional(),
  region: z.enum([
    "nyc1",
    "sfo1",
    "nyc2",
    "ams2",
    "sgp1",
    "lon1",
    "nyc3",
    "ams3",
    "fra1",
    "tor1",
    "sfo2",
    "blr1",
    "sfo3",
    "syd1",
    "atl1",
  ]).describe(
    "The slug identifier for the region where the Kubernetes cluster is located.",
  ).optional(),
  version: z.string().describe(
    'The slug identifier for the version of Kubernetes used for the cluster. If set to a minor version (e.g. "1.14"), the latest version within it will be used (e.g. "1.14.6-do.1"); if set to "latest", the latest published version will be used. See the `/v2/kubernetes/options` endpoint to find all currently available versions.',
  ).optional(),
  cluster_subnet: z.string().describe(
    "The range of IP addresses for the overlay network of the Kubernetes cluster in CIDR notation.",
  ).optional(),
  service_subnet: z.string().describe(
    "The range of assignable IP addresses for services running in the Kubernetes cluster in CIDR notation.",
  ).optional(),
  vpc_uuid: z.string().describe(
    "A string specifying the UUID of the VPC to which the Kubernetes cluster is assigned.<br><br>Requires `vpc:read` scope.",
  ).optional(),
  worker_subnet_uuid: z.string().describe(
    "The UUID of the VPC subnet to attach worker nodes to. When omitted on\ncreate, the default subnet for the VPC is used. This value cannot be changed\nafter the cluster is created.\n\n`vpc_uuid` must also be set.\n<br><br>Requires `vpc:read` scope.\n",
  ).optional(),
  node_pools: z.array(z.object({
    size: z.string(),
    id: z.string().optional(),
    name: z.string(),
    count: z.number().int(),
    tags: z.array(z.string()).optional(),
    labels: z.record(z.string(), z.unknown()).optional(),
    taints: z.array(z.object({
      key: z.string().optional(),
      value: z.string().optional(),
      effect: z.enum(["NoSchedule", "PreferNoSchedule", "NoExecute"])
        .optional(),
    })).optional(),
    auto_scale: z.boolean().optional(),
    min_nodes: z.number().int().optional(),
    max_nodes: z.number().int().optional(),
    spot_reclaimed_at: z.string().optional(),
    nodes: z.array(z.object({
      id: z.string().optional(),
      name: z.string().optional(),
      status: z.object({
        state: z.enum(["provisioning", "running", "draining", "deleting"])
          .optional(),
      }).optional(),
      droplet_id: z.string().optional(),
      created_at: z.string().optional(),
      updated_at: z.string().optional(),
    })).optional(),
    gpu_partition_mode: z.enum([
      "AMD_PARTITION_MODE_SPX_NPS1",
      "AMD_PARTITION_MODE_DPX_NPS2",
    ]).optional(),
  })).describe(
    "An object specifying the details of the worker nodes available to the Kubernetes cluster.",
  ).optional(),
  isolated_workers: z.boolean().describe(
    "A boolean value indicating whether worker nodes in the cluster are not assigned public IP addresses. When omitted on create, the default value is false. When enabled, a NAT gateway must exist in the VPC where the cluster is created.",
  ).optional(),
  max_pods_per_node: z.union([z.literal(110), z.literal(220), z.literal(450)])
    .describe(
      "The maximum number of pods that can run on each worker node in the cluster. When omitted on create, the default value is 110. This can only be set at creation time. Supported on Kubernetes 1.34.12-do.3 and later, 1.35.9-do.3 and later, 1.36.5-do.3 and later, and 1.37.0-do.3 and later.",
    ).optional(),
  insights: z.object({
    logs: z.boolean().optional(),
  }).describe(
    "An object specifying the Insights telemetry that the customer opts in to for the Kubernetes cluster. This is only accepted when creating a cluster and is not returned in responses. If the object is omitted, or if `logs` is not set, no opt-in is recorded for the cluster.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "DigitalOcean API token; overrides the DO_API_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
});

const ResourceSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  region: z.string().optional(),
  version: z.string().optional(),
  cluster_subnet: z.string().optional(),
  service_subnet: z.string().optional(),
  vpc_uuid: z.string().optional(),
  worker_subnet_uuid: z.string().optional(),
  ipv4: z.string().optional(),
  endpoint: z.string().optional(),
  tags: z.array(z.string()).optional(),
  node_pools: z.array(z.object({
    size: z.string().optional(),
    id: z.string().optional(),
    name: z.string().optional(),
    count: z.number().optional(),
    tags: z.array(z.string()).optional(),
    labels: z.record(z.string(), z.unknown()).optional(),
    taints: z.array(z.object({
      key: z.string().optional(),
      value: z.string().optional(),
      effect: z.string().optional(),
    })).optional(),
    auto_scale: z.boolean().optional(),
    min_nodes: z.number().optional(),
    max_nodes: z.number().optional(),
    spot_reclaimed_at: z.string().optional(),
    nodes: z.array(z.object({
      id: z.string().optional(),
      name: z.string().optional(),
      status: z.object({
        state: z.string().optional(),
      }).optional(),
      droplet_id: z.string().optional(),
      created_at: z.string().optional(),
      updated_at: z.string().optional(),
    })).optional(),
    gpu_partition_mode: z.string().optional(),
  })).optional(),
  maintenance_policy: z.object({
    start_time: z.string().optional(),
    duration: z.string().optional(),
    day: z.string().optional(),
  }).nullable().optional(),
  auto_upgrade: z.boolean().optional(),
  isolated_workers: z.boolean().optional(),
  max_pods_per_node: z.number().optional(),
  gpu_operator_ready: z.boolean().optional(),
  disable_managed_gateway_api: z.boolean().optional(),
  status: z.object({
    state: z.string().optional(),
    message: z.string().optional(),
  }).optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
  surge_upgrade: z.boolean().optional(),
  ha: z.boolean().optional(),
  registry_enabled: z.boolean().optional(),
  registries: z.array(z.string()).nullable().optional(),
  control_plane_firewall: z.object({
    enabled: z.boolean().optional(),
    allowed_addresses: z.array(z.string()).optional(),
  }).nullable().optional(),
  cluster_autoscaler_configuration: z.object({
    scale_down_utilization_threshold: z.number().optional(),
    scale_down_unneeded_time: z.string().optional(),
    expanders: z.array(z.string()).optional(),
  }).nullable().optional(),
  sso: z.object({
    enabled: z.boolean().optional(),
    required: z.boolean().optional(),
    issuer_url: z.string().optional(),
    client_id: z.string().optional(),
  }).nullable().optional(),
  routing_agent: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  amd_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  amd_gpu_device_metrics_exporter_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  nvidia_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  nvidia_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  amd_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  rdma_shared_dev_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  coredns_autoscaler: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  p2p_oci_registry_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
  nfs_csi_plugin: z.object({
    enabled: z.boolean().optional(),
  }).nullable().optional(),
}).passthrough();

type ResourceData = z.infer<typeof ResourceSchema>;

const InputsSchema = z.object({
  name: z.string().optional(),
  tags: z.array(z.string()).optional(),
  maintenance_policy: z.object({
    start_time: z.string().optional(),
    duration: z.string().optional(),
    day: z.enum([
      "any",
      "monday",
      "tuesday",
      "wednesday",
      "thursday",
      "friday",
      "saturday",
      "sunday",
    ]).optional(),
  }).optional(),
  auto_upgrade: z.boolean().optional(),
  surge_upgrade: z.boolean().optional(),
  ha: z.boolean().optional(),
  gpu_operator_ready: z.boolean().optional(),
  disable_managed_gateway_api: z.boolean().optional(),
  control_plane_firewall: z.object({
    enabled: z.boolean().optional(),
    allowed_addresses: z.array(z.string()).optional(),
  }).optional(),
  cluster_autoscaler_configuration: z.object({
    scale_down_utilization_threshold: z.number().optional(),
    scale_down_unneeded_time: z.string().optional(),
    expanders: z.array(z.enum(["random", "priority", "least_waste"]))
      .optional(),
  }).optional(),
  sso: z.object({
    enabled: z.boolean().optional(),
    required: z.boolean().optional(),
    issuer_url: z.string().optional(),
    client_id: z.string().optional(),
  }).optional(),
  routing_agent: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  p2p_oci_registry_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  nfs_csi_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  amd_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  amd_gpu_device_metrics_exporter_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  nvidia_gpu_device_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  nvidia_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  amd_gpu_dra_driver: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  rdma_shared_dev_plugin: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  coredns_autoscaler: z.object({
    enabled: z.boolean().optional(),
  }).optional(),
  region: z.enum([
    "nyc1",
    "sfo1",
    "nyc2",
    "ams2",
    "sgp1",
    "lon1",
    "nyc3",
    "ams3",
    "fra1",
    "tor1",
    "sfo2",
    "blr1",
    "sfo3",
    "syd1",
    "atl1",
  ]).optional(),
  version: z.string().optional(),
  cluster_subnet: z.string().optional(),
  service_subnet: z.string().optional(),
  vpc_uuid: z.string().optional(),
  worker_subnet_uuid: z.string().optional(),
  node_pools: z.array(z.object({
    size: z.string(),
    id: z.string().optional(),
    name: z.string(),
    count: z.number().int(),
    tags: z.array(z.string()).optional(),
    labels: z.record(z.string(), z.unknown()).optional(),
    taints: z.array(z.object({
      key: z.string().optional(),
      value: z.string().optional(),
      effect: z.enum(["NoSchedule", "PreferNoSchedule", "NoExecute"])
        .optional(),
    })).optional(),
    auto_scale: z.boolean().optional(),
    min_nodes: z.number().int().optional(),
    max_nodes: z.number().int().optional(),
    spot_reclaimed_at: z.string().optional(),
    nodes: z.array(z.object({
      id: z.string().optional(),
      name: z.string().optional(),
      status: z.object({
        state: z.enum(["provisioning", "running", "draining", "deleting"])
          .optional(),
      }).optional(),
      droplet_id: z.string().optional(),
      created_at: z.string().optional(),
      updated_at: z.string().optional(),
    })).optional(),
    gpu_partition_mode: z.enum([
      "AMD_PARTITION_MODE_SPX_NPS1",
      "AMD_PARTITION_MODE_DPX_NPS2",
    ]).optional(),
  })).optional(),
  isolated_workers: z.boolean().optional(),
  max_pods_per_node: z.union([z.literal(110), z.literal(220), z.literal(450)])
    .optional(),
  insights: z.object({
    logs: z.boolean().optional(),
  }).optional(),
  token: z.string().meta({ sensitive: true }).optional(),
});

/** Swamp extension model for DigitalOcean kubernetes cluster. Registered at `@swamp/digitalocean/kubernetes-cluster`. */
export const model = {
  type: "@swamp/digitalocean/kubernetes-cluster",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.03.27.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.03.27.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.03.30.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.14.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.22.1",
      description: "Added: sso, worker_subnet_uuid",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.29.1",
      description: "Added: token",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.04.1",
      description: "Added: coredns_autoscaler",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.10.1",
      description: "Added: p2p_oci_registry_plugin",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.04.1",
      description: "Added: isolated_workers",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.15.1",
      description: "Added: nvidia_gpu_dra_driver, amd_gpu_dra_driver",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.24.1",
      description: "Added: nfs_csi_plugin",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.06.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.16.1",
      description: "Added: gpu_operator_ready",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.05.1",
      description: "Added: insights",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.09.1",
      description: "Added: max_pods_per_node",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.17.1",
      description: "Added: disable_managed_gateway_api",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "Kubernetes Cluster resource state",
      schema: ResourceSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a kubernetes cluster",
      arguments: z.object({
        checkExists: z.boolean().describe(
          "If true, check whether a resource with this name already exists before creating and fail if it does (default: false)",
        ).optional(),
        waitForReady: z.boolean().describe(
          "Wait for the resource to reach ready state after creation (default: true)",
        ).optional(),
      }),
      execute: async (
        args: { checkExists?: boolean; waitForReady?: boolean },
        context: any,
      ) => {
        const g = context.globalArgs;
        const missing = ["name", "node_pools", "region", "version"].filter((
          k,
        ) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        if (args.checkExists) {
          const existing = await tryFindByField(
            "/v2/kubernetes/clusters",
            "name",
            g.name?.toString() ?? "",
            g.token,
          );
          if (existing) {
            throw new Error(`Resource already exists with name: ${g.name}`);
          }
        }
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.region !== undefined) body.region = g.region;
        if (g.version !== undefined) body.version = g.version;
        if (g.cluster_subnet !== undefined) {
          body.cluster_subnet = g.cluster_subnet;
        }
        if (g.service_subnet !== undefined) {
          body.service_subnet = g.service_subnet;
        }
        if (g.vpc_uuid !== undefined) body.vpc_uuid = g.vpc_uuid;
        if (g.worker_subnet_uuid !== undefined) {
          body.worker_subnet_uuid = g.worker_subnet_uuid;
        }
        if (g.tags !== undefined) body.tags = g.tags;
        if (g.node_pools !== undefined) body.node_pools = g.node_pools;
        if (g.maintenance_policy !== undefined) {
          body.maintenance_policy = g.maintenance_policy;
        }
        if (g.auto_upgrade !== undefined) body.auto_upgrade = g.auto_upgrade;
        if (g.isolated_workers !== undefined) {
          body.isolated_workers = g.isolated_workers;
        }
        if (g.max_pods_per_node !== undefined) {
          body.max_pods_per_node = g.max_pods_per_node;
        }
        if (g.gpu_operator_ready !== undefined) {
          body.gpu_operator_ready = g.gpu_operator_ready;
        }
        if (g.surge_upgrade !== undefined) body.surge_upgrade = g.surge_upgrade;
        if (g.ha !== undefined) body.ha = g.ha;
        if (g.control_plane_firewall !== undefined) {
          body.control_plane_firewall = g.control_plane_firewall;
        }
        if (g.cluster_autoscaler_configuration !== undefined) {
          body.cluster_autoscaler_configuration =
            g.cluster_autoscaler_configuration;
        }
        if (g.sso !== undefined) body.sso = g.sso;
        if (g.routing_agent !== undefined) body.routing_agent = g.routing_agent;
        if (g.p2p_oci_registry_plugin !== undefined) {
          body.p2p_oci_registry_plugin = g.p2p_oci_registry_plugin;
        }
        if (g.nfs_csi_plugin !== undefined) {
          body.nfs_csi_plugin = g.nfs_csi_plugin;
        }
        if (g.amd_gpu_device_plugin !== undefined) {
          body.amd_gpu_device_plugin = g.amd_gpu_device_plugin;
        }
        if (g.amd_gpu_device_metrics_exporter_plugin !== undefined) {
          body.amd_gpu_device_metrics_exporter_plugin =
            g.amd_gpu_device_metrics_exporter_plugin;
        }
        if (g.nvidia_gpu_device_plugin !== undefined) {
          body.nvidia_gpu_device_plugin = g.nvidia_gpu_device_plugin;
        }
        if (g.nvidia_gpu_dra_driver !== undefined) {
          body.nvidia_gpu_dra_driver = g.nvidia_gpu_dra_driver;
        }
        if (g.amd_gpu_dra_driver !== undefined) {
          body.amd_gpu_dra_driver = g.amd_gpu_dra_driver;
        }
        if (g.rdma_shared_dev_plugin !== undefined) {
          body.rdma_shared_dev_plugin = g.rdma_shared_dev_plugin;
        }
        if (g.coredns_autoscaler !== undefined) {
          body.coredns_autoscaler = g.coredns_autoscaler;
        }
        if (g.insights !== undefined) body.insights = g.insights;
        let result = await create(
          "/v2/kubernetes/clusters",
          body,
          undefined,
          g.token,
        ) as ResourceData;
        if (args.waitForReady !== false) {
          const resourceId = result.id;
          if (resourceId) {
            result = await pollResourceReady(
              "/v2/kubernetes/clusters",
              resourceId as string | number,
              {
                "statusField": "status.state",
                "readyValues": ["running"],
                "failedValues": ["error", "degraded"],
              },
              g.token,
            ) as ResourceData;
          }
        }
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a kubernetes cluster",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the kubernetes cluster",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const result = await read(
          "/v2/kubernetes/clusters",
          args.id,
          undefined,
          context.globalArgs.token,
        ) as ResourceData;
        const instanceName = (result.name?.toString() ?? args.id.toString())
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update kubernetes cluster attributes",
      arguments: z.object({
        waitForReady: z.boolean().describe(
          "Wait for the resource to reach ready state after update (default: true)",
        ).optional(),
      }),
      execute: async (args: { waitForReady?: boolean }, context: any) => {
        const g = context.globalArgs;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) throw new Error("No data found - run create first");
        const existing = JSON.parse(new TextDecoder().decode(content));
        const storedId = existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no id; run get with the resource ID first",
          );
        }
        const body: Record<string, unknown> = {};
        if (g.name !== undefined) body.name = g.name;
        if (g.tags !== undefined) body.tags = g.tags;
        if (g.maintenance_policy !== undefined) {
          body.maintenance_policy = g.maintenance_policy;
        }
        if (g.auto_upgrade !== undefined) body.auto_upgrade = g.auto_upgrade;
        if (g.surge_upgrade !== undefined) body.surge_upgrade = g.surge_upgrade;
        if (g.ha !== undefined) body.ha = g.ha;
        if (g.gpu_operator_ready !== undefined) {
          body.gpu_operator_ready = g.gpu_operator_ready;
        }
        if (g.disable_managed_gateway_api !== undefined) {
          body.disable_managed_gateway_api = g.disable_managed_gateway_api;
        }
        if (g.control_plane_firewall !== undefined) {
          body.control_plane_firewall = g.control_plane_firewall;
        }
        if (g.cluster_autoscaler_configuration !== undefined) {
          body.cluster_autoscaler_configuration =
            g.cluster_autoscaler_configuration;
        }
        if (g.sso !== undefined) body.sso = g.sso;
        if (g.routing_agent !== undefined) body.routing_agent = g.routing_agent;
        if (g.p2p_oci_registry_plugin !== undefined) {
          body.p2p_oci_registry_plugin = g.p2p_oci_registry_plugin;
        }
        if (g.nfs_csi_plugin !== undefined) {
          body.nfs_csi_plugin = g.nfs_csi_plugin;
        }
        if (g.amd_gpu_device_plugin !== undefined) {
          body.amd_gpu_device_plugin = g.amd_gpu_device_plugin;
        }
        if (g.amd_gpu_device_metrics_exporter_plugin !== undefined) {
          body.amd_gpu_device_metrics_exporter_plugin =
            g.amd_gpu_device_metrics_exporter_plugin;
        }
        if (g.nvidia_gpu_device_plugin !== undefined) {
          body.nvidia_gpu_device_plugin = g.nvidia_gpu_device_plugin;
        }
        if (g.nvidia_gpu_dra_driver !== undefined) {
          body.nvidia_gpu_dra_driver = g.nvidia_gpu_dra_driver;
        }
        if (g.amd_gpu_dra_driver !== undefined) {
          body.amd_gpu_dra_driver = g.amd_gpu_dra_driver;
        }
        if (g.rdma_shared_dev_plugin !== undefined) {
          body.rdma_shared_dev_plugin = g.rdma_shared_dev_plugin;
        }
        if (g.coredns_autoscaler !== undefined) {
          body.coredns_autoscaler = g.coredns_autoscaler;
        }
        const unset = [
          "amd_gpu_device_metrics_exporter_plugin",
          "amd_gpu_device_plugin",
          "amd_gpu_dra_driver",
          "auto_upgrade",
          "cluster_autoscaler_configuration",
          "control_plane_firewall",
          "coredns_autoscaler",
          "disable_managed_gateway_api",
          "gpu_operator_ready",
          "ha",
          "maintenance_policy",
          "name",
          "nfs_csi_plugin",
          "nvidia_gpu_device_plugin",
          "nvidia_gpu_dra_driver",
          "p2p_oci_registry_plugin",
          "rdma_shared_dev_plugin",
          "routing_agent",
          "sso",
          "surge_upgrade",
          "tags",
        ].filter((k) => body[k] === undefined);
        if (unset.length > 0) {
          const live = await read(
            "/v2/kubernetes/clusters",
            storedId,
            undefined,
            g.token,
          );
          for (const k of unset) {
            if (live[k] !== undefined && live[k] !== null) body[k] = live[k];
          }
        }
        const missingForUpdate = ["name"].filter((k) => body[k] === undefined);
        if (missingForUpdate.length > 0) {
          throw new Error(
            "update requires global arguments: " + missingForUpdate.join(", "),
          );
        }
        let result = await update(
          "/v2/kubernetes/clusters",
          storedId,
          body,
          "PUT",
          undefined,
          g.token,
        ) as ResourceData;
        if (args.waitForReady !== false) {
          const resourceId = result.id ?? storedId;
          if (resourceId) {
            result = await pollResourceReady(
              "/v2/kubernetes/clusters",
              resourceId as string | number,
              {
                "statusField": "status.state",
                "readyValues": ["running"],
                "failedValues": ["error", "degraded"],
              },
              g.token,
            ) as ResourceData;
          }
        }
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the kubernetes cluster",
      arguments: z.object({
        id: z.union([z.string(), z.number()]).describe(
          "The ID of the kubernetes cluster",
        ),
      }),
      execute: async (args: { id: string | number }, context: any) => {
        const { existed } = await remove(
          "/v2/kubernetes/clusters",
          args.id,
          undefined,
          context.globalArgs.token,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.id.toString()).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          id: args.id,
          idField: "id",
          nameField: "name",
          instanceName,
        }, {
          id: args.id,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync kubernetes cluster state from DigitalOcean",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No data found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const storedId = existing.id;
        if (storedId === undefined || storedId === null) {
          throw new Error(
            "Stored state for " + instanceName +
              " has no id; run get with the resource ID first",
          );
        }
        const result = await tryRead(
          "/v2/kubernetes/clusters",
          storedId,
          undefined,
          g.token,
        ) as ResourceData | null;
        if (result) {
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        }
        const handle = await context.writeResource("state", instanceName, {
          id: storedId,
          status: "not_found",
          syncedAt: new Date().toISOString(),
        });
        return { dataHandles: [handle] };
      },
    },
    list_options: {
      description:
        "List available options for kubernetes cluster (versions, sizes, regions)",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const result = await discover(
          "/v2/kubernetes/options",
          context.globalArgs.token,
        );
        const handle = await context.writeResource("state", "options", result);
        return { dataHandles: [handle] };
      },
    },
  },
};
