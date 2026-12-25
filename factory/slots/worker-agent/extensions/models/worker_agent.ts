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

import { made, perform, started, tidy } from "./_lib/perform.ts";
import { checkSettings, SettingsSchema } from "./_lib/settings.ts";
import { workerMethods, workerResources } from "./_lib/factory_slot/worker.ts";

const VERSION = "2026.12.24.5";

const worker = workerMethods({
  schema: SettingsSchema,
  version: VERSION,
  kind: "agent",
  check: checkSettings,
  started,
  made,
  perform,
  tidy,
});

/** Has a coding agent carry out an approved plan, as one commit. */
export const model = {
  type: "@swamp/factory/worker-agent",
  // A literal, for the registry to read. The test keeps it equal to VERSION.
  version: "2026.12.24.5",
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
  }],
  globalArguments: SettingsSchema,
  resources: workerResources,
  checks: worker.checks,
  methods: {
    // By name, since the registry lists only methods it can read here.
    open: worker.open,
    work: worker.work,
    state: worker.state,
    tidy: worker.tidy,
    repin: worker.repin,
  },
};
