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

/**
 * A small software process built only from the kit: a plan is reviewed, the
 * work is built, tested, and compared with its plan. Two stages judge the same
 * commit, so each asks for the checks it needs by name.
 */
const states = [
  "new",
  "planning",
  "building",
  "verifying",
  "conforming",
  "needs_attention",
  "done",
];

export const workingStates = [
  "planning",
  "building",
  "verifying",
  "conforming",
];

const housekeeping = Object.fromEntries(
  ["note", "link", "set_field", "advance"].map((m) => [m, { from: states }]),
);

const note = (name: string) => `self.data["${name}"].attributes`;
const usable = (name: string) =>
  `self.data["${name}"] != null && ${note(name)}.current && ` +
  `"summary" in ${note(name)}`;

/** Every required check has answered and nothing blocks. */
const clean = (kind: string) => {
  const summary = `${note(`note-findings-${kind}`)}.summary`;
  return [
    usable(`note-findings-${kind}`),
    `${summary}.blocking == 0`,
    `${summary}.missingVerifiers == 0`,
    `${summary}.errored == 0`,
  ].join(" && ");
};

/** This check answered since the item came to its state. */
const freshlyChecked = (kind: string, verifier: string) => {
  const at = `${note(`note-findings-${kind}`)}.summary.verifiedAt`;
  return `"${verifier}" in ${at} && ` +
    `(lifecycle.since == null || ${at}["${verifier}"] > lifecycle.since)`;
};

const proven = [
  usable("note-evidence-commit"),
  `size(${note("note-evidence-commit")}.summary.missing) == 0`,
].join(" && ");

const gate = (when: string, message: string) => ({
  requires: { when: "${{ " + when + " }}", message },
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "scratch-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "planning" },
      scratch_planned: {
        from: ["planning"],
        to: "building",
        ...gate(clean("plan"), "The plan needs a clean review."),
      },
      scratch_built: { from: ["building"], to: "verifying" },
      // Conformance has not run yet, so this asks for the tests alone.
      scratch_verified: {
        from: ["verifying"],
        to: "conforming",
        ...gate(
          [
            proven,
            usable("note-findings-commit"),
            freshlyChecked("commit", "tests"),
            `${note("note-findings-commit")}.summary.blocking == 0`,
            `${
              note("note-findings-commit")
            }.summary.verifiers["tests"] == "pass"`,
          ].join(" && "),
          "The commit needs passing tests.",
        ),
      },
      scratch_done: {
        from: ["conforming"],
        to: "done",
        ...gate(
          `${clean("commit")} && ${freshlyChecked("commit", "conformance")}`,
          "The commit must do what the plan says.",
        ),
      },
      scratch_rework: { from: ["verifying", "conforming"], to: "building" },
      scratch_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: '${{ !("state" in args) || args.state == lifecycle.state }}',
        },
      },
      scratch_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "2h",
      run: "scratch_stalled",
    })),
  },
};
