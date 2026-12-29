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

import { z } from "npm:zod@4.6.7";
import type { ItemContext, WriteContext } from "../../_shared/lib/context.ts";
import { parseSubject } from "../../_shared/lib/subject.ts";

const Settings = z.object({
  /** It adds a line here each time it works; it does nothing without it. */
  file: z.string().optional(),
  /** Why it stops, as after a usage limit. It fails each time with it. */
  stop: z.string().default(""),
  /** Why nothing is left. It fails each time with it. */
  exhausted: z.string().optional(),
  /** It waits as long as this file is there, and says so in `<file>-log`. */
  hold: z.string().optional(),
});

/** Stands in for a worker: it changes a file and makes a new version. */
export const model = {
  type: "@demo/worker",
  version: "2026.12.22.1",
  globalArguments: Settings,
  resources: {
    state: {
      description: "Whether it can repair",
      schema: z.object({
        repairs: z.boolean(),
        stop: z.string(),
        exhausted: z.string().optional(),
      }),
      lifetime: "infinite" as const,
      garbageCollection: 5,
    },
  },
  methods: {
    state: {
      description: "Say that it can repair",
      kind: "read" as const,
      arguments: z.object({ subject: z.string().default("") }),
      execute: async (
        _args: unknown,
        context: WriteContext & { globalArgs: Record<string, unknown> },
      ) => {
        const { stop, exhausted } = Settings.parse(context.globalArgs);
        const state = {
          repairs: true,
          stop,
          ...(exhausted ? { exhausted } : {}),
        };
        return {
          dataHandles: [
            await context.writeResource("state", "state-main", state),
          ],
        };
      },
    },
    work: {
      description: "Fix what blocks",
      arguments: z.object({ subject: z.string() }),
      execute: async (
        args: { subject: string },
        context: ItemContext & {
          globalArgs: Record<string, unknown>;
          signal?: AbortSignal;
        },
      ) => {
        const { file, stop, exhausted, hold } = Settings.parse(
          context.globalArgs,
        );
        const refusal = stop || exhausted;
        if (refusal && file) {
          await Deno.writeTextFile(file, "tried\n", { append: true });
          throw new Error(refusal);
        }
        if (file && hold) {
          const run = crypto.randomUUID();
          const say = (word: string) =>
            Deno.writeTextFile(`${file}-log`, `${word} ${run}\n`, {
              append: true,
            });
          await say("start");
          while (await Deno.stat(hold).then(() => true, () => false)) {
            context.signal?.throwIfAborted();
            await say("beat");
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          await say("end");
        }
        if (file) {
          const { kind, id, round } = parseSubject(args.subject);
          await Deno.writeTextFile(file, "fixed\n", { append: true });
          const result = await context.runModel!({
            definition: id,
            method: "advance",
            arguments: { kind, digest: `v${round + 1}` },
          });
          if (!result.ok) throw new Error(result.error.message);
        }
        return { dataHandles: [] };
      },
    },
  },
};
