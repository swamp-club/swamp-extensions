// GCP model generation pipeline
// Fetches GCP Discovery Documents, parses resources, normalizes properties,
// and generates extension models per service.

import type {
  CfProperty,
  CfSchema,
  OnlyProperties,
} from "../shared/schema/types.ts";
import { generateZodSchemas } from "../shared/zodGenerator.ts";
import {
  gcpActionMethodName,
  GENERATED_CRUD_METHOD_NAMES,
  generateGcpExtensionModel,
  resolveGcpNamingField,
} from "./extensionModelGenerator.ts";
import { generateGcpLibFile } from "./libGenerator.ts";
import {
  GCP_MEDIA_LIB_PATH,
  generateGcpMediaLibFile,
} from "./mediaLibGenerator.ts";
import { generateManifest } from "../shared/manifestGenerator.ts";
import {
  FIRST_PARTY_LICENSE,
  generateLicense,
} from "../shared/licenseGenerator.ts";
import { generateGcpDenoConfig } from "../shared/denoConfigGenerator.ts";
import { generateGcpReadme } from "../shared/readmeGenerator.ts";
import {
  computeManifestVersion,
  computeModelVersion,
  formatCode,
  formatFile,
} from "../shared/version.ts";
import { computeUpgradesBlock } from "../shared/upgradesGenerator.ts";
import {
  type GcpEnrichment,
  getEnrichment,
  getServiceEnrichmentImports,
  parseEnrichmentSource,
} from "./enrichments/index.ts";

const GCP_DISCOVERY_URL = "https://www.googleapis.com/discovery/v1/apis";

// APIs to skip during schema fetching — deprecated, shutdown, or internal-only
// services whose discovery endpoints are dead or return errors. An unfiltered
// generate:gcp removes any generated service directory left for one of these
// (see pruneRetiredGcpServices in commands/generate.ts), so listing an API
// here is how a dead service is retired.
export const SKIP_APIS = new Set([
  "analytics", // Removed from the discovery list
  "apigeeregistry", // Removed from the discovery list
  "area120tables", // Shutdown — returns 404
  "content", // Removed from the discovery list
  "contentwarehouse", // Discovery document returns 502
  "datalabeling", // Discovery document returns 404
  "developerknowledge", // Internal API — returns 400
  "mybusinessqanda", // Discovery document returns 404
  "poly", // Shutdown — returns 502
  "rapidmigrationassessment", // Discovery document times out
]);

// --- Public types ---

/** A single GCP Discovery Document property (recursive). */
export interface NormalizedGcpSchema {
  type?: string;
  format?: string;
  description?: string;
  default?: unknown;
  enum?: string[];
  pattern?: string;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  readOnly?: boolean;
  deprecated?: boolean;
  required?: string[];
  properties?: Record<string, NormalizedGcpSchema>;
  additionalProperties?: NormalizedGcpSchema | boolean;
  items?: NormalizedGcpSchema;
  allOf?: NormalizedGcpSchema[];
  oneOf?: NormalizedGcpSchema[];
  anyOf?: NormalizedGcpSchema[];
  annotations?: {
    required?: string[];
  };
  // Used by $ref resolution
  $ref?: string;
  title?: string;
}

export interface GcpDiscoveryDocument {
  kind: "discovery#restDescription";
  name: string;
  version: string;
  title: string;
  description?: string;
  documentationLink?: string;
  baseUrl: string;
  basePath: string;
  rootUrl: string;
  servicePath: string;
  parameters?: Record<string, GcpParameter>;
  auth?: { oauth2?: { scopes: Record<string, { description: string }> } };
  schemas: Record<string, NormalizedGcpSchema>;
  resources?: Record<string, GcpResource>;
  methods?: Record<string, GcpMethod>;
}

export interface GcpResource {
  methods?: Record<string, GcpMethod>;
  resources?: Record<string, GcpResource>;
}

export interface GcpMethod {
  id: string;
  path: string;
  httpMethod: string;
  description?: string;
  parameters?: Record<string, GcpParameter>;
  parameterOrder?: string[];
  request?: NormalizedGcpSchema;
  response?: NormalizedGcpSchema;
  scopes?: string[];
  /** Whether the method accepts media (file content) in the request */
  supportsMediaUpload?: boolean;
  /** Upload protocols, accepted MIME types and size limit */
  mediaUpload?: GcpDiscoveryMediaUpload;
  /** Whether the method can return media (alt=media or a raw body) */
  supportsMediaDownload?: boolean;
  /**
   * Legacy hint that downloads go through a separate download service. Read
   * but not acted on: alt=media on the method's own path is what current
   * Google clients send.
   */
  useMediaDownloadService?: boolean;
}

/** Discovery `mediaUpload` block of a method. */
export interface GcpDiscoveryMediaUpload {
  accept?: string[];
  /** Maximum upload size in bytes, as a decimal string */
  maxSize?: string;
  protocols?: {
    simple?: { multipart?: boolean; path: string };
    resumable?: { multipart?: boolean; path: string };
  };
}

export interface GcpParameter {
  type: string;
  description?: string;
  required?: boolean;
  location: "path" | "query";
  pattern?: string;
  minimum?: string;
  maximum?: string;
  default?: string;
  deprecated?: boolean;
}

/** CRUD methods extracted from a GCP resource. */
export interface GcpResourceMethods {
  get?: GcpMethod;
  list?: GcpMethod;
  insert?: GcpMethod;
  update?: GcpMethod;
  patch?: GcpMethod;
  delete?: GcpMethod;
  /** Non-CRUD action methods (start, stop, reboot, etc.) */
  actionMethods: Record<string, GcpMethod>;
}

/** A parsed GCP resource ready for code generation. */
export interface GcpParsedResource {
  /** Service name, e.g., "compute" */
  service: string;
  /** API title, e.g., "Compute Engine API" */
  apiTitle: string;
  /** API version, e.g., "v1" */
  apiVersion: string;
  /** API base URL */
  baseUrl: string;
  /** Documentation link */
  documentationLink?: string;
  /** Resource path segments, e.g., ["instances"] */
  resourcePath: string[];
  /** Full type name, e.g., "Google Cloud Compute Engine Instances" */
  typeName: string;
  /** Resource description */
  description: string;
  /** Domain properties (writable) as CfProperty */
  domainProperties: Record<string, CfProperty>;
  /** Resource value properties (all, from GET response) as CfProperty */
  resourceValueProperties: Record<string, CfProperty>;
  /** Required property names in GlobalArgsSchema (read by non-create methods) */
  requiredProperties: string[];
  /**
   * Property names required by create but by no other method. Optional in
   * GlobalArgsSchema; the generated create method rejects them when unset.
   */
  createRequiredProperties: string[];
  /** Create-only property names */
  createOnlyProperties: string[];
  /** Property names from the insert request schema (valid for create body) */
  insertProperties: Set<string>;
  /** Property names from the update/patch request schema (valid for update body) */
  updateProperties: Set<string>;
  /** Primary identifier field names */
  primaryIdentifier: string[];
  /**
   * Where each path parameter's value lives in stored state (the raw GET
   * response), as a property path, e.g. datasetId → ["datasetReference",
   * "datasetId"]. Resolved from the response schema; absent entries fall back
   * to the primary identifier (last param) or the param name.
   */
  stateIdentifierPaths?: Record<string, string[]>;
  /** Available CRUD handlers */
  handlers: GcpResourceHandlers;
  /** Available scopes (projects, organizations, etc.) */
  availableScopes?: string[];
  /** Whether this resource only supports global location */
  isGlobalOnly: boolean;
  /** Whether this resource has a separate global endpoint (no locations segment) alongside its regional endpoint */
  hasGlobalEndpoint: boolean;
  /** Whether this resource has no GET (must list + filter) */
  listOnly: boolean;
  /** CRUD method configurations for runtime URL building */
  methodConfigs: GcpMethodConfigs;
  /** Action methods (start, stop, reboot, etc.) with their configs and request properties */
  actionMethods: GcpActionMethod[];
  /**
   * Media upload/download methods built from the Discovery mediaUpload and
   * supportsMediaDownload fields. Absent or empty when the resource has none.
   */
  mediaMethods?: GcpMediaMethod[];
  /**
   * Readiness polling config for post-create/update status checking.
   * Set when the resource schema has a status/state enum field with recognizable
   * ready and failed values.
   */
  readiness?: {
    statusField: string;
    readyValues: string[];
    failedValues: string[];
  };
  /**
   * Whether this resource uses the {+name} pattern where name is a fully-qualified
   * resource path (e.g., "projects/my-project/services/compute.googleapis.com").
   * When true, methods that use `name` as a path parameter need to construct the
   * full name from parent + resourceSegment + short name.
   */
  usesFullResourceName: boolean;
  /**
   * The resource segment used to construct the full resource name.
   * Extracted from the list/create path (e.g., "services" from "v1/{+parent}/services").
   * Only set when usesFullResourceName is true.
   */
  resourceSegment?: string;
  /**
   * Query parameters for the list method, excluding pagination internals
   * (pageToken) and deprecated parameters. Used to generate list method arguments.
   * Only set when a list method with a detectable response array exists.
   */
  listQueryParams?: Array<{
    name: string;
    type: string;
    description?: string;
    required?: boolean;
  }>;
  /**
   * The property name in the list response that contains the resource array
   * (e.g., "files" for Drive, "items" for Compute). Only set when the list
   * response schema has a top-level array property whose items are objects.
   */
  listResponseArrayField?: string;
  /** OAuth scopes from the Discovery Document's auth.oauth2.scopes */
  oauthScopes: string[];
}

/** A non-CRUD action method on a GCP resource (e.g., start, stop, reboot). */
export interface GcpActionMethod {
  /** Method name as it appears in the discovery doc, e.g., "start", "stop", "setMachineType" */
  name: string;
  /** Human-readable description */
  description: string;
  /** Method config for URL building */
  config: GcpMethodConfig;
  /** Request body properties as CfProperty (may be empty for parameterless actions) */
  requestProperties: Record<string, CfProperty>;
  /** Required property names for the request body */
  requiredProperties: string[];
}

/** Upload details of a media method, from the Discovery mediaUpload block. */
export interface GcpMediaUpload {
  /**
   * Upload path template from the root URL, e.g.
   * "/upload/storage/v1/b/{bucket}/o". Resumable sessions use this same path
   * with uploadType=resumable, as Google's own clients do.
   */
  path: string;
  /** Whether the method offers the resumable protocol */
  resumable: boolean;
  /** Whether the simple protocol accepts a metadata part (multipart/related) */
  multipart: boolean;
  /** Accepted MIME type patterns, e.g. ["image/*", "application/octet-stream"] */
  accept: string[];
  /** Maximum upload size in bytes */
  maxSize?: number;
}

/** A generated media method: a file upload or a streamed download. */
export interface GcpMediaMethod {
  kind: "upload" | "download";
  /** Which Discovery method this comes from: a CRUD method or an action */
  role: "create" | "update" | "get" | "action";
  /** Discovery method name, e.g. "insert", "get", "export" */
  sourceName: string;
  /** Generated method name, e.g. "create_media", "get_media", "export" */
  methodName: string;
  /** Human-readable description */
  description: string;
  /** Method config for URL building (path params, query params) */
  config: GcpMethodConfig;
  /** Set for uploads */
  upload?: GcpMediaUpload;
  /**
   * Whether the method has a JSON response. A download without one returns
   * raw bytes from its plain URL, so alt=media is not added.
   */
  hasJsonResponse: boolean;
  /**
   * True when this download replaces the JSON action of the same name: the
   * method has no JSON response, so the action's JSON parse could never
   * succeed (e.g. drive files.export).
   */
  replacesAction: boolean;
}

export interface GcpResourceHandlers {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export interface GcpMethodConfig {
  id: string;
  path: string;
  httpMethod: string;
  parameterOrder: string[];
  parameters: Record<string, { location: string; required?: boolean }>;
}

export interface GcpMethodConfigs {
  get?: GcpMethodConfig;
  insert?: GcpMethodConfig;
  update?: GcpMethodConfig;
  patch?: GcpMethodConfig;
  delete?: GcpMethodConfig;
  list?: GcpMethodConfig;
}

export interface GcpGeneratedFile {
  filePath: string;
  sourceCode: string;
}

export interface GcpModelChange {
  fileName: string;
  status: "new" | "changed" | "unchanged";
}

export interface GcpServiceGenerationResult {
  serviceName: string;
  models: GcpGeneratedFile[];
  libFile: GcpGeneratedFile;
  /** _lib/gcpMedia.ts — present only when the service has media methods */
  mediaLibFile?: GcpGeneratedFile;
  manifest: GcpGeneratedFile;
  readmeFile: GcpGeneratedFile;
  licenseFile: GcpGeneratedFile;
  denoConfigFile: GcpGeneratedFile;
  modelChanges: GcpModelChange[];
  /** Existing models that failed to generate; left as they are on disk. */
  keptModelFileNames: string[];
  hasChanges: boolean;
}

export interface GcpGenerationResult {
  datePrefix: string;
  services: Map<string, GcpServiceGenerationResult>;
  skipped: { service: string; resource: string; reason: string }[];
  errors: string[];
}

// --- Raw (un-dereferenced) types ---

interface RawGcpMethod {
  id: string;
  path: string;
  httpMethod: string;
  description?: string;
  parameters?: Record<string, GcpParameter>;
  parameterOrder?: string[];
  request?: { $ref: string };
  response?: { $ref: string };
  scopes?: string[];
}

interface RawGcpResource {
  methods?: Record<string, RawGcpMethod>;
  resources?: Record<string, RawGcpResource>;
}

interface RawGcpDiscoveryDocument {
  kind: "discovery#restDescription";
  name: string;
  version: string;
  title: string;
  description?: string;
  documentationLink?: string;
  baseUrl: string;
  basePath: string;
  rootUrl: string;
  servicePath: string;
  parameters?: Record<string, GcpParameter>;
  auth?: { oauth2?: { scopes: Record<string, { description: string }> } };
  schemas: Record<string, NormalizedGcpSchema>;
  resources?: Record<string, RawGcpResource>;
  methods?: Record<string, RawGcpMethod>;
}

interface DiscoveryItem {
  kind: string;
  id: string;
  name: string;
  version: string;
  title: string;
  description: string;
  discoveryRestUrl: string;
  preferred?: boolean;
}

interface DiscoveryDirectory {
  kind: "discovery#directoryList";
  discoveryVersion: string;
  items: DiscoveryItem[];
}

// --- Resource spec used during parsing ---

interface ResourceSpec extends GcpResourceMethods {
  resourceName: string;
  resourcePath: string[];
  handlers: GcpResourceHandlers;
  availableScopes?: string[];
  hasGlobalEndpoint?: boolean;
}

// === PUBLIC API ===

/**
 * Fetches GCP Discovery Documents to schemas/gcp/.
 */
export async function fetchGcpSchema(options?: {
  outputPath?: string;
}): Promise<void> {
  const outputDir = options?.outputPath ??
    new URL("../schemas/gcp", import.meta.url).pathname;

  await Deno.mkdir(outputDir, { recursive: true });

  console.log("Fetching GCP API discovery directory...");
  const directoryResp = await fetchWithRetry(GCP_DISCOVERY_URL);
  if (!directoryResp.ok) {
    throw new Error(
      `Failed to fetch GCP discovery directory: ${directoryResp.statusText}`,
    );
  }

  const directory: DiscoveryDirectory = await directoryResp.json();

  // Group APIs by name, select best version per API
  const apisByName = new Map<string, DiscoveryItem[]>();
  for (const item of directory.items) {
    if (!apisByName.has(item.name)) {
      apisByName.set(item.name, []);
    }
    apisByName.get(item.name)!.push(item);
  }

  console.log(`Found ${apisByName.size} GCP APIs, selecting best versions...`);

  const selectedApis: DiscoveryItem[] = [];
  for (const versions of apisByName.values()) {
    selectedApis.push(selectBestVersion(versions));
  }

  console.log(`Selected ${selectedApis.length} API versions to fetch`);

  let fetched = 0;
  let skippedCount = 0;
  for (const api of selectedApis) {
    if (SKIP_APIS.has(api.name)) {
      skippedCount++;
      continue;
    }

    const filename = `${api.name}.json`;
    const filepath = `${outputDir}/${filename}`;

    try {
      const docResp = await fetchWithRetry(api.discoveryRestUrl);
      if (!docResp.ok) {
        console.warn(
          `Failed to fetch ${api.name} ${api.version}: ${docResp.statusText}`,
        );
        continue;
      }

      const doc = await docResp.json();
      await Deno.writeTextFile(filepath, stableStringify(doc, 2));

      fetched++;
      if (fetched % 10 === 0) {
        console.log(`Fetched ${fetched}/${selectedApis.length} APIs...`);
      }
    } catch (e) {
      console.warn(`Error fetching ${api.name} ${api.version}: ${e}`);
    }
  }

  console.log(
    `Successfully fetched ${fetched}/${selectedApis.length} GCP discovery documents to ${outputDir}` +
      (skippedCount > 0 ? ` (${skippedCount} skipped)` : ""),
  );

  // Fetch additional stable (non-alpha/beta/preview) versions for every API
  // that has more than one. Resources from these versions are merged during
  // generation, with the preferred version winning for overlapping resource
  // paths.
  let additionalFetched = 0;
  for (const [apiName, versions] of apisByName) {
    if (SKIP_APIS.has(apiName)) continue;

    const preferred = versions.find((v) => v.preferred);
    if (!preferred) continue;

    const additionalStable = versions.filter((v) =>
      v.version !== preferred.version && isStableGcpVersion(v.version)
    );

    for (const item of additionalStable) {
      const filename = `${apiName}-${item.version}.json`;
      const filepath = `${outputDir}/${filename}`;
      try {
        const docResp = await fetchWithRetry(item.discoveryRestUrl);
        if (!docResp.ok) {
          console.warn(
            `Failed to fetch ${apiName} ${item.version}: ${docResp.statusText}`,
          );
          continue;
        }
        const doc = await docResp.json();
        await Deno.writeTextFile(filepath, stableStringify(doc, 2));
        additionalFetched++;
      } catch (e) {
        console.warn(`Error fetching ${apiName} ${item.version}: ${e}`);
      }
    }
  }

  if (additionalFetched > 0) {
    console.log(`Fetched ${additionalFetched} additional API version(s)`);
  }
}

/**
 * Classifies a schema filename written by fetchGcpSchema. The preferred
 * version is saved as `{name}.json` and every additional version as
 * `{name}-{version}.json`. The version string is not constrained — Google
 * publishes `v1`, `v1.1`, `directory_v1`, `2026-09-01`, `stable`, and so on —
 * so classification splits on the first hyphen. Discovery API names never
 * contain a hyphen; generateGcpModels checks the document name to be sure.
 */
export function classifyGcpSchemaFile(filename: string): {
  stem: string;
  baseService: string;
  isAdditionalVersion: boolean;
} {
  const stem = filename.replace(/\.json$/, "");
  const hyphen = stem.indexOf("-");
  if (hyphen === -1) {
    return { stem, baseService: stem, isAdditionalVersion: false };
  }
  return {
    stem,
    baseService: stem.slice(0, hyphen),
    isAdditionalVersion: true,
  };
}

/**
 * Generates GCP extension models, grouped by service.
 */
export async function generateGcpModels(options: {
  services?: string[];
  outputDir: string;
  schemaPath?: string;
}): Promise<GcpGenerationResult> {
  const schemasDir = options.schemaPath ??
    new URL("../schemas/gcp", import.meta.url).pathname;

  console.log("Loading GCP discovery documents...");

  // Read all discovery documents
  const allResources: GcpParsedResource[] = [];
  const skipped: { service: string; resource: string; reason: string }[] = [];
  const errors: string[] = [];

  // Group schema files by base API: the preferred version ({name}.json) and
  // its additional versions ({name}-{version}.json), each sorted so output
  // does not depend on directory order.
  const filesByService = new Map<
    string,
    { preferred?: string; additional: string[] }
  >();
  for await (const entry of Deno.readDir(schemasDir)) {
    if (!entry.isFile || !entry.name.endsWith(".json")) continue;
    const { baseService, isAdditionalVersion } = classifyGcpSchemaFile(
      entry.name,
    );
    // A retired API's schema left on disk from an older fetch is not
    // generated; the unfiltered run removes its service instead.
    if (SKIP_APIS.has(baseService)) continue;
    // Apply service filter on the base API name so additional-version files
    // are loaded exactly when their preferred file is.
    if (options.services && !options.services.includes(baseService)) {
      continue;
    }
    const group = filesByService.get(baseService) ??
      { additional: [] };
    if (isAdditionalVersion) group.additional.push(entry.name);
    else group.preferred = entry.name;
    filesByService.set(baseService, group);
  }

  for (const service of options.services ?? []) {
    if (!filesByService.has(service)) {
      console.warn(
        `No GCP schema files for service filter "${service}" ` +
          `(filters match the base API name, e.g. "iam", not "iam-v1")`,
      );
    }
  }

  // Track seen resource keys for cross-version dedup (preferred wins).
  const seenResourceKeys = new Set<string>();
  // Services where a resource failed to parse or generate. Their existing
  // models are not pruned this run (see keptModelFileNames).
  const servicesWithErrors = new Set<string>();

  let docCount = 0;
  for (const baseService of [...filesByService.keys()].sort()) {
    const group = filesByService.get(baseService)!;
    group.additional.sort((a, b) => a.localeCompare(b));

    // Any failure in this service's documents marks the service, so its
    // existing models that do not generate this run are kept rather than
    // pruned (see keptModelFileNames).
    const reportError = (message: string): void => {
      errors.push(message);
      servicesWithErrors.add(baseService);
    };

    const readRaw = async (
      filename: string,
    ): Promise<RawGcpDiscoveryDocument | undefined> => {
      const { stem } = classifyGcpSchemaFile(filename);
      try {
        const doc = JSON.parse(
          await Deno.readTextFile(`${schemasDir}/${filename}`),
        ) as RawGcpDiscoveryDocument;
        if (doc.name !== baseService) {
          reportError(
            `${stem}: discovery document name "${doc.name}" does not match ` +
              `schema filename base "${baseService}"`,
          );
          return undefined;
        }
        return doc;
      } catch (e) {
        reportError(`${stem}: ${e}`);
        return undefined;
      }
    };

    const preferred = group.preferred
      ? await readRaw(group.preferred)
      : undefined;

    // Additional versions that describe the same HTTP surface as the
    // preferred version (e.g. compute's dated and "stable" versions) are
    // views of one API, so they are merged into the preferred document
    // before parsing. Everything else is a genuinely different API version
    // and contributes only resources the preferred version lacks.
    // Each additional version must share methods with the preferred
    // document as it was before any merge, and must not conflict with any
    // method signature already merged in from an earlier additional version.
    const preferredSurface = preferred ? gcpSurfaceOf(preferred) : undefined;
    const mergedSurface = preferredSurface
      ? { ...preferredSurface, methods: new Map(preferredSurface.methods) }
      : undefined;
    const separate: { filename: string; doc: RawGcpDiscoveryDocument }[] = [];
    // Kept so a merge that breaks parsing can fall back to the unmerged
    // documents instead of losing every resource of the API.
    const unmergedPreferred = preferred
      ? structuredClone(preferred)
      : undefined;
    const merged: { filename: string; doc: RawGcpDiscoveryDocument }[] = [];
    for (const filename of group.additional) {
      const doc = await readRaw(filename);
      if (!doc) continue;
      // Non-stable versions are not fetched any more; skip any left on disk.
      // Check the version part of the filename, not the API name.
      const { stem } = classifyGcpSchemaFile(filename);
      if (
        !isStableGcpVersion(doc.version ?? "") ||
        !isStableGcpVersion(stem.slice(baseService.length + 1))
      ) {
        continue;
      }
      const surface = gcpSurfaceOf(doc);
      if (
        preferred && preferredSurface && mergedSurface &&
        sameGcpSurface(preferredSurface, surface) &&
        sameGcpSurface(mergedSurface, surface)
      ) {
        merged.push({ filename, doc: structuredClone(doc) });
        mergeGcpDiscoveryDocument(preferred, doc);
        for (const [id, signature] of surface.methods) {
          if (!mergedSurface.methods.has(id)) {
            mergedSurface.methods.set(id, signature);
          }
        }
        // Counts files consumed, so merged versions are counted too.
        docCount++;
      } else {
        separate.push({ filename, doc });
      }
    }

    const parseDocument = (raw: RawGcpDiscoveryDocument): void => {
      const doc = dereferenceGcpDiscoveryDocument(raw);
      const resourceErrors: string[] = [];
      const resources = parseGcpDiscoveryDocument(doc, resourceErrors);
      for (const message of resourceErrors) reportError(message);

      for (const resource of resources) {
        const resourceKey = `${resource.service}.${
          resource.resourcePath.join(".")
        }`;
        if (seenResourceKeys.has(resourceKey)) continue;
        seenResourceKeys.add(resourceKey);
        allResources.push(resource);
      }

      docCount++;
    };

    if (preferred && group.preferred) {
      const { stem } = classifyGcpSchemaFile(group.preferred);
      try {
        parseDocument(preferred);
      } catch (e) {
        if (merged.length === 0 || !unmergedPreferred) {
          reportError(`${stem}: ${e}`);
        } else {
          // The merge broke parsing. Record it, then parse the preferred
          // document as published and let each merged version contribute
          // only the resources the preferred version lacks.
          reportError(
            `${stem}: merging ${
              merged.map((m) => classifyGcpSchemaFile(m.filename).stem)
                .join(", ")
            } failed, falling back to unmerged versions: ${e}`,
          );
          docCount -= merged.length;
          try {
            parseDocument(unmergedPreferred);
          } catch (e2) {
            reportError(`${stem}: ${e2}`);
          }
          separate.unshift(...merged);
        }
      }
    }
    for (const { filename, doc: raw } of separate) {
      try {
        parseDocument(raw);
      } catch (e) {
        reportError(`${classifyGcpSchemaFile(filename).stem}: ${e}`);
      }
    }
  }

  console.log(
    `Loaded ${docCount} discovery documents, found ${allResources.length} resources`,
  );

  // CalVer date prefix
  const now = new Date();
  const datePrefix = `${now.getFullYear()}.${
    String(now.getMonth() + 1).padStart(2, "0")
  }.${String(now.getDate()).padStart(2, "0")}`;

  // Group resources by service
  const serviceResources = new Map<string, GcpParsedResource[]>();
  for (const resource of allResources) {
    if (!serviceResources.has(resource.service)) {
      serviceResources.set(resource.service, []);
    }
    serviceResources.get(resource.service)!.push(resource);
  }

  console.log(
    `Processing ${serviceResources.size} services...`,
  );

  // Generate models per service
  const services = new Map<string, GcpServiceGenerationResult>();

  for (const [serviceName, resources] of serviceResources) {
    const extensionName = `@swamp/gcp/${serviceName.toLowerCase()}`;
    const placeholderVersion = "VERSION_PLACEHOLDER";
    const serviceOutputDir = `${options.outputDir}/gcp/${serviceName}`;

    const models: GcpGeneratedFile[] = [];
    const modelChanges: GcpModelChange[] = [];

    // Detect shared lib changes before model loop — a lib change means
    // every model's runtime behavior changed even if its schema didn't.
    const libSourceCode = generateGcpLibFile();
    let libChanged = false;
    try {
      const existingLib = await Deno.readTextFile(
        `${serviceOutputDir}/extensions/models/_lib/gcp.ts`,
      );
      const formattedLib = await formatCode(libSourceCode);
      libChanged = existingLib !== formattedLib;
    } catch {
      libChanged = true;
    }
    // The media lib exists only in services with media methods: a change to
    // it, or it appearing or disappearing, is a lib change for the service.
    const hasMedia = resources.some((r) => (r.mediaMethods?.length ?? 0) > 0);
    const mediaLibSourceCode = hasMedia ? generateGcpMediaLibFile() : undefined;
    let existingMediaLib: string | undefined;
    try {
      existingMediaLib = await Deno.readTextFile(
        `${serviceOutputDir}/${GCP_MEDIA_LIB_PATH}`,
      );
    } catch {
      existingMediaLib = undefined;
    }
    if (mediaLibSourceCode === undefined) {
      if (existingMediaLib !== undefined) libChanged = true;
    } else if (
      existingMediaLib === undefined ||
      existingMediaLib !== await formatCode(mediaLibSourceCode)
    ) {
      libChanged = true;
    }

    for (const resource of resources) {
      try {
        // Build CfSchema-compatible wrapper for zodGenerator
        const cfSchema: CfSchema = {
          typeName: resource.typeName,
          description: resource.description,
          properties: resource.domainProperties,
          required: resource.requiredProperties,
          primaryIdentifier: resource.primaryIdentifier,
          handlers: {
            read: { permissions: [], timeoutInMinutes: 60 },
            ...(resource.handlers.create
              ? { create: { permissions: [], timeoutInMinutes: 60 } }
              : {}),
            ...(resource.handlers.update
              ? { update: { permissions: [], timeoutInMinutes: 60 } }
              : {}),
            ...(resource.handlers.delete
              ? { delete: { permissions: [], timeoutInMinutes: 60 } }
              : {}),
          },
        };

        const onlyProperties: OnlyProperties = {
          createOnly: resource.createOnlyProperties,
          readOnly: Object.keys(resource.resourceValueProperties).filter(
            (k) => !resource.domainProperties[k],
          ),
          writeOnly: Object.keys(resource.domainProperties).filter(
            (k) => !resource.resourceValueProperties[k],
          ),
          primaryIdentifier: resource.primaryIdentifier,
        };

        const zodResult = generateZodSchemas(
          resource.domainProperties,
          resource.resourceValueProperties,
          cfSchema,
          onlyProperties,
          { maxDepth: 5 },
        );

        const modelSlug = resourcePathToModelSlug(resource.resourcePath);
        const modelType = `${extensionName}/${modelSlug}`;
        const fileName = `${resourcePathToFileName(resource.resourcePath)}.ts`;
        const filePath = `extensions/models/${fileName}`;

        // Look up enrichment for this resource
        const enrichmentResourceId = `${resource.service}.${
          resource.resourcePath.join(".")
        }`;
        const rawEnrichment = getEnrichment(enrichmentResourceId);
        const enrichment = rawEnrichment
          ? {
            source: await parseEnrichmentSource(rawEnrichment.sourceFile),
            methodsExport: rawEnrichment.methodsExport,
            filesExport: rawEnrichment.filesExport,
          }
          : undefined;
        if (rawEnrichment) {
          await checkEnrichmentMediaNames(rawEnrichment, resource);
        }

        // Generate with placeholder version for change detection
        const candidateCode = generateGcpExtensionModel({
          resource,
          zodResult,
          onlyProperties,
          version: placeholderVersion,
          modelType,
          extensionName,
          enrichment,
        });

        const versionResult = await computeModelVersion(
          serviceOutputDir,
          filePath,
          datePrefix,
          candidateCode,
          placeholderVersion,
        );

        // When the shared lib changed, force a version bump on models
        // whose schema is otherwise unchanged — the runtime behavior changed.
        let { version, status } = versionResult;
        const { existingContent } = versionResult;
        if (libChanged && status === "unchanged" && existingContent) {
          const existingVersion = existingContent.match(
            /version:\s*"(\d{4}\.\d{2}\.\d{2})\.(\d+)"/,
          );
          if (existingVersion) {
            const existingDate = existingVersion[1];
            const existingMicro = parseInt(existingVersion[2], 10);
            version = existingDate === datePrefix
              ? `${datePrefix}.${existingMicro + 1}`
              : `${datePrefix}.1`;
          } else {
            version = `${datePrefix}.1`;
          }
          status = "changed";
        }

        // Compute new GlobalArgs field names for upgrade diffing
        const { synthetic: isSyntheticName } = resolveGcpNamingField(
          resource,
        );
        const domainPropNames = new Set(Object.keys(resource.domainProperties));
        const credFieldNames = [
          "accessToken",
          "credentialsJson",
          "project",
          "scopes",
          "quotaProject",
        ].filter((f) => !domainPropNames.has(f));
        const newFieldNames = [
          ...(isSyntheticName ? ["name"] : []),
          ...credFieldNames,
          "apiEndpoint",
          ...Object.keys(resource.domainProperties),
        ];

        const upgradesBlock = computeUpgradesBlock(
          status,
          version,
          existingContent,
          newFieldNames,
        );

        // Generate final code with real version and upgrades
        const sourceCode = generateGcpExtensionModel({
          resource,
          zodResult,
          onlyProperties,
          version,
          modelType,
          extensionName,
          upgradesBlock,
          enrichment,
        });

        models.push({ filePath, sourceCode });
        modelChanges.push({ fileName, status });
      } catch (error) {
        errors.push(`${resource.typeName}: ${error}`);
        servicesWithErrors.add(serviceName);
      }
    }

    if (models.length === 0) continue;

    // When a resource of this service failed to parse or generate, existing
    // models that did not generate this run are kept on disk and in the
    // manifest at their last good version, so a failure is reported instead
    // of silently unpublishing a model. A model removed upstream in the same
    // run is then removed by the next clean run.
    const keptModelFileNames: string[] = [];
    if (servicesWithErrors.has(serviceName)) {
      const generated = new Set(
        models.map((m) => m.filePath.replace("extensions/models/", "")),
      );
      try {
        for await (
          const entry of Deno.readDir(`${serviceOutputDir}/extensions/models`)
        ) {
          if (
            entry.isFile && entry.name.endsWith(".ts") &&
            !generated.has(entry.name)
          ) {
            keptModelFileNames.push(entry.name);
          }
        }
      } catch {
        // No models on disk yet, so there is nothing to keep.
      }
      keptModelFileNames.sort();
    }

    // Reuse the lib source generated earlier for change detection
    const libFile: GcpGeneratedFile = {
      filePath: "extensions/models/_lib/gcp.ts",
      sourceCode: libSourceCode,
    };
    const mediaLibFile: GcpGeneratedFile | undefined = mediaLibSourceCode
      ? { filePath: GCP_MEDIA_LIB_PATH, sourceCode: mediaLibSourceCode }
      : undefined;

    // Generate README
    const firstModel = [...models].sort((a, b) =>
      a.filePath.localeCompare(b.filePath)
    )[0];
    const readmeModelSlug = firstModel.filePath.split("/").pop()!.replace(
      ".ts",
      "",
    );
    const readmeModelType = `${extensionName}/${readmeModelSlug}`;

    const readmeFile: GcpGeneratedFile = {
      filePath: "README.md",
      sourceCode: generateGcpReadme(
        serviceName,
        extensionName,
        readmeModelSlug,
        readmeModelType,
        resources
          .filter((r) => (r.mediaMethods?.length ?? 0) > 0)
          .map((r) => ({
            model: `${extensionName}/${
              resourcePathToModelSlug(r.resourcePath)
            }`,
            methods: (r.mediaMethods ?? []).map((m) => m.methodName),
          })),
      ),
    };
    const licenseFile: GcpGeneratedFile = {
      filePath: "LICENSE.txt",
      sourceCode: generateLicense(),
    };
    const enrichmentImports = getServiceEnrichmentImports(
      resources.map((r) => ({
        resourceId: `${r.service}.${r.resourcePath.join(".")}`,
      })),
    );
    const denoConfigFile: GcpGeneratedFile = {
      filePath: "deno.json",
      sourceCode: generateGcpDenoConfig(enrichmentImports),
    };

    // Detect README/LICENSE changes
    let readmeChanged = false;
    let licenseChanged = false;
    try {
      const existingReadme = await Deno.readTextFile(
        `${serviceOutputDir}/README.md`,
      );
      const formattedReadme = await formatFile(readmeFile.sourceCode, ".md");
      readmeChanged = existingReadme !== formattedReadme;
    } catch {
      readmeChanged = true;
    }
    try {
      const existingLicense = await Deno.readTextFile(
        `${serviceOutputDir}/LICENSE.txt`,
      );
      licenseChanged = existingLicense !== licenseFile.sourceCode;
    } catch {
      licenseChanged = true;
    }

    // Build release notes
    const added = modelChanges
      .filter((c) => c.status === "new")
      .map((c) => c.fileName.replace(".ts", ""));
    const updated = modelChanges
      .filter((c) => c.status === "changed")
      .map((c) => c.fileName.replace(".ts", ""));
    const releaseNoteLines: string[] = [];
    if (added.length > 0) {
      releaseNoteLines.push(`- Added: ${added.join(", ")}`);
    }
    if (updated.length > 0) {
      releaseNoteLines.push(`- Updated: ${updated.join(", ")}`);
    }
    const releaseNotes = releaseNoteLines.join("\n");

    // Compute manifest version
    const additionalFiles = ["LICENSE.txt", "README.md"];
    const modelFileNames = [
      ...models.map((m) => m.filePath.replace("extensions/models/", "")),
      ...keptModelFileNames,
    ];
    const candidateManifest = generateManifest({
      name: extensionName,
      version: placeholderVersion,
      license: FIRST_PARTY_LICENSE,
      description: `Google Cloud ${serviceName} infrastructure models`,
      labels: [
        "gcp",
        "google-cloud",
        serviceName.toLowerCase(),
        "cloud",
        "infrastructure",
      ],
      modelFiles: modelFileNames,
      additionalFiles,
      releaseNotes,
      repository: "https://github.com/swamp-club/swamp-extensions",
      platforms: [],
    });
    const hasChangedModels = modelChanges.some((c) =>
      c.status === "new" || c.status === "changed"
    );
    const hasChanges = hasChangedModels || libChanged || readmeChanged ||
      licenseChanged;
    const manifestVersion = await computeManifestVersion(
      serviceOutputDir,
      "manifest.yaml",
      datePrefix,
      candidateManifest,
      placeholderVersion,
      hasChanges,
    );
    const manifestSource = generateManifest({
      name: extensionName,
      version: manifestVersion,
      license: FIRST_PARTY_LICENSE,
      description: `Google Cloud ${serviceName} infrastructure models`,
      labels: [
        "gcp",
        "google-cloud",
        serviceName.toLowerCase(),
        "cloud",
        "infrastructure",
      ],
      modelFiles: modelFileNames,
      additionalFiles,
      releaseNotes,
      repository: "https://github.com/swamp-club/swamp-extensions",
      platforms: [],
    });
    const manifest: GcpGeneratedFile = {
      filePath: "manifest.yaml",
      sourceCode: manifestSource,
    };

    services.set(serviceName, {
      serviceName,
      models,
      libFile,
      mediaLibFile,
      manifest,
      readmeFile,
      licenseFile,
      denoConfigFile,
      modelChanges,
      keptModelFileNames,
      hasChanges,
    });
  }

  return { datePrefix, services, skipped, errors };
}

// === DISCOVERY DOCUMENT LOADING ===

/**
 * Reads and dereferences a GCP Discovery Document from disk.
 */
export async function readGcpDiscoveryDocument(
  filePath: string,
): Promise<GcpDiscoveryDocument> {
  const content = await Deno.readTextFile(filePath);
  const doc = JSON.parse(content) as RawGcpDiscoveryDocument;
  return dereferenceGcpDiscoveryDocument(doc);
}

interface GcpSurface {
  /** rootUrl + servicePath, which every method path is relative to. */
  base: string;
  /** Method id -> "VERB path". */
  methods: Map<string, string>;
}

function gcpSurfaceOf(doc: RawGcpDiscoveryDocument): GcpSurface {
  const methods = new Map<string, string>();
  const add = (defs?: Record<string, RawGcpMethod>) => {
    for (const m of Object.values(defs ?? {})) {
      methods.set(m.id, `${m.httpMethod} ${m.path}`);
    }
  };
  const walk = (resources?: Record<string, RawGcpResource>) => {
    for (const r of Object.values(resources ?? {})) {
      add(r.methods);
      walk(r.resources);
    }
  };
  add(doc.methods);
  walk(doc.resources);
  return { base: `${doc.rootUrl}${doc.servicePath}`, methods };
}

function sameGcpSurface(a: GcpSurface, b: GcpSurface): boolean {
  if (a.base !== b.base) return false;
  let shared = 0;
  for (const [id, signature] of b.methods) {
    const other = a.methods.get(id);
    if (other === undefined) continue;
    if (other !== signature) return false;
    shared++;
  }
  return shared > 0;
}

/**
 * Whether two discovery documents describe the same HTTP surface: the same
 * rootUrl and servicePath, at least one shared method id, and every shared
 * method with the same HTTP verb and path. Compute's dated and "stable"
 * versions pass this against v1; distinct API versions (iam v1/v2, drive
 * v2/v3, ...) do not.
 */
export function describesSameGcpSurface(
  a: RawGcpDiscoveryDocument,
  b: RawGcpDiscoveryDocument,
): boolean {
  return sameGcpSurface(gcpSurfaceOf(a), gcpSurfaceOf(b));
}

// Maps of named entries. An entry only the source has is copied whole; an
// entry both have is merged with mergeDefinition.
const NAMED_COLLECTION_KEYS = new Set([
  "schemas",
  "resources",
  "methods",
  "parameters",
  "properties",
]);
// Named collections that may be created on a definition that lacks them.
// `properties` is excluded: adding it would give shape to a schema the
// preferred version leaves free-form.
const CREATABLE_COLLECTION_KEYS = new Set([
  "schemas",
  "resources",
  "methods",
  "parameters",
]);
// Collections whose entries, when added to an existing definition, are added
// as optional: a parameter or property only the additional version has must
// not become required on a method or schema the preferred version defines.
// This holds both when the collection exists and when the merge creates it.
const OPTIONAL_WHEN_ADDED_KEYS = new Set(["parameters", "properties"]);
// Nested schema definitions merged recursively when both sides have them.
const NESTED_DEFINITION_KEYS = new Set(["items", "additionalProperties"]);
// Arrays that run parallel to `enum`, with the filler used when the source
// has no entry for a value.
const ENUM_PARALLEL_KEYS: [string, unknown][] = [
  ["enumDescriptions", ""],
  ["enumDeprecated", false],
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Merges a same-surface `source` document into `target` without removing or
 * tightening anything `target` defines. Named entries (schemas, resources,
 * methods, parameters, properties) only `source` has are added; enum values
 * only `source` has are appended to an existing enum, with enumDescriptions
 * and enumDeprecated kept aligned. Everything else in an existing definition
 * — type, format, $ref, required, an enum where `target` has none — stays as
 * `target` has it, except that a longer description (or enumDescriptions
 * entry) from `source` replaces a shorter one, so no documentation is lost.
 */
export function mergeGcpDiscoveryDocument(
  target: RawGcpDiscoveryDocument,
  source: RawGcpDiscoveryDocument,
): void {
  mergeDefinition(
    target as unknown as Record<string, unknown>,
    source as unknown as Record<string, unknown>,
  );
}

function mergeDefinition(
  target: Record<string, unknown>,
  source: Record<string, unknown>,
): void {
  // A reference on one side and an inline shape (or another reference) on
  // the other are different definitions; keep target's.
  if (target.$ref !== source.$ref) return;

  // Descriptions are documentation, not constraints: keep whichever version
  // says more, so merging never drops text either version publishes.
  if (
    typeof target.description === "string" &&
    typeof source.description === "string" &&
    source.description.length > target.description.length
  ) {
    target.description = source.description;
  }

  if (Array.isArray(target.enum) && Array.isArray(source.enum)) {
    mergeEnum(target, source);
  }

  for (const [key, value] of Object.entries(source)) {
    if (!isPlainObject(value)) continue;
    const existing = target[key];
    if (NAMED_COLLECTION_KEYS.has(key)) {
      if (existing === undefined) {
        if (CREATABLE_COLLECTION_KEYS.has(key)) {
          target[key] = OPTIONAL_WHEN_ADDED_KEYS.has(key)
            ? withoutRequirements(value)
            : structuredClone(value);
        }
      } else if (isPlainObject(existing)) {
        for (const [name, entry] of Object.entries(value)) {
          if (name === "__proto__") continue;
          if (!Object.hasOwn(existing, name)) {
            existing[name] = OPTIONAL_WHEN_ADDED_KEYS.has(key) &&
                isPlainObject(entry)
              ? withoutRequirement(entry)
              : structuredClone(entry);
          } else if (isPlainObject(existing[name]) && isPlainObject(entry)) {
            mergeDefinition(
              existing[name] as Record<string, unknown>,
              entry,
            );
          }
        }
      }
    } else if (NESTED_DEFINITION_KEYS.has(key) && isPlainObject(existing)) {
      mergeDefinition(existing, value);
    }
  }
}

// A parameters or properties collection created on an existing definition
// adds every entry to that definition, so each is added as optional.
function withoutRequirements(
  collection: Record<string, unknown>,
): Record<string, unknown> {
  const copy: Record<string, unknown> = {};
  for (const [name, entry] of Object.entries(collection)) {
    if (name === "__proto__") continue;
    copy[name] = isPlainObject(entry)
      ? withoutRequirement(entry)
      : structuredClone(entry);
  }
  return copy;
}

function withoutRequirement(
  entry: Record<string, unknown>,
): Record<string, unknown> {
  const copy = structuredClone(entry);
  delete copy.required;
  if (isPlainObject(copy.annotations)) {
    delete copy.annotations.required;
    if (Object.keys(copy.annotations).length === 0) delete copy.annotations;
  }
  return copy;
}

function mergeEnum(
  target: Record<string, unknown>,
  source: Record<string, unknown>,
): void {
  const targetEnum = target.enum as unknown[];
  const sourceEnum = source.enum as unknown[];
  // Only extend a parallel array that is currently aligned with the enum.
  const parallel = ENUM_PARALLEL_KEYS.filter(([key]) => {
    const t = target[key];
    return Array.isArray(t) && t.length === targetEnum.length;
  });
  // For values both enums share, keep the longer enumDescriptions entry.
  const targetDescriptions = target.enumDescriptions;
  const sourceDescriptions = source.enumDescriptions;
  if (
    Array.isArray(targetDescriptions) && Array.isArray(sourceDescriptions) &&
    targetDescriptions.length === targetEnum.length &&
    sourceDescriptions.length === sourceEnum.length
  ) {
    targetEnum.forEach((value, i) => {
      const j = sourceEnum.indexOf(value);
      const t = targetDescriptions[i];
      const s = sourceDescriptions[j];
      if (
        j !== -1 && typeof t === "string" && typeof s === "string" &&
        s.length > t.length
      ) {
        targetDescriptions[i] = s;
      }
    });
  }
  sourceEnum.forEach((value, i) => {
    if (targetEnum.includes(value)) return;
    targetEnum.push(value);
    for (const [key, filler] of parallel) {
      const s = source[key];
      (target[key] as unknown[]).push(
        Array.isArray(s) && i < s.length ? s[i] : filler,
      );
    }
  });
}

function dereferenceGcpDiscoveryDocument(
  doc: RawGcpDiscoveryDocument,
): GcpDiscoveryDocument {
  const schemas = doc.schemas || {};
  const dereferencedSchemas = dereferenceSchemas(schemas);

  return {
    ...doc,
    schemas: dereferencedSchemas,
    resources: doc.resources
      ? dereferenceResources(doc.resources, dereferencedSchemas)
      : undefined,
    methods: doc.methods
      ? dereferenceMethods(doc.methods, dereferencedSchemas)
      : undefined,
  };
}

function dereferenceSchemas(
  schemas: Record<string, NormalizedGcpSchema>,
): Record<string, NormalizedGcpSchema> {
  const dereferenced: Record<string, NormalizedGcpSchema> = {};
  for (const [name, schema] of Object.entries(schemas)) {
    dereferenced[name] = dereferenceSchema(schema, schemas, new Set());
  }
  return dereferenced;
}

function dereferenceSchema(
  schema: NormalizedGcpSchema,
  allSchemas: Record<string, NormalizedGcpSchema>,
  visited: Set<string>,
): NormalizedGcpSchema {
  if (schema.$ref) {
    if (visited.has(schema.$ref)) {
      return {
        type: "object",
        description: `Circular reference to ${schema.$ref}`,
      };
    }
    visited.add(schema.$ref);
    const referencedSchema = allSchemas[schema.$ref];
    if (referencedSchema) {
      const resolved = dereferenceSchema(referencedSchema, allSchemas, visited);
      // Preserve property-level description when following $ref — GCP schemas
      // annotate properties with "Read-only." etc. at the reference site
      if (schema.description && schema.description !== resolved.description) {
        return { ...resolved, description: schema.description };
      }
      return resolved;
    }
  }

  const dereferenced: NormalizedGcpSchema = { ...schema };

  if (schema.properties) {
    dereferenced.properties = {};
    for (const [key, value] of Object.entries(schema.properties)) {
      dereferenced.properties[key] = dereferenceSchema(
        value,
        allSchemas,
        new Set(visited),
      );
    }
  }

  if (schema.items && typeof schema.items === "object") {
    dereferenced.items = dereferenceSchema(
      schema.items,
      allSchemas,
      new Set(visited),
    );
  }

  if (
    schema.additionalProperties &&
    typeof schema.additionalProperties === "object"
  ) {
    dereferenced.additionalProperties = dereferenceSchema(
      schema.additionalProperties as NormalizedGcpSchema,
      allSchemas,
      new Set(visited),
    );
  }

  if (schema.allOf) {
    dereferenced.allOf = schema.allOf.map((s) =>
      dereferenceSchema(s, allSchemas, new Set(visited))
    );
  }
  if (schema.oneOf) {
    dereferenced.oneOf = schema.oneOf.map((s) =>
      dereferenceSchema(s, allSchemas, new Set(visited))
    );
  }
  if (schema.anyOf) {
    dereferenced.anyOf = schema.anyOf.map((s) =>
      dereferenceSchema(s, allSchemas, new Set(visited))
    );
  }

  return dereferenced;
}

function dereferenceMethods(
  methods: Record<string, RawGcpMethod>,
  schemas: Record<string, NormalizedGcpSchema>,
): Record<string, GcpMethod> {
  const dereferenced: Record<string, GcpMethod> = {};
  for (const [name, method] of Object.entries(methods)) {
    dereferenced[name] = {
      ...method,
      request: method.request ? schemas[method.request.$ref] : undefined,
      response: method.response ? schemas[method.response.$ref] : undefined,
    };
  }
  return dereferenced;
}

function dereferenceResources(
  resources: Record<string, RawGcpResource>,
  schemas: Record<string, NormalizedGcpSchema>,
): Record<string, GcpResource> {
  const dereferenced: Record<string, GcpResource> = {};
  for (const [name, resource] of Object.entries(resources)) {
    dereferenced[name] = {
      methods: resource.methods
        ? dereferenceMethods(resource.methods, schemas)
        : undefined,
      resources: resource.resources
        ? dereferenceResources(resource.resources, schemas)
        : undefined,
    };
  }
  return dereferenced;
}

// === RESOURCE PARSING ===

const SKIP_RESOURCE_PATTERNS = [/[Oo]perations?$/];

function shouldSkipResource(resourceName: string): boolean {
  return SKIP_RESOURCE_PATTERNS.some((pattern) => pattern.test(resourceName));
}

const SCOPE_PREFIXES = [
  "projects",
  "organizations",
  "folders",
  "billingAccounts",
];

const STRIP_PATH_SEGMENTS = ["locations", "zones", "regions"];

const GLOBAL_ONLY_PATTERNS = [
  /only supported value for location is `global`/i,
  /Only global location is supported/i,
];

/**
 * Parses a GCP Discovery Document into resource definitions. A resource that
 * fails to parse is left out and, when `errors` is given, reported there.
 */
export function parseGcpDiscoveryDocument(
  doc: GcpDiscoveryDocument,
  errors?: string[],
): GcpParsedResource[] {
  const resources: GcpParsedResource[] = [];

  if (!doc.resources && !doc.methods) return resources;

  // Collect all resources recursively
  const resourceSpecs: ResourceSpec[] = [];
  if (doc.resources) {
    collectResources(doc.resources, [], resourceSpecs);
  }

  // Deduplicate scoped resources
  const deduplicatedSpecs = deduplicateScopedResources(resourceSpecs);

  // Build each resource
  for (const spec of deduplicatedSpecs) {
    try {
      const parsed = buildGcpParsedResource(spec, doc);
      if (parsed) {
        resources.push(parsed);
      }
    } catch (e) {
      // Continue processing other resources
      errors?.push(`${doc.name}.${spec.resourcePath.join(".")}: ${e}`);
    }
  }

  return resources;
}

function collectResources(
  resources: Record<string, GcpResource>,
  parentPath: string[],
  collected: ResourceSpec[],
) {
  for (const [resourceName, resource] of Object.entries(resources)) {
    if (shouldSkipResource(resourceName)) continue;

    const resourcePath = [...parentPath, resourceName];

    if (resource.methods) {
      const methods = extractMethodsFromResource(resource.methods);

      if (methods.get || methods.list || methods.insert) {
        const handlers: GcpResourceHandlers = {
          create: !!methods.insert,
          read: !!(methods.get || methods.list),
          update: !!(methods.update || methods.patch),
          delete: !!methods.delete,
        };

        collected.push({
          resourceName,
          resourcePath,
          ...methods,
          handlers,
        });
      }
    }

    if (resource.resources) {
      collectResources(resource.resources, resourcePath, collected);
    }
  }
}

function hasLocationsSegment(resourcePath: string[]): boolean {
  return resourcePath.some((segment) => segment.toLowerCase() === "locations");
}

function deduplicateScopedResources(
  resourceSpecs: ResourceSpec[],
): ResourceSpec[] {
  const byStrippedPath = new Map<
    string,
    {
      spec: ResourceSpec;
      scopes: string[];
      seenWithLocations: boolean;
      seenWithoutLocations: boolean;
    }
  >();

  for (const spec of resourceSpecs) {
    const scope = getScopePrefix(spec.resourcePath);
    const strippedPath = stripScopePrefix(spec.resourcePath);
    const key = strippedPath.join(".");
    const withLocations = hasLocationsSegment(spec.resourcePath);

    if (byStrippedPath.has(key)) {
      const existing = byStrippedPath.get(key)!;
      if (scope && !existing.scopes.includes(scope)) {
        existing.scopes.push(scope);
      }
      if (withLocations) existing.seenWithLocations = true;
      else existing.seenWithoutLocations = true;
    } else {
      byStrippedPath.set(key, {
        spec: {
          ...spec,
          resourcePath: strippedPath,
          resourceName: spec.resourceName,
        },
        scopes: scope ? [scope] : [],
        seenWithLocations: withLocations,
        seenWithoutLocations: !withLocations,
      });
    }
  }

  return Array.from(byStrippedPath.values()).map(
    ({ spec, scopes, seenWithLocations, seenWithoutLocations }) => ({
      ...spec,
      availableScopes: scopes.length > 0 ? scopes : undefined,
      hasGlobalEndpoint: seenWithLocations && seenWithoutLocations,
    }),
  );
}

function getScopePrefix(resourcePath: string[]): string | null {
  if (resourcePath.length === 0) return null;
  const firstSegment = resourcePath[0].toLowerCase();
  return SCOPE_PREFIXES.find((p) => firstSegment === p.toLowerCase()) || null;
}

function stripScopePrefix(resourcePath: string[]): string[] {
  let path = resourcePath;

  const scope = getScopePrefix(path);
  if (scope && path.length > 1) {
    path = path.slice(1);
  }

  const filtered = path.filter((segment) =>
    !STRIP_PATH_SEGMENTS.some((strip) =>
      segment.toLowerCase() === strip.toLowerCase()
    )
  );

  if (filtered.length === 0 && path.length > 0) {
    return [path[path.length - 1]];
  }

  return filtered;
}

function isGlobalOnlyResource(methods: GcpResourceMethods): boolean {
  const allMethods = [
    methods.get,
    methods.insert,
    methods.update,
    methods.patch,
    methods.delete,
    methods.list,
  ].filter(Boolean) as GcpMethod[];

  for (const method of allMethods) {
    if (method.description) {
      for (const pattern of GLOBAL_ONLY_PATTERNS) {
        if (pattern.test(method.description)) return true;
      }
    }
  }
  return false;
}

// CRUD method names that are handled specially
const CRUD_METHOD_NAMES = new Set([
  "get",
  "list",
  "aggregatedlist",
  "listall",
  "insert",
  "create",
  "update",
  "patch",
  "delete",
]);

export function extractMethodsFromResource(
  methods: Record<string, GcpMethod>,
): GcpResourceMethods {
  const result: GcpResourceMethods = {
    actionMethods: {},
  };

  for (const [methodName, method] of Object.entries(methods)) {
    const lowerName = methodName.toLowerCase();

    switch (lowerName) {
      case "get":
        result.get = method;
        break;
      case "list":
      case "aggregatedlist":
      case "listall":
        result.list = method;
        break;
      case "insert":
      case "create":
        result.insert = method;
        break;
      case "update":
        result.update = method;
        break;
      case "patch":
        result.patch = method;
        break;
      case "delete":
        result.delete = method;
        break;
      default:
        // Non-standard delete methods
        if (
          !result.delete &&
          (lowerName.startsWith("delete") || lowerName.startsWith("remove"))
        ) {
          result.delete = method;
        } else if (
          !CRUD_METHOD_NAMES.has(lowerName) &&
          !lowerName.startsWith("delete") &&
          !lowerName.startsWith("remove")
        ) {
          // Collect as action method
          result.actionMethods[methodName] = method;
        }
        break;
    }
  }

  return result;
}

/**
 * Names that non-create methods read from globalArgs: the path parameters of
 * get/update/patch/delete (excluding the last one, the resource identifier,
 * which comes from args.identifier or stored state) and every list path
 * parameter. `parent` and `location` are always included because list/get
 * build the parent path from them.
 */
export function nonCreatePathParams(
  getMethod: GcpMethod | undefined,
  update: GcpMethod | undefined,
  patch: GcpMethod | undefined,
  deleteMethod: GcpMethod | undefined,
  list: GcpMethod | undefined,
): string[] {
  const names = new Set<string>(["parent", "location"]);
  for (const method of [getMethod, update, patch, deleteMethod]) {
    const order = method?.parameterOrder ?? [];
    for (const name of order.slice(0, -1)) names.add(name);
  }
  for (const name of list?.parameterOrder ?? []) names.add(name);
  return [...names];
}

function buildGcpParsedResource(
  spec: ResourceSpec,
  doc: GcpDiscoveryDocument,
): GcpParsedResource | null {
  const {
    resourcePath,
    get: getMethod,
    insert,
    update,
    patch,
    delete: deleteMethod,
    list,
    handlers,
    availableScopes,
  } = spec;

  if (!getMethod && !list) return null;

  // Get response schema for resource value properties
  let resourceSchema: NormalizedGcpSchema | undefined;

  if (getMethod?.response) {
    resourceSchema = getMethod.response;
  } else if (list?.response) {
    const listResponse = list.response;
    if (listResponse.properties) {
      for (
        const [_propName, propDef] of Object.entries(
          listResponse.properties,
        )
      ) {
        if (propDef.type === "array" && propDef.items) {
          resourceSchema = propDef.items;
          break;
        }
      }
    }
  }

  if (!resourceSchema) return null;

  const listOnly = !getMethod;

  // Build resource value properties
  const resourceValueProperties = gcpSchemaToCfProperties(resourceSchema);

  // Build domain properties from insert/update/patch, tracking provenance
  const domainProperties: Record<string, CfProperty> = {};
  const insertPropertyNames = new Set<string>();
  const updatePropertyNames = new Set<string>();

  if (insert?.request) {
    const insertProps = gcpSchemaToCfProperties(insert.request);
    for (const name of Object.keys(insertProps)) {
      insertPropertyNames.add(name);
    }
    Object.assign(domainProperties, insertProps);
  }
  if (update?.request) {
    const updateProps = gcpSchemaToCfProperties(update.request);
    for (const name of Object.keys(updateProps)) {
      updatePropertyNames.add(name);
    }
    Object.assign(domainProperties, updateProps);
  }
  if (patch?.request) {
    const patchProps = gcpSchemaToCfProperties(patch.request);
    for (const name of Object.keys(patchProps)) {
      updatePropertyNames.add(name);
    }
    Object.assign(domainProperties, patchProps);
  }

  // Add path parameters from insert.parameterOrder
  const skipPathParams = new Set([
    "project",
    "projectId",
    "parent",
    "ownerName",
  ]);
  const addedPathOnlyParams: string[] = [];

  for (const paramName of insert?.parameterOrder || []) {
    if (skipPathParams.has(paramName)) continue;
    const param = insert?.parameters?.[paramName];
    if (param?.deprecated === true) continue;

    const existingProp = domainProperties[paramName];
    const isReadOnly = existingProp &&
      (existingProp as CfProperty & { readOnly?: boolean }).readOnly;

    if (!existingProp || isReadOnly) {
      domainProperties[paramName] = {
        type: "string",
        description: param?.description ||
          `The ${paramName} for this resource`,
      };
      addedPathOnlyParams.push(paramName);
    }
    insertPropertyNames.add(paramName);
  }

  // Add path/required parameters from non-insert CRUD methods.
  // Execute function generators read non-identifier params from globalArgs,
  // so they must appear in GlobalArgsSchema. The identifier (last param) is
  // skipped for GET/UPDATE/PATCH/DELETE (resolved from args.identifier or
  // existing state), but kept for LIST (all params come from globalArgs).
  const nonInsertMethods: Array<
    { method: GcpMethod | undefined; skipLastParam: boolean }
  > = [
    { method: getMethod, skipLastParam: true },
    { method: update, skipLastParam: true },
    { method: patch, skipLastParam: true },
    { method: deleteMethod, skipLastParam: true },
    { method: list, skipLastParam: false },
  ];

  for (const { method, skipLastParam } of nonInsertMethods) {
    if (!method?.parameterOrder) continue;
    const lastParam = method.parameterOrder[method.parameterOrder.length - 1];
    for (const paramName of method.parameterOrder) {
      if (skipPathParams.has(paramName)) continue;
      if (skipLastParam && paramName === lastParam) continue;
      if (domainProperties[paramName]) continue;
      const param = method.parameters?.[paramName];
      if (param?.deprecated === true) continue;

      domainProperties[paramName] = {
        type: "string",
        description: param?.description ||
          `The ${paramName} for this resource`,
      };
      addedPathOnlyParams.push(paramName);
    }
  }

  // Add required query parameters from insert
  if (insert?.parameters) {
    for (const [paramName, param] of Object.entries(insert.parameters)) {
      if (param.location !== "query") continue;
      if (paramName === "validateOnly") continue;
      if (param.deprecated === true) continue;
      if (domainProperties[paramName]) continue;

      insertPropertyNames.add(paramName);
      domainProperties[paramName] = {
        type: "string",
        description: param.description ||
          `The ${paramName} for this resource`,
      };
    }
  }

  // Add query parameters from update/patch methods.
  // Mirrors the insert query-param pass above. Without this, method-level
  // query params like valueInputOption are absent from GlobalArgsSchema and
  // the CRUD update codegen cannot route them to the URL.
  for (const method of [update, patch]) {
    if (!method?.parameters) continue;
    for (const [paramName, param] of Object.entries(method.parameters)) {
      if (param.location !== "query") continue;
      if (paramName === "validateOnly") continue;
      if (paramName === "updateMask") continue;
      if (param.deprecated === true) continue;
      if (domainProperties[paramName]) continue;

      updatePropertyNames.add(paramName);
      domainProperties[paramName] = {
        type: "string",
        description: param.description ||
          `The ${paramName} for this resource`,
      };
    }
  }

  // Remove read-only properties from domain
  for (const [name, prop] of Object.entries(domainProperties)) {
    if ((prop as CfProperty & { readOnly?: boolean }).readOnly) {
      delete domainProperties[name];
    }
  }

  // Remove output-only properties
  const outputOnlyProps = new Set(detectOutputOnlyProperties(insert?.request));
  const insertPathParams = new Set(insert?.parameterOrder || []);
  for (const name of Object.keys(domainProperties)) {
    if (outputOnlyProps.has(name) && !insertPathParams.has(name)) {
      delete domainProperties[name];
    }
  }

  // Remove deprecated properties
  const deprecatedProps = new Set([
    ...detectDeprecatedProperties(insert?.request),
    ...detectDeprecatedProperties(update?.request),
    ...detectDeprecatedProperties(patch?.request),
  ]);
  for (const name of Object.keys(domainProperties)) {
    if (deprecatedProps.has(name)) {
      delete domainProperties[name];
    }
  }

  // Handle parent property (including ownerName as a parent-like alias)
  const insertParams = insert?.parameterOrder || [];
  const listParams = list?.parameterOrder || [];
  const hasParentParam = (params: string[]) =>
    params.includes("parent") || params.includes("ownerName");
  const apiNeedsParent =
    (hasParentParam(insertParams) || hasParentParam(listParams)) &&
    !domainProperties["parent"];
  const isProjectOnly = availableScopes?.length === 1 &&
    availableScopes[0] === "projects";
  const isNestedResource = resourcePath.length > 1;
  const needsExplicitParent = apiNeedsParent &&
    (!isProjectOnly || isNestedResource);

  if (needsExplicitParent) {
    domainProperties["parent"] = {
      type: "string",
      description:
        "The parent resource name (e.g., projects/my-project/locations/us-central1, organizations/123, folders/456)",
    };
  }

  // Handle global-only and location properties
  const isGlobalOnly = isGlobalOnlyResource(spec);
  if (isProjectOnly && isGlobalOnly && !domainProperties["location"]) {
    domainProperties["location"] = {
      type: "string",
      description:
        "The location for this resource (this resource only supports 'global')",
      default: "global",
    };
  }

  // For {+name} resources, zone/region in domainProperties are body fields, not
  // path parameters — location is still needed to construct the parent path.
  const getPath = getMethod?.path || "";
  const getParams = getMethod?.parameterOrder || [];
  const usesFullName = getPath.includes("{+name}") &&
    getParams.length === 1 && getParams[0] === "name";

  if (
    isProjectOnly &&
    apiNeedsParent &&
    !isGlobalOnly &&
    !domainProperties["location"] &&
    (usesFullName || (!domainProperties["region"] && !domainProperties["zone"]))
  ) {
    domainProperties["location"] = {
      type: "string",
      description:
        "The location for this resource (e.g., 'us', 'us-central1', 'europe-west1')",
    };
  }

  // Determine primary identifier
  const primaryIdentifier = determinePrimaryIdentifier(
    getMethod || list || insert,
  );

  // Determine required properties
  const requiredProperties: string[] = [];
  const requiredSet = new Set<string>();

  for (
    const prop of resourceSchema.required || insert?.request?.required || []
  ) {
    requiredSet.add(prop);
  }

  if (insert?.request?.properties) {
    const insertMethodId = insert.id;
    for (
      const [propName, propDef] of Object.entries(insert.request.properties)
    ) {
      if (propDef.annotations?.required?.includes(insertMethodId)) {
        requiredSet.add(propName);
      }
    }
  }

  for (const paramName of addedPathOnlyParams) {
    requiredSet.add(paramName);
  }

  // Split required properties: a field stays required in GlobalArgsSchema only
  // if a non-create method reads it from globalArgs. swamp validates
  // GlobalArgsSchema for every method, so create-only required fields there
  // would block list/get/delete. Those are enforced inside create instead.
  const readByNonCreateMethods = new Set(
    nonCreatePathParams(getMethod, update, patch, deleteMethod, list),
  );
  const createRequiredProperties: string[] = [];
  for (const name of requiredSet) {
    if (!domainProperties[name]) continue;
    if (readByNonCreateMethods.has(name)) {
      requiredProperties.push(name);
    } else {
      createRequiredProperties.push(name);
    }
  }

  // Detect createOnly properties
  const createOnlyProperties = detectCreateOnlyProperties(insert?.request)
    .filter((p) => domainProperties[p]);

  // Build method configs for runtime URL building
  const methodConfigs: GcpMethodConfigs = {};
  if (getMethod) methodConfigs.get = extractMethodConfig(getMethod);
  if (insert) methodConfigs.insert = extractMethodConfig(insert);
  if (update) methodConfigs.update = extractMethodConfig(update);
  if (patch) methodConfigs.patch = extractMethodConfig(patch);
  if (deleteMethod) methodConfigs.delete = extractMethodConfig(deleteMethod);
  if (list) methodConfigs.list = extractMethodConfig(list);

  // Extract list method metadata for list factory method generation.
  // Detect the response array field (must be an array of objects, not primitives)
  // and collect query parameters (excluding pagination internals and deprecated).
  let listResponseArrayField: string | undefined;
  let listQueryParams:
    | Array<{
      name: string;
      type: string;
      description?: string;
      required?: boolean;
    }>
    | undefined;

  if (list?.response?.properties) {
    const resourceName = resourcePath[resourcePath.length - 1];
    let firstCandidate: string | undefined;
    let itemsCandidate: string | undefined;
    let resourceNameCandidate: string | undefined;

    for (
      const [propName, propDef] of Object.entries(list.response.properties)
    ) {
      if (
        propDef.type === "array" && propDef.items &&
        (propDef.items.type === "object" || propDef.items.properties)
      ) {
        if (!firstCandidate) firstCandidate = propName;
        if (propName === "items") itemsCandidate = propName;
        if (propName.toLowerCase() === resourceName.toLowerCase()) {
          resourceNameCandidate = propName;
        }
      }
    }

    listResponseArrayField = resourceNameCandidate ?? itemsCandidate ??
      firstCandidate;
  }

  if (listResponseArrayField && list?.parameters) {
    const skipParams = new Set([
      "pageToken",
      "alt",
      "key",
      "oauth_token",
      "prettyPrint",
      "quotaUser",
      "userIp",
      "fields",
      "uploadType",
      "upload_protocol",
    ]);
    listQueryParams = [];
    for (const [paramName, param] of Object.entries(list.parameters)) {
      if (param.location !== "query") continue;
      if (skipParams.has(paramName)) continue;
      if (param.deprecated === true) continue;
      listQueryParams.push({
        name: paramName,
        type: param.type || "string",
        description: param.description,
        required: param.required,
      });
    }
    if (listQueryParams.length === 0) listQueryParams = undefined;
  }

  const typeName = buildGcpTypeName(doc.title || doc.name, resourcePath);
  const description = normalizeDescription(
    resourceSchema.description ||
      getMethod?.description ||
      list?.description ||
      `GCP ${doc.name} ${titleCaseResourcePath(resourcePath)} resource`,
  );

  return {
    service: doc.name,
    apiTitle: doc.title || doc.name,
    apiVersion: doc.version,
    baseUrl: doc.baseUrl,
    documentationLink: doc.documentationLink,
    resourcePath,
    typeName,
    description,
    domainProperties: sanitizePropertyNames(domainProperties),
    resourceValueProperties: sanitizePropertyNames(resourceValueProperties),
    requiredProperties: requiredProperties.map(sanitizePropertyName),
    createRequiredProperties: createRequiredProperties.map(
      sanitizePropertyName,
    ),
    createOnlyProperties: createOnlyProperties.map(sanitizePropertyName),
    insertProperties: new Set(
      [...insertPropertyNames].map(sanitizePropertyName),
    ),
    updateProperties: new Set(
      [...updatePropertyNames].map(sanitizePropertyName),
    ),
    primaryIdentifier,
    stateIdentifierPaths: resolveStateIdentifierPaths(
      resourceSchema,
      [
        getMethod,
        update,
        patch,
        deleteMethod,
        ...Object.values(spec.actionMethods || {}),
      ].filter((m): m is GcpMethod => m !== undefined),
      primaryIdentifier[0] || "name",
      resourcePath[resourcePath.length - 1],
    ),
    handlers,
    availableScopes,
    isGlobalOnly,
    hasGlobalEndpoint: spec.hasGlobalEndpoint ?? false,
    listOnly,
    methodConfigs,
    actionMethods: buildActionMethods(spec.actionMethods || {}, doc),
    ...mediaMethodsField(spec),
    readiness: detectReadinessConfig(resourceSchema),
    ...detectFullResourceNamePattern(getMethod, list, insert),
    listQueryParams,
    listResponseArrayField,
    oauthScopes: doc.auth?.oauth2?.scopes
      ? Object.keys(doc.auth.oauth2.scopes)
      : [],
  };
}

/**
 * Detect whether this resource uses the {+name} pattern where name is a
 * fully-qualified resource path.
 *
 * Returns usesFullResourceName=true and a resourceSegment when:
 * - GET path uses {+name} with just "name" in parameterOrder
 * - LIST or CREATE path reveals the resource segment (e.g., "services" from
 *   "v1/{+parent}/services")
 */
// Well-known status values that indicate a resource is ready (stable state)
const READY_STATUS_VALUES = new Set([
  "ACTIVE",
  "RUNNING",
  "READY",
  "ENABLED",
  "SUCCEEDED",
  "DONE",
  "COMPLETED",
  "AVAILABLE",
  "RUNNABLE",
  "SERVING",
  "UP",
  "ONLINE",
  "RECONCILING", // GKE: reconciling is operational, just updating
]);

// Well-known status values that indicate a resource has failed
const FAILED_STATUS_VALUES = new Set([
  "FAILED",
  "ERROR",
  "DEGRADED",
  "STOPPED",
  "TERMINATED",
  "BROKEN",
  "UNRECOVERABLE",
]);

/**
 * Detect readiness polling config from the resource schema.
 * Looks for a top-level `status` or `state` enum field with recognizable
 * ready/failed values.
 */
function detectReadinessConfig(
  resourceSchema: NormalizedGcpSchema,
):
  | { statusField: string; readyValues: string[]; failedValues: string[] }
  | undefined {
  if (!resourceSchema.properties) return undefined;

  // Check status and state fields (in priority order)
  for (const fieldName of ["status", "state", "lifecycleState"]) {
    const prop = resourceSchema.properties[fieldName];
    if (!prop?.enum || !Array.isArray(prop.enum)) continue;

    const enumValues = prop.enum as string[];
    const readyValues = enumValues.filter((v) => READY_STATUS_VALUES.has(v));
    const failedValues = enumValues.filter((v) => FAILED_STATUS_VALUES.has(v));

    // Only use readiness config if we found at least one ready value
    if (readyValues.length > 0) {
      return { statusField: fieldName, readyValues, failedValues };
    }
  }

  return undefined;
}

function detectFullResourceNamePattern(
  getMethod: GcpMethod | undefined,
  listMethod: GcpMethod | undefined,
  createMethod: GcpMethod | undefined,
): { usesFullResourceName: boolean; resourceSegment?: string } {
  // Check if GET uses {+name} as sole path parameter
  const getPath = getMethod?.path || "";
  const getParams = getMethod?.parameterOrder || [];
  const usesFullName = getPath.includes("{+name}") &&
    getParams.length === 1 && getParams[0] === "name";

  if (!usesFullName) {
    return { usesFullResourceName: false };
  }

  // Extract resource segment from list or create path
  // Pattern: "v1/{+parent}/resourceSegment" or "v1/{+parent}/resourceSegment"
  const refPath = listMethod?.path || createMethod?.path || "";
  const segmentMatch = refPath.match(
    /\{[+]?(?:parent|ownerName)\}\/([a-zA-Z]+)\s*$/,
  );
  if (segmentMatch) {
    return {
      usesFullResourceName: true,
      resourceSegment: segmentMatch[1],
    };
  }

  // Fallback: try to extract from the resource path itself
  // (last segment of the resource tree is usually the resource segment)
  return { usesFullResourceName: true };
}

/**
 * Build action method definitions from non-CRUD GCP methods.
 */
function buildActionMethods(
  actionMethods: Record<string, GcpMethod>,
  _doc: GcpDiscoveryDocument,
): GcpActionMethod[] {
  const result: GcpActionMethod[] = [];

  for (const [name, method] of Object.entries(actionMethods)) {
    // Extract request body properties if present
    let requestProperties: Record<string, CfProperty> = {};
    const requiredProperties: string[] = [];

    if (method.request?.properties) {
      requestProperties = gcpSchemaToCfProperties(method.request);

      // Detect required properties
      if (method.request.required) {
        for (const req of method.request.required) {
          if (requestProperties[req]) {
            requiredProperties.push(req);
          }
        }
      }
    }

    result.push({
      name,
      description: normalizeDescription(
        method.description || `${name} action`,
      ),
      config: extractMethodConfig(method),
      requestProperties,
      requiredProperties,
    });
  }

  // Sort alphabetically for deterministic output
  result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}

/** snake_case of a Discovery method name, with dots/hyphens made safe. */
function snakeMethodName(discoveryName: string): string {
  return discoveryName.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase()
    .replace(/[.\-/]/g, "_");
}

/** Upload details from a Discovery mediaUpload block, or undefined. */
function extractMediaUpload(method: GcpMethod): GcpMediaUpload | undefined {
  if (!method.supportsMediaUpload || !method.mediaUpload) return undefined;
  const protocols = method.mediaUpload.protocols ?? {};
  // Google's clients send resumable sessions to the simple path with
  // uploadType=resumable; the Discovery "/resumable/upload/..." form is a
  // legacy alias, so it is only used to derive a path when simple is absent.
  const path = protocols.simple?.path ??
    protocols.resumable?.path.replace(/^\/resumable(?=\/upload\/)/, "");
  if (!path) return undefined;
  const maxSize = method.mediaUpload.maxSize !== undefined
    ? Number(method.mediaUpload.maxSize)
    : undefined;
  return {
    path,
    resumable: protocols.resumable !== undefined,
    multipart: protocols.simple?.multipart === true ||
      protocols.resumable?.multipart === true,
    accept: [...(method.mediaUpload.accept ?? [])],
    ...(maxSize !== undefined && Number.isFinite(maxSize) ? { maxSize } : {}),
  };
}

/**
 * Check an enrichment against the resource's generated media methods. Does
 * nothing, and never imports the enrichment module, when the resource has no
 * media methods: not every enrich file can be imported standalone.
 */
export async function checkEnrichmentMediaNames(
  enrichment: Pick<
    GcpEnrichment,
    "resourceId" | "sourceFile" | "methodsExport" | "filesExport"
  >,
  resource: Pick<GcpParsedResource, "mediaMethods">,
): Promise<void> {
  const mediaMethods = resource.mediaMethods ?? [];
  if (mediaMethods.length === 0) return;
  await assertNoEnrichmentMediaCollision(enrichment, mediaMethods);
}

/**
 * Fail generation when an enrichment on a resource with media methods
 * defines a method or file spec with the same name as a generated media
 * method or the media file spec. The enrichment spread comes last in the
 * generated methods object, so it would otherwise silently replace the
 * generic method.
 *
 * Only called for resources that have media methods: not every enrich file
 * can be imported standalone (one references model-scope helpers at top
 * level), so the others are never imported.
 */
export async function assertNoEnrichmentMediaCollision(
  enrichment: Pick<
    GcpEnrichment,
    "resourceId" | "sourceFile" | "methodsExport" | "filesExport"
  >,
  mediaMethods: readonly GcpMediaMethod[],
): Promise<void> {
  let mod: Record<string, unknown>;
  try {
    mod = await import("file://" + enrichment.sourceFile);
  } catch (error) {
    throw new Error(
      `enrichment ${enrichment.resourceId} could not be imported to check it against the generated media methods: ${error}`,
    );
  }
  const keysOf = (name: string | undefined): string[] => {
    const value = name ? mod[name] : undefined;
    return value && typeof value === "object" ? Object.keys(value) : [];
  };
  const enrichmentMethods = new Set(keysOf(enrichment.methodsExport));
  const enrichmentFiles = new Set(keysOf(enrichment.filesExport));
  for (const media of mediaMethods) {
    if (enrichmentMethods.has(media.methodName)) {
      throw new Error(
        `enrichment ${enrichment.resourceId} defines method ${media.methodName}, which a generated media method also uses`,
      );
    }
  }
  if (
    mediaMethods.some((m) => m.kind === "download") &&
    enrichmentFiles.has("media")
  ) {
    throw new Error(
      `enrichment ${enrichment.resourceId} defines file spec media, which the generated media downloads also use`,
    );
  }
}

/**
 * Build the media methods for a resource from the Discovery media fields of
 * its CRUD and action methods.
 *
 * - Uploads get `<method>_media` (create_media for insert/create).
 * - Downloads with a JSON response get `<method>_media` (alt=media).
 * - Downloads without a JSON response replace the JSON action of the same
 *   name, because parsing their raw bytes as JSON can never succeed.
 *
 * Throws when a generated name collides with another generated method, so a
 * collision fails generation instead of one method silently shadowing another.
 */
export function buildMediaMethods(
  spec: Pick<
    GcpResourceMethods,
    "get" | "insert" | "update" | "patch" | "actionMethods"
  >,
): GcpMediaMethod[] {
  const result: GcpMediaMethod[] = [];

  const crud: Array<
    [GcpMethod | undefined, "create" | "update" | "get", string]
  > = [
    [spec.insert, "create", "create_media"],
    [spec.update, "update", "update_media"],
    [spec.patch, "update", "patch_media"],
    [spec.get, "get", "get_media"],
  ];
  for (const [method, role, methodName] of crud) {
    if (!method) continue;
    const upload = extractMediaUpload(method);
    if (upload && role !== "get") {
      result.push({
        kind: "upload",
        role,
        sourceName: method.id.split(".").pop() ?? methodName,
        methodName,
        description: `upload a local file as the media of ${method.id}`,
        config: extractMethodConfig(method),
        upload,
        hasJsonResponse: method.response !== undefined,
        replacesAction: false,
      });
    }
    if (method.supportsMediaDownload && role === "get") {
      result.push({
        kind: "download",
        role,
        sourceName: method.id.split(".").pop() ?? methodName,
        methodName,
        description: `download the media of ${method.id} into a file`,
        config: extractMethodConfig(method),
        hasJsonResponse: method.response !== undefined,
        replacesAction: false,
      });
    }
  }

  for (const [name, method] of Object.entries(spec.actionMethods ?? {})) {
    const upload = extractMediaUpload(method);
    if (upload) {
      result.push({
        kind: "upload",
        role: "action",
        sourceName: name,
        methodName: `${snakeMethodName(name)}_media`,
        description: `upload a local file as the media of ${method.id}`,
        config: extractMethodConfig(method),
        upload,
        hasJsonResponse: method.response !== undefined,
        replacesAction: false,
      });
    }
    if (method.supportsMediaDownload) {
      const hasJsonResponse = method.response !== undefined;
      result.push({
        kind: "download",
        role: "action",
        sourceName: name,
        methodName: hasJsonResponse
          ? `${snakeMethodName(name)}_media`
          : gcpActionMethodName(name),
        description: `download the media of ${method.id} into a file`,
        config: extractMethodConfig(method),
        hasJsonResponse,
        replacesAction: !hasJsonResponse,
      });
    }
  }

  // Collision check against every other generated method name.
  const replaced = new Set(
    result.filter((m) => m.replacesAction).map((m) => m.sourceName),
  );
  const taken = new Set<string>(GENERATED_CRUD_METHOD_NAMES);
  for (const name of Object.keys(spec.actionMethods ?? {})) {
    if (!replaced.has(name)) taken.add(gcpActionMethodName(name));
  }
  for (const media of result) {
    if (taken.has(media.methodName)) {
      throw new Error(
        `media method name ${media.methodName} (from ${media.config.id}) collides with another generated method`,
      );
    }
    taken.add(media.methodName);
  }

  result.sort((a, b) => a.methodName.localeCompare(b.methodName));
  return result;
}

/** Spread-ready mediaMethods field: omitted when the resource has none. */
function mediaMethodsField(
  spec: ResourceSpec,
): { mediaMethods?: GcpMediaMethod[] } {
  const mediaMethods = buildMediaMethods(spec);
  return mediaMethods.length > 0 ? { mediaMethods } : {};
}

/**
 * A method's parameters with the project before the others. The last one
 * identifies the resource, but Storage Transfer lists its jobs' projectId after
 * their jobName.
 */
export function projectFirst(parameterOrder: string[]): string[] {
  const isProject = (name: string) =>
    name === "project" || name === "projectId";
  return [
    ...parameterOrder.filter(isProject),
    ...parameterOrder.filter((name) => !isProject(name)),
  ];
}

function extractMethodConfig(method: GcpMethod): GcpMethodConfig {
  const parameters: Record<
    string,
    { location: string; required?: boolean }
  > = {};
  if (method.parameters) {
    for (const [name, param] of Object.entries(method.parameters)) {
      parameters[name] = {
        location: param.location,
        required: param.required,
      };
    }
  }

  return {
    id: method.id,
    path: method.path,
    httpMethod: method.httpMethod,
    parameterOrder: projectFirst(method.parameterOrder || []),
    parameters,
  };
}

// === PROPERTY NORMALIZATION: GCP → CfProperty ===

/**
 * Converts a GCP schema's properties into CfProperty records.
 */
function gcpSchemaToCfProperties(
  schema: NormalizedGcpSchema,
): Record<string, CfProperty> {
  if (!schema.properties) return {};

  const result: Record<string, CfProperty> = {};
  for (const [name, prop] of Object.entries(schema.properties)) {
    // Sanitize property names that are invalid as bare JS identifiers.
    // GCP Discovery Documents sometimes have:
    //   - Dotted names: "header.bypassBillingFilter", "encryptionConfig.encryptionType"
    //   - Hyphenated names: "end-date", "max-results", "bulk-export-group"
    // Replace dots and hyphens with underscores so the generated Zod schemas
    // produce valid TypeScript.
    const safeName = sanitizePropertyName(name);
    result[safeName] = normalizeGcpToCfProperty(prop);
  }
  return result;
}

/**
 * Sanitize a GCP property name to be a valid JavaScript identifier.
 * Replaces dots, hyphens, and other invalid chars with underscores.
 */
function sanitizePropertyName(name: string): string {
  // Replace characters that are invalid in bare JS identifiers
  return name.replace(/[.\-/]/g, "_");
}

/**
 * Sanitize all keys in a CfProperty record.
 */
function sanitizePropertyNames(
  props: Record<string, CfProperty>,
): Record<string, CfProperty> {
  const result: Record<string, CfProperty> = {};
  for (const [name, prop] of Object.entries(props)) {
    result[sanitizePropertyName(name)] = prop;
  }
  return result;
}

/**
 * Normalizes a single GCP Discovery property into a CfProperty.
 */
function normalizeGcpToCfProperty(
  prop: NormalizedGcpSchema,
): CfProperty {
  const normalized = normalizeGcpProperty(prop);
  return gcpPropertyToCf(normalized);
}

/**
 * Normalizes GCP-specific property quirks (formats, types, etc.).
 */
export function normalizeGcpProperty(
  prop: NormalizedGcpSchema,
): NormalizedGcpSchema {
  const normalized: NormalizedGcpSchema = { ...prop };

  // Normalize descriptions
  if (normalized.description) {
    normalized.description = normalizeDescription(normalized.description);
  }

  // Transform "any" type to "string"
  if (normalized.type === "any") {
    normalized.type = "string";
  }

  // Normalize formats
  if (normalized.format) {
    const format = normalized.format;

    if (
      normalized.type === "integer" &&
      ["int32", "int64", "uint32", "uint64"].includes(format)
    ) {
      delete normalized.format;
    } else if (
      normalized.type === "number" &&
      ["float", "double", "decimal"].includes(format)
    ) {
      normalized.format = "double";
    } else if (
      normalized.type === "string" &&
      ["date-time", "date-time-rfc1123", "google-datetime"].includes(format)
    ) {
      normalized.format = "date-time";
    } else if (
      normalized.type === "string" &&
      ["uri", "url"].includes(format)
    ) {
      normalized.format = "uri";
    } else if (
      [
        "uuid",
        "email",
        "duration",
        "google-duration",
        "google-fieldmask",
        "date",
        "time",
        "byte",
        "binary",
        "password",
        "int32",
        "int64",
        "uint32",
        "uint64",
      ].includes(format)
    ) {
      delete normalized.format;
    }
  }

  // Parse min/max from strings (GCP sometimes has string-typed values)
  if (
    normalized.minimum !== undefined && typeof normalized.minimum === "string"
  ) {
    normalized.minimum = parseFloat(normalized.minimum as unknown as string);
  }
  if (
    normalized.maximum !== undefined && typeof normalized.maximum === "string"
  ) {
    normalized.maximum = parseFloat(normalized.maximum as unknown as string);
  }

  // Recursively normalize nested structures
  if (prop.properties) {
    normalized.properties = {};
    for (const [key, value] of Object.entries(prop.properties)) {
      normalized.properties[key] = normalizeGcpProperty(value);
    }
  }

  if (prop.items && typeof prop.items === "object") {
    normalized.items = normalizeGcpProperty(prop.items);
  }

  if (
    prop.additionalProperties &&
    typeof prop.additionalProperties === "object"
  ) {
    normalized.additionalProperties = normalizeGcpProperty(
      prop.additionalProperties as NormalizedGcpSchema,
    );
  }

  return normalized;
}

/**
 * Converts a normalized GCP property to CfProperty.
 */
function gcpPropertyToCf(prop: NormalizedGcpSchema): CfProperty {
  const type = prop.type || "string";

  switch (type) {
    case "string":
      return {
        type: "string",
        description: prop.description,
        enum: prop.enum,
        pattern: prop.pattern,
        minLength: prop.minLength,
        maxLength: prop.maxLength,
        format: prop.format,
        default: prop.default as string | undefined,
      };

    case "integer":
      return {
        type: "integer",
        description: prop.description,
        minimum: prop.minimum,
        maximum: prop.maximum,
        format: prop.format,
      };

    case "number":
      return {
        type: "number",
        description: prop.description,
        minimum: prop.minimum,
        maximum: prop.maximum,
        format: prop.format,
      };

    case "boolean":
      return {
        type: "boolean",
        description: prop.description,
      };

    case "array": {
      const items = prop.items
        ? gcpPropertyToCf(prop.items)
        : { type: "string" as const };
      return {
        type: "array",
        description: prop.description,
        items,
      };
    }

    case "object": {
      const result: CfProperty = {
        type: "object",
        description: prop.description,
      };

      if (prop.properties) {
        const cfProps: Record<string, CfProperty> = {};
        for (const [name, p] of Object.entries(prop.properties)) {
          cfProps[sanitizePropertyName(name)] = gcpPropertyToCf(p);
        }
        (result as { properties: Record<string, CfProperty> }).properties =
          cfProps;
      }

      if (prop.additionalProperties) {
        if (typeof prop.additionalProperties === "boolean") {
          (result as { additionalProperties: boolean })
            .additionalProperties = prop.additionalProperties;
        } else {
          (result as { additionalProperties: CfProperty })
            .additionalProperties = gcpPropertyToCf(
              prop.additionalProperties,
            );
        }
      }

      if (prop.required) {
        (result as { required: string[] }).required = prop.required;
      }

      // Carry title through for zodGenerator extraction
      if (prop.title) {
        (result as { title: string }).title = prop.title;
      }

      return result;
    }

    default:
      // Unknown type → treat as string
      return {
        type: "string",
        description: prop.description,
      };
  }
}

// === DETECTION UTILITIES ===

export function detectCreateOnlyProperties(
  schema: NormalizedGcpSchema | undefined,
): string[] {
  const createOnlyProps: string[] = [];
  if (!schema?.properties) return createOnlyProps;

  for (const [propName, propDef] of Object.entries(schema.properties)) {
    const rawDescription = propDef?.description || "";
    const description = rawDescription.replace(/\n/g, " ");

    const hasCreateOnlyPattern =
      /\bimmutable\b|((can|must) be )?set (only )?(at|on|during).*(resource )?(creation|creat)|((can|could|must) be )?specified (only )?(at|on|during).*(resource )?(creation|creat)|cannot be (chang|modif|updat)|must be set (at|on) creation and cannot be chang/i
        .test(description);
    const hasUpdateablePattern =
      /\b(and|or) (be )?(updated|changed|modified)\b/i.test(description);
    const isCreateOnly = hasCreateOnlyPattern && !hasUpdateablePattern;

    if (isCreateOnly) {
      createOnlyProps.push(propName);
    }
  }

  return createOnlyProps;
}

export function detectOutputOnlyProperties(
  schema: NormalizedGcpSchema | undefined,
): string[] {
  const outputOnlyProps: string[] = [];
  const KNOWN_OUTPUT_ONLY = new Set(["kind", "etag", "selfLink"]);

  if (!schema?.properties) return outputOnlyProps;

  for (const [propName, propDef] of Object.entries(schema.properties)) {
    if (KNOWN_OUTPUT_ONLY.has(propName)) {
      outputOnlyProps.push(propName);
      continue;
    }

    const rawDescription = propDef?.description || "";
    const description = rawDescription.replace(/\n/g, " ");

    const isOutputOnly =
      /\[Output Only\]|^Output only\.|is (a )?read only|read only property|\boutput only\b/i
        .test(description);

    if (isOutputOnly) {
      outputOnlyProps.push(propName);
    }
  }

  return outputOnlyProps;
}

export function detectDeprecatedProperties(
  schema: NormalizedGcpSchema | undefined,
): string[] {
  const deprecatedProps: string[] = [];
  if (!schema?.properties) return deprecatedProps;

  for (const [propName, propDef] of Object.entries(schema.properties)) {
    if (propDef?.deprecated === true) {
      deprecatedProps.push(propName);
    }
  }

  return deprecatedProps;
}

// === NAMING UTILITIES ===

export function cleanGcpApiTitle(title: string): string {
  return title
    .replace(/\s+API\s*$/i, "")
    .replace(/\s+API\s+/gi, " ")
    .replace(/\s+v\d+$/i, "")
    .replace(/\s+I{1,3}$/i, "")
    .trim();
}

export function deduplicateCloudWord(str: string): string {
  return str.replace(/\bCloud\s+Cloud\b/gi, "Cloud");
}

export function titleCaseResourcePath(segments: string[]): string {
  return segments
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(".");
}

export function buildGcpTypeName(
  title: string,
  resourcePath: string[],
): string {
  const cleanTitle = cleanGcpApiTitle(title);
  const fullResourceName = titleCaseResourcePath(resourcePath);
  return deduplicateCloudWord(`Google Cloud ${cleanTitle} ${fullResourceName}`);
}

function determinePrimaryIdentifier(
  method: GcpMethod | undefined,
): string[] {
  if (method?.parameterOrder && method.parameterOrder.length > 0) {
    const lastParam = method.parameterOrder[method.parameterOrder.length - 1];

    const identifierMap: Record<string, string> = {
      "name": "name",
      "resourceId": "id",
      "id": "id",
      "instanceId": "id",
      "diskId": "id",
      "networkId": "id",
    };

    return [identifierMap[lastParam] || "name"];
  }

  return ["name"];
}

/**
 * Resolve where each path parameter's value lives in stored state, which is
 * the raw GET response. Runs on the unsanitized response schema because state
 * keys are the API's own property names.
 *
 * `methods` lists get (or update/patch/delete) first; its last param is the
 * resource identifier. For a param P: `name`, when P is the resource
 * identifier, its description reads "Name of …" and state has a string `name`
 * (Compute addresses carry an unrelated `address` IP field); else a top-level
 * string property P; else a string property P inside a top-level `*Reference`
 * object (BigQuery datasetReference.datasetId); else, for the resource
 * identifier, the primary identifier, `<singular resource>Id` (Classroom
 * topics → topicId), `name`, then `id` when they are top-level strings. Params that resolve nowhere are omitted so the generator
 * keeps its existing fallback.
 */
export function resolveStateIdentifierPaths(
  schema: NormalizedGcpSchema,
  methods: Array<{
    parameterOrder?: string[];
    parameters?: Record<string, { location?: string; description?: string }>;
  }>,
  primaryId: string,
  resourceName = "",
): Record<string, string[]> {
  const props = schema.properties ?? {};
  // topics → topicId, policies → policyId, issuer → issuerId
  const singularIdField = `${
    resourceName.replace(/ies$/, "y").replace(/s$/, "")
  }Id`;
  const isString = (s: NormalizedGcpSchema | undefined) => s?.type === "string";
  // The resource identifier is the last param of the first method (get, or
  // update/patch/delete without one). Collection-level actions end in a
  // parent param such as region or bucket, which is not an identifier.
  const firstOrder = projectFirst(methods[0]?.parameterOrder ?? []);
  const identifier = firstOrder[firstOrder.length - 1];
  const identifierDescription =
    (identifier && methods[0]?.parameters?.[identifier]?.description) || "";
  const namedByName = /^(the )?name of\b/i.test(identifierDescription);
  const namedById = /\bID\b/.test(identifierDescription);
  const params: string[] = [];
  for (const method of methods) {
    for (const p of method.parameterOrder ?? []) {
      if (!params.includes(p)) params.push(p);
    }
  }

  const paths: Record<string, string[]> = {};
  for (const param of params) {
    if (param === "project" || param === "projectId") continue;
    if (param === identifier && namedByName && isString(props.name)) {
      paths[param] = ["name"];
      continue;
    }
    if (isString(props[param])) {
      paths[param] = [param];
      continue;
    }
    const refs = Object.keys(props).filter((k) =>
      k.endsWith("Reference") && isString(props[k].properties?.[param])
    );
    const stemRef = `${param.replace(/Id$/, "")}Reference`;
    const ref = refs.length === 1
      ? refs[0]
      : refs.includes(stemRef)
      ? stemRef
      : undefined;
    if (ref) {
      paths[param] = [ref, param];
      continue;
    }
    if (param !== identifier) continue;
    if (namedById && isString(props.id)) {
      paths[param] = ["id"];
      continue;
    }
    const field = [primaryId, singularIdField, "name", "id"].find((f) =>
      isString(props[f])
    );
    if (field) paths[param] = [field];
  }
  return paths;
}

/** Convert resource path to model slug, e.g., ["instances"] → "instances" */
export function resourcePathToModelSlug(resourcePath: string[]): string {
  return resourcePath.join("-").toLowerCase().replace(/_/g, "-");
}

/** Convert resource path to file name, e.g., ["instances"] → "instances" */
export function resourcePathToFileName(resourcePath: string[]): string {
  return resourcePath.join("_").toLowerCase();
}

// === HELPER UTILITIES ===

function normalizeDescription(desc: string | undefined): string {
  if (!desc) return "";
  return desc
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithRetry(
  url: string,
  retries = 3,
  delayMs = 250,
  timeoutMs = 30000,
): Promise<Response> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) {
        if (retries > 0) {
          await response.text(); // drain body to release connection
          console.warn(
            `Fetch failed for ${url} with status ${response.status}. Retrying in ${delayMs}ms...`,
          );
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          return fetchWithRetry(url, retries - 1, delayMs * 2, timeoutMs);
        }
        throw new Error(
          `Fetch failed after multiple retries for ${url}: ${response.statusText}`,
        );
      }
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  } catch (error) {
    if (retries > 0) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(
        `Fetch error for ${url}: ${message}. Retrying in ${delayMs}ms...`,
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      return fetchWithRetry(url, retries - 1, delayMs * 2, timeoutMs);
    }
    throw error;
  }
}

/**
 * Whether a discovery version id names a stable version. Alpha, beta and
 * preview versions describe resources that are not generally available, so
 * they are never fetched or generated.
 */
export function isStableGcpVersion(version: string): boolean {
  return !version.includes("alpha") && !version.includes("beta") &&
    !version.includes("preview");
}

function selectBestVersion(versions: DiscoveryItem[]): DiscoveryItem {
  const preferred = versions.find((v) => v.preferred);
  if (preferred) return preferred;

  const stableVersions = versions.filter((v) => isStableGcpVersion(v.version));
  const candidates = stableVersions.length > 0 ? stableVersions : versions;
  candidates.sort((a, b) => b.version.localeCompare(a.version));
  return candidates[0];
}

function stableStringify(obj: unknown, space = 2): string {
  function sortKeys(value: unknown): unknown {
    if (value === null || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map(sortKeys);

    const sorted: Record<string, unknown> = {};
    const keys = Object.keys(value).sort();
    for (const key of keys) {
      sorted[key] = sortKeys((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }

  return JSON.stringify(sortKeys(obj), null, space);
}
