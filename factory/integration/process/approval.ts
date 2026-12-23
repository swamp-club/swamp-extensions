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

interface NoteContext {
  runModel(call: Record<string, unknown>): Promise<
    { ok: true } | { ok: false; error: { message: string } }
  >;
}

/** Stands in for a team's own ledger: it writes the note it is told to. */
export const model = {
  type: "@demo/approval",
  version: "2026.12.23.1",
  globalArguments: z.object({}),
  resources: {},
  methods: {
    decide: {
      description: "Write a note about a subject onto its item",
      arguments: z.object({
        item: z.string(),
        source: z.string(),
        subject: z.string(),
        summary: z.record(z.string(), z.unknown()).optional(),
      }),
      execute: async (
        { item, ...note }: { item: string } & Record<string, unknown>,
        context: NoteContext,
      ) => {
        const result = await context.runModel({
          definition: item,
          method: "note",
          arguments: note,
        });
        if (!result.ok) throw new Error(result.error.message);
        return { dataHandles: [] };
      },
    },
  },
};
