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
 * The SSH private key given as content (`nodeIdentityContent`), usually from
 * a vault, rather than as a path on the runner.
 *
 * Mirrors `@swamp/ssh` identityContent, copied rather than imported because
 * extensions do not import each other.
 *
 * @module
 */

import { z } from "zod";

const DESCRIPTION =
  "SSH private key content, typically set from a vault expression. It is " +
  "never written to disk: a private ssh-agent holds it while an ssh or scp " +
  "process that needs it runs, so ssh-agent and ssh-add must be installed " +
  "where swamp runs. Only this key is offered (IdentitiesOnly). Mutually " +
  "exclusive with nodeIdentityFile.";

/** `nodeIdentityContent` for a model's globalArguments. */
export const nodeIdentityContent = z.string().min(1).optional()
  .meta({ sensitive: true }).describe(DESCRIPTION);

/** `nodeIdentityContent` for a model's inputsSchema. */
export const nodeIdentityContentInput = z.string().min(1).optional()
  .meta({ sensitive: true }).describe(DESCRIPTION);

/** OpenSSH refuses a private key file whose last line has no newline. */
export function withTrailingNewline(key: string): string {
  return key.endsWith("\n") ? key : `${key}\n`;
}
