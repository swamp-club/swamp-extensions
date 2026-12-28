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

import {
  RunArgsSchema,
  RunResultSchema,
} from "../../../../agent-runner/extensions/models/_lib/schemas.ts";
import type { Behavior } from "../../../_shared/testing/checker_host.ts";

export interface FakeRun {
  /** The agent's answer; an object is sent as JSON. */
  readonly output?: unknown;
  readonly exitCode?: number;
  readonly capacityStop?: boolean;
  readonly stoppedBy?: "cost" | "time";
  /** Has the runner take the argument, and not say that it did as asked. */
  readonly withoutSandbox?: boolean;
  /** The same for `reads`. */
  readonly readsAnything?: boolean;
  readonly commandsFailed?: boolean;
  /** Something that happens while the agent works. */
  readonly meanwhile?: (workingDir: string) => Promise<unknown>;
}

/**
 * Stands in for `@swamp/agent-runner`, which would call a live model. Both the
 * call and the result are held to the runner's own schemas, so a change to
 * either one there fails a test here.
 */
export function fakeRunner(
  run: FakeRun,
  seen: Record<string, unknown>[] = [],
): Behavior {
  return async (method, args) => {
    if (method !== "run") throw new Error(`No method "${method}"`);
    const { model = "runner-default", sandbox, reads } = RunArgsSchema.strict()
      .parse(args);
    seen.push(args);
    await run.meanwhile?.(String(args.workingDir));
    const output = typeof run.output === "function"
      ? await run.output(String(args.workingDir))
      : run.output ?? "";
    return [{
      name: `run-${crypto.randomUUID()}`,
      modelType: "@swamp/agent-runner",
      attributes: RunResultSchema.strict().parse({
        output: typeof output === "string" ? output : JSON.stringify(output),
        exitCode: run.exitCode ?? 0,
        usage: { model, outputTokens: 12 },
        ...(sandbox && !run.withoutSandbox ? { sandboxed: true } : {}),
        ...(reads && !run.readsAnything ? { reads } : {}),
        ...(run.commandsFailed ? { commandsFailed: true } : {}),
        ...(run.capacityStop ? { capacityStop: true } : {}),
        ...(run.stoppedBy ? { stoppedBy: run.stoppedBy } : {}),
      }),
    }];
  };
}
