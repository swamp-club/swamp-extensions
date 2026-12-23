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

function latest(records: readonly DataRecord[]): DataRecord[] {
  return [...new Map(records.map((record) => [record.name, record])).values()];
}

/** Answers the only form of query the kit asks: fields that equal values. */
function matching(
  records: ReadonlyMap<string, DataRecord[]>,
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
    all.map((record) => ({ namespace: "", ...record, modelName }))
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

  constructor(
    readonly model: LedgerModel,
    readonly name: string,
    /** What it was created with, or what one run by type brings instead. */
    public settings: Record<string, unknown>,
    readonly item: SuiteItem,
    /** The swamp repository, for a ledger that writes a file. */
    readonly repoDir?: string,
  ) {}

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
    const runModel = (options: {
      definition: string;
      method: string;
      arguments?: Record<string, unknown>;
    }): Promise<RunModelResult> => {
      this.called.push(`${options.definition}.${options.method}`);
      return Promise.resolve(this.item.call(options, {
        modelType: this.model.type,
        modelName: this.name,
      }));
    };
    let failure: { error: unknown } | undefined;
    try {
      await method.execute(
        method.arguments.parse(call.arguments) as never,
        {
          ...context,
          initiatedBy,
          repoDir: this.repoDir,
          runModel,
          readModelData: (behavior: string) =>
            Promise.resolve(latest(this.records.get(behavior) ?? [])),
          queryData: (query: string) =>
            Promise.resolve(matching(this.records, query)),
          dataRepository: { namespace: "" },
        } as never,
      );
    } catch (error) {
      failure = { error };
    }
    // Swamp keeps what a failed method already saved.
    for (const written of getWrittenResources()) {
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
