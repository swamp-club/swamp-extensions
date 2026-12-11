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
 * Calls to ops through swamp's own commands with `--server`, so each call
 * carries the operator's stored login and grants. Inside a method the swamp
 * binary is `Deno.execPath()`. What ops answers can hold signed upload URLs,
 * so stdout is parsed and handed back, and never logged or put in an error;
 * stderr goes into errors with every https URL replaced.
 *
 * @module
 */

import { ExecError, type ExecResult, run } from "./exec.ts";

/**
 * The swamp binary running this method. Under deno (a development run, or a
 * test) there is none to call, and that is said rather than calling deno with
 * swamp's arguments.
 */
export function swampBinary(
  configured = "",
  execPath: () => string = Deno.execPath,
): string {
  if (configured) return configured;
  const path = execPath();
  const name = path.split(/[\\/]/).at(-1) ?? "";
  if (/^deno(\.exe)?$/i.test(name)) {
    throw new Error(
      `calling ops runs the swamp binary running this method, but it runs ` +
        `under ${path}; run it with the installed swamp, or set the swamp global argument`,
    );
  }
  return path;
}

/** Text with every http(s) URL replaced, for errors. */
export function redactUrls(text: string): string {
  return text.replace(/https?:\/\/[^\s"'<>]+/g, "<url>");
}

/** The JSON value in swamp's --json stdout, from its first `{`. */
function parseJson(stdout: string): unknown {
  const at = stdout.indexOf("{");
  if (at < 0) return undefined;
  try {
    return JSON.parse(stdout.slice(at));
  } catch {
    return undefined;
  }
}

/**
 * Run `swamp <args> --server <server> --json --no-color` and return its
 * parsed JSON. `what` names the call in errors, which never include stdout.
 */
export async function swampJson(
  opts: {
    swamp: string;
    server: string;
    args: string[];
    what: string;
    signal?: AbortSignal;
  },
): Promise<Record<string, unknown>> {
  let r: ExecResult;
  try {
    r = await run({
      bin: opts.swamp,
      args: [...opts.args, "--server", opts.server, "--json", "--no-color"],
      signal: opts.signal,
    });
  } catch (e) {
    if (!(e instanceof ExecError)) throw e;
    const detail = redactUrls(e.stderr).trim().split("\n").filter((l) =>
      l.trim()
    ).slice(-3).join(" / ");
    throw new Error(
      `${opts.what} on ${opts.server} failed (exit ${e.exitCode})` +
        (detail ? `: ${detail}` : ""),
    );
  }
  const value = parseJson(new TextDecoder().decode(r.stdout));
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(
      `${opts.what} on ${opts.server} gave no JSON object (output withheld: it can hold upload URLs)`,
    );
  }
  return value as Record<string, unknown>;
}
