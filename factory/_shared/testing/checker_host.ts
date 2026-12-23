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

import { ledgerInstanceName } from "../lib/subject.ts";
import { model as evidence } from "../../ledgers/evidence/extensions/models/evidence.ts";
import { model as findings } from "../../ledgers/findings/extensions/models/findings.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { type Behavior, SlotHost, type SlotHostOptions } from "./slot_host.ts";

export type { Behavior };

export interface CheckerHostOptions extends SlotHostOptions {
  readonly verifier: string;
  readonly repoDir: string;
  /** Another run saves the same record, erring, before a ledger reads it. */
  readonly overtaken?: boolean;
}

/** A checker in memory, with the two ledgers it records on. */
export class CheckerHost extends SlotHost {
  readonly findings: LedgerHost;
  readonly evidence: LedgerHost;

  constructor(readonly options: CheckerHostOptions) {
    const { model, verifier } = options;
    super(
      `wi-1-${verifier}`,
      options,
      options.overtaken
        ? { verdict: "error", reason: "another run" }
        : undefined,
    );
    const kinds = ["plan", "commit"];
    const each = (value: unknown) =>
      Object.fromEntries(kinds.map((kind) => [kind, [value]]));
    this.findings = new LedgerHost(
      findings as unknown as LedgerModel,
      "wi-1-findings",
      {
        requiredVerifiers: each({
          name: verifier,
          type: model.type,
          checker: verifier,
        }),
        acceptWhen: "true",
      },
      this.item,
    );
    this.evidence = new LedgerHost(
      evidence as unknown as LedgerModel,
      "wi-1-evidence",
      {
        requiredEvidence: each({
          kind: "check_run",
          name: verifier,
          type: model.type,
          checker: verifier,
        }),
      },
      this.item,
    );
    this.ledgers = [this.findings, this.evidence];
  }

  check(subject: string): Promise<void> {
    return this.run("check", { subject });
  }

  summary(
    ledger: "findings" | "evidence",
    kind: string,
  ): Record<string, unknown> | undefined {
    return this.item.noteOf(ledger, kind)?.summary;
  }

  /** What the findings ledger holds about a subject. */
  async answers(subject: string): Promise<{
    verifier: string;
    verdict: string;
    reason?: string;
    by: { kind: string; id: string; model?: string };
    findings: { id: string; disposition: string }[];
  }[]> {
    await this.findings.run({ method: "show", arguments: {} });
    const view = this.findings.data.get("view-main") as {
      subjects: { subject: string; entries: never[] }[];
    };
    return view.subjects.find((s) => s.subject === subject)?.entries ?? [];
  }

  /** Puts both ledgers' notes there, as `verify` does at the end. */
  async summarize(subject: string): Promise<void> {
    for (const ledger of ["findings", "evidence"]) {
      await this.call({
        definition: ledgerInstanceName("wi-1", ledger),
        method: "summary",
        arguments: { subject },
      });
    }
  }
}
