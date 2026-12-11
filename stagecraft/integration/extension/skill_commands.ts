// Copyright (C) 2026 System Initiative, Inc.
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

import { fromFileUrl } from "@std/path";
import { model as factoryModel } from "../../extensions/models/engine/factory.ts";
import { model as linearModel } from "../../extensions/models/tracker/linear.ts";
import { model as swampClubModel } from "../../extensions/models/tracker/swamp_club.ts";
import { model as builtinTrackerModel } from "../../extensions/models/tracker/builtin.ts";
import { model as workItemModel } from "../../extensions/models/engine/work_item.ts";
import { model as studioModel } from "../../extensions/models/engine/studio.ts";
import {
  PUBLISHER_TYPE,
  TRACKER_KINDS,
  type TrackerKind,
} from "../../extensions/models/_lib/engine/tracker_binding.ts";
import {
  FACTORY_TYPE,
  WORK_ITEM_TYPE,
} from "../../extensions/models/_lib/engine/work_item_ops.ts";

import { parseExample } from "../../extensions/models/_lib/engine/fake_swamp.ts";
import {
  driveWorkflow,
  KINDS,
  rebindWorkflow,
  runOnEnterWorkflow,
  startFromTicketWorkflow,
  workflowName,
} from "../../scripts/build_workflows.ts";
import { splitWords } from "../harness.ts";

/** Every shipped workflow: its name, and its inputs with whether each is
 * required. */
const SHIPPED_WORKFLOWS: {
  name: string;
  inputs: { name: string; required: boolean }[];
}[] = [
  ...KINDS.map((k) => ({
    name: workflowName(k.kind),
    inputs: k.inputs.map((i) => ({
      name: i.name,
      required: i.default === undefined,
    })),
  })),
  ...[
    rebindWorkflow(),
    startFromTicketWorkflow(),
    runOnEnterWorkflow(),
    driveWorkflow(),
  ].map(
    (raw) => {
      const doc = raw as {
        name: string;
        inputs: { properties: Record<string, unknown>; required: string[] };
      };
      return {
        name: doc.name,
        inputs: Object.keys(doc.inputs.properties).map((name) => ({
          name,
          required: doc.inputs.required.includes(name),
        })),
      };
    },
  ),
];

const BUILTIN_TRACKER_TYPE = builtinTrackerModel.type;
// ---------------------------------------------------------------------------
// The swamp commands the stagecraft skill shows, pulled out of its
// markdown so a test can check and run them as written.
//
// A command is a line in a ```sh block that starts with `swamp`, continued
// with a trailing backslash. A `# fails: <why>` comment marks the next
// command as one that is meant to fail, and a `# background: <why>` comment
// marks it as one that runs until stopped (the studio's serve), which the
// agent starts in the background. Placeholders are <name> in angle
// brackets. Commands are split into words the way a POSIX shell would for
// the forms the skill uses (bare words, single and double quotes); anything
// that needs a real shell ($, backticks, pipes, redirects) is refused, which
// keeps every command copy-paste safe.
//
// A ```json result block is not a command: it is a subagent's result file,
// shown in the worked example where a subagent would write it. Running the
// example writes it to <result-path>, the latest dispatch's result file.
//
// A `# agent: write <example> into <factory>` line in a ```sh block is not a
// command either: it is the agent writing one of the skill's examples into a
// factory, its definition and scenarios blocks under the factory's
// globalArguments. Running the example does that edit.
// ---------------------------------------------------------------------------

export const SKILL_DIR = fromFileUrl(
  new URL("../../.claude/skills/stagecraft/", import.meta.url),
);

export interface SkillCommand {
  file: string;
  line: number;
  words: string[];
  /** Why the command is meant to fail, when it is. */
  fails?: string;
  /** Why the command runs in the background, when it does. */
  background?: string;
  /** For a ```json result block: the file's contents. words is empty. */
  result?: string;
  /**
   * For a `# agent: write <example> into <factory>` line: the example and
   * the factory, placeholders unfilled. words is empty.
   */
  write?: { example: string; factory: string };
}

/** Every swamp command in one markdown file, in order. */
export function commandsIn(file: string, markdown: string): SkillCommand[] {
  const out: SkillCommand[] = [];
  const lines = markdown.split("\n");
  let inSh = false;
  let fence = "";
  let fails: string | undefined;
  let background: string | undefined;
  let result: { line: number; lines: string[] } | undefined;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // CommonMark fences: up to three spaces of indent, so a block under a
    // list item is read too; a fence closes only on a bare fence of the same
    // character, at least as long.
    const open = line.match(/^ {0,3}(```+|~~~+)\s*(\S*)\s*(.*)$/);
    if (fence === "" && open !== null) {
      fence = open[1];
      inSh = open[2] === "sh";
      if (open[2] === "json" && open[3].trim() === "result") {
        result = { line: i + 1, lines: [] };
      }
      continue;
    }
    const close = line.match(/^ {0,3}(```+|~~~+)\s*$/);
    if (
      fence !== "" && close !== null && close[1][0] === fence[0] &&
      close[1].length >= fence.length
    ) {
      fence = "";
      inSh = false;
      fails = undefined;
      background = undefined;
      if (result !== undefined) {
        out.push({
          file,
          line: result.line,
          words: [],
          result: result.lines.join("\n") + "\n",
        });
        result = undefined;
      }
      continue;
    }
    if (result !== undefined) {
      result.lines.push(line);
      continue;
    }
    if (!inSh) continue;
    const trimmed = line.trim();
    const failing = trimmed.match(/^# fails: (.+)$/);
    if (failing !== null) {
      fails = failing[1];
      continue;
    }
    const backgrounded = trimmed.match(/^# background: (.+)$/);
    if (backgrounded !== null) {
      background = backgrounded[1];
      continue;
    }
    const write = trimmed.match(/^# agent: write (\S+) into (\S+)$/);
    if (write !== null) {
      out.push({
        file,
        line: i + 1,
        words: [],
        write: { example: write[1], factory: write[2] },
      });
      continue;
    }
    if (!trimmed.startsWith("swamp ")) continue;
    const start = i;
    let text = trimmed;
    while (text.endsWith("\\")) {
      text = text.slice(0, -1) + " " + (lines[++i] ?? "").trim();
    }
    let words: string[];
    try {
      words = splitWords(text);
    } catch (error) {
      throw new Error(
        `${file}:${start + 1}: ${
          error instanceof Error ? error.message : error
        }`,
      );
    }
    out.push({
      file,
      line: start + 1,
      words,
      ...(fails ? { fails } : {}),
      ...(background ? { background } : {}),
    });
    fails = undefined;
    background = undefined;
  }
  return out;
}

/** Every markdown file of the skill, relative to SKILL_DIR, sorted. */
export async function skillFiles(): Promise<string[]> {
  const found: string[] = [];
  const walk = async (dir: string, prefix: string) => {
    for await (const entry of Deno.readDir(dir)) {
      const rel = prefix + entry.name;
      if (entry.isDirectory) await walk(`${dir}/${entry.name}`, `${rel}/`);
      else if (entry.name.endsWith(".md")) found.push(rel);
    }
  };
  await walk(SKILL_DIR, "");
  return found.sort();
}

/** The extension's README, the page users and the registry read. */
export const README = fromFileUrl(new URL("../../README.md", import.meta.url));

/**
 * The instance names the README's commands use, so they read as a person
 * types them, and the placeholder the checker knows each by.
 */
export const README_NAMES: Readonly<Record<string, string>> = {
  board: "<board>",
  linear: "<linear>",
  studio: "<studio>",
  team: "<factory>",
};

/** Every swamp command in the README, its instance names as placeholders. */
export async function readmeCommands(): Promise<SkillCommand[]> {
  return commandsIn("README.md", await Deno.readTextFile(README)).map((c) => ({
    ...c,
    words: c.words.map((w) => README_NAMES[w] ?? w),
  }));
}

/**
 * Every swamp command in the skill, the instance names the worked example
 * uses (its built-in tracker `board`, its factory `team`) as placeholders.
 */
export async function skillCommands(): Promise<SkillCommand[]> {
  const out: SkillCommand[] = [];
  for (const file of await skillFiles()) {
    out.push(
      ...commandsIn(file, await Deno.readTextFile(`${SKILL_DIR}/${file}`))
        .map((c) => ({
          ...c,
          words: c.words.map((w) => README_NAMES[w] ?? w),
        })),
    );
  }
  return out;
}

// Values that stand in for placeholders when a command's inputs are checked
// against its method's schema.
const SAMPLE: Record<string, string> = {
  "<key>": "team-1",
  "<external-refs>": '{"builtin":"team-1","builtin.display":"team-1"}',
  "<era>": "00000000-0000-0000-0000-000000000000",
  "<factory>": "team",
  "<starter>": "starter",
  "<studio>": "studio",
  "<ticket>": "ABC-1",
  "<cycle>": "1",
  "<dispatch-id>": "1",
  "<subagent>": "1",
  "<tokens>": "1000",
  "<tool-uses>": "4",
  "<duration-ms>": "90000",
};

function sample(word: string): string {
  return word.replace(/<[a-z][a-z0-9-]*>/g, (p) => SAMPLE[p] ?? "x");
}

interface MethodLike {
  arguments: {
    shape: Record<string, unknown>;
    safeParse(v: unknown): { success: boolean; error?: unknown };
  };
}

/** Each tracker adapter's methods, by kind. */
export type TrackerMethods = Readonly<
  Record<TrackerKind, Readonly<Record<string, MethodLike>>>
>;

/** The tracker adapter models the skill's commands are checked against. */
export const TRACKER_MODELS: TrackerMethods = {
  "builtin": builtinTrackerModel.methods as Record<string, MethodLike>,
  "swamp-club": swampClubModel.methods as Record<string, MethodLike>,
  "linear": linearModel.methods as Record<string, MethodLike>,
};

/**
 * The placeholder a skill command uses for one adapter's instance, named as
 * the README names that instance. The swamp-club Lab tracker has none: it is
 * the swamp-club team's own, so the skill never shows a command for it, and
 * a command on <lab> is refused as it always was. A worked example that uses
 * one of these must give runExample a value for it.
 */
export const TRACKER_PLACEHOLDERS: Readonly<
  Record<TrackerKind, string | null>
> = {
  "builtin": "<board>",
  "swamp-club": null,
  "linear": "<linear>",
};

/** How a refusal names a tracker: its placeholder, or its kind. */
function trackerName(kind: TrackerKind): string {
  return TRACKER_PLACEHOLDERS[kind] ?? kind;
}

function checkInputs(
  method: MethodLike,
  rest: string[],
): string | null {
  const inputs: Record<string, string> = {};
  let fromFile = false;
  for (let i = 0; i < rest.length; i++) {
    const w = rest[i];
    if (w === "--input-file") {
      // The file's contents are not in the skill; only its use is checked.
      if (rest[++i] === undefined) return "--input-file needs a path";
      fromFile = true;
    } else if (w === "--input") {
      const kv = rest[++i];
      const eq = kv?.indexOf("=") ?? -1;
      if (eq < 1) return `--input needs key=value, got '${kv}'`;
      // An object schema drops unknown keys, so check the names first.
      if (!(kv.slice(0, eq) in method.arguments.shape)) {
        return `no input '${kv.slice(0, eq)}'`;
      }
      inputs[kv.slice(0, eq)] = sample(kv.slice(eq + 1));
    } else if (w === "--literal-inputs") {
      // Values are data: swamp evaluates nothing in them (swamp-club #4596).
    } else if (w === "--log") {
      // swamp prints a method's output without it; with it, twice.
      return "--log prints every method's output twice; leave it off";
    } else {
      return `unexpected word '${w}'`;
    }
  }
  if (fromFile) return null;
  const parsed = method.arguments.safeParse(inputs);
  return parsed.success ? null : `inputs do not fit: ${String(parsed.error)}`;
}

/** Inputs whose values are text a person, an agent or a ticket wrote. */
export const TEXT_INPUTS: readonly string[] = [
  "payload",
  "reason",
  "note",
  "title",
  "body",
];

/** Methods whose inputs are a payload, even from an input file. */
const PAYLOAD_METHODS: readonly string[] = [
  "record_artifact",
  "record_evidence",
  "record_checkpoint",
];

/**
 * A swamp behavior run that carries written text must pass --literal-inputs:
 * without it swamp evaluates a ${{ }} in the text, so a vault expression a
 * plan mentions reaches the method as the secret (swamp-club #4596). A
 * payload is never read with @, which --literal-inputs does not read. A
 * swamp workflow run is not checked: swamp already takes a workflow caller's
 * inputs as data, and workflow run has no such flag. Returns the problem, or
 * null.
 */
export function literalInputsProblem(words: string[]): string | null {
  if (words[0] !== "swamp" || words[1] !== "behavior" || words[2] !== "run") {
    return null;
  }
  const inputs = words.flatMap((w, i) =>
    words[i - 1] === "--input" ? [w.split(/[=:]/)[0]] : []
  );
  if (
    words.some((w, i) => words[i - 1] === "--input" && /^payload=@/.test(w))
  ) {
    return "a payload is never read with @: record a result file with " +
      "--literal-inputs --input-file <result-path>";
  }
  const carriesText = inputs.some((name) => TEXT_INPUTS.includes(name)) ||
    PAYLOAD_METHODS.includes(words[4]);
  return carriesText && !words.includes("--literal-inputs")
    ? "a write carrying text must pass --literal-inputs"
    : null;
}

/**
 * Check a command names a real method of the model it calls, with inputs
 * that fit its arguments schema, or is one of the few other commands the
 * skill shows. Returns the problem, or null.
 */
export function checkCommand(
  words: string[],
  trackers: TrackerMethods = TRACKER_MODELS,
): string | null {
  const [swamp, ...args] = words;
  if (swamp !== "swamp") return "not a swamp command";
  const is = (...prefix: string[]) => prefix.every((p, i) => args[i] === p);

  // Work-item methods, by direct type execution.
  if (is("behavior", "run", WORK_ITEM_TYPE)) {
    const [name, _key, ...rest] = args.slice(3);
    const method = (workItemModel.methods as Record<string, MethodLike>)[name];
    if (method === undefined) return `no work-item method '${name}'`;
    return checkInputs(method, rest);
  }
  // Tracker methods, by instance name: <tracker> stands for any tracker
  // adapter, so the method must be one every tracker has, with inputs every
  // tracker accepts. An adapter's own placeholder (TRACKER_PLACEHOLDERS)
  // stands for that adapter alone.
  const placeholder = args[2];
  const kinds = placeholder === "<tracker>"
    ? TRACKER_KINDS
    : TRACKER_KINDS.filter((k) => TRACKER_PLACEHOLDERS[k] === placeholder);
  if (is("behavior", "run") && kinds.length > 0) {
    const [name, ...rest] = args.slice(3);
    const lacking = kinds.filter((k) => !Object.hasOwn(trackers[k], name));
    if (lacking.length > 0) {
      return placeholder === "<tracker>"
        ? `no method '${name}' that every tracker has: ` +
          `${lacking.map(trackerName).join(" and ")} lack it`
        : `no ${placeholder} method '${name}'`;
    }
    for (const k of kinds) {
      const problem = checkInputs(trackers[k][name], rest);
      if (problem !== null) {
        return kinds.length > 1 ? `${trackerName(k)}: ${problem}` : problem;
      }
    }
    return null;
  }
  // A tracker written as a separate extension has two methods of its own.
  if (is("behavior", "run", "<their-tracker>")) {
    const name = args[3];
    return name === "describe" || name === "operate"
      ? null
      : `a tracker written as a separate extension has no method '${name}'`;
  }
  // Studio methods, by its placeholder.
  if (is("behavior", "run", "<studio>")) {
    const [name, ...rest] = args.slice(3);
    const method = (studioModel.methods as Record<string, MethodLike>)[name];
    if (method === undefined) return `no studio method '${name}'`;
    return checkInputs(method, rest);
  }
  // Factory methods, by instance name.
  if (is("behavior", "run")) {
    const [_factory, name, ...rest] = args.slice(2);
    const method = (factoryModel.methods as Record<string, MethodLike>)[name];
    if (method === undefined) return `no factory method '${name}'`;
    return checkInputs(method, rest);
  }
  if (is("behavior", "create")) {
    // A factory is created with only its tracker; the agent writes its
    // definition into the model file afterwards.
    if (args[2] === FACTORY_TYPE) {
      return args.length === 7 && args[4] === "--global-arg" &&
          /^tracker=\S+$/.test(args[5]) && args[6] === "--json"
        ? null
        : `behavior create must be: behavior create ${FACTORY_TYPE} <name> ` +
          "--global-arg tracker=<tracker> --json";
    }
    // The built-in tracker needs its prefix; Linear is set up in the model
    // file create prints.
    if (args[2] === BUILTIN_TRACKER_TYPE) {
      return args.length === 7 && args[4] === "--global-arg" &&
          /^prefix=\S+$/.test(args[5]) && args[6] === "--json"
        ? null
        : `behavior create must be: behavior create ${BUILTIN_TRACKER_TYPE} ` +
          "<name> --global-arg prefix=<prefix> --json";
    }
    // A publisher is created with only the tracker it publishes to; its
    // statuses are set in the model file afterwards.
    if (args[2] === PUBLISHER_TYPE) {
      return args.length === 7 && args[4] === "--global-arg" &&
          /^tracker=\S+$/.test(args[5]) && args[6] === "--json"
        ? null
        : `behavior create must be: behavior create ${PUBLISHER_TYPE} <name> ` +
          "--global-arg tracker=<their-tracker> --json";
    }
    // The studio has no arguments.
    if (args[2] === linearModel.type || args[2] === studioModel.type) {
      return args.length === 5 && args[4] === "--json"
        ? null
        : `behavior create must be: behavior create ${args[2]} <name> --json`;
    }
    return `no model type the skill creates: ${args[2]}`;
  }
  // A shipped tracker workflow: its name, and inputs it declares, with every
  // input it requires.
  if (is("workflow", "run")) {
    const kind = SHIPPED_WORKFLOWS.find((w) => w.name === args[2]);
    if (kind === undefined) return `no shipped workflow '${args[2]}'`;
    const given: string[] = [];
    const rest = args.slice(3);
    for (let i = 0; i < rest.length; i++) {
      if (rest[i] !== "--input") return `unexpected '${rest[i]}'`;
      const name = rest[++i]?.split("=")[0];
      if (name === undefined || name === "") return "an --input needs a value";
      if (!kind.inputs.some((input) => input.name === name)) {
        return `${args[2]} takes no input '${name}'`;
      }
      given.push(name);
    }
    const missing = kind.inputs.filter((input) =>
      input.required && !given.includes(input.name)
    ).map((input) => input.name);
    return missing.length === 0
      ? null
      : `${args[2]} needs ${missing.join(", ")}`;
  }
  if (is("behavior", "search")) {
    return args.length === 4 && args[3] === "--json"
      ? null
      : "behavior search takes a query and --json";
  }
  // Setting up a repo, as the README shows it. None of these is run by the
  // test, so each must have exactly the shape shown.
  if (is("init")) {
    return args.length === 1 ? null : "init takes nothing";
  }
  if (is("extension", "pull")) {
    return args.length === 3 && args[2] === "@swamp/stagecraft"
      ? null
      : "extension pull must be: extension pull @swamp/stagecraft";
  }
  if (is("vault", "create")) {
    return args.length === 4 && args[2] === "local_encryption"
      ? null
      : "vault create must be: vault create local_encryption <name>";
  }
  if (is("vault", "put")) {
    // The secret is never on the command line: put prompts for it.
    return args.length === 4
      ? null
      : "vault put must be: vault put <vault> <key>, which prompts for it";
  }
  if (is("extension", "source", "add")) {
    return args.length === 4 ? null : "extension source add takes one path";
  }
  // The studio as a swamp app (swamp-club #5272): approving stagecraft's
  // app, listing apps, and opening the dashboard.
  if (is("app", "approve")) {
    return args.length === 3 && args[2] === "@swamp/stagecraft-studio"
      ? null
      : "app approve must be: app approve @swamp/stagecraft-studio";
  }
  if (is("app", "list")) {
    return args.length === 2 || (args.length === 3 && args[2] === "--json")
      ? null
      : "app list takes only --json";
  }
  if (is("dashboard")) {
    return args.length === 1 ? null : "dashboard takes nothing";
  }
  if (is("data", "query")) {
    // One predicate naming the record, and its payload alone as one object.
    return args.length === 7 && args[3] === "--select" &&
        args[4] === "content" && args[5] === "--single" && args[6] === "--json"
      ? null
      : "data query takes a predicate, --select content, --single and --json";
  }
  return `not a command form the skill test knows: ${args.join(" ")}`;
}

/** What running one command of the example produced. */
export interface ExampleStep {
  command: SkillCommand;
  /** The words as run, placeholders filled. */
  ran: string[];
  code: number;
  output: string;
  /** For a background command: the 127.0.0.1 URL it logged. */
  url?: string;
}

interface RepoLike {
  swamp(
    args: string[],
    options?: { allowFailure?: boolean },
  ): Promise<{ code: number; output: string; stdout: string }>;
  /** Start swamp without waiting for it, for a background command. */
  spawn(args: string[]): Deno.ChildProcess;
  /** The latest version of each record an instance holds. */
  versions(instance: string): Promise<Record<string, number>>;
  /** A stored record's content, the latest version. */
  data(instance: string, name: string): Promise<Record<string, unknown>>;
  /** Write a definition and scenarios into a factory's model definition. */
  editFactory(
    name: string,
    definition: unknown,
    scenarios?: unknown[],
  ): Promise<void>;
}

/**
 * A tracker command as run: the instance, the method or shipped workflow's
 * kind (create, claim, ...), and its inputs. Either form: swamp behavior
 * run <tracker> <method> ..., or swamp workflow run @swamp/stagecraft/<kind>
 * --input tracker=<tracker> ...
 */
function trackerCall(
  ran: string[],
):
  | { instance: string; method: string; inputs: Record<string, string> }
  | undefined {
  const inputsFrom = (words: string[]) =>
    Object.fromEntries(
      words.flatMap((w, i) =>
        words[i - 1] === "--input" ? [w.split(/=(.*)/s).slice(0, 2)] : []
      ),
    ) as Record<string, string>;
  if (
    ran[0] === "behavior" && ran[1] === "run" && !ran[2]?.startsWith("@")
  ) {
    return {
      instance: ran[2],
      method: ran[3],
      inputs: inputsFrom(ran.slice(4)),
    };
  }
  if (ran[0] === "workflow" && ran[1] === "run") {
    const inputs = inputsFrom(ran.slice(3));
    // start-from-ticket claims, as claim does, then starts the key: the key
    // is read from the ticket index the same way.
    if (
      ran[2] === (startFromTicketWorkflow() as { name: string }).name &&
      inputs.tracker !== undefined
    ) {
      return { instance: inputs.tracker, method: "claim", inputs };
    }
    const kind = KINDS.find((k) => workflowName(k.kind) === ran[2]);
    if (kind === undefined || inputs.tracker === undefined) return undefined;
    return { instance: inputs.tracker, method: kind.kind, inputs };
  }
  return undefined;
}

/**
 * Run the example's commands in order, as written, filling <ticket> from the
 * ticket record a tracker's create writes, <key> and <external-refs> from the
 * ticket index record its claim writes, <era> from the first expectation
 * status prints, and
 * <stagecraft> with the extension's directory. An `# agent: write`
 * line writes a skill example into a factory, as the agent would. A command
 * runs with allowFailure only
 * when it is marked `# fails:`; a marked command that succeeds is an error.
 * A `# background:` command is started without waiting, is ready once it logs
 * a 127.0.0.1 URL, and is stopped with SIGINT when the run ends. onStep runs
 * after each command, while background commands are still running.
 */
export async function runExample(
  repo: RepoLike,
  commands: SkillCommand[],
  context: {
    extensionRoot: string;
    /** Fixed values for the placeholders the commands name, by placeholder. */
    values?: Record<string, string>;
  },
  onStep: (step: ExampleStep) => void | Promise<void> = () => {},
): Promise<ExampleStep[]> {
  const values: Record<string, string> = {
    ...context.values,
    "<stagecraft>": context.extensionRoot,
  };
  // Result files go to a fresh directory, named in the example as
  // <result-dir>, removed when the run ends.
  values["<result-dir>"] = await Deno.makeTempDir({ prefix: "gw-results-" });
  const background: Background[] = [];
  try {
    return await runCommands(repo, commands, values, onStep, background);
  } finally {
    await Promise.all(background.map((b) => b.stop()));
    await Deno.remove(values["<result-dir>"], { recursive: true });
  }
}

/** A command started in the background: how to stop it. */
interface Background {
  stop(): Promise<void>;
}

/**
 * Start a background command and wait, up to a bound, for the 127.0.0.1 URL
 * it logs. A command that exits first, or logs no URL in time, is an error
 * naming its line, with what it printed.
 */
async function startBackground(
  repo: RepoLike,
  command: SkillCommand,
  ran: string[],
  started: Background[],
): Promise<{ url: string; output: string }> {
  const child = repo.spawn(ran);
  let text = "";
  // A decoder per stream, so a character split across chunks of one is
  // never joined to the other's bytes.
  const drain = (stream: ReadableStream<Uint8Array>) =>
    (async () => {
      const decoder = new TextDecoder();
      for await (const chunk of stream) {
        text += decoder.decode(chunk, { stream: true });
      }
      text += decoder.decode();
    })();
  const drained = Promise.all([drain(child.stdout), drain(child.stderr)]);
  let exited = false;
  const status = child.status.then((s) => {
    exited = true;
    return s;
  });
  const kill = (signal: Deno.Signal) => {
    try {
      child.kill(signal);
    } catch {
      // Already gone, though `exited` has not caught up yet.
    }
  };
  started.push({
    stop: async () => {
      if (!exited) {
        kill("SIGINT");
        const timer = setTimeout(() => kill("SIGKILL"), 30_000);
        await status;
        clearTimeout(timer);
      }
      await drained.catch(() => {});
    },
  });
  const where = `${command.file}:${command.line}`;
  const deadline = Date.now() + 120_000;
  for (;;) {
    const url = text.match(/http:\/\/127\.0\.0\.1:\d+\//)?.[0];
    if (url !== undefined) return { url, output: text };
    if (exited) {
      await drained.catch(() => {});
      throw new Error(`${where}: exited before logging its URL:\n${text}`);
    }
    if (Date.now() > deadline) {
      // For the studio's serve, likely another serve of the same studio
      // holding its lock, as authoring.md says.
      throw new Error(
        `${where}: logged no URL in 120s (is another run holding its lock?):\n${text}`,
      );
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}

async function runCommands(
  repo: RepoLike,
  commands: SkillCommand[],
  values: Record<string, string>,
  onStep: (step: ExampleStep) => void | Promise<void>,
  background: Background[],
): Promise<ExampleStep[]> {
  const steps: ExampleStep[] = [];
  const fill = (command: SkillCommand, word: string) =>
    word.replace(/<[a-z][a-z0-9-]*>/g, (p) => {
      const v = values[p];
      if (v === undefined) {
        throw new Error(
          `${command.file}:${command.line}: ${p} has no value yet`,
        );
      }
      return v;
    });
  for (const command of commands) {
    if (command.write !== undefined) {
      // Standing in for the agent: the example's blocks, into the factory.
      const example = fill(command, command.write.example);
      const { definition, scenarios } = parseExample(
        await Deno.readTextFile(
          `${SKILL_DIR}/references/examples/${example}.yaml`,
        ),
      );
      await repo.editFactory(
        fill(command, command.write.factory),
        definition,
        scenarios,
      );
      continue;
    }
    if (command.result !== undefined) {
      // Standing in for the subagent: write its result file.
      const path = values["<result-path>"];
      if (path === undefined) {
        throw new Error(
          `${command.file}:${command.line}: a result block before any dispatch named a result file`,
        );
      }
      await Deno.writeTextFile(path, command.result);
      continue;
    }
    const ran = command.words.slice(1).map((w) => fill(command, w));
    if (command.background !== undefined) {
      const { url, output } = await startBackground(
        repo,
        command,
        ran,
        background,
      );
      const step = { command, ran, code: 0, output, url };
      steps.push(step);
      await onStep(step);
      continue;
    }
    // The harness adds the extension source when it makes the repo, so the
    // example's own `extension source add` may only find it there already.
    const addsSource = ran[0] === "extension" && ran[1] === "source" &&
      ran[2] === "add";
    // A tracker's tickets before its create, to find the one it files.
    const call = trackerCall(ran);
    const files = call?.method === "create";
    const before = files && call !== undefined
      ? new Set(Object.keys(await repo.versions(call.instance)))
      : new Set<string>();
    const result = await repo.swamp(ran, {
      allowFailure: command.fails !== undefined || addsSource,
    });
    if (
      addsSource && result.code !== 0 &&
      !result.output.includes("Extension source already exists")
    ) {
      throw new Error(`${command.file}:${command.line}: ${result.output}`);
    }
    if (command.fails !== undefined && result.code === 0) {
      throw new Error(
        `${command.file}:${command.line}: marked to fail (${command.fails}) but succeeded`,
      );
    }
    const step = { command, ran, code: result.code, output: result.output };
    steps.push(step);
    await onStep(step);

    // The ticket a tracker's create filed (`behavior run <tracker>
    // create`): the issue record that was not there before, rather than its
    // log line, whose format is swamp's to change.
    if (files && call !== undefined && result.code === 0) {
      const records = Object.keys(await repo.versions(call.instance))
        .filter((n) => n.startsWith("issue-") && !before.has(n));
      if (records.length !== 1) {
        throw new Error(
          `${command.file}:${command.line}: create filed ` +
            `${records.length} tickets, not one: ${records.join(", ")}`,
        );
      }
      values["<ticket>"] = records[0].slice("issue-".length);
    }
    // The key a tracker's claim reserved, and the ticket's ids, from its
    // ticket index record.
    if (result.code === 0 && call?.method === "claim") {
      const issue = call.inputs.issue;
      const index = issue === undefined
        ? null
        : await repo.data(call.instance, `ticket-${issue}`);
      if (typeof index?.key !== "string") {
        throw new Error(
          `${command.file}:${command.line}: claim recorded no key for ` +
            `'${issue}'`,
        );
      }
      values["<key>"] = index.key;
      values["<external-refs>"] = JSON.stringify({
        [String(index.tracker)]: index.issue,
        [`${index.tracker}.display`]: index.display,
      });
    }
    // The result file the latest dispatch named for its first subagent's
    // first product, read from the dispatch record rather than the log.
    if (
      result.code === 0 && ran[0] === "behavior" && ran[1] === "run" &&
      ran[2] === WORK_ITEM_TYPE && ran[3] === "dispatch"
    ) {
      const run = await repo.data(ran[4], "run") as {
        dispatches?: {
          subagentPrompts?: { resultPaths: Record<string, string> }[];
        }[];
      };
      const dispatches = run.dispatches ?? [];
      const paths = dispatches.at(-1)?.subagentPrompts?.[0]?.resultPaths;
      const path = paths === undefined ? undefined : Object.values(paths)[0];
      if (path !== undefined) values["<result-path>"] = path;
    }
    // The latest era status printed: a reset starts a new one.
    const era = result.output.match(/--input expectedEra=([0-9a-f-]+)/);
    if (era !== null) values["<era>"] = era[1];
  }
  return steps;
}
