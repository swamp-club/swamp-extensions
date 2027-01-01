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

// Auto-generated extension model for @swamp/gcp/merchantapi/accounts-programs-loyaltyprograms
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Merchant Accounts.Programs.LoyaltyPrograms.
 *
 * A loyalty program for a merchant. For more information, see [Manage loyalty programs](https://developers.google.com/merchant/api/guides/loyalty/loyalty-programs).
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/loyaltyPrograms/${shortName}`;
}

const BASE_URL = "https://merchantapi.googleapis.com/";

const GET_CONFIG = {
  "id": "merchantapi.accounts.programs.loyaltyPrograms.get",
  "path": "accounts/v1/{+name}",
  "httpMethod": "GET",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const INSERT_CONFIG = {
  "id": "merchantapi.accounts.programs.loyaltyPrograms.create",
  "path": "accounts/v1/{+parent}/loyaltyPrograms",
  "httpMethod": "POST",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const PATCH_CONFIG = {
  "id": "merchantapi.accounts.programs.loyaltyPrograms.patch",
  "path": "accounts/v1/{+name}",
  "httpMethod": "PATCH",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
    "updateMask": {
      "location": "query",
    },
  },
} as const;

const DELETE_CONFIG = {
  "id": "merchantapi.accounts.programs.loyaltyPrograms.delete",
  "path": "accounts/v1/{+name}",
  "httpMethod": "DELETE",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "merchantapi.accounts.programs.loyaltyPrograms.list",
  "path": "accounts/v1/{+parent}/loyaltyPrograms",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "pageSize": {
      "location": "query",
    },
    "pageToken": {
      "location": "query",
    },
    "parent": {
      "location": "path",
      "required": true,
    },
  },
} as const;

const _defaultOAuthScopes: string[] = [
  "https://www.googleapis.com/auth/content",
];

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "GCP OAuth2 access token; overrides GCP_ACCESS_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).describe(
    "GCP service account JSON credentials; overrides GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  project: z.string().describe(
    "GCP project ID; overrides GCP_PROJECT / GOOGLE_CLOUD_PROJECT environment variables.",
  ).optional(),
  scopes: z.string().describe(
    "Comma-separated OAuth scopes to request when minting access tokens via gcloud. Defaults to the API's Discovery Document scopes.",
  ).optional(),
  quotaProject: z.string().describe(
    "GCP project ID for quota and billing attribution; sets the x-goog-user-project header. Overrides GOOGLE_CLOUD_QUOTA_PROJECT environment variable. Required for APIs like Cloud Identity when using user credentials.",
  ).optional(),
  apiEndpoint: z.string().describe(
    "Custom API endpoint for emulators; overrides GCP_API_ENDPOINT environment variable. Defaults to the service's production URL.",
  ).optional(),
  loyaltyProgram: z.object({
    advancedSettings: z.object({
      hideDisplayFromMembers: z.boolean().describe(
        "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are matched to the member lists you have shared with Google. If this optional value is not provided, your loyalty benefits are displayed to these users. This setting, currently, only works for paid listings.",
      ).optional(),
      hideDisplayFromNonMembers: z.boolean().describe(
        "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are not matched to any member lists you have shared with Google. If this optional value is not provided, your loyalty benefits will be displayed to these users. This setting, currently, only works for paid listings.",
      ).optional(),
    }).describe(
      "Optional. The settings controlling the behavior of the `LoyaltyProgram`. This includes whether targeted and untargeted loyalty prices are displayed.",
    ).optional(),
    name: z.string().describe(
      "Identifier. The resource name of the `LoyaltyProgram`. Format: `accounts/{account}/programs/{program}/loyaltyPrograms/{loyalty_program}` For example, `accounts/123456/programs/loyalty/loyaltyPrograms/my_loyalty_program`.",
    ).optional(),
    programDescriptions: z.array(z.string()).describe(
      "Required. A list of free-form string descriptions for the `LoyaltyProgram`. A `program_description` should not exceed a length of 39 characters. Only the first program description will be displayed to users.",
    ).optional(),
    programName: z.string().describe(
      "Required. The name of the `LoyaltyProgram` that will be displayed to users. The `program_name` can have a max length of 25 characters.",
    ).optional(),
    regionCodes: z.array(z.string()).describe(
      'Required. The countries where you want to showcase `LoyaltyProgram`. The countries are represented as CLDR region codes (e.g., "US", "CH").',
    ).optional(),
    reviewResult: z.object({
      rejectReason: z.enum([
        "REJECT_REASON_UNSPECIFIED",
        "BROKEN_PROGRAM_LEVEL_URL",
        "BROKEN_PROGRAM_URL",
        "NUMBER_OF_PROGRAM_LEVEL_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_DESCRIPTION_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_DESCRIPTION_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LABEL_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_LABEL_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_NAME_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_LEVEL_NAME_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_NAME_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_NAME_DOES_NOT_MEET_STANDARDS",
        "MEMBER_PRICE_BENEFIT_MISMATCH",
        "MEMBER_SHIPPING_BENEFIT_MISMATCH",
        "RESTRICTED_PARTICIPATION",
        "UNSUPPORTED_COUNTRY",
        "UNSTRUCTURED_PROGRAM",
        "PROMOTIONAL_OFFER_NOT_PROGRAM",
      ]).describe(
        "Output only. Provides a `reject_reason` to indicate the reason the `LoyaltyProgram` was rejected.",
      ).optional(),
      reviewStatus: z.enum([
        "STATE_UNSPECIFIED",
        "UNDER_REVIEW",
        "APPROVED",
        "REJECTED",
      ]).describe(
        "Output only. Indicates the review status of the `LoyaltyProgram`.",
      ).optional(),
    }).describe(
      "Output only. Review result of the `LoyaltyProgram`. After submitting a new or updated `LoyaltyProgram`, the review process will begin and the review status will be UNDER_REVIEW. The `LoyaltyProgram` will be updated to APPROVED or REJECTED once the review is complete.",
    ).optional(),
    signupUrl: z.string().describe(
      "Required. Signup URL for the `LoyaltyProgram`. When the Signup URL from the tier level is missing, this program-level one will be used as a default. This must be a valid URL pattern to be acceptable.",
    ).optional(),
    tiers: z.array(z.object({
      requirements: z.object({
        brandedCard: z.object({
          cardName: z.unknown().describe(
            'Required. Specifies the name of the card (e.g. "Target RedCard") for display purposes.',
          ).optional(),
        }).describe(
          "Requirement to have a branded card to join the tier and use it during checkout to receive benefits.",
        ).optional(),
        freeToJoin: z.boolean().describe(
          "Whether the tier is free to join or not.",
        ).optional(),
        loyaltyPointAccumulation: z.object({
          frequency: z.unknown().describe(
            "Optional. The earning frequency of the points, for example per year, per month. The field does not need to be set if the points are total accumulated or lifetime points.",
          ).optional(),
          pointAmount: z.unknown().describe(
            "Required. Number of points required.",
          ).optional(),
        }).describe(
          "Requirement to have a certain number of points to qualify as a member of the tier.",
        ).optional(),
        membershipFee: z.object({
          amount: z.unknown().describe(
            "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
          ).optional(),
          frequency: z.unknown().describe(
            "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
          ).optional(),
        }).describe(
          "Requirement to pay a membership fee in order to qualify as a member of the tier.",
        ).optional(),
        orderPlacement: z.object({
          frequency: z.unknown().describe(
            "Optional. The cadence/frequency for placing these orders, if applicable. For example, orders placed per year. The field does not need to be set if the orders are lifetime orders.",
          ).optional(),
          orderCount: z.unknown().describe(
            "Required. Number of orders required.",
          ).optional(),
        }).describe(
          "Requirement to place a certain number of orders to qualify as a member of the tier.",
        ).optional(),
        purchaseSpending: z.object({
          amount: z.unknown().describe(
            "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
          ).optional(),
          frequency: z.unknown().describe(
            "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
          ).optional(),
        }).describe(
          "Requirement to spend with the merchant in order to qualify as a member of the tier.",
        ).optional(),
      }).describe(
        "Required. Requirements to join/advance to the given membership tier.",
      ).optional(),
      signupUrl: z.string().describe(
        "Optional. Signup URL for the tier. If this optional field is not provided, the program-level signup URL will be used as a default.",
      ).optional(),
      tierBenefits: z.array(z.object({
        otherBenefit: z.unknown().describe(
          'A benefit that is described using a free-form string. Free-form benefits have a maximum length of 39 characters. For example: "Free gift on your birthday".',
        ).optional(),
        structuredBenefit: z.unknown().describe(
          "A specific benefit which is described using metadata rather than a free-form string. For example, a shipping benefit or a points benefit.",
        ).optional(),
      })).describe(
        'Required. A list of benefits for the `LoyaltyProgramTier`. Each benefit is either structured or a free-form string. All tier benefits will be displayed to users as a list. Structured benefits will be used to generate a description of the benefit. For example, a `points_earning_benefit` with a `points_earning_benefit_annotation` of 5 points per $1 spent will be displayed to users as "5 points earned per $1 spent". Each tier allows the following benefits: - One `points_earning_benefit` - One `shipping_benefit` - One `price_benefit` - Up to 10 `points_redemption_benefit` items Free-form strings will be displayed to users as-is. A maximum of 10 free-form string benefits are allowed per tier. These constraints are enforced during API requests.',
      ).optional(),
      tierLabel: z.string().describe(
        "Required. The label of the tier. The label may not contain any spaces and can have a max length of 25 characters.",
      ).optional(),
      tierName: z.string().describe(
        "Required. The name displayed to users for the tier. The `tier_name` can have a max length of 25 characters.",
      ).optional(),
    })).describe(
      "Required. Tiers of the `LoyaltyProgram`. A loyalty program must have at least 1 tier and can have up to 7 tiers.",
    ).optional(),
  }).describe("Required. The `LoyaltyProgram` to create.").optional(),
  programLabel: z.string().describe(
    "Required. A unique identifier for the `LoyaltyProgram`. This `program_label` will not be displayed to users. The `program_label` must not contain spaces. This identifier can have a max length of 25 characters. The `program_label` cannot be changed once set. This `program_label` will be used to generate `loyalty_program.name`, which will have the format: `accounts/{account}/programs/{program}/loyaltyPrograms/{program_label}`.",
  ).optional(),
  advancedSettings: z.object({
    hideDisplayFromMembers: z.boolean().describe(
      "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are matched to the member lists you have shared with Google. If this optional value is not provided, your loyalty benefits are displayed to these users. This setting, currently, only works for paid listings.",
    ).optional(),
    hideDisplayFromNonMembers: z.boolean().describe(
      "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are not matched to any member lists you have shared with Google. If this optional value is not provided, your loyalty benefits will be displayed to these users. This setting, currently, only works for paid listings.",
    ).optional(),
  }).describe(
    "Optional. The settings controlling the behavior of the `LoyaltyProgram`. This includes whether targeted and untargeted loyalty prices are displayed.",
  ).optional(),
  name: z.string().describe(
    "Identifier. The resource name of the `LoyaltyProgram`. Format: `accounts/{account}/programs/{program}/loyaltyPrograms/{loyalty_program}` For example, `accounts/123456/programs/loyalty/loyaltyPrograms/my_loyalty_program`.",
  ).optional(),
  programDescriptions: z.array(z.string()).describe(
    "Required. A list of free-form string descriptions for the `LoyaltyProgram`. A `program_description` should not exceed a length of 39 characters. Only the first program description will be displayed to users.",
  ).optional(),
  programName: z.string().describe(
    "Required. The name of the `LoyaltyProgram` that will be displayed to users. The `program_name` can have a max length of 25 characters.",
  ).optional(),
  regionCodes: z.array(z.string()).describe(
    'Required. The countries where you want to showcase `LoyaltyProgram`. The countries are represented as CLDR region codes (e.g., "US", "CH").',
  ).optional(),
  reviewResult: z.object({
    rejectReason: z.enum([
      "REJECT_REASON_UNSPECIFIED",
      "BROKEN_PROGRAM_LEVEL_URL",
      "BROKEN_PROGRAM_URL",
      "NUMBER_OF_PROGRAM_LEVEL_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_DESCRIPTION_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_DESCRIPTION_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LABEL_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_LABEL_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_NAME_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_LEVEL_NAME_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_NAME_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_NAME_DOES_NOT_MEET_STANDARDS",
      "MEMBER_PRICE_BENEFIT_MISMATCH",
      "MEMBER_SHIPPING_BENEFIT_MISMATCH",
      "RESTRICTED_PARTICIPATION",
      "UNSUPPORTED_COUNTRY",
      "UNSTRUCTURED_PROGRAM",
      "PROMOTIONAL_OFFER_NOT_PROGRAM",
    ]).describe(
      "Output only. Provides a `reject_reason` to indicate the reason the `LoyaltyProgram` was rejected.",
    ).optional(),
    reviewStatus: z.enum([
      "STATE_UNSPECIFIED",
      "UNDER_REVIEW",
      "APPROVED",
      "REJECTED",
    ]).describe(
      "Output only. Indicates the review status of the `LoyaltyProgram`.",
    ).optional(),
  }).describe(
    "Output only. Review result of the `LoyaltyProgram`. After submitting a new or updated `LoyaltyProgram`, the review process will begin and the review status will be UNDER_REVIEW. The `LoyaltyProgram` will be updated to APPROVED or REJECTED once the review is complete.",
  ).optional(),
  signupUrl: z.string().describe(
    "Required. Signup URL for the `LoyaltyProgram`. When the Signup URL from the tier level is missing, this program-level one will be used as a default. This must be a valid URL pattern to be acceptable.",
  ).optional(),
  tiers: z.array(z.object({
    requirements: z.object({
      brandedCard: z.object({
        cardName: z.string().describe(
          'Required. Specifies the name of the card (e.g. "Target RedCard") for display purposes.',
        ).optional(),
      }).describe(
        "Requirement to have a branded card to join the tier and use it during checkout to receive benefits.",
      ).optional(),
      freeToJoin: z.boolean().describe(
        "Whether the tier is free to join or not.",
      ).optional(),
      loyaltyPointAccumulation: z.object({
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The earning frequency of the points, for example per year, per month. The field does not need to be set if the points are total accumulated or lifetime points.",
        ).optional(),
        pointAmount: z.string().describe("Required. Number of points required.")
          .optional(),
      }).describe(
        "Requirement to have a certain number of points to qualify as a member of the tier.",
      ).optional(),
      membershipFee: z.object({
        amount: z.object({
          currencyCode: z.unknown().describe(
            "The three-letter currency code defined in ISO 4217.",
          ).optional(),
          nanos: z.unknown().describe(
            "Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.",
          ).optional(),
          units: z.unknown().describe(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ).optional(),
        }).describe(
          "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
        ).optional(),
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
        ).optional(),
      }).describe(
        "Requirement to pay a membership fee in order to qualify as a member of the tier.",
      ).optional(),
      orderPlacement: z.object({
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The cadence/frequency for placing these orders, if applicable. For example, orders placed per year. The field does not need to be set if the orders are lifetime orders.",
        ).optional(),
        orderCount: z.string().describe("Required. Number of orders required.")
          .optional(),
      }).describe(
        "Requirement to place a certain number of orders to qualify as a member of the tier.",
      ).optional(),
      purchaseSpending: z.object({
        amount: z.object({
          currencyCode: z.unknown().describe(
            "The three-letter currency code defined in ISO 4217.",
          ).optional(),
          nanos: z.unknown().describe(
            "Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.",
          ).optional(),
          units: z.unknown().describe(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ).optional(),
        }).describe(
          "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
        ).optional(),
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
        ).optional(),
      }).describe(
        "Requirement to spend with the merchant in order to qualify as a member of the tier.",
      ).optional(),
    }).describe(
      "Required. Requirements to join/advance to the given membership tier.",
    ).optional(),
    signupUrl: z.string().describe(
      "Optional. Signup URL for the tier. If this optional field is not provided, the program-level signup URL will be used as a default.",
    ).optional(),
    tierBenefits: z.array(z.object({
      otherBenefit: z.string().describe(
        'A benefit that is described using a free-form string. Free-form benefits have a maximum length of 39 characters. For example: "Free gift on your birthday".',
      ).optional(),
      structuredBenefit: z.object({
        customId: z.unknown().describe(
          "Optional. Merchant-provided identifier for the benefit rule.",
        ).optional(),
        pointsEarningBenefit: z.unknown().describe("Points earning benefit.")
          .optional(),
        pointsRedemptionBenefit: z.unknown().describe(
          "Points redemption benefit.",
        ).optional(),
        priceBenefit: z.unknown().describe("Price benefit.").optional(),
        shippingBenefit: z.unknown().describe("Shipping benefit.").optional(),
      }).describe(
        "A specific benefit which is described using metadata rather than a free-form string. For example, a shipping benefit or a points benefit.",
      ).optional(),
    })).describe(
      'Required. A list of benefits for the `LoyaltyProgramTier`. Each benefit is either structured or a free-form string. All tier benefits will be displayed to users as a list. Structured benefits will be used to generate a description of the benefit. For example, a `points_earning_benefit` with a `points_earning_benefit_annotation` of 5 points per $1 spent will be displayed to users as "5 points earned per $1 spent". Each tier allows the following benefits: - One `points_earning_benefit` - One `shipping_benefit` - One `price_benefit` - Up to 10 `points_redemption_benefit` items Free-form strings will be displayed to users as-is. A maximum of 10 free-form string benefits are allowed per tier. These constraints are enforced during API requests.',
    ).optional(),
    tierLabel: z.string().describe(
      "Required. The label of the tier. The label may not contain any spaces and can have a max length of 25 characters.",
    ).optional(),
    tierName: z.string().describe(
      "Required. The name displayed to users for the tier. The `tier_name` can have a max length of 25 characters.",
    ).optional(),
  })).describe(
    "Required. Tiers of the `LoyaltyProgram`. A loyalty program must have at least 1 tier and can have up to 7 tiers.",
  ).optional(),
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
  ).optional(),
});

const StateSchema = z.object({
  advancedSettings: z.object({
    hideDisplayFromMembers: z.boolean(),
    hideDisplayFromNonMembers: z.boolean(),
  }).partial().optional(),
  name: z.string(),
  programDescriptions: z.array(z.string()).optional(),
  programName: z.string().optional(),
  regionCodes: z.array(z.string()).optional(),
  reviewResult: z.object({
    rejectReason: z.string(),
    reviewStatus: z.string(),
  }).partial().optional(),
  signupUrl: z.string().optional(),
  tiers: z.array(
    z.object({
      requirements: z.object({
        brandedCard: z.object({
          cardName: z.string(),
        }).partial(),
        freeToJoin: z.boolean(),
        loyaltyPointAccumulation: z.object({
          frequency: z.string(),
          pointAmount: z.string(),
        }).partial(),
        membershipFee: z.object({
          amount: z.object({
            currencyCode: z.unknown(),
            nanos: z.unknown(),
            units: z.unknown(),
          }).partial(),
          frequency: z.string(),
        }).partial(),
        orderPlacement: z.object({
          frequency: z.string(),
          orderCount: z.string(),
        }).partial(),
        purchaseSpending: z.object({
          amount: z.object({
            currencyCode: z.unknown(),
            nanos: z.unknown(),
            units: z.unknown(),
          }).partial(),
          frequency: z.string(),
        }).partial(),
      }).partial(),
      signupUrl: z.string(),
      tierBenefits: z.array(
        z.object({
          otherBenefit: z.string(),
          structuredBenefit: z.object({
            customId: z.unknown(),
            pointsEarningBenefit: z.unknown(),
            pointsRedemptionBenefit: z.unknown(),
            priceBenefit: z.unknown(),
            shippingBenefit: z.unknown(),
          }).partial(),
        }).partial(),
      ),
      tierLabel: z.string(),
      tierName: z.string(),
    }).partial(),
  ).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  loyaltyProgram: z.object({
    advancedSettings: z.object({
      hideDisplayFromMembers: z.boolean().describe(
        "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are matched to the member lists you have shared with Google. If this optional value is not provided, your loyalty benefits are displayed to these users. This setting, currently, only works for paid listings.",
      ).optional(),
      hideDisplayFromNonMembers: z.boolean().describe(
        "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are not matched to any member lists you have shared with Google. If this optional value is not provided, your loyalty benefits will be displayed to these users. This setting, currently, only works for paid listings.",
      ).optional(),
    }).describe(
      "Optional. The settings controlling the behavior of the `LoyaltyProgram`. This includes whether targeted and untargeted loyalty prices are displayed.",
    ).optional(),
    name: z.string().describe(
      "Identifier. The resource name of the `LoyaltyProgram`. Format: `accounts/{account}/programs/{program}/loyaltyPrograms/{loyalty_program}` For example, `accounts/123456/programs/loyalty/loyaltyPrograms/my_loyalty_program`.",
    ).optional(),
    programDescriptions: z.array(z.string()).describe(
      "Required. A list of free-form string descriptions for the `LoyaltyProgram`. A `program_description` should not exceed a length of 39 characters. Only the first program description will be displayed to users.",
    ).optional(),
    programName: z.string().describe(
      "Required. The name of the `LoyaltyProgram` that will be displayed to users. The `program_name` can have a max length of 25 characters.",
    ).optional(),
    regionCodes: z.array(z.string()).describe(
      'Required. The countries where you want to showcase `LoyaltyProgram`. The countries are represented as CLDR region codes (e.g., "US", "CH").',
    ).optional(),
    reviewResult: z.object({
      rejectReason: z.enum([
        "REJECT_REASON_UNSPECIFIED",
        "BROKEN_PROGRAM_LEVEL_URL",
        "BROKEN_PROGRAM_URL",
        "NUMBER_OF_PROGRAM_LEVEL_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_DESCRIPTION_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_DESCRIPTION_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LABEL_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_LABEL_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_LEVEL_NAME_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_LEVEL_NAME_DOES_NOT_MEET_STANDARDS",
        "PROGRAM_NAME_DOES_NOT_MATCH_WEBSITE",
        "PROGRAM_NAME_DOES_NOT_MEET_STANDARDS",
        "MEMBER_PRICE_BENEFIT_MISMATCH",
        "MEMBER_SHIPPING_BENEFIT_MISMATCH",
        "RESTRICTED_PARTICIPATION",
        "UNSUPPORTED_COUNTRY",
        "UNSTRUCTURED_PROGRAM",
        "PROMOTIONAL_OFFER_NOT_PROGRAM",
      ]).describe(
        "Output only. Provides a `reject_reason` to indicate the reason the `LoyaltyProgram` was rejected.",
      ).optional(),
      reviewStatus: z.enum([
        "STATE_UNSPECIFIED",
        "UNDER_REVIEW",
        "APPROVED",
        "REJECTED",
      ]).describe(
        "Output only. Indicates the review status of the `LoyaltyProgram`.",
      ).optional(),
    }).describe(
      "Output only. Review result of the `LoyaltyProgram`. After submitting a new or updated `LoyaltyProgram`, the review process will begin and the review status will be UNDER_REVIEW. The `LoyaltyProgram` will be updated to APPROVED or REJECTED once the review is complete.",
    ).optional(),
    signupUrl: z.string().describe(
      "Required. Signup URL for the `LoyaltyProgram`. When the Signup URL from the tier level is missing, this program-level one will be used as a default. This must be a valid URL pattern to be acceptable.",
    ).optional(),
    tiers: z.array(z.object({
      requirements: z.object({
        brandedCard: z.object({
          cardName: z.unknown().describe(
            'Required. Specifies the name of the card (e.g. "Target RedCard") for display purposes.',
          ).optional(),
        }).describe(
          "Requirement to have a branded card to join the tier and use it during checkout to receive benefits.",
        ).optional(),
        freeToJoin: z.boolean().describe(
          "Whether the tier is free to join or not.",
        ).optional(),
        loyaltyPointAccumulation: z.object({
          frequency: z.unknown().describe(
            "Optional. The earning frequency of the points, for example per year, per month. The field does not need to be set if the points are total accumulated or lifetime points.",
          ).optional(),
          pointAmount: z.unknown().describe(
            "Required. Number of points required.",
          ).optional(),
        }).describe(
          "Requirement to have a certain number of points to qualify as a member of the tier.",
        ).optional(),
        membershipFee: z.object({
          amount: z.unknown().describe(
            "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
          ).optional(),
          frequency: z.unknown().describe(
            "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
          ).optional(),
        }).describe(
          "Requirement to pay a membership fee in order to qualify as a member of the tier.",
        ).optional(),
        orderPlacement: z.object({
          frequency: z.unknown().describe(
            "Optional. The cadence/frequency for placing these orders, if applicable. For example, orders placed per year. The field does not need to be set if the orders are lifetime orders.",
          ).optional(),
          orderCount: z.unknown().describe(
            "Required. Number of orders required.",
          ).optional(),
        }).describe(
          "Requirement to place a certain number of orders to qualify as a member of the tier.",
        ).optional(),
        purchaseSpending: z.object({
          amount: z.unknown().describe(
            "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
          ).optional(),
          frequency: z.unknown().describe(
            "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
          ).optional(),
        }).describe(
          "Requirement to spend with the merchant in order to qualify as a member of the tier.",
        ).optional(),
      }).describe(
        "Required. Requirements to join/advance to the given membership tier.",
      ).optional(),
      signupUrl: z.string().describe(
        "Optional. Signup URL for the tier. If this optional field is not provided, the program-level signup URL will be used as a default.",
      ).optional(),
      tierBenefits: z.array(z.object({
        otherBenefit: z.unknown().describe(
          'A benefit that is described using a free-form string. Free-form benefits have a maximum length of 39 characters. For example: "Free gift on your birthday".',
        ).optional(),
        structuredBenefit: z.unknown().describe(
          "A specific benefit which is described using metadata rather than a free-form string. For example, a shipping benefit or a points benefit.",
        ).optional(),
      })).describe(
        'Required. A list of benefits for the `LoyaltyProgramTier`. Each benefit is either structured or a free-form string. All tier benefits will be displayed to users as a list. Structured benefits will be used to generate a description of the benefit. For example, a `points_earning_benefit` with a `points_earning_benefit_annotation` of 5 points per $1 spent will be displayed to users as "5 points earned per $1 spent". Each tier allows the following benefits: - One `points_earning_benefit` - One `shipping_benefit` - One `price_benefit` - Up to 10 `points_redemption_benefit` items Free-form strings will be displayed to users as-is. A maximum of 10 free-form string benefits are allowed per tier. These constraints are enforced during API requests.',
      ).optional(),
      tierLabel: z.string().describe(
        "Required. The label of the tier. The label may not contain any spaces and can have a max length of 25 characters.",
      ).optional(),
      tierName: z.string().describe(
        "Required. The name displayed to users for the tier. The `tier_name` can have a max length of 25 characters.",
      ).optional(),
    })).describe(
      "Required. Tiers of the `LoyaltyProgram`. A loyalty program must have at least 1 tier and can have up to 7 tiers.",
    ).optional(),
  }).describe("Required. The `LoyaltyProgram` to create.").optional(),
  programLabel: z.string().describe(
    "Required. A unique identifier for the `LoyaltyProgram`. This `program_label` will not be displayed to users. The `program_label` must not contain spaces. This identifier can have a max length of 25 characters. The `program_label` cannot be changed once set. This `program_label` will be used to generate `loyalty_program.name`, which will have the format: `accounts/{account}/programs/{program}/loyaltyPrograms/{program_label}`.",
  ).optional(),
  advancedSettings: z.object({
    hideDisplayFromMembers: z.boolean().describe(
      "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are matched to the member lists you have shared with Google. If this optional value is not provided, your loyalty benefits are displayed to these users. This setting, currently, only works for paid listings.",
    ).optional(),
    hideDisplayFromNonMembers: z.boolean().describe(
      "Optional. Controls whether your `LoyaltyProgram` benefits are hidden from users who are not matched to any member lists you have shared with Google. If this optional value is not provided, your loyalty benefits will be displayed to these users. This setting, currently, only works for paid listings.",
    ).optional(),
  }).describe(
    "Optional. The settings controlling the behavior of the `LoyaltyProgram`. This includes whether targeted and untargeted loyalty prices are displayed.",
  ).optional(),
  name: z.string().describe(
    "Identifier. The resource name of the `LoyaltyProgram`. Format: `accounts/{account}/programs/{program}/loyaltyPrograms/{loyalty_program}` For example, `accounts/123456/programs/loyalty/loyaltyPrograms/my_loyalty_program`.",
  ).optional(),
  programDescriptions: z.array(z.string()).describe(
    "Required. A list of free-form string descriptions for the `LoyaltyProgram`. A `program_description` should not exceed a length of 39 characters. Only the first program description will be displayed to users.",
  ).optional(),
  programName: z.string().describe(
    "Required. The name of the `LoyaltyProgram` that will be displayed to users. The `program_name` can have a max length of 25 characters.",
  ).optional(),
  regionCodes: z.array(z.string()).describe(
    'Required. The countries where you want to showcase `LoyaltyProgram`. The countries are represented as CLDR region codes (e.g., "US", "CH").',
  ).optional(),
  reviewResult: z.object({
    rejectReason: z.enum([
      "REJECT_REASON_UNSPECIFIED",
      "BROKEN_PROGRAM_LEVEL_URL",
      "BROKEN_PROGRAM_URL",
      "NUMBER_OF_PROGRAM_LEVEL_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_DESCRIPTION_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_DESCRIPTION_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LABEL_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_LEVEL_BENEFIT_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_LABEL_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_LEVEL_NAME_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_LEVEL_NAME_DOES_NOT_MEET_STANDARDS",
      "PROGRAM_NAME_DOES_NOT_MATCH_WEBSITE",
      "PROGRAM_NAME_DOES_NOT_MEET_STANDARDS",
      "MEMBER_PRICE_BENEFIT_MISMATCH",
      "MEMBER_SHIPPING_BENEFIT_MISMATCH",
      "RESTRICTED_PARTICIPATION",
      "UNSUPPORTED_COUNTRY",
      "UNSTRUCTURED_PROGRAM",
      "PROMOTIONAL_OFFER_NOT_PROGRAM",
    ]).describe(
      "Output only. Provides a `reject_reason` to indicate the reason the `LoyaltyProgram` was rejected.",
    ).optional(),
    reviewStatus: z.enum([
      "STATE_UNSPECIFIED",
      "UNDER_REVIEW",
      "APPROVED",
      "REJECTED",
    ]).describe(
      "Output only. Indicates the review status of the `LoyaltyProgram`.",
    ).optional(),
  }).describe(
    "Output only. Review result of the `LoyaltyProgram`. After submitting a new or updated `LoyaltyProgram`, the review process will begin and the review status will be UNDER_REVIEW. The `LoyaltyProgram` will be updated to APPROVED or REJECTED once the review is complete.",
  ).optional(),
  signupUrl: z.string().describe(
    "Required. Signup URL for the `LoyaltyProgram`. When the Signup URL from the tier level is missing, this program-level one will be used as a default. This must be a valid URL pattern to be acceptable.",
  ).optional(),
  tiers: z.array(z.object({
    requirements: z.object({
      brandedCard: z.object({
        cardName: z.string().describe(
          'Required. Specifies the name of the card (e.g. "Target RedCard") for display purposes.',
        ).optional(),
      }).describe(
        "Requirement to have a branded card to join the tier and use it during checkout to receive benefits.",
      ).optional(),
      freeToJoin: z.boolean().describe(
        "Whether the tier is free to join or not.",
      ).optional(),
      loyaltyPointAccumulation: z.object({
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The earning frequency of the points, for example per year, per month. The field does not need to be set if the points are total accumulated or lifetime points.",
        ).optional(),
        pointAmount: z.string().describe("Required. Number of points required.")
          .optional(),
      }).describe(
        "Requirement to have a certain number of points to qualify as a member of the tier.",
      ).optional(),
      membershipFee: z.object({
        amount: z.object({
          currencyCode: z.unknown().describe(
            "The three-letter currency code defined in ISO 4217.",
          ).optional(),
          nanos: z.unknown().describe(
            "Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.",
          ).optional(),
          units: z.unknown().describe(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ).optional(),
        }).describe(
          "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
        ).optional(),
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
        ).optional(),
      }).describe(
        "Requirement to pay a membership fee in order to qualify as a member of the tier.",
      ).optional(),
      orderPlacement: z.object({
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The cadence/frequency for placing these orders, if applicable. For example, orders placed per year. The field does not need to be set if the orders are lifetime orders.",
        ).optional(),
        orderCount: z.string().describe("Required. Number of orders required.")
          .optional(),
      }).describe(
        "Requirement to place a certain number of orders to qualify as a member of the tier.",
      ).optional(),
      purchaseSpending: z.object({
        amount: z.object({
          currencyCode: z.unknown().describe(
            "The three-letter currency code defined in ISO 4217.",
          ).optional(),
          nanos: z.unknown().describe(
            "Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.",
          ).optional(),
          units: z.unknown().describe(
            'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
          ).optional(),
        }).describe(
          "Required. The amount required to pay or spend for the given frequency to qualify as a member of the tier.",
        ).optional(),
        frequency: z.enum([
          "CALENDAR_PERIOD_UNSPECIFIED",
          "DAY",
          "WEEK",
          "FORTNIGHT",
          "MONTH",
          "QUARTER",
          "HALF",
          "YEAR",
        ]).describe(
          "Optional. The frequency of the payment or spending requirement. Example: per year, per month. If unset, a one-time payment is assumed.",
        ).optional(),
      }).describe(
        "Requirement to spend with the merchant in order to qualify as a member of the tier.",
      ).optional(),
    }).describe(
      "Required. Requirements to join/advance to the given membership tier.",
    ).optional(),
    signupUrl: z.string().describe(
      "Optional. Signup URL for the tier. If this optional field is not provided, the program-level signup URL will be used as a default.",
    ).optional(),
    tierBenefits: z.array(z.object({
      otherBenefit: z.string().describe(
        'A benefit that is described using a free-form string. Free-form benefits have a maximum length of 39 characters. For example: "Free gift on your birthday".',
      ).optional(),
      structuredBenefit: z.object({
        customId: z.unknown().describe(
          "Optional. Merchant-provided identifier for the benefit rule.",
        ).optional(),
        pointsEarningBenefit: z.unknown().describe("Points earning benefit.")
          .optional(),
        pointsRedemptionBenefit: z.unknown().describe(
          "Points redemption benefit.",
        ).optional(),
        priceBenefit: z.unknown().describe("Price benefit.").optional(),
        shippingBenefit: z.unknown().describe("Shipping benefit.").optional(),
      }).describe(
        "A specific benefit which is described using metadata rather than a free-form string. For example, a shipping benefit or a points benefit.",
      ).optional(),
    })).describe(
      'Required. A list of benefits for the `LoyaltyProgramTier`. Each benefit is either structured or a free-form string. All tier benefits will be displayed to users as a list. Structured benefits will be used to generate a description of the benefit. For example, a `points_earning_benefit` with a `points_earning_benefit_annotation` of 5 points per $1 spent will be displayed to users as "5 points earned per $1 spent". Each tier allows the following benefits: - One `points_earning_benefit` - One `shipping_benefit` - One `price_benefit` - Up to 10 `points_redemption_benefit` items Free-form strings will be displayed to users as-is. A maximum of 10 free-form string benefits are allowed per tier. These constraints are enforced during API requests.',
    ).optional(),
    tierLabel: z.string().describe(
      "Required. The label of the tier. The label may not contain any spaces and can have a max length of 25 characters.",
    ).optional(),
    tierName: z.string().describe(
      "Required. The name displayed to users for the tier. The `tier_name` can have a max length of 25 characters.",
    ).optional(),
  })).describe(
    "Required. Tiers of the `LoyaltyProgram`. A loyalty program must have at least 1 tier and can have up to 7 tiers.",
  ).optional(),
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessToken",
  "credentialsJson",
  "project",
  "scopes",
  "quotaProject",
  "apiEndpoint",
]);

function _buildGcpCredentials(
  g: Record<string, unknown>,
): ExplicitGcpCredentials {
  return {
    accessToken: g.accessToken as string | undefined,
    credentialsJson: g.credentialsJson as string | undefined,
    project: g.project as string | undefined,
    scopes: typeof g.scopes === "string"
      ? g.scopes.split(",").map((s: string) => s.trim())
      : _defaultOAuthScopes,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud Merchant Accounts.Programs.LoyaltyPrograms. Registered at `@swamp/gcp/merchantapi/accounts-programs-loyaltyprograms`. */
export const model = {
  type: "@swamp/gcp/merchantapi/accounts-programs-loyaltyprograms",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.15.1",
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
      description:
        "A loyalty program for a merchant. For more information, see [Manage loyalty p...",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a loyaltyPrograms",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["parent"] !== undefined) params["parent"] = String(g["parent"]);
        const body: Record<string, unknown> = {};
        if (g["loyaltyProgram"] !== undefined) {
          body["loyaltyProgram"] = g["loyaltyProgram"];
        }
        if (g["programLabel"] !== undefined) {
          body["programLabel"] = g["programLabel"];
        }
        if (g["parent"] !== undefined && g["name"] !== undefined) {
          params["name"] = buildResourceName(
            String(g["parent"]),
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          INSERT_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          {
            listConfig: LIST_CONFIG,
            listParams: {
              "parent": String(body["parent"] ?? g["parent"] ?? ""),
            },
            matchField: "name",
            matchValue: String(g["name"] ?? ""),
          },
          credentials,
        ) as StateData;
        const instanceName = ((g.name ?? result.name)?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a loyaltyPrograms",
      arguments: z.object({
        identifier: z.string().describe("The name of the loyaltyPrograms"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          String(g["parent"] ?? ""),
          args.identifier,
        );
        const result = await readResource(
          baseUrl,
          GET_CONFIG,
          params,
          credentials,
        ) as StateData;
        const instanceName =
          ((g.name ?? result.name)?.toString() ?? args.identifier).replace(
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
      description: "Update loyaltyPrograms attributes",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific loyaltyPrograms by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const params: Record<string, string> = { project: projectId };
        const existingName = existing["name"]?.toString();
        if (existingName && existingName.includes("/")) {
          params["name"] = existingName;
        } else {
          params["name"] = buildResourceName(
            String(g["parent"] ?? ""),
            existingName ?? g["name"]?.toString() ?? "",
          );
        }
        const body: Record<string, unknown> = {};
        if (g["advancedSettings"] !== undefined) {
          body["advancedSettings"] = g["advancedSettings"];
        }
        if (g["programDescriptions"] !== undefined) {
          body["programDescriptions"] = g["programDescriptions"];
        }
        if (g["programName"] !== undefined) {
          body["programName"] = g["programName"];
        }
        if (g["regionCodes"] !== undefined) {
          body["regionCodes"] = g["regionCodes"];
        }
        if (g["reviewResult"] !== undefined) {
          body["reviewResult"] = g["reviewResult"];
        }
        if (g["signupUrl"] !== undefined) body["signupUrl"] = g["signupUrl"];
        if (g["tiers"] !== undefined) body["tiers"] = g["tiers"];
        const updateMaskKeys = Object.keys(body);
        if (updateMaskKeys.length > 0) {
          params["updateMask"] = updateMaskKeys.join(",");
        }
        for (const key of Object.keys(existing)) {
          if (
            key === "fingerprint" || key === "labelFingerprint" ||
            key === "etag" || key.endsWith("Fingerprint")
          ) {
            body[key] = existing[key];
          }
        }
        const result = await updateResource(
          baseUrl,
          PATCH_CONFIG,
          params,
          body,
          GET_CONFIG,
          undefined,
          credentials,
        ) as StateData;
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete the loyaltyPrograms",
      arguments: z.object({
        identifier: z.string().describe("The name of the loyaltyPrograms"),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        params["name"] = buildResourceName(
          String(g["parent"] ?? ""),
          args.identifier,
        );
        const { existed } = await deleteResource(
          baseUrl,
          DELETE_CONFIG,
          params,
          credentials,
        );
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(context, {
          config: DELETE_CONFIG,
          params,
          idPaths: { "name": ["name"] },
          instanceName,
        }, {
          identifier: args.identifier,
          existed,
          status: existed ? "deleted" : "not_found",
          deletedAt: new Date().toISOString(),
        });
      },
    },
    sync: {
      description: "Sync loyaltyPrograms state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific loyaltyPrograms by name (e.g. one discovered by list)",
        ).optional(),
      }),
      execute: async (args: { identifier?: string }, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const instanceName =
          (g.name?.toString() ?? args.identifier ?? "current").replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error(
            "No existing state found - run create, get, or list first",
          );
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        try {
          const params: Record<string, string> = { project: projectId };
          const existingName = existing.name?.toString();
          if (existingName && existingName.includes("/")) {
            params["name"] = existingName;
          } else {
            const shortName = existingName ?? g["name"]?.toString();
            if (!shortName) throw new Error("No identifier found");
            params["name"] = buildResourceName(
              String(g["parent"] ?? ""),
              shortName,
            );
          }
          const result = await readResource(
            baseUrl,
            GET_CONFIG,
            params,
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
      description: "List loyaltyPrograms resources",
      arguments: z.object({
        pageSize: z.number().describe(
          "Optional. The maximum number of `LoyaltyProgram` per page to return. The service may return fewer than this value. If unspecified, a list of 50 `LoyaltyProgram` will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
        ).optional(),
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
      }),
      execute: async (args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["parent"] !== undefined) params["parent"] = String(g["parent"]);
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "loyaltyPrograms",
          (args.maxPages as number | undefined) ?? 10,
          credentials,
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i] as StateData;
          const instanceName = (item.name?.toString() ?? String(i)).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource(
            "state",
            instanceName,
            item,
          );
          dataHandles.push(handle);
        }
        return { dataHandles, result: { count: items.length, nextPageToken } };
      },
    },
  },
};
