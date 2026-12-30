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

/** swamp's redactor as far as an agent uses it: a value as it is, and escaped once */
export function fakeRedactor(
  { stored = [], shown = [], json = [] }: {
    readonly stored?: readonly string[];
    /** what a method read from a vault itself */
    readonly shown?: readonly string[];
    /** strings of JSON that is marked `sensitive` */
    readonly json?: readonly string[];
  },
) {
  const mask = (text: string, values: readonly string[]) =>
    values.flatMap((value) => [value, JSON.stringify(value).slice(1, -1)])
      .sort((a, b) => b.length - a.length)
      .reduce((masked, form) => masked.replaceAll(form, "***"), text);
  return {
    redactStored: (text: string) => mask(text, stored),
    redact: (text: string) => mask(text, [...stored, ...shown]),
    redactLog: (text: string) => mask(text, [...stored, ...shown, ...json]),
    addShownSecret: () => {},
  };
}
