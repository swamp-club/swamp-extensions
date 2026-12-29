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
import type { Repo } from "../harness.ts";

/** A pass over every item, however new its state is. */
export const HEAL = [
  ...["workflow", "run", "@swamp/factory/heal"],
  ...["--input", "prefix=acme-", "--input", "next=acme_next"],
  ...["--input", "quiet=0"],
];

/** What the last pass said. */
export const reported = (repo: Repo) => repo.data("healer-acme", "report-main");
