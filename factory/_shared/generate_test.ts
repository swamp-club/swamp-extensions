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
  RUNNER_COPY_DIR,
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

Deno.test("generate: a worker and the lens, and nothing else, get agent-runner's code", () =>
  withFactory(async (dir) => {
    const factory = join(dir, "factory");
    for (const part of ["_shared", "ledgers"]) {
      await Deno.mkdir(factory, { recursive: true });
      await Deno.rename(join(dir, part), join(factory, part));
    }
    const write = async (path: string, text: string) => {
      await Deno.mkdir(dirname(join(dir, path)), { recursive: true });
      await Deno.writeTextFile(join(dir, path), text);
    };
    const repository = dirname(dirname(dirname(fromFileUrl(import.meta.url))));
    const runner = "agent-runner/extensions/models/_lib";
    for (const folder of ["", "/providers"]) {
      for await (
        const { name } of Deno.readDir(join(repository, runner + folder))
      ) {
        if (name.endsWith(".ts")) {
          await write(`${runner}${folder}/${name}`, `// ${name}\n`);
        }
      }
    }
    await write("factory/_shared/slot_lib/worker.ts", "");
    await write("factory/_shared/slot_lib/decider.ts", "");
    await write("factory/_shared/slot_lib/checker.ts", "");
    await write(
      "factory/_shared/slot_lib/agent_cli.ts",
      `import { a } from "../../../${runner}/runner.ts";\n`,
    );
    const slots = [
      "worker-demo",
      "checker-lens",
      "checker-demo",
      "decider-demo",
    ];
    for (const slot of slots) {
      await write(`factory/slots/${slot}/manifest.yaml`, "");
      await write(`factory/slots/${slot}/extensions/models/demo.ts`, "");
    }
    const copies = (await generate(factory)).map(({ path }) => path)
      .filter((path) => path.includes(RUNNER_COPY_DIR));
    const mine = `slots/worker-demo/${RUNNER_COPY_DIR}`;
    assertEquals(
      [...new Set(copies.map((path) => path.split("/")[1]))].sort(),
      ["checker-lens", "worker-demo"],
    );
    for (const slot of slots) {
      const text = await Deno.readTextFile(
        join(factory, "slots", slot, SLOT_COPY_DIR, "agent_cli.ts"),
      ).catch(() => undefined);
      assertEquals(
        text?.includes('from "../agent_runner/runner.ts"'),
        /^worker-|-lens$/.test(slot) ? true : undefined,
      );
    }
    assertEquals(copies.includes(`${mine}/runner.ts`), true);
    assertEquals(copies.includes(`${mine}/providers/claude.ts`), true);
    assertEquals(copies.some((path) => path.endsWith("_test.ts")), false);
    assertEquals(await findDrift(factory), []);

    // A change in agent-runner is as much a drift as one in the copy.
    await write(`${runner}/runner.ts`, "// changed\n");
    await Deno.remove(join(factory, mine, "providers/codex.ts"));
    await write(`factory/${mine}/providers/stray.ts`, "");
    assertEquals(await generate(factory), [
      {
        path: `slots/checker-lens/${RUNNER_COPY_DIR}/runner.ts`,
        problem: "edited",
      },
      { path: `${mine}/runner.ts`, problem: "edited" },
      { path: `${mine}/providers/codex.ts`, problem: "missing" },
      { path: `${mine}/providers/stray.ts`, problem: "unexpected" },
    ]);
    assertEquals(await findDrift(factory), []);
  }));

Deno.test("generate: every copy in this repository matches the source", async () => {
  const factoryDir = dirname(dirname(fromFileUrl(import.meta.url)));
  assertEquals(await findDrift(factoryDir), []);
});
