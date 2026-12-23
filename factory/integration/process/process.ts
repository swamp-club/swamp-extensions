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

/** The process the integration tests attach to items named `demo-*`. */
const states = ["new", "planning", "building", "needs_attention", "done"];

export const workingStates = ["planning", "building"];

const housekeeping = Object.fromEntries(
  ["note", "link", "set_field", "advance"].map((m) => [m, { from: states }]),
);

const usable = (note: string) =>
  `self.data["${note}"] != null && self.data["${note}"].attributes.current && ` +
  `"summary" in self.data["${note}"].attributes`;

const findings = 'self.data["note-findings-plan"].attributes';
const evidence = 'self.data["note-evidence-commit"].attributes';

const planIsClean = [
  usable("note-findings-plan"),
  `${findings}.summary.blocking == 0`,
  `${findings}.summary.missingVerifiers == 0`,
  `${findings}.summary.errored == 0`,
  `${findings}.judgedAt != null`,
  `(lifecycle.since == null || ${findings}.judgedAt > lifecycle.since)`,
].join(" && ");

const testsRan = [
  usable("note-evidence-commit"),
  `size(${evidence}.summary.missing) == 0`,
].join(" && ");

const decision = 'self.data["note-decision-plan"].attributes';

const mayAutomate = [
  usable("note-decision-plan"),
  `"safe_to_automate" in ${decision}.summary.outcomes`,
  `${decision}.summary.outcomes["safe_to_automate"] == "yes"`,
].join(" && ");

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "demo-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "planning" },
      demo_approve: {
        from: ["planning"],
        to: "building",
        requires: {
          when: "${{ " + planIsClean + " }}",
          message: "The plan needs clean checks.",
        },
      },
      demo_automate: {
        from: ["planning"],
        to: "building",
        requires: {
          when: "${{ " + mayAutomate + " }}",
          message: "Nobody decided that this is safe to automate.",
        },
      },
      demo_rework: { from: ["building"], to: "planning" },
      demo_ship: {
        from: ["building"],
        to: "done",
        requires: {
          when: "${{ " + testsRan + " }}",
          message: "The commit needs a test run.",
        },
      },
      demo_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: '${{ !("state" in args) || args.state == lifecycle.state }}',
        },
      },
      demo_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "2h",
      run: "demo_stalled",
    })),
  },
};
