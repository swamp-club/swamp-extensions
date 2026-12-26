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

import { assertEquals, assertStringIncludes } from "@std/assert";
import { detectPlatform } from "./agent_runner/platform.ts";
import type { Settings } from "./settings.ts";
import { requireSignIn, saysSignedOut } from "./sign_in.ts";

const NO = {
  claude: { code: 1, stdout: '{\n  "loggedIn": false\n}\n', stderr: "" },
  codex: { code: 1, stdout: "", stderr: "Not logged in\n" },
};

Deno.test("saysSignedOut: only a CLI's exact words and exit code are a no", () => {
  for (const provider of ["claude", "codex"] as const) {
    const no = NO[provider];
    const other = NO[provider === "claude" ? "codex" : "claude"];
    assertEquals(saysSignedOut(provider, no), true);
    for (
      const answer of [
        other,
        { ...no, code: 0 },
        { ...no, code: 2 },
        { code: 1, stdout: "", stderr: "" },
        { code: 1, stdout: "", stderr: "error: unrecognized subcommand" },
        { code: 1, stdout: "null", stderr: "" },
        { code: 1, stdout: '{"loggedIn": true}', stderr: "" },
        { code: 1, stdout: '{"loggedIn": null}', stderr: "" },
        { code: 1, stdout: "", stderr: "Not logged in to the proxy" },
        { code: 0, stdout: "", stderr: "Logged in using ChatGPT" },
      ]
    ) assertEquals(saysSignedOut(provider, answer), false);
  }
  // Codex says other things too, such as a warning about its settings.
  const stderr = "WARNING: proceeding\nNot logged in\n";
  assertEquals(saysSignedOut("codex", { code: 1, stdout: "", stderr }), true);
});

/** Asks a CLI that is this shell script, and gives the refusal and warnings. */
async function ask(
  provider: "claude" | "codex",
  script: string,
  timeLimitMs?: number,
  signal = new AbortController().signal,
) {
  const dir = await Deno.makeTempDir();
  const warnings: string[] = [];
  try {
    const binary = `${dir}/${provider}`;
    await Deno.writeTextFile(binary, `#!/bin/sh\n${script}\n`, { mode: 0o755 });
    const settings = { agent: { provider, version: "1", auth: "cli" } };
    const refusal = await requireSignIn(
      settings as unknown as Settings,
      binary,
      {
        platform: detectPlatform(),
        signal,
        warn: (message) => warnings.push(message),
        timeLimitMs,
      },
    ).then(() => undefined, (error) => (error as Error).message);
    return { refusal, warnings, binary };
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

Deno.test("requireSignIn: a clear no is refused, with the command that signs in", async () => {
  const claude = await ask(
    "claude",
    `[ "$*" = "auth status" ] && echo '{"loggedIn": false}'; exit 1`,
  );
  assertStringIncludes(claude.refusal!, `'${claude.binary}' auth login`);
  assertStringIncludes(claude.refusal!, "no attempt was used");
  const codex = await ask(
    "codex",
    `[ "$*" = "login status" ] && echo 'Not logged in' >&2; exit 1`,
  );
  assertStringIncludes(codex.refusal!, `'${codex.binary}' login`);
});

Deno.test("requireSignIn: signed in goes on, and so does no usable answer, with a warning", async () => {
  for (const provider of ["claude", "codex"] as const) {
    const signedIn = await ask(provider, "exit 0");
    assertEquals([signedIn.refusal, signedIn.warnings], [undefined, []]);
    for (
      const [script, why] of [
        ["echo what >&2; exit 1", "exit code 1"],
        ["exit 64", "exit code 64"],
      ]
    ) {
      const { refusal, warnings } = await ask(provider, script);
      assertEquals(refusal, undefined);
      assertStringIncludes(warnings.join(), why);
    }
    const hung = await ask(provider, "sleep 30", 300);
    assertEquals(hung.refusal, undefined);
    assertStringIncludes(hung.warnings.join(), "no answer in time");
  }
});

Deno.test("requireSignIn: a run that is stopped meanwhile stops", async () => {
  const { refusal } = await ask(
    "claude",
    "sleep 30",
    undefined,
    AbortSignal.timeout(300),
  );
  assertStringIncludes(refusal!, "aborted due to timeout");
});
