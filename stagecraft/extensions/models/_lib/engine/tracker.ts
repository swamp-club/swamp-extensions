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

// ---------------------------------------------------------------------------
// The engine as tracker code sees it (DESIGN.md, "The seam"). Tracker code
// imports the engine only through this module, and this module exports only
// what tracker code imports. boundary_test.ts enforces both.
// ---------------------------------------------------------------------------

export { digestOf } from "./canonical.ts";
export {
  actorLabel,
  type AwaitingExit,
  type JournalEvent,
  type ProductKind,
} from "./journal.ts";
export {
  type FactoryDefinition,
  type TrackerEntry,
  triggerKey,
} from "./definition_schema.ts";
export { parseRun, type RunRecord } from "./run_record.ts";
export { payloadName, RUN_NAME, RUN_SPEC } from "./run_store.ts";
export {
  parseSummary,
  renderSummary,
  type SummaryMeta,
} from "./entry_summary.ts";
export {
  CURSOR_SPEC,
  cursorName,
  CursorSchema,
  DESCRIPTION_NAME,
  DESCRIPTION_SPEC,
  isShippedKind,
  TRACKER_CONTRACT_VERSION,
} from "./tracker_binding.ts";
export {
  PUBLISH_LIMIT_REACHED,
  PUBLISH_NOT_RUN,
} from "./publish_after_write.ts";
export {
  checkPinned,
  type DataReadingContext,
  DEFINITION_NAME,
  DEFINITION_SPEC,
  keyIsFree,
  loadFactoryDefinition,
  type MethodOutput,
  type ModelDataRecord,
  nthKey,
  ownRunRecords,
  PREFIX_MAX_LENGTH,
  PREFIX_PATTERN,
  type QueryingContext,
  recordObject,
  safePart,
  shellQuote,
  stringMapFrom,
  TICKET_INDEX_SPEC,
  ticketIndexRecords,
  ticketKeyBase,
  trackerPrefix,
  typeNameOf,
  WORK_ITEM_TYPE,
} from "./work_item_ops.ts";
