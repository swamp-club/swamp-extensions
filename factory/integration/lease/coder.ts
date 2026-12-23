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

/** Stands in for a worker: it adds a line to a file in its workspace. */
export const model = {
  type: "@acme/coder",
  version: "2026.12.23.1",
  globalArguments: z.object({ fails: z.boolean().default(false) }),
  resources: {},
  methods: {
    work: {
      description: "Do the plan",
      arguments: z.object({ subject: z.string(), path: z.string() }),
      execute: async (
        { subject, path }: { subject: string; path: string },
        context: { repoDir: string; globalArgs: { fails: boolean } },
      ) => {
        const folder = `${context.repoDir}/${path}`;
        await Deno.mkdir(folder, { recursive: true });
        await Deno.writeTextFile(`${folder}/log`, `${subject}\n`, {
          append: true,
        });
        if (context.globalArgs.fails) throw new Error("It does not build");
        return { dataHandles: [] };
      },
    },
  },
};
