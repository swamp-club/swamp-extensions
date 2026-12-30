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
  type Place,
  runCheck,
} from "./_lib/factory_slot/checker.ts";
import { runCommand } from "./_lib/run_command.ts";

const VERSION = "2026.12.30.4";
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
  setup: z.array(z.string()).min(1).optional().describe(
    "A program and its arguments that bring what git does not track into the copy of a commit, such as npm ci. It runs before the command, and not in a check without a commit",
  ),
  timeout: z.number().positive().max(86_400).default(600).describe(
    "Seconds, for setup and the command together",
  ),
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

/** What a command gets, or a refusal when a variable is not there. */
function environmentFor(settings: Settings): Record<string, string> {
  const missing = settings.env.filter((name) => !Deno.env.get(name));
  if (missing.length > 0) {
    throw new Error(
      `${
        missing.join(", ")
      }, which env names, is not set or empty where this ran, so the command was not started`,
    );
  }
  return Object.fromEntries(
    [...ENVIRONMENT, ...settings.env].flatMap((name) => {
      const value = Deno.env.get(name);
      return value === undefined ? [] : [[name, value]];
    }),
  );
}

/** Ends this process's part in a check at one moment, setup included. */
function timed(settings: Settings, signal?: AbortSignal) {
  const until = performance.now() + settings.timeout * 1000;
  return async (command: readonly string[], dir: string) => {
    const env = environmentFor(settings);
    const timeoutMs = until - performance.now();
    if (timeoutMs <= 0) {
      throw new Error(`timeout: ${settings.timeout} seconds were used up`);
    }
    const { code, output } = await runCommand({
      ...{ command, dir, env, timeoutMs, signal },
      limit: settings.timeout,
    });
    return { code, output: output.replaceAll(TERMINAL_CODES, "").trim() };
  };
}
type Run = ReturnType<typeof timed>;

async function setUp(
  setup: readonly string[],
  dir: string,
  run: Run,
): Promise<void> {
  const { code, output } = await run(setup, dir);
  if (code !== 0) {
    throw new Error(
      `setup ended with exit code ${code}, so the command was not started: ${
        output.slice(-500)
      }`,
    );
  }
}

async function check(
  settings: Settings,
  dir: string,
  { isCopy, files }: Place,
  run: Run,
): Promise<Answer> {
  // A copy has nothing beside it, so a file from there is named in full.
  const command = settings.command.map((part) => files.get(part) ?? part);
  const { code, output } = await run(command, dir);
  const isRewritten = command.some((part, i) => part !== settings.command[i]);
  const details = {
    exitCode: code,
    // What ran, where that is not word for word what the settings say.
    ...(isRewritten ? { command } : {}),
  };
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
  // What a shell, npm and others say when there is no such program.
  if (code === 127 && isCopy && !settings.setup) {
    return {
      verdict: "error",
      reason:
        `${said}: a program is missing. It ran in a fresh copy of the commit, which has only what git tracks. Have setup bring the rest, such as ["npm", "ci"]: ${
          tail.slice(-500)
        }`,
      details,
    };
  }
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
  version: "2026.12.30.4",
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
  }, {
    toVersion: "2026.12.26.3",
    description:
      "A check of a commit runs in a fresh copy of it, with only what git tracks. One that needs installed packages or build output must get setup, such as npm ci, with repin. In command, an argument that is exactly a path in expectedFiles becomes its full path; elsewhere, as in sh -c, write the full path. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.1",
    description:
      "Nothing changes here; the shared code it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.2",
    description:
      "The clean-up of what killed checks left never removes the copy of a check that still runs. Update checker-lens too, which shares the folder. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.27.3",
    description:
      "Nothing changes here; the shared code it comes with is newer. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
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
        runCheck(context, args.subject, SettingsSchema, (settings) => {
          const { setup } = settings;
          let run: Run | undefined;
          // Time starts with what comes first, after the copy is made.
          const started = () => run ??= timed(settings, context.signal);
          return {
            by: { kind: "rule", version: VERSION },
            severities: settings.severities,
            ...(setup
              ? { setup: (dir: string) => setUp(setup, dir, started()) }
              : {}),
            work: (dir, place) => check(settings, dir, place, started()),
          };
        }),
    },
  },
};
