// Copyright (C) 2026 Adam Jacob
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
// Rules for the Linux user and group names the models create, and how the
// file models read an owner or group back from the host.
//
// Names the models create (useradd, groupadd) are held to a strict rule. A
// name that refers to an account that already exists (a file owner, a crontab
// user, a directory-service account such as jdoe@corp.example.com) is not:
// the account is already on the host, so refusing its name would break working
// definitions and protect nothing. The lists of existing accounts
// (user.groups, group.members) get a looser rule, because their entries are
// joined with commas into one argument.

import { z } from "zod";

/**
 * The rule Debian's and Fedora's useradd and groupadd enforce: letters in
 * either case, digits, '_', '.' or '-', not starting with '-', with an
 * optional trailing '$' for machine accounts. Ubuntu 24.04's useradd accepts
 * far more (it created a user named ops$(id)), so the models enforce this
 * themselves.
 */
const CREATABLE = /^[A-Za-z0-9_.][A-Za-z0-9_.-]*\$?$/;

/** The longest user or group name useradd and groupadd accept. */
export const MAX_NAME_LENGTH = 32;

/**
 * Why `name` cannot be created as a user or group, or null when it can.
 * Shell characters, whitespace, '@', '\\', ':', ',' and '/' are refused, as
 * are a leading '-', names longer than 32 characters, all-digit names (which
 * read as ids) and '.' and '..'.
 */
export function creatableNameProblem(name: string): string | null {
  if (name.length === 0) return "it is empty";
  if (name.length > MAX_NAME_LENGTH) {
    return `it is longer than ${MAX_NAME_LENGTH} characters`;
  }
  if (name === "." || name === "..") return "it is '.' or '..'";
  if (/^[0-9]+$/.test(name)) return "it is all digits, which reads as an id";
  if (!CREATABLE.test(name)) {
    return "it may only use letters, digits, '_', '.' or '-' (not first), with an optional trailing '$'";
  }
  return null;
}

/**
 * Throws when the model is about to create a `kind` named `name` that the
 * rule above refuses. Called only on the create path, after the host has
 * been read and before anything changes.
 */
export function assertCreatableName(name: string, kind: "user" | "group") {
  const problem = creatableNameProblem(name);
  if (problem !== null) {
    throw new Error(
      `refusing to create ${kind} ${JSON.stringify(name)}: ${problem}`,
    );
  }
}

/**
 * What an entry in a list of existing accounts may not contain: the ',' that
 * separates entries for `usermod -G` and `gpasswd -M`, the ':' that separates
 * fields in /etc/group, control characters, and shell syntax. Characters that
 * directory services do use in names ('@', '\\', '&', spaces, quotes and
 * parentheses, among others) are allowed.
 */
const NOT_IN_LISTED_NAME = /[\p{Cc},:;|<>*?"`]|\$[({]/u;

/**
 * Why `name` cannot be one entry in a list of existing accounts, or null when
 * it can. Looser than creatableNameProblem, which would refuse names real
 * hosts already have. Without this, the single entry "docker,sudo" adds a user
 * to both groups.
 */
export function listedNameProblem(name: string): string | null {
  if (name.length === 0) return "it is empty";
  if (NOT_IN_LISTED_NAME.test(name)) {
    return 'it may not contain control characters, any of , : ; | < > * ? " `, or $( or ${';
  }
  return null;
}

/** One entry of user.groups or group.members, checked with the inputs. */
export const ListedNameSchema = z.string().superRefine((name, ctx) => {
  const problem = listedNameProblem(name);
  if (problem !== null) {
    ctx.addIssue({
      code: "custom",
      message: `${JSON.stringify(name)} is not one account name: ${problem}`,
    });
  }
});

const isId = (v: string | undefined) => v !== undefined && /^[0-9]+$/.test(v);

/**
 * The statProbe format for a path's owner and group, as `owner|group`. A
 * numeric owner or group in the definition is read back as a number (`%u`,
 * `%g`) and a name as a name (`%U`, `%G`), so the comparison with the
 * definition is like for like.
 */
export function ownershipFormat(owner?: string, group?: string): string {
  return `${isId(owner) ? "%u" : "%U"}|${isId(group) ? "%g" : "%G"}`;
}

/**
 * Whether the owner or group read back from the host (`current`) is the one
 * the definition asks for. Numeric ids compare as numbers, so "01000" matches
 * the 1000 stat prints; names compare exactly.
 */
export function sameOwner(current: string | null, desired: string): boolean {
  if (isId(desired) && current !== null && isId(current)) {
    return Number(current) === Number(desired);
  }
  return current === desired;
}
