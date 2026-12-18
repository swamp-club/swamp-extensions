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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/flux-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/fluxConfigurations.
 *
 * The Flux Configuration object returned in Get & Put response.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "fluxConfigOperationStatusGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "fluxConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/fluxConfigurations/{fluxConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "fluxConfigurationName": "name",
    },
    "knownApiVersions": [
      "2025-04-01",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01",
        null,
      ],
      [
        "properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.scope",
        "2022-03-01",
        null,
      ],
      [
        "properties.namespace",
        "2022-03-01",
        null,
      ],
      [
        "properties.sourceKind",
        "2022-03-01",
        null,
      ],
      [
        "properties.suspend",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.url",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.timeoutInSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.syncIntervalInSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.repositoryRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.repositoryRef.branch",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.repositoryRef.tag",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.repositoryRef.semver",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.repositoryRef.commit",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.sshKnownHosts",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.httpsUser",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.httpsCACert",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.localAuthRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.gitRepository.provider",
        "2024-11-01",
        null,
      ],
      [
        "properties.bucket",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.url",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.bucketName",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.insecure",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.timeoutInSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.syncIntervalInSeconds",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.accessKey",
        "2022-03-01",
        null,
      ],
      [
        "properties.bucket.localAuthRef",
        "2022-03-01",
        null,
      ],
      [
        "properties.azureBlob",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.url",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.containerName",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.timeoutInSeconds",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.syncIntervalInSeconds",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.clientId",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.tenantId",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.clientSecret",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.clientCertificate",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.clientCertificatePassword",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.servicePrincipal.clientCertificateSendChain",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.accountKey",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.sasToken",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.managedIdentity",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.managedIdentity.clientId",
        "2022-07-01",
        null,
      ],
      [
        "properties.azureBlob.localAuthRef",
        "2022-07-01",
        null,
      ],
      [
        "properties.ociRepository",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.url",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.timeoutInSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.syncIntervalInSeconds",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.repositoryRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.repositoryRef.tag",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.repositoryRef.semver",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.repositoryRef.digest",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.layerSelector",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.layerSelector.mediaType",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.layerSelector.operation",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.verify",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.verify.provider",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.verify.verificationConfig",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.verify.matchOidcIdentity",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.insecure",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.useWorkloadIdentity",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.serviceAccountName",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.tlsConfig",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.tlsConfig.clientCertificate",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.tlsConfig.privateKey",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.tlsConfig.caCertificate",
        "2024-11-01",
        null,
      ],
      [
        "properties.ociRepository.localAuthRef",
        "2024-11-01",
        null,
      ],
      [
        "properties.kustomizations",
        "2022-03-01",
        null,
      ],
      [
        "properties.configurationProtectedSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.waitForReconciliation",
        "2023-05-01",
        null,
      ],
      [
        "properties.reconciliationWaitDuration",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RepositoryRefDefinitionInput = z.object({
  "branch": z.string().nullable().describe(
    "The git repository branch name to checkout.",
  ).nullish(),
  "tag": z.string().nullable().describe(
    "The git repository tag name to checkout. This takes precedence over branch.",
  ).nullish(),
  "semver": z.string().nullable().describe(
    "The semver range used to match against git repository tags. This takes precedence over tag.",
  ).nullish(),
  "commit": z.string().nullable().describe(
    "The commit SHA to checkout. This value must be combined with the branch name to be valid. This takes precedence over semver.",
  ).nullish(),
});

const GitRepositoryDefinitionInput = z.object({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration git repository.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster git repository source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster git repository source with the remote.",
  ).nullish(),
  "repositoryRef": RepositoryRefDefinitionInput.describe(
    "The source reference for the GitRepository object.",
  ).nullish(),
  "sshKnownHosts": z.string().nullable().describe(
    "Base64-encoded known_hosts value containing public SSH keys required to access private git repositories over SSH",
  ).nullish(),
  "httpsUser": z.string().nullable().describe(
    "Plaintext HTTPS username used to access private git repositories over HTTPS",
  ).nullish(),
  "httpsCACert": z.string().nullable().describe(
    "Base64-encoded HTTPS certificate authority contents used to access git private git repositories over HTTPS",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
  "provider": z.string().nullable().describe(
    "Name of the provider used for authentication.",
  ).nullish(),
});

const BucketDefinitionInput = z.object({
  "url": z.string().describe(
    "The URL to sync for the flux configuration S3 bucket.",
  ).nullish(),
  "bucketName": z.string().describe(
    "The bucket name to sync from the url endpoint for the flux configuration.",
  ).nullish(),
  "insecure": z.boolean().describe(
    "Specify whether to use insecure communication when puling data from the S3 bucket.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster bucket source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster bucket source with the remote.",
  ).nullish(),
  "accessKey": z.string().nullable().describe(
    "Plaintext access key used to securely access the S3 bucket",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const ServicePrincipalDefinitionInput = z.object({
  "clientId": z.string().nullable().describe(
    "The client Id for authenticating a Service Principal.",
  ).nullish(),
  "tenantId": z.string().nullable().describe(
    "The tenant Id for authenticating a Service Principal",
  ).nullish(),
  "clientSecret": z.string().nullable().meta({ sensitive: true }).describe(
    "The client secret for authenticating a Service Principal",
  ).nullish(),
  "clientCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded certificate used to authenticate a Service Principal",
  ).nullish(),
  "clientCertificatePassword": z.string().nullable().meta({ sensitive: true })
    .describe(
      "The password for the certificate used to authenticate a Service Principal",
    ).nullish(),
  "clientCertificateSendChain": z.boolean().describe(
    "Specifies whether to include x5c header in client claims when acquiring a token to enable subject name / issuer based authentication for the Client Certificate",
  ).nullish(),
});

const ManagedIdentityDefinitionInput = z.object({
  "clientId": z.string().nullable().describe(
    "The client Id for authenticating a Managed Identity.",
  ).nullish(),
});

const AzureBlobDefinitionInput = z.object({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration Azure Blob storage account.",
  ).nullish(),
  "containerName": z.string().nullable().describe(
    "The Azure Blob container name to sync from the url endpoint for the flux configuration.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster Azure Blob source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster Azure Blob source with the remote.",
  ).nullish(),
  "servicePrincipal": ServicePrincipalDefinitionInput.describe(
    "Parameters to authenticate using Service Principal.",
  ).nullish(),
  "accountKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The account key (shared key) to access the storage account",
  ).nullish(),
  "sasToken": z.string().nullable().meta({ sensitive: true }).describe(
    "The Shared Access token to access the storage container",
  ).nullish(),
  "managedIdentity": ManagedIdentityDefinitionInput.describe(
    "Parameters to authenticate using a Managed Identity.",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const OCIRepositoryRefDefinitionInput = z.object({
  "tag": z.string().nullable().describe(
    "The OCI repository image tag name to pull. This defaults to 'latest'.",
  ).nullish(),
  "semver": z.string().nullable().describe(
    "The semver range used to match against OCI repository tags. This takes precedence over tag.",
  ).nullish(),
  "digest": z.string().nullable().describe(
    "The image digest to pull from OCI repository, the value should be in the format ‘sha256:’. This takes precedence over semver.",
  ).nullish(),
});

const LayerSelectorDefinitionInput = z.object({
  "mediaType": z.string().nullable().describe(
    "The first layer matching the specified media type will be used.",
  ).nullish(),
  "operation": z.string().nullable().describe(
    "The operation to be performed on the selected layer. The default value is 'extract', but it can be set to 'copy'.",
  ).nullish(),
});

const MatchOidcIdentityDefinitionInput = z.object({
  "issuer": z.string().describe(
    "The regex pattern to match against to verify the OIDC issuer.",
  ).nullish(),
  "subject": z.string().describe(
    "The regex pattern to match against to verify the identity subject.",
  ).nullish(),
});

const VerifyDefinitionInput = z.object({
  "provider": z.string().describe("Verification provider name.").nullish(),
  "verificationConfig": z.record(z.string(), z.string().nullable()).nullable()
    .describe("An object containing trusted public keys of trusted authors.")
    .nullish(),
  "matchOidcIdentity": z.array(MatchOidcIdentityDefinitionInput).nullable()
    .describe(
      "Array defining the criteria for matching the identity while verifying an OCI artifact.",
    ).nullish(),
});

const TlsConfigDefinitionInput = z.object({
  "clientCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded certificate used to authenticate a client with the OCI repository.",
  ).nullish(),
  "privateKey": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded private key used to authenticate a client with the OCI repository.",
  ).nullish(),
  "caCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded CA certificate used to verify the server.",
  ).nullish(),
});

const OCIRepositoryDefinitionInput = z.object({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration OCI repository.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster OCI repository source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster OCI repository source with the remote.",
  ).nullish(),
  "repositoryRef": OCIRepositoryRefDefinitionInput.describe(
    "The source reference for the OCIRepository object.",
  ).nullish(),
  "layerSelector": LayerSelectorDefinitionInput.describe(
    "The layer to be pulled from the OCI artifact.",
  ).nullish(),
  "verify": VerifyDefinitionInput.describe(
    "Verification of the authenticity of an OCI Artifact.",
  ).nullish(),
  "insecure": z.boolean().describe(
    "Specify whether to allow connecting to a non-TLS HTTP container registry.",
  ).nullish(),
  "useWorkloadIdentity": z.boolean().describe(
    "Specifies whether to use Workload Identity to authenticate with the OCI repository.",
  ).nullish(),
  "serviceAccountName": z.string().nullable().describe(
    "The service account name to authenticate with the OCI repository.",
  ).nullish(),
  "tlsConfig": TlsConfigDefinitionInput.describe(
    "Parameters to authenticate using TLS config for OCI repository.",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const SubstituteFromDefinitionInput = z.object({
  "kind": z.string().describe(
    "Define whether it is ConfigMap or Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the ConfigMap/Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "optional": z.boolean().describe(
    "Set to True to proceed without ConfigMap/Secret, if it is not present.",
  ).nullish(),
});

const PostBuildDefinitionInput = z.object({
  "substitute": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Key/value pairs holding the variables to be substituted in this Kustomization.",
  ).nullish(),
  "substituteFrom": z.array(SubstituteFromDefinitionInput).describe(
    "Array of ConfigMaps/Secrets from which the variables are substituted for this Kustomization.",
  ).nullish(),
});

const KustomizationDefinitionInput = z.object({
  "path": z.string().describe(
    "The path in the source reference to reconcile on the cluster.",
  ).nullish(),
  "dependsOn": z.array(z.string()).nullable().describe(
    "Specifies other Kustomizations that this Kustomization depends on. This Kustomization will not reconcile until all dependencies have completed their reconciliation.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the Kustomization on the cluster.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster.",
  ).nullish(),
  "retryIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster in the event of failure on reconciliation.",
  ).nullish(),
  "prune": z.boolean().describe(
    "Enable/disable garbage collections of Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "force": z.boolean().describe(
    "Enable/disable re-creating Kubernetes resources on the cluster when patching fails due to an immutable field change.",
  ).nullish(),
  "wait": z.boolean().describe(
    "Enable/disable health check for all Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "postBuild": PostBuildDefinitionInput.nullable().describe(
    "Used for variable substitution for this Kustomization after kustomize build.",
  ).nullish(),
});

const FluxConfigurationPropertiesInput = z.object({
  "scope": z.string().describe(
    "Scope at which the operator will be installed. Known values: cluster, namespace. Set at create; cannot change.",
  ).nullish(),
  "namespace": z.string().describe(
    "The namespace to which this configuration is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only. Set at create; cannot change.",
  ).nullish(),
  "sourceKind": z.string().describe(
    "Source Kind to pull the configuration data from. Known values: GitRepository, Bucket, AzureBlob, OCIRepository.",
  ).nullish(),
  "suspend": z.boolean().describe(
    "Whether this configuration should suspend its reconciliation of its kustomizations and sources.",
  ).nullish(),
  "gitRepository": GitRepositoryDefinitionInput.describe(
    "Parameters to reconcile to the GitRepository source kind type.",
  ).nullish(),
  "bucket": BucketDefinitionInput.describe(
    "Parameters to reconcile to the Bucket source kind type.",
  ).nullish(),
  "azureBlob": AzureBlobDefinitionInput.describe(
    "Parameters to reconcile to the AzureBlob source kind type.",
  ).nullish(),
  "ociRepository": OCIRepositoryDefinitionInput.describe(
    "Parameters to reconcile to the OCIRepository source kind type.",
  ).nullish(),
  "kustomizations": z.record(
    z.string(),
    KustomizationDefinitionInput.nullable(),
  ).nullable().describe(
    "Array of kustomizations used to reconcile the artifact pulled by the source type on the cluster.",
  ).nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().meta({ sensitive: true }).describe(
      "Key-value pairs of protected configuration settings for the configuration",
    ).nullish(),
  "waitForReconciliation": z.boolean().nullable().describe(
    "Whether flux configuration deployment should wait for cluster to reconcile the kustomizations.",
  ).nullish(),
  "reconciliationWaitDuration": z.string().nullable().describe(
    "Maximum duration to wait for flux configuration reconciliation. E.g PT1H, PT5M, P1D",
  ).nullish(),
});

const MatchOidcIdentityPatchDefinitionInput = z.object({
  "issuer": z.string().describe(
    "The regex pattern to match against to verify the OIDC issuer.",
  ).nullish(),
  "subject": z.string().describe(
    "The regex pattern to match against to verify the identity subject.",
  ).nullish(),
});

const SubstituteFromPatchDefinitionInput = z.object({
  "kind": z.string().describe(
    "Define whether it is ConfigMap or Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the ConfigMap/Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "optional": z.boolean().describe(
    "Set to True to proceed without ConfigMap/Secret, if it is not present.",
  ).nullish(),
});

const PostBuildPatchDefinitionInput = z.object({
  "substitute": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Key/value pairs holding the variables to be substituted in this Kustomization.",
  ).nullish(),
  "substituteFrom": z.array(SubstituteFromPatchDefinitionInput).nullable()
    .describe(
      "Array of ConfigMaps/Secrets from which the variables are substituted for this Kustomization.",
    ).nullish(),
});

const KustomizationPatchDefinitionInput = z.object({
  "path": z.string().nullable().describe(
    "The path in the source reference to reconcile on the cluster.",
  ).nullish(),
  "dependsOn": z.array(z.string()).nullable().describe(
    "Specifies other Kustomizations that this Kustomization depends on. This Kustomization will not reconcile until all dependencies have completed their reconciliation.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the Kustomization on the cluster.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster.",
  ).nullish(),
  "retryIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster in the event of failure on reconciliation.",
  ).nullish(),
  "prune": z.boolean().nullable().describe(
    "Enable/disable garbage collections of Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "force": z.boolean().nullable().describe(
    "Enable/disable re-creating Kubernetes resources on the cluster when patching fails due to an immutable field change.",
  ).nullish(),
  "wait": z.boolean().nullable().describe(
    "Enable/disable health check for all Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "postBuild": PostBuildPatchDefinitionInput.nullable().describe(
    "Used for variable substitution for this Kustomization after kustomize build.",
  ).nullish(),
});

const RepositoryRefDefinitionCreate: z.ZodType = z.object({
  "branch": z.string().nullable().nullish(),
  "tag": z.string().nullable().nullish(),
  "semver": z.string().nullable().nullish(),
  "commit": z.string().nullable().nullish(),
});

const GitRepositoryDefinitionCreate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "repositoryRef": RepositoryRefDefinitionCreate.nullish(),
  "sshKnownHosts": z.string().nullable().nullish(),
  "httpsUser": z.string().nullable().nullish(),
  "httpsCACert": z.string().nullable().nullish(),
  "localAuthRef": z.string().nullable().nullish(),
  "provider": z.string().nullable().nullish(),
});

const BucketDefinitionCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "bucketName": z.string().nullish(),
  "insecure": z.boolean().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "accessKey": z.string().nullable().nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const ServicePrincipalDefinitionCreate: z.ZodType = z.object({
  "clientId": z.string().nullable().nullish(),
  "tenantId": z.string().nullable().nullish(),
  "clientSecret": z.string().nullable().nullish(),
  "clientCertificate": z.string().nullable().nullish(),
  "clientCertificatePassword": z.string().nullable().nullish(),
  "clientCertificateSendChain": z.boolean().nullish(),
});

const ManagedIdentityDefinitionCreate: z.ZodType = z.object({
  "clientId": z.string().nullable().nullish(),
});

const AzureBlobDefinitionCreate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "containerName": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "servicePrincipal": ServicePrincipalDefinitionCreate.nullish(),
  "accountKey": z.string().nullable().nullish(),
  "sasToken": z.string().nullable().nullish(),
  "managedIdentity": ManagedIdentityDefinitionCreate.nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const OCIRepositoryRefDefinitionCreate: z.ZodType = z.object({
  "tag": z.string().nullable().nullish(),
  "semver": z.string().nullable().nullish(),
  "digest": z.string().nullable().nullish(),
});

const LayerSelectorDefinitionCreate: z.ZodType = z.object({
  "mediaType": z.string().nullable().nullish(),
  "operation": z.string().nullable().nullish(),
});

const MatchOidcIdentityDefinitionCreate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
  "subject": z.string().nullish(),
});

const VerifyDefinitionCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "verificationConfig": z.record(z.string(), z.string().nullable()).nullable()
    .nullish(),
  "matchOidcIdentity": z.array(MatchOidcIdentityDefinitionCreate).nullable()
    .nullish(),
});

const TlsConfigDefinitionCreate: z.ZodType = z.object({
  "clientCertificate": z.string().nullable().nullish(),
  "privateKey": z.string().nullable().nullish(),
  "caCertificate": z.string().nullable().nullish(),
});

const OCIRepositoryDefinitionCreate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "repositoryRef": OCIRepositoryRefDefinitionCreate.nullish(),
  "layerSelector": LayerSelectorDefinitionCreate.nullish(),
  "verify": VerifyDefinitionCreate.nullish(),
  "insecure": z.boolean().nullish(),
  "useWorkloadIdentity": z.boolean().nullish(),
  "serviceAccountName": z.string().nullable().nullish(),
  "tlsConfig": TlsConfigDefinitionCreate.nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const SubstituteFromDefinitionCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "optional": z.boolean().nullish(),
});

const PostBuildDefinitionCreate: z.ZodType = z.object({
  "substitute": z.record(z.string(), z.string().nullable()).nullable()
    .nullish(),
  "substituteFrom": z.array(SubstituteFromDefinitionCreate).nullish(),
});

const KustomizationDefinitionCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "retryIntervalInSeconds": z.number().int().nullable().nullish(),
  "prune": z.boolean().nullish(),
  "force": z.boolean().nullish(),
  "wait": z.boolean().nullish(),
  "postBuild": PostBuildDefinitionCreate.nullable().nullish(),
});

const FluxConfigurationPropertiesCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
  "namespace": z.string().nullish(),
  "sourceKind": z.string().nullish(),
  "suspend": z.boolean().nullish(),
  "gitRepository": GitRepositoryDefinitionCreate.nullish(),
  "bucket": BucketDefinitionCreate.nullish(),
  "azureBlob": AzureBlobDefinitionCreate.nullish(),
  "ociRepository": OCIRepositoryDefinitionCreate.nullish(),
  "kustomizations": z.record(
    z.string(),
    KustomizationDefinitionCreate.nullable(),
  ).nullable().nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().nullish(),
  "waitForReconciliation": z.boolean().nullable().nullish(),
  "reconciliationWaitDuration": z.string().nullable().nullish(),
});

const RepositoryRefDefinitionUpdate: z.ZodType = z.object({
  "branch": z.string().nullable().nullish(),
  "tag": z.string().nullable().nullish(),
  "semver": z.string().nullable().nullish(),
  "commit": z.string().nullable().nullish(),
});

const GitRepositoryPatchDefinitionUpdate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "repositoryRef": RepositoryRefDefinitionUpdate.nullish(),
  "sshKnownHosts": z.string().nullable().nullish(),
  "httpsUser": z.string().nullable().nullish(),
  "httpsCACert": z.string().nullable().nullish(),
  "localAuthRef": z.string().nullable().nullish(),
  "provider": z.string().nullable().nullish(),
});

const BucketPatchDefinitionUpdate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "bucketName": z.string().nullable().nullish(),
  "insecure": z.boolean().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "accessKey": z.string().nullable().nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const ServicePrincipalPatchDefinitionUpdate: z.ZodType = z.object({
  "clientId": z.string().nullable().nullish(),
  "tenantId": z.string().nullable().nullish(),
  "clientSecret": z.string().nullable().nullish(),
  "clientCertificate": z.string().nullish(),
  "clientCertificatePassword": z.string().nullable().nullish(),
  "clientCertificateSendChain": z.boolean().nullish(),
});

const ManagedIdentityPatchDefinitionUpdate: z.ZodType = z.object({
  "clientId": z.string().nullable().nullish(),
});

const AzureBlobPatchDefinitionUpdate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "containerName": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "servicePrincipal": ServicePrincipalPatchDefinitionUpdate.nullish(),
  "accountKey": z.string().nullable().nullish(),
  "sasToken": z.string().nullable().nullish(),
  "managedIdentity": ManagedIdentityPatchDefinitionUpdate.nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const OCIRepositoryRefPatchDefinitionUpdate: z.ZodType = z.object({
  "tag": z.string().nullable().nullish(),
  "semver": z.string().nullable().nullish(),
  "digest": z.string().nullable().nullish(),
});

const LayerSelectorPatchDefinitionUpdate: z.ZodType = z.object({
  "mediaType": z.string().nullable().nullish(),
  "operation": z.string().nullable().nullish(),
});

const MatchOidcIdentityPatchDefinitionUpdate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
  "subject": z.string().nullish(),
});

const VerifyPatchDefinitionUpdate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "verificationConfig": z.record(z.string(), z.string().nullable()).nullable()
    .nullish(),
  "matchOidcIdentity": z.array(MatchOidcIdentityPatchDefinitionUpdate)
    .nullable().nullish(),
});

const TlsConfigPatchDefinitionUpdate: z.ZodType = z.object({
  "clientCertificate": z.string().nullable().nullish(),
  "privateKey": z.string().nullable().nullish(),
  "caCertificate": z.string().nullable().nullish(),
});

const OCIRepositoryPatchDefinitionUpdate: z.ZodType = z.object({
  "url": z.string().nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "repositoryRef": OCIRepositoryRefPatchDefinitionUpdate.nullish(),
  "layerSelector": LayerSelectorPatchDefinitionUpdate.nullish(),
  "verify": VerifyPatchDefinitionUpdate.nullish(),
  "insecure": z.boolean().nullish(),
  "useWorkloadIdentity": z.boolean().nullish(),
  "serviceAccountName": z.string().nullable().nullish(),
  "tlsConfig": TlsConfigPatchDefinitionUpdate.nullish(),
  "localAuthRef": z.string().nullable().nullish(),
});

const SubstituteFromPatchDefinitionUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "optional": z.boolean().nullish(),
});

const PostBuildPatchDefinitionUpdate: z.ZodType = z.object({
  "substitute": z.record(z.string(), z.string().nullable()).nullable()
    .nullish(),
  "substituteFrom": z.array(SubstituteFromPatchDefinitionUpdate).nullable()
    .nullish(),
});

const KustomizationPatchDefinitionUpdate: z.ZodType = z.object({
  "path": z.string().nullable().nullish(),
  "dependsOn": z.array(z.string()).nullable().nullish(),
  "timeoutInSeconds": z.number().int().nullable().nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().nullish(),
  "retryIntervalInSeconds": z.number().int().nullable().nullish(),
  "prune": z.boolean().nullable().nullish(),
  "force": z.boolean().nullable().nullish(),
  "wait": z.boolean().nullable().nullish(),
  "postBuild": PostBuildPatchDefinitionUpdate.nullable().nullish(),
});

const FluxConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "sourceKind": z.string().nullish(),
  "suspend": z.boolean().nullish(),
  "gitRepository": GitRepositoryPatchDefinitionUpdate.nullish(),
  "bucket": BucketPatchDefinitionUpdate.nullish(),
  "azureBlob": AzureBlobPatchDefinitionUpdate.nullish(),
  "ociRepository": OCIRepositoryPatchDefinitionUpdate.nullish(),
  "kustomizations": z.record(
    z.string(),
    KustomizationPatchDefinitionUpdate.nullable(),
  ).nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullish(),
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

const RepositoryRefDefinition = z.looseObject({
  "branch": z.string().nullable().describe(
    "The git repository branch name to checkout.",
  ).nullish(),
  "tag": z.string().nullable().describe(
    "The git repository tag name to checkout. This takes precedence over branch.",
  ).nullish(),
  "semver": z.string().nullable().describe(
    "The semver range used to match against git repository tags. This takes precedence over tag.",
  ).nullish(),
  "commit": z.string().nullable().describe(
    "The commit SHA to checkout. This value must be combined with the branch name to be valid. This takes precedence over semver.",
  ).nullish(),
});

const GitRepositoryDefinition = z.looseObject({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration git repository.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster git repository source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster git repository source with the remote.",
  ).nullish(),
  "repositoryRef": RepositoryRefDefinition.describe(
    "The source reference for the GitRepository object.",
  ).nullish(),
  "sshKnownHosts": z.string().nullable().describe(
    "Base64-encoded known_hosts value containing public SSH keys required to access private git repositories over SSH",
  ).nullish(),
  "httpsUser": z.string().nullable().describe(
    "Plaintext HTTPS username used to access private git repositories over HTTPS",
  ).nullish(),
  "httpsCACert": z.string().nullable().describe(
    "Base64-encoded HTTPS certificate authority contents used to access git private git repositories over HTTPS",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
  "provider": z.string().nullable().describe(
    "Name of the provider used for authentication.",
  ).nullish(),
});

const BucketDefinition = z.looseObject({
  "url": z.string().describe(
    "The URL to sync for the flux configuration S3 bucket.",
  ).nullish(),
  "bucketName": z.string().describe(
    "The bucket name to sync from the url endpoint for the flux configuration.",
  ).nullish(),
  "insecure": z.boolean().describe(
    "Specify whether to use insecure communication when puling data from the S3 bucket.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster bucket source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster bucket source with the remote.",
  ).nullish(),
  "accessKey": z.string().nullable().describe(
    "Plaintext access key used to securely access the S3 bucket",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const ServicePrincipalDefinition = z.looseObject({
  "clientId": z.string().nullable().describe(
    "The client Id for authenticating a Service Principal.",
  ).nullish(),
  "tenantId": z.string().nullable().describe(
    "The tenant Id for authenticating a Service Principal",
  ).nullish(),
  "clientSecret": z.string().nullable().meta({ sensitive: true }).describe(
    "The client secret for authenticating a Service Principal",
  ).nullish(),
  "clientCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded certificate used to authenticate a Service Principal",
  ).nullish(),
  "clientCertificatePassword": z.string().nullable().meta({ sensitive: true })
    .describe(
      "The password for the certificate used to authenticate a Service Principal",
    ).nullish(),
  "clientCertificateSendChain": z.boolean().describe(
    "Specifies whether to include x5c header in client claims when acquiring a token to enable subject name / issuer based authentication for the Client Certificate",
  ).nullish(),
});

const ManagedIdentityDefinition = z.looseObject({
  "clientId": z.string().nullable().describe(
    "The client Id for authenticating a Managed Identity.",
  ).nullish(),
});

const AzureBlobDefinition = z.looseObject({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration Azure Blob storage account.",
  ).nullish(),
  "containerName": z.string().nullable().describe(
    "The Azure Blob container name to sync from the url endpoint for the flux configuration.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster Azure Blob source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster Azure Blob source with the remote.",
  ).nullish(),
  "servicePrincipal": ServicePrincipalDefinition.describe(
    "Parameters to authenticate using Service Principal.",
  ).nullish(),
  "accountKey": z.string().nullable().meta({ sensitive: true }).describe(
    "The account key (shared key) to access the storage account",
  ).nullish(),
  "sasToken": z.string().nullable().meta({ sensitive: true }).describe(
    "The Shared Access token to access the storage container",
  ).nullish(),
  "managedIdentity": ManagedIdentityDefinition.describe(
    "Parameters to authenticate using a Managed Identity.",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const OCIRepositoryRefDefinition = z.looseObject({
  "tag": z.string().nullable().describe(
    "The OCI repository image tag name to pull. This defaults to 'latest'.",
  ).nullish(),
  "semver": z.string().nullable().describe(
    "The semver range used to match against OCI repository tags. This takes precedence over tag.",
  ).nullish(),
  "digest": z.string().nullable().describe(
    "The image digest to pull from OCI repository, the value should be in the format ‘sha256:’. This takes precedence over semver.",
  ).nullish(),
});

const LayerSelectorDefinition = z.looseObject({
  "mediaType": z.string().nullable().describe(
    "The first layer matching the specified media type will be used.",
  ).nullish(),
  "operation": z.string().nullable().describe(
    "The operation to be performed on the selected layer. The default value is 'extract', but it can be set to 'copy'.",
  ).nullish(),
});

const MatchOidcIdentityDefinition = z.looseObject({
  "issuer": z.string().describe(
    "The regex pattern to match against to verify the OIDC issuer.",
  ).nullish(),
  "subject": z.string().describe(
    "The regex pattern to match against to verify the identity subject.",
  ).nullish(),
});

const VerifyDefinition = z.looseObject({
  "provider": z.string().describe("Verification provider name.").nullish(),
  "verificationConfig": z.record(z.string(), z.string().nullable()).nullable()
    .describe("An object containing trusted public keys of trusted authors.")
    .nullish(),
  "matchOidcIdentity": z.array(MatchOidcIdentityDefinition).nullable().describe(
    "Array defining the criteria for matching the identity while verifying an OCI artifact.",
  ).nullish(),
});

const TlsConfigDefinition = z.looseObject({
  "clientCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded certificate used to authenticate a client with the OCI repository.",
  ).nullish(),
  "privateKey": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded private key used to authenticate a client with the OCI repository.",
  ).nullish(),
  "caCertificate": z.string().nullable().meta({ sensitive: true }).describe(
    "Base64-encoded CA certificate used to verify the server.",
  ).nullish(),
});

const OCIRepositoryDefinition = z.looseObject({
  "url": z.string().nullable().describe(
    "The URL to sync for the flux configuration OCI repository.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the cluster OCI repository source with the remote.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the cluster OCI repository source with the remote.",
  ).nullish(),
  "repositoryRef": OCIRepositoryRefDefinition.describe(
    "The source reference for the OCIRepository object.",
  ).nullish(),
  "layerSelector": LayerSelectorDefinition.describe(
    "The layer to be pulled from the OCI artifact.",
  ).nullish(),
  "verify": VerifyDefinition.describe(
    "Verification of the authenticity of an OCI Artifact.",
  ).nullish(),
  "insecure": z.boolean().describe(
    "Specify whether to allow connecting to a non-TLS HTTP container registry.",
  ).nullish(),
  "useWorkloadIdentity": z.boolean().describe(
    "Specifies whether to use Workload Identity to authenticate with the OCI repository.",
  ).nullish(),
  "serviceAccountName": z.string().nullable().describe(
    "The service account name to authenticate with the OCI repository.",
  ).nullish(),
  "tlsConfig": TlsConfigDefinition.describe(
    "Parameters to authenticate using TLS config for OCI repository.",
  ).nullish(),
  "localAuthRef": z.string().nullable().describe(
    "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
  ).nullish(),
});

const SubstituteFromDefinition = z.looseObject({
  "kind": z.string().describe(
    "Define whether it is ConfigMap or Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the ConfigMap/Secret that holds the variables to be used in substitution.",
  ).nullish(),
  "optional": z.boolean().describe(
    "Set to True to proceed without ConfigMap/Secret, if it is not present.",
  ).nullish(),
});

const PostBuildDefinition = z.looseObject({
  "substitute": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Key/value pairs holding the variables to be substituted in this Kustomization.",
  ).nullish(),
  "substituteFrom": z.array(SubstituteFromDefinition).describe(
    "Array of ConfigMaps/Secrets from which the variables are substituted for this Kustomization.",
  ).nullish(),
});

const KustomizationDefinition = z.looseObject({
  "name": z.string().describe(
    "Name of the Kustomization, matching the key in the Kustomizations object map.",
  ).nullish(),
  "path": z.string().describe(
    "The path in the source reference to reconcile on the cluster.",
  ).nullish(),
  "dependsOn": z.array(z.string()).nullable().describe(
    "Specifies other Kustomizations that this Kustomization depends on. This Kustomization will not reconcile until all dependencies have completed their reconciliation.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().nullable().describe(
    "The maximum time to attempt to reconcile the Kustomization on the cluster.",
  ).nullish(),
  "syncIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster.",
  ).nullish(),
  "retryIntervalInSeconds": z.number().int().nullable().describe(
    "The interval at which to re-reconcile the Kustomization on the cluster in the event of failure on reconciliation.",
  ).nullish(),
  "prune": z.boolean().describe(
    "Enable/disable garbage collections of Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "force": z.boolean().describe(
    "Enable/disable re-creating Kubernetes resources on the cluster when patching fails due to an immutable field change.",
  ).nullish(),
  "wait": z.boolean().describe(
    "Enable/disable health check for all Kubernetes objects created by this Kustomization.",
  ).nullish(),
  "postBuild": PostBuildDefinition.nullable().describe(
    "Used for variable substitution for this Kustomization after kustomize build.",
  ).nullish(),
});

const ObjectReferenceDefinition = z.looseObject({
  "name": z.string().describe("Name of the object").nullish(),
  "namespace": z.string().describe("Namespace of the object").nullish(),
});

const ObjectStatusConditionDefinition = z.looseObject({
  "lastTransitionTime": z.string().describe(
    "Last time this status condition has changed",
  ).nullish(),
  "message": z.string().describe(
    "A more verbose description of the object status condition",
  ).nullish(),
  "reason": z.string().describe(
    "Reason for the specified status condition type status",
  ).nullish(),
  "status": z.string().describe(
    "Status of the Kubernetes object condition type",
  ).nullish(),
  "type": z.string().describe("Object status condition type for this object")
    .nullish(),
});

const HelmReleasePropertiesDefinition = z.looseObject({
  "lastRevisionApplied": z.number().int().nullable().describe(
    "The revision number of the last released object change",
  ).nullish(),
  "helmChartRef": ObjectReferenceDefinition.describe(
    "The reference to the HelmChart object used as the source to this HelmRelease",
  ).nullish(),
  "failureCount": z.number().int().nullable().describe(
    "Total number of times that the HelmRelease failed to install or upgrade",
  ).nullish(),
  "installFailureCount": z.number().int().nullable().describe(
    "Number of times that the HelmRelease failed to install",
  ).nullish(),
  "upgradeFailureCount": z.number().int().nullable().describe(
    "Number of times that the HelmRelease failed to upgrade",
  ).nullish(),
});

const ObjectStatusDefinition = z.looseObject({
  "name": z.string().describe("Name of the applied object").nullish(),
  "namespace": z.string().describe("Namespace of the applied object").nullish(),
  "kind": z.string().describe("Kind of the applied object").nullish(),
  "complianceState": z.string().describe(
    "Compliance state of the applied object showing whether the applied object has come into a ready state on the cluster.",
  ).nullish(),
  "appliedBy": ObjectReferenceDefinition.nullable().describe(
    "Object reference to the Kustomization that applied this object",
  ).nullish(),
  "statusConditions": z.array(ObjectStatusConditionDefinition).nullable()
    .describe(
      "List of Kubernetes object status conditions present on the cluster",
    ).nullish(),
  "helmReleaseProperties": HelmReleasePropertiesDefinition.describe(
    "Additional properties that are provided from objects of the HelmRelease kind",
  ).nullish(),
});

const FluxConfigurationProperties = z.looseObject({
  "scope": z.string().describe("Scope at which the operator will be installed.")
    .nullish(),
  "namespace": z.string().describe(
    "The namespace to which this configuration is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only.",
  ).nullish(),
  "sourceKind": z.string().describe(
    "Source Kind to pull the configuration data from.",
  ).nullish(),
  "suspend": z.boolean().describe(
    "Whether this configuration should suspend its reconciliation of its kustomizations and sources.",
  ).nullish(),
  "gitRepository": GitRepositoryDefinition.describe(
    "Parameters to reconcile to the GitRepository source kind type.",
  ).nullish(),
  "bucket": BucketDefinition.describe(
    "Parameters to reconcile to the Bucket source kind type.",
  ).nullish(),
  "azureBlob": AzureBlobDefinition.describe(
    "Parameters to reconcile to the AzureBlob source kind type.",
  ).nullish(),
  "ociRepository": OCIRepositoryDefinition.describe(
    "Parameters to reconcile to the OCIRepository source kind type.",
  ).nullish(),
  "kustomizations": z.record(z.string(), KustomizationDefinition.nullable())
    .nullable().describe(
      "Array of kustomizations used to reconcile the artifact pulled by the source type on the cluster.",
    ).nullish(),
  "configurationProtectedSettings": z.record(z.string(), z.string().nullable())
    .nullable().meta({ sensitive: true }).describe(
      "Key-value pairs of protected configuration settings for the configuration",
    ).nullish(),
  "statuses": z.array(ObjectStatusDefinition).nullable().describe(
    "Statuses of the Flux Kubernetes resources created by the fluxConfiguration or created by the managed objects provisioned by the fluxConfiguration.",
  ).nullish(),
  "repositoryPublicKey": z.string().nullable().describe(
    "Public Key associated with this fluxConfiguration (either generated within the cluster or provided by the user).",
  ).nullish(),
  "sourceSyncedCommitId": z.string().nullable().describe(
    "Branch and/or SHA of the source commit synced with the cluster.",
  ).nullish(),
  "sourceUpdatedAt": z.string().nullable().describe(
    "Datetime the fluxConfiguration synced its source on the cluster.",
  ).nullish(),
  "statusUpdatedAt": z.string().nullable().describe(
    "Datetime the fluxConfiguration synced its status on the cluster with Azure.",
  ).nullish(),
  "waitForReconciliation": z.boolean().nullable().describe(
    "Whether flux configuration deployment should wait for cluster to reconcile the kustomizations.",
  ).nullish(),
  "reconciliationWaitDuration": z.string().nullable().describe(
    "Maximum duration to wait for flux configuration reconciliation. E.g PT1H, PT5M, P1D",
  ).nullish(),
  "complianceState": z.string().describe(
    "Combined status of the Flux Kubernetes resources created by the fluxConfiguration or created by the managed objects.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Status of the creation of the fluxConfiguration.",
  ).nullish(),
  "errorMessage": z.string().nullable().describe(
    "Error message returned to the user in the case of provisioning failure.",
  ).nullish(),
});

const FluxConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Flux Configuration.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FluxConfigurationProperties.describe(
    "Properties to create a Flux Configuration resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FluxConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FluxConfigurationPatchPropertiesUpdate.nullish(),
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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the flux-configuration (path parameter fluxConfigurationName).",
  ).optional(),
  "properties": z.object({
    "scope": z.string().describe(
      "Scope at which the operator will be installed. Known values: cluster, namespace. Set at create; cannot change.",
    ).nullish(),
    "namespace": z.string().describe(
      "The namespace to which this configuration is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only. Set at create; cannot change.",
    ).nullish(),
    "sourceKind": z.string().describe(
      "Source Kind to pull the configuration data from. Known values: GitRepository, Bucket, AzureBlob, OCIRepository.",
    ).nullish(),
    "suspend": z.boolean().describe(
      "Whether this configuration should suspend its reconciliation of its kustomizations and sources.",
    ).nullish(),
    "gitRepository": z.object({
      "url": z.string().nullable().describe(
        "The URL to sync for the flux configuration git repository.",
      ).nullish(),
      "timeoutInSeconds": z.number().int().nullable().describe(
        "The maximum time to attempt to reconcile the cluster git repository source with the remote.",
      ).nullish(),
      "syncIntervalInSeconds": z.number().int().nullable().describe(
        "The interval at which to re-reconcile the cluster git repository source with the remote.",
      ).nullish(),
      "repositoryRef": RepositoryRefDefinitionInput.describe(
        "The source reference for the GitRepository object.",
      ).nullish(),
      "sshKnownHosts": z.string().nullable().describe(
        "Base64-encoded known_hosts value containing public SSH keys required to access private git repositories over SSH",
      ).nullish(),
      "httpsUser": z.string().nullable().describe(
        "Plaintext HTTPS username used to access private git repositories over HTTPS",
      ).nullish(),
      "httpsCACert": z.string().nullable().describe(
        "Base64-encoded HTTPS certificate authority contents used to access git private git repositories over HTTPS",
      ).nullish(),
      "localAuthRef": z.string().nullable().describe(
        "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
      ).nullish(),
      "provider": z.string().nullable().describe(
        "Name of the provider used for authentication.",
      ).nullish(),
    }).describe(
      "Parameters to reconcile to the GitRepository source kind type.",
    ).nullish(),
    "bucket": z.object({
      "url": z.union([z.string(), z.string().nullable()]).describe(
        "The URL to sync for the flux configuration S3 bucket.",
      ).nullish(),
      "bucketName": z.union([z.string(), z.string().nullable()]).describe(
        "The bucket name to sync from the url endpoint for the flux configuration.",
      ).nullish(),
      "insecure": z.union([z.boolean(), z.boolean().nullable()]).describe(
        "Specify whether to use insecure communication when puling data from the S3 bucket.",
      ).nullish(),
      "timeoutInSeconds": z.number().int().nullable().describe(
        "The maximum time to attempt to reconcile the cluster bucket source with the remote.",
      ).nullish(),
      "syncIntervalInSeconds": z.number().int().nullable().describe(
        "The interval at which to re-reconcile the cluster bucket source with the remote.",
      ).nullish(),
      "accessKey": z.string().nullable().describe(
        "Plaintext access key used to securely access the S3 bucket",
      ).nullish(),
      "localAuthRef": z.string().nullable().describe(
        "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
      ).nullish(),
    }).describe("Parameters to reconcile to the Bucket source kind type.")
      .nullish(),
    "azureBlob": z.object({
      "url": z.string().nullable().describe(
        "The URL to sync for the flux configuration Azure Blob storage account.",
      ).nullish(),
      "containerName": z.string().nullable().describe(
        "The Azure Blob container name to sync from the url endpoint for the flux configuration.",
      ).nullish(),
      "timeoutInSeconds": z.number().int().nullable().describe(
        "The maximum time to attempt to reconcile the cluster Azure Blob source with the remote.",
      ).nullish(),
      "syncIntervalInSeconds": z.number().int().nullable().describe(
        "The interval at which to re-reconcile the cluster Azure Blob source with the remote.",
      ).nullish(),
      "servicePrincipal": z.object({
        "clientId": z.string().nullable().describe(
          "The client Id for authenticating a Service Principal.",
        ).nullish(),
        "tenantId": z.string().nullable().describe(
          "The tenant Id for authenticating a Service Principal",
        ).nullish(),
        "clientSecret": z.string().nullable().meta({ sensitive: true })
          .describe("The client secret for authenticating a Service Principal")
          .nullish(),
        "clientCertificate": z.union([z.string().nullable(), z.string()]).meta({
          sensitive: true,
        }).describe(
          "Base64-encoded certificate used to authenticate a Service Principal",
        ).nullish(),
        "clientCertificatePassword": z.string().nullable().meta({
          sensitive: true,
        }).describe(
          "The password for the certificate used to authenticate a Service Principal",
        ).nullish(),
        "clientCertificateSendChain": z.boolean().describe(
          "Specifies whether to include x5c header in client claims when acquiring a token to enable subject name / issuer based authentication for the Client Certificate",
        ).nullish(),
      }).describe("Parameters to authenticate using Service Principal.")
        .nullish(),
      "accountKey": z.string().nullable().meta({ sensitive: true }).describe(
        "The account key (shared key) to access the storage account",
      ).nullish(),
      "sasToken": z.string().nullable().meta({ sensitive: true }).describe(
        "The Shared Access token to access the storage container",
      ).nullish(),
      "managedIdentity": z.object({
        "clientId": z.string().nullable().describe(
          "The client Id for authenticating a Managed Identity.",
        ).nullish(),
      }).describe("Parameters to authenticate using a Managed Identity.")
        .nullish(),
      "localAuthRef": z.string().nullable().describe(
        "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
      ).nullish(),
    }).describe("Parameters to reconcile to the AzureBlob source kind type.")
      .nullish(),
    "ociRepository": z.object({
      "url": z.string().nullable().describe(
        "The URL to sync for the flux configuration OCI repository.",
      ).nullish(),
      "timeoutInSeconds": z.number().int().nullable().describe(
        "The maximum time to attempt to reconcile the cluster OCI repository source with the remote.",
      ).nullish(),
      "syncIntervalInSeconds": z.number().int().nullable().describe(
        "The interval at which to re-reconcile the cluster OCI repository source with the remote.",
      ).nullish(),
      "repositoryRef": z.object({
        "tag": z.string().nullable().describe(
          "The OCI repository image tag name to pull. This defaults to 'latest'.",
        ).nullish(),
        "semver": z.string().nullable().describe(
          "The semver range used to match against OCI repository tags. This takes precedence over tag.",
        ).nullish(),
        "digest": z.string().nullable().describe(
          "The image digest to pull from OCI repository, the value should be in the format ‘sha256:’. This takes precedence over semver.",
        ).nullish(),
      }).describe("The source reference for the OCIRepository object.")
        .nullish(),
      "layerSelector": z.object({
        "mediaType": z.string().nullable().describe(
          "The first layer matching the specified media type will be used.",
        ).nullish(),
        "operation": z.string().nullable().describe(
          "The operation to be performed on the selected layer. The default value is 'extract', but it can be set to 'copy'.",
        ).nullish(),
      }).describe("The layer to be pulled from the OCI artifact.").nullish(),
      "verify": z.object({
        "provider": z.string().describe("Verification provider name.")
          .nullish(),
        "verificationConfig": z.record(z.string(), z.string().nullable())
          .nullable().describe(
            "An object containing trusted public keys of trusted authors.",
          ).nullish(),
        "matchOidcIdentity": z.union([
          z.array(MatchOidcIdentityDefinitionInput).nullable(),
          z.array(MatchOidcIdentityPatchDefinitionInput).nullable(),
        ]).describe(
          "Array defining the criteria for matching the identity while verifying an OCI artifact.",
        ).nullish(),
      }).describe("Verification of the authenticity of an OCI Artifact.")
        .nullish(),
      "insecure": z.boolean().describe(
        "Specify whether to allow connecting to a non-TLS HTTP container registry.",
      ).nullish(),
      "useWorkloadIdentity": z.boolean().describe(
        "Specifies whether to use Workload Identity to authenticate with the OCI repository.",
      ).nullish(),
      "serviceAccountName": z.string().nullable().describe(
        "The service account name to authenticate with the OCI repository.",
      ).nullish(),
      "tlsConfig": z.object({
        "clientCertificate": z.string().nullable().meta({ sensitive: true })
          .describe(
            "Base64-encoded certificate used to authenticate a client with the OCI repository.",
          ).nullish(),
        "privateKey": z.string().nullable().meta({ sensitive: true }).describe(
          "Base64-encoded private key used to authenticate a client with the OCI repository.",
        ).nullish(),
        "caCertificate": z.string().nullable().meta({ sensitive: true })
          .describe("Base64-encoded CA certificate used to verify the server.")
          .nullish(),
      }).describe(
        "Parameters to authenticate using TLS config for OCI repository.",
      ).nullish(),
      "localAuthRef": z.string().nullable().describe(
        "Name of a local secret on the Kubernetes cluster to use as the authentication secret rather than the managed or user-provided configuration secrets.",
      ).nullish(),
    }).describe(
      "Parameters to reconcile to the OCIRepository source kind type.",
    ).nullish(),
    "kustomizations": z.union([
      z.record(z.string(), KustomizationDefinitionInput.nullable()).nullable(),
      z.record(z.string(), KustomizationPatchDefinitionInput.nullable()),
    ]).describe(
      "Array of kustomizations used to reconcile the artifact pulled by the source type on the cluster.",
    ).nullish(),
    "configurationProtectedSettings": z.union([
      z.record(z.string(), z.string().nullable()).nullable(),
      z.record(z.string(), z.string().nullable()),
    ]).meta({ sensitive: true }).describe(
      "Key-value pairs of protected configuration settings for the configuration",
    ).nullish(),
    "waitForReconciliation": z.boolean().nullable().describe(
      "Whether flux configuration deployment should wait for cluster to reconcile the kustomizations.",
    ).nullish(),
    "reconciliationWaitDuration": z.string().nullable().describe(
      "Maximum duration to wait for flux configuration reconciliation. E.g PT1H, PT5M, P1D",
    ).nullish(),
  }).describe("Properties to create a Flux Configuration resource").nullish(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/fluxConfigurations. Registered at `@swamp/azure/kubernetesconfiguration/flux-configuration`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/flux-configuration",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.KubernetesConfiguration/fluxConfigurations as last read from Azure",
      schema: FluxConfiguration,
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
      description: "A flux-configuration found by list, named from its ARM ID",
      schema: FluxConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the flux-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets details of the Flux Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the flux-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an existing Kubernetes Flux Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "This will delete the YAML file used to set up the Flux Configuration, thus stopping future sync from the source repo.",
      arguments: z.object({
        "forceDelete": z.boolean().describe(
          "Delete the extension resource in Azure - not the normal asynchronous delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List flux-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "fluxConfigOperationStatusGet": {
      description: "Get Async Operation status",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fluxConfigOperationStatusGet"],
          "fluxConfigOperationStatusGet",
          args,
          false,
        ),
    },
  },
};
