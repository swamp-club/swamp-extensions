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

// Auto-generated extension model for @swamp/aws/odb/autonomous-database
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ODB AutonomousDatabase (AWS::ODB::AutonomousDatabase).
 *
 * Wraps the CloudFormation resource type as a swamp model so create,
 * get, update, delete, sync, and list can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const DatabaseCloneConfigurationSchema = z.object({
  SourceAutonomousDatabaseId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the source Autonomous Database to clone from."),
  CloneType: z.enum(["FULL", "METADATA", "PARTIAL"]).describe(
    "The type of clone to create.",
  ),
});

const RestoreFromBackupConfigurationSchema = z.object({
  AutonomousDatabaseBackupId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe(
    "The ID or ARN of the Autonomous Database backup to restore from.",
  ),
  CloneType: z.enum(["FULL", "METADATA", "PARTIAL"]).describe(
    "The type of clone to create.",
  ),
  CloneTableSpaceList: z.array(z.number().int()).describe(
    "The list of tablespace numbers to clone.",
  ).optional(),
});

const PointInTimeRestoreConfigurationSchema = z.object({
  SourceAutonomousDatabaseId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the source Autonomous Database."),
  CloneType: z.enum(["FULL", "METADATA", "PARTIAL"]).describe(
    "The type of clone to create.",
  ),
  Timestamp: z.string().describe(
    "The point in time to which the Autonomous Database is restored.",
  ).optional(),
  UseLatestAvailableBackupTimestamp: z.boolean().describe(
    "Indicates whether to restore to the latest available backup timestamp.",
  ).optional(),
  CloneTableSpaceList: z.array(z.number().int()).describe(
    "The list of tablespace numbers to clone.",
  ).optional(),
});

const CrossRegionDataGuardConfigurationSchema = z.object({
  SourceAutonomousDatabaseArn: z.string().min(20).max(2048).describe(
    "The ARN of the source Autonomous Database.",
  ),
});

const CrossRegionDisasterRecoveryConfigurationSchema = z.object({
  SourceAutonomousDatabaseArn: z.string().min(20).max(2048).describe(
    "The ARN of the source Autonomous Database.",
  ),
  RemoteDisasterRecoveryType: z.enum(["ADG", "BACKUP_BASED"]).describe(
    "The type of disaster recovery.",
  ),
  IsReplicateAutomaticBackups: z.boolean().describe(
    "Indicates whether automatic backups are replicated to the peer.",
  ).optional(),
});

const CloneToRefreshableConfigurationSchema = z.object({
  SourceAutonomousDatabaseId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the source Autonomous Database."),
  RefreshableMode: z.enum(["AUTOMATIC", "MANUAL"]).describe(
    "The refresh mode of the clone.",
  ).optional(),
  AutoRefreshFrequencyInSeconds: z.number().int().min(3600).max(604800)
    .describe("The frequency of automatic refresh, in seconds.").optional(),
  AutoRefreshPointLagInSeconds: z.number().int().min(0).max(604800).describe(
    "The maximum lag for automatic refresh, in seconds.",
  ).optional(),
  TimeOfAutoRefreshStart: z.string().describe(
    "The time at which automatic refresh starts.",
  ).optional(),
  OpenMode: z.enum(["READ_ONLY", "READ_WRITE"]).describe(
    "The open mode of the clone.",
  ).optional(),
  CloneType: z.enum(["FULL", "METADATA", "PARTIAL"]).describe(
    "The type of clone to create.",
  ).optional(),
});

const AwsEncryptionKeyConfigurationSchema = z.object({
  IamRoleArn: z.string().min(20).max(2048).regex(
    new RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{12}:role/.+$",
    ),
  ).describe("The ARN of the IAM role that grants access to the AWS KMS key.")
    .optional(),
  ExternalIdType: z.enum(["database_ocid", "compartment_ocid", "tenant_ocid"])
    .describe("The type of external ID used for the role assumption.")
    .optional(),
  KmsKeyId: z.string().min(1).max(2048).regex(new RegExp("^[a-zA-Z0-9_:./-]+$"))
    .describe("The ID or ARN of the AWS KMS key.").optional(),
});

const CustomerContactSchema = z.object({
  Email: z.string().min(1).max(320).describe(
    "The email address of the contact.",
  ).optional(),
});

const ScheduledOperationDetailsSchema = z.object({
  DayOfWeek: z.enum([
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
  ]).describe("The day of the week for the scheduled operation."),
  ScheduledStartTime: z.string().describe(
    "The scheduled start time, in hh:mm format.",
  ).optional(),
  ScheduledStopTime: z.string().describe(
    "The scheduled stop time, in hh:mm format.",
  ).optional(),
});

const DatabaseToolSchema = z.object({
  IsEnabled: z.boolean().describe("Indicates whether the tool is enabled.")
    .optional(),
  Name: z.string().describe("The name of the database tool.").optional(),
  ComputeCount: z.number().describe("The compute count for the tool.")
    .optional(),
  MaxIdleTimeInMinutes: z.number().int().describe(
    "The maximum idle time, in minutes.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

const DatabaseCloneConfigurationStateSchema = z.object({
  SourceAutonomousDatabaseId: z.string(),
  CloneType: z.string(),
}).partial();

const RestoreFromBackupConfigurationStateSchema = z.object({
  AutonomousDatabaseBackupId: z.string(),
  CloneType: z.string(),
  CloneTableSpaceList: z.array(z.number()),
}).partial();

const PointInTimeRestoreConfigurationStateSchema = z.object({
  SourceAutonomousDatabaseId: z.string(),
  CloneType: z.string(),
  Timestamp: z.string(),
  UseLatestAvailableBackupTimestamp: z.boolean(),
  CloneTableSpaceList: z.array(z.number()),
}).partial();

const CrossRegionDataGuardConfigurationStateSchema = z.object({
  SourceAutonomousDatabaseArn: z.string(),
}).partial();

const CrossRegionDisasterRecoveryConfigurationStateSchema = z.object({
  SourceAutonomousDatabaseArn: z.string(),
  RemoteDisasterRecoveryType: z.string(),
  IsReplicateAutomaticBackups: z.boolean(),
}).partial();

const CloneToRefreshableConfigurationStateSchema = z.object({
  SourceAutonomousDatabaseId: z.string(),
  RefreshableMode: z.string(),
  AutoRefreshFrequencyInSeconds: z.number(),
  AutoRefreshPointLagInSeconds: z.number(),
  TimeOfAutoRefreshStart: z.string(),
  OpenMode: z.string(),
  CloneType: z.string(),
}).partial();

const AwsEncryptionKeyConfigurationStateSchema = z.object({
  IamRoleArn: z.string(),
  ExternalIdType: z.string(),
  KmsKeyId: z.string(),
}).partial();

const CustomerContactStateSchema = z.object({
  Email: z.string(),
}).partial();

const ScheduledOperationDetailsStateSchema = z.object({
  DayOfWeek: z.string(),
  ScheduledStartTime: z.string(),
  ScheduledStopTime: z.string(),
}).partial();

const DatabaseToolStateSchema = z.object({
  IsEnabled: z.boolean(),
  Name: z.string(),
  ComputeCount: z.number(),
  MaxIdleTimeInMinutes: z.number(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessKeyId: z.string().meta({ sensitive: true }).describe(
    "AWS access key ID; overrides AWS_ACCESS_KEY_ID environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).describe(
    "AWS secret access key; overrides AWS_SECRET_ACCESS_KEY environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  sessionToken: z.string().meta({ sensitive: true }).describe(
    "AWS session token for temporary credentials; overrides AWS_SESSION_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  region: z.string().describe(
    "AWS region; overrides AWS_REGION / AWS_DEFAULT_REGION environment variables and ~/.aws/config profile region. Defaults to us-east-1.",
  ).optional(),
  Source: z.enum([
    "NONE",
    "DATABASE",
    "BACKUP_FROM_ID",
    "BACKUP_FROM_TIMESTAMP",
    "CROSS_REGION_DATAGUARD",
    "CROSS_REGION_DISASTER_RECOVERY",
    "CLONE_TO_REFRESHABLE",
  ]).describe(
    "The source from which to create the Autonomous Database. NONE creates an empty database.",
  ).optional(),
  SourceConfiguration: z.object({
    DatabaseClone: DatabaseCloneConfigurationSchema.describe(
      "Configuration for cloning an existing Autonomous Database.",
    ).optional(),
    RestoreFromBackup: RestoreFromBackupConfigurationSchema.describe(
      "Configuration for creating an Autonomous Database from a backup.",
    ).optional(),
    PointInTimeRestore: PointInTimeRestoreConfigurationSchema.describe(
      "Configuration for creating an Autonomous Database from a point in time.",
    ).optional(),
    CrossRegionDataGuard: CrossRegionDataGuardConfigurationSchema.describe(
      "Configuration for creating a cross-Region Autonomous Data Guard standby.",
    ).optional(),
    CrossRegionDisasterRecovery: CrossRegionDisasterRecoveryConfigurationSchema
      .describe(
        "Configuration for creating a cross-Region disaster recovery peer.",
      ).optional(),
    CloneToRefreshable: CloneToRefreshableConfigurationSchema.describe(
      "Configuration for creating a refreshable clone.",
    ).optional(),
  }).describe("The configuration for the source specified by Source.")
    .optional(),
  OdbNetworkId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the ODB network for the Autonomous Database.")
    .optional(),
  CharacterSet: z.string().min(1).max(255).describe(
    "The character set for the Autonomous Database.",
  ).optional(),
  NcharacterSet: z.string().min(1).max(255).describe(
    "The national character set for the Autonomous Database.",
  ).optional(),
  EncryptionKeyProvider: z.enum(["ORACLE_MANAGED", "AWS_KMS"]).describe(
    "The provider of the encryption key for the Autonomous Database.",
  ).optional(),
  EncryptionKeyConfiguration: z.object({
    AwsEncryptionKey: AwsEncryptionKeyConfigurationSchema.describe(
      "The AWS KMS encryption key configuration.",
    ).optional(),
  }).describe(
    "The customer-managed encryption key configuration. Required when EncryptionKeyProvider is AWS_KMS.",
  ).optional(),
  DisplayName: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$"),
  ).describe("The user-friendly name for the Autonomous Database.").optional(),
  DbName: z.string().min(1).max(30).describe("The database name.").optional(),
  AdminPasswordSource: z.enum(["CUSTOMER_MANAGED_AWS_SECRET"]).describe(
    "The source of the ADMIN password. Only passwords stored in AWS Secrets Manager are supported through CloudFormation.",
  ).optional(),
  AdminPasswordSourceConfiguration: z.object({
    SecretArn: z.string().min(1).max(2048).describe(
      "The ARN of the AWS Secrets Manager secret that contains the ADMIN password.",
    ),
    IamRoleArn: z.string().min(20).max(2048).regex(
      new RegExp(
        "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{12}:role/.+$",
      ),
    ).describe("The ARN of the IAM role that grants access to the secret.")
      .optional(),
    ExternalIdType: z.enum(["database_ocid", "compartment_ocid", "tenant_ocid"])
      .describe("The type of external ID used for the role assumption.")
      .optional(),
  }).describe("The AWS Secrets Manager configuration for the ADMIN password.")
    .optional(),
  ComputeCount: z.number().min(0.1).max(512).describe(
    "The compute amount (ECPUs) available to the database.",
  ).optional(),
  CpuCoreCount: z.number().int().min(1).max(128).describe(
    "The number of CPU cores (OCPUs) available to the database.",
  ).optional(),
  DataStorageSizeInTBs: z.number().int().min(1).max(384).describe(
    "The quantity of data in the database, in terabytes.",
  ).optional(),
  DataStorageSizeInGBs: z.number().int().min(20).max(393216).describe(
    "The quantity of data in the database, in gigabytes.",
  ).optional(),
  DbWorkload: z.enum(["OLTP", "AJD", "APEX", "LH"]).describe(
    "The Autonomous Database workload type.",
  ).optional(),
  DbVersion: z.string().min(1).max(255).describe(
    "A valid Oracle Database version for Autonomous Database.",
  ).optional(),
  DatabaseEdition: z.enum(["STANDARD_EDITION", "ENTERPRISE_EDITION"]).describe(
    "The Oracle Database edition that applies to the Autonomous Database.",
  ).optional(),
  LicenseModel: z.enum(["BRING_YOUR_OWN_LICENSE", "LICENSE_INCLUDED"]).describe(
    "The Oracle license model that applies to the Autonomous Database.",
  ).optional(),
  ByolComputeCountLimit: z.number().min(2).describe(
    "The maximum compute count that can be used with a bring-your-own-license model.",
  ).optional(),
  IsAutoScalingEnabled: z.boolean().describe(
    "Indicates whether compute auto scaling is enabled.",
  ).optional(),
  IsAutoScalingForStorageEnabled: z.boolean().describe(
    "Indicates whether storage auto scaling is enabled.",
  ).optional(),
  IsMtlsConnectionRequired: z.boolean().describe(
    "Indicates whether the Autonomous Database requires mTLS connections.",
  ).optional(),
  IsLocalDataGuardEnabled: z.boolean().describe(
    "Indicates whether local Autonomous Data Guard is enabled.",
  ).optional(),
  LocalAdgAutoFailoverMaxDataLossLimit: z.number().int().min(0).max(3600)
    .describe(
      "The maximum data loss limit, in seconds, for local Autonomous Data Guard automatic failover.",
    ).optional(),
  IsBackupRetentionLocked: z.boolean().describe(
    "Indicates whether the backup retention period is locked.",
  ).optional(),
  BackupRetentionPeriodInDays: z.number().int().min(1).max(60).describe(
    "The retention period for automatic backups, in days.",
  ).optional(),
  LongTermBackupSchedule: z.object({
    IsDisabled: z.boolean().describe(
      "Indicates whether the long-term backup schedule is disabled.",
    ).optional(),
    RepeatCadence: z.enum(["ONE_TIME", "WEEKLY", "MONTHLY", "YEARLY"]).describe(
      "The repeat cadence of the long-term backup schedule.",
    ).optional(),
    RetentionPeriodInDays: z.number().int().min(90).max(3650).describe(
      "The retention period, in days, for long-term backups.",
    ).optional(),
    TimeOfBackup: z.string().describe("The time of the backup.").optional(),
  }).describe("The long-term backup schedule for the Autonomous Database.")
    .optional(),
  AutonomousMaintenanceScheduleType: z.enum(["EARLY", "REGULAR"]).describe(
    "The maintenance schedule type.",
  ).optional(),
  CustomerContactsToSendToOCI: z.array(CustomerContactSchema).describe(
    "The contacts that receive maintenance notifications from Oracle.",
  ).optional(),
  PrivateEndpointIp: z.string().describe(
    "The private endpoint IP address for the Autonomous Database.",
  ).optional(),
  PrivateEndpointLabel: z.string().describe(
    "The private endpoint label for the Autonomous Database.",
  ).optional(),
  ResourcePoolLeaderId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the elastic resource pool leader.").optional(),
  ResourcePoolSummary: z.object({
    IsDisabled: z.boolean().describe(
      "Indicates whether the resource pool is disabled.",
    ).optional(),
    PoolSize: z.number().int().describe("The size of the resource pool.")
      .optional(),
  }).describe(
    "The elastic resource pool configuration, when this database is a resource pool leader.",
  ).optional(),
  ScheduledOperations: z.array(ScheduledOperationDetailsSchema).describe(
    "The scheduled start and stop times for the Autonomous Database.",
  ).optional(),
  AllowlistedIps: z.array(z.string()).describe(
    "The client IP access control list (ACL).",
  ).optional(),
  StandbyAllowlistedIps: z.array(z.string()).describe(
    "The client IP access control list for the standby database.",
  ).optional(),
  StandbyAllowlistedIpsSource: z.enum(["PRIMARY", "SEPARATE", "NOT_APPLICABLE"])
    .describe("The source of the standby access control list.").optional(),
  DbToolsDetails: z.array(DatabaseToolSchema).describe(
    "The database tools configuration.",
  ).optional(),
  OpenMode: z.enum(["READ_ONLY", "READ_WRITE"]).describe(
    "The open mode of the Autonomous Database.",
  ).optional(),
  PermissionLevel: z.enum(["RESTRICTED", "UNRESTRICTED"]).describe(
    "The permission level of the Autonomous Database.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The list of resource tags applied to the Autonomous Database.",
  ).optional(),
  ConnectionStringDetails: z.object({
    Dedicated: z.string().describe("The dedicated connection string.")
      .optional(),
    High: z.string().describe("The high connection string.").optional(),
    Medium: z.string().describe("The medium connection string.").optional(),
    Low: z.string().describe("The low connection string.").optional(),
  }).describe("The connection strings for the Autonomous Database.").optional(),
  ConnectionUrls: z.object({
    ApexUrl: z.string().describe("The Oracle Application Express (APEX) URL.")
      .optional(),
    GraphStudioUrl: z.string().describe("The Graph Studio URL.").optional(),
    MachineLearningNotebookUrl: z.string().describe(
      "The Machine Learning Notebook URL.",
    ).optional(),
    MongoDbUrl: z.string().describe("The MongoDB API URL.").optional(),
    OrdsUrl: z.string().describe("The Oracle REST Data Services (ORDS) URL.")
      .optional(),
    SqlDevWebUrl: z.string().describe("The SQL Developer Web URL.").optional(),
  }).describe("The connection URLs for the Autonomous Database.").optional(),
  ApexDetails: z.object({
    ApexVersion: z.string().describe("The Oracle APEX version.").optional(),
    OrdsVersion: z.string().describe(
      "The Oracle REST Data Services (ORDS) version.",
    ).optional(),
  }).describe("Oracle APEX Application Development details.").optional(),
  StandbyDb: z.object({
    LagTimeInSeconds: z.number().int().describe("The lag time, in seconds.")
      .optional(),
    Status: z.enum([
      "AVAILABLE",
      "FAILED",
      "PROVISIONING",
      "TERMINATED",
      "TERMINATING",
      "UPDATING",
      "MAINTENANCE_IN_PROGRESS",
      "STOPPING",
      "STOPPED",
      "STARTING",
      "UNAVAILABLE",
      "RESTORE_IN_PROGRESS",
      "RESTORE_FAILED",
      "BACKUP_IN_PROGRESS",
      "SCALE_IN_PROGRESS",
      "AVAILABLE_NEEDS_ATTENTION",
      "RESTARTING",
      "RECREATING",
      "ROLE_CHANGE_IN_PROGRESS",
      "UPGRADING",
      "INACCESSIBLE",
      "STANDBY",
    ]).describe("The current status of the standby database.").optional(),
    StatusReason: z.string().describe(
      "Additional information about the status.",
    ).optional(),
  }).describe("Summary information about the standby database.").optional(),
  RemoteDisasterRecoveryConfiguration: z.object({
    DisasterRecoveryType: z.enum(["ADG", "BACKUP_BASED"]).describe(
      "The type of disaster recovery.",
    ).optional(),
    IsReplicateAutomaticBackups: z.boolean().describe(
      "Indicates whether automatic backups are replicated.",
    ).optional(),
    IsSnapshotStandby: z.boolean().describe(
      "Indicates whether the standby is a snapshot standby.",
    ).optional(),
  }).describe("The remote disaster recovery configuration.").optional(),
});

const StateSchema = z.object({
  AutonomousDatabaseArn: z.string(),
  AutonomousDatabaseId: z.string().optional(),
  Source: z.string().optional(),
  SourceConfiguration: z.object({
    DatabaseClone: DatabaseCloneConfigurationStateSchema,
    RestoreFromBackup: RestoreFromBackupConfigurationStateSchema,
    PointInTimeRestore: PointInTimeRestoreConfigurationStateSchema,
    CrossRegionDataGuard: CrossRegionDataGuardConfigurationStateSchema,
    CrossRegionDisasterRecovery:
      CrossRegionDisasterRecoveryConfigurationStateSchema,
    CloneToRefreshable: CloneToRefreshableConfigurationStateSchema,
  }).partial().optional(),
  OdbNetworkId: z.string().optional(),
  CharacterSet: z.string().optional(),
  NcharacterSet: z.string().optional(),
  EncryptionKeyProvider: z.string().optional(),
  EncryptionKeyConfiguration: z.object({
    AwsEncryptionKey: AwsEncryptionKeyConfigurationStateSchema,
  }).partial().optional(),
  DisplayName: z.string().optional(),
  DbName: z.string().optional(),
  AdminPasswordSource: z.string().optional(),
  AdminPasswordSourceConfiguration: z.object({
    SecretArn: z.string(),
    IamRoleArn: z.string(),
    ExternalIdType: z.string(),
  }).partial().optional(),
  ComputeCount: z.number().optional(),
  CpuCoreCount: z.number().optional(),
  DataStorageSizeInTBs: z.number().optional(),
  DataStorageSizeInGBs: z.number().optional(),
  DbWorkload: z.string().optional(),
  DbVersion: z.string().optional(),
  DatabaseEdition: z.string().optional(),
  LicenseModel: z.string().optional(),
  ByolComputeCountLimit: z.number().optional(),
  IsAutoScalingEnabled: z.boolean().optional(),
  IsAutoScalingForStorageEnabled: z.boolean().optional(),
  IsMtlsConnectionRequired: z.boolean().optional(),
  IsLocalDataGuardEnabled: z.boolean().optional(),
  LocalAdgAutoFailoverMaxDataLossLimit: z.number().optional(),
  IsBackupRetentionLocked: z.boolean().optional(),
  BackupRetentionPeriodInDays: z.number().optional(),
  LongTermBackupSchedule: z.object({
    IsDisabled: z.boolean(),
    RepeatCadence: z.string(),
    RetentionPeriodInDays: z.number(),
    TimeOfBackup: z.string(),
  }).partial().optional(),
  AutonomousMaintenanceScheduleType: z.string().optional(),
  CustomerContactsToSendToOCI: z.array(CustomerContactStateSchema).optional(),
  PrivateEndpointIp: z.string().optional(),
  PrivateEndpointLabel: z.string().optional(),
  ResourcePoolLeaderId: z.string().optional(),
  ResourcePoolSummary: z.object({
    IsDisabled: z.boolean(),
    PoolSize: z.number(),
  }).partial().optional(),
  ScheduledOperations: z.array(ScheduledOperationDetailsStateSchema).optional(),
  AllowlistedIps: z.array(z.string()).optional(),
  StandbyAllowlistedIps: z.array(z.string()).optional(),
  StandbyAllowlistedIpsSource: z.string().optional(),
  DbToolsDetails: z.array(DatabaseToolStateSchema).optional(),
  OpenMode: z.string().optional(),
  PermissionLevel: z.string().optional(),
  IsRefreshableClone: z.boolean().optional(),
  RefreshableMode: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  Status: z.string().optional(),
  StatusReason: z.string().optional(),
  DatabaseType: z.string().optional(),
  OciResourceAnchorName: z.string().optional(),
  Ocid: z.string().optional(),
  OciUrl: z.string().optional(),
  PercentProgress: z.number().optional(),
  ComputeModel: z.string().optional(),
  ConnectionStringDetails: z.object({
    Dedicated: z.string(),
    High: z.string(),
    Medium: z.string(),
    Low: z.string(),
  }).partial().optional(),
  ConnectionUrls: z.object({
    ApexUrl: z.string(),
    GraphStudioUrl: z.string(),
    MachineLearningNotebookUrl: z.string(),
    MongoDbUrl: z.string(),
    OrdsUrl: z.string(),
    SqlDevWebUrl: z.string(),
  }).partial().optional(),
  ApexDetails: z.object({
    ApexVersion: z.string(),
    OrdsVersion: z.string(),
  }).partial().optional(),
  StandbyDb: z.object({
    LagTimeInSeconds: z.number(),
    Status: z.string(),
    StatusReason: z.string(),
  }).partial().optional(),
  RemoteDisasterRecoveryConfiguration: z.object({
    DisasterRecoveryType: z.string(),
    IsReplicateAutomaticBackups: z.boolean(),
    IsSnapshotStandby: z.boolean(),
  }).partial().optional(),
  ServiceConsoleUrl: z.string().optional(),
  AvailabilityZone: z.string().optional(),
  AvailabilityZoneId: z.string().optional(),
  NetServicesArchitecture: z.string().optional(),
  PrivateEndpoint: z.string().optional(),
  MemoryPerOracleComputeUnitInGBs: z.number().optional(),
  UsedDataStorageSizeInTBs: z.number().optional(),
  UsedDataStorageSizeInGBs: z.number().optional(),
  ActualUsedDataStorageSizeInTBs: z.number().optional(),
  AllocatedStorageSizeInTBs: z.number().optional(),
  InMemoryAreaInGBs: z.number().optional(),
  IsRemoteDataGuardEnabled: z.boolean().optional(),
  LocalDisasterRecoveryType: z.string().optional(),
  Role: z.string().optional(),
  PeerDbIds: z.array(z.string()).optional(),
  FailedDataRecoveryInSeconds: z.number().optional(),
  RefreshableStatus: z.string().optional(),
  DataSafeStatus: z.string().optional(),
  DatabaseManagementStatus: z.string().optional(),
  OperationsInsightsStatus: z.string().optional(),
  TotalBackupStorageSizeInGBs: z.number().optional(),
  OdbNetworkArn: z.string().optional(),
  CreatedAt: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Source: z.enum([
    "NONE",
    "DATABASE",
    "BACKUP_FROM_ID",
    "BACKUP_FROM_TIMESTAMP",
    "CROSS_REGION_DATAGUARD",
    "CROSS_REGION_DISASTER_RECOVERY",
    "CLONE_TO_REFRESHABLE",
  ]).describe(
    "The source from which to create the Autonomous Database. NONE creates an empty database.",
  ).optional(),
  SourceConfiguration: z.object({
    DatabaseClone: DatabaseCloneConfigurationSchema.describe(
      "Configuration for cloning an existing Autonomous Database.",
    ).optional(),
    RestoreFromBackup: RestoreFromBackupConfigurationSchema.describe(
      "Configuration for creating an Autonomous Database from a backup.",
    ).optional(),
    PointInTimeRestore: PointInTimeRestoreConfigurationSchema.describe(
      "Configuration for creating an Autonomous Database from a point in time.",
    ).optional(),
    CrossRegionDataGuard: CrossRegionDataGuardConfigurationSchema.describe(
      "Configuration for creating a cross-Region Autonomous Data Guard standby.",
    ).optional(),
    CrossRegionDisasterRecovery: CrossRegionDisasterRecoveryConfigurationSchema
      .describe(
        "Configuration for creating a cross-Region disaster recovery peer.",
      ).optional(),
    CloneToRefreshable: CloneToRefreshableConfigurationSchema.describe(
      "Configuration for creating a refreshable clone.",
    ).optional(),
  }).describe("The configuration for the source specified by Source.")
    .optional(),
  OdbNetworkId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the ODB network for the Autonomous Database.")
    .optional(),
  CharacterSet: z.string().min(1).max(255).describe(
    "The character set for the Autonomous Database.",
  ).optional(),
  NcharacterSet: z.string().min(1).max(255).describe(
    "The national character set for the Autonomous Database.",
  ).optional(),
  EncryptionKeyProvider: z.enum(["ORACLE_MANAGED", "AWS_KMS"]).describe(
    "The provider of the encryption key for the Autonomous Database.",
  ).optional(),
  EncryptionKeyConfiguration: z.object({
    AwsEncryptionKey: AwsEncryptionKeyConfigurationSchema.describe(
      "The AWS KMS encryption key configuration.",
    ).optional(),
  }).describe(
    "The customer-managed encryption key configuration. Required when EncryptionKeyProvider is AWS_KMS.",
  ).optional(),
  DisplayName: z.string().min(1).max(255).regex(
    new RegExp("^[a-zA-Z_](?!.*--)[a-zA-Z0-9_-]*$"),
  ).describe("The user-friendly name for the Autonomous Database.").optional(),
  DbName: z.string().min(1).max(30).describe("The database name.").optional(),
  AdminPasswordSource: z.enum(["CUSTOMER_MANAGED_AWS_SECRET"]).describe(
    "The source of the ADMIN password. Only passwords stored in AWS Secrets Manager are supported through CloudFormation.",
  ).optional(),
  AdminPasswordSourceConfiguration: z.object({
    SecretArn: z.string().min(1).max(2048).describe(
      "The ARN of the AWS Secrets Manager secret that contains the ADMIN password.",
    ).optional(),
    IamRoleArn: z.string().min(20).max(2048).regex(
      new RegExp(
        "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{12}:role/.+$",
      ),
    ).describe("The ARN of the IAM role that grants access to the secret.")
      .optional(),
    ExternalIdType: z.enum(["database_ocid", "compartment_ocid", "tenant_ocid"])
      .describe("The type of external ID used for the role assumption.")
      .optional(),
  }).describe("The AWS Secrets Manager configuration for the ADMIN password.")
    .optional(),
  ComputeCount: z.number().min(0.1).max(512).describe(
    "The compute amount (ECPUs) available to the database.",
  ).optional(),
  CpuCoreCount: z.number().int().min(1).max(128).describe(
    "The number of CPU cores (OCPUs) available to the database.",
  ).optional(),
  DataStorageSizeInTBs: z.number().int().min(1).max(384).describe(
    "The quantity of data in the database, in terabytes.",
  ).optional(),
  DataStorageSizeInGBs: z.number().int().min(20).max(393216).describe(
    "The quantity of data in the database, in gigabytes.",
  ).optional(),
  DbWorkload: z.enum(["OLTP", "AJD", "APEX", "LH"]).describe(
    "The Autonomous Database workload type.",
  ).optional(),
  DbVersion: z.string().min(1).max(255).describe(
    "A valid Oracle Database version for Autonomous Database.",
  ).optional(),
  DatabaseEdition: z.enum(["STANDARD_EDITION", "ENTERPRISE_EDITION"]).describe(
    "The Oracle Database edition that applies to the Autonomous Database.",
  ).optional(),
  LicenseModel: z.enum(["BRING_YOUR_OWN_LICENSE", "LICENSE_INCLUDED"]).describe(
    "The Oracle license model that applies to the Autonomous Database.",
  ).optional(),
  ByolComputeCountLimit: z.number().min(2).describe(
    "The maximum compute count that can be used with a bring-your-own-license model.",
  ).optional(),
  IsAutoScalingEnabled: z.boolean().describe(
    "Indicates whether compute auto scaling is enabled.",
  ).optional(),
  IsAutoScalingForStorageEnabled: z.boolean().describe(
    "Indicates whether storage auto scaling is enabled.",
  ).optional(),
  IsMtlsConnectionRequired: z.boolean().describe(
    "Indicates whether the Autonomous Database requires mTLS connections.",
  ).optional(),
  IsLocalDataGuardEnabled: z.boolean().describe(
    "Indicates whether local Autonomous Data Guard is enabled.",
  ).optional(),
  LocalAdgAutoFailoverMaxDataLossLimit: z.number().int().min(0).max(3600)
    .describe(
      "The maximum data loss limit, in seconds, for local Autonomous Data Guard automatic failover.",
    ).optional(),
  IsBackupRetentionLocked: z.boolean().describe(
    "Indicates whether the backup retention period is locked.",
  ).optional(),
  BackupRetentionPeriodInDays: z.number().int().min(1).max(60).describe(
    "The retention period for automatic backups, in days.",
  ).optional(),
  LongTermBackupSchedule: z.object({
    IsDisabled: z.boolean().describe(
      "Indicates whether the long-term backup schedule is disabled.",
    ).optional(),
    RepeatCadence: z.enum(["ONE_TIME", "WEEKLY", "MONTHLY", "YEARLY"]).describe(
      "The repeat cadence of the long-term backup schedule.",
    ).optional(),
    RetentionPeriodInDays: z.number().int().min(90).max(3650).describe(
      "The retention period, in days, for long-term backups.",
    ).optional(),
    TimeOfBackup: z.string().describe("The time of the backup.").optional(),
  }).describe("The long-term backup schedule for the Autonomous Database.")
    .optional(),
  AutonomousMaintenanceScheduleType: z.enum(["EARLY", "REGULAR"]).describe(
    "The maintenance schedule type.",
  ).optional(),
  CustomerContactsToSendToOCI: z.array(CustomerContactSchema).describe(
    "The contacts that receive maintenance notifications from Oracle.",
  ).optional(),
  PrivateEndpointIp: z.string().describe(
    "The private endpoint IP address for the Autonomous Database.",
  ).optional(),
  PrivateEndpointLabel: z.string().describe(
    "The private endpoint label for the Autonomous Database.",
  ).optional(),
  ResourcePoolLeaderId: z.string().min(6).max(2048).regex(
    new RegExp(
      "^(arn:(?:aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):[a-z0-9-]+:[a-z0-9-]*:[0-9]+:[a-z0-9-]+/[a-zA-Z0-9_~.-]{6,64}|[a-zA-Z0-9_~.-]{6,64})$",
    ),
  ).describe("The ID or ARN of the elastic resource pool leader.").optional(),
  ResourcePoolSummary: z.object({
    IsDisabled: z.boolean().describe(
      "Indicates whether the resource pool is disabled.",
    ).optional(),
    PoolSize: z.number().int().describe("The size of the resource pool.")
      .optional(),
  }).describe(
    "The elastic resource pool configuration, when this database is a resource pool leader.",
  ).optional(),
  ScheduledOperations: z.array(ScheduledOperationDetailsSchema).describe(
    "The scheduled start and stop times for the Autonomous Database.",
  ).optional(),
  AllowlistedIps: z.array(z.string()).describe(
    "The client IP access control list (ACL).",
  ).optional(),
  StandbyAllowlistedIps: z.array(z.string()).describe(
    "The client IP access control list for the standby database.",
  ).optional(),
  StandbyAllowlistedIpsSource: z.enum(["PRIMARY", "SEPARATE", "NOT_APPLICABLE"])
    .describe("The source of the standby access control list.").optional(),
  DbToolsDetails: z.array(DatabaseToolSchema).describe(
    "The database tools configuration.",
  ).optional(),
  OpenMode: z.enum(["READ_ONLY", "READ_WRITE"]).describe(
    "The open mode of the Autonomous Database.",
  ).optional(),
  PermissionLevel: z.enum(["RESTRICTED", "UNRESTRICTED"]).describe(
    "The permission level of the Autonomous Database.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The list of resource tags applied to the Autonomous Database.",
  ).optional(),
  ConnectionStringDetails: z.object({
    Dedicated: z.string().describe("The dedicated connection string.")
      .optional(),
    High: z.string().describe("The high connection string.").optional(),
    Medium: z.string().describe("The medium connection string.").optional(),
    Low: z.string().describe("The low connection string.").optional(),
  }).describe("The connection strings for the Autonomous Database.").optional(),
  ConnectionUrls: z.object({
    ApexUrl: z.string().describe("The Oracle Application Express (APEX) URL.")
      .optional(),
    GraphStudioUrl: z.string().describe("The Graph Studio URL.").optional(),
    MachineLearningNotebookUrl: z.string().describe(
      "The Machine Learning Notebook URL.",
    ).optional(),
    MongoDbUrl: z.string().describe("The MongoDB API URL.").optional(),
    OrdsUrl: z.string().describe("The Oracle REST Data Services (ORDS) URL.")
      .optional(),
    SqlDevWebUrl: z.string().describe("The SQL Developer Web URL.").optional(),
  }).describe("The connection URLs for the Autonomous Database.").optional(),
  ApexDetails: z.object({
    ApexVersion: z.string().describe("The Oracle APEX version.").optional(),
    OrdsVersion: z.string().describe(
      "The Oracle REST Data Services (ORDS) version.",
    ).optional(),
  }).describe("Oracle APEX Application Development details.").optional(),
  StandbyDb: z.object({
    LagTimeInSeconds: z.number().int().describe("The lag time, in seconds.")
      .optional(),
    Status: z.enum([
      "AVAILABLE",
      "FAILED",
      "PROVISIONING",
      "TERMINATED",
      "TERMINATING",
      "UPDATING",
      "MAINTENANCE_IN_PROGRESS",
      "STOPPING",
      "STOPPED",
      "STARTING",
      "UNAVAILABLE",
      "RESTORE_IN_PROGRESS",
      "RESTORE_FAILED",
      "BACKUP_IN_PROGRESS",
      "SCALE_IN_PROGRESS",
      "AVAILABLE_NEEDS_ATTENTION",
      "RESTARTING",
      "RECREATING",
      "ROLE_CHANGE_IN_PROGRESS",
      "UPGRADING",
      "INACCESSIBLE",
      "STANDBY",
    ]).describe("The current status of the standby database.").optional(),
    StatusReason: z.string().describe(
      "Additional information about the status.",
    ).optional(),
  }).describe("Summary information about the standby database.").optional(),
  RemoteDisasterRecoveryConfiguration: z.object({
    DisasterRecoveryType: z.enum(["ADG", "BACKUP_BASED"]).describe(
      "The type of disaster recovery.",
    ).optional(),
    IsReplicateAutomaticBackups: z.boolean().describe(
      "Indicates whether automatic backups are replicated.",
    ).optional(),
    IsSnapshotStandby: z.boolean().describe(
      "Indicates whether the standby is a snapshot standby.",
    ).optional(),
  }).describe("The remote disaster recovery configuration.").optional(),
});

const _credentialKeys = new Set([
  "accessKeyId",
  "secretAccessKey",
  "sessionToken",
  "region",
]);

function _buildCredentials(g: Record<string, unknown>): AwsCredentials {
  return {
    accessKeyId: g.accessKeyId as string | undefined,
    secretAccessKey: g.secretAccessKey as string | undefined,
    sessionToken: g.sessionToken as string | undefined,
    region: g.region as string | undefined,
  };
}

/** Swamp extension model for ODB AutonomousDatabase. Registered at `@swamp/aws/odb/autonomous-database`. */
export const model = {
  type: "@swamp/aws/odb/autonomous-database",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "ODB AutonomousDatabase resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a ODB AutonomousDatabase",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::ODB::AutonomousDatabase",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a ODB AutonomousDatabase",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ODB AutonomousDatabase",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::ODB::AutonomousDatabase",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a ODB AutonomousDatabase",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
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
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.AutonomousDatabaseArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::ODB::AutonomousDatabase",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::ODB::AutonomousDatabase",
          identifier,
          currentState,
          desiredState,
          [
            "OdbNetworkId",
            "CharacterSet",
            "NcharacterSet",
            "Source",
            "SourceConfiguration",
          ],
          credentials,
        );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a ODB AutonomousDatabase",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the ODB AutonomousDatabase",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::ODB::AutonomousDatabase",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          {
            "primary": ["AutonomousDatabaseArn"],
            "additional": [["AutonomousDatabaseId"]],
          },
          instanceName,
          canonical,
          {
            identifier: args.identifier,
            existed,
            status: existed ? "deleted" : "not_found",
            deletedAt: new Date().toISOString(),
          },
        );
      },
    },
    sync: {
      description: "Sync ODB AutonomousDatabase state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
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
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.AutonomousDatabaseArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::ODB::AutonomousDatabase",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              identifier,
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List ODB AutonomousDatabase resources",
      arguments: z.object({
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
        resourceModel: z.string().describe(
          "JSON resource model for parent-scoped listing (e.g. parent identifier)",
        ).optional(),
      }),
      execute: async (
        args: { maxPages?: number; resourceModel?: string },
        context: any,
      ) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { items, nextToken } = await listResources(
          "AWS::ODB::AutonomousDatabase",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.AutonomousDatabaseArn?.toString() ??
              item.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
              .replace(/\0/g, "");
          const handle = await context.writeResource("state", instanceName, {
            ...item.properties,
            _identifier: item.identifier,
          });
          dataHandles.push(handle);
        }
        return {
          dataHandles,
          result: { count: items.length, nextPageToken: nextToken },
        };
      },
    },
  },
};
