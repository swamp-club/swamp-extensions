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

import type { ResourceHandle, WriteContext } from "../lib/context.ts";
import { reportsKept } from "../lib/settings.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** A test's model whose methods report what they kept, as the kit's do. */
export function keeping(model: LedgerModel): LedgerModel {
  return {
    ...model,
    methods: Object.fromEntries(
      Object.entries(model.methods).map(([name, method]) => {
        const execute = reportsKept(
          async (args: never, context: WriteContext) => {
            const result = await method.execute(args, context as never) as {
              dataHandles?: ResourceHandle[];
            } | undefined;
            return { ...result, dataHandles: result?.dataHandles ?? [] };
          },
        );
        return [name, { ...method, execute: execute as typeof method.execute }];
      }),
    ),
  };
}

/**
 * Applies what swamp does with a method's result on a remote worker. It looks
 * up each record the method names, or all it wrote when it names none, and
 * fails the run when one is gone.
 */
export function assertKept(
  result: unknown,
  written: readonly string[],
  removed: ReadonlySet<string>,
): void {
  const { dataHandles = [] } = (result ?? {}) as {
    dataHandles?: readonly { name: string }[];
  };
  const reported = dataHandles.length > 0
    ? dataHandles.map(({ name }) => name)
    : written;
  const names = dataHandles.map(({ name }) => name);
  const twice = names.find((name, i) => names.indexOf(name) !== i);
  if (twice !== undefined) {
    throw new Error(`It reports "${twice}" twice, which swamp refuses`);
  }
  const gone = reported.find((name) => removed.has(name));
  if (gone !== undefined) {
    throw new Error(
      `It reports "${gone}", which it removed, so it fails on a remote worker`,
    );
  }
}
