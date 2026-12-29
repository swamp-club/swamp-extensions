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
import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  filesWith,
  HOST_ANSWER,
  idIn,
  KEY,
  Model,
  readmeWorkflow,
  until,
  withRepo,
  workflow,
} from "./harness.ts";

const ALONE = `jobs:
  - name: main
    steps:
      - name: ask
        task:
          type: behavior
          behavior: sited
          methodName: ask
          inputs:
            input: { site: north, by: workflow }
`;

/** the shell examples of the README, by where they come */
async function examples(): Promise<string[]> {
  const readme = await Deno.readTextFile(
    new URL("../README.md", import.meta.url),
  );
  return [...readme.matchAll(/^```sh\n([\s\S]*?)^```$/gm)].map(([, text]) =>
    text
  );
}

Deno.test("the README's first agent works as written, in a new repo", async () => {
  await using model = new Model(() => "NOTHING MUCH");
  await withRepo(async (repo) => {
    const [setUp, first, followUp] = await examples();
    // what the harness did instead, with a made-up key and an unpublished extension
    assertEquals(setUp.trim().split("\n"), [
      "swamp repo init",
      "swamp extension pull @swamp/swamp-ai-agent",
      "swamp vault put default anthropic-key",
    ]);
    const sh = async (script: string) => {
      const { success, stdout, stderr } = await new Deno.Command("sh", {
        args: ["-ec", script],
        cwd: repo.dir,
        stdin: "null",
        env: { NO_COLOR: "1" },
      }).output();
      const text = new TextDecoder();
      const output = text.decode(stdout) + text.decode(stderr);
      assert(success, output);
      return { ok: success, output };
    };
    // the README's model costs money, so only where it is asked differs
    const create = first.replace(
      "claude-opus-5-6",
      `claude-test-1 --global-arg model.baseURL=${model.url}/v1 --global-arg model.priceList=${model.url}/list`,
    );
    assert(create !== first);
    const answer = await sh(create);
    assertStringIncludes(answer.output, "NOTHING MUCH");
    await sh(followUp.replace("answer-<id>", idIn(answer)));
    assertStringIncludes(model.asked[1].text, "NOTHING MUCH");
    assertEquals(await filesWith(repo.dir, KEY, btoa(KEY)), []);
  });
});

Deno.test("Ctrl-C ends a question at once, and it leaves no record", async () => {
  await using model = new Model(() => "HANG");
  await withRepo(async (repo) => {
    await repo.create("@swamp/swamp-ai-agent", "helper", model.settings());
    const run = await repo.start(
      ...["behavior", "run", "helper", "ask", "--input", "question=Q"],
    );
    const output = run.output();
    await until("the model is asked", () => model.asked.length === 1);
    const at = Date.now();
    run.kill("SIGINT");
    await until("the call is dropped", () => model.asked[0].gone, 10);
    const { success, stdout } = await output;
    assert(Date.now() - at < 10_000, `${Date.now() - at} ms`);
    assertEquals(success, false);
    assertStringIncludes(new TextDecoder().decode(stdout), "Cancelled");
    const query = ["data", "query", 'name.startsWith("answer-")', "--json"];
    const { results } = JSON.parse(
      (await repo.must(...query)).split("\n\n")[0],
    );
    assertEquals(results, []);
  });
});

Deno.test("data goes in and out by the agent's schemas, and a workflow goes on with it", async () => {
  let says = (_turn: number) => '{"host":"from-the-agent"}';
  await using model = new Model((_, turn) => says(turn));
  await withRepo(async (repo) => {
    await repo.create("@probe/web", "web-1", { mark: "M" });
    const taken = {
      type: "object",
      properties: { site: { enum: ["north", "south"] } },
      required: ["site"],
    };
    const settings = model.settings({ outputSchema: HOST_ANSWER });
    await repo.create("@swamp/swamp-ai-agent", "helper", settings);
    await repo.create("@swamp/swamp-ai-agent", "sited", {
      ...settings,
      inputSchema: taken,
    });
    const saved = async (predicate: string) => {
      const query = ["data", "query", predicate, "--select", "attributes"];
      const text = await repo.must(...query, "--json");
      return JSON.parse(text.slice(0, text.lastIndexOf("}") + 1)).results;
    };

    await readmeWorkflow(repo, "check", "helper");
    await repo.must("workflow", "validate", "check");
    await repo.must("workflow", "run", "check");
    const [answer] = await saved(
      'modelName == "helper" && specName == "answer"',
    );
    assertEquals(answer.output, { host: "from-the-agent" });
    const [found] = await saved('modelName == "web-1" && specName == "found"');
    assertEquals(found.host, "from-the-agent");

    // twice in the wrong form, and the workflow stops at that step
    says = () => '{"hosts":[]}';
    const asked = model.asked.length;
    const stopped = await repo.swamp("workflow", "run", "check");
    assertEquals(stopped.ok, false);
    assertEquals(model.asked.length - asked, 2);
    const runs = await saved(
      'modelName == "web-1" && specName == "found" && version >= 0',
    );
    assertEquals(runs.length, 1);

    // wrong once, then right
    says = (turn) => turn === 0 ? "north, I think" : '{"host":"second"}';
    const right = await repo.ask("sited", "Q", { input: { site: "north" } });
    assert(right.ok, right.output);
    assertStringIncludes(model.sentFor("Q"), "north");

    // input alone: from the command line, and from a workflow
    const alone = await repo.run("sited", "ask", { input: { site: "south" } });
    assert(alone.ok, alone.output);
    const next = await repo.ask("sited", "And then?", {
      input: { site: "north" },
      after: idIn(alone),
    });
    assert(next.ok, next.output);
    assertStringIncludes(model.sentFor("And then?"), "south");
    await workflow(repo, "alone", ALONE);
    await repo.must("workflow", "validate", "alone");
    await repo.must("workflow", "run", "alone");
    const { conversations } = JSON.parse(
      (await repo.must("behavior", "run", "sited", "conversations", "--json"))
        .match(/\{[^]*\}/)![0],
    ).dataArtifacts.find(({ name }: { name: string }) =>
      name === "conversations"
    ).attributes;
    assertEquals(
      conversations.map((
        { title, turns }: { title: string; turns: number },
      ) => [title, turns]),
      [["site: north, by: workflow", 1], ["site: south", 2], ["Q", 1]],
    );
    await repo.must(
      ...["behavior", "run", "sited", "delete_conversation"],
      ...["--input", `id=${idIn(alone)}`],
    );

    const before = model.asked.length;
    const nothing = await repo.run("sited", "ask", { question: " " });
    assertEquals(nothing.ok, false);
    assertStringIncludes(nothing.output, "Give a question, or input");
    for (const input of [{ site: "east" }, {}]) {
      const refused = await repo.ask("sited", "Q", { input });
      assertEquals(refused.ok, false);
      assertStringIncludes(refused.output, "not what this agent takes");
    }
    assertEquals(model.asked.length, before);
  });
});
