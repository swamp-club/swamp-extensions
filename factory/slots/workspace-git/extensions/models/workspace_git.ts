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

import { clones } from "./_lib/repository.ts";
import { SettingsSchema } from "./_lib/settings.ts";
import {
  workspaceFiles,
  workspaceMethods,
  workspaceResources,
} from "./_lib/factory_slot/workspace.ts";

const workspace = workspaceMethods(clones);

/** An item's own clone, on whatever machine works on it. */
export const model = {
  type: "@swamp/factory/workspace-git",
  version: "2026.12.30.4",
  upgrades: [{
    toVersion: "2026.12.26.1",
    description:
      "Settings stay as they are. A clone that a cut-off prepare or tidy of the first release left is not known to be on this machine, so tidy refuses until a person gives it up with abandon",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.1",
    description:
      "Settings stay as they are. Where a prepare of an earlier release failed or was cut off and left no folder, tidy refuses until the next prepare, or until a person gives that clone up with abandon",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.2",
    description:
      "Settings stay as they are. When a required check is missing or could not run, push refuses if pushWhen reads the findings without asking for missingVerifiers == 0 and errored == 0, or for a pass by name; add that with repin",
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
  }],
  globalArguments: SettingsSchema,
  resources: workspaceResources,
  files: workspaceFiles,
  checks: workspace.checks,
  methods: {
    // The registry reads descriptions only where they are written out here.
    open: {
      ...workspace.open,
      description: "Save the settings, without making a workspace",
    },
    prepare: {
      ...workspace.prepare,
      description:
        "Make the leased workspace on this machine, from the base or from what was saved, or keep the one that is there",
    },
    save: {
      ...workspace.save,
      description:
        "Put the work in the leased workspace into swamp, so that it outlives this machine",
    },
    push: {
      ...workspace.push,
      description:
        "Put the item's saved commit on its branch at the remote, from any machine, and record that as evidence",
    },
    tidy: {
      ...workspace.tidy,
      description:
        "Remove the workspace, once nothing is in it that was not saved",
    },
    repin: {
      ...workspace.repin,
      description: "Change the settings. Nothing done before changes",
    },
  },
};
