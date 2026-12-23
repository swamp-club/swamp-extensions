// Copyright (C) 2026 Elder Swamp Club, Inc.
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

import { assertEquals, assertRejects } from "@std/assert";
import { dirname, fromFileUrl, join } from "@std/path";
import {
  COPY_DIR,
  factoryExtensions,
  findDrift,
  generate,
  SLOT_COPY_DIR,
} from "./generate.ts";

const COPY = `ledgers/demo/${COPY_DIR}`;

async function withFactory(run: (dir: string) => Promise<void>): Promise<void> {
  const dir = await Deno.makeTempDir();
  const write = async (path: string, text: string) => {
    await Deno.mkdir(dirname(join(dir, path)), { recursive: true });
    await Deno.writeTextFile(join(dir, path), text);
  };
  try {
    await write("_shared/lib/one.ts", "export const one = 1;\n");
    await write("_shared/lib/two.ts", "export const two = 2;\n");
    await write("_shared/lib/one_test.ts", "// not copied\n");
    await write("ledgers/demo/manifest.yaml", "");
    await write("ledgers/demo/extensions/models/demo.ts", "");
    await write("workflows/manifest.yaml", "");
    await run(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("generate: copies the source once, then changes nothing", () =>
  withFactory(async (dir) => {
    // workflows/ has a manifest but no models, so it takes no copy.
    assertEquals(await factoryExtensions(dir), ["ledgers/demo"]);
    assertEquals(await generate(dir), [
      { path: `${COPY}/one.ts`, problem: "missing" },
      { path: `${COPY}/two.ts`, problem: "missing" },
    ]);
    assertEquals(await findDrift(dir), []);
    assertEquals(await generate(dir), []);
    const copy = await Deno.readTextFile(join(dir, COPY, "one.ts"));
    assertEquals(
      copy.startsWith("// Generated from factory/_shared/lib/"),
      true,
    );
    assertEquals(copy.endsWith("export const one = 1;\n"), true);
  }));

Deno.test("findDrift: finds an edited, a missing and an unexpected copy", () =>
  withFactory(async (dir) => {
    await generate(dir);
    await Deno.writeTextFile(join(dir, COPY, "one.ts"), "// edit\n", {
      append: true,
    });
    await Deno.remove(join(dir, COPY, "two.ts"));
    await Deno.mkdir(join(dir, COPY, "two.ts/inner"), { recursive: true });
    await Deno.writeTextFile(join(dir, COPY, "three.ts"), "");
    const drift = [
      { path: `${COPY}/one.ts`, problem: "edited" },
      { path: `${COPY}/two.ts`, problem: "unexpected" },
      { path: `${COPY}/two.ts`, problem: "missing" },
      { path: `${COPY}/three.ts`, problem: "unexpected" },
    ];
    assertEquals(await findDrift(dir), drift);
    assertEquals(await generate(dir), drift);
    assertEquals(await findDrift(dir), []);
  }));

Deno.test("generate: slot code goes to slots only, and imports the copied lib", () =>
  withFactory(async (dir) => {
    const write = async (path: string, text: string) => {
      await Deno.mkdir(dirname(join(dir, path)), { recursive: true });
      await Deno.writeTextFile(join(dir, path), text);
    };
    await write(
      "_shared/slot_lib/checker.ts",
      'export { one } from "../lib/one.ts";\n',
    );
    await write("_shared/slot_lib/decider.ts", "");
    for (const slot of ["checker", "decider"]) {
      await write(`slots/${slot}-demo/manifest.yaml`, "");
      await write(`slots/${slot}-demo/extensions/models/demo.ts`, "");
    }
    await write(`ledgers/demo/${SLOT_COPY_DIR}/checker.ts`, "");
    const drift = await generate(dir);
    assertEquals(
      drift.filter(({ path }) => path.includes(SLOT_COPY_DIR)),
      [
        {
          path: `ledgers/demo/${SLOT_COPY_DIR}/checker.ts`,
          problem: "unexpected",
        },
        {
          path: `slots/checker-demo/${SLOT_COPY_DIR}/checker.ts`,
          problem: "missing",
        },
        {
          path: `slots/decider-demo/${SLOT_COPY_DIR}/decider.ts`,
          problem: "missing",
        },
      ],
    );
    assertEquals(await findDrift(dir), []);
    const copy = await Deno.readTextFile(
      join(dir, "slots/checker-demo", SLOT_COPY_DIR, "checker.ts"),
    );
    assertEquals(copy.includes('from "../factory/one.ts"'), true);

    // A file or a filler nobody planned for is a mistake, not a silent gap.
    await write("_shared/slot_lib/stray.ts", "");
    await assertRejects(() => findDrift(dir), Error, "stray.ts to no slot");
    await Deno.remove(join(dir, "_shared/slot_lib/stray.ts"));
    await write("slots/tool/manifest.yaml", "");
    await write("slots/tool/extensions/models/tool.ts", "");
    await assertRejects(() => findDrift(dir), Error, 'has no "tool"');
  }));

Deno.test("generate: every copy in this repository matches the source", async () => {
  const factoryDir = dirname(dirname(fromFileUrl(import.meta.url)));
  assertEquals(await findDrift(factoryDir), []);
});
