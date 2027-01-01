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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-profile-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/policies.
 *
 * A policy at billing profile scope.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/policies/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/policies/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingProfiles/policies",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/policies/default",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingProfileName": "billingProfileName",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
      "2018-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2020-05-01",
        null,
      ],
      [
        "properties.enterpriseAgreementPolicies",
        "2024-04-01",
        null,
      ],
      [
        "properties.enterpriseAgreementPolicies.authenticationType",
        "2024-04-01",
        null,
      ],
      [
        "properties.enterpriseAgreementPolicies.accountOwnerViewCharges",
        "2024-04-01",
        null,
      ],
      [
        "properties.enterpriseAgreementPolicies.departmentAdminViewCharges",
        "2024-04-01",
        null,
      ],
      [
        "properties.invoiceSectionLabelManagement",
        "2024-04-01",
        null,
      ],
      [
        "properties.marketplacePurchases",
        "2020-05-01",
        null,
      ],
      [
        "properties.reservationPurchases",
        "2020-05-01",
        null,
      ],
      [
        "properties.savingsPlanPurchases",
        "2024-04-01",
        null,
      ],
      [
        "properties.viewCharges",
        "2020-05-01",
        null,
      ],
      [
        "properties.policies",
        "2024-04-01",
        null,
      ],
      [
        "properties.policies[].name",
        "2024-04-01",
        null,
      ],
      [
        "properties.policies[].value",
        "2024-04-01",
        null,
      ],
      [
        "properties.policies[].policyType",
        "2024-04-01",
        null,
      ],
      [
        "properties.policies[].scope",
        "2024-04-01",
        null,
      ],
      [
        "tags",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BillingProfilePolicyPropertiesEnterpriseAgreementPoliciesInput = z.object(
  {
    "authenticationType": z.string().describe(
      "The state showing the enrollment auth level. Known values: Other, MicrosoftAccountOnly, MixedAccount, OrganizationalAccountCrossTenant, OrganizationalAccountOnly.",
    ).nullish(),
    "accountOwnerViewCharges": z.string().describe(
      "The policy that controls whether account owner can view charges. Known values: Other, Allowed, Disabled, NotAllowed.",
    ).nullish(),
    "departmentAdminViewCharges": z.string().describe(
      "The policy that controls whether department admin can view charges. Known values: Other, Allowed, Disabled, NotAllowed.",
    ).nullish(),
  },
);

const PolicySummaryInput = z.object({
  "name": z.string().describe("The name of the policy.").nullish(),
  "value": z.string().describe("The value of the policy.").nullish(),
  "policyType": z.string().describe(
    "The type of the policy. Known values: Other, UserControlled, SystemControlled.",
  ).nullish(),
  "scope": z.string().describe("The scope at which the policy is defined.")
    .nullish(),
});

const BillingProfilePolicyPropertiesInput = z.object({
  "enterpriseAgreementPolicies":
    BillingProfilePolicyPropertiesEnterpriseAgreementPoliciesInput.describe(
      "The policies for Enterprise Agreement enrollments.",
    ).nullish(),
  "invoiceSectionLabelManagement": z.string().describe(
    "The policy that controls invoice section label management at invoice section scope. This is allowed by default. Known values: Other, Allowed, NotAllowed.",
  ).nullish(),
  "marketplacePurchases": z.string().describe(
    "The policy that controls whether Azure marketplace purchases are allowed. Known values: Other, AllAllowed, Disabled, NotAllowed, OnlyFreeAllowed.",
  ).nullish(),
  "reservationPurchases": z.string().describe(
    "The policy that controls whether Azure reservation purchases are allowed. Known values: Other, Allowed, Disabled, NotAllowed.",
  ).nullish(),
  "savingsPlanPurchases": z.string().describe(
    "The policy that controls whether users with Azure savings plan purchase are allowed. Known values: Other, Allowed, Disabled, NotAllowed.",
  ).nullish(),
  "viewCharges": z.string().describe(
    "The policy that controls whether the users in customer's organization can view charges at pay-as-you-go prices. Known values: Other, Allowed, NotAllowed.",
  ).nullish(),
  "policies": z.array(PolicySummaryInput).describe(
    "List of all policies defined at the billing scope.",
  ).nullish(),
});

const BillingProfilePolicyPropertiesEnterpriseAgreementPoliciesCreate:
  z.ZodType = z.object({
    "authenticationType": z.string().nullish(),
    "accountOwnerViewCharges": z.string().nullish(),
    "departmentAdminViewCharges": z.string().nullish(),
  });

const PolicySummaryCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "policyType": z.string().nullish(),
  "scope": z.string().nullish(),
});

const BillingProfilePolicyPropertiesCreate: z.ZodType = z.object({
  "enterpriseAgreementPolicies":
    BillingProfilePolicyPropertiesEnterpriseAgreementPoliciesCreate.nullish(),
  "invoiceSectionLabelManagement": z.string().nullish(),
  "marketplacePurchases": z.string().nullish(),
  "reservationPurchases": z.string().nullish(),
  "savingsPlanPurchases": z.string().nullish(),
  "viewCharges": z.string().nullish(),
  "policies": z.array(PolicySummaryCreate).nullish(),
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

const BillingProfilePolicyPropertiesEnterpriseAgreementPolicies = z.looseObject(
  {
    "authenticationType": z.string().describe(
      "The state showing the enrollment auth level.",
    ).nullish(),
    "accountOwnerViewCharges": z.string().describe(
      "The policy that controls whether account owner can view charges.",
    ).nullish(),
    "departmentAdminViewCharges": z.string().describe(
      "The policy that controls whether department admin can view charges.",
    ).nullish(),
  },
);

const PolicySummary = z.looseObject({
  "name": z.string().describe("The name of the policy.").nullish(),
  "value": z.string().describe("The value of the policy.").nullish(),
  "policyType": z.string().describe("The type of the policy.").nullish(),
  "scope": z.string().describe("The scope at which the policy is defined.")
    .nullish(),
});

const BillingProfilePolicyProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "enterpriseAgreementPolicies":
    BillingProfilePolicyPropertiesEnterpriseAgreementPolicies.describe(
      "The policies for Enterprise Agreement enrollments.",
    ).nullish(),
  "invoiceSectionLabelManagement": z.string().describe(
    "The policy that controls invoice section label management at invoice section scope. This is allowed by default.",
  ).nullish(),
  "marketplacePurchases": z.string().describe(
    "The policy that controls whether Azure marketplace purchases are allowed.",
  ).nullish(),
  "reservationPurchases": z.string().describe(
    "The policy that controls whether Azure reservation purchases are allowed.",
  ).nullish(),
  "savingsPlanPurchases": z.string().describe(
    "The policy that controls whether users with Azure savings plan purchase are allowed.",
  ).nullish(),
  "viewCharges": z.string().describe(
    "The policy that controls whether the users in customer's organization can view charges at pay-as-you-go prices.",
  ).nullish(),
  "policies": z.array(PolicySummary).describe(
    "List of all policies defined at the billing scope.",
  ).nullish(),
});

const BillingProfilePolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingProfilePolicyProperties.describe(
    "A policy at billing profile scope.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BillingProfilePolicyPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "billingProfileName": z.string().describe(
    "Path parameter billingProfileName.",
  ).optional(),
  "properties": BillingProfilePolicyPropertiesInput.describe(
    "A policy at billing profile scope.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingProfiles/policies. Registered at `@swamp/azure/billing/billing-account-billing-profile-policy`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-profile-policy",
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
        "Microsoft.Billing/billingAccounts/billingProfiles/policies as last read from Azure",
      schema: BillingProfilePolicy,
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
    create: {
      description:
        "Create the billing-account-billing-profile-policy, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Lists the policies for a billing profile. This operation is supported only for billing accounts with agreement type Microsoft Customer Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-profile-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
