import { assert, assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import {
  checkPackage,
  COMPROMISED,
  detectFormat,
  findLockfiles,
  lockfileLabel,
  model,
  parseDenoLock,
  parsePackageLock,
  SUMMARY_NAME,
} from "./mini_shai_hulud_detect.ts";

Deno.test("model export has expected shape", () => {
  assertEquals(model.type, "@swamp/cve/mini-shai-hulud");
  assertEquals(typeof model.version, "string");
  assertEquals(
    new Set(Object.keys(model.methods)),
    new Set(["scan", "scanTree"]),
  );
  // The upgrade path test runs the first method; scan stays first.
  assertEquals(Object.keys(model.methods)[0], "scan");
  assertEquals(Object.keys(model.resources), ["scanResult", "scanSummary"]);
  assertEquals(model.resources.scanResult.lifetime, "infinite");
  assertEquals(model.resources.scanSummary.lifetime, "infinite");
  assertEquals(model.reports, ["@swamp/cve/mini-shai-hulud-report"]);
});

Deno.test("last upgrade entry targets the model version", () => {
  assertEquals(
    model.upgrades[model.upgrades.length - 1].toVersion,
    model.version,
  );
});

Deno.test("globalArguments accepts lockfilePath", () => {
  const result = model.globalArguments.parse({
    lockfilePath: "/path/to/deno.lock",
  });
  assertEquals(result.lockfilePath, "/path/to/deno.lock");
});

Deno.test("globalArguments accepts empty object", () => {
  const result = model.globalArguments.parse({});
  assertEquals(result.lockfilePath, undefined);
});

Deno.test("compromised database has entries", () => {
  const count = Object.keys(COMPROMISED).length;
  assertEquals(count > 300, true, `Expected 300+ entries, got ${count}`);
});

Deno.test("checkPackage identifies compromised package", () => {
  assertEquals(checkPackage("size-sensor", "1.0.4"), "COMPROMISED");
  assertEquals(checkPackage("size-sensor", "1.1.4"), "COMPROMISED");
  assertEquals(checkPackage("size-sensor", "1.2.4"), "COMPROMISED");
  assertEquals(checkPackage("echarts-for-react", "3.0.7"), "COMPROMISED");
  assertEquals(checkPackage("@antv/g2", "5.5.8"), "COMPROMISED");
  assertEquals(checkPackage("timeago.js", "4.1.2"), "COMPROMISED");
});

Deno.test("checkPackage marks clean versions as clean", () => {
  assertEquals(checkPackage("size-sensor", "1.0.3"), "clean");
  assertEquals(checkPackage("size-sensor", "1.0.5"), "clean");
  assertEquals(checkPackage("@antv/g2", "5.5.7"), "clean");
});

Deno.test("checkPackage marks unknown packages as clean", () => {
  assertEquals(checkPackage("lodash", "4.17.21"), "clean");
  assertEquals(checkPackage("react", "18.2.0"), "clean");
});

Deno.test("detectFormat identifies deno.lock", () => {
  assertEquals(detectFormat("/project/deno.lock"), "deno.lock");
  assertEquals(detectFormat("deno.lock"), "deno.lock");
});

Deno.test("detectFormat identifies package-lock.json", () => {
  assertEquals(
    detectFormat("/project/package-lock.json"),
    "package-lock.json",
  );
});

Deno.test("detectFormat rejects unsupported lockfile formats", () => {
  assertThrows(
    () => detectFormat("yarn.lock"),
    Error,
    "Unsupported lockfile format",
  );
  assertThrows(
    () => detectFormat("/project/bun.lock"),
    Error,
    "Unsupported lockfile format",
  );
});

Deno.test("parseDenoLock extracts npm packages", () => {
  const lock = JSON.stringify({
    version: "4",
    specifiers: {
      "npm:zod@4.3.6": "4.3.6",
    },
    npm: {
      "zod@4.3.6": { integrity: "sha256-abc" },
      "@antv/g2@5.5.8": { integrity: "sha256-def" },
      "size-sensor@1.0.4_peer": { integrity: "sha256-ghi" },
    },
  });

  const entries = parseDenoLock(lock);
  assertEquals(entries.length, 3);

  const zod = entries.find((e) => e.name === "zod");
  assertEquals(zod?.version, "4.3.6");

  const g2 = entries.find((e) => e.name === "@antv/g2");
  assertEquals(g2?.version, "5.5.8");

  // Peer dep suffix stripped
  const sensor = entries.find((e) => e.name === "size-sensor");
  assertEquals(sensor?.version, "1.0.4");
});

Deno.test("parseDenoLock handles empty npm section", () => {
  const lock = JSON.stringify({ version: "4" });
  assertEquals(parseDenoLock(lock), []);
});

Deno.test("parsePackageLock v2 extracts from packages field", () => {
  const lock = JSON.stringify({
    lockfileVersion: 2,
    packages: {
      "": { version: "1.0.0" },
      "node_modules/size-sensor": { version: "1.0.4" },
      "node_modules/@antv/g2": { version: "5.5.8" },
      "node_modules/lodash": { version: "4.17.21" },
    },
  });

  const entries = parsePackageLock(lock);
  assertEquals(entries.length, 3);

  const sensor = entries.find((e) => e.name === "size-sensor");
  assertEquals(sensor?.version, "1.0.4");

  const g2 = entries.find((e) => e.name === "@antv/g2");
  assertEquals(g2?.version, "5.5.8");
});

Deno.test("parsePackageLock v2 extracts nested node_modules correctly", () => {
  const lock = JSON.stringify({
    lockfileVersion: 2,
    packages: {
      "": { version: "1.0.0" },
      "node_modules/some-lib": { version: "2.0.0" },
      "node_modules/some-lib/node_modules/size-sensor": { version: "1.0.4" },
      "node_modules/foo/node_modules/@antv/g2": { version: "5.5.8" },
    },
  });

  const entries = parsePackageLock(lock);
  assertEquals(entries.length, 3);

  const sensor = entries.find((e) => e.name === "size-sensor");
  assertEquals(sensor?.version, "1.0.4");

  const g2 = entries.find((e) => e.name === "@antv/g2");
  assertEquals(g2?.version, "5.5.8");
});

Deno.test("parsePackageLock v1 extracts from dependencies field", () => {
  const lock = JSON.stringify({
    lockfileVersion: 1,
    dependencies: {
      "size-sensor": {
        version: "1.0.4",
      },
      "lodash": {
        version: "4.17.21",
        dependencies: {
          "nested-pkg": { version: "1.0.0" },
        },
      },
    },
  });

  const entries = parsePackageLock(lock);
  assertEquals(entries.length, 3);
  assertEquals(entries.find((e) => e.name === "nested-pkg")?.version, "1.0.0");
});

Deno.test("scan method executes against a temp lockfile", async () => {
  const tmpDir = await Deno.makeTempDir();
  const tmpFile = `${tmpDir}/deno.lock`;
  try {
    await Deno.writeTextFile(
      tmpFile,
      JSON.stringify({
        version: "4",
        npm: {
          "size-sensor@1.0.4": { integrity: "sha256-abc" },
          "lodash@4.17.21": { integrity: "sha256-def" },
          "@antv/g2@5.5.8": { integrity: "sha256-ghi" },
        },
      }),
    );

    const handles: { specName: string; label: string; data: unknown }[] = [];
    const context = {
      globalArgs: { lockfilePath: tmpFile },
      logger: { info: (_msg: string) => {} },
      writeResource: (
        specName: string,
        label: string,
        data: unknown,
      ) => {
        handles.push({ specName, label, data });
        return Promise.resolve({ name: label });
      },
    };

    const result = await model.methods.scan.execute({}, context);
    assertEquals(result.dataHandles.length, 1);
    assertEquals(handles.length, 1);
    assertEquals(handles[0].specName, "scanResult");
    assertEquals(handles[0].label.includes("/"), false);
    assertEquals(handles[0].label.includes("\\"), false);
    assertEquals(handles[0].label.includes(".."), false);

    const scanResult = handles[0].data as {
      totalPackages: number;
      compromisedCount: number;
      cleanCount: number;
      packages: { name: string; version: string; status: string }[];
    };
    assertEquals(scanResult.totalPackages, 3);
    assertEquals(scanResult.compromisedCount, 2);
    assertEquals(scanResult.cleanCount, 1);

    const compromised = scanResult.packages.filter(
      (p) => p.status === "COMPROMISED",
    );
    assertEquals(compromised.length, 2);
    const names = compromised.map((p) => p.name).sort();
    assertEquals(names, ["@antv/g2", "size-sensor"]);
  } finally {
    await Deno.remove(tmpDir, { recursive: true });
  }
});

Deno.test("scan method accepts lockfilePath override", async () => {
  const tmpDir = await Deno.makeTempDir();
  const tmpFile = `${tmpDir}/deno.lock`;
  try {
    await Deno.writeTextFile(
      tmpFile,
      JSON.stringify({
        version: "4",
        npm: {
          "lodash@4.17.21": { integrity: "sha256-abc" },
        },
      }),
    );

    const handles: { data: unknown }[] = [];
    const context = {
      globalArgs: { lockfilePath: "/nonexistent" },
      logger: { info: (_msg: string) => {} },
      writeResource: (
        _specName: string,
        _instanceName: string,
        data: unknown,
      ) => {
        handles.push({ data });
        return Promise.resolve({ name: "x" });
      },
    };

    await model.methods.scan.execute({ lockfilePath: tmpFile }, context);
    const result = handles[0].data as { compromisedCount: number };
    assertEquals(result.compromisedCount, 0);
  } finally {
    await Deno.remove(tmpDir, { recursive: true });
  }
});

Deno.test("scan record label is unchanged", () => {
  assertEquals(
    lockfileLabel("/home/me/project/deno.lock"),
    "home-me-project-deno-lock",
  );
  assertEquals(
    lockfileLabel("./package-lock.json"),
    "package-lock-json",
  );
});

// ---------------------------------------------------------------------------
// scanTree
// ---------------------------------------------------------------------------

const COMPROMISED_DENO_LOCK = JSON.stringify({
  version: "4",
  npm: {
    "size-sensor@1.0.4": { integrity: "sha256-abc" },
    "lodash@4.17.21": { integrity: "sha256-def" },
  },
});

const CLEAN_PACKAGE_LOCK = JSON.stringify({
  lockfileVersion: 3,
  packages: {
    "": { version: "1.0.0" },
    "node_modules/lodash": { version: "4.17.21" },
  },
});

/** Writes `files` (path relative to `root` → content) under `root`. */
async function writeTree(root: string, files: Record<string, string>) {
  for (const [rel, content] of Object.entries(files)) {
    const path = `${root}/${rel}`;
    await Deno.mkdir(path.substring(0, path.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.writeTextFile(path, content);
  }
}

async function withTempDir(fn: (dir: string) => Promise<void>) {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    await fn(dir);
  } finally {
    await Deno.chmod(dir, 0o755).catch(() => {});
    await Deno.remove(dir, { recursive: true });
  }
}

interface Written {
  specName: string;
  name: string;
  data: unknown;
}

function treeContext() {
  const written: Written[] = [];
  const context = {
    globalArgs: {},
    logger: { info: (_msg: string) => {} },
    writeResource: (specName: string, name: string, data: unknown) => {
      written.push({ specName, name, data });
      return Promise.resolve({ name });
    },
  };
  return { written, context };
}

interface Summary {
  roots: string[];
  fileNames: string[];
  maxDepth: number | null;
  filesFound: number;
  filesScanned: number;
  filesFailed: number;
  totalPackages: number;
  totalCompromised: number;
  errorCount: number;
  files: {
    path: string;
    format: string;
    status: string;
    dataName: string | null;
    totalPackages: number | null;
    compromisedCount: number | null;
    error: string | null;
  }[];
  walkErrors: { path: string; error: string }[];
}

function summaryOf(written: Written[]): Summary {
  const summaries = written.filter((w) => w.specName === "scanSummary");
  assertEquals(summaries.length, 1);
  assertEquals(summaries[0].name, SUMMARY_NAME);
  return summaries[0].data as Summary;
}

Deno.test("scanTree scans every lockfile under the roots", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "a/deno.lock": COMPROMISED_DENO_LOCK,
      "b/package-lock.json": CLEAN_PACKAGE_LOCK,
      "b/nested/deep/deno.lock": COMPROMISED_DENO_LOCK,
      "c/README.md": "not a lockfile",
    });
    const { written, context } = treeContext();
    const result = await model.methods.scanTree.execute(
      { roots: [dir] },
      context,
    );

    const records = written.filter((w) => w.specName === "scanResult");
    assertEquals(records.length, 3);
    assertEquals(result.dataHandles.length, 4);

    const summary = summaryOf(written);
    assertEquals(summary.filesFound, 3);
    assertEquals(summary.filesScanned, 3);
    assertEquals(summary.filesFailed, 0);
    assertEquals(summary.totalCompromised, 2);
    assertEquals(summary.totalPackages, 5);
    assertEquals(summary.errorCount, 0);
    assertEquals(summary.maxDepth, null);
    assertEquals(summary.fileNames, ["package-lock.json", "deno.lock"]);
    assertEquals(summary.files.map((f) => f.path), [
      `${dir}/a/deno.lock`,
      `${dir}/b/nested/deep/deno.lock`,
      `${dir}/b/package-lock.json`,
    ]);
    assertEquals(
      summary.files.map((f) => f.compromisedCount),
      [1, 1, 0],
    );

    // Each file's dataName is the record it was written to, named as scan
    // names it, and none is the summary's name.
    for (const f of summary.files) {
      assertEquals(f.dataName, lockfileLabel(f.path));
      assert(records.some((r) => r.name === f.dataName));
    }
    assert(records.every((r) => r.name !== SUMMARY_NAME));
    for (const r of records) {
      assertEquals(r.name.includes("/"), false);
      assertEquals(r.name.includes(".."), false);
    }
  });
});

Deno.test("scanTree skips node_modules and .git", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "app/package-lock.json": CLEAN_PACKAGE_LOCK,
      "app/node_modules/dep/package-lock.json": COMPROMISED_DENO_LOCK,
      "app/.git/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute({ roots: [dir] }, context);
    const summary = summaryOf(written);
    assertEquals(summary.files.map((f) => f.path), [
      `${dir}/app/package-lock.json`,
    ]);
  });
});

Deno.test("scanTree honours maxDepth", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "deno.lock": COMPROMISED_DENO_LOCK,
      "one/deno.lock": COMPROMISED_DENO_LOCK,
      "one/two/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const depth0 = await findLockfiles([dir], ["deno.lock"], 0);
    assertEquals(depth0.files, [`${dir}/deno.lock`]);
    const depth1 = await findLockfiles([dir], ["deno.lock"], 1);
    assertEquals(depth1.files, [`${dir}/deno.lock`, `${dir}/one/deno.lock`]);
    const unlimited = await findLockfiles([dir], ["deno.lock"]);
    assertEquals(unlimited.files.length, 3);

    const { written, context } = treeContext();
    await model.methods.scanTree.execute(
      { roots: [dir], maxDepth: 1 },
      context,
    );
    const summary = summaryOf(written);
    assertEquals(summary.maxDepth, 1);
    assertEquals(summary.filesFound, 2);
  });
});

Deno.test("scanTree looks only for the requested fileNames", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "a/deno.lock": COMPROMISED_DENO_LOCK,
      "b/package-lock.json": CLEAN_PACKAGE_LOCK,
    });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute(
      { roots: [dir], fileNames: ["package-lock.json"] },
      context,
    );
    const summary = summaryOf(written);
    assertEquals(summary.fileNames, ["package-lock.json"]);
    assertEquals(summary.files.map((f) => f.path), [
      `${dir}/b/package-lock.json`,
    ]);
  });
});

Deno.test("scanTree records malformed lockfiles as per-file errors", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "bad-json/deno.lock": "{not json",
      "null-json/package-lock.json": "null",
      "good/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute({ roots: [dir] }, context);

    const records = written.filter((w) => w.specName === "scanResult");
    assertEquals(records.length, 1);

    const summary = summaryOf(written);
    assertEquals(summary.filesFound, 3);
    assertEquals(summary.filesScanned, 1);
    assertEquals(summary.filesFailed, 2);
    assertEquals(summary.errorCount, 2);
    assertEquals(summary.totalCompromised, 1);
    const failed = summary.files.filter((f) => f.status === "error");
    assertEquals(failed.map((f) => f.path), [
      `${dir}/bad-json/deno.lock`,
      `${dir}/null-json/package-lock.json`,
    ]);
    for (const f of failed) {
      assert(f.error && f.error.length > 0);
      assertEquals(f.dataName, null);
      assertEquals(f.compromisedCount, null);
      assertEquals(f.totalPackages, null);
    }
  });
});

/** Whether chmod 000 actually stops reads here (it does not for root). */
async function chmodBlocksReads(dir: string): Promise<boolean> {
  const probe = `${dir}/probe`;
  await Deno.writeTextFile(probe, "x");
  await Deno.chmod(probe, 0o000);
  try {
    await Deno.readTextFile(probe);
    return false;
  } catch {
    return true;
  } finally {
    await Deno.chmod(probe, 0o644);
    await Deno.remove(probe);
  }
}

Deno.test("scanTree records unreadable lockfiles and directories", async () => {
  await withTempDir(async (dir) => {
    if (!(await chmodBlocksReads(dir))) {
      // Running as root: permissions cannot make a path unreadable.
      return;
    }
    await writeTree(dir, {
      "locked-file/deno.lock": COMPROMISED_DENO_LOCK,
      "locked-dir/inner/deno.lock": COMPROMISED_DENO_LOCK,
      "open/deno.lock": COMPROMISED_DENO_LOCK,
    });
    await Deno.chmod(`${dir}/locked-file/deno.lock`, 0o000);
    await Deno.chmod(`${dir}/locked-dir`, 0o000);
    try {
      const { written, context } = treeContext();
      await model.methods.scanTree.execute({ roots: [dir] }, context);
      const summary = summaryOf(written);
      assertEquals(summary.filesScanned, 1);
      assertEquals(summary.filesFailed, 1);
      assertEquals(
        summary.files.find((f) => f.status === "error")?.path,
        `${dir}/locked-file/deno.lock`,
      );
      assertEquals(summary.walkErrors.map((w) => w.path), [
        `${dir}/locked-dir`,
      ]);
      assertEquals(summary.errorCount, 2);
    } finally {
      await Deno.chmod(`${dir}/locked-file/deno.lock`, 0o644);
      await Deno.chmod(`${dir}/locked-dir`, 0o755);
    }
  });
});

Deno.test("scanTree records missing roots and file roots as walk errors", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "project/deno.lock": COMPROMISED_DENO_LOCK,
      "plain-file": "x",
    });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute(
      { roots: [`${dir}/missing`, `${dir}/plain-file`, `${dir}/project`] },
      context,
    );
    const summary = summaryOf(written);
    assertEquals(summary.filesScanned, 1);
    assertEquals(summary.walkErrors.map((w) => w.path), [
      `${dir}/missing`,
      `${dir}/plain-file`,
    ]);
    assertEquals(
      summary.walkErrors.find((w) => w.path === `${dir}/plain-file`)?.error,
      "not a directory",
    );
    assertEquals(summary.errorCount, 2);
  });
});

Deno.test("scanTree scans a file reached from overlapping roots once", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, { "a/b/deno.lock": COMPROMISED_DENO_LOCK });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute(
      { roots: [dir, `${dir}/a`, `${dir}/a/b/`] },
      context,
    );
    const summary = summaryOf(written);
    assertEquals(summary.filesFound, 1);
    assertEquals(
      written.filter((w) => w.specName === "scanResult").length,
      1,
    );
  });
});

Deno.test("scanTree does not follow symlinks", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "outside/deno.lock": COMPROMISED_DENO_LOCK,
      "root/real/deno.lock": COMPROMISED_DENO_LOCK,
    });
    await Deno.symlink(`${dir}/outside`, `${dir}/root/linked-dir`);
    await Deno.symlink(
      `${dir}/outside/deno.lock`,
      `${dir}/root/real/package-lock.json`,
    );
    // A cycle back to the root must not loop.
    await Deno.symlink(`${dir}/root`, `${dir}/root/real/loop`);

    const found = await findLockfiles(
      [`${dir}/root`],
      ["deno.lock", "package-lock.json"],
    );
    assertEquals(found.files, [`${dir}/root/real/deno.lock`]);
    assertEquals(found.errors, []);
  });
});

Deno.test("scanTree gives colliding labels distinct data names", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "app.v2/deno.lock": COMPROMISED_DENO_LOCK,
      "app-v2/deno.lock": COMPROMISED_DENO_LOCK,
      "app/v2/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const { written, context } = treeContext();
    await model.methods.scanTree.execute({ roots: [dir] }, context);
    const names = written
      .filter((w) => w.specName === "scanResult")
      .map((w) => w.name);
    assertEquals(names.length, 3);
    assertEquals(new Set(names).size, 3);
    // The first keeps scan's name; the rest get a stable suffix.
    assert(names.includes(lockfileLabel(`${dir}/app-v2/deno.lock`)));

    const again = treeContext();
    await model.methods.scanTree.execute({ roots: [dir] }, again.context);
    assertEquals(
      again.written.filter((w) => w.specName === "scanResult").map((w) =>
        w.name
      ),
      names,
    );
  });
});

Deno.test("scanTree arguments reject relative and empty roots", () => {
  const args = model.methods.scanTree.arguments;
  assertEquals(args.safeParse({ roots: ["relative/dir"] }).success, false);
  assertEquals(args.safeParse({ roots: [] }).success, false);
  assertEquals(args.safeParse({}).success, false);
  assertEquals(
    args.safeParse({ roots: ["/abs"], fileNames: ["yarn.lock"] }).success,
    false,
  );
  assertEquals(
    args.safeParse({ roots: ["/abs"], maxDepth: -1 }).success,
    false,
  );
  const parsed = args.parse({ roots: ["/abs"] });
  assertEquals(parsed.fileNames, ["package-lock.json", "deno.lock"]);
  assertEquals(parsed.maxDepth, undefined);
});

Deno.test("scanTree with no lockfiles still writes a summary", async () => {
  await withTempDir(async (dir) => {
    const { written, context } = treeContext();
    await model.methods.scanTree.execute({ roots: [dir] }, context);
    assertEquals(written.length, 1);
    const summary = summaryOf(written);
    assertEquals(summary.filesFound, 0);
    assertEquals(summary.totalCompromised, 0);
    assertEquals(summary.errorCount, 0);
  });
});

Deno.test("scanTree records a failed save as a per-file error and still writes the summary", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "a/deno.lock": COMPROMISED_DENO_LOCK,
      "b/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const { written, context } = treeContext();
    const failing = lockfileLabel(`${dir}/a/deno.lock`);
    const save = context.writeResource;
    context.writeResource = (specName: string, name: string, data: unknown) =>
      name === failing
        ? Promise.reject(new Error("invalid data name"))
        : save(specName, name, data);

    await model.methods.scanTree.execute({ roots: [dir] }, context);

    const records = written.filter((w) => w.specName === "scanResult");
    assertEquals(records.length, 1);
    const summary = summaryOf(written);
    assertEquals(summary.filesScanned, 1);
    assertEquals(summary.filesFailed, 1);
    assertEquals(summary.errorCount, 1);
    // The scan of the unsaved file still counts toward the alert field.
    assertEquals(summary.totalCompromised, 2);
    const failed = summary.files.find((f) => f.status === "error");
    assertEquals(failed?.path, `${dir}/a/deno.lock`);
    assertEquals(failed?.dataName, null);
    assertEquals(failed?.compromisedCount, 1);
    assert(failed?.error?.includes("invalid data name"));
  });
});

Deno.test("scanTree normalizes roots before comparing paths", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, { "a/b/deno.lock": COMPROMISED_DENO_LOCK });
    const found = await findLockfiles(
      [`${dir}/a/./b`, `${dir}//a/b`, `${dir}/a/x/../b/`],
      ["deno.lock"],
    );
    assertEquals(found.files, [`${dir}/a/b/deno.lock`]);
    assertEquals(found.errors, []);

    const missing = await findLockfiles([`${dir}/a/../nope/`], ["deno.lock"]);
    assertEquals(missing.errors.map((e) => e.path), [`${dir}/nope`]);
  });
});

/** Runs `fn` while counting the directories Deno.readDir is asked to read. */
async function countingReads(fn: () => Promise<void>): Promise<string[]> {
  const reads: string[] = [];
  const readDir = Deno.readDir;
  Deno.readDir = (path: string | URL) => {
    reads.push(String(path));
    return readDir(path);
  };
  try {
    await fn();
  } finally {
    Deno.readDir = readDir;
  }
  return reads;
}

Deno.test("scanTree reads a directory under overlapping roots once", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, { "a/b/c/deno.lock": COMPROMISED_DENO_LOCK });
    for (const roots of [[dir, `${dir}/a/b`], [`${dir}/a/b`, dir]]) {
      let files: string[] = [];
      const reads = await countingReads(async () => {
        files = (await findLockfiles(roots, ["deno.lock"])).files;
      });
      assertEquals(files, [`${dir}/a/b/c/deno.lock`]);
      assert(reads.includes(`${dir}/a/b`), "readDir stub saw no reads");
      assertEquals(reads.length, new Set(reads).size);
    }
  });
});

Deno.test("scanTree searches a nested root deeper than its parent reached", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, { "a/b/c/deno.lock": COMPROMISED_DENO_LOCK });
    // From the outer root, maxDepth 1 stops at a/b; the nested root a/b
    // still gets its own full level below it, in either order.
    for (const roots of [[dir, `${dir}/a/b`], [`${dir}/a/b`, dir]]) {
      const found = await findLockfiles(roots, ["deno.lock"], 1);
      assertEquals(found.files, [`${dir}/a/b/c/deno.lock`]);
    }
  });
});

Deno.test("scanTree still searches a nested root inside node_modules", async () => {
  await withTempDir(async (dir) => {
    await writeTree(dir, {
      "app/node_modules/pkg/deno.lock": COMPROMISED_DENO_LOCK,
    });
    const found = await findLockfiles(
      [dir, `${dir}/app/node_modules/pkg`],
      ["deno.lock"],
    );
    assertEquals(found.files, [`${dir}/app/node_modules/pkg/deno.lock`]);
  });
});
