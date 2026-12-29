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
/** A process without gates, whose stages only do countable work. */
const states = [
  "new",
  "planning",
  "approving",
  "building",
  "needs_attention",
  "done",
];
export const workingStates = ["planning", "building"];

const housekeeping = Object.fromEntries(
  ["note", "link", "set_field", "advance"].map((m) => [m, { from: states }]),
);

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "planning" },
      acme_planned: { from: ["planning"], to: "approving" },
      acme_approve: { from: ["approving"], to: "building" },
      acme_ship: { from: ["building"], to: "done" },
      acme_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: "${{ " + [
            '(!("state" in args) || args.state == lifecycle.state)',
            '(!("since" in args) || args.since == lifecycle.since)',
          ].join(" && ") + " }}",
        },
      },
      acme_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "AFTER",
      run: "acme_stalled",
    })),
    triggers: workingStates.map((state) => ({
      on: { transition: { to: state } },
      signal: {
        workflow: `acme-${state}`,
        key: "stage",
        scope: "${{ self.name }}",
        payload: { item: "${{ self.name }}" },
      },
    })),
  },
};
