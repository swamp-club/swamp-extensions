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

/** The claim asks the system who it is each time, and here that never changes. */
export function withOneAnswer(): () => void {
  const real = Deno.Command;
  const answers = new Map<string, Promise<Deno.CommandOutput>>();
  Deno.Command = class {
    constructor(readonly name: string, readonly options: Deno.CommandOptions) {}
    output() {
      const key = JSON.stringify([this.name, this.options.args]);
      const answer = answers.get(key) ??
        new real(this.name, this.options).output();
      answers.set(key, answer);
      return answer;
    }
  } as unknown as typeof Deno.Command;
  return () => void (Deno.Command = real);
}
