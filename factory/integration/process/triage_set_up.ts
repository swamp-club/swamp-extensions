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
import { assert } from "@std/assert";
import { parse } from "@std/yaml";
import { filesOf, Repo } from "../harness.ts";

const RULES = "@swamp/factory/decider-rules";
const ORACLE = "@demo/oracle";

/** An example in the decision README, by the comment it starts with. */
async function example(title: string): Promise<string> {
  const readme = await Deno.readTextFile(
    new URL("../../ledgers/decision/README.md", import.meta.url),
  );
  const found = readme.match(
    new RegExp("```yaml\n# " + title + "\n([\\s\\S]*?)```"),
  );
  assert(found, `the README has no "${title}"`);
  return found[1];
}

interface Alert {
  readonly fields?: Record<string, unknown>;
  readonly ai: {
    outcome: string;
    confidence?: number;
    unavailable?: boolean;
  };
}

/** Alerts triaged as the README says, with a stand-in for the AI. */
export class Triage {
  private constructor(
    readonly repo: Repo,
    readonly settings: Record<string, unknown>,
    readonly rules: Record<string, unknown>,
  ) {}

  static async with(test: (triage: Triage) => Promise<void>): Promise<void> {
    const settings = (await example("acme-7-decision"))
      .replaceAll("@swamp/factory/decider-method", ORACLE);
    const rules = await example("acme-7-rules");
    const stage = await example("the stage");
    await Repo.with(async (repo) => {
      await repo.workflow("triage", stage);
      await test(
        new Triage(
          repo,
          parse(settings) as Record<string, unknown>,
          parse(rules) as Record<string, unknown>,
        ),
      );
    }, await filesOf("process", "triage.ts", "oracle.ts"));
  }

  async open(item: string, { fields = {}, ai }: Alert): Promise<string> {
    const { repo } = this;
    await repo.create("@swamp/factory/item", item);
    await repo.create("@swamp/factory/decision", `${item}-decision`);
    await repo.create(RULES, `${item}-rules`, this.rules);
    await repo.create(ORACLE, `${item}-ai`, { confidence: 0.95, ...ai });
    await repo.run(item, "open", { title: "Disk full", fields });
    await repo.run(`${item}-decision`, "open", { settings: this.settings });
    await repo.run(`${item}-rules`, "open");
    return await repo.advance(item, "alert", "e1");
  }

  /** Runs the stage, and returns what its last step read. */
  async decide(item: string, subject: string, question: string) {
    await this.repo.must(
      ...["workflow", "run", "triage", "--input", `item=${item}`],
      ...["--input", `subject=${subject}`, "--input", `question=${question}`],
    );
    return await this.outcome(item, subject, question);
  }

  async outcome(item: string, subject: string, question: string) {
    const ledger = `${item}-decision`;
    await this.repo.run(ledger, "outcome", { question, subject });
    return await this.repo.data(ledger, "outcome-main");
  }
}
