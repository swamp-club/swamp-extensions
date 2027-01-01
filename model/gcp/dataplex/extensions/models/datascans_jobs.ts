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

// Auto-generated extension model for @swamp/gcp/dataplex/datascans-jobs
// Do not edit manually. Re-generate with: deno task generate:gcp

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Google Cloud Dataplex DataScans.Jobs.
 *
 * A DataScanJob represents an instance of DataScan execution.
 *
 * Wraps the GCP resource as a swamp model so create, get, update,
 * delete, and sync can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  type ExplicitGcpCredentials,
  getProjectId,
  isResourceNotFoundError,
  listResources,
  readResource,
} from "./_lib/gcp.ts";

/** Construct the fully-qualified resource name from parent and short name. */
function buildResourceName(parent: string, shortName: string): string {
  return `${parent}/jobs/${shortName}`;
}

const BASE_URL = "https://dataplex.googleapis.com/";

const GET_CONFIG = {
  "id": "dataplex.projects.locations.dataScans.jobs.get",
  "path": "v1/{+name}",
  "httpMethod": "GET",
  "parameterOrder": [
    "name",
  ],
  "parameters": {
    "name": {
      "location": "path",
      "required": true,
    },
    "view": {
      "location": "query",
    },
  },
} as const;

const LIST_CONFIG = {
  "id": "dataplex.projects.locations.dataScans.jobs.list",
  "path": "v1/{+parent}/jobs",
  "httpMethod": "GET",
  "parameterOrder": [
    "parent",
  ],
  "parameters": {
    "filter": {
      "location": "query",
    },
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

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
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
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
  ).optional(),
});

const StateSchema = z.object({
  createTime: z.string().optional(),
  dataDiscoveryResult: z.object({
    bigqueryPublishing: z.object({
      dataset: z.string(),
      location: z.string(),
    }).partial(),
    scanStatistics: z.object({
      dataProcessedBytes: z.string(),
      filesExcluded: z.number(),
      filesetsCreated: z.number(),
      filesetsDeleted: z.number(),
      filesetsUpdated: z.number(),
      scannedFileCount: z.number(),
      tablesCreated: z.number(),
      tablesDeleted: z.number(),
      tablesUpdated: z.number(),
    }).partial(),
  }).partial().optional(),
  dataDiscoverySpec: z.object({
    bigqueryPublishingConfig: z.object({
      connection: z.string(),
      location: z.string(),
      project: z.string(),
      tableType: z.string(),
    }).partial(),
    storageConfig: z.object({
      csvOptions: z.object({
        delimiter: z.string(),
        encoding: z.string(),
        headerRows: z.number(),
        quote: z.string(),
        typeInferenceDisabled: z.boolean(),
      }).partial(),
      excludePatterns: z.array(z.string()),
      includePatterns: z.array(z.string()),
      jsonOptions: z.object({
        encoding: z.string(),
        typeInferenceDisabled: z.boolean(),
      }).partial(),
    }).partial(),
  }).partial().optional(),
  dataDocumentationResult: z.object({
    dataProductResult: z.object({
      assetDescriptions: z.array(
        z.object({
          overview: z.string(),
          resource: z.string(),
        }).partial(),
      ),
      overview: z.string(),
      queries: z.array(
        z.object({
          description: z.string(),
          sql: z.string(),
          sqlDialect: z.string(),
        }).partial(),
      ),
    }).partial(),
    datasetResult: z.object({
      overview: z.string(),
      queries: z.array(
        z.object({
          description: z.string(),
          sql: z.string(),
          sqlDialect: z.string(),
        }).partial(),
      ),
      schemaRelationships: z.array(
        z.object({
          leftSchemaPaths: z.object({
            paths: z.unknown(),
            tableFqn: z.unknown(),
          }).partial(),
          rightSchemaPaths: z.object({
            paths: z.unknown(),
            tableFqn: z.unknown(),
          }).partial(),
          sources: z.array(z.unknown()),
          type: z.string(),
        }).partial(),
      ),
    }).partial(),
    tableResult: z.object({
      name: z.string(),
      overview: z.string(),
      queries: z.array(
        z.object({
          description: z.string(),
          sql: z.string(),
          sqlDialect: z.string(),
        }).partial(),
      ),
      schema: z.object({
        fields: z.array(
          z.object({
            description: z.unknown(),
            fields: z.unknown(),
            name: z.unknown(),
          }).partial(),
        ),
      }).partial(),
    }).partial(),
  }).partial().optional(),
  dataDocumentationSpec: z.object({
    catalogPublishingEnabled: z.boolean(),
    customInstructions: z.string(),
    generationScopes: z.array(z.string()),
    sqlDialect: z.string(),
  }).partial().optional(),
  dataProfileResult: z.object({
    catalogPublishingStatus: z.object({
      state: z.string(),
    }).partial(),
    postScanActionsResult: z.object({
      bigqueryExportResult: z.object({
        message: z.string(),
        state: z.string(),
      }).partial(),
    }).partial(),
    profile: z.object({
      fields: z.array(
        z.object({
          mode: z.string(),
          name: z.string(),
          profile: z.object({
            distinctRatio: z.unknown(),
            doubleProfile: z.unknown(),
            integerProfile: z.unknown(),
            nullRatio: z.unknown(),
            stringProfile: z.unknown(),
            topNValues: z.unknown(),
          }).partial(),
          type: z.string(),
        }).partial(),
      ),
    }).partial(),
    rowCount: z.string(),
    scannedData: z.object({
      incrementalField: z.object({
        end: z.string(),
        field: z.string(),
        start: z.string(),
      }).partial(),
    }).partial(),
  }).partial().optional(),
  dataProfileSpec: z.object({
    catalogPublishingEnabled: z.boolean(),
    excludeFields: z.object({
      fieldNames: z.array(z.string()),
    }).partial(),
    includeFields: z.object({
      fieldNames: z.array(z.string()),
    }).partial(),
    mode: z.string(),
    postScanActions: z.object({
      bigqueryExport: z.object({
        resultsTable: z.string(),
      }).partial(),
    }).partial(),
    rowFilter: z.string(),
    samplingPercent: z.number(),
  }).partial().optional(),
  dataQualityResult: z.object({
    anomalyDetectionGeneratedAssets: z.object({
      dataIntermediateTable: z.string(),
      freshnessIntermediateTable: z.string(),
      resultTable: z.string(),
      volumeIntermediateTable: z.string(),
    }).partial(),
    catalogPublishingStatus: z.object({
      state: z.string(),
    }).partial(),
    columns: z.array(
      z.object({
        column: z.string(),
        dimensions: z.array(
          z.object({
            dimension: z.unknown(),
            passed: z.unknown(),
            score: z.unknown(),
          }).partial(),
        ),
        passed: z.boolean(),
        score: z.number(),
      }).partial(),
    ),
    dimensions: z.array(
      z.object({
        dimension: z.object({
          name: z.string(),
        }).partial(),
        passed: z.boolean(),
        score: z.number(),
      }).partial(),
    ),
    passed: z.boolean(),
    postScanActionsResult: z.object({
      bigqueryExportResult: z.object({
        message: z.string(),
        state: z.string(),
      }).partial(),
    }).partial(),
    rowCount: z.string(),
    rules: z.array(
      z.object({
        assertionRowCount: z.string(),
        debugQueriesResultSets: z.array(
          z.object({
            results: z.unknown(),
          }).partial(),
        ),
        evaluatedCount: z.string(),
        failingRowsQuery: z.string(),
        nullCount: z.string(),
        passRatio: z.number(),
        passed: z.boolean(),
        passedCount: z.string(),
        rule: z.object({
          attributes: z.record(z.string(), z.unknown()),
          column: z.string(),
          debugQueries: z.array(z.unknown()),
          description: z.string(),
          dimension: z.string(),
          ignoreNull: z.boolean(),
          name: z.string(),
          nonNullExpectation: z.object({}).partial(),
          rangeExpectation: z.object({
            maxValue: z.unknown(),
            minValue: z.unknown(),
            strictMaxEnabled: z.unknown(),
            strictMinEnabled: z.unknown(),
          }).partial(),
          regexExpectation: z.object({
            regex: z.unknown(),
          }).partial(),
          rowConditionExpectation: z.object({
            sqlExpression: z.unknown(),
          }).partial(),
          ruleSource: z.object({
            rulePathElements: z.unknown(),
          }).partial(),
          setExpectation: z.object({
            values: z.unknown(),
          }).partial(),
          sqlAssertion: z.object({
            sqlStatement: z.unknown(),
          }).partial(),
          statisticRangeExpectation: z.object({
            maxValue: z.unknown(),
            minValue: z.unknown(),
            statistic: z.unknown(),
            strictMaxEnabled: z.unknown(),
            strictMinEnabled: z.unknown(),
          }).partial(),
          suspended: z.boolean(),
          tableConditionExpectation: z.object({
            sqlExpression: z.unknown(),
          }).partial(),
          templateReference: z.object({
            name: z.unknown(),
            resolvedSql: z.unknown(),
            ruleTemplate: z.unknown(),
            values: z.unknown(),
          }).partial(),
          threshold: z.number(),
          uniquenessExpectation: z.object({}).partial(),
        }).partial(),
      }).partial(),
    ),
    scannedData: z.object({
      incrementalField: z.object({
        end: z.string(),
        field: z.string(),
        start: z.string(),
      }).partial(),
    }).partial(),
    score: z.number(),
  }).partial().optional(),
  dataQualityRollupResult: z.object({
    catalogPublishingStatus: z.object({
      state: z.string(),
    }).partial(),
    dimensionResults: z.array(
      z.object({
        dimension: z.object({
          name: z.string(),
          threshold: z.number(),
        }).partial(),
        evaluatedAssetCount: z.number(),
        passed: z.boolean(),
        score: z.number(),
      }).partial(),
    ),
    passed: z.boolean(),
    score: z.number(),
  }).partial().optional(),
  dataQualityRollupSpec: z.object({
    catalogPublishingEnabled: z.boolean(),
    dimensionThresholds: z.array(
      z.object({
        name: z.string(),
        threshold: z.number(),
      }).partial(),
    ),
    overallScoreThreshold: z.number(),
  }).partial().optional(),
  dataQualitySpec: z.object({
    catalogPublishingEnabled: z.boolean(),
    enableCatalogBasedRules: z.boolean(),
    filter: z.string(),
    postScanActions: z.object({
      bigqueryExport: z.object({
        resultsTable: z.string(),
      }).partial(),
      notificationReport: z.object({
        jobEndTrigger: z.object({}).partial(),
        jobFailureTrigger: z.object({}).partial(),
        recipients: z.object({
          emails: z.array(z.unknown()),
        }).partial(),
        scoreThresholdTrigger: z.object({
          scoreThreshold: z.number(),
        }).partial(),
      }).partial(),
    }).partial(),
    rowFilter: z.string(),
    rules: z.array(
      z.object({
        attributes: z.record(z.string(), z.unknown()),
        column: z.string(),
        debugQueries: z.array(
          z.object({
            description: z.unknown(),
            sqlStatement: z.unknown(),
          }).partial(),
        ),
        description: z.string(),
        dimension: z.string(),
        ignoreNull: z.boolean(),
        name: z.string(),
        nonNullExpectation: z.object({}).partial(),
        rangeExpectation: z.object({
          maxValue: z.string(),
          minValue: z.string(),
          strictMaxEnabled: z.boolean(),
          strictMinEnabled: z.boolean(),
        }).partial(),
        regexExpectation: z.object({
          regex: z.string(),
        }).partial(),
        rowConditionExpectation: z.object({
          sqlExpression: z.string(),
        }).partial(),
        ruleSource: z.object({
          rulePathElements: z.array(z.unknown()),
        }).partial(),
        setExpectation: z.object({
          values: z.array(z.unknown()),
        }).partial(),
        sqlAssertion: z.object({
          sqlStatement: z.string(),
        }).partial(),
        statisticRangeExpectation: z.object({
          maxValue: z.string(),
          minValue: z.string(),
          statistic: z.string(),
          strictMaxEnabled: z.boolean(),
          strictMinEnabled: z.boolean(),
        }).partial(),
        suspended: z.boolean(),
        tableConditionExpectation: z.object({
          sqlExpression: z.string(),
        }).partial(),
        templateReference: z.object({
          name: z.string(),
          resolvedSql: z.string(),
          ruleTemplate: z.object({
            capabilities: z.unknown(),
            dimension: z.unknown(),
            inputParameters: z.unknown(),
            name: z.unknown(),
            sqlCollection: z.unknown(),
          }).partial(),
          values: z.record(z.string(), z.unknown()),
        }).partial(),
        threshold: z.number(),
        uniquenessExpectation: z.object({}).partial(),
      }).partial(),
    ),
    samplingPercent: z.number(),
  }).partial().optional(),
  endTime: z.string().optional(),
  message: z.string().optional(),
  name: z.string(),
  partialFailureMessage: z.string().optional(),
  startTime: z.string().optional(),
  state: z.string().optional(),
  type: z.string().optional(),
  uid: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessToken: z.string().meta({ sensitive: true }).optional(),
  credentialsJson: z.string().meta({ sensitive: true }).optional(),
  project: z.string().optional(),
  scopes: z.string().optional(),
  quotaProject: z.string().optional(),
  apiEndpoint: z.string().optional(),
  parent: z.string().describe(
    "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
  ).optional(),
  location: z.string().describe(
    "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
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
      : undefined,
    quotaProject: g.quotaProject as string | undefined,
  };
}

/** Swamp extension model for Google Cloud Dataplex DataScans.Jobs. Registered at `@swamp/gcp/dataplex/datascans-jobs`. */
export const model = {
  type: "@swamp/gcp/dataplex/datascans-jobs",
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
      toVersion: "2026.04.02.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.02.2",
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
      toVersion: "2026.04.04.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.04.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.11.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.18.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.19.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.24.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.05.26.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.07.1",
      description: "Added: accessToken, credentialsJson, project",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.25.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.17.1",
      description: "Added: parent",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.1",
      description: "Added: scopes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.18.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.19.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.20.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.21.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.12.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.29.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.09.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.28.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.1",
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
        "A DataScanJob represents an instance of DataScan execution.",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a jobs",
      arguments: z.object({
        identifier: z.string().describe("The name of the jobs"),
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
        const instanceName = (g.name?.toString() ?? args.identifier).replace(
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
    sync: {
      description: "Sync jobs state from GCP",
      arguments: z.object({
        identifier: z.string().describe(
          "Target a specific jobs by name (e.g. one discovered by list)",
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
      description: "List jobs resources",
      arguments: z.object({
        filter: z.string().describe(
          "Optional. An expression for filtering the results of the ListDataScanJobs request.If unspecified, all datascan jobs will be returned. Multiple filters can be applied (with AND, OR logical operators). Filters are case-sensitive.Allowed fields are: start_time end_timestart_time and end_time expect RFC-3339 formatted strings (e.g. 2018-10-08T18:30:00-07:00).For instance, 'start_time > 2018-10-08T00:00:00.123456789Z AND end_time < 2018-10-09T00:00:00.123456789Z' limits results to DataScanJobs between specified start and end times.",
        ).optional(),
        pageSize: z.number().describe(
          "Optional. Maximum number of DataScanJobs to return. The service may return fewer than this value. If unspecified, at most 10 DataScanJobs will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000.",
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
        if (args["filter"] !== undefined) {
          params["filter"] = String(args["filter"]);
        }
        if (args["pageSize"] !== undefined) {
          params["pageSize"] = String(args["pageSize"]);
        }
        const { items, nextPageToken } = await listResources(
          baseUrl,
          LIST_CONFIG,
          params,
          "dataScanJobs",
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
    cancel: {
      description: "cancel",
      arguments: z.object({}),
      execute: async (_args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["parent"] !== undefined && g["name"] !== undefined) {
          params["name"] = buildResourceName(
            String(g["parent"]),
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          {
            "id": "dataplex.projects.locations.dataScans.jobs.cancel",
            "path": "v1/{+name}:cancel",
            "httpMethod": "POST",
            "parameterOrder": ["name"],
            "parameters": { "name": { "location": "path", "required": true } },
          },
          params,
          {},
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
    generate_data_quality_rules: {
      description: "generate data quality rules",
      arguments: z.object({}),
      execute: async (_args: Record<string, unknown>, context: any) => {
        const g = context.globalArgs;
        const baseUrl = g["apiEndpoint"]?.toString() ??
          Deno.env.get("GCP_API_ENDPOINT")?.trim() ?? BASE_URL;
        const credentials = _buildGcpCredentials(g);
        const projectId = await getProjectId(credentials);
        const params: Record<string, string> = { project: projectId };
        if (g["parent"] !== undefined && g["name"] !== undefined) {
          params["name"] = buildResourceName(
            String(g["parent"]),
            String(g["name"]),
          );
        }
        const result = await createResource(
          baseUrl,
          {
            "id":
              "dataplex.projects.locations.dataScans.jobs.generateDataQualityRules",
            "path": "v1/{+name}:generateDataQualityRules",
            "httpMethod": "POST",
            "parameterOrder": ["name"],
            "parameters": { "name": { "location": "path", "required": true } },
          },
          params,
          {},
          undefined,
          undefined,
          undefined,
          credentials,
        );
        return { result };
      },
    },
  },
};
