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
import { FactoryError } from "./factory/errors.ts";
import { WorkspaceSettings } from "./factory_slot/workspace.ts";

export const SettingsSchema = z.object(WorkspaceSettings).strict().meta({
  secrets:
    "No setting takes one: git signs in as it does on the machine, with an SSH key or a credential helper",
});
export type Settings = z.infer<typeof SettingsSchema>;

/** The same text without a user or password in any address. */
export const withoutCredentials = (text: string): string =>
  text.replace(/([a-z][a-z0-9+.-]*:\/\/)[^\s\/@'"]*@/gi, "$1");

const refuse = (message: string) =>
  new FactoryError("settings_invalid", message);

/** Whether git takes this as the name of a branch. */
const isBranch = (name: string): boolean =>
  // deno-lint-ignore no-control-regex
  !/[\x00-\x20\x7f~^:?*[\\]|\.\.|@\{|\/\/|\/\.|\.lock(\/|$)/.test(name) &&
  !/^[-./]|[./]$/.test(name) && name !== "@" && name !== "HEAD" &&
  !name.startsWith("refs/");

function checkRemote(remote: string): void {
  // Never quoted: what is refused may hold a password.
  // deno-lint-ignore no-control-regex
  if (/[\x00-\x20\x7f]/.test(remote) || remote.startsWith("-")) {
    throw refuse("remote is not an address that git can use");
  }
  const scheme = remote.match(/^([a-z][a-z0-9+.-]*):\/\//i)?.[1].toLowerCase();
  if (!scheme) {
    // A folder, or git's short form for SSH, as in git@host:team/shop.git.
    if (remote.startsWith("/") || /^[\w.-]+@[\w.-]+:[^:]/.test(remote)) return;
    throw refuse(
      "remote must be an https or ssh address, git@host:path, or the full path of a folder",
    );
  }
  if (!["https", "http", "ssh", "file"].includes(scheme)) {
    throw refuse(`remote cannot be a "${scheme}" address: use https or ssh`);
  }
  if (!URL.canParse(remote)) {
    throw refuse("remote is not an address that git can use");
  }
  const { username, password, search, hash } = new URL(remote);
  if (password || username && scheme !== "ssh" || search || hash) {
    throw refuse(
      "remote must have no user, password or token in it. Git signs in as it does on the machine, with an SSH key or a credential helper",
    );
  }
}

/** Throws when git could not use the settings, or they hold a credential. */
export function checkSettings({ remote, base, branch }: Settings): void {
  checkRemote(remote);
  for (const [name, value] of Object.entries({ base, branch })) {
    if (value !== undefined && !isBranch(value)) {
      throw refuse(`${name} "${value}" is not the name of a branch`);
    }
  }
  if (branch === base) {
    throw refuse(`branch cannot be "${base}", which is the base`);
  }
}
