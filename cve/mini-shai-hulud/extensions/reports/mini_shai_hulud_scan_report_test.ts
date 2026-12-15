import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { report } from "./mini_shai_hulud_scan_report.ts";

Deno.test("report export has expected shape", () => {
  assertEquals(report.name, "@swamp/cve/mini-shai-hulud-report");
  assertEquals(report.scope, "method");
  assertEquals(typeof report.execute, "function");
  assert(report.labels.includes("security"));
});

function makeScanResult(overrides: Record<string, unknown> = {}) {
  return {
    scanTimestamp: "2026-05-19T12:00:00.000Z",
    lockfilePath: "/project/deno.lock",
    lockfileFormat: "deno.lock",
    totalPackages: 3,
    compromisedCount: 1,
    cleanCount: 2,
    packages: [
      { name: "lodash", version: "4.17.21", status: "clean" },
      { name: "size-sensor", version: "1.0.4", status: "COMPROMISED" },
      { name: "zod", version: "4.3.6", status: "clean" },
    ],
    ...overrides,
  };
}

function makeContext(
  methodName: string,
  results: unknown[],
): {
  modelType: string;
  modelId: string;
  methodName: string;
  dataHandles: { specName: string; name: string; version: string }[];
  dataRepository: {
    getContent: (
      type: string,
      modelId: string,
      dataName: string,
      version: string,
    ) => Promise<Uint8Array | null>;
  };
} {
  const encoded = results.map((r) =>
    new TextEncoder().encode(JSON.stringify(r))
  );
  return {
    modelType: "@swamp/cve/mini-shai-hulud",
    modelId: "shai-hulud-scanner",
    methodName,
    dataHandles: results.map((_, i) => ({
      specName: "scanResult",
      name: `result-${i}`,
      version: "1",
    })),
    dataRepository: {
      getContent: (
        _type: string,
        _modelId: string,
        dataName: string,
        _version: string,
      ) => {
        const idx = parseInt(dataName.split("-")[1]);
        return Promise.resolve(encoded[idx] ?? null);
      },
    },
  };
}

Deno.test("report renders compromised packages table", async () => {
  const ctx = makeContext("scan", [makeScanResult()]);
  const { markdown, json } = await report.execute(ctx);

  assertStringIncludes(markdown, "Mini Shai-Hulud");
  assertStringIncludes(markdown, "| size-sensor | 1.0.4 | COMPROMISED |");
  assertStringIncludes(markdown, "| lodash | 4.17.21 | clean |");
  assertStringIncludes(markdown, "## VULNERABLE");

  const j = json as {
    lockfilePath: string;
    compromisedCount: number;
    status: string;
  }[];
  assertEquals(j.length, 1);
  assertEquals(j[0].compromisedCount, 1);
  assertEquals(j[0].status, "VULNERABLE");
});

Deno.test("report renders clean scan with CLEAN verdict", async () => {
  const ctx = makeContext("scan", [
    makeScanResult({
      compromisedCount: 0,
      cleanCount: 3,
      packages: [
        { name: "lodash", version: "4.17.21", status: "clean" },
        { name: "zod", version: "4.3.6", status: "clean" },
        { name: "react", version: "18.2.0", status: "clean" },
      ],
    }),
  ]);
  const { markdown, json } = await report.execute(ctx);

  assertStringIncludes(markdown, "## CLEAN");
  assertStringIncludes(markdown, "No compromised packages found");
  assert(!markdown.includes("VULNERABLE"));

  const j = json as { status: string }[];
  assertEquals(j[0].status, "CLEAN");
});

Deno.test("report returns empty for wrong model type", async () => {
  const ctx = makeContext("scan", [makeScanResult()]);
  ctx.modelType = "@swamp/cve/other";
  const { markdown } = await report.execute(ctx);
  assertEquals(markdown, "");
});

Deno.test("report returns empty for no matching handles", async () => {
  const ctx = makeContext("scan", [makeScanResult()]);
  ctx.dataHandles = [{ specName: "other", name: "x", version: "1" }];
  const { markdown } = await report.execute(ctx);
  assertEquals(markdown, "");
});

Deno.test("report handles multiple lockfiles", async () => {
  const result1 = makeScanResult();
  const result2 = makeScanResult({
    lockfilePath: "/other/package-lock.json",
    lockfileFormat: "package-lock.json",
    compromisedCount: 0,
    cleanCount: 3,
    packages: [
      { name: "lodash", version: "4.17.21", status: "clean" },
      { name: "zod", version: "4.3.6", status: "clean" },
      { name: "react", version: "18.2.0", status: "clean" },
    ],
  });
  const ctx = makeContext("scan", [result1, result2]);
  const { markdown, json } = await report.execute(ctx);

  assertStringIncludes(markdown, "/project/deno.lock");
  assertStringIncludes(markdown, "/other/package-lock.json");

  const j = json as { lockfilePath: string }[];
  assertEquals(j.length, 2);
});

Deno.test("report table contains all packages", async () => {
  const ctx = makeContext("scan", [makeScanResult()]);
  const { markdown } = await report.execute(ctx);

  assertStringIncludes(markdown, "| lodash | 4.17.21 | clean |");
  assertStringIncludes(markdown, "| size-sensor | 1.0.4 | COMPROMISED |");
  assertStringIncludes(markdown, "| zod | 4.3.6 | clean |");
});

Deno.test("report skips corrupted data handles", async () => {
  const validResult = makeScanResult();
  const validEncoded = new TextEncoder().encode(JSON.stringify(validResult));
  const corruptedEncoded = new TextEncoder().encode("{invalid json");

  const ctx = {
    modelType: "@swamp/cve/mini-shai-hulud",
    modelId: "scanner",
    methodName: "scan",
    dataHandles: [
      { specName: "scanResult", name: "corrupted", version: "1" },
      { specName: "scanResult", name: "valid", version: "1" },
    ],
    dataRepository: {
      getContent: (
        _type: string,
        _modelId: string,
        dataName: string,
        _version: string,
      ) => {
        if (dataName === "corrupted") return Promise.resolve(corruptedEncoded);
        return Promise.resolve(validEncoded);
      },
    },
  };

  const { markdown } = await report.execute(ctx);
  assertStringIncludes(markdown, "size-sensor");
  assertStringIncludes(markdown, "VULNERABLE");
});

function makeTreeContext(results: unknown[], summary: unknown) {
  const ctx = makeContext("scanTree", results);
  const encodedSummary = new TextEncoder().encode(JSON.stringify(summary));
  const getContent = ctx.dataRepository.getContent;
  ctx.dataHandles.push({
    specName: "scanSummary",
    name: "tree-summary",
    version: "1",
  });
  ctx.dataRepository.getContent = (type, modelId, dataName, version) =>
    dataName === "tree-summary"
      ? Promise.resolve(encodedSummary)
      : getContent(type, modelId, dataName, version);
  return ctx;
}

function makeSummary(overrides: Record<string, unknown> = {}) {
  return {
    scanTimestamp: "2026-12-15T12:00:00.000Z",
    roots: ["/srv"],
    fileNames: ["package-lock.json", "deno.lock"],
    maxDepth: null,
    filesFound: 2,
    filesScanned: 1,
    filesFailed: 1,
    totalPackages: 3,
    totalCompromised: 0,
    errorCount: 2,
    files: [
      {
        path: "/project/deno.lock",
        format: "deno.lock",
        status: "scanned",
        dataName: "project-deno-lock",
        totalPackages: 3,
        compromisedCount: 0,
        error: null,
      },
      {
        path: "/broken/package-lock.json",
        format: "package-lock.json",
        status: "error",
        dataName: null,
        totalPackages: null,
        compromisedCount: null,
        error: "Unexpected token",
      },
    ],
    walkErrors: [{ path: "/srv/locked", error: "Permission denied" }],
    ...overrides,
  };
}

const CLEAN_RESULT = {
  compromisedCount: 0,
  cleanCount: 3,
  packages: [
    { name: "lodash", version: "4.17.21", status: "clean" },
    { name: "zod", version: "4.3.6", status: "clean" },
    { name: "react", version: "18.2.0", status: "clean" },
  ],
};

Deno.test("report lists what a scanTree run could not scan", async () => {
  const ctx = makeTreeContext([makeScanResult(CLEAN_RESULT)], makeSummary());
  const { markdown, json } = await report.execute(ctx);

  assertStringIncludes(markdown, "## Not scanned");
  assertStringIncludes(
    markdown,
    "| /broken/package-lock.json | Unexpected token |",
  );
  assertStringIncludes(markdown, "| /srv/locked | Permission denied |");
  assertStringIncludes(markdown, "## INCOMPLETE");
  assert(!markdown.includes("## CLEAN"));
  assertStringIncludes(
    markdown,
    "**1** of **2** lockfile(s) scanned; **1** could not be scanned; **1** path(s) could not be searched. See **Not scanned** above.",
  );

  const j = json as {
    lockfilePath?: string;
    path?: string;
    status: string;
    error?: string;
  }[];
  assertEquals(j.map((r) => r.status), ["CLEAN", "ERROR", "NOT_SEARCHED"]);
  assertEquals(j[1].lockfilePath, "/broken/package-lock.json");
  assertEquals(j[2].path, "/srv/locked");
  assertEquals(j[2].error, "Permission denied");
});

Deno.test("report on a scanTree run with no errors omits Not scanned", async () => {
  const ctx = makeTreeContext(
    [makeScanResult()],
    makeSummary({
      filesFound: 1,
      filesFailed: 0,
      totalCompromised: 1,
      errorCount: 0,
      files: [],
      walkErrors: [],
    }),
  );
  const { markdown } = await report.execute(ctx);
  assert(!markdown.includes("Not scanned"));
  assertStringIncludes(markdown, "## VULNERABLE");
  assertStringIncludes(markdown, "**1** of **1** lockfile(s) scanned.");
});

Deno.test("report on a scanTree run that found no lockfiles", async () => {
  const ctx = makeTreeContext(
    [],
    makeSummary({
      filesFound: 0,
      filesScanned: 0,
      filesFailed: 0,
      errorCount: 0,
      files: [],
      walkErrors: [],
    }),
  );
  const { markdown, json } = await report.execute(ctx);
  assertStringIncludes(markdown, "## CLEAN");
  assertStringIncludes(markdown, "**0** of **0** lockfile(s) scanned.");
  assertEquals(json, []);
});

Deno.test("report on a scan run has no lockfile count line", async () => {
  const ctx = makeContext("scan", [makeScanResult()]);
  const { markdown } = await report.execute(ctx);
  assert(!markdown.includes("lockfile(s) scanned"));
  assert(!markdown.includes("Not scanned"));
});

Deno.test("report escapes pipes and newlines in Not scanned cells", async () => {
  const ctx = makeTreeContext(
    [],
    makeSummary({
      filesFound: 1,
      filesScanned: 0,
      totalPackages: 0,
      files: [{
        path: "/odd|dir/deno.lock",
        format: "deno.lock",
        status: "error",
        dataName: null,
        totalPackages: null,
        compromisedCount: null,
        error: "line one\nline | two",
      }],
      walkErrors: [],
    }),
  );
  const { markdown } = await report.execute(ctx);
  assertStringIncludes(
    markdown,
    "| /odd\\|dir/deno.lock | line one line \\| two |\n",
  );
});

Deno.test("report verdict uses the summary totals of a scanTree run", async () => {
  // The compromised file was scanned but its record could not be saved, so
  // only the summary knows about it.
  const ctx = makeTreeContext(
    [makeScanResult(CLEAN_RESULT)],
    makeSummary({
      filesFound: 2,
      filesScanned: 1,
      totalPackages: 5,
      totalCompromised: 1,
      files: [{
        path: "/unsaved/deno.lock",
        format: "deno.lock",
        status: "error",
        dataName: null,
        totalPackages: 2,
        compromisedCount: 1,
        error: "scanned, but its record could not be saved: invalid name",
      }],
      walkErrors: [],
    }),
  );
  const { markdown, json } = await report.execute(ctx);
  assertStringIncludes(markdown, "## VULNERABLE");
  assertStringIncludes(markdown, "**1** of **5** package(s) compromised");
  const j = json as {
    status: string;
    compromisedCount: number | null;
    error?: string;
  }[];
  assertEquals(j[1].status, "VULNERABLE");
  assertEquals(j[1].compromisedCount, 1);
  assertStringIncludes(j[1].error ?? "", "could not be saved");
});

Deno.test("report does not say CLEAN when no lockfile could be scanned", async () => {
  const ctx = makeTreeContext(
    [],
    makeSummary({
      filesFound: 1,
      filesScanned: 0,
      filesFailed: 1,
      totalPackages: 0,
      totalCompromised: 0,
      errorCount: 1,
      files: [{
        path: "/broken/deno.lock",
        format: "deno.lock",
        status: "error",
        dataName: null,
        totalPackages: null,
        compromisedCount: null,
        error: "Unexpected token",
      }],
      walkErrors: [],
    }),
  );
  const { markdown } = await report.execute(ctx);
  assert(!markdown.includes("## CLEAN"), markdown);
  assertStringIncludes(markdown, "## INCOMPLETE");
  assertStringIncludes(
    markdown,
    "No compromised packages found in the **0** package(s) scanned, but **1** lockfile(s) could not be scanned or saved.",
  );
});

Deno.test("report says INCOMPLETE when only directories could not be searched", async () => {
  const ctx = makeTreeContext(
    [makeScanResult(CLEAN_RESULT)],
    makeSummary({
      filesFound: 1,
      filesScanned: 1,
      filesFailed: 0,
      errorCount: 1,
      files: [],
    }),
  );
  const { markdown } = await report.execute(ctx);
  assertStringIncludes(markdown, "## INCOMPLETE");
  assertStringIncludes(
    markdown,
    "in the **3** package(s) scanned, but **1** path(s) could not be searched.",
  );
});

Deno.test("report names both kinds of unchecked path in INCOMPLETE", async () => {
  const ctx = makeTreeContext([makeScanResult(CLEAN_RESULT)], makeSummary());
  const { markdown } = await report.execute(ctx);
  assertStringIncludes(
    markdown,
    "but **1** lockfile(s) could not be scanned or saved and **1** path(s) could not be searched.",
  );
});

Deno.test("report says VULNERABLE over errors when something is compromised", async () => {
  const ctx = makeTreeContext(
    [makeScanResult()],
    makeSummary({ totalCompromised: 1 }),
  );
  const { markdown } = await report.execute(ctx);
  assertStringIncludes(markdown, "## VULNERABLE");
  assert(!markdown.includes("## INCOMPLETE"));
  assert(!markdown.includes("## CLEAN"));
});

/** A scanTree context whose summary record is present but corrupt. */
function corruptSummaryContext(results: unknown[]) {
  const ctx = makeTreeContext(results, makeSummary());
  const getContent = ctx.dataRepository.getContent;
  ctx.dataRepository.getContent = (type, modelId, dataName, version) =>
    dataName === "tree-summary"
      ? Promise.resolve(new TextEncoder().encode("{corrupt"))
      : getContent(type, modelId, dataName, version);
  return ctx;
}

Deno.test("report says INCOMPLETE when the summary cannot be read", async () => {
  const { markdown, json } = await report.execute(
    corruptSummaryContext([makeScanResult(CLEAN_RESULT)]),
  );
  assertStringIncludes(markdown, "## INCOMPLETE");
  assertStringIncludes(markdown, "summary record could not be read");
  assert(!markdown.includes("## CLEAN"));
  const j = json as { status: string; error?: string }[];
  assertEquals(j.map((r) => r.status), ["CLEAN", "SUMMARY_UNREADABLE"]);
  assertStringIncludes(j[1].error ?? "", "could not be read");
});

Deno.test("report renders INCOMPLETE for an unreadable summary and no records", async () => {
  const { markdown, json } = await report.execute(corruptSummaryContext([]));
  assertStringIncludes(markdown, "## INCOMPLETE");
  assertStringIncludes(markdown, "**0** package(s) scanned");
  assertEquals(
    (json as { status: string }[]).map((r) => r.status),
    ["SUMMARY_UNREADABLE"],
  );
});

Deno.test("report still says VULNERABLE when the summary cannot be read", async () => {
  const { markdown } = await report.execute(
    corruptSummaryContext([makeScanResult()]),
  );
  assertStringIncludes(markdown, "## VULNERABLE");
  assert(!markdown.includes("## INCOMPLETE"));
});

Deno.test("report JSON has no SUMMARY_UNREADABLE row when the summary reads", async () => {
  const { json } = await report.execute(
    makeTreeContext([makeScanResult(CLEAN_RESULT)], makeSummary()),
  );
  assert(
    !(json as { status: string }[]).some((r) =>
      r.status === "SUMMARY_UNREADABLE"
    ),
  );
});
