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
import type { ProcessContext } from "../../_shared/lib/context.ts";
import { requireProcess } from "../../_shared/lib/lifecycle.ts";

/** A process that routes alerts on decisions alone, for items named `acme-*`. */
const states = ["new", "triaging", "needs_attention", "paged", "attached"];

export const workingStates = ["triaging"];

const decision = 'self.data["note-decision-alert"].attributes';

/** The gate the decision README gives, for one outcome of one question. */
const decided = (question: string, outcome: string) => ({
  when: "${{ " + [
    'self.data["note-decision-alert"] != null',
    `${decision}.current`,
    `"summary" in ${decision}`,
    `"${question}" in ${decision}.summary.outcomes`,
    `${decision}.summary.outcomes["${question}"] == "${outcome}"`,
  ].join(" && ") + " }}",
  message: `The ${question} is not ${outcome}.`,
});

const stage = (description: string) => ({
  description,
  arguments: z.object({ state: z.string().optional() }),
  execute: (
    _args: unknown,
    context: ProcessContext & { definition: { name: string } },
  ) => {
    requireProcess(context);
    return Promise.resolve({ dataHandles: [] });
  },
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  methods: [{
    acme_page: stage("Wake somebody"),
    acme_attach: stage("It belongs to an incident"),
    acme_stalled: stage("The stage failed or went quiet"),
    acme_resume: stage("A person looked at it"),
  }],
  lifecycle: {
    states,
    final: ["paged", "attached"],
    transitions: {
      ...Object.fromEntries(
        ["note", "link", "set_field", "advance"].map((m) => [m, {
          from: states,
        }]),
      ),
      open: { from: ["new"], to: "triaging" },
      acme_page: {
        from: ["triaging"],
        to: "paged",
        requires: decided("priority", "p1"),
      },
      acme_attach: {
        from: ["triaging"],
        to: "attached",
        requires: decided("action", "attach"),
      },
      acme_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: '${{ !("state" in args) || args.state == lifecycle.state }}',
        },
      },
      acme_resume: { from: ["needs_attention"], to: "triaging" },
    },
    timers: [{ in: "triaging", after: "2h", run: "acme_stalled" }],
  },
};
