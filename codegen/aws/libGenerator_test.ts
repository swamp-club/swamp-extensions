import { assert, assertEquals } from "@std/assert";
import { generateAwsLibFile } from "./libGenerator.ts";
import { findBareSpecifiers } from "../shared/importSpecifiers.ts";

// The generated `_lib/aws.ts` is a string template. To test resolveRegion()
// (which is module-private), we write a modified copy that exports it, then
// dynamic-import with a cache-busting query so each test gets a fresh module.

interface ResolveRegionLib {
  resolveRegion: (
    credentials?: { region?: string },
  ) => string;
}

async function importResolveRegion(): Promise<
  { mod: ResolveRegionLib; cleanup: () => Promise<void> }
> {
  const generated = generateAwsLibFile();
  // Export resolveRegion and strip the CloudControl import (not needed for
  // region resolution tests, and avoids downloading the npm package).
  const testable = generated
    .replace("function resolveRegion(", "export function resolveRegion(")
    .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"npm:@aws-sdk.*?";/m, "")
    .replace(/^import\s+jsonpatch.*?;/m, "");
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  await Deno.writeTextFile(tmp, testable);
  try {
    const mod = await import(
      `file://${tmp}?v=${crypto.randomUUID()}`
    ) as unknown as ResolveRegionLib;
    return {
      mod,
      cleanup: async () => {
        await Deno.remove(tmp);
      },
    };
  } catch (err) {
    await Deno.remove(tmp);
    throw err;
  }
}

function withEnv(
  vars: Record<string, string | undefined>,
  fn: () => void,
): void {
  const originals: Record<string, string | undefined> = {};
  for (const key of Object.keys(vars)) {
    originals[key] = Deno.env.get(key);
  }
  try {
    for (const [key, val] of Object.entries(vars)) {
      if (val === undefined) {
        Deno.env.delete(key);
      } else {
        Deno.env.set(key, val);
      }
    }
    fn();
  } finally {
    for (const [key, val] of Object.entries(originals)) {
      if (val === undefined) {
        Deno.env.delete(key);
      } else {
        Deno.env.set(key, val);
      }
    }
  }
}

Deno.test("resolveRegion: explicit credentials.region wins over everything", async () => {
  const { mod, cleanup } = await importResolveRegion();
  try {
    withEnv(
      { AWS_REGION: "ap-southeast-1", AWS_DEFAULT_REGION: "ap-northeast-1" },
      () => {
        assertEquals(
          mod.resolveRegion({ region: "eu-west-2" }),
          "eu-west-2",
        );
      },
    );
  } finally {
    await cleanup();
  }
});

Deno.test("resolveRegion: AWS_REGION takes precedence over AWS_DEFAULT_REGION", async () => {
  const { mod, cleanup } = await importResolveRegion();
  try {
    withEnv(
      {
        AWS_REGION: "us-west-2",
        AWS_DEFAULT_REGION: "eu-central-1",
        AWS_PROFILE: undefined,
        AWS_CONFIG_FILE: undefined,
      },
      () => {
        assertEquals(mod.resolveRegion(), "us-west-2");
      },
    );
  } finally {
    await cleanup();
  }
});

Deno.test("resolveRegion: AWS_DEFAULT_REGION used when AWS_REGION is unset", async () => {
  const { mod, cleanup } = await importResolveRegion();
  try {
    withEnv(
      {
        AWS_REGION: undefined,
        AWS_DEFAULT_REGION: "eu-central-1",
        AWS_PROFILE: undefined,
        AWS_CONFIG_FILE: undefined,
      },
      () => {
        assertEquals(mod.resolveRegion(), "eu-central-1");
      },
    );
  } finally {
    await cleanup();
  }
});

Deno.test("resolveRegion: reads region from ~/.aws/config default profile", async () => {
  const { mod, cleanup } = await importResolveRegion();
  const configFile = await Deno.makeTempFile({ suffix: ".ini" });
  try {
    await Deno.writeTextFile(
      configFile,
      "[default]\nregion = ap-southeast-2\noutput = json\n",
    );
    withEnv(
      {
        AWS_REGION: undefined,
        AWS_DEFAULT_REGION: undefined,
        AWS_PROFILE: undefined,
        AWS_CONFIG_FILE: configFile,
      },
      () => {
        assertEquals(mod.resolveRegion(), "ap-southeast-2");
      },
    );
  } finally {
    await Deno.remove(configFile);
    await cleanup();
  }
});

Deno.test("resolveRegion: reads region from named profile", async () => {
  const { mod, cleanup } = await importResolveRegion();
  const configFile = await Deno.makeTempFile({ suffix: ".ini" });
  try {
    await Deno.writeTextFile(
      configFile,
      "[default]\nregion = us-east-1\n\n[profile staging]\nregion = eu-west-1\n",
    );
    withEnv(
      {
        AWS_REGION: undefined,
        AWS_DEFAULT_REGION: undefined,
        AWS_PROFILE: "staging",
        AWS_CONFIG_FILE: configFile,
      },
      () => {
        assertEquals(mod.resolveRegion(), "eu-west-1");
      },
    );
  } finally {
    await Deno.remove(configFile);
    await cleanup();
  }
});

Deno.test("resolveRegion: falls back to us-east-1 when all sources absent", async () => {
  const { mod, cleanup } = await importResolveRegion();
  try {
    withEnv(
      {
        AWS_REGION: undefined,
        AWS_DEFAULT_REGION: undefined,
        AWS_PROFILE: undefined,
        AWS_CONFIG_FILE: "/nonexistent/path/config",
        HOME: undefined,
      },
      () => {
        assertEquals(mod.resolveRegion(), "us-east-1");
      },
    );
  } finally {
    await cleanup();
  }
});

Deno.test("resolveRegion: falls back to us-east-1 when HOME is unset and no AWS_CONFIG_FILE", async () => {
  const { mod, cleanup } = await importResolveRegion();
  try {
    withEnv(
      {
        AWS_REGION: undefined,
        AWS_DEFAULT_REGION: undefined,
        AWS_PROFILE: undefined,
        AWS_CONFIG_FILE: undefined,
        HOME: undefined,
      },
      () => {
        assertEquals(mod.resolveRegion(), "us-east-1");
      },
    );
  } finally {
    await cleanup();
  }
});

Deno.test("generateAwsLibFile - imports only explicit or relative specifiers", () => {
  assertEquals(findBareSpecifiers(generateAwsLibFile()), []);
});

// isCreateOnlyPath() is module-private too; it is exported and imported the
// same way as resolveRegion above.

type IsCreateOnlyPath = (
  opPath: string,
  createOnlyProperties: string[],
) => boolean;

async function importIsCreateOnlyPath(): Promise<
  { isCreateOnlyPath: IsCreateOnlyPath; cleanup: () => Promise<void> }
> {
  const testable = generateAwsLibFile()
    .replace("function isCreateOnlyPath(", "export function isCreateOnlyPath(")
    .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"npm:@aws-sdk.*?";/m, "")
    .replace(/^import\s+jsonpatch.*?;/m, "");
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  await Deno.writeTextFile(tmp, testable);
  try {
    const mod = await import(`file://${tmp}?v=${crypto.randomUUID()}`) as {
      isCreateOnlyPath: IsCreateOnlyPath;
    };
    return {
      isCreateOnlyPath: mod.isCreateOnlyPath,
      cleanup: async () => {
        await Deno.remove(tmp);
      },
    };
  } catch (err) {
    await Deno.remove(tmp);
    throw err;
  }
}

Deno.test("isCreateOnlyPath: matches a top-level create-only property and its children", async () => {
  const { isCreateOnlyPath, cleanup } = await importIsCreateOnlyPath();
  try {
    assertEquals(isCreateOnlyPath("/Name", ["Name"]), true);
    assertEquals(isCreateOnlyPath("/Name/Inner", ["Name"]), true);
    assertEquals(isCreateOnlyPath("/NameSuffix", ["Name"]), false);
  } finally {
    await cleanup();
  }
});

Deno.test("isCreateOnlyPath: matches a nested create-only path, not its siblings", async () => {
  const { isCreateOnlyPath, cleanup } = await importIsCreateOnlyPath();
  try {
    const createOnly = ["Budget/BudgetName"];
    assertEquals(isCreateOnlyPath("/Budget/BudgetName", createOnly), true);
    assertEquals(
      isCreateOnlyPath("/Budget/BudgetLimit/Amount", createOnly),
      false,
    );
    // A top-level property sharing the nested pointer's last segment is updatable
    assertEquals(isCreateOnlyPath("/BudgetName", createOnly), false);
    // Replacing the whole parent cannot be split, so it is still sent
    assertEquals(isCreateOnlyPath("/Budget", createOnly), false);
  } finally {
    await cleanup();
  }
});

Deno.test("isCreateOnlyPath: '*' matches one array index only", async () => {
  const { isCreateOnlyPath, cleanup } = await importIsCreateOnlyPath();
  try {
    const createOnly = ["Peers/*/PeerAsn"];
    assertEquals(isCreateOnlyPath("/Peers/0/PeerAsn", createOnly), true);
    assertEquals(isCreateOnlyPath("/Peers/12/PeerAsn", createOnly), true);
    assertEquals(isCreateOnlyPath("/Peers/key/PeerAsn", createOnly), false);
    assertEquals(isCreateOnlyPath("/Peers/0/Other", createOnly), false);
  } finally {
    await cleanup();
  }
});

Deno.test("isCreateOnlyPath: compares RFC 6901 escaped segments as-is", async () => {
  const { isCreateOnlyPath, cleanup } = await importIsCreateOnlyPath();
  try {
    assertEquals(isCreateOnlyPath("/Map/a~1b", ["Map/a~1b"]), true);
    assertEquals(isCreateOnlyPath("/Map/a/b", ["Map/a~1b"]), false);
  } finally {
    await cleanup();
  }
});

Deno.test("generateAwsLibFile - credential classifier is given the error message", () => {
  // Without the message the classifier cannot tell an expired SSO session
  // from any other credential-provider failure (swamp-club #5727).
  const lib = generateAwsLibFile();
  assert(
    /classifyAwsCredentialError\(\s*code,\s*sdkErr\.\$metadata\?\.httpStatusCode,\s*deriveAwsErrorMessage\(sdkErr\),\s*\)/
      .test(lib),
  );
});

/** Runs storeDeleted against records in memory; returns the names marked. */
async function markedBy(
  records: Record<string, Record<string, unknown>>,
  identifier: string,
  options: {
    ids?: { primary: string[]; additional?: string[][] };
    canonical?: string;
    existed?: boolean;
    suffix?: string;
    fail?: boolean;
  } = {},
): Promise<string[] | "all"> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  try {
    await Deno.writeTextFile(
      tmp,
      generateAwsLibFile()
        .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"npm:@aws-sdk.*?";/m, "")
        .replace(/^import\s+jsonpatch.*?;/m, ""),
    );
    const { storeDeleted } = await import(
      `file://${tmp}?v=${crypto.randomUUID()}`
    );
    const marked: string[] = [];
    let unmarked = 0;
    await storeDeleted(
      {
        modelId: "m",
        dataOutputOverrides: options.suffix
          ? [{ specName: "state", resolvedVarySuffix: options.suffix }]
          : undefined,
        queryData: () =>
          options.fail ? Promise.reject(new Error("down")) : Promise.resolve(
            Object.entries(records).map(([name, { gone, ...attributes }]) => ({
              name,
              lifecycle: gone ? "deleted" : "active",
              attributes,
            })),
          ),
        writeResource(
          _spec: string,
          name: string,
          _state: unknown,
          o?: { lifecycle?: string },
        ) {
          const stored = options.suffix ? `${name}-${options.suffix}` : name;
          if (o?.lifecycle === "deleted") marked.push(stored);
          else unmarked++;
          return Promise.resolve({ name: stored });
        },
      },
      options.ids ?? { primary: ["Id"] },
      "web",
      options.canonical,
      { identifier, existed: options.existed ?? true },
    );
    // A write without the mark leaves it to swamp, which marks every record.
    return unmarked > 0 ? "all" : marked.sort();
  } finally {
    await Deno.remove(tmp);
  }
}

Deno.test("storeDeleted marks every record of the resource and no other", async () => {
  const records = {
    web: { Id: "i-1" },
    "i-1": { Id: "i-1", _identifier: "i-1" },
    "i-2": { _identifier: "i-2" },
  };
  assertEquals(await markedBy(records, "i-1"), ["i-1", "web"]);
  assertEquals(await markedBy(records, "i-2"), ["i-2"]);
  assertEquals(await markedBy(records, "i-9"), ["i-9"], "never stored");
  assertEquals(await markedBy({}, "a/b"), ["a_b"]);
});

Deno.test("storeDeleted accepts each form of an identifier", async () => {
  const ids = {
    primary: ["Arn"],
    additional: [["Name"], ["ApiId", "Stage/Name"]],
  };
  const records = {
    a: { Arn: "arn:x:a", Name: "a", ApiId: "1", Stage: { Name: "dev" } },
    b: { Arn: "arn:x:b", Name: "b", ApiId: "2", Stage: { Name: "dev" } },
  };
  for (
    const form of [
      "arn:x:a",
      "a",
      "1|dev",
      '{"Arn":"arn:x:a"}',
      '{"ApiId":"1","Name":"dev"}',
    ]
  ) {
    assertEquals(await markedBy(records, form, { ids }), ["a"], form);
  }
  assertEquals(
    await markedBy(records, "alias", { ids, canonical: "arn:x:a" }),
    ["a"],
    "the identifier AWS answers with",
  );
});

Deno.test("storeDeleted leaves it to swamp when it cannot tell", async () => {
  const live = { a: { _identifier: "arn:x:a" }, b: { _identifier: "arn:x:b" } };
  assertEquals(await markedBy(live, "a"), "all", "a name for an ARN");
  assertEquals(
    await markedBy({ a: { _identifier: "mydb" } }, "MyDB"),
    "all",
    "another case",
  );
  assertEquals(
    await markedBy({ a: { _identifier: "x|y" } }, "x"),
    "all",
    "part of an identifier",
  );
  assertEquals(
    await markedBy({ a: { Id: "1" }, b: { Other: "?" } }, "1"),
    "all",
    "a live record without an identifier",
  );
  assertEquals(
    await markedBy({ a: { Id: "1" }, b: { gone: true } }, "1"),
    ["a"],
    "a deleted record without one does not matter",
  );
  assertEquals(await markedBy(live, "arn:x:a", { fail: true }), "all");
  assertEquals(
    await markedBy(live, "a", { existed: false }),
    ["a"],
    "nothing was deleted, so nothing else is marked",
  );
});

Deno.test("storeDeleted takes a JSON identifier as a whole", async () => {
  const ids = { primary: ["Arn"], additional: [["Id"], ["Id", "Version"]] };
  const records = {
    v1: { Arn: "arn:x:1", Id: "p", Version: "1" },
    v2: { Arn: "arn:x:2", Id: "p", Version: "2" },
  };
  assertEquals(
    await markedBy(records, '{"Id":"p","Version":"1"}', { ids }),
    ["v1"],
  );
  assertEquals(
    await markedBy(records, '{"Other":"p"}', { ids }),
    "all",
    "JSON that names no known identifier",
  );
});

Deno.test("storeDeleted finds a record that holds only the primary identifier", async () => {
  assertEquals(
    await markedBy(
      {
        web: { DomainId: "d", FormId: "1", Name: "a" },
        "d|1": { _identifier: "d|1" },
        "d|2": { _identifier: "d|2" },
      },
      "a",
      { ids: { primary: ["DomainId", "FormId"], additional: [["Name"]] } },
    ),
    ["d|1", "web"],
  );
});

Deno.test("storeDeleted does not guess between kinds of identifier", async () => {
  const ids = { primary: ["KeyName"], additional: [["KeyPairId"]] };
  const listed = { a: { _identifier: "a" }, b: { _identifier: "b" } };
  assertEquals(await markedBy(listed, "key-1", { ids }), "all");
  assertEquals(await markedBy(listed, "a", { ids }), ["a"]);
  assertEquals(
    await markedBy({ a: { KeyName: "a", KeyPairId: "key-1" } }, "key-2", {
      ids,
    }),
    ["key-2"],
    "a record that holds every kind is another resource's",
  );
});

Deno.test("storeDeleted does not overlook a record in another form", async () => {
  assertEquals(
    await markedBy(
      { a: { Arn: "arn:x:a" }, old: { _identifier: "a" } },
      "arn:x:a",
      { ids: { primary: ["Arn"] } },
    ),
    "all",
  );
});

Deno.test("storeDeleted writes to the varied names of a workflow", async () => {
  const records = { "web-eu": { Id: "1" }, "2-eu": { Id: "2" } };
  assertEquals(await markedBy(records, "1", { suffix: "eu" }), ["web-eu"]);
  assertEquals(
    await markedBy({ web: { Id: "1" } }, "1", { suffix: "eu" }),
    "all",
  );
  assertEquals(
    await markedBy(
      { "q-eu": { Id: "q" }, "q-prod-eu": { Id: "q" } },
      "q",
      { suffix: "eu" },
    ),
    "all",
    "another variation whose suffix ends the same",
  );
});
