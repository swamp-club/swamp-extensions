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

// For tests only: this file is not in the manifest and is never published.

import { createModelTestContext } from "@swamp-club/swamp-testing";
import type { SuiteItem } from "../../../_shared/testing/fake_item.ts";
import type {
  CalledBy,
  RunModelResult,
} from "../extensions/models/_lib/factory/context.ts";
import {
  currentSubjectName,
  type Note,
  noteName,
  NoteSchema,
} from "../extensions/models/_lib/factory/note.ts";
import { model } from "../extensions/models/item.ts";

interface Method {
  arguments: { parse(value: unknown): unknown };
  execute(args: never, context: never): Promise<{ dataHandles: unknown[] }>;
}

/**
 * The real item run in memory, keeping its data between calls as swamp does,
 * so `ledger@1` and the item's own tests use the code that is published.
 */
export class RealItem implements SuiteItem {
  readonly data = new Map<string, Record<string, unknown>>();
  failNoteIn = 0;
  /**
   * The behaviors there are, by name: their type now, and when they first
   * saved their settings. Only notes without a recorded writer need them.
   */
  readonly behaviors = new Map<string, { type: string; openedAt?: Date }>();

  constructor(
    readonly name: string,
    public settings: Record<string, unknown> = {},
    /** The state its process has it in; null when no process applies. */
    public state: string | null = "working",
  ) {}

  /** Runs a method, throwing what it throws, and returns what it wrote. */
  async run(
    method: string,
    args: Record<string, unknown> = {},
    calledBy?: CalledBy,
  ): Promise<{ name: string; attributes: Record<string, unknown> }[]> {
    if (
      method === "note" && this.failNoteIn > 0 && --this.failNoteIn === 0
    ) throw new Error("lock timeout");
    const { execute, arguments: schema } =
      (model.methods as unknown as Record<string, Method>)[method];
    const { context, getWrittenResources } = createModelTestContext({
      globalArgs: model.globalArguments.parse(this.settings),
      definition: { name: this.name },
      methodName: method,
      storedResources: Object.fromEntries(this.data),
    });
    try {
      await execute(
        schema.parse(args) as never,
        {
          ...context,
          ...this.#repositories,
          initiatedBy: "user:tester",
          redactor: { redact: (text: string) => text },
          ...(calledBy ? { calledBy } : {}),
          ...(this.state === null ? {} : { lifecycle: { state: this.state } }),
        } as never,
      );
    } finally {
      // Swamp keeps what a failed method already saved.
      for (const written of getWrittenResources()) {
        const { schema } =
          model.resources[written.specName as keyof typeof model.resources];
        this.data.set(
          written.name,
          schema.parse(written.data) as Record<string, unknown>,
        );
      }
    }
    return getWrittenResources().map(({ name }) => ({
      name,
      attributes: this.data.get(name)!,
    }));
  }

  /** What swamp's repositories say, for methods and checks alike. */
  get #repositories() {
    const own = "id of the item";
    return {
      modelType: "@swamp/factory/item",
      modelId: own,
      definitionRepository: {
        findByNameGlobal: (name: string) => {
          const found = this.behaviors.get(name);
          return Promise.resolve(
            found
              ? { definition: { id: name }, type: { normalized: found.type } }
              : null,
          );
        },
      },
      dataRepository: {
        namespace: "",
        getContent: (_type: unknown, id: string, name: string) => {
          const stored = id === own ? this.data.get(name) : undefined;
          return Promise.resolve(
            stored ? new TextEncoder().encode(JSON.stringify(stored)) : null,
          );
        },
        listVersions: (_type: unknown, id: string) =>
          Promise.resolve(this.behaviors.get(id)?.openedAt ? [4, 3] : []),
        findByName: (
          _type: unknown,
          id: string,
          _name: string,
          version?: number,
        ) => {
          const createdAt = this.behaviors.get(id)?.openedAt;
          return Promise.resolve(
            createdAt && version === 3 ? { createdAt } : null,
          );
        },
      },
    };
  }

  /** What the check on the item's notes says before a method runs. */
  async check(methodName: string): Promise<string[]> {
    const { errors = [] } = await model.checks.noteSources.execute({
      ...this.#repositories,
      methodName,
      definition: { name: this.name },
    });
    return errors;
  }

  async advance(
    kind: string,
    digest: string,
    newRound = false,
  ): Promise<string> {
    await this.run("advance", { kind, digest, newRound });
    return String(this.data.get(currentSubjectName(kind))?.subject);
  }

  noteOf(source: string, kind: string): Note | undefined {
    const note = this.data.get(noteName(source, kind));
    return note && NoteSchema.parse(note);
  }

  async call(options: {
    definition: string;
    method: string;
    arguments?: Record<string, unknown>;
  }, calledBy?: CalledBy): Promise<RunModelResult> {
    try {
      if (options.definition !== this.name) {
        throw new Error(`There is no behavior "${options.definition}"`);
      }
      const resources = await this.run(
        options.method,
        options.arguments,
        calledBy,
      );
      return { ok: true, resources };
    } catch (error) {
      return { ok: false, error: { message: (error as Error).message } };
    }
  }
}
