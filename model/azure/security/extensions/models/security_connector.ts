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

// Auto-generated extension model for @swamp/azure/security/security-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityConnectors.
 *
 * The security connector resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Security/securityConnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityConnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "securityConnectorName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-03-01-preview",
      "2023-10-01-preview",
      "2023-03-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2021-12-01-preview",
      "2021-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.hierarchyIdentifier",
        "2026-01-01",
        null,
      ],
      [
        "properties.environmentName",
        "2026-01-01",
        null,
      ],
      [
        "properties.offerings",
        "2026-01-01",
        null,
      ],
      [
        "properties.offerings[].offeringType",
        "2026-01-01",
        null,
      ],
      [
        "properties.environmentData",
        "2026-01-01",
        null,
      ],
      [
        "properties.environmentData.environmentType",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2026-01-01",
        null,
      ],
      [
        "location",
        "2026-01-01",
        null,
      ],
      [
        "kind",
        "2026-01-01",
        null,
      ],
      [
        "etag",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CloudOfferingInput = z.looseObject({
  "offeringType": z.string().describe(
    "The type of the security offering. Known values: CspmMonitorAws, DefenderForContainersAws, DefenderForServersAws, DefenderForDatabasesAws, CspmMonitorGcp, CspmMonitorGithub, CspmMonitorAzureDevOps, DefenderForServersGcp, DefenderForContainersGcp, DefenderForDatabasesGcp, DefenderCspmAws, DefenderCspmGcp, CspmMonitorGitLab, CspmMonitorDockerHub, DefenderForContainersDockerHub, DefenderCspmDockerHub, CspmMonitorJFrog, DefenderForContainersJFrog, DefenderCspmJFrog.",
  ),
});

const EnvironmentDataInput = z.looseObject({
  "environmentType": z.string().describe(
    "The type of the environment data. Known values: AwsAccount, GcpProject, GithubScope, AzureDevOpsScope, GitlabScope, DockerHubOrganization, JFrogArtifactory.",
  ),
});

const SecurityConnectorPropertiesInput = z.object({
  "hierarchyIdentifier": z.string().describe(
    "The multi cloud resource identifier (account id in case of AWS connector, project number in case of GCP connector).",
  ).nullish(),
  "environmentName": z.string().describe(
    "The multi cloud resource's cloud name. Known values: Azure, AWS, GCP, Github, AzureDevOps, GitLab, DockerHub, JFrog.",
  ).nullish(),
  "offerings": z.array(CloudOfferingInput).describe(
    "A collection of offerings for the security connector.",
  ).nullish(),
  "environmentData": EnvironmentDataInput.describe(
    "The security connector environment data.",
  ).nullish(),
});

const CspmMonitorAwsOfferingNativeCloudConnectionCreate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const CspmMonitorAwsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorAws"),
  "nativeCloudConnection": CspmMonitorAwsOfferingNativeCloudConnectionCreate
    .nullish(),
});

const DefenderForContainersAwsOfferingKubernetesServiceCreate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingKubernetesDataCollectionCreate:
  z.ZodType = z.object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingCloudWatchToKinesisCreate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingKinesisToS3Create: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForContainersAwsOfferingMdcContainersImageAssessmentCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderForContainersAwsOfferingMdcContainersAgentlessDiscoveryK8SCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const VmScannersBaseConfigurationCreate: z.ZodType = z.object({
  "scanningMode": z.string().nullish(),
  "exclusionTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const DefenderForContainersAwsOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForContainersAwsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersAws"),
  "kubernetesService": DefenderForContainersAwsOfferingKubernetesServiceCreate
    .nullish(),
  "kubernetesDataCollection":
    DefenderForContainersAwsOfferingKubernetesDataCollectionCreate.nullish(),
  "cloudWatchToKinesis":
    DefenderForContainersAwsOfferingCloudWatchToKinesisCreate.nullish(),
  "kinesisToS3": DefenderForContainersAwsOfferingKinesisToS3Create.nullish(),
  "installationMethod": z.string().nullish(),
  "securityGatingEnabled": z.boolean().nullish(),
  "containerAntiMalwareEnabled": z.boolean().nullish(),
  "enableAuditLogsAutoProvisioning": z.boolean().nullish(),
  "enableDefenderAgentAutoProvisioning": z.boolean().nullish(),
  "enablePolicyAgentAutoProvisioning": z.boolean().nullish(),
  "kubeAuditRetentionTime": z.number().int().nullish(),
  "dataCollectionExternalId": z.string().nullish(),
  "mdcContainersImageAssessment":
    DefenderForContainersAwsOfferingMdcContainersImageAssessmentCreate
      .nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderForContainersAwsOfferingMdcContainersAgentlessDiscoveryK8SCreate
      .nullish(),
  "vmScanners": DefenderForContainersAwsOfferingVmScannersCreate.nullish(),
});

const DefenderForServersAwsOfferingDefenderForServersCreate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const ArcAutoProvisioningConfigurationCreate: z.ZodType = z.object({
  "proxy": z.string().nullish(),
  "privateLinkScope": z.string().nullish(),
});

const DefenderForServersAwsOfferingArcAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationCreate.nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForServersAwsOfferingVaAutoProvisioningConfigurationCreate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
  });

const DefenderForServersAwsOfferingVaAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration":
      DefenderForServersAwsOfferingVaAutoProvisioningConfigurationCreate
        .nullish(),
  });

const DefenderForServersAwsOfferingMdeAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": z.unknown().nullish(),
  });

const DefenderForServersAwsOfferingSubPlanCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DefenderForServersAwsOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForServersAwsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForServersAws"),
  "defenderForServers": DefenderForServersAwsOfferingDefenderForServersCreate
    .nullish(),
  "arcAutoProvisioning": DefenderForServersAwsOfferingArcAutoProvisioningCreate
    .nullish(),
  "vaAutoProvisioning": DefenderForServersAwsOfferingVaAutoProvisioningCreate
    .nullish(),
  "mdeAutoProvisioning": DefenderForServersAwsOfferingMdeAutoProvisioningCreate
    .nullish(),
  "subPlan": DefenderForServersAwsOfferingSubPlanCreate.nullish(),
  "vmScanners": DefenderForServersAwsOfferingVmScannersCreate.nullish(),
});

const DefenderFoDatabasesAwsOfferingArcAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationCreate.nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderFoDatabasesAwsOfferingRdsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderFoDatabasesAwsOfferingDatabasesDspmCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderFoDatabasesAwsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForDatabasesAws"),
  "arcAutoProvisioning": DefenderFoDatabasesAwsOfferingArcAutoProvisioningCreate
    .nullish(),
  "rds": DefenderFoDatabasesAwsOfferingRdsCreate.nullish(),
  "databasesDspm": DefenderFoDatabasesAwsOfferingDatabasesDspmCreate.nullish(),
});

const CspmMonitorGcpOfferingNativeCloudConnectionCreate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
});

const CspmMonitorGcpOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGcp"),
  "nativeCloudConnection": CspmMonitorGcpOfferingNativeCloudConnectionCreate
    .nullish(),
});

const DefenderForServersGcpOfferingDefenderForServersCreate: z.ZodType = z
  .object({
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderForServersGcpOfferingArcAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationCreate.nullish(),
  });

const DefenderForServersGcpOfferingVaAutoProvisioningConfigurationCreate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
  });

const DefenderForServersGcpOfferingVaAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration":
      DefenderForServersGcpOfferingVaAutoProvisioningConfigurationCreate
        .nullish(),
  });

const DefenderForServersGcpOfferingMdeAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": z.unknown().nullish(),
  });

const DefenderForServersGcpOfferingSubPlanCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DefenderForServersGcpOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
});

const DefenderForServersGcpOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForServersGcp"),
  "defenderForServers": DefenderForServersGcpOfferingDefenderForServersCreate
    .nullish(),
  "arcAutoProvisioning": DefenderForServersGcpOfferingArcAutoProvisioningCreate
    .nullish(),
  "vaAutoProvisioning": DefenderForServersGcpOfferingVaAutoProvisioningCreate
    .nullish(),
  "mdeAutoProvisioning": DefenderForServersGcpOfferingMdeAutoProvisioningCreate
    .nullish(),
  "subPlan": DefenderForServersGcpOfferingSubPlanCreate.nullish(),
  "vmScanners": DefenderForServersGcpOfferingVmScannersCreate.nullish(),
});

const DefenderForDatabasesGcpOfferingArcAutoProvisioningCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationCreate.nullish(),
  });

const DefenderForDatabasesGcpOfferingDefenderForDatabasesArcAutoProvisioningCreate:
  z.ZodType = z.object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForDatabasesGcpOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForDatabasesGcp"),
  "arcAutoProvisioning":
    DefenderForDatabasesGcpOfferingArcAutoProvisioningCreate.nullish(),
  "defenderForDatabasesArcAutoProvisioning":
    DefenderForDatabasesGcpOfferingDefenderForDatabasesArcAutoProvisioningCreate
      .nullish(),
});

const DefenderForContainersGcpOfferingNativeCloudConnectionCreate: z.ZodType = z
  .object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingDataPipelineNativeCloudConnectionCreate:
  z.ZodType = z.object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingMdcContainersImageAssessmentCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderForContainersGcpOfferingMdcContainersAgentlessDiscoveryK8SCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
});

const DefenderForContainersGcpOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersGcp"),
  "nativeCloudConnection":
    DefenderForContainersGcpOfferingNativeCloudConnectionCreate.nullish(),
  "dataPipelineNativeCloudConnection":
    DefenderForContainersGcpOfferingDataPipelineNativeCloudConnectionCreate
      .nullish(),
  "enableAuditLogsAutoProvisioning": z.boolean().nullish(),
  "installationMethod": z.string().nullish(),
  "securityGatingEnabled": z.boolean().nullish(),
  "containerAntiMalwareEnabled": z.boolean().nullish(),
  "enableDefenderAgentAutoProvisioning": z.boolean().nullish(),
  "enablePolicyAgentAutoProvisioning": z.boolean().nullish(),
  "mdcContainersImageAssessment":
    DefenderForContainersGcpOfferingMdcContainersImageAssessmentCreate
      .nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderForContainersGcpOfferingMdcContainersAgentlessDiscoveryK8SCreate
      .nullish(),
  "vmScanners": DefenderForContainersGcpOfferingVmScannersCreate.nullish(),
});

const CspmMonitorGithubOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGithub"),
});

const CspmMonitorAzureDevOpsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorAzureDevOps"),
});

const DefenderCspmAwsOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingDataSensitivityDiscoveryCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingDatabasesDspmCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemCiemDiscoveryCreate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemCiemOidcCreate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
  "azureActiveDirectoryAppName": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemLogCollectionOidcCreate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const AwsCloudTrailResourceSetCreate: z.ZodType = z.object({
  "resourceRegion": z.string().nullish(),
  "s3BucketArn": z.string().nullish(),
  "sqsQueueArn": z.string().nullish(),
  "kmsKeyArn": z.string().nullish(),
});

const AwsCloudTrailConfigurationCreate: z.ZodType = z.object({
  "provisioningType": z.string().nullish(),
  "cloudTrailResourceSets": z.array(AwsCloudTrailResourceSetCreate).nullish(),
  "resourceNamePrefix": z.string().nullish(),
  "deploymentRegion": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemCreate: z.ZodType = z.object({
  "ciemDiscovery": DefenderCspmAwsOfferingCiemCiemDiscoveryCreate.nullish(),
  "ciemOidc": DefenderCspmAwsOfferingCiemCiemOidcCreate.nullish(),
  "logCollectionOidc": DefenderCspmAwsOfferingCiemLogCollectionOidcCreate
    .nullish(),
  "cloudTrailAuditLogIngestion": AwsCloudTrailConfigurationCreate.nullish(),
});

const DefenderCspmAwsOfferingMdcContainersImageAssessmentCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderCspmAwsOfferingMdcContainersAgentlessDiscoveryK8SCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingServerlessContainersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const DefenderCspmAwsOfferingAgentlessServerlessPostureCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmAws"),
  "vmScanners": DefenderCspmAwsOfferingVmScannersCreate.nullish(),
  "dataSensitivityDiscovery":
    DefenderCspmAwsOfferingDataSensitivityDiscoveryCreate.nullish(),
  "databasesDspm": DefenderCspmAwsOfferingDatabasesDspmCreate.nullish(),
  "ciem": DefenderCspmAwsOfferingCiemCreate.nullish(),
  "mdcContainersImageAssessment":
    DefenderCspmAwsOfferingMdcContainersImageAssessmentCreate.nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderCspmAwsOfferingMdcContainersAgentlessDiscoveryK8SCreate.nullish(),
  "serverlessContainers": DefenderCspmAwsOfferingServerlessContainersCreate
    .nullish(),
  "agentlessServerlessPosture":
    DefenderCspmAwsOfferingAgentlessServerlessPostureCreate.nullish(),
});

const DefenderCspmGcpOfferingCiemDiscoveryCreate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
  "azureActiveDirectoryAppName": z.string().nullish(),
  "enableAuditLogIngestion": z.boolean().nullish(),
});

const DefenderCspmGcpOfferingCiemOidcCreate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
});

const GcpLoggingResourceSetCreate: z.ZodType = z.object({
  "pubSubSubscriptionName": z.string().nullish(),
});

const GcpAuditLogConfigurationCreate: z.ZodType = z.object({
  "provisioningType": z.string().nullish(),
  "resourceSets": z.array(GcpLoggingResourceSetCreate).nullish(),
  "resourceNamePrefix": z.string().nullish(),
});

const DefenderCspmGcpOfferingCiemCreate: z.ZodType = z.object({
  "ciemOidc": DefenderCspmGcpOfferingCiemOidcCreate.nullish(),
  "logCollectionOidc": DefenderCspmGcpOfferingCiemOidcCreate.nullish(),
  "gcpAuditLogIngestion": GcpAuditLogConfigurationCreate.nullish(),
});

const DefenderCspmGcpOfferingVmScannersCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationCreate.nullish(),
});

const DefenderCspmGcpOfferingDataSensitivityDiscoveryCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderCspmGcpOfferingMdcContainersImageAssessmentCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderCspmGcpOfferingMdcContainersAgentlessDiscoveryK8SCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderCspmGcpOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmGcp"),
  "ciemDiscovery": DefenderCspmGcpOfferingCiemDiscoveryCreate.nullish(),
  "ciem": DefenderCspmGcpOfferingCiemCreate.nullish(),
  "vmScanners": DefenderCspmGcpOfferingVmScannersCreate.nullish(),
  "dataSensitivityDiscovery":
    DefenderCspmGcpOfferingDataSensitivityDiscoveryCreate.nullish(),
  "mdcContainersImageAssessment":
    DefenderCspmGcpOfferingMdcContainersImageAssessmentCreate.nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderCspmGcpOfferingMdcContainersAgentlessDiscoveryK8SCreate.nullish(),
});

const CspmMonitorGitLabOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGitLab"),
});

const CspmMonitorDockerHubOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorDockerHub"),
});

const DefenderForContainersDockerHubOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersDockerHub"),
});

const DefenderCspmDockerHubOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmDockerHub"),
});

const CspmMonitorJFrogOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorJFrog"),
});

const DefenderForContainersJFrogOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersJFrog"),
});

const DefenderCspmJFrogOfferingMdcContainersImageAssessmentCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const DefenderCspmJFrogOfferingCreate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmJFrog"),
  "mdcContainersImageAssessment":
    DefenderCspmJFrogOfferingMdcContainersImageAssessmentCreate.nullish(),
});

const CloudOfferingCreate: z.ZodType = z.union([
  CspmMonitorAwsOfferingCreate,
  DefenderForContainersAwsOfferingCreate,
  DefenderForServersAwsOfferingCreate,
  DefenderFoDatabasesAwsOfferingCreate,
  CspmMonitorGcpOfferingCreate,
  DefenderForServersGcpOfferingCreate,
  DefenderForDatabasesGcpOfferingCreate,
  DefenderForContainersGcpOfferingCreate,
  CspmMonitorGithubOfferingCreate,
  CspmMonitorAzureDevOpsOfferingCreate,
  DefenderCspmAwsOfferingCreate,
  DefenderCspmGcpOfferingCreate,
  CspmMonitorGitLabOfferingCreate,
  CspmMonitorDockerHubOfferingCreate,
  DefenderForContainersDockerHubOfferingCreate,
  DefenderCspmDockerHubOfferingCreate,
  CspmMonitorJFrogOfferingCreate,
  DefenderForContainersJFrogOfferingCreate,
  DefenderCspmJFrogOfferingCreate,
  z.object({
    "offeringType": z.string().nullish(),
  }),
]);

const AwsOrganizationalDataMasterCreate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Organization"),
  "stacksetName": z.string().nullish(),
  "excludedAccountIds": z.array(z.string()).nullish(),
});

const AwsOrganizationalDataMemberCreate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Member"),
  "parentHierarchyId": z.string().nullish(),
});

const AwsOrganizationalDataCreate: z.ZodType = z.union([
  AwsOrganizationalDataMasterCreate,
  AwsOrganizationalDataMemberCreate,
  z.object({
    "organizationMembershipType": z.string().nullish(),
  }),
]);

const AwsEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("AwsAccount"),
  "organizationalData": AwsOrganizationalDataCreate.nullish(),
  "regions": z.array(z.string()).nullish(),
  "scanInterval": z.number().int().nullish(),
});

const GcpOrganizationalDataOrganizationCreate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Organization"),
  "excludedProjectNumbers": z.array(z.string()).nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
  "workloadIdentityProviderId": z.string().nullish(),
});

const GcpOrganizationalDataMemberCreate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Member"),
  "parentHierarchyId": z.string().nullish(),
  "managementProjectNumber": z.string().nullish(),
});

const GcpOrganizationalDataCreate: z.ZodType = z.union([
  GcpOrganizationalDataOrganizationCreate,
  GcpOrganizationalDataMemberCreate,
  z.object({
    "organizationMembershipType": z.string().nullish(),
  }),
]);

const GcpProjectDetailsCreate: z.ZodType = z.object({
  "projectNumber": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const GcpProjectEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("GcpProject"),
  "organizationalData": GcpOrganizationalDataCreate.nullish(),
  "projectDetails": GcpProjectDetailsCreate.nullish(),
  "scanInterval": z.number().int().nullish(),
});

const GithubScopeEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("GithubScope"),
});

const AzureDevOpsScopeEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("AzureDevOpsScope"),
});

const GitlabScopeEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("GitlabScope"),
});

const AccessTokenAuthenticationCreate: z.ZodType = z.object({
  "authenticationType": z.literal("AccessToken"),
  "username": z.string().nullish(),
  "accessToken": z.string().nullish(),
});

const AuthenticationCreate: z.ZodType = z.union([
  AccessTokenAuthenticationCreate,
  z.object({
    "authenticationType": z.string().nullish(),
  }),
]);

const DockerHubEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("DockerHubOrganization"),
  "authentication": AuthenticationCreate.nullish(),
  "scanInterval": z.number().int().nullish(),
});

const JFrogEnvironmentDataCreate: z.ZodType = z.object({
  "environmentType": z.literal("JFrogArtifactory"),
  "scanInterval": z.number().int().nullish(),
});

const EnvironmentDataCreate: z.ZodType = z.union([
  AwsEnvironmentDataCreate,
  GcpProjectEnvironmentDataCreate,
  GithubScopeEnvironmentDataCreate,
  AzureDevOpsScopeEnvironmentDataCreate,
  GitlabScopeEnvironmentDataCreate,
  DockerHubEnvironmentDataCreate,
  JFrogEnvironmentDataCreate,
  z.object({
    "environmentType": z.string().nullish(),
  }),
]);

const SecurityConnectorPropertiesCreate: z.ZodType = z.object({
  "hierarchyIdentifier": z.string().nullish(),
  "environmentName": z.string().nullish(),
  "offerings": z.array(CloudOfferingCreate).nullish(),
  "environmentData": EnvironmentDataCreate.nullish(),
});

const CspmMonitorAwsOfferingNativeCloudConnectionUpdate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const CspmMonitorAwsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorAws"),
  "nativeCloudConnection": CspmMonitorAwsOfferingNativeCloudConnectionUpdate
    .nullish(),
});

const DefenderForContainersAwsOfferingKubernetesServiceUpdate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingKubernetesDataCollectionUpdate:
  z.ZodType = z.object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingCloudWatchToKinesisUpdate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForContainersAwsOfferingKinesisToS3Update: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForContainersAwsOfferingMdcContainersImageAssessmentUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderForContainersAwsOfferingMdcContainersAgentlessDiscoveryK8SUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const VmScannersBaseConfigurationUpdate: z.ZodType = z.object({
  "scanningMode": z.string().nullish(),
  "exclusionTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const DefenderForContainersAwsOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForContainersAwsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersAws"),
  "kubernetesService": DefenderForContainersAwsOfferingKubernetesServiceUpdate
    .nullish(),
  "kubernetesDataCollection":
    DefenderForContainersAwsOfferingKubernetesDataCollectionUpdate.nullish(),
  "cloudWatchToKinesis":
    DefenderForContainersAwsOfferingCloudWatchToKinesisUpdate.nullish(),
  "kinesisToS3": DefenderForContainersAwsOfferingKinesisToS3Update.nullish(),
  "installationMethod": z.string().nullish(),
  "securityGatingEnabled": z.boolean().nullish(),
  "containerAntiMalwareEnabled": z.boolean().nullish(),
  "enableAuditLogsAutoProvisioning": z.boolean().nullish(),
  "enableDefenderAgentAutoProvisioning": z.boolean().nullish(),
  "enablePolicyAgentAutoProvisioning": z.boolean().nullish(),
  "kubeAuditRetentionTime": z.number().int().nullish(),
  "dataCollectionExternalId": z.string().nullish(),
  "mdcContainersImageAssessment":
    DefenderForContainersAwsOfferingMdcContainersImageAssessmentUpdate
      .nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderForContainersAwsOfferingMdcContainersAgentlessDiscoveryK8SUpdate
      .nullish(),
  "vmScanners": DefenderForContainersAwsOfferingVmScannersUpdate.nullish(),
});

const DefenderForServersAwsOfferingDefenderForServersUpdate: z.ZodType = z
  .object({
    "cloudRoleArn": z.string().nullish(),
  });

const ArcAutoProvisioningConfigurationUpdate: z.ZodType = z.object({
  "proxy": z.string().nullish(),
  "privateLinkScope": z.string().nullish(),
});

const DefenderForServersAwsOfferingArcAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationUpdate.nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderForServersAwsOfferingVaAutoProvisioningConfigurationUpdate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
  });

const DefenderForServersAwsOfferingVaAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration":
      DefenderForServersAwsOfferingVaAutoProvisioningConfigurationUpdate
        .nullish(),
  });

const DefenderForServersAwsOfferingMdeAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": z.unknown().nullish(),
  });

const DefenderForServersAwsOfferingSubPlanUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DefenderForServersAwsOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderForServersAwsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForServersAws"),
  "defenderForServers": DefenderForServersAwsOfferingDefenderForServersUpdate
    .nullish(),
  "arcAutoProvisioning": DefenderForServersAwsOfferingArcAutoProvisioningUpdate
    .nullish(),
  "vaAutoProvisioning": DefenderForServersAwsOfferingVaAutoProvisioningUpdate
    .nullish(),
  "mdeAutoProvisioning": DefenderForServersAwsOfferingMdeAutoProvisioningUpdate
    .nullish(),
  "subPlan": DefenderForServersAwsOfferingSubPlanUpdate.nullish(),
  "vmScanners": DefenderForServersAwsOfferingVmScannersUpdate.nullish(),
});

const DefenderFoDatabasesAwsOfferingArcAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationUpdate.nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderFoDatabasesAwsOfferingRdsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderFoDatabasesAwsOfferingDatabasesDspmUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderFoDatabasesAwsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForDatabasesAws"),
  "arcAutoProvisioning": DefenderFoDatabasesAwsOfferingArcAutoProvisioningUpdate
    .nullish(),
  "rds": DefenderFoDatabasesAwsOfferingRdsUpdate.nullish(),
  "databasesDspm": DefenderFoDatabasesAwsOfferingDatabasesDspmUpdate.nullish(),
});

const CspmMonitorGcpOfferingNativeCloudConnectionUpdate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
});

const CspmMonitorGcpOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGcp"),
  "nativeCloudConnection": CspmMonitorGcpOfferingNativeCloudConnectionUpdate
    .nullish(),
});

const DefenderForServersGcpOfferingDefenderForServersUpdate: z.ZodType = z
  .object({
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderForServersGcpOfferingArcAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationUpdate.nullish(),
  });

const DefenderForServersGcpOfferingVaAutoProvisioningConfigurationUpdate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
  });

const DefenderForServersGcpOfferingVaAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration":
      DefenderForServersGcpOfferingVaAutoProvisioningConfigurationUpdate
        .nullish(),
  });

const DefenderForServersGcpOfferingMdeAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": z.unknown().nullish(),
  });

const DefenderForServersGcpOfferingSubPlanUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const DefenderForServersGcpOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
});

const DefenderForServersGcpOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForServersGcp"),
  "defenderForServers": DefenderForServersGcpOfferingDefenderForServersUpdate
    .nullish(),
  "arcAutoProvisioning": DefenderForServersGcpOfferingArcAutoProvisioningUpdate
    .nullish(),
  "vaAutoProvisioning": DefenderForServersGcpOfferingVaAutoProvisioningUpdate
    .nullish(),
  "mdeAutoProvisioning": DefenderForServersGcpOfferingMdeAutoProvisioningUpdate
    .nullish(),
  "subPlan": DefenderForServersGcpOfferingSubPlanUpdate.nullish(),
  "vmScanners": DefenderForServersGcpOfferingVmScannersUpdate.nullish(),
});

const DefenderForDatabasesGcpOfferingArcAutoProvisioningUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "configuration": ArcAutoProvisioningConfigurationUpdate.nullish(),
  });

const DefenderForDatabasesGcpOfferingDefenderForDatabasesArcAutoProvisioningUpdate:
  z.ZodType = z.object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForDatabasesGcpOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForDatabasesGcp"),
  "arcAutoProvisioning":
    DefenderForDatabasesGcpOfferingArcAutoProvisioningUpdate.nullish(),
  "defenderForDatabasesArcAutoProvisioning":
    DefenderForDatabasesGcpOfferingDefenderForDatabasesArcAutoProvisioningUpdate
      .nullish(),
});

const DefenderForContainersGcpOfferingNativeCloudConnectionUpdate: z.ZodType = z
  .object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingDataPipelineNativeCloudConnectionUpdate:
  z.ZodType = z.object({
    "serviceAccountEmailAddress": z.string().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingMdcContainersImageAssessmentUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderForContainersGcpOfferingMdcContainersAgentlessDiscoveryK8SUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderForContainersGcpOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
});

const DefenderForContainersGcpOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersGcp"),
  "nativeCloudConnection":
    DefenderForContainersGcpOfferingNativeCloudConnectionUpdate.nullish(),
  "dataPipelineNativeCloudConnection":
    DefenderForContainersGcpOfferingDataPipelineNativeCloudConnectionUpdate
      .nullish(),
  "enableAuditLogsAutoProvisioning": z.boolean().nullish(),
  "installationMethod": z.string().nullish(),
  "securityGatingEnabled": z.boolean().nullish(),
  "containerAntiMalwareEnabled": z.boolean().nullish(),
  "enableDefenderAgentAutoProvisioning": z.boolean().nullish(),
  "enablePolicyAgentAutoProvisioning": z.boolean().nullish(),
  "mdcContainersImageAssessment":
    DefenderForContainersGcpOfferingMdcContainersImageAssessmentUpdate
      .nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderForContainersGcpOfferingMdcContainersAgentlessDiscoveryK8SUpdate
      .nullish(),
  "vmScanners": DefenderForContainersGcpOfferingVmScannersUpdate.nullish(),
});

const CspmMonitorGithubOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGithub"),
});

const CspmMonitorAzureDevOpsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorAzureDevOps"),
});

const DefenderCspmAwsOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingDataSensitivityDiscoveryUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingDatabasesDspmUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemCiemDiscoveryUpdate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemCiemOidcUpdate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
  "azureActiveDirectoryAppName": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemLogCollectionOidcUpdate: z.ZodType = z.object({
  "cloudRoleArn": z.string().nullish(),
});

const AwsCloudTrailResourceSetUpdate: z.ZodType = z.object({
  "resourceRegion": z.string().nullish(),
  "s3BucketArn": z.string().nullish(),
  "sqsQueueArn": z.string().nullish(),
  "kmsKeyArn": z.string().nullish(),
});

const AwsCloudTrailConfigurationUpdate: z.ZodType = z.object({
  "provisioningType": z.string().nullish(),
  "cloudTrailResourceSets": z.array(AwsCloudTrailResourceSetUpdate).nullish(),
  "resourceNamePrefix": z.string().nullish(),
  "deploymentRegion": z.string().nullish(),
});

const DefenderCspmAwsOfferingCiemUpdate: z.ZodType = z.object({
  "ciemDiscovery": DefenderCspmAwsOfferingCiemCiemDiscoveryUpdate.nullish(),
  "ciemOidc": DefenderCspmAwsOfferingCiemCiemOidcUpdate.nullish(),
  "logCollectionOidc": DefenderCspmAwsOfferingCiemLogCollectionOidcUpdate
    .nullish(),
  "cloudTrailAuditLogIngestion": AwsCloudTrailConfigurationUpdate.nullish(),
});

const DefenderCspmAwsOfferingMdcContainersImageAssessmentUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderCspmAwsOfferingMdcContainersAgentlessDiscoveryK8SUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingServerlessContainersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const DefenderCspmAwsOfferingAgentlessServerlessPostureUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "cloudRoleArn": z.string().nullish(),
  });

const DefenderCspmAwsOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmAws"),
  "vmScanners": DefenderCspmAwsOfferingVmScannersUpdate.nullish(),
  "dataSensitivityDiscovery":
    DefenderCspmAwsOfferingDataSensitivityDiscoveryUpdate.nullish(),
  "databasesDspm": DefenderCspmAwsOfferingDatabasesDspmUpdate.nullish(),
  "ciem": DefenderCspmAwsOfferingCiemUpdate.nullish(),
  "mdcContainersImageAssessment":
    DefenderCspmAwsOfferingMdcContainersImageAssessmentUpdate.nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderCspmAwsOfferingMdcContainersAgentlessDiscoveryK8SUpdate.nullish(),
  "serverlessContainers": DefenderCspmAwsOfferingServerlessContainersUpdate
    .nullish(),
  "agentlessServerlessPosture":
    DefenderCspmAwsOfferingAgentlessServerlessPostureUpdate.nullish(),
});

const DefenderCspmGcpOfferingCiemDiscoveryUpdate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
  "azureActiveDirectoryAppName": z.string().nullish(),
  "enableAuditLogIngestion": z.boolean().nullish(),
});

const DefenderCspmGcpOfferingCiemOidcUpdate: z.ZodType = z.object({
  "workloadIdentityProviderId": z.string().nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
});

const GcpLoggingResourceSetUpdate: z.ZodType = z.object({
  "pubSubSubscriptionName": z.string().nullish(),
});

const GcpAuditLogConfigurationUpdate: z.ZodType = z.object({
  "provisioningType": z.string().nullish(),
  "resourceSets": z.array(GcpLoggingResourceSetUpdate).nullish(),
  "resourceNamePrefix": z.string().nullish(),
});

const DefenderCspmGcpOfferingCiemUpdate: z.ZodType = z.object({
  "ciemOidc": DefenderCspmGcpOfferingCiemOidcUpdate.nullish(),
  "logCollectionOidc": DefenderCspmGcpOfferingCiemOidcUpdate.nullish(),
  "gcpAuditLogIngestion": GcpAuditLogConfigurationUpdate.nullish(),
});

const DefenderCspmGcpOfferingVmScannersUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "configuration": VmScannersBaseConfigurationUpdate.nullish(),
});

const DefenderCspmGcpOfferingDataSensitivityDiscoveryUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderCspmGcpOfferingMdcContainersImageAssessmentUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
    "securityFindingsEnabled": z.boolean().nullish(),
  });

const DefenderCspmGcpOfferingMdcContainersAgentlessDiscoveryK8SUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "workloadIdentityProviderId": z.string().nullish(),
    "serviceAccountEmailAddress": z.string().nullish(),
  });

const DefenderCspmGcpOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmGcp"),
  "ciemDiscovery": DefenderCspmGcpOfferingCiemDiscoveryUpdate.nullish(),
  "ciem": DefenderCspmGcpOfferingCiemUpdate.nullish(),
  "vmScanners": DefenderCspmGcpOfferingVmScannersUpdate.nullish(),
  "dataSensitivityDiscovery":
    DefenderCspmGcpOfferingDataSensitivityDiscoveryUpdate.nullish(),
  "mdcContainersImageAssessment":
    DefenderCspmGcpOfferingMdcContainersImageAssessmentUpdate.nullish(),
  "mdcContainersAgentlessDiscoveryK8s":
    DefenderCspmGcpOfferingMdcContainersAgentlessDiscoveryK8SUpdate.nullish(),
});

const CspmMonitorGitLabOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorGitLab"),
});

const CspmMonitorDockerHubOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorDockerHub"),
});

const DefenderForContainersDockerHubOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersDockerHub"),
});

const DefenderCspmDockerHubOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmDockerHub"),
});

const CspmMonitorJFrogOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("CspmMonitorJFrog"),
});

const DefenderForContainersJFrogOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderForContainersJFrog"),
});

const DefenderCspmJFrogOfferingMdcContainersImageAssessmentUpdate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const DefenderCspmJFrogOfferingUpdate: z.ZodType = z.object({
  "offeringType": z.literal("DefenderCspmJFrog"),
  "mdcContainersImageAssessment":
    DefenderCspmJFrogOfferingMdcContainersImageAssessmentUpdate.nullish(),
});

const CloudOfferingUpdate: z.ZodType = z.union([
  CspmMonitorAwsOfferingUpdate,
  DefenderForContainersAwsOfferingUpdate,
  DefenderForServersAwsOfferingUpdate,
  DefenderFoDatabasesAwsOfferingUpdate,
  CspmMonitorGcpOfferingUpdate,
  DefenderForServersGcpOfferingUpdate,
  DefenderForDatabasesGcpOfferingUpdate,
  DefenderForContainersGcpOfferingUpdate,
  CspmMonitorGithubOfferingUpdate,
  CspmMonitorAzureDevOpsOfferingUpdate,
  DefenderCspmAwsOfferingUpdate,
  DefenderCspmGcpOfferingUpdate,
  CspmMonitorGitLabOfferingUpdate,
  CspmMonitorDockerHubOfferingUpdate,
  DefenderForContainersDockerHubOfferingUpdate,
  DefenderCspmDockerHubOfferingUpdate,
  CspmMonitorJFrogOfferingUpdate,
  DefenderForContainersJFrogOfferingUpdate,
  DefenderCspmJFrogOfferingUpdate,
  z.object({
    "offeringType": z.string().nullish(),
  }),
]);

const AwsOrganizationalDataMasterUpdate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Organization"),
  "stacksetName": z.string().nullish(),
  "excludedAccountIds": z.array(z.string()).nullish(),
});

const AwsOrganizationalDataMemberUpdate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Member"),
  "parentHierarchyId": z.string().nullish(),
});

const AwsOrganizationalDataUpdate: z.ZodType = z.union([
  AwsOrganizationalDataMasterUpdate,
  AwsOrganizationalDataMemberUpdate,
  z.object({
    "organizationMembershipType": z.string().nullish(),
  }),
]);

const AwsEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("AwsAccount"),
  "organizationalData": AwsOrganizationalDataUpdate.nullish(),
  "regions": z.array(z.string()).nullish(),
  "scanInterval": z.number().int().nullish(),
});

const GcpOrganizationalDataOrganizationUpdate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Organization"),
  "excludedProjectNumbers": z.array(z.string()).nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
  "workloadIdentityProviderId": z.string().nullish(),
});

const GcpOrganizationalDataMemberUpdate: z.ZodType = z.object({
  "organizationMembershipType": z.literal("Member"),
  "parentHierarchyId": z.string().nullish(),
  "managementProjectNumber": z.string().nullish(),
});

const GcpOrganizationalDataUpdate: z.ZodType = z.union([
  GcpOrganizationalDataOrganizationUpdate,
  GcpOrganizationalDataMemberUpdate,
  z.object({
    "organizationMembershipType": z.string().nullish(),
  }),
]);

const GcpProjectDetailsUpdate: z.ZodType = z.object({
  "projectNumber": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const GcpProjectEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("GcpProject"),
  "organizationalData": GcpOrganizationalDataUpdate.nullish(),
  "projectDetails": GcpProjectDetailsUpdate.nullish(),
  "scanInterval": z.number().int().nullish(),
});

const GithubScopeEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("GithubScope"),
});

const AzureDevOpsScopeEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("AzureDevOpsScope"),
});

const GitlabScopeEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("GitlabScope"),
});

const AccessTokenAuthenticationUpdate: z.ZodType = z.object({
  "authenticationType": z.literal("AccessToken"),
  "username": z.string().nullish(),
  "accessToken": z.string().nullish(),
});

const AuthenticationUpdate: z.ZodType = z.union([
  AccessTokenAuthenticationUpdate,
  z.object({
    "authenticationType": z.string().nullish(),
  }),
]);

const DockerHubEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("DockerHubOrganization"),
  "authentication": AuthenticationUpdate.nullish(),
  "scanInterval": z.number().int().nullish(),
});

const JFrogEnvironmentDataUpdate: z.ZodType = z.object({
  "environmentType": z.literal("JFrogArtifactory"),
  "scanInterval": z.number().int().nullish(),
});

const EnvironmentDataUpdate: z.ZodType = z.union([
  AwsEnvironmentDataUpdate,
  GcpProjectEnvironmentDataUpdate,
  GithubScopeEnvironmentDataUpdate,
  AzureDevOpsScopeEnvironmentDataUpdate,
  GitlabScopeEnvironmentDataUpdate,
  DockerHubEnvironmentDataUpdate,
  JFrogEnvironmentDataUpdate,
  z.object({
    "environmentType": z.string().nullish(),
  }),
]);

const SecurityConnectorPropertiesUpdate: z.ZodType = z.object({
  "hierarchyIdentifier": z.string().nullish(),
  "environmentName": z.string().nullish(),
  "offerings": z.array(CloudOfferingUpdate).nullish(),
  "environmentData": EnvironmentDataUpdate.nullish(),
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

const CloudOffering = z.looseObject({
  "offeringType": z.string().describe("The type of the security offering.")
    .nullish(),
  "description": z.string().describe("The offering description.").nullish(),
});

const EnvironmentData = z.looseObject({
  "environmentType": z.string().describe("The type of the environment data.")
    .nullish(),
});

const SecurityConnectorProperties = z.looseObject({
  "hierarchyIdentifier": z.string().describe(
    "The multi cloud resource identifier (account id in case of AWS connector, project number in case of GCP connector).",
  ).nullish(),
  "hierarchyIdentifierTrialEndDate": z.string().describe(
    "The date on which the trial period will end, if applicable. Trial period exists for 30 days after upgrading to payed offerings.",
  ).nullish(),
  "environmentName": z.string().describe(
    "The multi cloud resource's cloud name.",
  ).nullish(),
  "offerings": z.array(CloudOffering).describe(
    "A collection of offerings for the security connector.",
  ).nullish(),
  "environmentData": EnvironmentData.describe(
    "The security connector environment data.",
  ).nullish(),
});

const SecurityConnector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The security connector name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SecurityConnectorProperties.describe("Security connector data")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SecurityConnectorPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SecurityConnectorPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the security-connector (path parameter securityConnectorName).",
  ).optional(),
  "properties": SecurityConnectorPropertiesInput.describe(
    "Security connector data",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "etag": z.string().describe(
    "Entity tag is used for comparing two or more entities from the same requested resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/securityConnectors. Registered at `@swamp/azure/security/security-connector`. */
export const model = {
  type: "@swamp/azure/security/security-connector",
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
        "Microsoft.Security/securityConnectors as last read from Azure",
      schema: SecurityConnector,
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
      description: "A security-connector found by list, named from its ARM ID",
      schema: SecurityConnector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the security-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves details of a specific security connector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a security connector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a security connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List security-connector resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
  },
};
