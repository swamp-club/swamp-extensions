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

/**
 * YouTube's metadata limits, checked before any request is made, so staging
 * and publishing refuse the same things.
 *
 * @module
 */

export const TITLE_MAX = 100;
export const DESCRIPTION_MAX_BYTES = 5000;
export const TAGS_MAX = 500;
export const THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;

/** YouTube's metadata limits, checked before any request is made. */
export function checkMetadata(
  title: string,
  description: string,
  tags: string[],
  privacyStatus: string,
  publishAt: string,
  opts: { now?: Date; allowPast?: boolean } = {},
): void {
  const now = opts.now ?? new Date();
  const problems: string[] = [];
  if (!title.trim()) problems.push("the title is empty");
  if ([...title].length > TITLE_MAX) {
    problems.push(`the title is over ${TITLE_MAX} characters`);
  }
  if (new TextEncoder().encode(description).length > DESCRIPTION_MAX_BYTES) {
    problems.push(`the description is over ${DESCRIPTION_MAX_BYTES} bytes`);
  }
  if (/[<>]/.test(title) || /[<>]/.test(description)) {
    problems.push("the title and description can't contain < or >");
  }
  // YouTube counts a tag with a space as if it were quoted.
  const tagChars = tags.reduce(
    (n, t) => n + [...t].length + (t.includes(" ") ? 2 : 0),
    0,
  ) + Math.max(0, tags.length - 1);
  if (tagChars > TAGS_MAX) {
    problems.push(`the tags add up to over ${TAGS_MAX} characters`);
  }
  if (tags.some((t) => /[<>]/.test(t))) {
    problems.push("tags can't contain < or >");
  }
  if (publishAt) {
    const at = new Date(publishAt);
    if (isNaN(at.getTime())) {
      problems.push("publishAt is not an ISO 8601 time");
    } else if (at <= now && !opts.allowPast) {
      problems.push("publishAt is in the past");
    }
    if (privacyStatus !== "private" && privacyStatus !== "") {
      problems.push(
        "publishAt needs privacyStatus private: the video stays private until then",
      );
    }
  }
  if (problems.length) {
    throw new Error(`can't upload: ${problems.join("; ")}`);
  }
}
