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

interface Records {
  readResource(name: string): Promise<Record<string, unknown> | null>;
  writeResource(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
}

/**
 * Holds a method to what `kind: "read"` means. Swamp runs those without the
 * behavior's lock, so one that saves a record it has also read loses what
 * another run saved in between. It has to be a write.
 */
export function heldToKind<T extends Records>(
  method: { readonly kind?: string },
  context: T,
): T {
  if (method.kind !== "read") return context;
  const read = new Set<string>();
  return {
    ...context,
    readResource: (name: string) => {
      read.add(name);
      return context.readResource(name);
    },
    writeResource: (
      spec: string,
      name: string,
      data: Record<string, unknown>,
    ) => {
      if (read.has(name)) {
        throw new Error(
          `kind: a "read" has no lock, and this one saves "${name}", which it has read. Make it a write`,
        );
      }
      return context.writeResource(spec, name, data);
    },
  };
}
