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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations/operations.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/operations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/operations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/operations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType": "providerRegistrations/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/operations/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-02-01-preview",
      "2025-10-01",
      "2024-09-01",
      "2020-11-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "properties",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].name",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].isDataAction",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].origin",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.default",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.default.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.default.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.default.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.default.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.en",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.en.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.en.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.en.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.en.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.cs",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.cs.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.cs.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.cs.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.cs.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.de",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.de.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.de.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.de.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.de.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.es",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.es.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.es.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.es.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.es.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.fr",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.fr.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.fr.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.fr.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.fr.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.hu",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.hu.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.hu.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.hu.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.hu.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.it",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.it.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.it.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.it.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.it.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ja",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ja.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ja.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ja.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ja.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ko",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ko.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ko.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ko.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ko.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.nl",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.nl.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.nl.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.nl.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.nl.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.pl",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.pl.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.pl.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.pl.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.pl.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptBR",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptBR.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptBR.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptBR.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptBR.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptPT",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptPT.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptPT.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptPT.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ptPT.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ru",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ru.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ru.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ru.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.ru.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.sv",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.sv.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.sv.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.sv.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.sv.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHans",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHans.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHans.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHans.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHans.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHant",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHant.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHant.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHant.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.zhHant.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.qpsPloc",
        "2025-10-01",
        null,
      ],
      [
        "properties.contents[].display.qpsPloc.provider",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.qpsPloc.resource",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.qpsPloc.operation",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].display.qpsPloc.description",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].actionType",
        "2024-09-01",
        null,
      ],
      [
        "properties.contents[].properties",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LocalizedOperationDisplayDefinitionDefaultInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionEnInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionCsInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionDeInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionEsInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionFrInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionHuInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionItInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionJaInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionKoInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionNlInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionPlInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionPtBRInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionPtPTInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionRuInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionSvInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionZhHansInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionZhHantInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDisplayDefinitionQpsPlocInput = z.object({
  "provider": z.string().describe("The provider."),
  "resource": z.string().describe("The resource."),
  "operation": z.string().describe("The operation."),
  "description": z.string().describe("The description."),
});

const LocalizedOperationDefinitionDisplayInput = z.object({
  "default": LocalizedOperationDisplayDefinitionDefaultInput.describe(
    "Display information of the operation.",
  ),
  "en": LocalizedOperationDisplayDefinitionEnInput.describe(
    "Display information of the operation for en locale.",
  ).nullish(),
  "cs": LocalizedOperationDisplayDefinitionCsInput.describe(
    "Display information of the operation for cs locale.",
  ).nullish(),
  "de": LocalizedOperationDisplayDefinitionDeInput.describe(
    "Display information of the operation for de locale.",
  ).nullish(),
  "es": LocalizedOperationDisplayDefinitionEsInput.describe(
    "Display information of the operation for es locale.",
  ).nullish(),
  "fr": LocalizedOperationDisplayDefinitionFrInput.describe(
    "Display information of the operation for fr locale.",
  ).nullish(),
  "hu": LocalizedOperationDisplayDefinitionHuInput.describe(
    "Display information of the operation for hu locale.",
  ).nullish(),
  "it": LocalizedOperationDisplayDefinitionItInput.describe(
    "Display information of the operation for it locale.",
  ).nullish(),
  "ja": LocalizedOperationDisplayDefinitionJaInput.describe(
    "Display information of the operation for ja locale.",
  ).nullish(),
  "ko": LocalizedOperationDisplayDefinitionKoInput.describe(
    "Display information of the operation for ko locale.",
  ).nullish(),
  "nl": LocalizedOperationDisplayDefinitionNlInput.describe(
    "Display information of the operation for nl locale.",
  ).nullish(),
  "pl": LocalizedOperationDisplayDefinitionPlInput.describe(
    "Display information of the operation for pl locale.",
  ).nullish(),
  "ptBR": LocalizedOperationDisplayDefinitionPtBRInput.describe(
    "Display information of the operation for pt-BR locale.",
  ).nullish(),
  "ptPT": LocalizedOperationDisplayDefinitionPtPTInput.describe(
    "Display information of the operation for pt-PT locale.",
  ).nullish(),
  "ru": LocalizedOperationDisplayDefinitionRuInput.describe(
    "Display information of the operation for ru locale.",
  ).nullish(),
  "sv": LocalizedOperationDisplayDefinitionSvInput.describe(
    "Display information of the operation for sv locale.",
  ).nullish(),
  "zhHans": LocalizedOperationDisplayDefinitionZhHansInput.describe(
    "Display information of the operation for zh-Hans locale.",
  ).nullish(),
  "zhHant": LocalizedOperationDisplayDefinitionZhHantInput.describe(
    "Display information of the operation for zh-Hant locale.",
  ).nullish(),
  "qpsPloc": LocalizedOperationDisplayDefinitionQpsPlocInput.describe(
    "Display information of the operation for qps-Ploc pseudo locale.",
  ).nullish(),
});

const LocalizedOperationDefinitionInput = z.object({
  "name": z.string().describe("Name of the operation."),
  "isDataAction": z.boolean().describe(
    "Indicates whether the operation applies to data-plane.",
  ).nullish(),
  "origin": z.enum(["NotSpecified", "User", "System"]).describe("The origin.")
    .nullish(),
  "display": LocalizedOperationDefinitionDisplayInput.describe(
    "Display information of the operation.",
  ),
  "actionType": z.enum(["NotSpecified", "Internal"]).describe(
    "The action type.",
  ).nullish(),
  "properties": z.unknown().describe("Anything").nullish(),
});

const OperationsPutContentPropertiesInput = z.object({
  "contents": z.array(LocalizedOperationDefinitionInput).describe(
    "Operations content.",
  ).nullish(),
});

const LocalizedOperationDisplayDefinitionDefaultCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionEnCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionCsCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionDeCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionEsCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionFrCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionHuCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionItCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionJaCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionKoCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionNlCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionPlCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionPtBRCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionPtPTCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionRuCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionSvCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionZhHansCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionZhHantCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDisplayDefinitionQpsPlocCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "resource": z.string().nullish(),
  "operation": z.string().nullish(),
  "description": z.string().nullish(),
});

const LocalizedOperationDefinitionDisplayCreate: z.ZodType = z.object({
  "default": LocalizedOperationDisplayDefinitionDefaultCreate.nullish(),
  "en": LocalizedOperationDisplayDefinitionEnCreate.nullish(),
  "cs": LocalizedOperationDisplayDefinitionCsCreate.nullish(),
  "de": LocalizedOperationDisplayDefinitionDeCreate.nullish(),
  "es": LocalizedOperationDisplayDefinitionEsCreate.nullish(),
  "fr": LocalizedOperationDisplayDefinitionFrCreate.nullish(),
  "hu": LocalizedOperationDisplayDefinitionHuCreate.nullish(),
  "it": LocalizedOperationDisplayDefinitionItCreate.nullish(),
  "ja": LocalizedOperationDisplayDefinitionJaCreate.nullish(),
  "ko": LocalizedOperationDisplayDefinitionKoCreate.nullish(),
  "nl": LocalizedOperationDisplayDefinitionNlCreate.nullish(),
  "pl": LocalizedOperationDisplayDefinitionPlCreate.nullish(),
  "ptBR": LocalizedOperationDisplayDefinitionPtBRCreate.nullish(),
  "ptPT": LocalizedOperationDisplayDefinitionPtPTCreate.nullish(),
  "ru": LocalizedOperationDisplayDefinitionRuCreate.nullish(),
  "sv": LocalizedOperationDisplayDefinitionSvCreate.nullish(),
  "zhHans": LocalizedOperationDisplayDefinitionZhHansCreate.nullish(),
  "zhHant": LocalizedOperationDisplayDefinitionZhHantCreate.nullish(),
  "qpsPloc": LocalizedOperationDisplayDefinitionQpsPlocCreate.nullish(),
});

const LocalizedOperationDefinitionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "isDataAction": z.boolean().nullish(),
  "origin": z.string().nullish(),
  "display": LocalizedOperationDefinitionDisplayCreate.nullish(),
  "actionType": z.string().nullish(),
  "properties": z.unknown().nullish(),
});

const OperationsPutContentPropertiesCreate: z.ZodType = z.object({
  "contents": z.array(LocalizedOperationDefinitionCreate).nullish(),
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

const LocalizedOperationDisplayDefinitionDefault = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionEn = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionCs = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionDe = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionEs = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionFr = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionHu = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionIt = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionJa = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionKo = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionNl = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionPl = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionPtBR = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionPtPT = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionRu = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionSv = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionZhHans = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionZhHant = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDisplayDefinitionQpsPloc = z.looseObject({
  "provider": z.string().describe("The provider.").nullish(),
  "resource": z.string().describe("The resource.").nullish(),
  "operation": z.string().describe("The operation.").nullish(),
  "description": z.string().describe("The description.").nullish(),
});

const LocalizedOperationDefinitionDisplay = z.looseObject({
  "default": LocalizedOperationDisplayDefinitionDefault.describe(
    "Display information of the operation.",
  ).nullish(),
  "en": LocalizedOperationDisplayDefinitionEn.describe(
    "Display information of the operation for en locale.",
  ).nullish(),
  "cs": LocalizedOperationDisplayDefinitionCs.describe(
    "Display information of the operation for cs locale.",
  ).nullish(),
  "de": LocalizedOperationDisplayDefinitionDe.describe(
    "Display information of the operation for de locale.",
  ).nullish(),
  "es": LocalizedOperationDisplayDefinitionEs.describe(
    "Display information of the operation for es locale.",
  ).nullish(),
  "fr": LocalizedOperationDisplayDefinitionFr.describe(
    "Display information of the operation for fr locale.",
  ).nullish(),
  "hu": LocalizedOperationDisplayDefinitionHu.describe(
    "Display information of the operation for hu locale.",
  ).nullish(),
  "it": LocalizedOperationDisplayDefinitionIt.describe(
    "Display information of the operation for it locale.",
  ).nullish(),
  "ja": LocalizedOperationDisplayDefinitionJa.describe(
    "Display information of the operation for ja locale.",
  ).nullish(),
  "ko": LocalizedOperationDisplayDefinitionKo.describe(
    "Display information of the operation for ko locale.",
  ).nullish(),
  "nl": LocalizedOperationDisplayDefinitionNl.describe(
    "Display information of the operation for nl locale.",
  ).nullish(),
  "pl": LocalizedOperationDisplayDefinitionPl.describe(
    "Display information of the operation for pl locale.",
  ).nullish(),
  "ptBR": LocalizedOperationDisplayDefinitionPtBR.describe(
    "Display information of the operation for pt-BR locale.",
  ).nullish(),
  "ptPT": LocalizedOperationDisplayDefinitionPtPT.describe(
    "Display information of the operation for pt-PT locale.",
  ).nullish(),
  "ru": LocalizedOperationDisplayDefinitionRu.describe(
    "Display information of the operation for ru locale.",
  ).nullish(),
  "sv": LocalizedOperationDisplayDefinitionSv.describe(
    "Display information of the operation for sv locale.",
  ).nullish(),
  "zhHans": LocalizedOperationDisplayDefinitionZhHans.describe(
    "Display information of the operation for zh-Hans locale.",
  ).nullish(),
  "zhHant": LocalizedOperationDisplayDefinitionZhHant.describe(
    "Display information of the operation for zh-Hant locale.",
  ).nullish(),
  "qpsPloc": LocalizedOperationDisplayDefinitionQpsPloc.describe(
    "Display information of the operation for qps-Ploc pseudo locale.",
  ).nullish(),
});

const LocalizedOperationDefinition = z.looseObject({
  "name": z.string().describe("Name of the operation.").nullish(),
  "isDataAction": z.boolean().describe(
    "Indicates whether the operation applies to data-plane.",
  ).nullish(),
  "origin": z.string().describe("The origin.").nullish(),
  "display": LocalizedOperationDefinitionDisplay.describe(
    "Display information of the operation.",
  ).nullish(),
  "actionType": z.string().describe("The action type.").nullish(),
  "properties": z.unknown().describe("Anything").nullish(),
});

const OperationsPutContentProperties = z.looseObject({
  "contents": z.array(LocalizedOperationDefinition).describe(
    "Operations content.",
  ).nullish(),
});

const OperationsPutContent = z.looseObject({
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
  "properties": OperationsPutContentProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OperationsPutContentPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "properties": OperationsPutContentPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations/operations. Registered at `@swamp/azure/providerhub/provider-registration-operation`. */
export const model = {
  type: "@swamp/azure/providerhub/provider-registration-operation",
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
        "Microsoft.ProviderHub/providerRegistrations/operations as last read from Azure",
      schema: OperationsPutContent,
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
        "Create the provider-registration-operation, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the operations supported by the given provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
