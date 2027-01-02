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
import type { Answer } from "../extensions/behaviors/_lib/ai_agent/conversation.ts";
import type { StoredRecord } from "../extensions/behaviors/_lib/ai_agent/own_answers.ts";

const HOUR = 60 * 60 * 1000;

/** a saved answer that one call led to, some hours ago */
export function storedAnswer(
  id: string,
  over: Partial<Answer> = {},
  hoursAgo = 0,
): StoredRecord {
  const attributes: Answer = {
    question: "Q",
    askedBy: "user:ann",
    askedAt: new Date(Date.now() - hoursAgo * HOUR).toISOString(),
    status: "answered",
    answer: "A",
    provider: "anthropic",
    model: "m",
    modelCalls: 2,
    toolCalls: [{ tool: "look", arguments: { host: id }, ok: true }],
    inputTokens: 1,
    outputTokens: 1,
    costUsd: 0.01,
    estimated: false,
    seconds: 2,
    ...over,
  };
  return { name: id, attributes };
}
