// Copyright (C) 2026 System Initiative, Inc.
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
import { type MethodOutput, stringMapFrom } from "../_lib/engine/tracker.ts";
import {
  externalTarget,
  roundArguments,
  roundResource,
  runRound,
} from "../_lib/tracker/core/round_method.ts";
import {
  prefixArgument,
  publishArguments,
  quietContext,
  type TrackerContext,
  trackerResources,
} from "../_lib/tracker/core/tracker_methods.ts";
import {
  publishInProcess,
  type RunModelFn,
} from "../_lib/tracker/core/publish_in_process.ts";

// ---------------------------------------------------------------------------
// The publisher (swamp-club #3274): publishes work items to a tracker
// written as a separate extension. Such a tracker shares no code with
// stagecraft; it has two methods, describe and operate. The publisher
// keeps what stagecraft keeps of a tracker (the delivery ledger, the publish
// cursor, the ticket index and ticket snapshots), plans each round of a run,
// and the shipped workflows call the tracker's operate for each step. A
// factory binds to the publisher instance, as it binds to a tracker
// stagecraft ships. See DESIGN.md, "Trackers as separate extensions".
// ---------------------------------------------------------------------------

export const PublisherArgumentsSchema = z.object({
  tracker: z.string().min(1).describe(
    "The tracker instance to publish to: a model with describe and " +
      "operate methods (run describe on it once first)",
  ),
  statuses: z.union([z.record(z.string(), z.string()), z.string()])
    .optional().describe(
      "Status keys to the tracker's status names, e.g. " +
        '{"in_progress": "In Progress"}: an object, or a JSON object as a ' +
        "string",
    ),
  prefix: prefixArgument(
    "Leads the keys of work items claimed from the tracker's tickets when " +
      "a ticket's display id is only a number. Defaults to the publisher " +
      "instance's name, cut to 12",
  ),
});

function argumentsOf(globalArgs: Record<string, unknown>) {
  // swamp validates globalArguments with .partial(), so check here too.
  return PublisherArgumentsSchema.partial().parse(globalArgs);
}

function trackerOf(ctx: TrackerContext): string {
  const { tracker } = argumentsOf(ctx.globalArgs ?? {});
  if (tracker === undefined) {
    throw new Error(
      "no tracker: set the publisher's tracker global argument to the " +
        "tracker instance it publishes to",
    );
  }
  return tracker;
}

const statuses = (globalArgs: Record<string, unknown>) =>
  stringMapFrom("statuses", argumentsOf(globalArgs).statuses ?? {});

/**
 * The `@swamp/stagecraft/publisher` model: publishes work items to a
 * tracker written as a separate extension, through the shipped workflows.
 */
export const model = {
  // A string literal: swamp reads the type from the source without running
  // it.
  type: "@swamp/stagecraft/publisher",
  version: "2026.11.22.1",
  upgrades: [
    {
      toVersion: "2026.11.12.1",
      description: "Rebind (#3292): an adopt round and the rebind resource " +
        "(no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.22.1",
      description: "A publish method, which a work-item write runs on a v3 " +
        "datastore with no serve (#4996) (no argument change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: PublisherArgumentsSchema,
  resources: {
    issue: trackerResources.issue,
    delivery: trackerResources.delivery,
    cursor: trackerResources.cursor,
    ticket: trackerResources.ticket,
    rebind: trackerResources.rebind,
    ...roundResource,
  },
  methods: {
    round: {
      description:
        "One round of a run (publish, mark_duplicate, claim, create, fetch_issue), as the shipped workflows drive it: record the answers the tracker's operate wrote for the last round and plan the next",
      arguments: roundArguments,
      execute: async (
        args: z.infer<typeof roundArguments>,
        ctx: TrackerContext,
      ): Promise<MethodOutput> =>
        await runRound(
          args,
          ctx,
          () => externalTarget(ctx, trackerOf(ctx), statuses),
        ),
    },
    publish: {
      description:
        "Publish a work item to the tracker in this process, as a work-item write does on a v3 datastore with no serve (swamp-club #4996): the publish-work-item workflow's rounds, calling the tracker's operate through runModel. To publish by hand, run @swamp/stagecraft/publish-work-item",
      arguments: publishArguments,
      execute: async (
        args: z.infer<typeof publishArguments>,
        ctx: TrackerContext,
      ): Promise<MethodOutput> => {
        const used = args.quiet === true ? quietContext(ctx) : ctx;
        return await publishInProcess(
          used,
          (ctx as { runModel?: RunModelFn }).runModel,
          {
            workItem: args.workItem,
            timeLimit: args.timeLimit,
            requestTimeout: args.requestTimeout,
          },
          () => externalTarget(used, trackerOf(used), statuses),
        );
      },
    },
  },
};
