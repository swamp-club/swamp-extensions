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

import { z } from "zod";
import { createModelTestContext } from "@swamp-club/swamp-testing";
import type { DataRecord, RunModelResult } from "../lib/context.ts";
import { parseSettings } from "../lib/settings.ts";
import type { SuiteItem } from "./fake_item.ts";
import { heldToKind } from "./held_to_kind.ts";
import { assertKept } from "./kept.ts";
import { RemoteAnswers } from "./remote_answers.ts";

/** The parts of a swamp model the suites use. */
export interface LedgerModel {
  type: string;
  globalArguments: z.ZodType;
  resources: Record<string, { schema: z.ZodType }>;
  checks?: Record<string, {
    execute(
      context: never,
    ): Promise<{ pass: boolean; errors?: string[] }>;
  }>;
  methods: Record<string, {
    kind?: string;
    arguments: z.ZodType;
    execute(args: never, context: never): Promise<unknown>;
  }>;
}

export interface Call {
  method: string;
  arguments: Record<string, unknown>;
}

/** The id a behavior has here, unless a test gives its records another. */
export const idOf = (behavior: string) => `id of ${behavior}`;

function latest(records: readonly DataRecord[]): DataRecord[] {
  return [
    ...new Map(
      records.map((record) => [`${record.modelId} ${record.name}`, record]),
    ).values(),
  ];
}

/** What swamp keeps about the state an item is in. */
export const inState = (
  state: string,
  version: number,
  more: Record<string, unknown> = {},
): DataRecord => ({
  name: "_lifecycle",
  version,
  modelType: "@swamp/factory/item",
  createdAt: new Date().toISOString(),
  attributes: {
    ...{ state, previousState: null, method: null },
    ...{ lifecycleOwner: "@demo/process", transitionedAt: ENTERED },
    ...more,
  },
});
export const ENTERED = "2026-12-28T06:00:00.000Z";

/** Answers the only form of query the kit asks: fields that equal values. */
function matching(
  records: ReadonlyMap<string, DataRecord[]>,
  idOf: (behavior: string) => string | undefined,
  query: string,
): DataRecord[] {
  const wanted = [...query.matchAll(/(\w+) == ("(?:[^"\\]|\\.)*"|\d+)/g)]
    .map(([, field, value]) => [field, JSON.parse(value)]);
  if (
    query !==
      wanted.map(([f, v]) => `${f} == ${JSON.stringify(v)}`).join(" && ")
  ) {
    throw new Error(`The test host cannot answer ${query}`);
  }
  return [...records].flatMap(([modelName, all]) =>
    all.map((record) => ({
      ...{ namespace: "", modelId: idOf(modelName) },
      ...record,
      modelName,
    }))
  ).filter((record) =>
    wanted.every(([field, value]) =>
      record[(field === "ns" ? "namespace" : field) as keyof typeof record] ===
        value
    )
  );
}

/**
 * Runs a ledger's methods in memory, keeping its data between runs as swamp
 * does, with an item it can call. Checks never run on their own here, as when
 * a run skips them.
 */
export class LedgerHost {
  readonly data = new Map<string, Record<string, unknown>>();
  /** Every version of other behaviors' records, by behavior, oldest first. */
  readonly records = new Map<string, DataRecord[]>();
  /** Every behavior the ledger called, as `definition.method`. */
  readonly called: string[] = [];
  /** Kills the next run once its item answered this many calls. */
  dieAfterCall = 0;
  /** Whether swamp still has what a killed run had saved. */
  keepsKilled = true;
  /** Runs it as on a remote worker, where answers come without their values. */
  remote = false;
  /** The id that swamp gave the item, unless it can't be read. */
  itemId: string | undefined = crypto.randomUUID();
  /** Who has a name now, when it is not who a test began with. */
  readonly holders = new Map<string, string | undefined>();
  /** Whether a method may look up behaviors: not with a caller's rights. */
  looksUp: boolean | "fails" = true;
  /** The names it looked up. */
  readonly lookedUp: string[] = [];
  /** What serve says of who started a run, when it checked them. */
  checked: { client: string } | undefined;
  /** The app that started a run for who linked it, which is then not checked. */
  linked: { app: string; link: string; consentedAt: string } | undefined;
  /** The behavior that calls the ledger, when one does. */
  calledBy: { modelType: string; modelName: string } | undefined;
  /** Whether a query for records throws. */
  queryFails = false;
  readonly #answers = new RemoteAnswers();

  constructor(
    readonly model: LedgerModel,
    readonly name: string,
    /** What it was created with, or what one run by type brings instead. */
    public settings: Record<string, unknown>,
    readonly item: SuiteItem,
    /** The swamp repository, for a ledger that writes a file. */
    readonly repoDir?: string,
  ) {}

  #idOf(behavior: string): string | undefined {
    if (behavior === this.item.name) return this.itemId;
    return this.holders.has(behavior)
      ? this.holders.get(behavior)
      : idOf(behavior);
  }

  #context(method: string) {
    return createModelTestContext({
      // Swamp refuses these before it runs a check or a method.
      globalArgs: parseSettings(
        this.model.globalArguments,
        this.settings,
      ) as Record<string, unknown>,
      definition: { name: this.name },
      methodName: method,
      storedResources: Object.fromEntries(this.data),
    });
  }

  async run(call: Call, initiatedBy = "user:tester"): Promise<void> {
    const method = this.model.methods[call.method];
    if (!method) throw new Error(`The ledger has no method "${call.method}"`);
    const { context, getWrittenResources } = this.#context(call.method);
    let die: (error: Error) => void = () => {};
    const killed = new Promise<never>((_, reject) => die = reject);
    let lost = false;
    const runModel = async ({ definition, name, ...call }: {
      definition?: string;
      name?: string;
      method: string;
      arguments?: Record<string, unknown>;
    }): Promise<RunModelResult> => {
      // Called by type, a behavior is known by the name it is given.
      const options = { definition: definition ?? name ?? "", ...call };
      this.called.push(`${options.definition}.${options.method}`);
      const result = await this.item.call(options, {
        modelType: this.model.type,
        modelName: this.name,
      });
      if (this.dieAfterCall > 0 && --this.dieAfterCall === 0) {
        lost = !this.keepsKilled;
        die(new Error("killed"));
        await new Promise(() => {});
      }
      return this.remote
        ? this.#answers.withoutValues(options.definition, result)
        : result;
    };
    const deleted = new Set<string>();
    let failure: { error: unknown } | undefined;
    try {
      const run = method.execute(
        method.arguments.parse(call.arguments) as never,
        {
          ...heldToKind(method, context),
          deleteResource: (name: string) => {
            deleted.add(name);
            return Promise.resolve();
          },
          // Swamp does not tell a remote worker who started the run.
          initiatedBy: this.remote ? undefined : initiatedBy,
          ...(this.checked ? { initiatorChecked: this.checked } : {}),
          ...(this.linked ? { initiatorLinked: this.linked } : {}),
          ...(this.calledBy ? { calledBy: this.calledBy } : {}),
          repoDir: this.repoDir,
          runModel,
          readModelData: (behavior: string) =>
            Promise.resolve([
              ...(behavior === this.item.name && this.itemId
                ? [{
                  // Swamp gives each version of a record another id.
                  ...{ name: "item-main", id: crypto.randomUUID(), version: 1 },
                  modelId: this.itemId,
                  ...{ modelType: "@swamp/factory/item", attributes: {} },
                  createdAt: new Date(0),
                }]
                : []),
              ...latest(this.records.get(behavior) ?? []).map((record) => ({
                modelId: this.#idOf(behavior),
                ...record,
              })),
            ]),
          definition: { id: idOf(this.name), name: this.name },
          definitionRepository: this.looksUp
            ? {
              findByNameGlobal: (name: string) => {
                this.lookedUp.push(name);
                if (this.looksUp === "fails") {
                  return Promise.reject(new Error("swamp is down"));
                }
                const id = this.#idOf(name);
                return Promise.resolve(
                  id ? { definition: { id, name } } : null,
                );
              },
            }
            // As swamp does: it is there, and refuses as soon as it is touched.
            : new Proxy({}, {
              get: () => {
                throw new Error("with a caller's rights");
              },
            }),
          queryData: (query: string) => {
            if (this.queryFails) return Promise.reject(new Error("down"));
            const answered = this.#answers.read(query);
            return Promise.resolve(
              answered.length > 0
                ? answered
                : matching(this.records, (name) => this.#idOf(name), query),
            );
          },
          dataRepository: { namespace: "" },
          redactor: { redact: (text: string) => text },
        } as never,
      );
      const result = await Promise.race([run, killed]);
      assertKept(
        result,
        getWrittenResources().map(({ name }) => name),
        deleted,
      );
    } catch (error) {
      failure = { error };
    }
    // Swamp keeps what a failed method already saved.
    for (const written of lost ? [] : getWrittenResources()) {
      // No name is written again once it was deleted.
      if (deleted.has(written.name)) continue;
      const spec = this.model.resources[written.specName];
      if (!spec) throw new Error(`No resource spec "${written.specName}"`);
      this.data.set(
        written.name,
        spec.schema.parse(written.data) as Record<string, unknown>,
      );
    }
    if (failure) throw failure.error;
  }

  /** What the ledger's checks say about its settings. */
  async checkErrors(): Promise<string[]> {
    let context;
    try {
      ({ context } = this.#context("validate"));
    } catch (error) {
      return [(error as Error).message];
    }
    const errors: string[] = [];
    for (const check of Object.values(this.model.checks ?? {})) {
      const result = await check.execute(context as never);
      if (!result.pass) errors.push(...(result.errors ?? ["failed"]));
    }
    return errors;
  }
}
