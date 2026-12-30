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

/** the part of swamp's `context.asCaller` this extension uses */
export interface AsCaller {
  runModel(options: {
    definition: string;
    method: string;
    arguments: Record<string, unknown>;
  }): Promise<
    | { readonly ok: true; readonly resources: readonly RunData[] }
    | { readonly ok: false; readonly error: { readonly message: string } }
  >;
  request(type: string, payload?: Record<string, unknown>): Promise<Reply>;
  tools(): readonly {
    readonly name: string;
    readonly description: string;
    readonly inputSchema: Record<string, unknown>;
  }[];
  callTool(
    name: string,
    args: unknown,
  ): Promise<{
    readonly ok: boolean;
    readonly text: string;
    /** whether swamp shortened it */
    readonly truncated?: boolean;
  }>;
  close(): void;
}

export interface RunData {
  readonly name: string;
  readonly specName: string;
  readonly kind: "resource" | "file";
  readonly attributes?: Record<string, unknown>;
}

export type Reply =
  | { readonly ok: true; readonly payload: unknown }
  | { readonly ok: false; readonly code: string; readonly message: string };

/** what an agent may do at most, whoever asks */
export interface CeilingEntry {
  readonly actions: readonly ("read" | "run")[];
  readonly resource: string;
}

export type OpenAsCaller = (options: {
  readonly ceiling: readonly CeilingEntry[];
  readonly signal: AbortSignal;
}) => Promise<AsCaller>;

/** the asker's token was revoked, or serve can no longer tell who they are */
export async function accessEnded(me: AsCaller): Promise<boolean> {
  const reply = await me.request("access.can-i", {
    action: "read",
    resource: "data:*",
  });
  return !reply.ok && reply.code === "caller_access_unavailable";
}
