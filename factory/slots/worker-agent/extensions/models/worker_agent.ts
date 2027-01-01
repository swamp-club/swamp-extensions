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

import { endings, made, perform, started, tidy } from "./_lib/perform.ts";
import { checkSettings, SettingsSchema } from "./_lib/settings.ts";
import { workerMethods, workerResources } from "./_lib/factory_slot/worker.ts";

const VERSION = "2027.01.01.1";

const worker = workerMethods({
  schema: SettingsSchema,
  version: VERSION,
  kind: "agent",
  check: checkSettings,
  started,
  endings,
  made,
  perform,
  tidy,
});

/** Has a coding agent carry out an approved plan, as one commit. */
export const model = {
  type: "@swamp/factory/worker-agent",
  // A literal, for the registry to read. The test keeps it equal to VERSION.
  version: "2027.01.01.1",
  upgrades: [{
    toVersion: "2026.12.24.2",
    description:
      "work repairs a commit whose checks failed, and budget.attempts covers repairs too; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "Only the README and the shared code change; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "state says when no attempt is left, a usage limit stays until an agent runs again, and each attempt has its duration; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.6",
    description:
      "Only the description and the README change, and the text of some method descriptions",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.7",
    description:
      "Nothing changes here; published again so that the registry lists every argument",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.25.1",
    description:
      "budget.cutOffs, 0 when left out, lets attempts that were cut off not count; each CLI is kept once per user and compared with its checksum. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.1",
    description:
      "The worker's own git commands no longer read settings from the workspace or from a repository in it. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.2",
    description:
      "A CLI that is not signed in is refused before an attempt counts. Without a cache folder that only the user can write to it refuses: set XDG_CACHE_HOME. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.3",
    description:
      "Only the description and the README change: the Start and the stage make the workspace with @swamp/factory/workspace-git",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.4",
    description:
      "Nothing changes here; the agent-runner code it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.5",
    description:
      "On a disk that ignores case, work in a folder whose name changed only its case is no longer refused. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.1",
    description:
      "Nothing changes here but the README, since checker-lens can now review on a remote worker. The shared code it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.2",
    description:
      "Asking the CLI whether it is signed in takes no longer than what is left of budget.minutes. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.3",
    description:
      "The aliases of the user's shell no longer reach the agent's commands with Claude. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.4",
    description:
      "Only the README changes: the pushWhen of its stage also asks that every required check could run. A stage copied from it before needs that too",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.28.1",
    description:
      "Nothing changes here; the code of agent-runner that it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.29.1",
    description:
      "Only the README changes, and swamp 20261229.183410.0 or later is needed; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.1",
    description: "Only the README changes; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: workerResources,
  checks: worker.checks,
  methods: {
    // The registry reads descriptions only where they are written out here.
    open: {
      ...worker.open,
      description: "Create the worker and save its settings, without working",
    },
    work: {
      ...worker.work,
      description:
        "Carry out an approved plan as one commit in the leased workspace, or repair that commit once its checks failed, and record it",
    },
    state: {
      ...worker.state,
      description:
        "Say that it can repair, and why no other attempt should start for a subject, just now or at all",
    },
    tidy: {
      ...worker.tidy,
      description:
        "Remove what a failed attempt left beside the workspace, once the item is done with",
    },
    repin: {
      ...worker.repin,
      description: "Change the settings. Nothing done before changes",
    },
  },
};
