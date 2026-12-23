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
import type { Repo } from "../harness.ts";

const RULES = "@swamp/factory/decider-rules";
export const question = "safe_to_automate";
export const SHUT = "Nobody decided that this is safe to automate.";

/** An open item whose plan needs a decision, by a rule or by an AI. */
export async function openForDecision(
  repo: Repo,
  item: string,
  deciders: unknown[] = [RULES, "@demo/oracle"],
): Promise<string> {
  const ledger = `${item}-decision`;
  await repo.create("@swamp/factory/item", item);
  await repo.create("@swamp/factory/decision", ledger);
  await repo.run(item, "open", { title: "Fix it" });
  await repo.run(ledger, "open", {
    settings: {
      questions: {
        plan: {
          [question]: {
            outcomes: ["yes", "no"],
            deciders,
            minConfidence: 0.9,
          },
        },
      },
      overrideWhen: 'actor.kind != "agent"',
    },
  });
  await repo.create(RULES, `${item}-rules`, {
    questions: {
      [question]: [{
        name: "small",
        outcome: "yes",
        when: {
          lines: { check: "inputs.lines <= 500", value: "inputs.lines" },
        },
      }, {
        name: "docs",
        outcome: "yes",
        when: {
          docs: {
            check: '"area" in item.fields && item.fields.area == "docs"',
          },
        },
      }],
    },
  });
  return await repo.advance(item, "plan", "v1");
}
