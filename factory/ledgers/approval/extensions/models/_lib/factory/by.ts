// Generated from factory/_shared/lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import type { InitiatorContext } from "./context.ts";
import { FactoryError } from "./errors.ts";

/** Who or what wrote an entry. */
export const BySchema = z.object({
  kind: z.enum(["person", "agent", "rule", "swamp"]),
  id: z.string().min(1),
  model: z.string().min(1).optional(),
  version: z.string().min(1).optional(),
}).strict();
export type By = z.infer<typeof BySchema>;

export const AttributionSchema = z.object({
  by: BySchema,
  /** Swamp established who this is, rather than something claiming it. */
  verified: z.boolean(),
  /** The principal swamp recorded as starting the run, when it knows one. */
  initiatedBy: z.string().optional(),
});
export type Attribution = z.infer<typeof AttributionSchema>;

const SERVICE = "service:";
const USER = "user:";

/**
 * Who made a write, from what swamp knows and what the caller claims.
 *
 * Only a swamp service (a timer, a trigger, a webhook) is verified. A user
 * principal says whose sign-in started the run, not that a person was there:
 * an agent or a token can run as that user. So a person is never verified
 * until core can tell them apart, and neither is anything a caller claims.
 */
export function attributionFrom(
  context: InitiatorContext,
  claimed?: By,
): Attribution {
  const initiator = context.initiatedBy;
  const recorded = initiator ? { initiatedBy: initiator } : {};
  if (claimed) {
    const by = BySchema.safeParse(claimed);
    if (!by.success) {
      throw new FactoryError("by_invalid", "by is not a valid author");
    }
    if (by.data.kind === "swamp") {
      throw new FactoryError(
        "by_invalid",
        "A caller cannot claim to be swamp; leave by out and swamp's own runs are recognised",
      );
    }
    return { by: by.data, verified: false, ...recorded };
  }
  if (initiator?.startsWith(SERVICE)) {
    return {
      by: { kind: "swamp", id: initiator },
      verified: true,
      ...recorded,
    };
  }
  const id = initiator?.startsWith(USER)
    ? initiator.slice(USER.length)
    : initiator;
  return {
    by: { kind: "person", id: id || "unknown" },
    verified: false,
    ...recorded,
  };
}
