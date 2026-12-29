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

/** Work that a test can count, hold and make fail. */
export const model = {
  type: "@demo/work",
  version: "2026.12.28.1",
  methods: {
    work: {
      description: "Adds a line to a file, waits, and adds another",
      arguments: z.object({ item: z.string(), state: z.string() }),
      execute: async (
        { item, state }: { item: string; state: string },
        { repoDir, signal }: { repoDir: string; signal?: AbortSignal },
      ) => {
        const file = `${repoDir}/work-${item}-${state}`;
        const say = (word: string) =>
          Deno.writeTextFile(file, `${word}\n`, { append: true });
        const there = (name: string) =>
          Deno.stat(`${repoDir}/${name}`).then(() => true, () => false);
        // Whose turn it is, again and again, so that a test sees two at once.
        const id = crypto.randomUUID();
        const beat = () =>
          Deno.writeTextFile(`${file}-beats`, `${id}\n`, { append: true });
        // Which process did what, for a test that kills one at some point.
        const mark = (word: string) =>
          Deno.writeTextFile(`${file}-marks`, `${word} ${Deno.pid}\n`, {
            append: true,
          });
        await mark("claimed");
        if (await there("slow")) await new Promise((r) => setTimeout(r, 500));
        await mark("start");
        await say("start");
        await beat();
        const slow = Date.now() + (await there("slow") ? 1_500 : 0);
        while (
          await there("hold") || await there(`hold-${state}`) ||
          Date.now() < slow
        ) {
          signal?.throwIfAborted();
          await beat();
          await new Promise((r) => setTimeout(r, 100));
        }
        await beat();
        if (await there("fail") || await there(`fail-${item}`)) {
          throw new Error("The work failed");
        }
        await say("end");
        await mark("end");
        return { dataHandles: [] };
      },
    },
  },
};
