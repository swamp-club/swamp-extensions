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

import type { RunModelResult } from "../lib/context.ts";
import { model as evidence } from "../../ledgers/evidence/extensions/models/evidence.ts";
import { model as findings } from "../../ledgers/findings/extensions/models/findings.ts";
import { model as lease } from "../../ledgers/lease/extensions/models/lease.ts";
import { model as plan } from "../../ledgers/plan/extensions/models/plan.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { SlotHost } from "./slot_host.ts";

export const LEASE = "lease-wi-1";

export interface WorkerHostOptions {
  readonly model: LedgerModel;
  readonly settings: Record<string, unknown>;
  readonly repoDir: string;
  /** Minutes the lease has at each renewal. */
  readonly term?: number;
}

/** A worker in memory, with one item and its real ledgers. */
export class WorkerHost extends SlotHost {
  readonly plan: LedgerHost;
  readonly lease: LedgerHost;
  readonly evidence: LedgerHost;
  readonly findings: LedgerHost;
  /** Runs before a call is made, given as `definition.method`. */
  beforeCall: (call: string) => Promise<void> = () => Promise.resolve();

  constructor({ model, settings, repoDir, term = 60 }: WorkerHostOptions) {
    super("wi-1-worker", { model, settings, repoDir });
    this.item.settings = { leases: [LEASE] };
    const ledger = (
      model: unknown,
      name: string,
      settings: Record<string, unknown>,
    ) => new LedgerHost(model as LedgerModel, name, settings, this.item);
    this.plan = ledger(plan, "wi-1-plan", { requiredSteps: [] });
    this.lease = ledger(lease, LEASE, {
      workspace: { path: "work/wi-1" },
      term,
    });
    this.evidence = ledger(evidence, "wi-1-evidence", {
      requiredEvidence: {
        plan: [],
        commit: [{ kind: "work", type: model.type, checker: "worker" }],
      },
    });
    this.findings = ledger(findings, "wi-1-findings", {
      requiredVerifiers: { plan: [], commit: [] },
    });
    this.ledgers = [this.plan, this.lease, this.evidence, this.findings];
  }

  /**
   * Has checkers answer about the item's commit, each with its findings or with
   * none for a pass, and asks what they came to, as `verify` does.
   */
  async check(
    answers: Record<string, Record<string, unknown>[]>,
    /** Also asked about, and without an answer. */
    silent: string[] = [],
  ): Promise<void> {
    const subject = this.current("commit")!;
    for (const [verifier, found] of Object.entries(answers)) {
      const behavior = `wi-1-${verifier}`;
      this.findings.records.set(behavior, [{
        name: "run-1",
        version: 1,
        modelType: "@test/checker",
        createdAt: new Date(),
        attributes: {
          subject,
          evidence: { kind: "check_run", name: verifier },
          verdict: found.length > 0 ? "fail" : "pass",
          findings: found,
        },
      }]);
      await this.findings.run({
        method: "record",
        arguments: { subject, verifier, receipt: { behavior, name: "run-1" } },
      });
    }
    await this.findings.run({
      method: "outcome",
      arguments: {
        subject,
        checkers: [...Object.keys(answers), ...silent].map((name) =>
          `wi-1-${name}`
        ),
      },
    });
  }

  /** Writes a plan, which becomes the current one, and returns its subject. */
  async write(text: string): Promise<string> {
    await this.plan.run({
      method: "write",
      arguments: { body: "What to do", steps: [{ id: "do", text }] },
    });
    return this.current("plan")!;
  }

  current(kind: string): string | undefined {
    const subject = this.item.data.get(`subject-${kind}`)?.subject;
    return subject === undefined ? undefined : String(subject);
  }

  async acquire(subject: string): Promise<void> {
    await this.lease.run({ method: "acquire", arguments: { subject } });
  }

  async release(subject: string): Promise<void> {
    const { turn } = this.lease.data.get("lease-main")!;
    await this.lease.run({ method: "release", arguments: { subject, turn } });
  }

  /** The evidence of work on a subject, as its ledger holds it. */
  async work(subject: string, of = "work"): Promise<
    | { by: Record<string, unknown>; data: Record<string, unknown> }
    | undefined
  > {
    await this.evidence.run({ method: "show", arguments: {} });
    const view = this.evidence.data.get("view-main") as {
      subjects: { subject: string; entries: never[] }[];
    };
    const { entries = [] } =
      view.subjects.find((one) => one.subject === subject) ?? {};
    return entries.find(({ kind }) => kind === of);
  }

  protected override async call(
    options: Parameters<SlotHost["call"]>[0],
  ): Promise<RunModelResult> {
    await this.beforeCall(`${options.definition}.${options.method}`);
    const result = await super.call(options);
    const ledger = this.ledgers.find(({ name }) => name === options.definition);
    if (!ledger || !result.ok) return result;
    const resources = [...ledger.data].map(([name, attributes]) => ({
      name,
      attributes,
    }));
    return { ok: true, resources };
  }
}
