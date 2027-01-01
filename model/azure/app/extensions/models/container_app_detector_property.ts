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

// Auto-generated extension model for @swamp/azure/app/container-app-detector-property
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/detectorProperties.
 *
 * Container App.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/detectorProperties/rootApi/",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/detectorProperties",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/detectorProperties/rootApi",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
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

const ContainerAppNetworkingConfiguration = z.looseObject({
  "outboundVnetSubnetId": z.string().describe(
    "Resource ID of a subnet used for outbound (egress) traffic from this Container App. Only supported for Container Apps in an Express managed environment. Mutually exclusive with the environment-level VNet configuration and immutable after the Container App is created.",
  ).nullish(),
});

const ContainerAppPropertiesPatchingConfiguration = z.looseObject({
  "patchingMode": z.string().describe(
    "Patching mode for the container app. Null or default in this field will be interpreted as Automatic by RP. Automatic mode will automatically apply available patches. Manual mode will require the user to manually apply patches. Disabled mode will stop patch detection and auto patching.",
  ).nullish(),
});

const Secret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "Azure Key Vault URL pointing to the secret referenced by the container app.",
  ).nullish(),
});

const TrafficWeight = z.looseObject({
  "revisionName": z.string().describe("Name of a revision").nullish(),
  "weight": z.number().int().describe("Traffic weight assigned to a revision")
    .nullish(),
  "latestRevision": z.boolean().describe(
    "Indicates that the traffic weight belongs to a latest stable revision",
  ).nullish(),
  "label": z.string().describe("Associates a traffic label with a revision")
    .nullish(),
});

const CustomDomain = z.looseObject({
  "name": z.string().describe("Hostname.").nullish(),
  "bindingType": z.string().describe("Custom Domain binding type.").nullish(),
  "certificateId": z.string().describe(
    "Resource Id of the Certificate to be bound to this hostname. Must exist in the Managed Environment.",
  ).nullish(),
});

const IpSecurityRestrictionRule = z.looseObject({
  "name": z.string().describe("Name for the IP restriction rule.").nullish(),
  "description": z.string().describe(
    "Describe the IP restriction rule that is being sent to the container-app. This is an optional field.",
  ).nullish(),
  "ipAddressRange": z.string().describe(
    "CIDR notation to match incoming IP address",
  ).nullish(),
  "action": z.string().describe(
    "Allow or Deny rules to determine for incoming IP. Note: Rules can only consist of ALL Allow or ALL Deny",
  ).nullish(),
});

const IngressStickySessions = z.looseObject({
  "affinity": z.string().describe("Sticky Session Affinity").nullish(),
});

const CorsPolicy = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-origins header",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-methods header",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-allow-headers header",
  ).nullish(),
  "exposeHeaders": z.array(z.string()).describe(
    "Specifies the content for the access-control-expose-headers header",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "Specifies the content for the access-control-max-age header",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Specifies whether the resource allows credentials",
  ).nullish(),
});

const IngressPortMapping = z.looseObject({
  "external": z.boolean().describe(
    "Specifies whether the app port is accessible outside of the environment",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Specifies the port user's container listens on",
  ).nullish(),
  "exposedPort": z.number().int().describe(
    "Specifies the exposed port for the target port. If not specified, it defaults to target port",
  ).nullish(),
});

const Ingress = z.looseObject({
  "fqdn": z.string().describe("Hostname.").nullish(),
  "external": z.boolean().describe(
    "Bool indicating if app exposes an external http endpoint",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Target Port in containers for traffic from ingress",
  ).nullish(),
  "exposedPort": z.number().int().describe(
    "Exposed Port in containers for TCP traffic from ingress",
  ).nullish(),
  "transport": z.string().describe("Ingress transport protocol").nullish(),
  "traffic": z.array(TrafficWeight).describe(
    "Traffic weights for app's revisions",
  ).nullish(),
  "customDomains": z.array(CustomDomain).describe(
    "custom domain bindings for Container Apps' hostnames.",
  ).nullish(),
  "allowInsecure": z.boolean().describe(
    "Bool indicating if HTTP connections to is allowed. If set to false HTTP connections are automatically redirected to HTTPS connections",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionRule).describe(
    "Rules to restrict incoming IP address.",
  ).nullish(),
  "stickySessions": IngressStickySessions.describe(
    "Sticky Sessions for Single Revision Mode",
  ).nullish(),
  "clientCertificateMode": z.string().describe(
    "Client certificate mode for mTLS authentication. Ignore indicates server drops client certificate on forwarding. Accept indicates server forwards client certificate but does not require a client certificate. Require indicates server requires a client certificate.",
  ).nullish(),
  "corsPolicy": CorsPolicy.describe("CORS policy for container app").nullish(),
  "additionalPortMappings": z.array(IngressPortMapping).describe(
    "Settings to expose additional ports on container app",
  ).nullish(),
  "targetPortHttpScheme": z.string().describe(
    "Whether an http app listens on http or https",
  ).nullish(),
});

const RegistryCredentials = z.looseObject({
  "server": z.string().describe("Container Registry Server").nullish(),
  "username": z.string().describe("Container Registry Username").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the Secret that contains the registry login password",
  ).nullish(),
  "identity": z.string().describe(
    "A Managed Identity to use to authenticate with Azure Container Registry. For user-assigned identities, use the full user-assigned identity Resource ID. For system-assigned identities, use 'system'",
  ).nullish(),
});

const DaprAppHealth = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the health probe is enabled",
  ).nullish(),
  "path": z.string().describe("Path for the health probe").nullish(),
  "probeIntervalSeconds": z.number().int().describe(
    "Interval for the health probe in seconds",
  ).nullish(),
  "probeTimeoutMilliseconds": z.number().int().describe(
    "Timeout for the health probe in milliseconds",
  ).nullish(),
  "threshold": z.number().int().describe("Threshold for the health probe")
    .nullish(),
});

const Dapr = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appProtocol": z.string().describe(
    "Tells Dapr which protocol your application is using. Valid options are http and grpc. Default is http",
  ).nullish(),
  "appPort": z.number().int().describe(
    "Tells Dapr which port your application is listening on",
  ).nullish(),
  "httpReadBufferSize": z.number().int().describe(
    "Dapr max size of http header read buffer in KB to handle when sending multi-KB headers. Default is 65KB.",
  ).nullish(),
  "httpMaxRequestSize": z.number().int().describe(
    "Increasing max size of request body http and grpc servers parameter in MB to handle uploading of big files. Default is 4 MB.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Sets the log level for the Dapr sidecar. Allowed values are debug, info, warn, error. Default is info.",
  ).nullish(),
  "enableApiLogging": z.boolean().describe(
    "Enables API logging for the Dapr sidecar",
  ).nullish(),
  "appHealth": DaprAppHealth.describe(
    "Dapr application health check configuration",
  ).nullish(),
  "maxConcurrency": z.number().int().describe(
    "Maximum number of concurrent requests, events handled by the Dapr sidecar",
  ).nullish(),
});

const LoggerSetting = z.looseObject({
  "logger": z.string().describe("Logger name.").nullish(),
  "level": z.string().describe("The specified logger's log level.").nullish(),
});

const RuntimeJavaJavaAgentLogging = z.looseObject({
  "loggerSettings": z.array(LoggerSetting).describe(
    "Settings of the logger for the java app.",
  ).nullish(),
});

const RuntimeJavaJavaAgent = z.looseObject({
  "enabled": z.boolean().describe(
    "Enable java agent injection for the java app.",
  ).nullish(),
  "logging": RuntimeJavaJavaAgentLogging.describe(
    "Capabilities on the java logging scenario.",
  ).nullish(),
});

const RuntimeJava = z.looseObject({
  "enableMetrics": z.boolean().describe(
    "Enable jmx core metrics for the java app",
  ).nullish(),
  "javaAgent": RuntimeJavaJavaAgent.describe(
    "Diagnostic capabilities achieved by java agent",
  ).nullish(),
});

const RuntimeDotnet = z.looseObject({
  "autoConfigureDataProtection": z.boolean().describe(
    "Auto configure the ASP.NET Core Data Protection feature",
  ).nullish(),
});

const Runtime = z.looseObject({
  "java": RuntimeJava.describe("Java app configuration").nullish(),
  "dotnet": RuntimeDotnet.describe(".NET app configuration").nullish(),
});

const Service = z.looseObject({
  "type": z.string().describe("Dev ContainerApp service type").nullish(),
});

const IdentitySettings = z.looseObject({
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
  "lifecycle": z.string().describe(
    "Use to select the lifecycle stages of a Container App during which the Managed Identity should be available.",
  ).nullish(),
});

const Configuration = z.looseObject({
  "secrets": z.array(Secret).describe(
    "Collection of secrets used by a Container app",
  ).nullish(),
  "activeRevisionsMode": z.string().describe(
    "ActiveRevisionsMode controls how active revisions are handled for the Container app:\n<list><item>Multiple: multiple revisions can be active.</item><item>Single: Only one revision can be active at a time. Revision weights can not be used in this mode. If no value if provided, this is the default.</item></list>",
  ).nullish(),
  "targetLabel": z.string().describe(
    "Required in labels revisions mode. Label to apply to newly created revision.",
  ).nullish(),
  "ingress": Ingress.describe("Ingress configurations.").nullish(),
  "registries": z.array(RegistryCredentials).describe(
    "Collection of private container registry credentials for containers used by the Container app",
  ).nullish(),
  "dapr": Dapr.describe("Dapr configuration for the Container App.").nullish(),
  "runtime": Runtime.describe(
    "App runtime configuration for the Container App.",
  ).nullish(),
  "maxInactiveRevisions": z.number().int().describe(
    "Optional. Max inactive revisions a Container App can have.",
  ).nullish(),
  "revisionTransitionThreshold": z.number().int().describe(
    "Optional. The percent of the total number of replicas that must be brought up before revision transition occurs. Defaults to 100 when none is given. Value must be greater than 0 and less than or equal to 100.",
  ).nullish(),
  "service": Service.describe("Container App to be a dev Container App Service")
    .nullish(),
  "identitySettings": z.array(IdentitySettings).describe(
    "Optional settings for Managed Identities that are assigned to the Container App. If a Managed Identity is not specified here, default settings will be used.",
  ).nullish(),
});

const EnvironmentVar = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the environment variable value.",
  ).nullish(),
});

const ContainerResources = z.looseObject({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
  "ephemeralStorage": z.string().describe('Ephemeral Storage, e.g. "1Gi"')
    .nullish(),
  "gpu": z.number().describe(
    "Required GPU in cores for GPU based app, e.g. 1.0",
  ).nullish(),
});

const VolumeMount = z.looseObject({
  "volumeName": z.string().describe("This must match the Name of a Volume.")
    .nullish(),
  "mountPath": z.string().describe(
    "Path within the container at which the volume should be mounted.Must not contain ':'.",
  ).nullish(),
  "subPath": z.string().describe(
    "Path within the volume from which the container's volume should be mounted. Defaults to \"\" (volume's root).",
  ).nullish(),
});

const InitContainer = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": ContainerResources.describe("Container resource requirements.")
    .nullish(),
  "volumeMounts": z.array(VolumeMount).describe("Container volume mounts.")
    .nullish(),
});

const ContainerAppProbeHttpGetHttpHeadersItem = z.looseObject({
  "name": z.string().describe("The header field name").nullish(),
  "value": z.string().describe("The header field value").nullish(),
});

const ContainerAppProbeHttpGet = z.looseObject({
  "host": z.string().describe(
    'Host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ).nullish(),
  "httpHeaders": z.array(ContainerAppProbeHttpGetHttpHeadersItem).describe(
    "Custom headers to set in the request. HTTP allows repeated headers.",
  ).nullish(),
  "path": z.string().describe("Path to access on the HTTP server.").nullish(),
  "port": z.number().int().describe(
    "Name or number of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ).nullish(),
  "scheme": z.string().describe(
    "Scheme to use for connecting to the host. Defaults to HTTP.",
  ).nullish(),
});

const ContainerAppProbeTcpSocket = z.looseObject({
  "host": z.string().describe(
    "Optional: Host name to connect to, defaults to the pod IP.",
  ).nullish(),
  "port": z.number().int().describe(
    "Number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.",
  ).nullish(),
});

const ContainerAppProbe = z.looseObject({
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "httpGet": ContainerAppProbeHttpGet.describe(
    "HTTPGet specifies the http request to perform.",
  ).nullish(),
  "initialDelaySeconds": z.number().int().describe(
    "Number of seconds after the container has started before liveness probes are initiated. Minimum value is 1. Maximum value is 60.",
  ).nullish(),
  "periodSeconds": z.number().int().describe(
    "How often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "Minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1. Maximum value is 10.",
  ).nullish(),
  "tcpSocket": ContainerAppProbeTcpSocket.describe(
    "TCPSocket specifies an action involving a TCP port. TCP hooks not yet supported.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is an alpha field and requires enabling ProbeTerminationGracePeriod feature gate. Maximum value is 3600 seconds (1 hour)",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. Maximum value is 240.",
  ).nullish(),
  "type": z.string().describe("The type of probe.").nullish(),
});

const Container = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "imageType": z.string().describe(
    "The type of the image. Set to CloudBuild to let the system manages the image, where user will not be able to update image through image field. Set to ContainerImage for user provided image.",
  ).nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": ContainerResources.describe("Container resource requirements.")
    .nullish(),
  "volumeMounts": z.array(VolumeMount).describe("Container volume mounts.")
    .nullish(),
  "probes": z.array(ContainerAppProbe).describe(
    "List of probes for the container.",
  ).nullish(),
});

const ScaleRuleAuth = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRule = z.looseObject({
  "accountName": z.string().describe(
    "Storage account name. required if using managed identity to authenticate",
  ).nullish(),
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const CustomScaleRule = z.looseObject({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const HttpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const TcpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe tcp scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the tcp scale rule.",
  ).nullish(),
  "identity": z.string().describe(
    "The resource ID of a user-assigned managed identity that is assigned to the Container App, or 'system' for system-assigned identity.",
  ).nullish(),
});

const ScaleRule = z.looseObject({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRule.describe("Azure Queue based scaling.").nullish(),
  "custom": CustomScaleRule.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRule.describe("HTTP requests based scaling.").nullish(),
  "tcp": TcpScaleRule.describe("Tcp requests based scaling.").nullish(),
});

const Scale = z.looseObject({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "cooldownPeriod": z.number().int().describe(
    "Optional. KEDA Cooldown Period in seconds. Defaults to 300 seconds if not set.",
  ).nullish(),
  "pollingInterval": z.number().int().describe(
    "Optional. KEDA Polling Interval in seconds. Defaults to 30 seconds if not set.",
  ).nullish(),
  "allowScalingRuleOverride": z.boolean().describe(
    "Optional. Whether custom scale rules can override the automatic scale rules. This property is only applicable to Function Apps.",
  ).nullish(),
  "rules": z.array(ScaleRule).describe("Scaling rules.").nullish(),
});

const SecretVolumeItem = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the secret value.",
  ).nullish(),
  "path": z.string().describe(
    "Path to project secret to. If no path is provided, path defaults to name of secret listed in secretRef.",
  ).nullish(),
});

const Volume = z.looseObject({
  "name": z.string().describe("Volume name.").nullish(),
  "storageType": z.string().describe(
    "Storage type for the volume. If not provided, use EmptyDir.",
  ).nullish(),
  "storageName": z.string().describe(
    "Name of storage resource. No need to provide for EmptyDir and Secret.",
  ).nullish(),
  "secrets": z.array(SecretVolumeItem).describe(
    "List of secrets to be added in volume. If no secrets are provided, all secrets in collection will be added to volume.",
  ).nullish(),
  "mountOptions": z.string().describe(
    "Mount options used while mounting the Azure file share or NFS Azure file share. Must be a comma-separated string.",
  ).nullish(),
});

const ServiceBind = z.looseObject({
  "serviceId": z.string().describe("Resource id of the target service")
    .nullish(),
  "name": z.string().describe("Name of the service bind").nullish(),
  "clientType": z.string().describe(
    "Type of the client to be used to connect to the service",
  ).nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
    "Customized keys for customizing injected values to the app",
  ).nullish(),
});

const Template = z.looseObject({
  "revisionSuffix": z.string().describe(
    "User friendly suffix that is appended to the revision name",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the Container App Instance needs to terminate gracefully. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.",
  ).nullish(),
  "initContainers": z.array(InitContainer).describe(
    "List of specialized containers that run before app containers.",
  ).nullish(),
  "containers": z.array(Container).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "scale": Scale.describe("Scaling properties for the Container App.")
    .nullish(),
  "volumes": z.array(Volume).describe(
    "List of volume definitions for the Container App.",
  ).nullish(),
  "serviceBinds": z.array(ServiceBind).describe(
    "List of container app services bound to the app",
  ).nullish(),
});

const ContainerAppProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Container App.",
  ).nullish(),
  "runningStatus": z.string().describe("Running status of the Container App.")
    .nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment",
  ).nullish(),
  "managedEnvironmentId": z.string().describe(
    "Deprecated. Resource ID of the Container App's environment.",
  ).nullish(),
  "environmentId": z.string().describe("Resource ID of environment.").nullish(),
  "networking": ContainerAppNetworkingConfiguration.describe(
    "Networking configuration for the Container App.",
  ).nullish(),
  "workloadProfileName": z.string().describe(
    "Workload profile name to pin for container app execution.",
  ).nullish(),
  "patchingConfiguration": ContainerAppPropertiesPatchingConfiguration.describe(
    "Container App auto patch configuration.",
  ).nullish(),
  "latestRevisionName": z.string().describe(
    "Name of the latest revision of the Container App.",
  ).nullish(),
  "latestReadyRevisionName": z.string().describe(
    "Name of the latest ready revision of the Container App.",
  ).nullish(),
  "latestRevisionFqdn": z.string().describe(
    "Fully Qualified Domain Name of the latest revision of the Container App.",
  ).nullish(),
  "customDomainVerificationId": z.string().describe(
    "Id used to verify domain name ownership",
  ).nullish(),
  "configuration": Configuration.describe(
    "Non versioned Container App configuration properties.",
  ).nullish(),
  "template": Template.describe(
    "Container App versioned application definition.",
  ).nullish(),
  "outboundIpAddresses": z.array(z.string()).describe(
    "Outbound IP Addresses for container app.",
  ).nullish(),
  "eventStreamEndpoint": z.string().describe(
    "The endpoint of the eventstream of the container app.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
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

const ContainerApp = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Container App.").nullish(),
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
  "properties": ContainerAppProperties.describe(
    "ContainerApp resource specific properties",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The complex type of the extended location.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "managed identities for the Container App to interact with other Azure services without maintaining any secrets or credentials in code.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata to represent the container app kind, representing if a container app is workflowapp or functionapp.",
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
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
});

/** Swamp extension model for Microsoft.App/containerApps/detectorProperties. Registered at `@swamp/azure/app/container-app-detector-property`. */
export const model = {
  type: "@swamp/azure/app/container-app-detector-property",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, containerAppName",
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
        "Microsoft.App/containerApps/detectorProperties as last read from Azure",
      schema: ContainerApp,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the properties of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-detector-property is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
