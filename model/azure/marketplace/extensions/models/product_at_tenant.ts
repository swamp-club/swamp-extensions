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

// Auto-generated extension model for @swamp/azure/marketplace/product-at-tenant
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/products.
 *
 * Product resource
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/products/{productId}",
    "lro": false,
    "query": [
      {
        "arg": "market",
        "wire": "market",
      },
      {
        "arg": "includeStopSoldPlans",
        "wire": "includeStopSoldPlans",
      },
      {
        "arg": "language",
        "wire": "language",
      },
      {
        "arg": "pricingAudience",
        "wire": "pricingAudience",
      },
      {
        "arg": "includeHiddenPlans",
        "wire": "includeHiddenPlans",
      },
      {
        "arg": "includeServiceInstructionTemplates",
        "wire": "includeServiceInstructionTemplates",
      },
      {
        "arg": "planId",
        "wire": "planId",
      },
      {
        "arg": "skuId",
        "wire": "skuId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
    ],
  },
  "checkUserHasReview": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Marketplace/products/{uniqueProductId}/checkUserHasReview",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-01-preview",
    ],
    "pathArgs": {
      "uniqueProductId": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "products",
    "instancePath": "/providers/Microsoft.Marketplace/products/{productId}",
    "pathParams": {
      "productId": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const Attribute = z.looseObject({
  "key": z.string().describe("The attribute key").nullish(),
  "value": z.string().describe("The attribute value").nullish(),
});

const PreviewImage = z.looseObject({
  "caption": z.string().describe("Image caption").nullish(),
  "uri": z.string().describe("Image uri").nullish(),
  "imagePurpose": z.string().describe("Purpose of the image").nullish(),
});

const ProductVideo = z.looseObject({
  "caption": z.string().describe("Video Caption").nullish(),
  "uri": z.string().describe("Video uri").nullish(),
  "videoPurpose": z.string().describe("Video purpose").nullish(),
  "previewImage": PreviewImage.describe("Preview image").nullish(),
});

const Image = z.looseObject({
  "id": z.string().describe("Image id").nullish(),
  "uri": z.string().describe("Image uri").nullish(),
  "type": z.string().describe("Image type").nullish(),
});

const ImageGroup = z.looseObject({
  "context": z.string().describe("Context of the image group").nullish(),
  "items": z.array(Image).describe("List of images").nullish(),
});

const LinkProperties = z.looseObject({
  "id": z.string().describe("Id of the link").nullish(),
  "displayName": z.string().describe("Display name of the link").nullish(),
  "uri": z.string().describe("Uri of the link").nullish(),
});

const StopSellInfo = z.looseObject({
  "startDate": z.string().describe(
    "A value indicating when the sale of this item is going to be stopped",
  ).nullish(),
  "reason": z.string().describe(
    "Specifies the business or technical justification for discontinuing product sales in the marketplace.\n- `EndOfSupport` - Product lifecycle has reached end-of-support status with no further updates or maintenance\n- `SecurityIssue` - Critical security vulnerability or compliance issue requiring immediate sales suspension\n- `Other` - Alternative business reason not covered by standard discontinuation categories",
  ).nullish(),
  "alternativeOfferId": z.string().describe(
    "A value indicating an ID of an alternative offer provided by the same publisher",
  ).nullish(),
  "alternativePlanId": z.string().describe(
    "A value indicating an ID of an alternative plan of the same offer",
  ).nullish(),
});

const MarketingMaterial = z.looseObject({
  "path": z.string().describe("Path to the marketing site").nullish(),
  "learnUri": z.string().describe("Path to the learn site").nullish(),
});

const Artifact = z.looseObject({
  "name": z.string().describe("Artifact name").nullish(),
  "uri": z.string().describe("Artifact uri").nullish(),
  "artifactType": z.string().describe(
    "Defines the artifact resource type and its role in the marketplace offering deployment process.\n- `Template` - Primary Azure Resource Manager template containing the main deployment configuration\n- `Fragment` - Nested Azure Resource Manager template referenced by the primary template for modular deployments\n- `Custom` - Publisher-defined artifact with specialized deployment or configuration requirements\n- `Metadata` - Supplementary information and configuration data supporting the deployment process",
  ).nullish(),
});

const PlanMetadata = z.looseObject({
  "generation": z.string().describe(
    "The VM image generation (applicable to Virtual Machine products only)",
  ).nullish(),
  "altStackReference": z.string().describe(
    "Pointing to a planId which holds the alternative stack reference",
  ).nullish(),
});

const Price = z.looseObject({
  "currencyCode": z.string().describe("Currency code i.e. 'USD'").nullish(),
  "isPiRequired": z.boolean().describe(
    "A value indicating whether a payment instrument is required",
  ).nullish(),
  "listPrice": z.number().describe("Retail price for the item").nullish(),
  "msrp": z.number().describe(
    "Manufacturer's suggested retail price for the item",
  ).nullish(),
});

const IncludedQuantityProperty = z.looseObject({
  "termId": z.string().describe("Term id").nullish(),
  "quantity": z.string().describe("Included quantity").nullish(),
});

const Meter = z.looseObject({
  "meterId": z.string().describe("Meter id").nullish(),
  "partNumber": z.string().describe("Compute part number").nullish(),
  "consumptionResourceId": z.string().describe("Consumption resource id")
    .nullish(),
  "price": Price.describe("Retail price with currency").nullish(),
  "type": z.string().describe("Type of this meter").nullish(),
  "includedQuantityProperties": z.array(IncludedQuantityProperty).describe(
    "Included quantity properties",
  ).nullish(),
});

const TermDescriptionParameter = z.looseObject({
  "parameter": z.string().describe("Description parameter").nullish(),
  "value": z.string().describe("Parameter's value").nullish(),
});

const ProrationPolicy = z.looseObject({
  "minimumProratedUnits": z.string().describe("Minimum prorated units")
    .nullish(),
});

const BillingPlan = z.looseObject({
  "billingPeriod": z.string().describe("Billing period").nullish(),
  "title": z.string().describe("Title of the billing plan").nullish(),
  "description": z.string().describe("Description of the billing plan")
    .nullish(),
  "price": Price.describe("Retail price with currency").nullish(),
});

const LifecyclePolicy = z.looseObject({
  "graceDuration": z.string().describe(
    "Grace period duration where customers retain access to their product. Examples: 'P1M' (1 month), 'P30D' (30 days), 'P0D' (0 days)",
  ).nullish(),
  "inactiveDuration": z.string().describe("Inactive period duration").nullish(),
  "lockoutDuration": z.string().describe("Lockout period duration").nullish(),
});

const Term = z.looseObject({
  "termDescriptionParameters": z.array(TermDescriptionParameter).describe(
    "Term description parameters",
  ).nullish(),
  "termId": z.string().describe("Term id").nullish(),
  "termUnit": z.string().describe("Term unit").nullish(),
  "prorationPolicy": ProrationPolicy.describe(
    "Defines the rules for calculating prorated charges or refunds for a subscription.",
  ).nullish(),
  "termDescription": z.string().describe("Term description").nullish(),
  "price": Price.describe("Retail price with currency").nullish(),
  "renewTermId": z.string().describe("Renew term id").nullish(),
  "renewTermUnits": z.string().describe("Renew term units").nullish(),
  "billingPlan": BillingPlan.describe("Billing Plan").nullish(),
  "renewToTermBillingPlan": z.string().describe("Renew Billing Plan").nullish(),
  "isAutorenewable": z.boolean().describe("Indicates if autorenew is enabled")
    .nullish(),
  "lifecyclePolicy": LifecyclePolicy.describe(
    "Defines the lifecycle management policy for the term",
  ).nullish(),
  "productCode": z.string().describe("Product code for this term").nullish(),
  "state": z.string().describe("Term state").nullish(),
  "actions": z.array(z.string()).describe("Term Actions").nullish(),
});

const PrerequisiteProduct = z.looseObject({
  "basePlanId": z.string().describe("Base plan id").nullish(),
  "minSeats": z.number().int().describe("Minimum seats").nullish(),
  "maxSeats": z.number().int().describe("Maximum seats").nullish(),
});

const MinMaxSeatsConstraint = z.looseObject({
  "type": z.string().describe("Constraint type").nullish(),
  "minSeats": z.number().int().describe("Minimum seats").nullish(),
  "maxSeats": z.number().int().describe("Maximum seats").nullish(),
});

const LookbackWindow = z.looseObject({
  "type": z.string().describe("Lookback window type").nullish(),
  "period": z.string().describe("Lookback window period").nullish(),
});

const PrerequisiteConstraint = z.looseObject({
  "products": z.array(PrerequisiteProduct).describe("Prerequisite products")
    .nullish(),
  "seatConstraint": MinMaxSeatsConstraint.describe("Seat constraint").nullish(),
  "lookbackWindow": LookbackWindow.describe("Lookback window").nullish(),
});

const PrerequisiteConstraints = z.looseObject({
  "mustHaveAll": PrerequisiteConstraint.describe(
    "Constraint requiring all of the specified prerequisites to be met",
  ).nullish(),
  "mustHaveAny": PrerequisiteConstraint.describe(
    "Constraint requiring any of the specified prerequisites to be met",
  ).nullish(),
  "mustHaveNone": PrerequisiteConstraint.describe(
    "Constraint requiring none of the specified prerequisites to be met",
  ).nullish(),
});

const SubscriptionStatusConstraints = z.looseObject({
  "requireAnyOf": z.array(z.string()).describe(
    "List of subscription statuses of which any must be satisfied",
  ).nullish(),
});

const PricingBenefit = z.looseObject({
  "rank": z.number().int().describe("Rank of the pricing benefit").nullish(),
  "type": z.string().describe(
    "Type of the pricing benefit (e.g. PercentDiscount)",
  ).nullish(),
  "value": z.number().describe(
    "Value of the pricing benefit (e.g. 0.2 for a 20% discount)",
  ).nullish(),
});

const Availability = z.looseObject({
  "id": z.string().describe("The document id").nullish(),
  "actions": z.array(z.string()).describe("List of allowed actions").nullish(),
  "meter": Meter.describe("Applicable billing meter information").nullish(),
  "pricingAudience": z.string().describe(
    "Specifies the distribution channel and customer segment for product pricing and availability. Possible values:\n- `Direct-Commercial` - Available through direct Azure Marketplace purchases for commercial customers without intermediaries like partners or resellers\n- `Partner-Commercial` - Available through Cloud Solution Provider partner channel for reseller distribution",
  ).nullish(),
  "terms": z.array(Term).describe("List of applicable terms").nullish(),
  "hasFreeTrials": z.boolean().describe(
    "A value indicating whether it has free trials",
  ).nullish(),
  "consumptionUnitType": z.string().describe("Consumption unit type").nullish(),
  "displayRank": z.number().int().describe("Display rank").nullish(),
  "prerequisiteConstraints": PrerequisiteConstraints.describe(
    "Prerequisite constraints for the availability",
  ).nullish(),
  "subscriptionStatusConstraints": SubscriptionStatusConstraints.describe(
    "Subscription status eligibility constraints for the availability",
  ).nullish(),
  "pricingBenefit": PricingBenefit.describe(
    "Pricing benefit applicable to the availability (e.g. percent discounts)",
  ).nullish(),
});

const BillingComponent = z.looseObject({
  "billingTag": z.string().describe("Billing Tag").nullish(),
});

const PurchaseDurationDiscount = z.looseObject({
  "duration": z.string().describe("The duration").nullish(),
  "discountPercentage": z.number().describe("The discount percentage")
    .nullish(),
});

const SkuProperties = z.looseObject({
  "category": z.string().describe("The sku category").nullish(),
  "dataDiskType": z.string().describe("The data disk type, such as 'Ssd'")
    .nullish(),
  "diskType": z.string().describe("The disk type, such as 'Ssd'").nullish(),
  "numberOfCores": z.string().describe("The number of cores").nullish(),
  "ram": z.string().describe("The RAM").nullish(),
  "vCpu": z.string().describe("The number of virtual CPUs").nullish(),
  "armSkuName": z.string().describe("The ARM SKU name").nullish(),
  "accessTier": z.string().describe("The access tier, such as 'Standard'")
    .nullish(),
});

const OfferingProperties = z.looseObject({
  "productCode": z.string().describe("The product code (UPN)").nullish(),
  "termId": z.string().describe("The term id").nullish(),
  "meterType": z.string().describe("The meter type").nullish(),
  "billingMeterId": z.string().describe("The billing meter id").nullish(),
  "offeringId": z.string().describe("The offering id").nullish(),
  "type": z.string().describe("Entitlement, Consumption or Reservation")
    .nullish(),
});

const FulfillmentAttributes = z.looseObject({
  "fulfillmentTiming": z.string().describe(
    "Timing configuration for product fulfillment",
  ).nullish(),
  "fulfillmentDelayMitigation": z.string().describe(
    "Mitigation explanation for delayed fulfillment",
  ).nullish(),
});

const ProductFulfillmentConfig = z.looseObject({
  "productSkuId": z.string().describe(
    "Product and SKU ID for bundled products included with the license",
  ).nullish(),
  "defaultKeyActivationCount": z.number().int().describe(
    "Quantity of the bundled product per license ",
  ).nullish(),
});

const FulfillmentData = z.looseObject({
  "fulfillmentType": z.string().describe(
    "Differentiates between fulfillment types",
  ).nullish(),
  "attributes": FulfillmentAttributes.describe("Fulfillment attributes")
    .nullish(),
  "additionalProducts": z.array(ProductFulfillmentConfig).describe(
    "Bundled products included defining additional product/SKU combinations",
  ).nullish(),
});

const Benefit = z.looseObject({
  "benefitType": z.string().describe("Benefit type").nullish(),
  "basePlanId": z.string().describe("Base plan ID").nullish(),
  "billingPlan": z.string().describe("Billing plan").nullish(),
  "termDuration": z.string().describe(
    "Term duration. Examples: 'P1M' (1 month), 'P30D' (30 days)",
  ).nullish(),
  "meterType": z.string().describe("Meter type").nullish(),
  "baseProductCode": z.string().describe("Base product code").nullish(),
});

const AssetOwnershipLimit = z.looseObject({
  "type": z.string().describe("Limit type").nullish(),
  "minAssets": z.number().int().describe("Minimum number of assets").nullish(),
  "maxAssets": z.number().int().describe("Maximum number of assets").nullish(),
});

const PrerequisiteSet = z.looseObject({
  "productId": z.string().describe("Product ID").nullish(),
  "skuIds": z.array(z.string()).describe("SKU IDs").nullish(),
});

const MinMaxPercentageSeatsConstraint = z.looseObject({
  "type": z.string().describe("Constraint type").nullish(),
  "minPercentSeats": z.number().describe("Minimum percent seats").nullish(),
  "maxPercentSeats": z.number().describe("Maximum percent seats").nullish(),
});

const Prerequisites = z.looseObject({
  "mustHaveAll": z.array(PrerequisiteSet).describe(
    "Prerequisite sets where all specified SKUs must be owned",
  ).nullish(),
  "mustHaveAny": z.array(PrerequisiteSet).describe(
    "Prerequisite sets where any one of the specified SKUs must be owned",
  ).nullish(),
  "seatConstraints": z.array(MinMaxPercentageSeatsConstraint).describe(
    "Percentage-based seat constraints for prerequisite SKUs",
  ).nullish(),
});

const ConstraintsData = z.looseObject({
  "seatConstraints": z.array(MinMaxSeatsConstraint).describe(
    "Seat constraint configurations defining minimum and maximum seat limits",
  ).nullish(),
  "assetOwnershipLimits": z.array(AssetOwnershipLimit).describe(
    "Asset ownership limits",
  ).nullish(),
  "prerequisiteSkus": Prerequisites.describe("Lists eligible prerequisite SKUs")
    .nullish(),
});

const MeterTypeDescriptionValue = z.looseObject({
  "meterType": z.string().describe("The type of meter").nullish(),
  "unitOfMeasure": z.string().describe("The unit of measurement for the meter")
    .nullish(),
});

const MeterTypeDescription = z.looseObject({
  "key": z.string().describe("Meter Type Description key").nullish(),
  "value": MeterTypeDescriptionValue.describe("Meter type description value")
    .nullish(),
});

const PlanDetails = z.looseObject({
  "planId": z.string().describe("Plan identifier").nullish(),
  "uniquePlanId": z.string().describe(
    "Unique plan identifier which is prefixed by combining uniqueProductId and PlanId with no separator in between",
  ).nullish(),
  "displayName": z.string().describe("Display name of the plan / sku")
    .nullish(),
  "vmArchitectureType": z.string().describe(
    "Specifies the virtual machine processor architecture and generation. Applies exclusively to Virtual Machine product types.\n- `X64Gen1` - x64 processor architecture with Generation 1 virtual machine firmware and BIOS support\n- `X64Gen2` - x64 processor architecture with Generation 2 virtual machine firmware and UEFI support\n- `Arm64` - ARM 64-bit processor architecture optimized for energy efficiency and cloud-native workloads",
  ).nullish(),
  "cspState": z.string().describe(
    "Controls plan availability and partner access within the Microsoft Cloud Solution Provider (CSP) program.\n- `OptIn` - Enables all authorized Cloud Solution Provider partners to resell and deploy the product to customers\n- `OptOut` - Excluded from Cloud Solution Provider program, available only through direct channels\n- `SelectiveOptIn` - Available only to selected Cloud Solution Provider partners for resale and customer deployment",
  ).nullish(),
  "metadata": PlanMetadata.describe("Expanded plan/SKU metadata.").nullish(),
  "altStackReference": z.string().describe("Alternative stack reference")
    .nullish(),
  "stackType": z.string().describe("Stack type : Classic, Gen1, Gen2")
    .nullish(),
  "altArchitectureReference": z.string().describe(
    "The alternative architecture reference",
  ).nullish(),
  "categoryIds": z.array(z.string()).describe("Plan CategoryIds").nullish(),
  "hasProtectedArtifacts": z.boolean().describe(
    "Set to true if plan has artifacts that are to be hidden for non authenticated users",
  ).nullish(),
  "pricingTypes": z.array(z.string()).describe(
    "Indicates the billing models and cost structures available for the plan.\n- `Free` - No charge for plan usage, typically for community editions or basic service tiers\n- `FreeTrial` - Time-limited free access period before transitioning to paid billing model\n- `Byol` - Bring Your Own License model where customers provide existing software licenses\n- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage\n- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing\n- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details\n- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products\n- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products\n- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer",
  ).nullish(),
  "vmSecuritytypes": z.array(z.string()).describe(
    "Defines the security enhancement level for virtual machine deployments. Applies exclusively to Virtual Machine product types.\n- `None` - Standard virtual machine security without additional protection features\n- `Trusted` - Trusted Launch security with secure boot and virtual Trusted Platform Module capabilities\n- `Confidential` - Confidential computing with memory encryption and attestation for sensitive workloads",
  ).nullish(),
  "summary": z.string().describe("The plan summary text").nullish(),
  "description": z.string().describe("Plan / sku description").nullish(),
  "skuId": z.string().describe("The SKU id").nullish(),
  "planType": z.string().describe(
    "Specifies the primary deployment model and hosting architecture for the marketplace product. Currently supported values are:\n- `None` - Unspecified product type, typically used for products without a defined deployment model\n- `DevService` - Development-focused services and tools for software creation workflows\n- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions\n- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure\n- `AzureApplication` - Native Azure applications leveraging platform services and APIs\n- `Container` - Containerized applications deployed through Azure Container Instances or similar services\n- `SaaS` - Software as a Service solutions hosted and managed by the publisher\n- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources\n- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments\n- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations\n- `ContainerApps` - Applications built for Azure Container Apps serverless container platform\n- `VisualStudioExtension` - Extensions that integrate with Visual Studio IDE functionality\n- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions\n- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations\n- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons\n- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components\n- `ConsultingServices` - Professional services offerings including implementation and advisory services\n- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs\n- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities\n- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform\n- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations\n- `AADApps` - Azure Active Directory integrated applications supporting organizational identity\n- `AzureServices` - Native Azure platform services and resource providers\n- `AppService` - Web applications hosted on Azure App Service platform\n- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations\n- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels",
  ).nullish(),
  "displayRank": z.string().describe(
    "The order the plan is displayed in the 'Plans' table",
  ).nullish(),
  "isPrivate": z.boolean().describe(
    "Indication that the plan is accessible to restricted audience only",
  ).nullish(),
  "hasRi": z.boolean().describe(
    "Indication whether the SKU supports reservations",
  ).nullish(),
  "id": z.string().describe("The id").nullish(),
  "availabilities": z.array(Availability).describe(
    "List of availabilities for this plan",
  ).nullish(),
  "uiDefinitionUri": z.string().describe(
    "What blade to open when someone wants to create a marketplace item",
  ).nullish(),
  "artifacts": z.array(Artifact).describe(
    "Files related to the marketplace item",
  ).nullish(),
  "version": z.string().describe("Version of the marketplace item").nullish(),
  "isHidden": z.boolean().describe(
    "A value indicating whether the plan is hidden",
  ).nullish(),
  "isStopSell": z.boolean().describe(
    "A value indicating whether plan has been stopped from selling",
  ).nullish(),
  "stopSellInfo": StopSellInfo.describe(
    "A StopSellInfo object providing stop sell related data",
  ).nullish(),
  "minQuantity": z.number().int().describe("Min quantity").nullish(),
  "maxQuantity": z.number().int().describe("Max quantity").nullish(),
  "isQuantifiable": z.boolean().describe(
    "A value indicating whether the plan is quantifiable",
  ).nullish(),
  "billingComponents": z.array(BillingComponent).describe("Billing components")
    .nullish(),
  "purchaseDurationDiscounts": z.array(PurchaseDurationDiscount).describe(
    "List of purchase duration discounts",
  ).nullish(),
  "isHiddenPrivateOffer": z.boolean().describe(
    "A value indicating whether the plan is used as hidden private offer requiring a quote",
  ).nullish(),
  "certifications": z.array(LinkProperties).describe("List of certifications")
    .nullish(),
  "customerInstruction": z.string().describe(
    "Plan's customer instruction for purchasing",
  ).nullish(),
  "planLabels": z.array(z.string()).describe("Plan labels").nullish(),
  "skuType": z.string().describe("SKU type").nullish(),
  "skuTitle": z.string().describe("Sku title localized").nullish(),
  "location": z.string().describe("SKU location").nullish(),
  "armRegionName": z.string().describe("The Arm region name").nullish(),
  "cloud": z.string().describe("Applicable cloud, such as 'Global'").nullish(),
  "locationType": z.string().describe("The location type, such as 'Region'")
    .nullish(),
  "region": z.string().describe("The region").nullish(),
  "skuGroupId": z.string().describe("The sku group id").nullish(),
  "zone": z.string().describe("The zone, such as 'Zone 1'").nullish(),
  "feature": z.string().describe("The feature, such as 'Spot'").nullish(),
  "serviceType": z.string().describe("The service type").nullish(),
  "skuAttributes": z.array(Attribute).describe(
    "Set of SKU attributes (varies per sku type), where each attribute is represented by a pair of key (attribute name) and value(attribute value)",
  ).nullish(),
  "skuProperties": SkuProperties.describe("The sku properties").nullish(),
  "offeringProperties": z.array(OfferingProperties).describe(
    "SKU price related properties.",
  ).nullish(),
  "hasConsumptionComponents": z.boolean().describe(
    "Indicates if this SKU has consumption components",
  ).nullish(),
  "isEndUserEligible": z.boolean().describe(
    "Indicates if this SKU is available for end users",
  ).nullish(),
  "isAdminEligible": z.boolean().describe(
    "Indicates if this SKU is available for admins",
  ).nullish(),
  "entraIdVersion": z.string().describe(
    "The entra id version for products that come with entra id support",
  ).nullish(),
  "technicalRequirements": z.string().describe("Technical Requirements")
    .nullish(),
  "faqUri": z.string().describe("The URI to the FAQ page").nullish(),
  "fulfillmentData": FulfillmentData.describe(
    "Fulfillment instructions for this SKU",
  ).nullish(),
  "benefits": z.array(Benefit).describe("Provides promotion data").nullish(),
  "constraintsData": ConstraintsData.describe(
    "Contains constraint product properties to determine eligibility",
  ).nullish(),
  "meterTypeDescriptions": z.array(MeterTypeDescription).describe(
    "Meter type descriptions",
  ).nullish(),
  "usageUnit": z.string().describe("Usage unit").nullish(),
  "skuName": z.string().describe("Sku name").nullish(),
});

const ProductDetails = z.looseObject({
  "displayName": z.string().describe("Product display name").nullish(),
  "popularity": z.number().describe("Popularity of the product").nullish(),
  "categoryIds": z.array(z.string()).describe("Array of product categories")
    .nullish(),
  "industryIds": z.array(z.string()).describe(
    "List of industry IDs the item belongs to",
  ).nullish(),
  "publisherId": z.string().describe("Publisher id").nullish(),
  "azureBenefit": z.string().describe(
    "Indicates whether product purchases count toward Azure consumption commitment benefits for enterprise customers.\n- `Eligible` - Product costs apply to Azure consumption commitment benefit calculations and credits\n- `NotEligible` - Product costs do not qualify for Azure consumption commitment benefit programs",
  ).nullish(),
  "badges": z.array(z.string()).describe(
    "Displays certification and qualification badges earned by the product for marketplace visibility.\n- `PreferredSolution` - Microsoft-recognized solution meeting specific quality and partnership criteria\n- `PowerBICertified` - Certified compatibility and integration with Microsoft Power BI platform\n- `AdditionalPurchaseRequirement` - Product requires additional purchases or subscriptions for full functionality",
  ).nullish(),
  "publisherType": z.string().describe(
    "Identifies the publisher relationship to Microsoft for support and partnership classification.\n- `Microsoft` - First-party Microsoft product with direct Microsoft support and development\n- `ThirdParty` - Independent software vendor product with publisher-provided support and maintenance",
  ).nullish(),
  "publishingStage": z.string().describe(
    "Indicates the product availability status and customer access level within Azure Marketplace.\n- `Preview` - Limited availability to selected customers for testing and early access evaluation\n- `Public` - General availability to all Azure Marketplace customers for production deployment",
  ).nullish(),
  "uniqueProductId": z.string().describe("Unique product identifier").nullish(),
  "productType": z.string().describe(
    "Specifies the primary deployment model and hosting architecture for the marketplace product stored in the Marketplace Catalog.\n- `None` - Unspecified product type, typically used for products without a defined deployment model\n- `ManagedApplication` - Azure Managed Applications that deploy and manage resources in customer subscriptions\n- `VirtualMachine` - Pre-configured virtual machine images deployable to Azure compute infrastructure\n- `AzureApplication` - Native Azure applications leveraging platform services and APIs\n- `Container` - Containerized applications deployed through Azure Container Instances or similar services\n- `SaaS` - Software as a Service solutions hosted and managed by the publisher\n- `SolutionTemplate` - Azure Resource Manager templates that provision multiple Azure resources\n- `IotEdgeModules` - Modules designed for deployment to Azure IoT Edge runtime environments\n- `ManagedServices` - Fully managed services where the publisher handles infrastructure and operations\n- `ContainerApps` - Applications built for Azure Container Apps serverless container platform\n- `DynamicsOps` - Microsoft Dynamics 365 Finance and Operations applications and extensions\n- `DynamicsCE` - Microsoft Dynamics 365 Customer Engagement applications and customizations\n- `DynamicsBC` - Microsoft Dynamics 365 Business Central applications and add-ons\n- `PowerBI` - Microsoft Power BI reports, dashboards, and data visualization components\n- `ConsultingServices` - Professional services offerings including implementation and advisory services\n- `CosellOnly` - Products available exclusively through Microsoft co-sell partner programs\n- `CoreVirtualMachine` - Core virtual machine offerings with baseline Azure compute capabilities\n- `PowerBIVisuals` - Custom visualizations for Microsoft Power BI reporting platform\n- `Office365` - Microsoft 365 and Office 365 applications, add-ins, and integrations\n- `AADApps` - Azure Active Directory integrated applications supporting organizational identity\n- `AzureServices` - Native Azure platform services and resource providers\n- `AppService` - Web applications hosted on Azure App Service platform\n- `LogAnalytics` - Azure Monitor Log Analytics solutions and workspace configurations\n- `MicrosoftProduct` - First-party Microsoft products available through marketplace channels",
  ).nullish(),
  "productSubType": z.string().describe("Product sub type").nullish(),
  "productFamily": z.string().describe("Product Family").nullish(),
  "operatingSystems": z.array(z.string()).describe(
    "Operating system info for this product",
  ).nullish(),
  "pricingTypes": z.array(z.string()).describe(
    "Indicates the billing models and cost structures available for the plan.\n- `Free` - No charge for plan usage, typically for community editions or basic service tiers\n- `FreeTrial` - Time-limited free access period before transitioning to paid billing model\n- `Byol` - Bring Your Own License model where customers provide existing software licenses\n- `Payg` - Pay As You Go consumption-based billing calculated on actual resource usage\n- `Ri` - Reserved Instance billing with upfront commitment for discounted long-term pricing\n- `ContactPublisher` - Pricing is not listed and the customer must contact the publisher to obtain pricing details\n- `Freemium` - Free base tier with paid upgrades, applies to Microsoft managed products\n- `RequestPrivateOffer` - Customer must request a private offer to obtain pricing, applies to Marketplace products\n- `PrivateOffer` - Indicates the plan is a promo plan tied to a private offer",
  ).nullish(),
  "publisherDisplayName": z.string().describe("Publisher display name")
    .nullish(),
  "longSummary": z.string().describe("Product long summary").nullish(),
  "summary": z.string().describe("Product summary").nullish(),
  "smallIconUri": z.string().describe("URI to the small product icon")
    .nullish(),
  "description": z.string().describe("The product description text").nullish(),
  "cspLegalTermsUri": z.string().describe(
    "The legal terms of the product for the CSP",
  ).nullish(),
  "privacyPolicyUri": z.string().describe("The privacy policy of the product")
    .nullish(),
  "ratingBuckets": z.array(z.string()).describe(
    "Categorizes products by customer rating thresholds for marketplace filtering and discovery.\n- `AboveOne` - Products with customer ratings exceeding 1.0 stars based on marketplace reviews\n- `AboveTwo` - Products with customer ratings exceeding 2.0 stars based on marketplace reviews\n- `AboveThree` - Products with customer ratings exceeding 3.0 stars based on marketplace reviews\n- `AboveFour` - Products with customer ratings exceeding 4.0 stars based on marketplace reviews",
  ).nullish(),
  "ratingAverage": z.number().describe("Average rating for the offer")
    .nullish(),
  "ratingCount": z.number().int().describe(
    "Total number of ratings for the offer",
  ).nullish(),
  "supportedProducts": z.array(z.string()).describe(
    "Maps to the list of compatible products",
  ).nullish(),
  "applicableProducts": z.array(z.string()).describe(
    "Product categories the offer belongs to",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe(
    "Latest update date of the product",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "List of locations which are available on the SKUs",
  ).nullish(),
  "serviceFamily": z.string().describe(
    "The service family of the product, such as 'Compute'",
  ).nullish(),
  "service": z.string().describe(
    "The service name of the product, such as 'Virtual Machines'",
  ).nullish(),
  "productId": z.string().describe("The unique id of the product").nullish(),
  "hasRiPlans": z.boolean().describe(
    "Indication whether the product has plans with reservations",
  ).nullish(),
  "hasMarketplaceFootprint": z.boolean().describe(
    "Indication if product has a representation in the marketplace",
  ).nullish(),
  "attributes": z.array(Attribute).describe("Set of products attributes")
    .nullish(),
  "offeringType": z.string().describe("Offering type of product family Offers")
    .nullish(),
  "videos": z.array(ProductVideo).describe("List of product videos").nullish(),
  "images": z.array(ImageGroup).describe("List of Images").nullish(),
  "linkedAddIns": z.array(z.string()).describe(
    "List of linked add ins provided for the item",
  ).nullish(),
  "links": z.array(LinkProperties).describe(
    "List of Links provided for the item",
  ).nullish(),
  "language": z.string().describe("The product language").nullish(),
  "hasStandardContractAmendments": z.boolean().describe(
    "A value indicating whether standard contract amendments are present",
  ).nullish(),
  "offerId": z.string().describe("The offer id").nullish(),
  "standardContractAmendmentsRevisionId": z.string().describe(
    "Standard contract amendments for the product",
  ).nullish(),
  "universalAmendmentUrl": z.string().describe(
    "The universal amendment link for an enterprise contract",
  ).nullish(),
  "isPrivate": z.boolean().describe("Indicates if a product is private")
    .nullish(),
  "isStopSell": z.boolean().describe(
    "Indicates if a product is no longer available for sale",
  ).nullish(),
  "legalTermsUri": z.string().describe("Legal terms URI").nullish(),
  "legalTermsType": z.string().describe(
    "Identifies the legal agreement framework governing product licensing and usage terms.\n- `None` - Standard marketplace terms apply without additional legal agreement requirements\n- `EA` - Microsoft Enterprise Agreement terms for volume licensing and enterprise customer deployments",
  ).nullish(),
  "supportUri": z.string().describe("Support uri of the product").nullish(),
  "uiDefinitionUri": z.string().describe("User interface definition uri")
    .nullish(),
  "screenshotUris": z.array(z.string()).describe(
    "List of screenshot image URIs",
  ).nullish(),
  "mediumIconUri": z.string().describe("URI to the medium product icon")
    .nullish(),
  "largeIconUri": z.string().describe("URI to the large product icon")
    .nullish(),
  "wideIconUri": z.string().describe("URI to the wide product icon").nullish(),
  "pricingDetailsUri": z.string().describe("Pricing details uri of the product")
    .nullish(),
  "isReseller": z.boolean().describe(
    "A value indicating whether microsoft is acting as a reseller",
  ).nullish(),
  "productOwnershipSellingMotion": z.string().describe(
    "Product ownership selling motion",
  ).nullish(),
  "disableSendEmailOnPurchase": z.boolean().describe(
    "Indication to disable sending email on purchase",
  ).nullish(),
  "isCoreVm": z.boolean().describe(
    "Indicates if VM was originally a Core Virtual Machine",
  ).nullish(),
  "stopSellInfo": StopSellInfo.describe(
    "A StopSellInfo object providing stop sell related data",
  ).nullish(),
  "marketingMaterial": MarketingMaterial.describe(
    "Includes links to the learning and marketing materials as configured by the publisher",
  ).nullish(),
  "artifacts": z.array(Artifact).describe("List of artifacts").nullish(),
  "plans": z.array(PlanDetails).describe("Full set of plan/SKU attributes")
    .nullish(),
  "hasAddOns": z.boolean().describe("Indicates that the SKU has add-ons")
    .nullish(),
  "productCode": z.string().describe("The product code").nullish(),
});

const ProductSingle = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ProductSingle").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProductDetails.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the product-at-tenant (path parameter productId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Marketplace/products. Registered at `@swamp/azure/marketplace/product-at-tenant`. */
export const model = {
  type: "@swamp/azure/marketplace/product-at-tenant",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: checkUserHasReview",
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
      description: "Microsoft.Marketplace/products as last read from Azure",
      schema: ProductSingle,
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
    get: {
      description: "Gets a single product by tenant.",
      arguments: z.object({
        "market": z.string().describe(
          "Product market value that will be used to fetch the product and affect the returning result.Possible values can be found at https://docs.microsoft.com/en-us/azure/marketplace/marketplace-geo-availability-currencies. Example: 'US'",
        ),
        "includeStopSoldPlans": z.boolean().describe(
          "Indicates whether to include plans that are no longer available for purchase in the response. By default, includeStopSoldPlans is set to FALSE.",
        ).optional(),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "pricingAudience": z.string().describe(
          "Direct-Commercial or Partner-Commercial. This value is used to determine the pricing audience for the product. If not specified, the default value is Direct-Commercial.",
        ).optional(),
        "includeHiddenPlans": z.boolean().describe(
          "Indicates whether to include hidden plans in the response. By default, includeHiddenPlans is set to FALSE.",
        ).optional(),
        "includeServiceInstructionTemplates": z.boolean().describe(
          "Indicates whether to include the product's service instruction templates in the response. By default, includeServiceInstructionTemplates is set to FALSE.",
        ).optional(),
        "planId": z.string().describe(
          "Optional to pass the plan id to filter to a specific plan within the product. If not specified, the response will include all plans of the product.",
        ).optional(),
        "skuId": z.string().describe(
          "Optional to pass the sku id to filter to a specific sku within the product. If not specified, the response will include all skus of the product.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the product-at-tenant is gone.",
      arguments: z.object({
        "market": z.string().describe(
          "Product market value that will be used to fetch the product and affect the returning result.Possible values can be found at https://docs.microsoft.com/en-us/azure/marketplace/marketplace-geo-availability-currencies. Example: 'US'",
        ),
        "includeStopSoldPlans": z.boolean().describe(
          "Indicates whether to include plans that are no longer available for purchase in the response. By default, includeStopSoldPlans is set to FALSE.",
        ).optional(),
        "language": z.string().describe(
          "Language to search, ISO 639-1 two-letter code, possible values - 'en,cs,de,es,fr,hu,it,ja,ko,nl,pl,pt-br,pt-pt,ru,sv,tr,id,zh-hans,zh-hant'. Default is \"en\"",
        ).optional(),
        "pricingAudience": z.string().describe(
          "Direct-Commercial or Partner-Commercial. This value is used to determine the pricing audience for the product. If not specified, the default value is Direct-Commercial.",
        ).optional(),
        "includeHiddenPlans": z.boolean().describe(
          "Indicates whether to include hidden plans in the response. By default, includeHiddenPlans is set to FALSE.",
        ).optional(),
        "includeServiceInstructionTemplates": z.boolean().describe(
          "Indicates whether to include the product's service instruction templates in the response. By default, includeServiceInstructionTemplates is set to FALSE.",
        ).optional(),
        "planId": z.string().describe(
          "Optional to pass the plan id to filter to a specific plan within the product. If not specified, the response will include all plans of the product.",
        ).optional(),
        "skuId": z.string().describe(
          "Optional to pass the sku id to filter to a specific sku within the product. If not specified, the response will include all skus of the product.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "checkUserHasReview": {
      description: "Check user has review.",
      arguments: z.object({
        "market": z.string().describe(
          "Product market value that will be used to fetch the product and affect the returning result.Possible values can be found at https://docs.microsoft.com/en-us/azure/marketplace/marketplace-geo-availability-currencies. Example: 'US'",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkUserHasReview"],
          "checkUserHasReview",
          args,
          true,
        ),
    },
  },
};
