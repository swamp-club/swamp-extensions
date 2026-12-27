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

const states = ["new", "working", "done"];

const summary = (name: string) => `self.data["${name}"].attributes.summary`;
const [found, proven] = ["note-findings-commit", "note-evidence-commit"];

/** The smallest process that an item with a lease can have. */
export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      open: { from: ["new"], to: "working" },
      advance: { from: ["working"] },
      note: { from: ["working"] },
      acme_hang: { from: ["working"] },
      acme_reject: { from: ["working"], to: "done" },
      acme_accept: {
        from: ["working"],
        to: "done",
        requires: {
          when: "${{ " + [found, proven].flatMap((name) => [
            `self.data["${name}"] != null`,
            `self.data["${name}"].attributes.current`,
          ]).concat(
            `${summary(found)}.blocking == 0`,
            `${summary(found)}.missingVerifiers == 0`,
            `${summary(found)}.errored == 0`,
            `size(${summary(proven)}.missing) == 0`,
          ).join(" && ") + " }}",
          message: "The commit needs clean checks.",
        },
      },
    },
  },
  methods: [{
    acme_accept: {
      description: "The work is good",
      arguments: z.object({}),
      execute: () => Promise.resolve({ dataHandles: [] }),
    },
    acme_reject: {
      description: "Nobody wants it any more",
      arguments: z.object({}),
      execute: () => Promise.resolve({ dataHandles: [] }),
    },
    /** Keeps the item busy, so whoever calls it has to wait. */
    acme_hang: {
      description: "Wait for a file to go",
      arguments: z.object({ file: z.string() }),
      execute: async ({ file }: { file: string }) => {
        await Deno.writeTextFile(file, "");
        const there = () => Deno.stat(file).then(() => true, () => false);
        while (await there()) await new Promise((r) => setTimeout(r, 100));
        return { dataHandles: [] };
      },
    },
  }],
};
