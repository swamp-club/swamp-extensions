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

import { assertRejects } from "@std/assert";
import {
  COST,
  endsFile,
  type Flaw,
  type RepairFlaw,
  startsFile,
  testWorker,
} from "./test_worker.ts";
import {
  assertRepairConformance,
  assertWorkerConformance,
  type WorkerCase,
} from "./worker_conformance.ts";

const worker = (flaw?: Flaw): WorkerCase => ({
  model: testWorker(flaw),
  settings: (common) => common,
  prepare: (repoDir, ends) => Deno.writeTextFile(endsFile(repoDir), ends),
  starts: (repoDir) =>
    Deno.readTextFile(startsFile(repoDir)).then(
      ({ length }) => length,
      () => 0,
    ),
  costUsd: COST,
});

Deno.test("worker@1: a worker built on the shared code passes", () =>
  assertWorkerConformance(worker()));

const FLAWS: Record<Exclude<Flaw, RepairFlaw>, string> = {
  "has no tidy": 'methods: there is no "tidy"',
  "works when opened": "open:",
  "takes any plan": "subject:",
  "leaves its work uncommitted": "work: the workspace must be at",
  "hides who did it": "evidence: it must name the worker",
  "hides what it cost": "evidence: it must say what was spent",
  "keeps its record to itself": "evidence: there must be evidence",
  "does it all again": "repeat:",
  "needs its answers in full": "remote:",
  "asks nobody for approval": "approved:",
  "works without a lease": "lease: work without it",
  "commits after it lost the lease": "lost:",
  "commits what somebody left": "dirty:",
  "calls a failure done": "failed: work that failed must throw",
  "counts no attempts": "attempts: one too many",
  "forgets what swamp lost": "killed:",
  "lets cut-offs go on without end": "cutOffs:",
  "follows the settings of each run": "pinned:",
};

for (const [flaw, message] of Object.entries(FLAWS)) {
  Deno.test(`worker@1: refuses a worker that ${flaw}`, async () => {
    await assertRejects(
      () => assertWorkerConformance(worker(flaw as Flaw)),
      Error,
      message,
    );
  });
}

Deno.test("repair@1: a worker built on the shared code passes", () =>
  assertRepairConformance(worker()));

const REPAIR_FLAWS: Record<RepairFlaw, string> = {
  "does not say that it can repair": 'state: there is no "state"',
  "calls the failed commit done": "repair: it must be one new commit",
  "repairs without a budget": "budget:",
  "pays for a repair twice": "crash:",
  "repairs on half an answer": "clean:",
  "repairs what somebody else made": "foreign:",
  "hides a failed repair": "failed:",
  "goes on after a limit": "limit:",
  "forgets a limit when it is refused": "kept: a refused call",
  "hides that no attempt is left": "exhausted:",
  "holds on to an old budget": "raised:",
};

for (const [flaw, message] of Object.entries(REPAIR_FLAWS)) {
  Deno.test(`repair@1: refuses a worker that ${flaw}`, async () => {
    await assertRejects(
      () => assertRepairConformance(worker(flaw as Flaw)),
      Error,
      message,
    );
  });
}
