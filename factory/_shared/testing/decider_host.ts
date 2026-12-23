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
import { model as decision } from "../../ledgers/decision/extensions/models/decision.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { SlotHost, type SlotHostOptions } from "./slot_host.ts";

export interface DeciderHostOptions extends SlotHostOptions {
  readonly question: string;
  /** What the question can be answered with. */
  readonly outcomes: readonly string[];
  /** Another run could not decide, and says so before the ledger reads. */
  readonly overtaken?: boolean;
}

/** An entry in the ledger's view. */
export interface Answer {
  answered?: boolean;
  outcome: string;
  reason?: string;
  confidence?: number;
  by: { kind: string; id: string; model?: string };
}

/** A decider in memory, with the ledger it records on. */
export class DeciderHost extends SlotHost {
  readonly decision: LedgerHost;

  constructor(readonly options: DeciderHostOptions) {
    super(
      "wi-1-decider",
      options,
      options.overtaken
        ? { outcome: "needs_person", reason: "another run" }
        : undefined,
    );
    this.decision = new LedgerHost(
      decision as unknown as LedgerModel,
      "wi-1-decision",
      {
        questions: {
          plan: {
            [options.question]: {
              outcomes: options.outcomes,
              deciders: [options.model.type],
              minConfidence: 0.8,
            },
          },
        },
        overrideWhen: "true",
      },
      this.item,
    );
    this.ledgers = [this.decision];
  }

  decide(subject: string, inputs?: Record<string, unknown>): Promise<void> {
    return this.run("decide", {
      question: this.options.question,
      subject,
      ...(inputs ? { inputs } : {}),
    });
  }

  /** What the item's note says was decided; undefined when nothing was. */
  async outcome(subject: string): Promise<string | undefined> {
    await this.decision.run({ method: "summary", arguments: { subject } });
    const summary = this.item.noteOf("decision", "plan")?.summary;
    return (summary?.outcomes as Record<string, string>)
      ?.[this.options.question];
  }

  async answers(subject: string): Promise<Answer[]> {
    await this.decision.run({ method: "show", arguments: {} });
    const view = this.decision.data.get("view-main") as {
      subjects: { subject: string; entries: never[] }[];
    };
    return view.subjects.find((s) => s.subject === subject)?.entries ?? [];
  }
}
