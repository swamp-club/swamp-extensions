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

// Auto-generated extension model for @swamp/azure/gcpconnector/cloud-function
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/cloudFunctions.
 *
 * A Microsoft.GcpConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.GcpConnector/cloudFunctions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GcpConnector",
    "resourceType": "cloudFunctions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/cloudFunctions/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OnDeployUpdatePolicyInput = z.object({
  "runtimeVersion": z.string().describe(
    "Output only. contains the runtime version which was used during latest function deployment.",
  ).nullish(),
});

const RepoSourceInput = z.object({
  "branchName": z.string().describe(
    "Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax",
  ).nullish(),
  "commitSha": z.string().describe("Explicit commit SHA to build.").nullish(),
  "dir": z.string().describe(
    "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)",
  ).nullish(),
  "projectId": z.string().describe(
    "ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.",
  ).nullish(),
  "repoName": z.string().describe("Name of the Cloud Source Repository.")
    .nullish(),
  "tagName": z.string().describe(
    "Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax",
  ).nullish(),
});

const StorageSourceInput = z.object({
  "bucket": z.string().describe(
    "Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).",
  ).nullish(),
  "generation": z.string().describe(
    "Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.",
  ).nullish(),
  "object": z.string().describe(
    "Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.",
  ).nullish(),
});

const SourceInput = z.object({
  "gitUri": z.string().describe(
    "If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//",
  ).nullish(),
  "repoSource": RepoSourceInput.describe(
    "If provided, get the source from this location in a Cloud Source Repository.",
  ).nullish(),
  "storageSource": StorageSourceInput.describe(
    "If provided, get the source from this location in Google Cloud Storage.",
  ).nullish(),
});

const SourceProvenanceInput = z.object({
  "gitUri": z.string().describe(
    "A copy of the build's `source.git_uri`, if exists, with any commits resolved.",
  ).nullish(),
  "resolvedRepoSource": RepoSourceInput.describe(
    "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
  ).nullish(),
  "resolvedStorageSource": StorageSourceInput.describe(
    "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
  ).nullish(),
});

const BuildConfigInput = z.object({
  "automaticUpdatePolicy": z.unknown().describe(
    "AutomaticUpdatePolicy of BuildConfig.",
  ).nullish(),
  "build": z.string().describe(
    "Output only. The Cloud Build name of the latest successful deployment of the function.",
  ).nullish(),
  "dockerRegistry": z.string().describe(
    "Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments. Known values: DOCKER_REGISTRY_UNSPECIFIED, CONTAINER_REGISTRY, ARTIFACT_REGISTRY.",
  ).nullish(),
  "dockerRepository": z.string().describe(
    "Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.",
  ).nullish(),
  "entryPoint": z.string().describe(
    'The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.',
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "User-provided build-time environment variables for the function",
  ).nullish(),
  "onDeployUpdatePolicy": OnDeployUpdatePolicyInput.describe(
    "OnDeployUpdatePolicy of BuildConfig.",
  ).nullish(),
  "runtime": z.string().describe(
    "The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).",
  ).nullish(),
  "serviceAccount": z.string().describe(
    "Service account to be used for building the container. The format of this field is `projects/{projectId}/serviceAccounts/{serviceAccountEmail}`.",
  ).nullish(),
  "source": SourceInput.describe("The location of the function source code.")
    .nullish(),
  "sourceProvenance": SourceProvenanceInput.describe(
    "Output only. A permanent fixed identifier for source.",
  ).nullish(),
  "sourceToken": z.string().describe(
    "An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.",
  ).nullish(),
  "workerPool": z.string().describe(
    "Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.",
  ).nullish(),
});

const EventFilterInput = z.object({
  "attribute": z.string().describe(
    "Required. The name of a CloudEvents attribute.",
  ).nullish(),
  "operator": z.string().describe(
    "Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.",
  ).nullish(),
  "value": z.string().describe("Required. The value for the attribute.")
    .nullish(),
});

const EventTriggerInput = z.object({
  "channel": z.string().describe(
    "Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.",
  ).nullish(),
  "eventFilters": z.array(EventFilterInput).describe(
    "Criteria used to filter events.",
  ).nullish(),
  "eventType": z.string().describe(
    "Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.",
  ).nullish(),
  "pubsubTopic": z.string().describe(
    "Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.",
  ).nullish(),
  "retryPolicy": z.string().describe(
    "Optional. If unset, then defaults to ignoring failures (i.e. not retrying them). Known values: RETRY_POLICY_UNSPECIFIED, RETRY_POLICY_DO_NOT_RETRY, RETRY_POLICY_RETRY.",
  ).nullish(),
  "service": z.string().describe(
    "Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.",
  ).nullish(),
  "serviceAccountEmail": z.string().describe(
    "Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.",
  ).nullish(),
  "trigger": z.string().describe(
    "Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.",
  ).nullish(),
  "triggerRegion": z.string().describe(
    "The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.",
  ).nullish(),
});

const SecretEnvVarInput = z.object({
  "key": z.string().describe("Name of the environment variable.").nullish(),
  "projectId": z.string().describe(
    "Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Name of the secret in secret manager (not the full resource name).",
  ).nullish(),
  "version": z.string().describe(
    "Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.",
  ).nullish(),
});

const SecretVersionInput = z.object({
  "path": z.string().describe(
    "Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.",
  ).nullish(),
});

const SecretVolumeInput = z.object({
  "mountPath": z.string().describe(
    "The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets",
  ).nullish(),
  "projectId": z.string().describe(
    "Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Name of the secret in secret manager (not the full resource name).",
  ).nullish(),
  "versions": z.array(SecretVersionInput).describe(
    "List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.",
  ).nullish(),
});

const ServiceConfigInput = z.object({
  "allTrafficOnLatestRevision": z.boolean().describe(
    "Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.",
  ).nullish(),
  "availableCpu": z.string().describe(
    'The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU',
  ).nullish(),
  "availableMemory": z.string().describe(
    "The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "Environment variables that shall be available during function execution.",
  ).nullish(),
  "ingressSettings": z.string().describe(
    "The ingress settings for the function, controlling what traffic can reach it. Known values: INGRESS_SETTINGS_UNSPECIFIED, ALLOW_ALL, ALLOW_INTERNAL_ONLY, ALLOW_INTERNAL_AND_GCLB.",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.",
  ).nullish(),
  "maxInstanceRequestConcurrency": z.number().int().describe(
    "Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.",
  ).nullish(),
  "minInstanceCount": z.number().int().describe(
    "The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.",
  ).nullish(),
  "revision": z.string().describe("Output only. The name of service revision.")
    .nullish(),
  "secretEnvironmentVariables": z.array(SecretEnvVarInput).describe(
    "Secret environment variables configuration.",
  ).nullish(),
  "secretVolumes": z.array(SecretVolumeInput).describe(
    "Secret volumes configuration.",
  ).nullish(),
  "securityLevel": z.string().describe(
    "Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY. Known values: SECURITY_LEVEL_UNSPECIFIED, SECURE_ALWAYS, SECURE_OPTIONAL.",
  ).nullish(),
  "service": z.string().describe(
    "Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`",
  ).nullish(),
  "serviceAccountEmail": z.string().describe(
    "The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.",
  ).nullish(),
  "uri": z.string().describe("Output only. URI of the Service deployed.")
    .nullish(),
  "vpcConnector": z.string().describe(
    "The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.",
  ).nullish(),
  "vpcConnectorEgressSettings": z.string().describe(
    "The egress settings for the connector, controlling what traffic is diverted through it. Known values: VPC_CONNECTOR_EGRESS_SETTINGS_UNSPECIFIED, PRIVATE_RANGES_ONLY, ALL_TRAFFIC.",
  ).nullish(),
});

const GoogleCloudFunctionsV2StateMessageInput = z.object({
  "message": z.string().describe("The message.").nullish(),
  "severity": z.string().describe(
    "Severity of the state message. Known values: SEVERITY_UNSPECIFIED, ERROR, WARNING, INFO.",
  ).nullish(),
  "type": z.string().describe("One-word CamelCase type of the state message.")
    .nullish(),
});

const GcpFunctionPropertiesInput = z.object({
  "buildConfig": BuildConfigInput.describe(
    "Describes the Build step of the function that builds a container from the given source.",
  ).nullish(),
  "createTime": z.string().describe(
    "Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.",
  ).nullish(),
  "description": z.string().describe("User-provided description of a function.")
    .nullish(),
  "environment": z.string().describe(
    "Describe whether the function is 1st Gen or 2nd Gen. Known values: ENVIRONMENT_UNSPECIFIED, GEN_1, GEN_2.",
  ).nullish(),
  "eventTrigger": EventTriggerInput.describe(
    "An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.",
  ).nullish(),
  "kmsKeyName": z.string().describe(
    "Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels associated with this Cloud Function.",
  ).nullish(),
  "name": z.string().describe(
    "A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe("Output only. Reserved for future use.")
    .nullish(),
  "satisfiesPzi": z.boolean().describe("Output only. Reserved for future use.")
    .nullish(),
  "serviceConfig": ServiceConfigInput.describe(
    "Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).",
  ).nullish(),
  "state": z.string().describe(
    "Output only. State of the function. Known values: STATE_UNSPECIFIED, ACTIVE, FAILED, DEPLOYING, DELETING, UNKNOWN, DETACHING, DETACH_FAILED.",
  ).nullish(),
  "stateMessages": z.array(GoogleCloudFunctionsV2StateMessageInput).describe(
    "Output only. State Messages for this Cloud Function.",
  ).nullish(),
  "updateTime": z.string().describe(
    "Output only. The last update timestamp of a Cloud Function.",
  ).nullish(),
  "url": z.string().describe("Output only. The deployed url for the function.")
    .nullish(),
});

const FunctionPropertiesInput = z.object({
  "gcpProperties": GcpFunctionPropertiesInput.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
});

const OnDeployUpdatePolicyCreate: z.ZodType = z.object({
  "runtimeVersion": z.string().nullish(),
});

const RepoSourceCreate: z.ZodType = z.object({
  "branchName": z.string().nullish(),
  "commitSha": z.string().nullish(),
  "dir": z.string().nullish(),
  "projectId": z.string().nullish(),
  "repoName": z.string().nullish(),
  "tagName": z.string().nullish(),
});

const StorageSourceCreate: z.ZodType = z.object({
  "bucket": z.string().nullish(),
  "generation": z.string().nullish(),
  "object": z.string().nullish(),
});

const SourceCreate: z.ZodType = z.object({
  "gitUri": z.string().nullish(),
  "repoSource": RepoSourceCreate.nullish(),
  "storageSource": StorageSourceCreate.nullish(),
});

const SourceProvenanceCreate: z.ZodType = z.object({
  "gitUri": z.string().nullish(),
  "resolvedRepoSource": RepoSourceCreate.nullish(),
  "resolvedStorageSource": StorageSourceCreate.nullish(),
});

const BuildConfigCreate: z.ZodType = z.object({
  "automaticUpdatePolicy": z.unknown().nullish(),
  "build": z.string().nullish(),
  "dockerRegistry": z.string().nullish(),
  "dockerRepository": z.string().nullish(),
  "entryPoint": z.string().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).nullish(),
  "onDeployUpdatePolicy": OnDeployUpdatePolicyCreate.nullish(),
  "runtime": z.string().nullish(),
  "serviceAccount": z.string().nullish(),
  "source": SourceCreate.nullish(),
  "sourceProvenance": SourceProvenanceCreate.nullish(),
  "sourceToken": z.string().nullish(),
  "workerPool": z.string().nullish(),
});

const EventFilterCreate: z.ZodType = z.object({
  "attribute": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const EventTriggerCreate: z.ZodType = z.object({
  "channel": z.string().nullish(),
  "eventFilters": z.array(EventFilterCreate).nullish(),
  "eventType": z.string().nullish(),
  "pubsubTopic": z.string().nullish(),
  "retryPolicy": z.string().nullish(),
  "service": z.string().nullish(),
  "serviceAccountEmail": z.string().nullish(),
  "trigger": z.string().nullish(),
  "triggerRegion": z.string().nullish(),
});

const SecretEnvVarCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "projectId": z.string().nullish(),
  "secret": z.string().nullish(),
  "version": z.string().nullish(),
});

const SecretVersionCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "version": z.string().nullish(),
});

const SecretVolumeCreate: z.ZodType = z.object({
  "mountPath": z.string().nullish(),
  "projectId": z.string().nullish(),
  "secret": z.string().nullish(),
  "versions": z.array(SecretVersionCreate).nullish(),
});

const ServiceConfigCreate: z.ZodType = z.object({
  "allTrafficOnLatestRevision": z.boolean().nullish(),
  "availableCpu": z.string().nullish(),
  "availableMemory": z.string().nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).nullish(),
  "ingressSettings": z.string().nullish(),
  "maxInstanceCount": z.number().int().nullish(),
  "maxInstanceRequestConcurrency": z.number().int().nullish(),
  "minInstanceCount": z.number().int().nullish(),
  "revision": z.string().nullish(),
  "secretEnvironmentVariables": z.array(SecretEnvVarCreate).nullish(),
  "secretVolumes": z.array(SecretVolumeCreate).nullish(),
  "securityLevel": z.string().nullish(),
  "service": z.string().nullish(),
  "serviceAccountEmail": z.string().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
  "uri": z.string().nullish(),
  "vpcConnector": z.string().nullish(),
  "vpcConnectorEgressSettings": z.string().nullish(),
});

const GoogleCloudFunctionsV2StateMessageCreate: z.ZodType = z.object({
  "message": z.string().nullish(),
  "severity": z.string().nullish(),
  "type": z.string().nullish(),
});

const GcpFunctionPropertiesCreate: z.ZodType = z.object({
  "buildConfig": BuildConfigCreate.nullish(),
  "createTime": z.string().nullish(),
  "description": z.string().nullish(),
  "environment": z.string().nullish(),
  "eventTrigger": EventTriggerCreate.nullish(),
  "kmsKeyName": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "name": z.string().nullish(),
  "satisfiesPzs": z.boolean().nullish(),
  "satisfiesPzi": z.boolean().nullish(),
  "serviceConfig": ServiceConfigCreate.nullish(),
  "state": z.string().nullish(),
  "stateMessages": z.array(GoogleCloudFunctionsV2StateMessageCreate).nullish(),
  "updateTime": z.string().nullish(),
  "url": z.string().nullish(),
});

const FunctionPropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpFunctionPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "gcpProjectNumber": z.string().nullish(),
  "gcpProjectId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "gcpSourceSchema": z.string().nullish(),
  "gcpRegion": z.string().nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const OnDeployUpdatePolicy = z.looseObject({
  "runtimeVersion": z.string().describe(
    "Output only. contains the runtime version which was used during latest function deployment.",
  ).nullish(),
});

const RepoSource = z.looseObject({
  "branchName": z.string().describe(
    "Regex matching branches to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax",
  ).nullish(),
  "commitSha": z.string().describe("Explicit commit SHA to build.").nullish(),
  "dir": z.string().describe(
    "Directory, relative to the source root, in which to run the build. This must be a relative path. If a step's `dir` is specified and is an absolute path, this value is ignored for that step's execution. eg. helloworld (no leading slash allowed)",
  ).nullish(),
  "projectId": z.string().describe(
    "ID of the project that owns the Cloud Source Repository. If omitted, the project ID requesting the build is assumed.",
  ).nullish(),
  "repoName": z.string().describe("Name of the Cloud Source Repository.")
    .nullish(),
  "tagName": z.string().describe(
    "Regex matching tags to build. The syntax of the regular expressions accepted is the syntax accepted by RE2 and described at https://github.com/google/re2/wiki/Syntax",
  ).nullish(),
});

const StorageSource = z.looseObject({
  "bucket": z.string().describe(
    "Google Cloud Storage bucket containing the source (see [Bucket Name Requirements](https://cloud.google.com/storage/docs/bucket-naming#requirements)).",
  ).nullish(),
  "generation": z.string().describe(
    "Google Cloud Storage generation for the object. If the generation is omitted, the latest generation will be used.",
  ).nullish(),
  "object": z.string().describe(
    "Google Cloud Storage object containing the source. This object must be a gzipped archive file (`.tar.gz`) containing source to build.",
  ).nullish(),
});

const Source = z.looseObject({
  "gitUri": z.string().describe(
    "If provided, get the source from GitHub repository. This option is valid only for GCF 1st Gen function. Example: https://github.com///blob//",
  ).nullish(),
  "repoSource": RepoSource.describe(
    "If provided, get the source from this location in a Cloud Source Repository.",
  ).nullish(),
  "storageSource": StorageSource.describe(
    "If provided, get the source from this location in Google Cloud Storage.",
  ).nullish(),
});

const SourceProvenance = z.looseObject({
  "gitUri": z.string().describe(
    "A copy of the build's `source.git_uri`, if exists, with any commits resolved.",
  ).nullish(),
  "resolvedRepoSource": RepoSource.describe(
    "A copy of the build's `source.repo_source`, if exists, with any revisions resolved.",
  ).nullish(),
  "resolvedStorageSource": StorageSource.describe(
    "A copy of the build's `source.storage_source`, if exists, with any generations resolved.",
  ).nullish(),
});

const BuildConfig = z.looseObject({
  "automaticUpdatePolicy": z.unknown().describe(
    "AutomaticUpdatePolicy of BuildConfig.",
  ).nullish(),
  "build": z.string().describe(
    "Output only. The Cloud Build name of the latest successful deployment of the function.",
  ).nullish(),
  "dockerRegistry": z.string().describe(
    "Docker Registry to use for this deployment. This configuration is only applicable to 1st Gen functions, 2nd Gen functions can only use Artifact Registry. If `docker_repository` field is specified, this field will be automatically set as `ARTIFACT_REGISTRY`. If unspecified, it currently defaults to `CONTAINER_REGISTRY`. This field may be overridden by the backend for eligible deployments.",
  ).nullish(),
  "dockerRepository": z.string().describe(
    "Repository in Artifact Registry to which the function docker image will be pushed after it is built by Cloud Build. If specified by user, it is created and managed by user with a customer managed encryption key. Otherwise, GCF will create and use a repository named 'gcf-artifacts' for every deployed region. It must match the pattern `projects/{project}/locations/{location}/repositories/{repository}`. Cross-project repositories are not supported. Cross-location repositories are not supported. Repository format must be 'DOCKER'.",
  ).nullish(),
  "entryPoint": z.string().describe(
    'The name of the function (as defined in source code) that will be executed. Defaults to the resource name suffix, if not specified. For backward compatibility, if function with given name is not found, then the system will try to use function named "function". For Node.js this is name of a function exported by the module specified in `source_location`.',
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "User-provided build-time environment variables for the function",
  ).nullish(),
  "onDeployUpdatePolicy": OnDeployUpdatePolicy.describe(
    "OnDeployUpdatePolicy of BuildConfig.",
  ).nullish(),
  "runtime": z.string().describe(
    "The runtime in which to run the function. Required when deploying a new function, optional when updating an existing function. For a complete list of possible choices, see the [`gcloud` command reference](https://cloud.google.com/sdk/gcloud/reference/functions/deploy#--runtime).",
  ).nullish(),
  "serviceAccount": z.string().describe(
    "Service account to be used for building the container. The format of this field is `projects/{projectId}/serviceAccounts/{serviceAccountEmail}`.",
  ).nullish(),
  "source": Source.describe("The location of the function source code.")
    .nullish(),
  "sourceProvenance": SourceProvenance.describe(
    "Output only. A permanent fixed identifier for source.",
  ).nullish(),
  "sourceToken": z.string().describe(
    "An identifier for Firebase function sources. Disclaimer: This field is only supported for Firebase function deployments.",
  ).nullish(),
  "workerPool": z.string().describe(
    "Name of the Cloud Build Custom Worker Pool that should be used to build the function. The format of this field is `projects/{project}/locations/{region}/workerPools/{workerPool}` where {project} and {region} are the project id and region respectively where the worker pool is defined and {workerPool} is the short name of the worker pool. If the project id is not the same as the function, then the Cloud Functions Service Agent (service-@gcf-admin-robot.iam.gserviceaccount.com) must be granted the role Cloud Build Custom Workers Builder (roles/cloudbuild.customworkers.builder) in the project.",
  ).nullish(),
});

const EventFilter = z.looseObject({
  "attribute": z.string().describe(
    "Required. The name of a CloudEvents attribute.",
  ).nullish(),
  "operator": z.string().describe(
    "Optional. The operator used for matching the events with the value of the filter. If not specified, only events that have an exact key-value pair specified in the filter are matched. The only allowed value is `match-path-pattern`.",
  ).nullish(),
  "value": z.string().describe("Required. The value for the attribute.")
    .nullish(),
});

const EventTrigger = z.looseObject({
  "channel": z.string().describe(
    "Optional. The name of the channel associated with the trigger in `projects/{project}/locations/{location}/channels/{channel}` format. You must provide a channel to receive events from Eventarc SaaS partners.",
  ).nullish(),
  "eventFilters": z.array(EventFilter).describe(
    "Criteria used to filter events.",
  ).nullish(),
  "eventType": z.string().describe(
    "Required. The type of event to observe. For example: `google.cloud.audit.log.v1.written` or `google.cloud.pubsub.topic.v1.messagePublished`.",
  ).nullish(),
  "pubsubTopic": z.string().describe(
    "Optional. The name of a Pub/Sub topic in the same project that will be used as the transport topic for the event delivery. Format: `projects/{project}/topics/{topic}`. This is only valid for events of type `google.cloud.pubsub.topic.v1.messagePublished`. The topic provided here will not be deleted at function deletion.",
  ).nullish(),
  "retryPolicy": z.string().describe(
    "Optional. If unset, then defaults to ignoring failures (i.e. not retrying them).",
  ).nullish(),
  "service": z.string().describe(
    "Optional. The hostname of the service that 1st Gen function should be observed. If no string is provided, the default service implementing the API will be used. For example, `storage.googleapis.com` is the default for all event types in the `google.storage` namespace. The field is only applicable to 1st Gen functions.",
  ).nullish(),
  "serviceAccountEmail": z.string().describe(
    "Optional. The email of the trigger's service account. The service account must have permission to invoke Cloud Run services, the permission is `run.routes.invoke`. If empty, defaults to the Compute Engine default service account: `{project_number}-compute@developer.gserviceaccount.com`.",
  ).nullish(),
  "trigger": z.string().describe(
    "Output only. The resource name of the Eventarc trigger. The format of this field is `projects/{project}/locations/{region}/triggers/{trigger}`.",
  ).nullish(),
  "triggerRegion": z.string().describe(
    "The region that the trigger will be in. The trigger will only receive events originating in this region. It can be the same region as the function, a different region or multi-region, or the global region. If not provided, defaults to the same region as the function.",
  ).nullish(),
});

const SecretEnvVar = z.looseObject({
  "key": z.string().describe("Name of the environment variable.").nullish(),
  "projectId": z.string().describe(
    "Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Name of the secret in secret manager (not the full resource name).",
  ).nullish(),
  "version": z.string().describe(
    "Version of the secret (version number or the string 'latest'). It is recommended to use a numeric version for secret environment variables as any updates to the secret value is not reflected until new instances start.",
  ).nullish(),
});

const SecretVersion = z.looseObject({
  "path": z.string().describe(
    "Relative path of the file under the mount path where the secret value for this version will be fetched and made available. For example, setting the mount_path as '/etc/secrets' and path as `secret_foo` would mount the secret value file at `/etc/secrets/secret_foo`.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the secret (version number or the string 'latest'). It is preferable to use `latest` version with secret volumes as secret value changes are reflected immediately.",
  ).nullish(),
});

const SecretVolume = z.looseObject({
  "mountPath": z.string().describe(
    "The path within the container to mount the secret volume. For example, setting the mount_path as `/etc/secrets` would mount the secret value files under the `/etc/secrets` directory. This directory will also be completely shadowed and unavailable to mount any other secrets. Recommended mount path: /etc/secrets",
  ).nullish(),
  "projectId": z.string().describe(
    "Project identifier (preferably project number but can also be the project ID) of the project that contains the secret. If not set, it is assumed that the secret is in the same project as the function.",
  ).nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "Name of the secret in secret manager (not the full resource name).",
  ).nullish(),
  "versions": z.array(SecretVersion).describe(
    "List of secret versions to mount for this secret. If empty, the `latest` version of the secret will be made available in a file named after the secret under the mount point.",
  ).nullish(),
});

const ServiceConfig = z.looseObject({
  "allTrafficOnLatestRevision": z.boolean().describe(
    "Whether 100% of traffic is routed to the latest revision. On CreateFunction and UpdateFunction, when set to true, the revision being deployed will serve 100% of traffic, ignoring any traffic split settings, if any. On GetFunction, true will be returned if the latest revision is serving 100% of traffic.",
  ).nullish(),
  "availableCpu": z.string().describe(
    'The number of CPUs used in a single container instance. Default value is calculated from available memory. Supports the same values as Cloud Run, see https://cloud.google.com/run/docs/reference/rest/v1/Container#resourcerequirements Example: "1" indicates 1 vCPU',
  ).nullish(),
  "availableMemory": z.string().describe(
    "The amount of memory available for a function. Defaults to 256M. Supported units are k, M, G, Mi, Gi. If no unit is supplied the value is interpreted as bytes. See https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/api/resource/quantity.go a full description.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "Environment variables that shall be available during function execution.",
  ).nullish(),
  "ingressSettings": z.string().describe(
    "The ingress settings for the function, controlling what traffic can reach it.",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The limit on the maximum number of function instances that may coexist at a given time. In some cases, such as rapid traffic surges, Cloud Functions may, for a short period of time, create more instances than the specified max instances limit. If your function cannot tolerate this temporary behavior, you may want to factor in a safety margin and set a lower max instances value than your function can tolerate. See the [Max Instances](https://cloud.google.com/functions/docs/max-instances) Guide for more details.",
  ).nullish(),
  "maxInstanceRequestConcurrency": z.number().int().describe(
    "Sets the maximum number of concurrent requests that each instance can receive. Defaults to 1.",
  ).nullish(),
  "minInstanceCount": z.number().int().describe(
    "The limit on the minimum number of function instances that may coexist at a given time. Function instances are kept in idle state for a short period after they finished executing the request to reduce cold start time for subsequent requests. Setting a minimum instance count will ensure that the given number of instances are kept running in idle state always. This can help with cold start times when jump in incoming request count occurs after the idle instance would have been stopped in the default case.",
  ).nullish(),
  "revision": z.string().describe("Output only. The name of service revision.")
    .nullish(),
  "secretEnvironmentVariables": z.array(SecretEnvVar).describe(
    "Secret environment variables configuration.",
  ).nullish(),
  "secretVolumes": z.array(SecretVolume).describe(
    "Secret volumes configuration.",
  ).nullish(),
  "securityLevel": z.string().describe(
    "Security level configure whether the function only accepts https. This configuration is only applicable to 1st Gen functions with Http trigger. By default https is optional for 1st Gen functions; 2nd Gen functions are https ONLY.",
  ).nullish(),
  "service": z.string().describe(
    "Output only. Name of the service associated with a Function. The format of this field is `projects/{project}/locations/{region}/services/{service}`",
  ).nullish(),
  "serviceAccountEmail": z.string().describe(
    "The email of the service's service account. If empty, defaults to `{project_number}-compute@developer.gserviceaccount.com`.",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "The function execution timeout. Execution is considered failed and can be terminated if the function is not completed at the end of the timeout period. Defaults to 60 seconds.",
  ).nullish(),
  "uri": z.string().describe("Output only. URI of the Service deployed.")
    .nullish(),
  "vpcConnector": z.string().describe(
    "The Serverless VPC Access connector that this cloud function can connect to. The format of this field is `projects/*/locations/*/connectors/*`.",
  ).nullish(),
  "vpcConnectorEgressSettings": z.string().describe(
    "The egress settings for the connector, controlling what traffic is diverted through it.",
  ).nullish(),
});

const GoogleCloudFunctionsV2StateMessage = z.looseObject({
  "message": z.string().describe("The message.").nullish(),
  "severity": z.string().describe("Severity of the state message.").nullish(),
  "type": z.string().describe("One-word CamelCase type of the state message.")
    .nullish(),
});

const GcpFunctionProperties = z.looseObject({
  "buildConfig": BuildConfig.describe(
    "Describes the Build step of the function that builds a container from the given source.",
  ).nullish(),
  "createTime": z.string().describe(
    "Output only. The create timestamp of a Cloud Function. This is only applicable to 2nd Gen functions.",
  ).nullish(),
  "description": z.string().describe("User-provided description of a function.")
    .nullish(),
  "environment": z.string().describe(
    "Describe whether the function is 1st Gen or 2nd Gen.",
  ).nullish(),
  "eventTrigger": EventTrigger.describe(
    "An Eventarc trigger managed by Google Cloud Functions that fires events in response to a condition in another service.",
  ).nullish(),
  "kmsKeyName": z.string().describe(
    "Resource name of a KMS crypto key (managed by the user) used to encrypt/decrypt function resources. It must match the pattern `projects/{project}/locations/{location}/keyRings/{key_ring}/cryptoKeys/{crypto_key}`.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels associated with this Cloud Function.",
  ).nullish(),
  "name": z.string().describe(
    "A user-defined name of the function. Function names must be unique globally and match pattern `projects/*/locations/*/functions/*`",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe("Output only. Reserved for future use.")
    .nullish(),
  "satisfiesPzi": z.boolean().describe("Output only. Reserved for future use.")
    .nullish(),
  "serviceConfig": ServiceConfig.describe(
    "Describes the Service being deployed. Currently deploys services to Cloud Run (fully managed).",
  ).nullish(),
  "state": z.string().describe("Output only. State of the function.").nullish(),
  "stateMessages": z.array(GoogleCloudFunctionsV2StateMessage).describe(
    "Output only. State Messages for this Cloud Function.",
  ).nullish(),
  "updateTime": z.string().describe(
    "Output only. The last update timestamp of a Cloud Function.",
  ).nullish(),
  "url": z.string().describe("Output only. The deployed url for the function.")
    .nullish(),
});

const FunctionProperties = z.looseObject({
  "gcpProperties": GcpFunctionProperties.describe("GCP Properties").nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
});

const CloudFunction = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of CloudFunction").nullish(),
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
  "properties": FunctionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FunctionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the cloud-function (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": FunctionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/cloudFunctions. Registered at `@swamp/azure/gcpconnector/cloud-function`. */
export const model = {
  type: "@swamp/azure/gcpconnector/cloud-function",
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
        "Microsoft.GcpConnector/cloudFunctions as last read from Azure",
      schema: CloudFunction,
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
      description: "A cloud-function found by list, named from its ARM ID",
      schema: CloudFunction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-function, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-function is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-function resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
