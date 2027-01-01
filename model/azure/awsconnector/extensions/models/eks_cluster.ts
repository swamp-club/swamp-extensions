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

// Auto-generated extension model for @swamp/azure/awsconnector/eks-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/eksClusters.
 *
 * Get a EksCluster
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
      "/{resourceUri}/providers/Microsoft.AwsConnector/eksClusters/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AwsConnector/eksClusters/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.AwsConnector/eksClusters/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.AwsConnector/eksClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "eksClusters",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.AwsConnector/eksClusters/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AuthenticationModeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: API, API_AND_CONFIG_MAP, CONFIG_MAP.",
  ).nullish(),
});

const AccessConfigResponseInput = z.object({
  "authenticationMode": AuthenticationModeEnumValueInput.describe(
    "<p>The current authentication mode of the cluster.</p>",
  ).nullish(),
  "bootstrapClusterCreatorAdminPermissions": z.boolean().describe(
    "<p>Specifies whether or not the cluster creator IAM principal was set as a cluster admin access entry during cluster creation time.</p>",
  ).nullish(),
});

const CertificateInput = z.object({
  "data": z.string().describe(
    "<p>The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.</p>",
  ).nullish(),
});

const ConnectorConfigResponseInput = z.object({
  "activationCode": z.string().describe(
    "<p>A unique code associated with the cluster for registration purposes.</p>",
  ).nullish(),
  "activationExpiry": z.string().describe(
    "<p>The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.</p>",
  ).nullish(),
  "activationId": z.string().describe(
    "<p>A unique ID associated with the cluster for registration purposes.</p>",
  ).nullish(),
  "provider": z.string().describe(
    "<p>The cluster's cloud service provider.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.</p>",
  ).nullish(),
});

const ProviderInput = z.object({
  "keyArn": z.string().describe(
    "<p>Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric and created in the same Amazon Web Services Region as the cluster. If the KMS key was created in a different account, the <a href='https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html'>IAM principal</a> must have access to the KMS key. For more information, see <a href='https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html'>Allowing users in other accounts to use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.</p>",
  ).nullish(),
});

const EncryptionConfigInput = z.object({
  "provider": ProviderInput.describe(
    "<p>Key Management Service (KMS) key. Either the ARN or the alias can be used.</p>",
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "<p>Specifies the resources to be encrypted. The only supported value is <code>secrets</code>.</p>",
  ).nullish(),
});

const ClusterIssueCodeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: AccessDenied, ClusterUnreachable, ConfigurationConflict, Ec2SecurityGroupNotFound, Ec2ServiceNotSubscribed, Ec2SubnetNotFound, IamRoleNotFound, InsufficientFreeAddresses, InternalFailure, KmsGrantRevoked, KmsKeyDisabled, KmsKeyMarkedForDeletion, KmsKeyNotFound, Other, ResourceLimitExceeded, ResourceNotFound, StsRegionalEndpointDisabled, UnsupportedVersion, VpcNotFound.",
  ).nullish(),
});

const ClusterIssueInput = z.object({
  "code": ClusterIssueCodeEnumValueInput.describe(
    "<p>The error code of the issue.</p>",
  ).nullish(),
  "message": z.string().describe("<p>A description of the issue.</p>")
    .nullish(),
  "resourceIds": z.array(z.string()).describe(
    "<p>The resource IDs that the issue relates to.</p>",
  ).nullish(),
});

const ClusterHealthInput = z.object({
  "issues": z.array(ClusterIssueInput).describe(
    "<p>An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.</p>",
  ).nullish(),
});

const OIDCInput = z.object({
  "issuer": z.string().describe(
    "<p>The issuer URL for the OIDC identity provider.</p>",
  ).nullish(),
});

const IdentityInput = z.object({
  "oidc": OIDCInput.describe(
    "<p>An object representing the <a href='https://openid.net/connect/'>OpenID Connect</a> identity provider information.</p>",
  ).nullish(),
});

const IpFamilyEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ipv4, ipv6.")
    .nullish(),
});

const KubernetesNetworkConfigResponseInput = z.object({
  "ipFamily": IpFamilyEnumValueInput.describe(
    "<p>The IP family used to assign Kubernetes <code>Pod</code> and <code>Service</code> objects IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version <code>1.10.1</code> or later of the Amazon VPC CNI plugin for Kubernetes and specified <code>ipv6</code> when you created the cluster. </p>",
  ).nullish(),
  "serviceIpv4Cidr": z.string().describe(
    "<p>The CIDR block that Kubernetes <code>Pod</code> and <code>Service</code> object IP addresses are assigned from. Kubernetes assigns addresses from an <code>IPv4</code> CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.</p>",
  ).nullish(),
  "serviceIpv6Cidr": z.string().describe(
    "<p>The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.</p>",
  ).nullish(),
});

const LogSetupInput = z.object({
  "enabled": z.boolean().describe(
    "<p>If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.</p>",
  ).nullish(),
  "types": z.array(z.string()).describe(
    "<p>The available cluster control plane log types.</p>",
  ).nullish(),
});

const LoggingInput = z.object({
  "clusterLogging": z.array(LogSetupInput).describe(
    "<p>The cluster control plane logging configuration for your cluster.</p>",
  ).nullish(),
});

const ControlPlanePlacementResponseInput = z.object({
  "groupName": z.string().describe(
    "<p>The name of the placement group for the Kubernetes control plane instances.</p>",
  ).nullish(),
});

const OutpostConfigResponseInput = z.object({
  "controlPlaneInstanceType": z.string().describe(
    "<p>The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.</p>",
  ).nullish(),
  "controlPlanePlacement": ControlPlanePlacementResponseInput.describe(
    "<p>An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html'>Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p>",
  ).nullish(),
  "outpostArns": z.array(z.string()).describe(
    "<p>The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.</p>",
  ).nullish(),
});

const VpcConfigResponseInput = z.object({
  "clusterSecurityGroupId": z.string().describe(
    "<p>The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.</p>",
  ).nullish(),
  "endpointPrivateAccess": z.boolean().describe(
    "<p>This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster's VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html'>Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p>",
  ).nullish(),
  "endpointPublicAccess": z.boolean().describe(
    "<p>Whether the public API server endpoint is enabled.</p>",
  ).nullish(),
  "publicAccessCidrs": z.array(z.string()).describe(
    "<p>The CIDR blocks that are allowed access to your cluster's public Kubernetes API server endpoint.</p>",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "<p>The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.</p>",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe(
    "<p>The subnets associated with your cluster.</p>",
  ).nullish(),
  "vpcId": z.string().describe("<p>The VPC associated with your cluster.</p>")
    .nullish(),
});

const ClusterStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ACTIVE, CREATING, DELETING, FAILED, PENDING, UPDATING.",
  ).nullish(),
});

const AwsEksClusterPropertiesInput = z.object({
  "accessConfig": AccessConfigResponseInput.describe(
    "<p>The access configuration for the cluster.</p>",
  ).nullish(),
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the cluster.</p>",
  ).nullish(),
  "certificateAuthority": CertificateInput.describe(
    "<p>The <code>certificate-authority-data</code> for your cluster.</p>",
  ).nullish(),
  "clientRequestToken": z.string().describe(
    "<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>",
  ).nullish(),
  "connectorConfig": ConnectorConfigResponseInput.describe(
    "<p>The configuration used to connect to a cluster for registration.</p>",
  ).nullish(),
  "createdAt": z.string().describe(
    "<p>The Unix epoch timestamp at object creation.</p>",
  ).nullish(),
  "encryptionConfig": z.array(EncryptionConfigInput).describe(
    "<p>The encryption configuration for the cluster.</p>",
  ).nullish(),
  "endpoint": z.string().describe(
    "<p>The endpoint for your Kubernetes API server.</p>",
  ).nullish(),
  "health": ClusterHealthInput.describe(
    "<p>An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "id": z.string().describe(
    "<p>The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "identity": IdentityInput.describe(
    "<p>The identity provider information for the cluster.</p>",
  ).nullish(),
  "kubernetesNetworkConfig": KubernetesNetworkConfigResponseInput.describe(
    "<p>The Kubernetes network configuration for the cluster.</p>",
  ).nullish(),
  "logging": LoggingInput.describe(
    "<p>The logging configuration for your cluster.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The name of your cluster.</p>").nullish(),
  "outpostConfig": OutpostConfigResponseInput.describe(
    "<p>An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "platformVersion": z.string().describe(
    "<p>The platform version of your Amazon EKS cluster. For more information about clusters deployed on the Amazon Web Services Cloud, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html'>Platform versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>. For more information about local clusters deployed on an Outpost, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-platform-versions.html'>Amazon EKS local cluster platform versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p>",
  ).nullish(),
  "resourcesVpcConfig": VpcConfigResponseInput.describe(
    "<p>The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html'>Cluster VPC considerations</a> and <a href='https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html'>Cluster security group considerations</a> in the <i>Amazon EKS User Guide</i>.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.</p>",
  ).nullish(),
  "status": ClusterStatusEnumValueInput.describe(
    "<p>The current status of the cluster.</p>",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "<p>Metadata that assists with categorization and organization. Each tag consists of a key and an optional value. You define both. Tags don't propagate to any other cluster or Amazon Web Services resources.</p>",
  ).nullish(),
  "version": z.string().describe(
    "<p>The Kubernetes server version for the cluster.</p>",
  ).nullish(),
});

const EksClusterPropertiesInput = z.object({
  "awsProperties": AwsEksClusterPropertiesInput.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const AuthenticationModeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AccessConfigResponseCreate: z.ZodType = z.object({
  "authenticationMode": AuthenticationModeEnumValueCreate.nullish(),
  "bootstrapClusterCreatorAdminPermissions": z.boolean().nullish(),
});

const CertificateCreate: z.ZodType = z.object({
  "data": z.string().nullish(),
});

const ConnectorConfigResponseCreate: z.ZodType = z.object({
  "activationCode": z.string().nullish(),
  "activationExpiry": z.string().nullish(),
  "activationId": z.string().nullish(),
  "provider": z.string().nullish(),
  "roleArn": z.string().nullish(),
});

const ProviderCreate: z.ZodType = z.object({
  "keyArn": z.string().nullish(),
});

const EncryptionConfigCreate: z.ZodType = z.object({
  "provider": ProviderCreate.nullish(),
  "resources": z.array(z.string()).nullish(),
});

const ClusterIssueCodeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ClusterIssueCreate: z.ZodType = z.object({
  "code": ClusterIssueCodeEnumValueCreate.nullish(),
  "message": z.string().nullish(),
  "resourceIds": z.array(z.string()).nullish(),
});

const ClusterHealthCreate: z.ZodType = z.object({
  "issues": z.array(ClusterIssueCreate).nullish(),
});

const OIDCCreate: z.ZodType = z.object({
  "issuer": z.string().nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "oidc": OIDCCreate.nullish(),
});

const IpFamilyEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const KubernetesNetworkConfigResponseCreate: z.ZodType = z.object({
  "ipFamily": IpFamilyEnumValueCreate.nullish(),
  "serviceIpv4Cidr": z.string().nullish(),
  "serviceIpv6Cidr": z.string().nullish(),
});

const LogSetupCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "types": z.array(z.string()).nullish(),
});

const LoggingCreate: z.ZodType = z.object({
  "clusterLogging": z.array(LogSetupCreate).nullish(),
});

const ControlPlanePlacementResponseCreate: z.ZodType = z.object({
  "groupName": z.string().nullish(),
});

const OutpostConfigResponseCreate: z.ZodType = z.object({
  "controlPlaneInstanceType": z.string().nullish(),
  "controlPlanePlacement": ControlPlanePlacementResponseCreate.nullish(),
  "outpostArns": z.array(z.string()).nullish(),
});

const VpcConfigResponseCreate: z.ZodType = z.object({
  "clusterSecurityGroupId": z.string().nullish(),
  "endpointPrivateAccess": z.boolean().nullish(),
  "endpointPublicAccess": z.boolean().nullish(),
  "publicAccessCidrs": z.array(z.string()).nullish(),
  "securityGroupIds": z.array(z.string()).nullish(),
  "subnetIds": z.array(z.string()).nullish(),
  "vpcId": z.string().nullish(),
});

const ClusterStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsEksClusterPropertiesCreate: z.ZodType = z.object({
  "accessConfig": AccessConfigResponseCreate.nullish(),
  "arn": z.string().nullish(),
  "certificateAuthority": CertificateCreate.nullish(),
  "clientRequestToken": z.string().nullish(),
  "connectorConfig": ConnectorConfigResponseCreate.nullish(),
  "createdAt": z.string().nullish(),
  "encryptionConfig": z.array(EncryptionConfigCreate).nullish(),
  "endpoint": z.string().nullish(),
  "health": ClusterHealthCreate.nullish(),
  "id": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "kubernetesNetworkConfig": KubernetesNetworkConfigResponseCreate.nullish(),
  "logging": LoggingCreate.nullish(),
  "name": z.string().nullish(),
  "outpostConfig": OutpostConfigResponseCreate.nullish(),
  "platformVersion": z.string().nullish(),
  "resourcesVpcConfig": VpcConfigResponseCreate.nullish(),
  "roleArn": z.string().nullish(),
  "status": ClusterStatusEnumValueCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "version": z.string().nullish(),
});

const EksClusterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEksClusterPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const AuthenticationModeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AccessConfigResponse = z.looseObject({
  "authenticationMode": AuthenticationModeEnumValue.describe(
    "<p>The current authentication mode of the cluster.</p>",
  ).nullish(),
  "bootstrapClusterCreatorAdminPermissions": z.boolean().describe(
    "<p>Specifies whether or not the cluster creator IAM principal was set as a cluster admin access entry during cluster creation time.</p>",
  ).nullish(),
});

const Certificate = z.looseObject({
  "data": z.string().describe(
    "<p>The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.</p>",
  ).nullish(),
});

const ConnectorConfigResponse = z.looseObject({
  "activationCode": z.string().describe(
    "<p>A unique code associated with the cluster for registration purposes.</p>",
  ).nullish(),
  "activationExpiry": z.string().describe(
    "<p>The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.</p>",
  ).nullish(),
  "activationId": z.string().describe(
    "<p>A unique ID associated with the cluster for registration purposes.</p>",
  ).nullish(),
  "provider": z.string().describe(
    "<p>The cluster's cloud service provider.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.</p>",
  ).nullish(),
});

const Provider = z.looseObject({
  "keyArn": z.string().describe(
    "<p>Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric and created in the same Amazon Web Services Region as the cluster. If the KMS key was created in a different account, the <a href='https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html'>IAM principal</a> must have access to the KMS key. For more information, see <a href='https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html'>Allowing users in other accounts to use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.</p>",
  ).nullish(),
});

const EncryptionConfig = z.looseObject({
  "provider": Provider.describe(
    "<p>Key Management Service (KMS) key. Either the ARN or the alias can be used.</p>",
  ).nullish(),
  "resources": z.array(z.string()).describe(
    "<p>Specifies the resources to be encrypted. The only supported value is <code>secrets</code>.</p>",
  ).nullish(),
});

const ClusterIssueCodeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ClusterIssue = z.looseObject({
  "code": ClusterIssueCodeEnumValue.describe(
    "<p>The error code of the issue.</p>",
  ).nullish(),
  "message": z.string().describe("<p>A description of the issue.</p>")
    .nullish(),
  "resourceIds": z.array(z.string()).describe(
    "<p>The resource IDs that the issue relates to.</p>",
  ).nullish(),
});

const ClusterHealth = z.looseObject({
  "issues": z.array(ClusterIssue).describe(
    "<p>An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.</p>",
  ).nullish(),
});

const OIDC = z.looseObject({
  "issuer": z.string().describe(
    "<p>The issuer URL for the OIDC identity provider.</p>",
  ).nullish(),
});

const Identity = z.looseObject({
  "oidc": OIDC.describe(
    "<p>An object representing the <a href='https://openid.net/connect/'>OpenID Connect</a> identity provider information.</p>",
  ).nullish(),
});

const IpFamilyEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const KubernetesNetworkConfigResponse = z.looseObject({
  "ipFamily": IpFamilyEnumValue.describe(
    "<p>The IP family used to assign Kubernetes <code>Pod</code> and <code>Service</code> objects IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version <code>1.10.1</code> or later of the Amazon VPC CNI plugin for Kubernetes and specified <code>ipv6</code> when you created the cluster. </p>",
  ).nullish(),
  "serviceIpv4Cidr": z.string().describe(
    "<p>The CIDR block that Kubernetes <code>Pod</code> and <code>Service</code> object IP addresses are assigned from. Kubernetes assigns addresses from an <code>IPv4</code> CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.</p>",
  ).nullish(),
  "serviceIpv6Cidr": z.string().describe(
    "<p>The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.</p>",
  ).nullish(),
});

const LogSetup = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.</p>",
  ).nullish(),
  "types": z.array(z.string()).describe(
    "<p>The available cluster control plane log types.</p>",
  ).nullish(),
});

const Logging = z.looseObject({
  "clusterLogging": z.array(LogSetup).describe(
    "<p>The cluster control plane logging configuration for your cluster.</p>",
  ).nullish(),
});

const ControlPlanePlacementResponse = z.looseObject({
  "groupName": z.string().describe(
    "<p>The name of the placement group for the Kubernetes control plane instances.</p>",
  ).nullish(),
});

const OutpostConfigResponse = z.looseObject({
  "controlPlaneInstanceType": z.string().describe(
    "<p>The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.</p>",
  ).nullish(),
  "controlPlanePlacement": ControlPlanePlacementResponse.describe(
    "<p>An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html'>Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p>",
  ).nullish(),
  "outpostArns": z.array(z.string()).describe(
    "<p>The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.</p>",
  ).nullish(),
});

const VpcConfigResponse = z.looseObject({
  "clusterSecurityGroupId": z.string().describe(
    "<p>The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.</p>",
  ).nullish(),
  "endpointPrivateAccess": z.boolean().describe(
    "<p>This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster's VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html'>Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p>",
  ).nullish(),
  "endpointPublicAccess": z.boolean().describe(
    "<p>Whether the public API server endpoint is enabled.</p>",
  ).nullish(),
  "publicAccessCidrs": z.array(z.string()).describe(
    "<p>The CIDR blocks that are allowed access to your cluster's public Kubernetes API server endpoint.</p>",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "<p>The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.</p>",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe(
    "<p>The subnets associated with your cluster.</p>",
  ).nullish(),
  "vpcId": z.string().describe("<p>The VPC associated with your cluster.</p>")
    .nullish(),
});

const ClusterStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsEksClusterProperties = z.looseObject({
  "accessConfig": AccessConfigResponse.describe(
    "<p>The access configuration for the cluster.</p>",
  ).nullish(),
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the cluster.</p>",
  ).nullish(),
  "certificateAuthority": Certificate.describe(
    "<p>The <code>certificate-authority-data</code> for your cluster.</p>",
  ).nullish(),
  "clientRequestToken": z.string().describe(
    "<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>",
  ).nullish(),
  "connectorConfig": ConnectorConfigResponse.describe(
    "<p>The configuration used to connect to a cluster for registration.</p>",
  ).nullish(),
  "createdAt": z.string().describe(
    "<p>The Unix epoch timestamp at object creation.</p>",
  ).nullish(),
  "encryptionConfig": z.array(EncryptionConfig).describe(
    "<p>The encryption configuration for the cluster.</p>",
  ).nullish(),
  "endpoint": z.string().describe(
    "<p>The endpoint for your Kubernetes API server.</p>",
  ).nullish(),
  "health": ClusterHealth.describe(
    "<p>An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "id": z.string().describe(
    "<p>The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "identity": Identity.describe(
    "<p>The identity provider information for the cluster.</p>",
  ).nullish(),
  "kubernetesNetworkConfig": KubernetesNetworkConfigResponse.describe(
    "<p>The Kubernetes network configuration for the cluster.</p>",
  ).nullish(),
  "logging": Logging.describe(
    "<p>The logging configuration for your cluster.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The name of your cluster.</p>").nullish(),
  "outpostConfig": OutpostConfigResponse.describe(
    "<p>An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.</p>",
  ).nullish(),
  "platformVersion": z.string().describe(
    "<p>The platform version of your Amazon EKS cluster. For more information about clusters deployed on the Amazon Web Services Cloud, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html'>Platform versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>. For more information about local clusters deployed on an Outpost, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-platform-versions.html'>Amazon EKS local cluster platform versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p>",
  ).nullish(),
  "resourcesVpcConfig": VpcConfigResponse.describe(
    "<p>The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href='https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html'>Cluster VPC considerations</a> and <a href='https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html'>Cluster security group considerations</a> in the <i>Amazon EKS User Guide</i>.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.</p>",
  ).nullish(),
  "status": ClusterStatusEnumValue.describe(
    "<p>The current status of the cluster.</p>",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "<p>Metadata that assists with categorization and organization. Each tag consists of a key and an optional value. You define both. Tags don't propagate to any other cluster or Amazon Web Services resources.</p>",
  ).nullish(),
  "version": z.string().describe(
    "<p>The Kubernetes server version for the cluster.</p>",
  ).nullish(),
});

const EksClusterProperties = z.looseObject({
  "awsProperties": AwsEksClusterProperties.describe("AWS Properties").nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const EksCluster = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EksClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EksClusterPropertiesCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this eks-cluster applies to (path parameter resourceUri).",
  ).optional(),
  "properties": EksClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/eksClusters. Registered at `@swamp/azure/awsconnector/eks-cluster`. */
export const model = {
  type: "@swamp/azure/awsconnector/eks-cluster",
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
      description: "Microsoft.AwsConnector/eksClusters as last read from Azure",
      schema: EksCluster,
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
      description: "A eks-cluster found by list, named from its ARM ID",
      schema: EksCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the eks-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EksCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the eks-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a EksCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List eks-cluster resources; each is stored as an item named from its ARM ID. Operations: list.",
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
