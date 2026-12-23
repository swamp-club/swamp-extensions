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

import type { DataRecord, RunModelResult } from "../lib/context.ts";
import { ledgerInstanceName } from "../lib/subject.ts";
import { model as evidence } from "../../ledgers/evidence/extensions/models/evidence.ts";
import { model as findings } from "../../ledgers/findings/extensions/models/findings.ts";
import { RealItem } from "../../ledgers/item/testing/suite_item.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";

/** Another behavior a checker calls, such as an agent runner. */
export type Behavior = (
  method: string,
  args: Record<string, unknown>,
) => Promise<Omit<DataRecord, "version" | "createdAt">[]>;

export interface CheckerHostOptions {
  readonly model: LedgerModel;
  readonly settings: Record<string, unknown>;
  readonly verifier: string;
  readonly repoDir: string;
  readonly behaviors?: Record<string, Behavior>;
  /** Another run saves the same record, erring, before a ledger reads it. */
  readonly overtaken?: boolean;
}

/**
 * Runs a checker in memory against the real item and ledgers. What it writes
 * can be read at once, as swamp allows, because a ledger reads the run record
 * while the checker is still going.
 */
export class CheckerHost {
  readonly item = new RealItem("wi-1");
  readonly name: string;
  readonly findings: LedgerHost;
  readonly evidence: LedgerHost;
  /** The checker's own records, newest version of each. */
  readonly records = new Map<string, DataRecord>();
  /** Every call the checker made, as `definition.method`. */
  readonly called: string[] = [];
  /** Calls to refuse once each, as `definition.method`. */
  readonly refuseOnce = new Set<string>();

  constructor(readonly options: CheckerHostOptions) {
    const { model, verifier } = options;
    this.name = `wi-1-${verifier}`;
    const kinds = ["plan", "commit"];
    const each = (value: unknown) =>
      Object.fromEntries(kinds.map((kind) => [kind, [value]]));
    this.findings = new LedgerHost(
      findings as unknown as LedgerModel,
      "wi-1-findings",
      {
        requiredVerifiers: each({ name: verifier, type: model.type }),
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
        }),
      },
      this.item,
    );
  }

  check(subject: string): Promise<void> {
    return this.run("check", { subject });
  }

  async run(name: string, args: Record<string, unknown> = {}): Promise<void> {
    const { model, settings, repoDir } = this.options;
    const method = model.methods[name];
    if (!method) throw new Error(`The checker has no method ${name}`);
    await method.execute(
      method.arguments.parse(args) as never,
      {
        globalArgs: model.globalArguments.parse(settings),
        definition: { name: this.name },
        repoDir,
        initiatedBy: "user:tester",
        signal: new AbortController().signal,
        logger: { info() {}, warning() {}, error() {}, debug() {} },
        writeResource: (
          spec: string,
          name: string,
          data: Record<string, unknown>,
        ) => this.#write(spec, name, data),
        readModelData: (behavior: string) =>
          Promise.resolve(this.#others.get(behavior) ?? []),
        // Called by type, a behavior is known by the name it is given.
        runModel: (
          { definition, name, ...call }: {
            definition?: string;
            name?: string;
            method: string;
            arguments?: Record<string, unknown>;
          },
        ) => this.#call({ definition: definition ?? name ?? "", ...call }),
      } as never,
    );
  }

  /** Every version it wrote, oldest first. */
  readonly #history: DataRecord[] = [];
  readonly #others = new Map<string, DataRecord[]>();

  #write(spec: string, name: string, data: Record<string, unknown>) {
    const { model } = this.options;
    const resource = model.resources[spec];
    if (!resource) throw new Error(`No resource spec "${spec}"`);
    const record = {
      name,
      version: this.#history.filter((r) => r.name === name).length + 1,
      modelType: model.type,
      createdAt: new Date(),
      attributes: resource.schema.parse(data) as Record<string, unknown>,
    };
    this.records.set(name, record);
    this.#history.push(record);
    const seen = [...this.#history];
    if (this.options.overtaken) {
      seen.push({
        ...record,
        version: record.version + 1,
        attributes: {
          ...record.attributes,
          verdict: "error",
          reason: "another run",
        },
      });
    }
    this.findings.records.set(this.name, seen);
    this.evidence.records.set(this.name, seen);
    return Promise.resolve({ name, version: record.version });
  }

  async #call(
    { definition, method, arguments: args = {} }: {
      definition: string;
      method: string;
      arguments?: Record<string, unknown>;
    },
  ): Promise<RunModelResult> {
    const call = `${definition}.${method}`;
    this.called.push(call);
    try {
      if (this.refuseOnce.delete(call)) throw new Error("lock timeout");
      const other = this.options.behaviors?.[definition];
      if (other) {
        const records = (await other(method, args)).map((record) => ({
          ...record,
          version: 1,
          createdAt: new Date(),
        }));
        this.#others.set(definition, [
          ...this.#others.get(definition) ?? [],
          ...records,
        ]);
        return {
          ok: true,
          resources: records.map(({ name, attributes }) => ({
            name,
            attributes,
          })),
        };
      }
      const ledger = [this.findings, this.evidence]
        .find(({ name }) => name === definition);
      if (!ledger) throw new Error(`There is no behavior "${definition}"`);
      await ledger.run({ method, arguments: args });
      return { ok: true, resources: [] };
    } catch (error) {
      return { ok: false, error: { message: (error as Error).message } };
    }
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
      await this.#call({
        definition: ledgerInstanceName("wi-1", ledger),
        method: "summary",
        arguments: { subject },
      });
    }
  }
}
