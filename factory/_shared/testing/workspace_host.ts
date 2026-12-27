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

import type { ResourceHandle, RunModelResult } from "../lib/context.ts";
import { SETTINGS_NAME } from "../lib/settings.ts";
import { model as evidence } from "../../ledgers/evidence/extensions/models/evidence.ts";
import { model as findings } from "../../ledgers/findings/extensions/models/findings.ts";
import { model as lease } from "../../ledgers/lease/extensions/models/lease.ts";
import { model as plan } from "../../ledgers/plan/extensions/models/plan.ts";
import { LedgerHost, type LedgerModel } from "./ledger_host.ts";
import { SlotHost } from "./slot_host.ts";

export const LEASE = "lease-wi-1";

/** What a filler uses of swamp that these tests stand between. */
interface Writes {
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<ResourceHandle>;
}

interface SavedFile {
  readonly name: string;
  readonly version: number;
  content: Uint8Array;
}

/** A workspace's filler in memory, with one item and its real ledgers. */
export class WorkspaceHost extends SlotHost {
  readonly plan: LedgerHost;
  readonly lease: LedgerHost;
  readonly evidence: LedgerHost;
  /** The files it saved that swamp still keeps, oldest first. */
  files: SavedFile[] = [];
  #versions = 0;
  /** Runs before a call is made, given as `definition.method`. */
  beforeCall: (call: string) => Promise<void> = () => Promise.resolve();
  /** Kills the next run just before its write of this number. */
  dieBeforeWrite = 0;

  constructor(
    model: LedgerModel,
    settings: Record<string, unknown>,
    /** The swamp repository's folder, another one on each machine. */
    public machine: string,
  ) {
    super("wi-1-workspace", { model, settings });
    this.item.settings = { leases: [LEASE] };
    const ledger = (
      model: unknown,
      name: string,
      settings: Record<string, unknown>,
    ) => new LedgerHost(model as LedgerModel, name, settings, this.item);
    this.plan = ledger(plan, "wi-1-plan", { requiredSteps: [] });
    this.lease = ledger(lease, LEASE, { workspace: { path: "work/wi-1" } });
    this.evidence = ledger(evidence, "wi-1-evidence", {
      requiredEvidence: {
        plan: [],
        commit: [{ kind: "delivered", type: model.type, checker: "workspace" }],
      },
    });
    this.ledgers = [this.plan, this.lease, this.evidence];
  }

  get path(): string {
    return `${this.machine}/work/wi-1`;
  }

  /** Has the lease name another folder from its next turn on. */
  async leaseFolder(path: string): Promise<void> {
    const settings = { workspace: { path } };
    await this.lease.run({ method: "repin", arguments: { settings } });
  }

  #die: (error: Error) => void = () => {};

  protected override adapted<C extends object>(context: C): C {
    const { writeResource } = context as unknown as Writes;
    const write = async <T>(done: () => Promise<T>): Promise<T> => {
      if (this.dieBeforeWrite > 0 && --this.dieBeforeWrite === 0) {
        this.#die(new Error("killed"));
        // Nothing after it runs, not even what cleans up.
        await new Promise(() => {});
      }
      return await done();
    };
    return {
      ...context,
      repoDir: this.machine,
      modelType: "@test/workspace",
      modelId: "1",
      writeResource: (
        spec: string,
        name: string,
        data: Record<string, unknown>,
      ) => write(() => writeResource(spec, name, data)),
      createFileWriter: (_spec: string, name: string) => ({
        writeAll: (content: Uint8Array) =>
          write(() => {
            const version = ++this.#versions;
            // The least that swamp may keep of a name: its newest version.
            this.files = [
              ...this.files.filter((file) => file.name !== name),
              { name, version, content: content.slice() },
            ];
            return Promise.resolve({ name, version });
          }),
      }),
      dataRepository: {
        namespace: "",
        getContent: (_t: unknown, _i: string, name: string, version: number) =>
          Promise.resolve(
            this.files.find((file) =>
              file.name === name && file.version === version
            )?.content ?? null,
          ),
      },
    };
  }

  /** Runs a method and kills it there. False when it ended before that. */
  async killed(
    method: string,
    args: Record<string, unknown>,
    beforeWrite: number,
    keepsRecords: boolean,
  ): Promise<boolean> {
    const [records, files] = [new Map(this.records), this.files];
    this.dieBeforeWrite = beforeWrite;
    const death = new Promise<never>((_, reject) => this.#die = reject);
    try {
      await Promise.race([this.run(method, args), death]);
      return false;
    } catch (error) {
      if ((error as Error).message !== "killed") throw error;
    } finally {
      this.dieBeforeWrite = 0;
    }
    if (!keepsRecords) {
      // What a kill can cost on a bucket: all that the run had saved.
      const settings = this.records.get(SETTINGS_NAME);
      this.records.clear();
      for (const [name, record] of records) this.records.set(name, record);
      if (settings) this.records.set(SETTINGS_NAME, settings);
      this.files = files;
    }
    return true;
  }

  current(kind: string): string | undefined {
    const subject = this.item.data.get(`subject-${kind}`)?.subject;
    return subject === undefined ? undefined : String(subject);
  }

  /** Writes a plan, which becomes the current one, and returns its subject. */
  async write(text: string): Promise<string> {
    await this.plan.run({
      method: "write",
      arguments: { body: "What to do", steps: [{ id: "do", text }] },
    });
    return this.current("plan")!;
  }

  /** Makes this the item's commit, as a worker does, and gives its subject. */
  async advance(commit: string): Promise<string> {
    const result = await this.item.call({
      definition: this.item.name,
      method: "advance",
      arguments: { kind: "commit", digest: commit },
    });
    if (!result.ok) throw new Error(result.error.message);
    return this.current("commit")!;
  }

  /** Has required checks of the commit answer this; `none` did not report. */
  async checked(verdicts: Record<string, string>): Promise<void> {
    const ledger = new LedgerHost(
      findings as unknown as LedgerModel,
      "wi-1-findings",
      { requiredVerifiers: { plan: [], commit: Object.keys(verdicts) } },
      this.item,
    );
    const subject = this.current("commit")!;
    for (const [verifier, verdict] of Object.entries(verdicts)) {
      if (verdict === "none") continue;
      const reason = verdict === "error" ? { reason: "it did not start" } : {};
      await ledger.run({
        method: "record",
        arguments: { subject, verifier, verdict, ...reason },
      });
    }
  }

  async acquire(subject: string): Promise<void> {
    await this.lease.run({ method: "acquire", arguments: { subject } });
  }

  async release(subject: string): Promise<void> {
    const { turn } = this.lease.data.get("lease-main")!;
    await this.lease.run({ method: "release", arguments: { subject, turn } });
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
