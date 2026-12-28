import type { AwsEnrichment, AwsEnrichmentMethodOutput } from "../types.ts";

const USER_NAME_FIELD =
  `    UserName: z.string().min(1).describe("IAM user the key belongs to; defaults to the definition's UserName. The user does not have to be created or managed by swamp").optional(),`;
// Not called accessKeyId: swamp fills an omitted input from the global
// argument of the same name, which here is the caller's own credential.
const TARGET_KEY_FIELD =
  `    targetAccessKeyId: z.string().regex(/^\\w{16,128}$/).describe("ID of the access key to change (not secret), as recorded by listAccessKeys"),`;
const EXPECTED_ACCOUNT_FIELD =
  `    expectedAccountId: z.string().regex(/^[0-9]{12}$/).describe("AWS account ID the caller credentials must belong to"),`;
const MIN_UNUSED_DAYS_FIELD =
  `    minUnusedDays: z.number().int().min(1).describe("Refuse if the key was used less than this many days ago; a key that was never used counts from its creation date. AWS last-used data can lag real use").optional(),`;

const ACCESS_KEY_CHANGE_OUTPUT: AwsEnrichmentMethodOutput = {
  resourceName: "accessKeyChange",
  description:
    "Status of one access key before and after the most recent change made through this model; never contains a secret",
  schemaExport: "AccessKeyChangeOutputSchema",
  lifetime: "infinite",
  garbageCollection: 10,
  instanceKey: { arg: "targetAccessKeyId" },
};

export const enrichment: AwsEnrichment = {
  cfTypeName: "AWS::IAM::User",
  npmImports: {
    "@aws-sdk/client-iam": "npm:@aws-sdk/client-iam@3.1197.0",
    "@aws-sdk/client-sts": "npm:@aws-sdk/client-sts@3.1197.0",
    "@smithy/node-http-handler": "npm:@smithy/node-http-handler@4.9.7",
  },
  customMethods: {
    sourceFile: new URL("./methods.ts", import.meta.url).pathname,
    methods: [
      {
        methodName: "provisionAccessKey",
        description:
          "Provision the one swamp-owned access key on this user after verifying the account, path, tags and attachments; the secret is stored only in a vault, and a re-run reuses the key once its stored secret reads back",
        argumentFields: [
          `    expectedAccountId: z.string().regex(/^[0-9]{12}$/).describe("AWS account ID the caller credentials and user must belong to"),`,
          `    allowedInlinePolicyNames: z.array(z.string()).describe("Inline policies allowed on the user in addition to the declared Policies, e.g. ones attached through the user_policy model").optional(),`,
          `    allowedManagedPolicyArns: z.array(z.string()).describe("Managed policy ARNs allowed on the user in addition to the declared ManagedPolicyArns").optional(),`,
          `    allowedGroups: z.array(z.string()).describe("Groups the user may belong to in addition to the declared Groups").optional(),`,
          `    replaceOwnedKey: z.boolean().describe("Delete the swamp-owned key and create a new one; use when its stored secret is lost. Keys swamp does not own are never touched").optional(),`,
        ],
        functionExport: "provisionAccessKey",
        returnsArray: false,
        ownsResourceWrite: true,
        output: {
          resourceName: "observerAccessKey",
          description:
            "The swamp-owned access key for this user; secretAccessKey is stored in a vault and persisted only as a vault reference",
          schemaExport: "ObserverAccessKeyOutputSchema",
          lifetime: "infinite",
          garbageCollection: 10,
          instanceKey: { arg: "UserName" },
        },
      },
      {
        methodName: "verifyAccessKey",
        description:
          "Verify a provisioned access key authenticates as this user and that the user's policies allow and deny the given actions; records the evidence and fails on any mismatch",
        argumentFields: [
          `    observerAccessKeyId: z.string().describe("Access key ID to verify (not secret; recorded in the evidence). Wire from the observerAccessKey resource's accessKeyId"),`,
          `    observerSecretAccessKey: z.string().meta({ sensitive: true }).describe("Secret for the access key. Wire with an expression reading the observerAccessKey resource's vault reference so it is never typed in plain text"),`,
          `    permittedActions: z.array(z.string()).describe("IAM actions the user must be allowed, e.g. ec2:DescribeInstances").optional(),`,
          `    deniedActions: z.array(z.string()).describe("IAM actions the user must be denied, e.g. iam:CreateAccessKey").optional(),`,
          `    timeoutMs: z.number().int().min(1000).max(120000).describe("Deadline for the whole verification in milliseconds (default: 30000)").optional(),`,
        ],
        functionExport: "verifyAccessKey",
        returnsArray: false,
        ownsResourceWrite: true,
        output: {
          resourceName: "accessVerification",
          description:
            "Evidence from the most recent verifyAccessKey call: caller identity and per-action policy decisions; never contains the secret",
          schemaExport: "AccessVerificationOutputSchema",
          lifetime: "30d",
          garbageCollection: 10,
          instanceKey: { arg: "UserName" },
        },
      },
      {
        methodName: "listAccessKeys",
        description:
          "Record every access key on an existing user with its status, creation date and last-used date, service and region; never returns a secret",
        argumentFields: [
          USER_NAME_FIELD,
          `    expectedAccountId: z.string().regex(/^[0-9]{12}$/).describe("AWS account ID the caller credentials must belong to").optional(),`,
        ],
        functionExport: "listAccessKeys",
        returnsArray: false,
        ownsResourceWrite: true,
        output: {
          resourceName: "accessKeyInventory",
          description:
            "Access keys found on this user by the most recent listAccessKeys call; never contains a secret",
          schemaExport: "AccessKeyInventoryOutputSchema",
          lifetime: "30d",
          garbageCollection: 10,
          instanceKey: { arg: "UserName" },
        },
      },
      {
        methodName: "deactivateAccessKey",
        description:
          "Turn off an existing access key and record its status before and after; does nothing if it is already inactive, and activateAccessKey turns it back on",
        argumentFields: [
          USER_NAME_FIELD,
          TARGET_KEY_FIELD,
          EXPECTED_ACCOUNT_FIELD,
          MIN_UNUSED_DAYS_FIELD,
        ],
        functionExport: "deactivateAccessKey",
        returnsArray: false,
        ownsResourceWrite: true,
        output: ACCESS_KEY_CHANGE_OUTPUT,
      },
      {
        methodName: "activateAccessKey",
        description:
          "Turn an inactive access key back on and record its status before and after; does nothing if it is already active",
        argumentFields: [
          USER_NAME_FIELD,
          TARGET_KEY_FIELD,
          EXPECTED_ACCOUNT_FIELD,
        ],
        functionExport: "activateAccessKey",
        returnsArray: false,
        ownsResourceWrite: true,
        output: ACCESS_KEY_CHANGE_OUTPUT,
      },
      {
        methodName: "deleteAccessKey",
        description:
          "Permanently delete an access key that is already inactive; refuses an active key",
        argumentFields: [
          USER_NAME_FIELD,
          TARGET_KEY_FIELD,
          EXPECTED_ACCOUNT_FIELD,
          MIN_UNUSED_DAYS_FIELD,
        ],
        functionExport: "deleteAccessKey",
        returnsArray: false,
        ownsResourceWrite: true,
        output: ACCESS_KEY_CHANGE_OUTPUT,
      },
    ],
  },
};
