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
import {
  type Answer,
  type CheckerContext,
  checkerResources,
  CheckerSettings,
  checkerSettings,
  type CheckFinding,
  runCheck,
} from "./_lib/factory_slot/checker.ts";
import { runCommand } from "./_lib/run_command.ts";

const VERSION = "2026.12.26.2";
/** What a command always gets; `env` names anything more. */
const ENVIRONMENT = ["PATH", "HOME", "TMPDIR", "LANG"];
/** A longer line is not a linter's, and could stall a careless pattern. */
const MAX_LINE = 2_000;
const TAIL = 4_000;

function groupsOf(pattern: string): string[] | undefined {
  try {
    // With an empty alternative it always matches, and so lists its groups.
    return Object.keys(new RegExp(`${pattern}|`).exec("")?.groups ?? {});
  } catch {
    return undefined;
  }
}

const SettingsSchema = z.object({
  ...CheckerSettings,
  command: z.array(z.string()).min(1).describe(
    "The program and its arguments. There is no shell, so no pipes or wildcards",
  ),
  timeout: z.number().positive().max(86_400).default(600).describe("Seconds"),
  passCodes: z.array(z.number().int()).default([0]),
  skipCodes: z.array(z.number().int()).default([]).describe(
    "Exit codes that mean there was nothing to check",
  ),
  severity: z.string().min(1).default("high").describe(
    "For a finding whose severity the output does not give",
  ),
  env: z.array(
    z.string().regex(/^(?!SWAMP_)[A-Za-z_][A-Za-z0-9_]*$/, {
      message: "the name of a variable, and not one of swamp's",
    }),
  ).default([]).describe(
    "Names of environment variables to pass on. One that is not set, or empty, is an error",
  ),
  pattern: z.string().refine((p) => groupsOf(p)?.includes("message"), {
    message: "a regular expression with a group named message",
  }).optional().describe(
    "Finds a problem in a line of output, with groups named message and, if there, file, line, severity and rule",
  ),
  severityMap: z.record(z.string(), z.string()).default({}).describe(
    "Your severity for each one the command prints",
  ),
  severities: z.array(z.string().min(1)).min(1).default([
    "critical",
    "high",
    "medium",
    "low",
  ]).describe("The findings ledger's scale, worst first"),
}).strict().meta({
  secrets:
    "Name the variable that holds the secret in env, and let the command read it",
});
type Settings = z.infer<typeof SettingsSchema>;

/** Colours and other terminal codes. */
// deno-lint-ignore no-control-regex
const TERMINAL_CODES = /\x1b\[[0-9;?]*[A-Za-z]/g;

function findingsIn(
  output: string,
  pattern: string,
  { severity, severityMap }: Settings,
  dir: string,
): CheckFinding[] {
  const line = new RegExp(pattern);
  return output.split(/\r?\n/).flatMap((text) => {
    if (text.length > MAX_LINE) return [];
    const groups = line.exec(text)?.groups;
    if (!groups?.message) return [];
    const at = Number(groups.line);
    const path = groups.file?.replace(`${dir}/`, "").replace(/^\.\//, "");
    const given = groups.severity;
    return [{
      ...(groups.rule ? { rule: groups.rule } : {}),
      severity: given !== undefined && Object.hasOwn(severityMap, given)
        ? severityMap[given]
        : severity,
      title: groups.message.trim() || text.trim(),
      ...(path
        ? {
          location: {
            path,
            ...(Number.isSafeInteger(at) && at > 0 ? { line: at } : {}),
          },
        }
        : {}),
    }];
  });
}

async function check(
  settings: Settings,
  dir: string,
  signal?: AbortSignal,
): Promise<Answer> {
  const missing = settings.env.filter((name) => !Deno.env.get(name));
  if (missing.length > 0) {
    return {
      verdict: "error",
      reason: `${
        missing.join(", ")
      }, which env names, is not set or empty where this ran, so the command was not started`,
    };
  }
  const env = Object.fromEntries(
    [...ENVIRONMENT, ...settings.env].flatMap((name) => {
      const value = Deno.env.get(name);
      return value === undefined ? [] : [[name, value]];
    }),
  );
  const finished = await runCommand({
    command: settings.command,
    dir,
    env,
    timeoutMs: settings.timeout * 1000,
    signal,
  });
  const { code } = finished;
  const output = finished.output.replaceAll(TERMINAL_CODES, "").trim();
  const details = { exitCode: code };
  const said = `"${settings.command[0]}" ended with exit code ${code}`;
  if (settings.skipCodes.includes(code)) {
    return { verdict: "skipped", reason: said, details };
  }
  const findings = settings.pattern
    ? findingsIn(output, settings.pattern, settings, dir)
    : [];
  if (settings.passCodes.includes(code)) {
    return { verdict: "pass", findings, details };
  }
  const tail = output.slice(-TAIL);
  if (settings.pattern && findings.length === 0) {
    return {
      verdict: "error",
      reason: `${said}, and no line of its output matches the pattern: ${
        tail.slice(-500)
      }`,
      details,
    };
  }
  return {
    verdict: "fail",
    findings: findings.length > 0 ? findings : [{
      rule: "exit-code",
      severity: settings.severity,
      title: said,
      ...(tail ? { detail: tail } : {}),
    }],
    details,
  };
}

const pinning = checkerSettings(SettingsSchema);

/** A checker that runs a command: tests, a linter, a scanner. */
export const model = {
  type: "@swamp/factory/checker-command",
  // Written out, since the registry lists only versions it can read here.
  version: "2026.12.26.2",
  upgrades: [{
    toVersion: "2026.12.23.1",
    description:
      "open creates it without a check, and the ledgers are told which version of its run it saved",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.2",
    description:
      "Settings are saved at first use and only repin changes them; they stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.3",
    description:
      "After a repin, open accepts only the settings in force; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.23.4",
    description:
      "expectedFiles names the file that must be the item's current version of a kind; none by default, and settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.1",
    description:
      "On a remote worker a check without an absolute workingDir ends as an error. Until now it looked at an empty folder and could pass, so run such checks again. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.2",
    description:
      "expectedFiles works on a remote worker; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. A variable named in env that is not set, or is empty, is an error. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "Only the description and the README change, and the text of some method descriptions",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "Nothing changes here; published again so that the registry lists every argument, and the Start in the README opens its own item",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.1",
    description:
      "The checker's own git commands no longer read settings from the workspace. Git LFS must be installed for the user, not only in the repository. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.26.2",
    description:
      "A check of a commit refuses without a cache folder that only the user can write to: set XDG_CACHE_HOME. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: checkerResources,
  methods: {
    // The registry reads descriptions only where they are written out here.
    open: {
      ...pinning.open,
      description: "Create the checker and save its settings, without checking",
    },
    repin: {
      ...pinning.repin,
      description: "Change the settings. Nothing checked before changes",
    },
    check: {
      description:
        "Run the command and record what it found about a subject on the item's ledgers",
      arguments: z.object({
        subject: z.string().describe("<kind>:<item>@<digest>#<round>"),
      }),
      execute: (args: { subject: string }, context: CheckerContext) =>
        runCheck(context, args.subject, SettingsSchema, (settings) => ({
          by: { kind: "rule", version: VERSION },
          severities: settings.severities,
          work: (dir) => check(settings, dir, context.signal),
        })),
    },
  },
};
