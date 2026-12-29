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

import {
  AckPolicy,
  type ConsumerConfig,
  type ConsumerInfo,
  DeliverPolicy,
  JetStreamApiCodes,
  JetStreamApiError,
  type JetStreamManager,
} from "npm:@nats-io/jetstream@3.5.0";
import type { NatsConfig } from "./config.ts";

const NANOS_PER_SECOND = 1_000_000_000;

function startOf(
  start: NatsConfig["start"],
): Pick<ConsumerConfig, "deliver_policy" | "opt_start_seq" | "opt_start_time"> {
  if (start === "all") return { deliver_policy: DeliverPolicy.All };
  if (start === "new") return { deliver_policy: DeliverPolicy.New };
  return "sequence" in start
    ? {
      deliver_policy: DeliverPolicy.StartSequence,
      opt_start_seq: start.sequence,
    }
    : {
      deliver_policy: DeliverPolicy.StartTime,
      opt_start_time: start.time,
    };
}

function subjectsOf(config: Partial<ConsumerConfig>): string[] {
  const subjects = config.filter_subjects ??
    (config.filter_subject ? [config.filter_subject] : []);
  return [...subjects].sort();
}

/** The settings that make a durable lose or skip messages, or that differ from the config. */
function misfits(
  found: Partial<ConsumerConfig>,
  wanted: Partial<ConsumerConfig>,
): string[] {
  const time = (c: Partial<ConsumerConfig>) =>
    c.opt_start_time ? Date.parse(c.opt_start_time) : 0;
  const checks: [string, boolean][] = [
    ["it is a push consumer", !found.deliver_subject],
    ["its ack policy is not explicit", found.ack_policy === "explicit"],
    ["its max ack pending is not 1", found.max_ack_pending === 1],
    ["it has a max deliver limit", (found.max_deliver ?? -1) <= 0],
    ["it has a backoff", !found.backoff?.length],
    ["it has an inactive threshold", !found.inactive_threshold],
    ["it delivers headers only", !found.headers_only],
    ["its ack wait is not ackWaitSeconds", found.ack_wait === wanted.ack_wait],
    [
      "its filter subjects are not subjects",
      JSON.stringify(subjectsOf(found)) === JSON.stringify(subjectsOf(wanted)),
    ],
    [
      "it was created with another start",
      found.deliver_policy === wanted.deliver_policy &&
      (found.opt_start_seq ?? 0) === (wanted.opt_start_seq ?? 0) &&
      time(found) === time(wanted),
    ],
  ];
  return checks.filter(([, fits]) => !fits).map(([problem]) => problem);
}

/**
 * Finds the durable, or creates it. One that exists is never changed: another
 * entry may be reading it, and a new filter would skip what it waits for.
 */
export async function openDurable(
  manager: JetStreamManager,
  config: NatsConfig,
): Promise<ConsumerInfo> {
  const { stream, durable, subjects } = config;
  const wanted: Partial<ConsumerConfig> = {
    durable_name: durable,
    ack_policy: AckPolicy.Explicit,
    ack_wait: config.ackWaitSeconds * NANOS_PER_SECOND,
    max_ack_pending: 1,
    max_deliver: -1,
    ...startOf(config.start),
    // a single one is sent as such, which servers before 2.10 also take
    ...(subjects?.length === 1
      ? { filter_subject: subjects[0] }
      : subjects
      ? { filter_subjects: subjects }
      : {}),
  };
  let info: ConsumerInfo;
  try {
    info = await manager.consumers.info(stream, durable);
  } catch (error) {
    const absent = error instanceof JetStreamApiError &&
      error.code === JetStreamApiCodes.ConsumerNotFound;
    if (!absent) throw error;
    info = await manager.consumers.add(stream, wanted);
  }
  const problems = misfits(info.config, wanted);
  if (problems.length > 0) {
    throw new Error(
      `the durable '${durable}' does not fit this entry: ${
        problems.join(", ")
      }. Change one to match the other, or use a new durable name`,
    );
  }
  return info;
}
