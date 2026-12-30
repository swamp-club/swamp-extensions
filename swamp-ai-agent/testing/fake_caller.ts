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

import type {
  AsCaller,
  Reply,
} from "../extensions/behaviors/_lib/ai_agent/caller.ts";

export interface FakeMethod {
  readonly kind?: string;
  readonly kindSource?: string;
  readonly arguments?: Record<string, unknown>;
  readonly specs?: readonly string[];
}

export const LOOK_UP: FakeMethod = {
  kind: "read",
  kindSource: "declared",
  arguments: {
    type: "object",
    properties: { host: { type: "string" }, depth: { type: "number" } },
    required: ["host"],
  },
  specs: ["found", "extra"],
};

/** stands in for swamp, and keeps everything it was asked to do */
export function fakeCaller(
  methods: Readonly<Record<string, FakeMethod>>,
  over: Partial<AsCaller> & { hidden?: readonly string[] } = {},
) {
  const { hidden = [], ...parts } = over;
  const ran: Record<string, unknown>[] = [];
  const read: string[] = [];
  const state = { closed: 0 };
  const me: AsCaller = {
    runModel: (options) => {
      ran.push(options);
      return Promise.resolve({
        ok: true,
        resources: [
          {
            kind: "resource",
            specName: "found",
            name: "one",
            attributes: { seen: "SEEN" },
          },
          {
            kind: "resource",
            specName: "extra",
            name: "two",
            attributes: { more: "MORE" },
          },
          { kind: "file", specName: "log", name: "three" },
        ],
      });
    },
    request: (type, payload = {}): Promise<Reply> => {
      if (type === "access.can-i") {
        return Promise.resolve({ ok: true, payload: {} });
      }
      const name = `${payload.modelIdOrName}.${payload.methodName}`;
      const method = methods[name];
      return Promise.resolve(
        type !== "model.method.describe" || method === undefined ||
          hidden.includes(name)
          ? { ok: false, code: "not_found", message: `No ${name}` }
          : {
            ok: true,
            payload: {
              data: {
                method: {
                  description: "Looks up.",
                  kind: method.kind,
                  kindSource: method.kindSource,
                  arguments: method.arguments ?? {},
                },
                dataOutputSpecs: (method.specs ?? []).map((specName) => ({
                  specName,
                })),
              },
            },
          },
      );
    },
    tools: () =>
      ["data_query", "access_can_i"].map((name) => ({
        name,
        description: name,
        inputSchema: { type: "object" },
      })),
    callTool: (name) => {
      read.push(name);
      return Promise.resolve({
        ok: true,
        text: '{"data":{"results":[],"total":0}}',
        truncated: false,
      });
    },
    close: () => {
      state.closed++;
    },
    ...parts,
  };
  return { me, ran, read, state };
}
