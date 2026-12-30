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

import { createModelTestContext } from "@swamp-club/swamp-testing";
import type { CelContext, DataRecord, RunModelResult } from "../lib/context.ts";
import { RealItem } from "../../ledgers/item/testing/suite_item.ts";
import { idOf, type LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { heldToKind } from "./held_to_kind.ts";
import { assertKept } from "./kept.ts";
import { masked } from "./masked.ts";
import { RemoteAnswers } from "./remote_answers.ts";

/** Another behavior a filler calls, such as an agent runner. */
export type Behavior = (
  method: string,
  args: Record<string, unknown>,
) => Promise<
  (Omit<DataRecord, "version" | "createdAt"> & {
    /** The kind of record, as swamp names it on what a call returns. */
    specName?: string;
  })[]
>;

export interface SlotHostOptions {
  readonly model: LedgerModel;
  readonly settings: Record<string, unknown>;
  readonly repoDir?: string;
  readonly behaviors?: Record<string, Behavior>;
}

/**
 * Runs a slot's filler in memory against the real item and ledgers. What it
 * writes can be read at once, as swamp allows, because a ledger reads the run
 * record while the filler is still going.
 */
export class SlotHost {
  /** Ends a run from outside, as a cancel or a lost connection does. */
  signal = new AbortController().signal;
  readonly item = new RealItem("wi-1");
  /** The filler's own records, newest version of each. */
  readonly records = new Map<string, DataRecord>();
  /** Every call the filler made, as `definition.method`. */
  readonly called: string[] = [];
  /** What swamp stores of the behaviors that exist, by name, run or not. */
  readonly existing = new Map<string, Record<string, unknown>>();
  /** Calls to refuse once each, as `definition.method`. */
  readonly refuseOnce = new Set<string>();
  /** What it was created with, or what one run by type brings instead. */
  settings: Record<string, unknown>;
  /** Runs it as on a remote worker, where answers come without their values. */
  remote = false;
  /** Text that swamp takes for a secret, and masks in whatever it saves. */
  secret: string | undefined;
  /** The ledgers it may record on. */
  protected ledgers: readonly LedgerHost[] = [];

  constructor(
    readonly name: string,
    private readonly filler: SlotHostOptions,
    /** What another run saves over each record before a ledger reads it. */
    private readonly overtakenBy?: Record<string, unknown>,
  ) {
    this.settings = filler.settings;
  }

  async run(name: string, args: Record<string, unknown> = {}): Promise<void> {
    const { model, repoDir } = this.filler;
    const method = model.methods[name];
    if (!method) throw new Error(`The filler has no method ${name}`);
    const { context } = createModelTestContext({});
    const written: string[] = [];
    const deleted = new Set<string>();
    const result = await method.execute(
      method.arguments.parse(args) as never,
      this.adapted(heldToKind(method, {
        globalArgs: model.globalArguments.parse(this.settings),
        definition: { id: idOf(this.name), name: this.name },
        createCelEnvironment: () =>
          (context as unknown as CelContext).createCelEnvironment(),
        repoDir,
        // Swamp does not tell a remote worker who started the run.
        ...(this.remote ? {} : { initiatedBy: "user:tester" }),
        signal: this.signal,
        logger: { info() {}, warning() {}, error() {}, debug() {} },
        redactor: {
          redact: (text: string) => masked(text, this.secret) as string,
        },
        readResource: (name: string) =>
          Promise.resolve(this.records.get(name)?.attributes ?? null),
        writeResource: (
          spec: string,
          name: string,
          data: Record<string, unknown>,
        ) => {
          written.push(name);
          return this.#write(spec, name, data);
        },
        deleteResource: (name: string) => {
          this.records.delete(name);
          deleted.add(name);
          return Promise.resolve();
        },
        definitionRepository: {
          findByNameGlobal: (name: string) => {
            const stored = this.existing.get(name);
            return Promise.resolve(
              stored
                ? { definition: { id: idOf(name), name, toData: () => stored } }
                : null,
            );
          },
        },
        readModelData: (behavior: string) =>
          Promise.resolve(
            this.#others.get(behavior) ?? [],
          ),
        // Called by type, a behavior is known by the name it is given.
        queryData: (query: string) =>
          Promise.resolve(this.#answers.read(query)),
        runModel: async (
          { definition, name, ...call }: {
            definition?: string;
            name?: string;
            method: string;
            arguments?: Record<string, unknown>;
          },
        ) => {
          const called = definition ?? name ?? "";
          const result = await this.call({ definition: called, ...call });
          return this.remote
            ? this.#answers.withoutValues(called, result)
            : result;
        },
      })) as never,
    );
    assertKept(result, written, deleted);
  }

  /** For a slot whose fillers use more of swamp than the others do. */
  protected adapted<C extends object>(context: C): C {
    return context;
  }

  /** What its last run recorded. */
  get lastRun(): Record<string, unknown> {
    const [run] = [...this.records.values()].filter(({ name }) =>
      name.startsWith("run-")
    ).slice(-1);
    if (!run) throw new Error("It recorded no run");
    return run.attributes;
  }

  /** Every version it wrote, oldest first. */
  readonly #history: DataRecord[] = [];
  readonly #others = new Map<string, DataRecord[]>();
  readonly #answers = new RemoteAnswers();

  #write(spec: string, name: string, data: Record<string, unknown>) {
    const { model } = this.filler;
    const resource = model.resources[spec];
    if (!resource) throw new Error(`No resource spec "${spec}"`);
    const record = {
      name,
      version: this.#history.filter((r) => r.name === name).length + 1,
      modelType: model.type,
      createdAt: new Date(),
      attributes: masked(
        resource.schema.parse(data),
        this.secret,
      ) as Record<string, unknown>,
    };
    this.records.set(name, record);
    this.#history.push(record);
    const seen = [...this.#history];
    if (this.overtakenBy) {
      seen.push({
        ...record,
        version: record.version + 1,
        attributes: { ...record.attributes, ...this.overtakenBy },
      });
    }
    for (const ledger of this.ledgers) ledger.records.set(this.name, seen);
    return Promise.resolve({ name, version: record.version });
  }

  protected async call(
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
      const other = this.filler.behaviors?.[definition];
      if (other) {
        if (!this.existing.has(definition)) this.existing.set(definition, {});
        const records = (await other(method, args)).map((record) => ({
          ...record,
          modelId: idOf(definition),
          version: 1,
          createdAt: new Date(),
        }));
        this.#others.set(definition, [
          ...this.#others.get(definition) ?? [],
          ...records,
        ]);
        return {
          ok: true,
          resources: records.map(({ name, specName, version, attributes }) => ({
            name,
            specName,
            version,
            attributes,
          })),
        };
      }
      if (definition === this.item.name) {
        return await this.item.call({ definition, method, arguments: args });
      }
      const ledger = this.ledgers.find(({ name }) => name === definition);
      if (!ledger) throw new Error(`There is no behavior "${definition}"`);
      await ledger.run({ method, arguments: args });
      return { ok: true, resources: [] };
    } catch (error) {
      return { ok: false, error: { message: (error as Error).message } };
    }
  }
}
