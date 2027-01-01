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

// Auto-generated extension model for @swamp/aws/quicksight/data-source
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for QuickSight DataSource (AWS::QuickSight::DataSource).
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

const S3TablesParametersSchema = z.object({
  TableBucketArn: z.string().regex(
    new RegExp(
      "^(arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:bucket/[a-zA-Z0-9-_]{3,63})$",
    ),
  ).optional(),
});

const AuroraPostgreSqlParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe(
    "The port that Amazon Aurora PostgreSQL is listening on.",
  ),
  Database: z.string().min(1).max(128).describe(
    "The Amazon Aurora PostgreSQL database to connect to.",
  ),
  Host: z.string().min(1).max(256).describe(
    "The Amazon Aurora PostgreSQL-Compatible host to connect to.",
  ),
});

const TeradataParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const RdsParametersSchema = z.object({
  InstanceId: z.string().min(1).max(64).describe("Instance ID."),
  Database: z.string().min(1).max(128).describe("Database."),
});

const IdentityCenterConfigurationSchema = z.object({
  EnableIdentityPropagation: z.boolean().describe(
    "A Boolean option that controls whether Trusted Identity Propagation should be used.",
  ).optional(),
});

const AthenaParametersSchema = z.object({
  WorkGroup: z.string().min(1).max(128).describe(
    "The workgroup that Amazon Athena uses.",
  ).optional(),
  ConsumerAccountRoleArn: z.string().min(20).max(2048).optional(),
  IdentityCenterConfiguration: IdentityCenterConfigurationSchema.describe(
    "The parameters for an IAM Identity Center configuration.",
  ).optional(),
  RoleArn: z.string().min(20).max(2048).describe(
    "Use the RoleArn structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use RoleArn to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.",
  ).optional(),
});

const SparkParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const MariaDbParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const OracleParametersSchema = z.object({
  UseServiceName: z.boolean().optional(),
  Port: z.number().min(1).max(65535).describe("The port."),
  Database: z.string().min(1).max(128).describe("The database."),
  Host: z.string().min(1).max(256).describe("An Oracle host."),
});

const PrestoParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Host: z.string().min(1).max(256).describe("Host."),
  Catalog: z.string().min(0).max(128).describe("Catalog."),
});

const VpcConnectionPropertiesSchema = z.object({
  VpcConnectionArn: z.string().describe(
    "The Amazon Resource Name (ARN) for the VPC connection.",
  ),
});

const OAuthParametersSchema = z.object({
  TokenProviderUrl: z.string().min(1).max(2048),
  OAuthScope: z.string().min(1).max(128).optional(),
  IdentityProviderVpcConnectionProperties: VpcConnectionPropertiesSchema
    .describe("VPC connection properties.").optional(),
  IdentityProviderResourceUri: z.string().min(1).max(2048).optional(),
});

const StarburstParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe(
    "The port for the Starburst data source.",
  ),
  DatabaseAccessControlRole: z.string().min(0).max(128).optional(),
  ProductType: z.enum(["GALAXY", "ENTERPRISE"]).optional(),
  OAuthParameters: OAuthParametersSchema.optional(),
  Host: z.string().min(1).max(256).describe(
    "The host name of the Starburst data source.",
  ),
  Catalog: z.string().min(0).max(128).describe(
    "The catalog name for the Starburst data source.",
  ),
  AuthenticationType: z.enum(["PASSWORD", "TOKEN", "X509", "KEYPAIR"])
    .optional(),
});

const RedshiftIAMParametersSchema = z.object({
  AutoCreateDatabaseUser: z.boolean().describe(
    "Automatically creates a database user. If your database doesn't have a DatabaseUser, set this parameter to True. If there is no DatabaseUser, Amazon QuickSight can't connect to your cluster. The RoleArn that you use for this operation must grant access to redshift:CreateClusterUser to successfully create the user.",
  ).optional(),
  DatabaseUser: z.string().min(1).max(64).describe(
    "The user whose permissions and group memberships will be used by Amazon QuickSight to access the cluster. If this user already exists in your database, Amazon QuickSight is granted the same permissions that the user has. If the user doesn't exist, set the value of AutoCreateDatabaseUser to True to create a new user with PUBLIC permissions.",
  ).optional(),
  RoleArn: z.string().min(20).max(2048).describe(
    "Use the RoleArn structure to allow Amazon QuickSight to call redshift:GetClusterCredentials on your cluster. The calling principal must have iam:PassRole access to pass the role to Amazon QuickSight. The role's trust policy must allow the Amazon QuickSight service principal to assume the role.",
  ),
  DatabaseGroups: z.array(z.string().min(1).max(64)).describe(
    "A list of groups whose permissions will be granted to Amazon QuickSight to access the cluster. These permissions are combined with the permissions granted to Amazon QuickSight by the DatabaseUser. If you choose to include this parameter, the RoleArn must grant access to redshift:JoinGroup.",
  ).optional(),
});

const RedshiftParametersSchema = z.object({
  IAMParameters: RedshiftIAMParametersSchema.describe(
    "A structure that grants Amazon QuickSight access to your cluster and make a call to the redshift:GetClusterCredentials API. For more information on the redshift:GetClusterCredentials API, see  GetClusterCredentials .",
  ).optional(),
  ClusterId: z.string().min(1).max(64).describe(
    "Cluster ID. This field can be blank if the Host and Port are provided.",
  ).optional(),
  Port: z.number().min(0).max(65535).describe(
    "Port. This field can be blank if the ClusterId is provided.",
  ).optional(),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe(
    "Host. This field can be blank if ClusterId is provided.",
  ).optional(),
  IdentityCenterConfiguration: IdentityCenterConfigurationSchema.describe(
    "The parameters for an IAM Identity Center configuration.",
  ).optional(),
});

const MySqlParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const SqlServerParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const SnowflakeParametersSchema = z.object({
  Warehouse: z.string().min(0).max(128).describe("Warehouse."),
  DatabaseAccessControlRole: z.string().min(0).max(128).optional(),
  Database: z.string().min(1).max(128).describe("Database."),
  OAuthParameters: OAuthParametersSchema.optional(),
  Host: z.string().min(1).max(256).describe("Host."),
  AuthenticationType: z.enum(["PASSWORD", "TOKEN", "X509", "KEYPAIR"])
    .optional(),
});

const AmazonElasticsearchParametersSchema = z.object({
  Domain: z.string().min(1).max(64).describe("The OpenSearch domain."),
});

const AmazonOpenSearchParametersSchema = z.object({
  Domain: z.string().min(1).max(64).describe("The OpenSearch domain."),
});

const PostgreSqlParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const AuroraParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe("Port."),
  Database: z.string().min(1).max(128).describe("Database."),
  Host: z.string().min(1).max(256).describe("Host."),
});

const ManifestFileLocationSchema = z.object({
  Bucket: z.string().min(1).max(1024).describe("Amazon S3 bucket."),
  Key: z.string().min(1).max(1024).describe(
    "Amazon S3 key that identifies an object.",
  ),
});

const S3ParametersSchema = z.object({
  ManifestFileLocation: ManifestFileLocationSchema.describe(
    "Amazon S3 manifest file location.",
  ),
  RoleArn: z.string().min(20).max(2048).describe(
    "Use the RoleArn structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use RoleArn to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.",
  ).optional(),
});

const TrinoParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe(
    "The port for the Trino data source.",
  ),
  Host: z.string().min(1).max(256).describe(
    "The host name of the Trino data source.",
  ),
  Catalog: z.string().min(0).max(128).describe(
    "The catalog name for the Trino data source.",
  ),
});

const DatabricksParametersSchema = z.object({
  Port: z.number().min(1).max(65535).describe(
    "The port for the Databricks data source.",
  ),
  OAuthParameters: OAuthParametersSchema.optional(),
  Host: z.string().min(1).max(256).describe(
    "The host name of the Databricks data source.",
  ),
  SqlEndpointPath: z.string().min(1).max(4096).describe(
    "The HTTP path of the Databricks data source.",
  ),
  AuthenticationType: z.enum(["PASSWORD", "TOKEN", "X509", "KEYPAIR"])
    .optional(),
});

const DataSourceParametersSchema = z.object({
  S3TablesParameters: S3TablesParametersSchema.optional(),
  AuroraPostgreSqlParameters: AuroraPostgreSqlParametersSchema.describe(
    "Parameters for Amazon Aurora PostgreSQL-Compatible Edition.",
  ).optional(),
  TeradataParameters: TeradataParametersSchema.describe(
    "The parameters for Teradata.",
  ).optional(),
  RdsParameters: RdsParametersSchema.describe("The parameters for Amazon RDS.")
    .optional(),
  AthenaParameters: AthenaParametersSchema.describe(
    "Parameters for Amazon Athena.",
  ).optional(),
  SparkParameters: SparkParametersSchema.describe("The parameters for Spark.")
    .optional(),
  MariaDbParameters: MariaDbParametersSchema.describe(
    "The parameters for MariaDB.",
  ).optional(),
  OracleParameters: OracleParametersSchema.describe(
    "The parameters for Oracle.",
  ).optional(),
  PrestoParameters: PrestoParametersSchema.describe(
    "The parameters for Presto.",
  ).optional(),
  StarburstParameters: StarburstParametersSchema.describe(
    "The parameters that are required to connect to a Starburst data source.",
  ).optional(),
  RedshiftParameters: RedshiftParametersSchema.describe(
    "The parameters for Amazon Redshift. The ClusterId field can be blank if Host and Port are both set. The Host and Port fields can be blank if the ClusterId field is set.",
  ).optional(),
  MySqlParameters: MySqlParametersSchema.describe("The parameters for MySQL.")
    .optional(),
  SqlServerParameters: SqlServerParametersSchema.describe(
    "The parameters for SQL Server.",
  ).optional(),
  SnowflakeParameters: SnowflakeParametersSchema.describe(
    "The parameters for Snowflake.",
  ).optional(),
  AmazonElasticsearchParameters: AmazonElasticsearchParametersSchema.describe(
    "The parameters for OpenSearch.",
  ).optional(),
  AmazonOpenSearchParameters: AmazonOpenSearchParametersSchema.describe(
    "The parameters for OpenSearch.",
  ).optional(),
  PostgreSqlParameters: PostgreSqlParametersSchema.describe(
    "The parameters for PostgreSQL.",
  ).optional(),
  AuroraParameters: AuroraParametersSchema.describe(
    "Parameters for Amazon Aurora.",
  ).optional(),
  S3Parameters: S3ParametersSchema.describe("The parameters for S3.")
    .optional(),
  TrinoParameters: TrinoParametersSchema.describe(
    "The parameters that are required to connect to a Trino data source.",
  ).optional(),
  DatabricksParameters: DatabricksParametersSchema.describe(
    "The parameters that are required to connect to a Databricks data source.",
  ).optional(),
});

const ResourcePermissionSchema = z.object({
  Actions: z.array(z.string()).describe(
    "The IAM action to grant or revoke permissions on.",
  ),
  Resource: z.string().optional(),
  Principal: z.string().min(1).max(256).describe(
    "The Amazon Resource Name (ARN) of the principal. This can be one of the following:   The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)   The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)   The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.)",
  ),
});

const CredentialPairSchema = z.object({
  AlternateDataSourceParameters: z.array(DataSourceParametersSchema).describe(
    "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the DataSourceParameters structure that's in the request with the structures in the AlternateDataSourceParameters allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the AlternateDataSourceParameters list is null, the DataSourceParameters originally used with these Credentials is automatically allowed.",
  ).optional(),
  Username: z.string().min(1).max(64).describe("User name."),
  Password: z.string().min(1).max(1024).describe("Password."),
});

const KeyPairCredentialsSchema = z.object({
  KeyPairUsername: z.string().min(1).max(64),
  PrivateKey: z.string().min(1600).max(8000).regex(
    new RegExp(
      "^-{5}BEGIN (ENCRYPTED )?PRIVATE KEY-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END (ENCRYPTED )?PRIVATE KEY-{5}(\\u000D?\\u000A)?$",
    ),
  ),
  PrivateKeyPassphrase: z.string().min(0).max(256).optional(),
});

const OAuthClientCredentialsSchema = z.object({
  Username: z.string().min(1).max(64).optional(),
  ClientSecret: z.string().min(1).max(2048).optional(),
  ClientId: z.string().min(1).max(256).optional(),
});

const TagSchema = z.object({
  Value: z.string().min(1).max(256).describe("Tag value."),
  Key: z.string().min(1).max(128).describe("Tag key."),
});

const S3TablesParametersStateSchema = z.object({
  TableBucketArn: z.string(),
}).partial();

const AuroraPostgreSqlParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const TeradataParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const RdsParametersStateSchema = z.object({
  InstanceId: z.string(),
  Database: z.string(),
}).partial();

const IdentityCenterConfigurationStateSchema = z.object({
  EnableIdentityPropagation: z.boolean(),
}).partial();

const AthenaParametersStateSchema = z.object({
  WorkGroup: z.string(),
  ConsumerAccountRoleArn: z.string(),
  IdentityCenterConfiguration: IdentityCenterConfigurationStateSchema,
  RoleArn: z.string(),
}).partial();

const SparkParametersStateSchema = z.object({
  Port: z.number(),
  Host: z.string(),
}).partial();

const MariaDbParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const OracleParametersStateSchema = z.object({
  UseServiceName: z.boolean(),
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const PrestoParametersStateSchema = z.object({
  Port: z.number(),
  Host: z.string(),
  Catalog: z.string(),
}).partial();

const VpcConnectionPropertiesStateSchema = z.object({
  VpcConnectionArn: z.string(),
}).partial();

const OAuthParametersStateSchema = z.object({
  TokenProviderUrl: z.string(),
  OAuthScope: z.string(),
  IdentityProviderVpcConnectionProperties: VpcConnectionPropertiesStateSchema,
  IdentityProviderResourceUri: z.string(),
}).partial();

const StarburstParametersStateSchema = z.object({
  Port: z.number(),
  DatabaseAccessControlRole: z.string(),
  ProductType: z.string(),
  OAuthParameters: OAuthParametersStateSchema,
  Host: z.string(),
  Catalog: z.string(),
  AuthenticationType: z.string(),
}).partial();

const RedshiftIAMParametersStateSchema = z.object({
  AutoCreateDatabaseUser: z.boolean(),
  DatabaseUser: z.string(),
  RoleArn: z.string(),
  DatabaseGroups: z.array(z.string()),
}).partial();

const RedshiftParametersStateSchema = z.object({
  IAMParameters: RedshiftIAMParametersStateSchema,
  ClusterId: z.string(),
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
  IdentityCenterConfiguration: IdentityCenterConfigurationStateSchema,
}).partial();

const MySqlParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const SqlServerParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const SnowflakeParametersStateSchema = z.object({
  Warehouse: z.string(),
  DatabaseAccessControlRole: z.string(),
  Database: z.string(),
  OAuthParameters: OAuthParametersStateSchema,
  Host: z.string(),
  AuthenticationType: z.string(),
}).partial();

const AmazonElasticsearchParametersStateSchema = z.object({
  Domain: z.string(),
}).partial();

const AmazonOpenSearchParametersStateSchema = z.object({
  Domain: z.string(),
}).partial();

const PostgreSqlParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const AuroraParametersStateSchema = z.object({
  Port: z.number(),
  Database: z.string(),
  Host: z.string(),
}).partial();

const ManifestFileLocationStateSchema = z.object({
  Bucket: z.string(),
  Key: z.string(),
}).partial();

const S3ParametersStateSchema = z.object({
  ManifestFileLocation: ManifestFileLocationStateSchema,
  RoleArn: z.string(),
}).partial();

const TrinoParametersStateSchema = z.object({
  Port: z.number(),
  Host: z.string(),
  Catalog: z.string(),
}).partial();

const DatabricksParametersStateSchema = z.object({
  Port: z.number(),
  OAuthParameters: OAuthParametersStateSchema,
  Host: z.string(),
  SqlEndpointPath: z.string(),
  AuthenticationType: z.string(),
}).partial();

const DataSourceParametersStateSchema = z.object({
  S3TablesParameters: S3TablesParametersStateSchema,
  AuroraPostgreSqlParameters: AuroraPostgreSqlParametersStateSchema,
  TeradataParameters: TeradataParametersStateSchema,
  RdsParameters: RdsParametersStateSchema,
  AthenaParameters: AthenaParametersStateSchema,
  SparkParameters: SparkParametersStateSchema,
  MariaDbParameters: MariaDbParametersStateSchema,
  OracleParameters: OracleParametersStateSchema,
  PrestoParameters: PrestoParametersStateSchema,
  StarburstParameters: StarburstParametersStateSchema,
  RedshiftParameters: RedshiftParametersStateSchema,
  MySqlParameters: MySqlParametersStateSchema,
  SqlServerParameters: SqlServerParametersStateSchema,
  SnowflakeParameters: SnowflakeParametersStateSchema,
  AmazonElasticsearchParameters: AmazonElasticsearchParametersStateSchema,
  AmazonOpenSearchParameters: AmazonOpenSearchParametersStateSchema,
  PostgreSqlParameters: PostgreSqlParametersStateSchema,
  AuroraParameters: AuroraParametersStateSchema,
  S3Parameters: S3ParametersStateSchema,
  TrinoParameters: TrinoParametersStateSchema,
  DatabricksParameters: DatabricksParametersStateSchema,
}).partial();

const ResourcePermissionStateSchema = z.object({
  Actions: z.array(z.string()),
  Resource: z.string(),
  Principal: z.string(),
}).partial();

const CredentialPairStateSchema = z.object({
  AlternateDataSourceParameters: z.array(DataSourceParametersStateSchema),
  Username: z.string(),
  Password: z.string(),
}).partial();

const KeyPairCredentialsStateSchema = z.object({
  KeyPairUsername: z.string(),
  PrivateKey: z.string(),
  PrivateKeyPassphrase: z.string(),
}).partial();

const OAuthClientCredentialsStateSchema = z.object({
  Username: z.string(),
  ClientSecret: z.string(),
  ClientId: z.string(),
}).partial();

const TagStateSchema = z.object({
  Value: z.string(),
  Key: z.string(),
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
  ErrorInfo: z.object({
    Type: z.enum([
      "ACCESS_DENIED",
      "COPY_SOURCE_NOT_FOUND",
      "TIMEOUT",
      "ENGINE_VERSION_NOT_SUPPORTED",
      "UNKNOWN_HOST",
      "GENERIC_SQL_FAILURE",
      "CONFLICT",
      "UNKNOWN",
    ]).optional(),
    Message: z.string().describe("Error message.").optional(),
  }).describe("Error information for the data source creation or update.")
    .optional(),
  FolderArns: z.array(z.string()).optional(),
  Name: z.string().min(1).max(128).optional(),
  DataSourceParameters: z.object({
    S3TablesParameters: S3TablesParametersSchema.optional(),
    AuroraPostgreSqlParameters: AuroraPostgreSqlParametersSchema.describe(
      "Parameters for Amazon Aurora PostgreSQL-Compatible Edition.",
    ).optional(),
    TeradataParameters: TeradataParametersSchema.describe(
      "The parameters for Teradata.",
    ).optional(),
    RdsParameters: RdsParametersSchema.describe(
      "The parameters for Amazon RDS.",
    ).optional(),
    AthenaParameters: AthenaParametersSchema.describe(
      "Parameters for Amazon Athena.",
    ).optional(),
    SparkParameters: SparkParametersSchema.describe("The parameters for Spark.")
      .optional(),
    MariaDbParameters: MariaDbParametersSchema.describe(
      "The parameters for MariaDB.",
    ).optional(),
    OracleParameters: OracleParametersSchema.describe(
      "The parameters for Oracle.",
    ).optional(),
    PrestoParameters: PrestoParametersSchema.describe(
      "The parameters for Presto.",
    ).optional(),
    StarburstParameters: StarburstParametersSchema.describe(
      "The parameters that are required to connect to a Starburst data source.",
    ).optional(),
    RedshiftParameters: RedshiftParametersSchema.describe(
      "The parameters for Amazon Redshift. The ClusterId field can be blank if Host and Port are both set. The Host and Port fields can be blank if the ClusterId field is set.",
    ).optional(),
    MySqlParameters: MySqlParametersSchema.describe("The parameters for MySQL.")
      .optional(),
    SqlServerParameters: SqlServerParametersSchema.describe(
      "The parameters for SQL Server.",
    ).optional(),
    SnowflakeParameters: SnowflakeParametersSchema.describe(
      "The parameters for Snowflake.",
    ).optional(),
    AmazonElasticsearchParameters: AmazonElasticsearchParametersSchema.describe(
      "The parameters for OpenSearch.",
    ).optional(),
    AmazonOpenSearchParameters: AmazonOpenSearchParametersSchema.describe(
      "The parameters for OpenSearch.",
    ).optional(),
    PostgreSqlParameters: PostgreSqlParametersSchema.describe(
      "The parameters for PostgreSQL.",
    ).optional(),
    AuroraParameters: AuroraParametersSchema.describe(
      "Parameters for Amazon Aurora.",
    ).optional(),
    S3Parameters: S3ParametersSchema.describe("The parameters for S3.")
      .optional(),
    TrinoParameters: TrinoParametersSchema.describe(
      "The parameters that are required to connect to a Trino data source.",
    ).optional(),
    DatabricksParameters: DatabricksParametersSchema.describe(
      "The parameters that are required to connect to a Databricks data source.",
    ).optional(),
  }).describe(
    "The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.",
  ).optional(),
  Type: z.enum([
    "ADOBE_ANALYTICS",
    "AMAZON_ELASTICSEARCH",
    "AMAZON_OPENSEARCH",
    "ATHENA",
    "AURORA",
    "AURORA_POSTGRESQL",
    "AWS_IOT_ANALYTICS",
    "DATABRICKS",
    "DENODO",
    "DREMIO",
    "DYNAMODB",
    "SAPHANA",
    "DB2_AS400",
    "EXASOL",
    "FILE",
    "FULLY_MANAGED_KNOWLEDGE_BASE",
    "GITHUB",
    "INTERNATIONAL_DATA_CORPORATION",
    "JIRA",
    "MARIADB",
    "MYSQL",
    "ORACLE",
    "POSTGRESQL",
    "PRESTO",
    "QBUSINESS",
    "REDSHIFT",
    "S3",
    "S3_TABLES",
    "S3_KNOWLEDGE_BASE",
    "SALESFORCE",
    "SERVICENOW",
    "SNOWFLAKE",
    "SPARK",
    "SPICE",
    "SQLSERVER",
    "TERADATA",
    "TIMESTREAM",
    "TWITTER",
    "BIGQUERY",
    "GOOGLE_ANALYTICS",
    "TRINO",
    "STARBURST",
    "MONGO",
    "MONGO_ATLAS",
    "DOCUMENTDB",
    "APPFLOW",
    "IMPALA",
    "GLUE",
    "GLUE_DATA_CATALOG",
    "GOOGLE_DRIVE",
    "CONFLUENCE",
    "SHAREPOINT",
    "ONE_DRIVE",
    "WEB_CRAWLER",
    "BOX",
    "GOOGLESHEETS",
    "ATLAN",
  ]).optional(),
  VpcConnectionProperties: z.object({
    VpcConnectionArn: z.string().describe(
      "The Amazon Resource Name (ARN) for the VPC connection.",
    ),
  }).describe("VPC connection properties.").optional(),
  AlternateDataSourceParameters: z.array(DataSourceParametersSchema).describe(
    "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the DataSourceParameters structure that's in the request with the structures in the AlternateDataSourceParameters allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the AlternateDataSourceParameters list is null, the Credentials originally used with this DataSourceParameters are automatically allowed.",
  ).optional(),
  AwsAccountId: z.string().min(12).max(12).regex(new RegExp("^[0-9]{12}$"))
    .optional(),
  Permissions: z.array(ResourcePermissionSchema).optional(),
  SslProperties: z.object({
    DisableSsl: z.boolean().describe(
      "A Boolean option to control whether SSL should be disabled.",
    ).optional(),
  }).describe(
    "Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.",
  ).optional(),
  Credentials: z.object({
    SecretArn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.",
    ).optional(),
    CopySourceArn: z.string().regex(
      new RegExp(
        "^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource/.+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When CopySourceArn is not null, the credential pair from the data source in the ARN is used as the credentials for the DataSourceCredentials structure.",
    ).optional(),
    CredentialPair: CredentialPairSchema.describe(
      "The combination of user name and password that are used as credentials.",
    ).optional(),
    KeyPairCredentials: KeyPairCredentialsSchema.optional(),
    OAuthClientCredentials: OAuthClientCredentialsSchema.optional(),
  }).describe(
    "Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.",
  ).optional(),
  DataSourceId: z.string().optional(),
  Tags: z.array(TagSchema).optional(),
});

const StateSchema = z.object({
  Status: z.string().optional(),
  CreatedTime: z.string().optional(),
  ErrorInfo: z.object({
    Type: z.string(),
    Message: z.string(),
  }).partial().optional(),
  LastUpdatedTime: z.string().optional(),
  FolderArns: z.array(z.string()).optional(),
  Name: z.string().optional(),
  DataSourceParameters: z.object({
    S3TablesParameters: S3TablesParametersStateSchema,
    AuroraPostgreSqlParameters: AuroraPostgreSqlParametersStateSchema,
    TeradataParameters: TeradataParametersStateSchema,
    RdsParameters: RdsParametersStateSchema,
    AthenaParameters: AthenaParametersStateSchema,
    SparkParameters: SparkParametersStateSchema,
    MariaDbParameters: MariaDbParametersStateSchema,
    OracleParameters: OracleParametersStateSchema,
    PrestoParameters: PrestoParametersStateSchema,
    StarburstParameters: StarburstParametersStateSchema,
    RedshiftParameters: RedshiftParametersStateSchema,
    MySqlParameters: MySqlParametersStateSchema,
    SqlServerParameters: SqlServerParametersStateSchema,
    SnowflakeParameters: SnowflakeParametersStateSchema,
    AmazonElasticsearchParameters: AmazonElasticsearchParametersStateSchema,
    AmazonOpenSearchParameters: AmazonOpenSearchParametersStateSchema,
    PostgreSqlParameters: PostgreSqlParametersStateSchema,
    AuroraParameters: AuroraParametersStateSchema,
    S3Parameters: S3ParametersStateSchema,
    TrinoParameters: TrinoParametersStateSchema,
    DatabricksParameters: DatabricksParametersStateSchema,
  }).partial().optional(),
  Type: z.string().optional(),
  VpcConnectionProperties: z.object({
    VpcConnectionArn: z.string(),
  }).partial().optional(),
  AlternateDataSourceParameters: z.array(DataSourceParametersStateSchema)
    .optional(),
  AwsAccountId: z.string(),
  Permissions: z.array(ResourcePermissionStateSchema).optional(),
  Arn: z.string().optional(),
  SslProperties: z.object({
    DisableSsl: z.boolean(),
  }).partial().optional(),
  Credentials: z.object({
    SecretArn: z.string(),
    CopySourceArn: z.string(),
    CredentialPair: CredentialPairStateSchema,
    KeyPairCredentials: KeyPairCredentialsStateSchema,
    OAuthClientCredentials: OAuthClientCredentialsStateSchema,
  }).partial().optional(),
  DataSourceId: z.string(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ErrorInfo: z.object({
    Type: z.enum([
      "ACCESS_DENIED",
      "COPY_SOURCE_NOT_FOUND",
      "TIMEOUT",
      "ENGINE_VERSION_NOT_SUPPORTED",
      "UNKNOWN_HOST",
      "GENERIC_SQL_FAILURE",
      "CONFLICT",
      "UNKNOWN",
    ]).optional(),
    Message: z.string().describe("Error message.").optional(),
  }).describe("Error information for the data source creation or update.")
    .optional(),
  FolderArns: z.array(z.string()).optional(),
  Name: z.string().min(1).max(128).optional(),
  DataSourceParameters: z.object({
    S3TablesParameters: S3TablesParametersSchema.optional(),
    AuroraPostgreSqlParameters: AuroraPostgreSqlParametersSchema.describe(
      "Parameters for Amazon Aurora PostgreSQL-Compatible Edition.",
    ).optional(),
    TeradataParameters: TeradataParametersSchema.describe(
      "The parameters for Teradata.",
    ).optional(),
    RdsParameters: RdsParametersSchema.describe(
      "The parameters for Amazon RDS.",
    ).optional(),
    AthenaParameters: AthenaParametersSchema.describe(
      "Parameters for Amazon Athena.",
    ).optional(),
    SparkParameters: SparkParametersSchema.describe("The parameters for Spark.")
      .optional(),
    MariaDbParameters: MariaDbParametersSchema.describe(
      "The parameters for MariaDB.",
    ).optional(),
    OracleParameters: OracleParametersSchema.describe(
      "The parameters for Oracle.",
    ).optional(),
    PrestoParameters: PrestoParametersSchema.describe(
      "The parameters for Presto.",
    ).optional(),
    StarburstParameters: StarburstParametersSchema.describe(
      "The parameters that are required to connect to a Starburst data source.",
    ).optional(),
    RedshiftParameters: RedshiftParametersSchema.describe(
      "The parameters for Amazon Redshift. The ClusterId field can be blank if Host and Port are both set. The Host and Port fields can be blank if the ClusterId field is set.",
    ).optional(),
    MySqlParameters: MySqlParametersSchema.describe("The parameters for MySQL.")
      .optional(),
    SqlServerParameters: SqlServerParametersSchema.describe(
      "The parameters for SQL Server.",
    ).optional(),
    SnowflakeParameters: SnowflakeParametersSchema.describe(
      "The parameters for Snowflake.",
    ).optional(),
    AmazonElasticsearchParameters: AmazonElasticsearchParametersSchema.describe(
      "The parameters for OpenSearch.",
    ).optional(),
    AmazonOpenSearchParameters: AmazonOpenSearchParametersSchema.describe(
      "The parameters for OpenSearch.",
    ).optional(),
    PostgreSqlParameters: PostgreSqlParametersSchema.describe(
      "The parameters for PostgreSQL.",
    ).optional(),
    AuroraParameters: AuroraParametersSchema.describe(
      "Parameters for Amazon Aurora.",
    ).optional(),
    S3Parameters: S3ParametersSchema.describe("The parameters for S3.")
      .optional(),
    TrinoParameters: TrinoParametersSchema.describe(
      "The parameters that are required to connect to a Trino data source.",
    ).optional(),
    DatabricksParameters: DatabricksParametersSchema.describe(
      "The parameters that are required to connect to a Databricks data source.",
    ).optional(),
  }).describe(
    "The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.",
  ).optional(),
  Type: z.enum([
    "ADOBE_ANALYTICS",
    "AMAZON_ELASTICSEARCH",
    "AMAZON_OPENSEARCH",
    "ATHENA",
    "AURORA",
    "AURORA_POSTGRESQL",
    "AWS_IOT_ANALYTICS",
    "DATABRICKS",
    "DENODO",
    "DREMIO",
    "DYNAMODB",
    "SAPHANA",
    "DB2_AS400",
    "EXASOL",
    "FILE",
    "FULLY_MANAGED_KNOWLEDGE_BASE",
    "GITHUB",
    "INTERNATIONAL_DATA_CORPORATION",
    "JIRA",
    "MARIADB",
    "MYSQL",
    "ORACLE",
    "POSTGRESQL",
    "PRESTO",
    "QBUSINESS",
    "REDSHIFT",
    "S3",
    "S3_TABLES",
    "S3_KNOWLEDGE_BASE",
    "SALESFORCE",
    "SERVICENOW",
    "SNOWFLAKE",
    "SPARK",
    "SPICE",
    "SQLSERVER",
    "TERADATA",
    "TIMESTREAM",
    "TWITTER",
    "BIGQUERY",
    "GOOGLE_ANALYTICS",
    "TRINO",
    "STARBURST",
    "MONGO",
    "MONGO_ATLAS",
    "DOCUMENTDB",
    "APPFLOW",
    "IMPALA",
    "GLUE",
    "GLUE_DATA_CATALOG",
    "GOOGLE_DRIVE",
    "CONFLUENCE",
    "SHAREPOINT",
    "ONE_DRIVE",
    "WEB_CRAWLER",
    "BOX",
    "GOOGLESHEETS",
    "ATLAN",
  ]).optional(),
  VpcConnectionProperties: z.object({
    VpcConnectionArn: z.string().describe(
      "The Amazon Resource Name (ARN) for the VPC connection.",
    ).optional(),
  }).describe("VPC connection properties.").optional(),
  AlternateDataSourceParameters: z.array(DataSourceParametersSchema).describe(
    "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the DataSourceParameters structure that's in the request with the structures in the AlternateDataSourceParameters allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the AlternateDataSourceParameters list is null, the Credentials originally used with this DataSourceParameters are automatically allowed.",
  ).optional(),
  AwsAccountId: z.string().min(12).max(12).regex(new RegExp("^[0-9]{12}$"))
    .optional(),
  Permissions: z.array(ResourcePermissionSchema).optional(),
  SslProperties: z.object({
    DisableSsl: z.boolean().describe(
      "A Boolean option to control whether SSL should be disabled.",
    ).optional(),
  }).describe(
    "Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.",
  ).optional(),
  Credentials: z.object({
    SecretArn: z.string().min(1).max(2048).regex(
      new RegExp(
        "^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.",
    ).optional(),
    CopySourceArn: z.string().regex(
      new RegExp(
        "^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource/.+$",
      ),
    ).describe(
      "The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When CopySourceArn is not null, the credential pair from the data source in the ARN is used as the credentials for the DataSourceCredentials structure.",
    ).optional(),
    CredentialPair: CredentialPairSchema.describe(
      "The combination of user name and password that are used as credentials.",
    ).optional(),
    KeyPairCredentials: KeyPairCredentialsSchema.optional(),
    OAuthClientCredentials: OAuthClientCredentialsSchema.optional(),
  }).describe(
    "Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.",
  ).optional(),
  DataSourceId: z.string().optional(),
  Tags: z.array(TagSchema).optional(),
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

/** Swamp extension model for QuickSight DataSource. Registered at `@swamp/aws/quicksight/data-source`. */
export const model = {
  type: "@swamp/aws/quicksight/data-source",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.01.2",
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
      toVersion: "2026.04.03.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.09.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
      description: "No schema changes",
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
      description: "QuickSight DataSource resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a QuickSight DataSource",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Name", "Type"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::QuickSight::DataSource",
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
      description: "Get a QuickSight DataSource",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the QuickSight DataSource",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::QuickSight::DataSource",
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
      description: "Update a QuickSight DataSource",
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
        const idParts = [
          existing.AwsAccountId?.toString(),
          existing.DataSourceId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        const currentState = await readResource(
          "AWS::QuickSight::DataSource",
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
          "AWS::QuickSight::DataSource",
          identifier,
          currentState,
          desiredState,
          ["AwsAccountId", "DataSourceId", "Type"],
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
      description: "Delete a QuickSight DataSource",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the QuickSight DataSource",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::QuickSight::DataSource",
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
          { "primary": ["AwsAccountId", "DataSourceId"] },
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
      description: "Sync QuickSight DataSource state from AWS",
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
        const idParts = [
          existing.AwsAccountId?.toString(),
          existing.DataSourceId?.toString(),
        ];
        if (idParts.some((p) => !p)) {
          throw new Error(
            "Missing primary identifier fields in existing state",
          );
        }
        const identifier = idParts.join("|");
        try {
          const result = await readResource(
            "AWS::QuickSight::DataSource",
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
      description: "List QuickSight DataSource resources",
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
          "AWS::QuickSight::DataSource",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName = item.identifier.replace(/[\/\\]/g, "_").replace(
            /\.\./g,
            "_",
          ).replace(/\0/g, "");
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
