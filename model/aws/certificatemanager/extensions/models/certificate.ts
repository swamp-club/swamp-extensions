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

// Auto-generated extension model for @swamp/aws/certificatemanager/certificate
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for CertificateManager Certificate (AWS::CertificateManager::Certificate).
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
import {
  ACMClient,
  DescribeCertificateCommand,
} from "npm:@aws-sdk/client-acm@3.1197.0";

const DomainValidationOptionSchema = z.object({
  DomainName: z.string().optional(),
  ValidationDomain: z.string().optional(),
  HostedZoneId: z.string().optional(),
});

const TagSchema = z.object({
  Value: z.string().describe("The tag's value."),
  Key: z.string().describe("The tag's key."),
});

const DomainValidationOptionStateSchema = z.object({
  DomainName: z.string(),
  ValidationDomain: z.string(),
  HostedZoneId: z.string(),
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
  CertificateAuthorityArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate.",
  ).optional(),
  CertificateTransparencyLoggingPreference: z.enum(["ENABLED", "DISABLED"])
    .describe(
      "You can opt out of certificate transparency logging by specifying the DISABLED option. Opt in by specifying ENABLED.",
    ).optional(),
  DomainName: z.string().describe(
    "The fully qualified domain name (FQDN), such as www.example.com, with which you want to secure an ACM certificate",
  ).optional(),
  DomainValidationOptions: z.array(DomainValidationOptionSchema).describe(
    "Domain information that domain name registrars use to verify your identity.",
  ).optional(),
  KeyAlgorithm: z.string().describe(
    "Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can identify the certificate.",
  ).optional(),
  SubjectAlternativeNames: z.array(z.string()).describe(
    "Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate.",
  ).optional(),
  ValidationMethod: z.string().describe(
    "The method you want to use to validate that you own or control the domain associated with a public certificate. Valid values are DNS, EMAIL or HTTP",
  ).optional(),
  CertificateExport: z.enum(["ENABLED", "DISABLED"]).describe(
    "Specifies whether the certificate can be exported. ENABLED allows the certificate to be exported, DISABLED prevents export.",
  ).optional(),
  RootHierarchyType: z.enum(["N2_AMAZON_MANAGED", "N2_SFG2_AMAZON_MANAGED"])
    .describe(
      "The Amazon N2 root hierarchy that issues the certificate. Omit for a public TLS certificate. Amazon N2 roots are not trusted by browsers.",
    ).optional(),
  CertificateUsage: z.enum(["CLIENT_AND_SERVER_AUTH", "CLIENT_AUTH_ONLY"])
    .describe(
      "The extended key usage of an Amazon N2 certificate. Valid only with RootHierarchyType. Defaults to CLIENT_AND_SERVER_AUTH. CLIENT_AUTH_ONLY requires N2_AMAZON_MANAGED.",
    ).optional(),
});

const AcmDomainValidationSchema = z.object({
  DomainName: z.string().optional(),
  ValidationDomain: z.string().optional(),
  ValidationStatus: z.string().optional(),
  ValidationMethod: z.string().optional(),
  ResourceRecord: z.object({
    Name: z.string().optional(),
    Type: z.string().optional(),
    Value: z.string().optional(),
  }).optional(),
});

const AcmRenewalSummarySchema = z.object({
  RenewalStatus: z.string().optional(),
  RenewalStatusReason: z.string().optional(),
  UpdatedAt: z.string().optional(),
  DomainValidationOptions: z.array(AcmDomainValidationSchema).optional(),
});

/**
 * Adds the attributes ACM reports for a certificate but CloudFormation does
 * not model: validity window, type, status, renewal eligibility, the
 * resources using it, and the renewal summary.
 */
async function enrichState(
  state: { CertificateArn?: string } & Record<string, unknown>,
  credentials: AwsCredentials,
): Promise<Record<string, unknown>> {
  const arn = state.CertificateArn;
  if (!arn) return state;
  try {
    // disableImdsIfOffEc2 inlined — enrichments run at codegen time, not extension runtime
    if (
      !Deno.env.get("AWS_EC2_METADATA_DISABLED") &&
      !Deno.env.get("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI") &&
      !Deno.env.get("AWS_CONTAINER_CREDENTIALS_FULL_URI")
    ) {
      Deno.env.set("AWS_EC2_METADATA_DISABLED", "true");
    }
    // The certificate lives in the region its ARN names, which is where the
    // CloudControl read found it, whatever the profile or env would resolve.
    const config: Record<string, unknown> = {
      region: arn.split(":")[3] ||
        credentials.region ||
        Deno.env.get("AWS_REGION") ||
        Deno.env.get("AWS_DEFAULT_REGION") ||
        "us-east-1",
    };
    if (credentials.accessKeyId && credentials.secretAccessKey) {
      config.credentials = {
        accessKeyId: credentials.accessKeyId,
        secretAccessKey: credentials.secretAccessKey,
        ...(credentials.sessionToken
          ? { sessionToken: credentials.sessionToken }
          : {}),
      };
    }
    const acmClient = new ACMClient(config);
    let resp;
    try {
      resp = await acmClient.send(
        new DescribeCertificateCommand({ CertificateArn: arn }),
      );
    } finally {
      acmClient.destroy();
    }
    const cert = resp.Certificate;
    if (!cert) return state;
    const renewal = cert.RenewalSummary;
    return {
      ...state,
      NotAfter: cert.NotAfter?.toISOString(),
      NotBefore: cert.NotBefore?.toISOString(),
      Type: cert.Type,
      Status: cert.Status,
      RenewalEligibility: cert.RenewalEligibility,
      InUseBy: cert.InUseBy,
      RenewalSummary: renewal
        ? {
          RenewalStatus: renewal.RenewalStatus,
          RenewalStatusReason: renewal.RenewalStatusReason,
          UpdatedAt: renewal.UpdatedAt?.toISOString(),
          DomainValidationOptions: renewal.DomainValidationOptions?.map((
            d,
          ) => ({
            DomainName: d.DomainName,
            ValidationDomain: d.ValidationDomain,
            ValidationStatus: d.ValidationStatus,
            ValidationMethod: d.ValidationMethod,
            ResourceRecord: d.ResourceRecord,
          })),
        }
        : undefined,
    };
  } catch {
    return state;
  }
}

const StateSchema = z.object({
  CertificateArn: z.string(),
  CertificateAuthorityArn: z.string().optional(),
  CertificateTransparencyLoggingPreference: z.string().optional(),
  DomainName: z.string().optional(),
  DomainValidationOptions: z.array(DomainValidationOptionStateSchema)
    .optional(),
  KeyAlgorithm: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  SubjectAlternativeNames: z.array(z.string()).optional(),
  ValidationMethod: z.string().optional(),
  CertificateExport: z.string().optional(),
  RootHierarchyType: z.string().optional(),
  CertificateUsage: z.string().optional(),
  NotAfter: z.string().optional(),
  NotBefore: z.string().optional(),
  Type: z.string().optional(),
  Status: z.string().optional(),
  RenewalEligibility: z.string().optional(),
  InUseBy: z.array(z.string()).optional(),
  RenewalSummary: AcmRenewalSummarySchema.optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  CertificateAuthorityArn: z.string().describe(
    "The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate.",
  ).optional(),
  CertificateTransparencyLoggingPreference: z.enum(["ENABLED", "DISABLED"])
    .describe(
      "You can opt out of certificate transparency logging by specifying the DISABLED option. Opt in by specifying ENABLED.",
    ).optional(),
  DomainName: z.string().describe(
    "The fully qualified domain name (FQDN), such as www.example.com, with which you want to secure an ACM certificate",
  ).optional(),
  DomainValidationOptions: z.array(DomainValidationOptionSchema).describe(
    "Domain information that domain name registrars use to verify your identity.",
  ).optional(),
  KeyAlgorithm: z.string().describe(
    "Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "Key-value pairs that can identify the certificate.",
  ).optional(),
  SubjectAlternativeNames: z.array(z.string()).describe(
    "Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate.",
  ).optional(),
  ValidationMethod: z.string().describe(
    "The method you want to use to validate that you own or control the domain associated with a public certificate. Valid values are DNS, EMAIL or HTTP",
  ).optional(),
  CertificateExport: z.enum(["ENABLED", "DISABLED"]).describe(
    "Specifies whether the certificate can be exported. ENABLED allows the certificate to be exported, DISABLED prevents export.",
  ).optional(),
  RootHierarchyType: z.enum(["N2_AMAZON_MANAGED", "N2_SFG2_AMAZON_MANAGED"])
    .describe(
      "The Amazon N2 root hierarchy that issues the certificate. Omit for a public TLS certificate. Amazon N2 roots are not trusted by browsers.",
    ).optional(),
  CertificateUsage: z.enum(["CLIENT_AND_SERVER_AUTH", "CLIENT_AUTH_ONLY"])
    .describe(
      "The extended key usage of an Amazon N2 certificate. Valid only with RootHierarchyType. Defaults to CLIENT_AND_SERVER_AUTH. CLIENT_AUTH_ONLY requires N2_AMAZON_MANAGED.",
    ).optional(),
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

/** Swamp extension model for CertificateManager Certificate. Registered at `@swamp/aws/certificatemanager/certificate`. */
export const model = {
  type: "@swamp/aws/certificatemanager/certificate",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.08.14.1",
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
      toVersion: "2026.10.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.24.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.02.1",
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
      toVersion: "2026.11.21.1",
      description: "Added: RootHierarchyType, CertificateUsage",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.26.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.24.1",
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
      description: "CertificateManager Certificate resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a CertificateManager Certificate",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["DomainName"].filter((k) => g[k] === undefined);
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
          "AWS::CertificateManager::Certificate",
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
      description: "Get a CertificateManager Certificate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CertificateManager Certificate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await enrichState(
          await readResource(
            "AWS::CertificateManager::Certificate",
            args.identifier,
            credentials,
          ) as StateData,
          credentials,
        );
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
      description: "Update a CertificateManager Certificate",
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
        const identifier = existing.CertificateArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::CertificateManager::Certificate",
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
          "AWS::CertificateManager::Certificate",
          identifier,
          currentState,
          desiredState,
          [
            "SubjectAlternativeNames",
            "DomainValidationOptions",
            "KeyAlgorithm",
            "DomainName",
            "CertificateAuthorityArn",
            "CertificateExport",
            "RootHierarchyType",
            "CertificateUsage",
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
      description: "Delete a CertificateManager Certificate",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the CertificateManager Certificate",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::CertificateManager::Certificate",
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
          { "primary": ["CertificateArn"] },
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
      description: "Sync CertificateManager Certificate state from AWS",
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
        const identifier = existing.CertificateArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await enrichState(
            await readResource(
              "AWS::CertificateManager::Certificate",
              identifier,
              credentials,
            ) as StateData,
            credentials,
          );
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
      description: "List CertificateManager Certificate resources",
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
          "AWS::CertificateManager::Certificate",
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
            (item.properties?.CertificateArn?.toString() ?? item.identifier)
              .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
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
