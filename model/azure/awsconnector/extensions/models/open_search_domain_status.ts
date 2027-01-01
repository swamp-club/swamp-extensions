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

// Auto-generated extension model for @swamp/azure/awsconnector/open-search-domain-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/openSearchDomainStatuses.
 *
 * Get a OpenSearchDomainStatus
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses/{name}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/openSearchDomainStatuses",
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
    "resourceType": "openSearchDomainStatuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/openSearchDomainStatuses/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SAMLIdpInput = z.object({
  "entityId": z.string().describe(
    "<p>The unique entity ID of the application in the SAML identity provider.</p>",
  ).nullish(),
  "metadataContent": z.string().describe(
    "<p>The metadata of the SAML application, in XML format.</p>",
  ).nullish(),
});

const SAMLOptionsOutputInput = z.object({
  "enabled": z.boolean().describe("<p>True if SAML is enabled.</p>").nullish(),
  "idp": SAMLIdpInput.describe(
    "<p>Describes the SAML identity provider's information.</p>",
  ).nullish(),
  "rolesKey": z.string().describe(
    "<p>The key used for matching the SAML roles attribute.</p>",
  ).nullish(),
  "sessionTimeoutMinutes": z.number().int().describe(
    "<p>The duration, in minutes, after which a user session becomes inactive.</p>",
  ).nullish(),
  "subjectKey": z.string().describe(
    "<p>The key used for matching the SAML subject attribute.</p>",
  ).nullish(),
});

const AdvancedSecurityOptionsInput = z.object({
  "anonymousAuthDisableDate": z.string().describe(
    "<p>Date and time when the migration period will be disabled. Only necessary when <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html#fgac-enabling-existing'>enabling fine-grained access control on an existing domain</a>.</p>",
  ).nullish(),
  "anonymousAuthEnabled": z.boolean().describe(
    "<p>True if a 30-day migration period is enabled, during which administrators can create role mappings. Only necessary when <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html#fgac-enabling-existing'>enabling fine-grained access control on an existing domain</a>.</p>",
  ).nullish(),
  "enabled": z.boolean().describe(
    "<p>True if fine-grained access control is enabled.</p>",
  ).nullish(),
  "internalUserDatabaseEnabled": z.boolean().describe(
    "<p>True if the internal user database is enabled.</p>",
  ).nullish(),
  "samlOptions": SAMLOptionsOutputInput.describe(
    "<p>Container for information about the SAML configuration for OpenSearch Dashboards.</p>",
  ).nullish(),
});

const AutoTuneStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: DISABLED, DISABLED_AND_ROLLBACK_COMPLETE, DISABLED_AND_ROLLBACK_ERROR, DISABLED_AND_ROLLBACK_IN_PROGRESS, DISABLED_AND_ROLLBACK_SCHEDULED, DISABLE_IN_PROGRESS, ENABLED, ENABLE_IN_PROGRESS, ERROR.",
  ).nullish(),
});

const AutoTuneOptionsOutputInput = z.object({
  "errorMessage": z.string().describe(
    "<p>Any errors that occurred while enabling or disabling Auto-Tune.</p>",
  ).nullish(),
  "state": AutoTuneStateEnumValueInput.describe(
    "<p>The current state of Auto-Tune on the domain.</p>",
  ).nullish(),
  "useOffPeakWindow": z.boolean().describe(
    "<p>Whether the domain's off-peak window will be used to deploy Auto-Tune changes rather than a maintenance schedule.</p>",
  ).nullish(),
});

const ConfigChangeStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ApplyingChanges, Cancelled, Completed, Initializing, Pending, PendingUserInput, Validating, ValidationFailed.",
  ).nullish(),
});

const InitiatedByEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: CUSTOMER, SERVICE.",
  ).nullish(),
});

const ChangeProgressDetailsInput = z.object({
  "changeId": z.string().describe("<p>The ID of the configuration change.</p>")
    .nullish(),
  "configChangeStatus": ConfigChangeStatusEnumValueInput.describe(
    "<p>The current status of the configuration change.</p>",
  ).nullish(),
  "initiatedBy": InitiatedByEnumValueInput.describe(
    "<p>The IAM principal who initiated the configuration change.</p>",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "<p>The last time that the configuration change was updated.</p>",
  ).nullish(),
  "message": z.string().describe(
    "<p>A message corresponding to the status of the configuration change.</p>",
  ).nullish(),
  "startTime": z.string().describe(
    "<p>The time that the configuration change was initiated, in Universal Coordinated Time (UTC).</p>",
  ).nullish(),
});

const ColdStorageOptionsInput = z.object({
  "enabled": z.boolean().describe(
    "<p>Whether to enable or disable cold storage on the domain. You must enable UltraWarm storage to enable cold storage.</p>",
  ).nullish(),
});

const OpenSearchPartitionInstanceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: c4.2xlarge.search, c4.4xlarge.search, c4.8xlarge.search, c4.large.search, c4.xlarge.search, c5.18xlarge.search, c5.2xlarge.search, c5.4xlarge.search, c5.9xlarge.search, c5.large.search, c5.xlarge.search, c6g.12xlarge.search, c6g.2xlarge.search, c6g.4xlarge.search, c6g.8xlarge.search, c6g.large.search, c6g.xlarge.search, d2.2xlarge.search, d2.4xlarge.search, d2.8xlarge.search, d2.xlarge.search, i2.2xlarge.search, i2.xlarge.search, i3.16xlarge.search, i3.2xlarge.search, i3.4xlarge.search, i3.8xlarge.search, i3.large.search, i3.xlarge.search, m3.2xlarge.search, m3.large.search, m3.medium.search, m3.xlarge.search, m4.10xlarge.search, m4.2xlarge.search, m4.4xlarge.search, m4.large.search, m4.xlarge.search, m5.12xlarge.search, m5.24xlarge.search, m5.2xlarge.search, m5.4xlarge.search, m5.large.search, m5.xlarge.search, m6g.12xlarge.search, m6g.2xlarge.search, m6g.4xlarge.search, m6g.8xlarge.search, m6g.large.search, m6g.xlarge.search, or1.12xlarge.search, or1.16xlarge.search, or1.2xlarge.search, or1.4xlarge.search, or1.8xlarge.search, or1.large.search, or1.medium.search, or1.xlarge.search, r3.2xlarge.search, r3.4xlarge.search, r3.8xlarge.search, r3.large.search, r3.xlarge.search, r4.16xlarge.search, r4.2xlarge.search, r4.4xlarge.search, r4.8xlarge.search, r4.large.search, r4.xlarge.search, r5.12xlarge.search, r5.24xlarge.search, r5.2xlarge.search, r5.4xlarge.search, r5.large.search, r5.xlarge.search, r6g.12xlarge.search, r6g.2xlarge.search, r6g.4xlarge.search, r6g.8xlarge.search, r6g.large.search, r6g.xlarge.search, r6gd.12xlarge.search, r6gd.16xlarge.search, r6gd.2xlarge.search, r6gd.4xlarge.search, r6gd.8xlarge.search, r6gd.large.search, r6gd.xlarge.search, t2.medium.search, t2.micro.search, t2.small.search, t3.2xlarge.search, t3.large.search, t3.medium.search, t3.micro.search, t3.nano.search, t3.small.search, t3.xlarge.search, t4g.medium.search, t4g.small.search, ultrawarm1.large.search, ultrawarm1.medium.search, ultrawarm1.xlarge.search.",
  ).nullish(),
});

const OpenSearchWarmPartitionInstanceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ultrawarm1.large.search, ultrawarm1.medium.search, ultrawarm1.xlarge.search.",
  ).nullish(),
});

const ZoneAwarenessConfigInput = z.object({
  "availabilityZoneCount": z.number().int().describe(
    "<p>If you enabled multiple Availability Zones, this value is the number of zones that you want the domain to use. Valid values are <code>2</code> and <code>3</code>. If your domain is provisioned within a VPC, this value be equal to number of subnets.</p>",
  ).nullish(),
});

const ClusterConfigInput = z.object({
  "coldStorageOptions": ColdStorageOptionsInput.describe(
    "<p>Container for cold storage configuration options.</p>",
  ).nullish(),
  "dedicatedMasterCount": z.number().int().describe(
    "<p>Number of dedicated master nodes in the cluster. This number must be greater than 2 and not 4, otherwise you receive a validation exception.</p>",
  ).nullish(),
  "dedicatedMasterEnabled": z.boolean().describe(
    "<p>Indicates whether dedicated master nodes are enabled for the cluster.<code>True</code> if the cluster will use a dedicated master node.<code>False</code> if the cluster will not.</p>",
  ).nullish(),
  "dedicatedMasterType": OpenSearchPartitionInstanceTypeEnumValueInput.describe(
    "<p>OpenSearch Service instance type of the dedicated master nodes in the cluster.</p>",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "<p>Number of data nodes in the cluster. This number must be greater than 1, otherwise you receive a validation exception.</p>",
  ).nullish(),
  "instanceType": OpenSearchPartitionInstanceTypeEnumValueInput.describe(
    "<p>Instance type of data nodes in the cluster.</p>",
  ).nullish(),
  "multiAZWithStandbyEnabled": z.boolean().describe(
    "<p>A boolean that indicates whether a multi-AZ domain is turned on with a standby AZ. For more information, see <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html'>Configuring a multi-AZ domain in Amazon OpenSearch Service</a>. </p>",
  ).nullish(),
  "warmCount": z.number().int().describe(
    "<p>The number of warm nodes in the cluster.</p>",
  ).nullish(),
  "warmEnabled": z.boolean().describe(
    "<p>Whether to enable warm storage for the cluster.</p>",
  ).nullish(),
  "warmType": OpenSearchWarmPartitionInstanceTypeEnumValueInput.describe(
    "<p>The instance type for the cluster's warm nodes.</p>",
  ).nullish(),
  "zoneAwarenessConfig": ZoneAwarenessConfigInput.describe(
    "<p>Container for zone awareness configuration options. Only required if <code>ZoneAwarenessEnabled</code> is <code>true</code>.</p>",
  ).nullish(),
  "zoneAwarenessEnabled": z.boolean().describe(
    "<p>Indicates whether multiple Availability Zones are enabled. For more information, see <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html'>Configuring a multi-AZ domain in Amazon OpenSearch Service</a>.</p>",
  ).nullish(),
});

const CognitoOptionsInput = z.object({
  "enabled": z.boolean().describe(
    "<p>Whether to enable or disable Amazon Cognito authentication for OpenSearch Dashboards.</p>",
  ).nullish(),
  "identityPoolId": z.string().describe(
    "<p>The Amazon Cognito identity pool ID that you want OpenSearch Service to use for OpenSearch Dashboards authentication.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The <code>AmazonOpenSearchServiceCognitoAccess</code> role that allows OpenSearch Service to configure your user pool and identity pool.</p>",
  ).nullish(),
  "userPoolId": z.string().describe(
    "<p>The Amazon Cognito user pool ID that you want OpenSearch Service to use for OpenSearch Dashboards authentication.</p>",
  ).nullish(),
});

const TLSSecurityPolicyEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: Policy-Min-TLS-1-0-2019-07, Policy-Min-TLS-1-2-2019-07, Policy-Min-TLS-1-2-PFS-2023-10.",
  ).nullish(),
});

const DomainEndpointOptionsInput = z.object({
  "customEndpoint": z.string().describe(
    "<p>The fully qualified URL for the custom endpoint.</p>",
  ).nullish(),
  "customEndpointCertificateArn": z.string().describe(
    "<p>The ARN for your security certificate, managed in Amazon Web Services Certificate Manager (ACM).</p>",
  ).nullish(),
  "customEndpointEnabled": z.boolean().describe(
    "<p>Whether to enable a custom endpoint for the domain.</p>",
  ).nullish(),
  "enforceHTTPS": z.boolean().describe(
    "<p>True to require that all traffic to the domain arrive over HTTPS.</p>",
  ).nullish(),
  "tlsSecurityPolicy": TLSSecurityPolicyEnumValueInput.describe(
    "<p>Specify the TLS security policy to apply to the HTTPS endpoint of the domain. The policy can be one of the following values:</p> <ul> <li> <p> <b>Policy-Min-TLS-1-0-2019-07:</b> TLS security policy that supports TLS version 1.0 to TLS version 1.2</p> </li> <li> <p> <b>Policy-Min-TLS-1-2-2019-07:</b> TLS security policy that supports only TLS version 1.2</p> </li> <li> <p> <b>Policy-Min-TLS-1-2-PFS-2023-10:</b> TLS security policy that supports TLS version 1.2 to TLS version 1.3 with perfect forward secrecy cipher suites</p> </li> </ul>",
  ).nullish(),
});

const DomainProcessingStatusTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: Active, Creating, Deleting, Isolated, Modifying, UpdatingServiceSoftware, UpgradingEngineVersion.",
  ).nullish(),
});

const VolumeTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: gp2, gp3, io1, standard.",
  ).nullish(),
});

const EBSOptionsInput = z.object({
  "ebsEnabled": z.boolean().describe(
    "<p>Indicates whether EBS volumes are attached to data nodes in an OpenSearch Service domain.</p>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>Specifies the baseline input/output (I/O) performance of EBS volumes attached to data nodes. Applicable only for the <code>gp3</code> and provisioned IOPS EBS volume types.</p>",
  ).nullish(),
  "throughput": z.number().int().describe(
    "<p>Specifies the throughput (in MiB/s) of the EBS volumes attached to data nodes. Applicable only for the <code>gp3</code> volume type.</p>",
  ).nullish(),
  "volumeSize": z.number().int().describe(
    "<p>Specifies the size (in GiB) of EBS volumes attached to data nodes.</p>",
  ).nullish(),
  "volumeType": VolumeTypeEnumValueInput.describe(
    "<p>Specifies the type of EBS volumes attached to data nodes.</p>",
  ).nullish(),
});

const EncryptionAtRestOptionsInput = z.object({
  "enabled": z.boolean().describe("<p>True to enable encryption at rest.</p>")
    .nullish(),
  "kmsKeyId": z.string().describe(
    "<p>The KMS key ID. Takes the form <code>1a2a3a4-1a2a-3a4a-5a6a-1a2a3a4a5a6a</code>.</p>",
  ).nullish(),
});

const IPAddressTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: dualstack, ipv4.")
    .nullish(),
});

const LogPublishingOptionInput = z.object({
  "cloudWatchLogsLogGroupArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the CloudWatch Logs group to publish logs to.</p>",
  ).nullish(),
  "enabled": z.boolean().describe("<p>Whether the log should be published.</p>")
    .nullish(),
});

const PropertyValueTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: PLAIN_TEXT, STRINGIFIED_JSON.",
  ).nullish(),
});

const ModifyingPropertiesInput = z.object({
  "activeValue": z.string().describe(
    "<p>The current value of the domain property that is being modified.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the property that is currently being modified.</p>",
  ).nullish(),
  "pendingValue": z.string().describe(
    "<p>The value that the property that is currently being modified will eventually have.</p>",
  ).nullish(),
  "valueType": PropertyValueTypeEnumValueInput.describe(
    "<p>The type of value that is currently being modified. Properties can have two types:</p> <ul> <li> <p> <code>PLAIN_TEXT</code>: Contain direct values such as '1', 'True', or 'c5.large.search'.</p> </li> <li> <p> <code>STRINGIFIED_JSON</code>: Contain content in JSON format, such as {'Enabled':'True'}'.</p> </li> </ul>",
  ).nullish(),
});

const NodeToNodeEncryptionOptionsInput = z.object({
  "enabled": z.boolean().describe(
    "<p>True to enable node-to-node encryption.</p>",
  ).nullish(),
});

const WindowStartTimeInput = z.object({
  "hours": z.number().int().describe(
    "<p>The start hour of the window in Coordinated Universal Time (UTC), using 24-hour time. For example, <code>17</code> refers to 5:00 P.M. UTC.</p>",
  ).nullish(),
  "minutes": z.number().int().describe(
    "<p>The start minute of the window, in UTC.</p>",
  ).nullish(),
});

const OffPeakWindowInput = z.object({
  "windowStartTime": WindowStartTimeInput.describe(
    "<p>A custom start time for the off-peak window, in Coordinated Universal Time (UTC). The window length will always be 10 hours, so you can't specify an end time. For example, if you specify 11:00 P.M. UTC as a start time, the end time will automatically be set to 9:00 A.M.</p>",
  ).nullish(),
});

const OffPeakWindowOptionsInput = z.object({
  "enabled": z.boolean().describe(
    "<p>Whether to enable an off-peak window.</p> <p>This option is only available when modifying a domain created prior to February 16, 2023, not when creating a new domain. All domains created after this date have the off-peak window enabled by default. You can't disable the off-peak window after it's enabled for a domain.</p>",
  ).nullish(),
  "offPeakWindow": OffPeakWindowInput.describe(
    "<p>Off-peak window settings for the domain.</p>",
  ).nullish(),
});

const DeploymentStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: COMPLETED, ELIGIBLE, IN_PROGRESS, NOT_ELIGIBLE, PENDING_UPDATE.",
  ).nullish(),
});

const ServiceSoftwareOptionsInput = z.object({
  "automatedUpdateDate": z.string().describe(
    "<p>The timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.</p>",
  ).nullish(),
  "cancellable": z.boolean().describe(
    "<p> True if you're able to cancel your service software version update. False if you can't cancel your service software update.</p>",
  ).nullish(),
  "currentVersion": z.string().describe(
    "<p>The current service software version present on the domain.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description of the service software update status.</p>",
  ).nullish(),
  "newVersion": z.string().describe(
    "<p>The new service software version, if one is available.</p>",
  ).nullish(),
  "optionalDeployment": z.boolean().describe(
    "<p>True if a service software is never automatically updated. False if a service software is automatically updated after the automated update date.</p>",
  ).nullish(),
  "updateAvailable": z.boolean().describe(
    "<p>True if you're able to update your service software version. False if you can't update your service software version.</p>",
  ).nullish(),
  "updateStatus": DeploymentStatusEnumValueInput.describe(
    "<p>The status of your service software update.</p>",
  ).nullish(),
});

const SnapshotOptionsInput = z.object({
  "automatedSnapshotStartHour": z.number().int().describe(
    "<p>The time, in UTC format, when OpenSearch Service takes a daily automated snapshot of the specified domain. Default is <code>0</code> hours.</p>",
  ).nullish(),
});

const SoftwareUpdateOptionsInput = z.object({
  "autoSoftwareUpdateEnabled": z.boolean().describe(
    "<p>Whether automatic service software updates are enabled for the domain.</p>",
  ).nullish(),
});

const VPCDerivedInfoInput = z.object({
  "availabilityZones": z.array(z.string()).describe(
    "<p>The list of Availability Zones associated with the VPC subnets.</p>",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "<p>The list of security group IDs associated with the VPC endpoints for the domain.</p>",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe(
    "<p>A list of subnet IDs associated with the VPC endpoints for the domain.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID for your VPC. Amazon VPC generates this value when you create a VPC.</p>",
  ).nullish(),
});

const AwsOpenSearchDomainStatusPropertiesInput = z.object({
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the domain. For more information, see <a href='https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html'>IAM identifiers </a> in the <i>AWS Identity and Access Management User Guide</i>.</p>",
  ).nullish(),
  "accessPolicies": z.string().describe(
    "<p>Identity and Access Management (IAM) policy document specifying the access policies for the domain.</p>",
  ).nullish(),
  "advancedOptions": z.record(z.string(), z.string().nullable()).describe(
    "<p>Key-value pairs that specify advanced configuration options.</p>",
  ).nullish(),
  "advancedSecurityOptions": AdvancedSecurityOptionsInput.describe(
    "<p>Settings for fine-grained access control.</p>",
  ).nullish(),
  "autoTuneOptions": AutoTuneOptionsOutputInput.describe(
    "<p>Auto-Tune settings for the domain.</p>",
  ).nullish(),
  "changeProgressDetails": ChangeProgressDetailsInput.describe(
    "<p>Information about a configuration change happening on the domain.</p>",
  ).nullish(),
  "clusterConfig": ClusterConfigInput.describe(
    "<p>Container for the cluster configuration of the domain.</p>",
  ).nullish(),
  "cognitoOptions": CognitoOptionsInput.describe(
    "<p>Key-value pairs to configure Amazon Cognito authentication for OpenSearch Dashboards.</p>",
  ).nullish(),
  "created": z.boolean().describe(
    "<p>Creation status of an OpenSearch Service domain. True if domain creation is complete. False if domain creation is still in progress.</p>",
  ).nullish(),
  "deleted": z.boolean().describe(
    "<p>Deletion status of an OpenSearch Service domain. True if domain deletion is complete. False if domain deletion is still in progress. Once deletion is complete, the status of the domain is no longer returned.</p>",
  ).nullish(),
  "domainEndpointOptions": DomainEndpointOptionsInput.describe(
    "<p>Additional options for the domain endpoint, such as whether to require HTTPS for all traffic.</p>",
  ).nullish(),
  "domainId": z.string().describe("<p>Unique identifier for the domain.</p>")
    .nullish(),
  "domainName": z.string().describe(
    "<p>Name of the domain. Domain names are unique across all domains owned by the same account within an Amazon Web Services Region.</p>",
  ).nullish(),
  "domainProcessingStatus": DomainProcessingStatusTypeEnumValueInput.describe(
    "<p>The status of any changes that are currently in progress for the domain.</p>",
  ).nullish(),
  "ebsOptions": EBSOptionsInput.describe(
    "<p>Container for EBS-based storage settings for the domain.</p>",
  ).nullish(),
  "encryptionAtRestOptions": EncryptionAtRestOptionsInput.describe(
    "<p>Encryption at rest settings for the domain.</p>",
  ).nullish(),
  "endpoint": z.string().describe(
    "<p>Domain-specific endpoint used to submit index, search, and data upload requests to the domain.</p>",
  ).nullish(),
  "endpointV2": z.string().describe(
    "<p>If <code>IPAddressType</code> to set to <code>dualstack</code>, a version 2 domain endpoint is provisioned. This endpoint functions like a normal endpoint, except that it works with both IPv4 and IPv6 IP addresses. Normal endpoints work only with IPv4 IP addresses. </p>",
  ).nullish(),
  "endpoints": z.record(z.string(), z.string().nullable()).describe(
    "<p>The key-value pair that exists if the OpenSearch Service domain uses VPC endpoints. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>Version of OpenSearch or Elasticsearch that the domain is running, in the format <code>Elasticsearch_X.Y</code> or <code>OpenSearch_X.Y</code>.</p>",
  ).nullish(),
  "ipAddressType": IPAddressTypeEnumValueInput.describe(
    "<p>The type of IP addresses supported by the endpoint for the domain.</p>",
  ).nullish(),
  "logPublishingOptions": z.record(
    z.string(),
    LogPublishingOptionInput.nullable(),
  ).describe("<p>Log publishing options for the domain.</p>").nullish(),
  "modifyingProperties": z.array(ModifyingPropertiesInput).describe(
    "<p>Information about the domain properties that are currently being modified.</p>",
  ).nullish(),
  "nodeToNodeEncryptionOptions": NodeToNodeEncryptionOptionsInput.describe(
    "<p>Whether node-to-node encryption is enabled or disabled.</p>",
  ).nullish(),
  "offPeakWindowOptions": OffPeakWindowOptionsInput.describe(
    "<p>Options that specify a custom 10-hour window during which OpenSearch Service can perform configuration changes on the domain.</p>",
  ).nullish(),
  "processing": z.boolean().describe(
    "<p>The status of the domain configuration. True if OpenSearch Service is processing configuration changes. False if the configuration is active.</p>",
  ).nullish(),
  "serviceSoftwareOptions": ServiceSoftwareOptionsInput.describe(
    "<p>The current status of the domain's service software.</p>",
  ).nullish(),
  "snapshotOptions": SnapshotOptionsInput.describe(
    "<p>DEPRECATED. Container for parameters required to configure automated snapshots of domain indexes.</p>",
  ).nullish(),
  "softwareUpdateOptions": SoftwareUpdateOptionsInput.describe(
    "<p>Service software update options for the domain.</p>",
  ).nullish(),
  "upgradeProcessing": z.boolean().describe(
    "<p>The status of a domain version upgrade to a new version of OpenSearch or Elasticsearch. True if OpenSearch Service is in the process of a version upgrade. False if the configuration is active.</p>",
  ).nullish(),
  "vpcOptions": VPCDerivedInfoInput.describe(
    "<p>The VPC configuration for the domain.</p>",
  ).nullish(),
});

const OpenSearchDomainStatusPropertiesInput = z.object({
  "awsProperties": AwsOpenSearchDomainStatusPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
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

const SAMLIdpCreate: z.ZodType = z.object({
  "entityId": z.string().nullish(),
  "metadataContent": z.string().nullish(),
});

const SAMLOptionsOutputCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "idp": SAMLIdpCreate.nullish(),
  "rolesKey": z.string().nullish(),
  "sessionTimeoutMinutes": z.number().int().nullish(),
  "subjectKey": z.string().nullish(),
});

const AdvancedSecurityOptionsCreate: z.ZodType = z.object({
  "anonymousAuthDisableDate": z.string().nullish(),
  "anonymousAuthEnabled": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
  "internalUserDatabaseEnabled": z.boolean().nullish(),
  "samlOptions": SAMLOptionsOutputCreate.nullish(),
});

const AutoTuneStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AutoTuneOptionsOutputCreate: z.ZodType = z.object({
  "errorMessage": z.string().nullish(),
  "state": AutoTuneStateEnumValueCreate.nullish(),
  "useOffPeakWindow": z.boolean().nullish(),
});

const ConfigChangeStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InitiatedByEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ChangeProgressDetailsCreate: z.ZodType = z.object({
  "changeId": z.string().nullish(),
  "configChangeStatus": ConfigChangeStatusEnumValueCreate.nullish(),
  "initiatedBy": InitiatedByEnumValueCreate.nullish(),
  "lastUpdatedTime": z.string().nullish(),
  "message": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const ColdStorageOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const OpenSearchPartitionInstanceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const OpenSearchWarmPartitionInstanceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ZoneAwarenessConfigCreate: z.ZodType = z.object({
  "availabilityZoneCount": z.number().int().nullish(),
});

const ClusterConfigCreate: z.ZodType = z.object({
  "coldStorageOptions": ColdStorageOptionsCreate.nullish(),
  "dedicatedMasterCount": z.number().int().nullish(),
  "dedicatedMasterEnabled": z.boolean().nullish(),
  "dedicatedMasterType": OpenSearchPartitionInstanceTypeEnumValueCreate
    .nullish(),
  "instanceCount": z.number().int().nullish(),
  "instanceType": OpenSearchPartitionInstanceTypeEnumValueCreate.nullish(),
  "multiAZWithStandbyEnabled": z.boolean().nullish(),
  "warmCount": z.number().int().nullish(),
  "warmEnabled": z.boolean().nullish(),
  "warmType": OpenSearchWarmPartitionInstanceTypeEnumValueCreate.nullish(),
  "zoneAwarenessConfig": ZoneAwarenessConfigCreate.nullish(),
  "zoneAwarenessEnabled": z.boolean().nullish(),
});

const CognitoOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "identityPoolId": z.string().nullish(),
  "roleArn": z.string().nullish(),
  "userPoolId": z.string().nullish(),
});

const TLSSecurityPolicyEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const DomainEndpointOptionsCreate: z.ZodType = z.object({
  "customEndpoint": z.string().nullish(),
  "customEndpointCertificateArn": z.string().nullish(),
  "customEndpointEnabled": z.boolean().nullish(),
  "enforceHTTPS": z.boolean().nullish(),
  "tlsSecurityPolicy": TLSSecurityPolicyEnumValueCreate.nullish(),
});

const DomainProcessingStatusTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VolumeTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const EBSOptionsCreate: z.ZodType = z.object({
  "ebsEnabled": z.boolean().nullish(),
  "iops": z.number().int().nullish(),
  "throughput": z.number().int().nullish(),
  "volumeSize": z.number().int().nullish(),
  "volumeType": VolumeTypeEnumValueCreate.nullish(),
});

const EncryptionAtRestOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "kmsKeyId": z.string().nullish(),
});

const IPAddressTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LogPublishingOptionCreate: z.ZodType = z.object({
  "cloudWatchLogsLogGroupArn": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const PropertyValueTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ModifyingPropertiesCreate: z.ZodType = z.object({
  "activeValue": z.string().nullish(),
  "name": z.string().nullish(),
  "pendingValue": z.string().nullish(),
  "valueType": PropertyValueTypeEnumValueCreate.nullish(),
});

const NodeToNodeEncryptionOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const WindowStartTimeCreate: z.ZodType = z.object({
  "hours": z.number().int().nullish(),
  "minutes": z.number().int().nullish(),
});

const OffPeakWindowCreate: z.ZodType = z.object({
  "windowStartTime": WindowStartTimeCreate.nullish(),
});

const OffPeakWindowOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "offPeakWindow": OffPeakWindowCreate.nullish(),
});

const DeploymentStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ServiceSoftwareOptionsCreate: z.ZodType = z.object({
  "automatedUpdateDate": z.string().nullish(),
  "cancellable": z.boolean().nullish(),
  "currentVersion": z.string().nullish(),
  "description": z.string().nullish(),
  "newVersion": z.string().nullish(),
  "optionalDeployment": z.boolean().nullish(),
  "updateAvailable": z.boolean().nullish(),
  "updateStatus": DeploymentStatusEnumValueCreate.nullish(),
});

const SnapshotOptionsCreate: z.ZodType = z.object({
  "automatedSnapshotStartHour": z.number().int().nullish(),
});

const SoftwareUpdateOptionsCreate: z.ZodType = z.object({
  "autoSoftwareUpdateEnabled": z.boolean().nullish(),
});

const VPCDerivedInfoCreate: z.ZodType = z.object({
  "availabilityZones": z.array(z.string()).nullish(),
  "securityGroupIds": z.array(z.string()).nullish(),
  "subnetIds": z.array(z.string()).nullish(),
  "vpcId": z.string().nullish(),
});

const AwsOpenSearchDomainStatusPropertiesCreate: z.ZodType = z.object({
  "arn": z.string().nullish(),
  "accessPolicies": z.string().nullish(),
  "advancedOptions": z.record(z.string(), z.string().nullable()).nullish(),
  "advancedSecurityOptions": AdvancedSecurityOptionsCreate.nullish(),
  "autoTuneOptions": AutoTuneOptionsOutputCreate.nullish(),
  "changeProgressDetails": ChangeProgressDetailsCreate.nullish(),
  "clusterConfig": ClusterConfigCreate.nullish(),
  "cognitoOptions": CognitoOptionsCreate.nullish(),
  "created": z.boolean().nullish(),
  "deleted": z.boolean().nullish(),
  "domainEndpointOptions": DomainEndpointOptionsCreate.nullish(),
  "domainId": z.string().nullish(),
  "domainName": z.string().nullish(),
  "domainProcessingStatus": DomainProcessingStatusTypeEnumValueCreate.nullish(),
  "ebsOptions": EBSOptionsCreate.nullish(),
  "encryptionAtRestOptions": EncryptionAtRestOptionsCreate.nullish(),
  "endpoint": z.string().nullish(),
  "endpointV2": z.string().nullish(),
  "endpoints": z.record(z.string(), z.string().nullable()).nullish(),
  "engineVersion": z.string().nullish(),
  "ipAddressType": IPAddressTypeEnumValueCreate.nullish(),
  "logPublishingOptions": z.record(
    z.string(),
    LogPublishingOptionCreate.nullable(),
  ).nullish(),
  "modifyingProperties": z.array(ModifyingPropertiesCreate).nullish(),
  "nodeToNodeEncryptionOptions": NodeToNodeEncryptionOptionsCreate.nullish(),
  "offPeakWindowOptions": OffPeakWindowOptionsCreate.nullish(),
  "processing": z.boolean().nullish(),
  "serviceSoftwareOptions": ServiceSoftwareOptionsCreate.nullish(),
  "snapshotOptions": SnapshotOptionsCreate.nullish(),
  "softwareUpdateOptions": SoftwareUpdateOptionsCreate.nullish(),
  "upgradeProcessing": z.boolean().nullish(),
  "vpcOptions": VPCDerivedInfoCreate.nullish(),
});

const OpenSearchDomainStatusPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsOpenSearchDomainStatusPropertiesCreate.nullish(),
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

const SAMLIdp = z.looseObject({
  "entityId": z.string().describe(
    "<p>The unique entity ID of the application in the SAML identity provider.</p>",
  ).nullish(),
  "metadataContent": z.string().describe(
    "<p>The metadata of the SAML application, in XML format.</p>",
  ).nullish(),
});

const SAMLOptionsOutput = z.looseObject({
  "enabled": z.boolean().describe("<p>True if SAML is enabled.</p>").nullish(),
  "idp": SAMLIdp.describe(
    "<p>Describes the SAML identity provider's information.</p>",
  ).nullish(),
  "rolesKey": z.string().describe(
    "<p>The key used for matching the SAML roles attribute.</p>",
  ).nullish(),
  "sessionTimeoutMinutes": z.number().int().describe(
    "<p>The duration, in minutes, after which a user session becomes inactive.</p>",
  ).nullish(),
  "subjectKey": z.string().describe(
    "<p>The key used for matching the SAML subject attribute.</p>",
  ).nullish(),
});

const AdvancedSecurityOptions = z.looseObject({
  "anonymousAuthDisableDate": z.string().describe(
    "<p>Date and time when the migration period will be disabled. Only necessary when <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html#fgac-enabling-existing'>enabling fine-grained access control on an existing domain</a>.</p>",
  ).nullish(),
  "anonymousAuthEnabled": z.boolean().describe(
    "<p>True if a 30-day migration period is enabled, during which administrators can create role mappings. Only necessary when <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/fgac.html#fgac-enabling-existing'>enabling fine-grained access control on an existing domain</a>.</p>",
  ).nullish(),
  "enabled": z.boolean().describe(
    "<p>True if fine-grained access control is enabled.</p>",
  ).nullish(),
  "internalUserDatabaseEnabled": z.boolean().describe(
    "<p>True if the internal user database is enabled.</p>",
  ).nullish(),
  "samlOptions": SAMLOptionsOutput.describe(
    "<p>Container for information about the SAML configuration for OpenSearch Dashboards.</p>",
  ).nullish(),
});

const AutoTuneStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AutoTuneOptionsOutput = z.looseObject({
  "errorMessage": z.string().describe(
    "<p>Any errors that occurred while enabling or disabling Auto-Tune.</p>",
  ).nullish(),
  "state": AutoTuneStateEnumValue.describe(
    "<p>The current state of Auto-Tune on the domain.</p>",
  ).nullish(),
  "useOffPeakWindow": z.boolean().describe(
    "<p>Whether the domain's off-peak window will be used to deploy Auto-Tune changes rather than a maintenance schedule.</p>",
  ).nullish(),
});

const ConfigChangeStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InitiatedByEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ChangeProgressDetails = z.looseObject({
  "changeId": z.string().describe("<p>The ID of the configuration change.</p>")
    .nullish(),
  "configChangeStatus": ConfigChangeStatusEnumValue.describe(
    "<p>The current status of the configuration change.</p>",
  ).nullish(),
  "initiatedBy": InitiatedByEnumValue.describe(
    "<p>The IAM principal who initiated the configuration change.</p>",
  ).nullish(),
  "lastUpdatedTime": z.string().describe(
    "<p>The last time that the configuration change was updated.</p>",
  ).nullish(),
  "message": z.string().describe(
    "<p>A message corresponding to the status of the configuration change.</p>",
  ).nullish(),
  "startTime": z.string().describe(
    "<p>The time that the configuration change was initiated, in Universal Coordinated Time (UTC).</p>",
  ).nullish(),
});

const ColdStorageOptions = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>Whether to enable or disable cold storage on the domain. You must enable UltraWarm storage to enable cold storage.</p>",
  ).nullish(),
});

const OpenSearchPartitionInstanceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const OpenSearchWarmPartitionInstanceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ZoneAwarenessConfig = z.looseObject({
  "availabilityZoneCount": z.number().int().describe(
    "<p>If you enabled multiple Availability Zones, this value is the number of zones that you want the domain to use. Valid values are <code>2</code> and <code>3</code>. If your domain is provisioned within a VPC, this value be equal to number of subnets.</p>",
  ).nullish(),
});

const ClusterConfig = z.looseObject({
  "coldStorageOptions": ColdStorageOptions.describe(
    "<p>Container for cold storage configuration options.</p>",
  ).nullish(),
  "dedicatedMasterCount": z.number().int().describe(
    "<p>Number of dedicated master nodes in the cluster. This number must be greater than 2 and not 4, otherwise you receive a validation exception.</p>",
  ).nullish(),
  "dedicatedMasterEnabled": z.boolean().describe(
    "<p>Indicates whether dedicated master nodes are enabled for the cluster.<code>True</code> if the cluster will use a dedicated master node.<code>False</code> if the cluster will not.</p>",
  ).nullish(),
  "dedicatedMasterType": OpenSearchPartitionInstanceTypeEnumValue.describe(
    "<p>OpenSearch Service instance type of the dedicated master nodes in the cluster.</p>",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "<p>Number of data nodes in the cluster. This number must be greater than 1, otherwise you receive a validation exception.</p>",
  ).nullish(),
  "instanceType": OpenSearchPartitionInstanceTypeEnumValue.describe(
    "<p>Instance type of data nodes in the cluster.</p>",
  ).nullish(),
  "multiAZWithStandbyEnabled": z.boolean().describe(
    "<p>A boolean that indicates whether a multi-AZ domain is turned on with a standby AZ. For more information, see <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html'>Configuring a multi-AZ domain in Amazon OpenSearch Service</a>. </p>",
  ).nullish(),
  "warmCount": z.number().int().describe(
    "<p>The number of warm nodes in the cluster.</p>",
  ).nullish(),
  "warmEnabled": z.boolean().describe(
    "<p>Whether to enable warm storage for the cluster.</p>",
  ).nullish(),
  "warmType": OpenSearchWarmPartitionInstanceTypeEnumValue.describe(
    "<p>The instance type for the cluster's warm nodes.</p>",
  ).nullish(),
  "zoneAwarenessConfig": ZoneAwarenessConfig.describe(
    "<p>Container for zone awareness configuration options. Only required if <code>ZoneAwarenessEnabled</code> is <code>true</code>.</p>",
  ).nullish(),
  "zoneAwarenessEnabled": z.boolean().describe(
    "<p>Indicates whether multiple Availability Zones are enabled. For more information, see <a href='https://docs.aws.amazon.com/opensearch-service/latest/developerguide/managedomains-multiaz.html'>Configuring a multi-AZ domain in Amazon OpenSearch Service</a>.</p>",
  ).nullish(),
});

const CognitoOptions = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>Whether to enable or disable Amazon Cognito authentication for OpenSearch Dashboards.</p>",
  ).nullish(),
  "identityPoolId": z.string().describe(
    "<p>The Amazon Cognito identity pool ID that you want OpenSearch Service to use for OpenSearch Dashboards authentication.</p>",
  ).nullish(),
  "roleArn": z.string().describe(
    "<p>The <code>AmazonOpenSearchServiceCognitoAccess</code> role that allows OpenSearch Service to configure your user pool and identity pool.</p>",
  ).nullish(),
  "userPoolId": z.string().describe(
    "<p>The Amazon Cognito user pool ID that you want OpenSearch Service to use for OpenSearch Dashboards authentication.</p>",
  ).nullish(),
});

const TLSSecurityPolicyEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const DomainEndpointOptions = z.looseObject({
  "customEndpoint": z.string().describe(
    "<p>The fully qualified URL for the custom endpoint.</p>",
  ).nullish(),
  "customEndpointCertificateArn": z.string().describe(
    "<p>The ARN for your security certificate, managed in Amazon Web Services Certificate Manager (ACM).</p>",
  ).nullish(),
  "customEndpointEnabled": z.boolean().describe(
    "<p>Whether to enable a custom endpoint for the domain.</p>",
  ).nullish(),
  "enforceHTTPS": z.boolean().describe(
    "<p>True to require that all traffic to the domain arrive over HTTPS.</p>",
  ).nullish(),
  "tlsSecurityPolicy": TLSSecurityPolicyEnumValue.describe(
    "<p>Specify the TLS security policy to apply to the HTTPS endpoint of the domain. The policy can be one of the following values:</p> <ul> <li> <p> <b>Policy-Min-TLS-1-0-2019-07:</b> TLS security policy that supports TLS version 1.0 to TLS version 1.2</p> </li> <li> <p> <b>Policy-Min-TLS-1-2-2019-07:</b> TLS security policy that supports only TLS version 1.2</p> </li> <li> <p> <b>Policy-Min-TLS-1-2-PFS-2023-10:</b> TLS security policy that supports TLS version 1.2 to TLS version 1.3 with perfect forward secrecy cipher suites</p> </li> </ul>",
  ).nullish(),
});

const DomainProcessingStatusTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const VolumeTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const EBSOptions = z.looseObject({
  "ebsEnabled": z.boolean().describe(
    "<p>Indicates whether EBS volumes are attached to data nodes in an OpenSearch Service domain.</p>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>Specifies the baseline input/output (I/O) performance of EBS volumes attached to data nodes. Applicable only for the <code>gp3</code> and provisioned IOPS EBS volume types.</p>",
  ).nullish(),
  "throughput": z.number().int().describe(
    "<p>Specifies the throughput (in MiB/s) of the EBS volumes attached to data nodes. Applicable only for the <code>gp3</code> volume type.</p>",
  ).nullish(),
  "volumeSize": z.number().int().describe(
    "<p>Specifies the size (in GiB) of EBS volumes attached to data nodes.</p>",
  ).nullish(),
  "volumeType": VolumeTypeEnumValue.describe(
    "<p>Specifies the type of EBS volumes attached to data nodes.</p>",
  ).nullish(),
});

const EncryptionAtRestOptions = z.looseObject({
  "enabled": z.boolean().describe("<p>True to enable encryption at rest.</p>")
    .nullish(),
  "kmsKeyId": z.string().describe(
    "<p>The KMS key ID. Takes the form <code>1a2a3a4-1a2a-3a4a-5a6a-1a2a3a4a5a6a</code>.</p>",
  ).nullish(),
});

const IPAddressTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LogPublishingOption = z.looseObject({
  "cloudWatchLogsLogGroupArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the CloudWatch Logs group to publish logs to.</p>",
  ).nullish(),
  "enabled": z.boolean().describe("<p>Whether the log should be published.</p>")
    .nullish(),
});

const PropertyValueTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ModifyingProperties = z.looseObject({
  "activeValue": z.string().describe(
    "<p>The current value of the domain property that is being modified.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the property that is currently being modified.</p>",
  ).nullish(),
  "pendingValue": z.string().describe(
    "<p>The value that the property that is currently being modified will eventually have.</p>",
  ).nullish(),
  "valueType": PropertyValueTypeEnumValue.describe(
    "<p>The type of value that is currently being modified. Properties can have two types:</p> <ul> <li> <p> <code>PLAIN_TEXT</code>: Contain direct values such as '1', 'True', or 'c5.large.search'.</p> </li> <li> <p> <code>STRINGIFIED_JSON</code>: Contain content in JSON format, such as {'Enabled':'True'}'.</p> </li> </ul>",
  ).nullish(),
});

const NodeToNodeEncryptionOptions = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>True to enable node-to-node encryption.</p>",
  ).nullish(),
});

const WindowStartTime = z.looseObject({
  "hours": z.number().int().describe(
    "<p>The start hour of the window in Coordinated Universal Time (UTC), using 24-hour time. For example, <code>17</code> refers to 5:00 P.M. UTC.</p>",
  ).nullish(),
  "minutes": z.number().int().describe(
    "<p>The start minute of the window, in UTC.</p>",
  ).nullish(),
});

const OffPeakWindow = z.looseObject({
  "windowStartTime": WindowStartTime.describe(
    "<p>A custom start time for the off-peak window, in Coordinated Universal Time (UTC). The window length will always be 10 hours, so you can't specify an end time. For example, if you specify 11:00 P.M. UTC as a start time, the end time will automatically be set to 9:00 A.M.</p>",
  ).nullish(),
});

const OffPeakWindowOptions = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>Whether to enable an off-peak window.</p> <p>This option is only available when modifying a domain created prior to February 16, 2023, not when creating a new domain. All domains created after this date have the off-peak window enabled by default. You can't disable the off-peak window after it's enabled for a domain.</p>",
  ).nullish(),
  "offPeakWindow": OffPeakWindow.describe(
    "<p>Off-peak window settings for the domain.</p>",
  ).nullish(),
});

const DeploymentStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ServiceSoftwareOptions = z.looseObject({
  "automatedUpdateDate": z.string().describe(
    "<p>The timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.</p>",
  ).nullish(),
  "cancellable": z.boolean().describe(
    "<p> True if you're able to cancel your service software version update. False if you can't cancel your service software update.</p>",
  ).nullish(),
  "currentVersion": z.string().describe(
    "<p>The current service software version present on the domain.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description of the service software update status.</p>",
  ).nullish(),
  "newVersion": z.string().describe(
    "<p>The new service software version, if one is available.</p>",
  ).nullish(),
  "optionalDeployment": z.boolean().describe(
    "<p>True if a service software is never automatically updated. False if a service software is automatically updated after the automated update date.</p>",
  ).nullish(),
  "updateAvailable": z.boolean().describe(
    "<p>True if you're able to update your service software version. False if you can't update your service software version.</p>",
  ).nullish(),
  "updateStatus": DeploymentStatusEnumValue.describe(
    "<p>The status of your service software update.</p>",
  ).nullish(),
});

const SnapshotOptions = z.looseObject({
  "automatedSnapshotStartHour": z.number().int().describe(
    "<p>The time, in UTC format, when OpenSearch Service takes a daily automated snapshot of the specified domain. Default is <code>0</code> hours.</p>",
  ).nullish(),
});

const SoftwareUpdateOptions = z.looseObject({
  "autoSoftwareUpdateEnabled": z.boolean().describe(
    "<p>Whether automatic service software updates are enabled for the domain.</p>",
  ).nullish(),
});

const VPCDerivedInfo = z.looseObject({
  "availabilityZones": z.array(z.string()).describe(
    "<p>The list of Availability Zones associated with the VPC subnets.</p>",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "<p>The list of security group IDs associated with the VPC endpoints for the domain.</p>",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe(
    "<p>A list of subnet IDs associated with the VPC endpoints for the domain.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID for your VPC. Amazon VPC generates this value when you create a VPC.</p>",
  ).nullish(),
});

const AwsOpenSearchDomainStatusProperties = z.looseObject({
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the domain. For more information, see <a href='https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html'>IAM identifiers </a> in the <i>AWS Identity and Access Management User Guide</i>.</p>",
  ).nullish(),
  "accessPolicies": z.string().describe(
    "<p>Identity and Access Management (IAM) policy document specifying the access policies for the domain.</p>",
  ).nullish(),
  "advancedOptions": z.record(z.string(), z.string().nullable()).describe(
    "<p>Key-value pairs that specify advanced configuration options.</p>",
  ).nullish(),
  "advancedSecurityOptions": AdvancedSecurityOptions.describe(
    "<p>Settings for fine-grained access control.</p>",
  ).nullish(),
  "autoTuneOptions": AutoTuneOptionsOutput.describe(
    "<p>Auto-Tune settings for the domain.</p>",
  ).nullish(),
  "changeProgressDetails": ChangeProgressDetails.describe(
    "<p>Information about a configuration change happening on the domain.</p>",
  ).nullish(),
  "clusterConfig": ClusterConfig.describe(
    "<p>Container for the cluster configuration of the domain.</p>",
  ).nullish(),
  "cognitoOptions": CognitoOptions.describe(
    "<p>Key-value pairs to configure Amazon Cognito authentication for OpenSearch Dashboards.</p>",
  ).nullish(),
  "created": z.boolean().describe(
    "<p>Creation status of an OpenSearch Service domain. True if domain creation is complete. False if domain creation is still in progress.</p>",
  ).nullish(),
  "deleted": z.boolean().describe(
    "<p>Deletion status of an OpenSearch Service domain. True if domain deletion is complete. False if domain deletion is still in progress. Once deletion is complete, the status of the domain is no longer returned.</p>",
  ).nullish(),
  "domainEndpointOptions": DomainEndpointOptions.describe(
    "<p>Additional options for the domain endpoint, such as whether to require HTTPS for all traffic.</p>",
  ).nullish(),
  "domainId": z.string().describe("<p>Unique identifier for the domain.</p>")
    .nullish(),
  "domainName": z.string().describe(
    "<p>Name of the domain. Domain names are unique across all domains owned by the same account within an Amazon Web Services Region.</p>",
  ).nullish(),
  "domainProcessingStatus": DomainProcessingStatusTypeEnumValue.describe(
    "<p>The status of any changes that are currently in progress for the domain.</p>",
  ).nullish(),
  "ebsOptions": EBSOptions.describe(
    "<p>Container for EBS-based storage settings for the domain.</p>",
  ).nullish(),
  "encryptionAtRestOptions": EncryptionAtRestOptions.describe(
    "<p>Encryption at rest settings for the domain.</p>",
  ).nullish(),
  "endpoint": z.string().describe(
    "<p>Domain-specific endpoint used to submit index, search, and data upload requests to the domain.</p>",
  ).nullish(),
  "endpointV2": z.string().describe(
    "<p>If <code>IPAddressType</code> to set to <code>dualstack</code>, a version 2 domain endpoint is provisioned. This endpoint functions like a normal endpoint, except that it works with both IPv4 and IPv6 IP addresses. Normal endpoints work only with IPv4 IP addresses. </p>",
  ).nullish(),
  "endpoints": z.record(z.string(), z.string().nullable()).describe(
    "<p>The key-value pair that exists if the OpenSearch Service domain uses VPC endpoints. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>Version of OpenSearch or Elasticsearch that the domain is running, in the format <code>Elasticsearch_X.Y</code> or <code>OpenSearch_X.Y</code>.</p>",
  ).nullish(),
  "ipAddressType": IPAddressTypeEnumValue.describe(
    "<p>The type of IP addresses supported by the endpoint for the domain.</p>",
  ).nullish(),
  "logPublishingOptions": z.record(z.string(), LogPublishingOption.nullable())
    .describe("<p>Log publishing options for the domain.</p>").nullish(),
  "modifyingProperties": z.array(ModifyingProperties).describe(
    "<p>Information about the domain properties that are currently being modified.</p>",
  ).nullish(),
  "nodeToNodeEncryptionOptions": NodeToNodeEncryptionOptions.describe(
    "<p>Whether node-to-node encryption is enabled or disabled.</p>",
  ).nullish(),
  "offPeakWindowOptions": OffPeakWindowOptions.describe(
    "<p>Options that specify a custom 10-hour window during which OpenSearch Service can perform configuration changes on the domain.</p>",
  ).nullish(),
  "processing": z.boolean().describe(
    "<p>The status of the domain configuration. True if OpenSearch Service is processing configuration changes. False if the configuration is active.</p>",
  ).nullish(),
  "serviceSoftwareOptions": ServiceSoftwareOptions.describe(
    "<p>The current status of the domain's service software.</p>",
  ).nullish(),
  "snapshotOptions": SnapshotOptions.describe(
    "<p>DEPRECATED. Container for parameters required to configure automated snapshots of domain indexes.</p>",
  ).nullish(),
  "softwareUpdateOptions": SoftwareUpdateOptions.describe(
    "<p>Service software update options for the domain.</p>",
  ).nullish(),
  "upgradeProcessing": z.boolean().describe(
    "<p>The status of a domain version upgrade to a new version of OpenSearch or Elasticsearch. True if OpenSearch Service is in the process of a version upgrade. False if the configuration is active.</p>",
  ).nullish(),
  "vpcOptions": VPCDerivedInfo.describe(
    "<p>The VPC configuration for the domain.</p>",
  ).nullish(),
});

const OpenSearchDomainStatusProperties = z.looseObject({
  "awsProperties": AwsOpenSearchDomainStatusProperties.describe(
    "AWS Properties",
  ).nullish(),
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

const OpenSearchDomainStatus = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": OpenSearchDomainStatusProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OpenSearchDomainStatusPropertiesCreate.nullish(),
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
    "Name of the open-search-domain-status (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": OpenSearchDomainStatusPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/openSearchDomainStatuses. Registered at `@swamp/azure/awsconnector/open-search-domain-status`. */
export const model = {
  type: "@swamp/azure/awsconnector/open-search-domain-status",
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
        "Microsoft.AwsConnector/openSearchDomainStatuses as last read from Azure",
      schema: OpenSearchDomainStatus,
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
        "A open-search-domain-status found by list, named from its ARM ID",
      schema: OpenSearchDomainStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the open-search-domain-status, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a OpenSearchDomainStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the open-search-domain-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a OpenSearchDomainStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a OpenSearchDomainStatus",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List open-search-domain-status resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
