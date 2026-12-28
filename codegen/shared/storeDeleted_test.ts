import { assertEquals } from "@std/assert";
import { generateStoreDeletedSource } from "./storeDeleted.ts";

type Stored = Record<string, {
  spec?: string;
  gone?: boolean;
  data: Record<string, unknown>;
}>;

interface Options {
  idField?: string;
  nameField?: string;
  instanceName?: string;
  existed?: boolean;
  suffix?: string;
  queryData?: null | (() => Promise<unknown>);
}

/** Runs the generated storeDeleted and returns each write, in order. */
async function writes(
  stored: Stored,
  id: string | number,
  options: Options = {},
): Promise<{ name: string; data: Record<string, unknown>; marked: boolean }[]> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  try {
    await Deno.writeTextFile(tmp, generateStoreDeletedSource());
    const { storeDeleted } = await import(`file://${tmp}`);
    const written: {
      name: string;
      data: Record<string, unknown>;
      marked: boolean;
    }[] = [];
    await storeDeleted(
      {
        modelId: "m",
        dataOutputOverrides: options.suffix
          ? [{ specName: "state", resolvedVarySuffix: options.suffix }]
          : undefined,
        queryData: options.queryData === null
          ? undefined
          : options.queryData ?? (() =>
            Promise.resolve(
              Object.entries(stored).map(([name, record]) => ({
                name,
                specName: record.spec ?? "state",
                lifecycle: record.gone ? "deleted" : "active",
                attributes: record.data,
              })),
            )),
        writeResource: (
          _spec: string,
          name: string,
          data: Record<string, unknown>,
          opts?: { lifecycle?: string },
        ) => {
          written.push({ name, data, marked: opts?.lifecycle === "deleted" });
          return Promise.resolve({ name });
        },
      },
      {
        id,
        idField: options.idField ?? "id",
        nameField: options.nameField ?? "name",
        instanceName: options.instanceName ?? "web",
      },
      { id, existed: options.existed ?? true, status: "deleted" },
    );
    return written;
  } finally {
    await Deno.remove(tmp);
  }
}

/** The names marked as deleted, or "all" when swamp is left to mark them. */
async function markedBy(
  ...args: Parameters<typeof writes>
): Promise<string[] | "all"> {
  const written = await writes(...args);
  return written.some((w) => !w.marked)
    ? "all"
    : written.map((w) => w.name).sort();
}

const fleet: Stored = {
  web: { data: { id: "i1", name: "web" } },
  db: { data: { id: "i2", name: "db" } },
};

Deno.test("storeDeleted marks every record with the identifier, and no others", async () => {
  assertEquals(await markedBy(fleet, "i1"), ["web"]);
  assertEquals(await markedBy(fleet, "i2"), ["db"], "not the definition's own");
  assertEquals(
    await markedBy(
      { ...fleet, old: { data: { id: "i1", name: "old" } } },
      "i1",
    ),
    ["old", "web"],
  );
});

Deno.test("storeDeleted compares identifiers of either type", async () => {
  const droplets: Stored = {
    web: { data: { id: 12, name: "web", vcpus: 1 } },
    db: { data: { id: 13, name: "db", vcpus: 1 } },
  };
  assertEquals(await markedBy(droplets, "12"), ["web"]);
  assertEquals(await markedBy(droplets, 13), ["db"]);
  assertEquals(
    await markedBy(droplets, 1),
    ["1"],
    "vcpus is not an identifier",
  );
});

Deno.test("storeDeleted uses the resource's own identifier field", async () => {
  const stored: Stored = {
    web: { data: { uuid: "u1", name: "web" } },
    db: { data: { uuid: "u2", name: "db" } },
  };
  assertEquals(await markedBy(stored, "u2", { idField: "uuid" }), ["db"]);
});

Deno.test("storeDeleted finds records that hold the identifier as id or uid only", async () => {
  const stored: Stored = {
    web: { data: { uuid: "u1", id: "x" } },
    old: { data: { id: "u1" } },
    found: { data: { uid: "u1" } },
    db: { data: { uuid: "u2", uid: "u1" } },
  };
  assertEquals(await markedBy(stored, "u1", { idField: "uuid" }), [
    "found",
    "old",
    "web",
  ]);
});

Deno.test("storeDeleted finds a resource deleted by name and keeps its identifier", async () => {
  const written = await writes(fleet, "db");
  assertEquals(written.map((w) => [w.name, w.marked, w.data.id]), [
    ["db", true, "i2"],
  ]);
  assertEquals(
    await markedBy(fleet, "db", { existed: false }),
    ["id-db"],
    "nothing was deleted, so db is still there",
  );
  assertEquals(
    await markedBy({ ...fleet, db2: { data: { id: "i3", name: "db" } } }, "db"),
    "all",
    "two resources have that name",
  );
});

Deno.test("storeDeleted leaves it to swamp when a record might be the resource", async () => {
  const alias = { data: { id: "i3", alias: "shop.example.com" } };
  for (
    const [stored, id] of [
      [{ ...fleet, shop: alias }, "shop.example.com"],
      [{ ...fleet, shop: alias }, "Shop.example.com"],
      [{ ...fleet, odd: { data: { created: true } } }, "i9"],
    ] as [Stored, string][]
  ) {
    assertEquals(await markedBy(stored, id), "all", id);
  }
  assertEquals(
    await markedBy(fleet, "i1", {
      queryData: () => Promise.reject(new Error("no")),
    }),
    "all",
  );
  assertEquals(await markedBy(fleet, "i1", { queryData: null }), "all");
});

Deno.test("storeDeleted never writes a resource without records over another", async () => {
  assertEquals(await markedBy({}, "i9"), ["web"]);
  assertEquals(await markedBy(fleet, "i9"), ["i9"]);
  assertEquals(await markedBy(fleet, "a/b"), ["a_b"]);
});

Deno.test("storeDeleted marks the lookup results of the resource", async () => {
  const stored: Stored = {
    ...fleet,
    "lookup-web": { spec: "lookupResult", data: { found: true, id: "i1" } },
    "lookup-db": { spec: "lookupResult", data: { found: true, id: "i2" } },
    "lookup-x": { spec: "lookupResult", data: { found: false } },
  };
  assertEquals(await markedBy(stored, "i1"), ["lookup-web", "web"]);
  assertEquals(await markedBy(stored, "db"), ["db", "lookup-db"], "by name");
});

Deno.test("storeDeleted takes a workflow's vary suffix off the names", async () => {
  const stored: Stored = {
    "web-eu": { data: { id: "i1", name: "web" } },
    "db-eu": { data: { id: "i2", name: "db" } },
  };
  assertEquals(await markedBy(stored, "i2", { suffix: "eu" }), ["db"]);
  assertEquals(await markedBy(stored, "i9", { suffix: "eu" }), ["i9"]);
  assertEquals(
    await markedBy({ ...stored, "web-us": stored["web-eu"] }, "i1", {
      suffix: "eu",
    }),
    "all",
    "a record of another variation cannot be written from this one",
  );
});

Deno.test("the generated source passes deno check and lint", async () => {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  try {
    await Deno.writeTextFile(tmp, generateStoreDeletedSource());
    for (const command of ["check", "lint"]) {
      const { code, stderr } = await new Deno.Command("deno", {
        args: [command, tmp],
      }).output();
      assertEquals(code, 0, new TextDecoder().decode(stderr));
    }
  } finally {
    await Deno.remove(tmp);
  }
});
