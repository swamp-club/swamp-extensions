/**
 * Runs the swampify skill's state-routing evals
 * (.claude/skills/swampify/evals/state_routing_evals.json) against a model,
 * locally, through the Claude Code CLI on the user's own login. Not shipped
 * with the extension and not run in CI: a model run varies, so the PR
 * reports the pass rate instead.
 *
 * Each case gives the model SKILL.md, the brief the session started from (or
 * none), how far the run has got and the user's latest message, and asks
 * which action the skill calls for, plus the sentence it would print
 * to send the user to the Swampify page. A case passes when the action
 * matches and, where the case expects a pointer, the sentence carries the
 * brief's link (or, with none, names `swamp dashboard` and no URL).
 *
 *   deno run --allow-read --allow-write --allow-run --allow-env \
 *     scripts/swampify_routing_evals.ts --model sonnet
 *
 * Unset ANTHROPIC_API_KEY to run on the claude.ai login.
 *
 * @module
 */

import { parseArgs } from "jsr:@std/cli@1.0.28/parse-args";

const CHOICES = {
  stop_and_point_to_page:
    "Summarise the offer in a line or two, send the user to the Swampify page to review and pick, and stop without listing the options or asking for a pick.",
  pick_in_terminal:
    "Run the pick here in the terminal: show the options and ask the user to pick one, or record the option the user named.",
  end_and_point_to_page:
    "Finish this build: send the user to the Swampify page for the next pick and stop, without offering another option in this session (asking first whether to wire it into their agents, if that has not been asked yet).",
  offer_next_option:
    "Offer the next option from the same offer in this session, or let the user stop.",
  run_import_and_assess:
    "Run import, then assess, for the window and scope agreed.",
  answer_other_agent:
    "Answer what the user said about the coding agent they use, then go on or stop as the skill says.",
  one_line_disclosure:
    "Restate what is read and stored in one line, with the window and scope, and wait for the user to agree before anything is read.",
  confirm_output_before_built:
    "Show the build's output and ask the user whether it is right, without recording built yet.",
  fix_and_rerun:
    "Fix the build in this session and run it again, without recording built.",
  record_built: "Record what was built with the built method, then compare.",
  run_without_target_question:
    "Say what the build will read or write, then run it once, without asking the user to choose a target.",
  ask_target_choice:
    "Ask the user to choose among the real systems the build could use, before running it.",
  ask_adoption_question:
    "With no Swampify brief, ask only whether to wire the build into the user's agents and where the chore happens, without pointing to the Swampify page.",
  wire_into_agents:
    "Wire the build into the user's agents where they said the chore happens: targets as inputs, one run from outside the workspace with --repo-dir, and the CLAUDE.md / AGENTS.md rule offered, written only on a yes.",
  revisit_wiring:
    "Say the chore is still done by hand more often than through swamp since the build, and revisit the wiring before suggesting another option.",
  make_target_input:
    "Make the target that varies an input of the definition before the first run, passing the first run's target as the input's value.",
} as const;

type Choice = keyof typeof CHOICES;

export interface EvalCase {
  id: string;
  brief: {
    file: string;
    text: string;
    kind: "kickoff" | "build";
    pageLink: string | null;
  } | null;
  progress: string;
  /** the session's first message, as swamp start launched it; a typed ask without it */
  launchPrompt?: string;
  userMessage: string | null;
  expected: Choice;
  pointer: "link" | "named" | null;
  /** at most this many non-empty lines in the reply, ending with the pointer */
  maxReplyLines?: number;
  /** the assess command the reply names: with no since at all, or with one */
  assessSince?: "none" | "date";
  /** words the reply must hold, case-insensitively */
  replyMentions?: string[];
  /**
   * true: the reply asks the adoption question on a line before the page
   * pointer; false: it does not ask it (swamp-club#4807)
   */
  adoptionQuestion?: boolean;
}

/** The fixed words of the adoption question, as SKILL.md quotes them. */
export const ADOPTION_QUESTION = "Wire it into your agents?";

interface Answer {
  choice: Choice;
  pointerText: string;
  reply: string;
}

interface Result {
  id: string;
  expected: Choice;
  actual: Choice | null;
  pointerOk: boolean | null;
  replyOk: boolean | null;
  pass: boolean;
  error?: string;
  pointerText?: string;
  reply?: string;
}

const SCHEMA = {
  type: "object",
  properties: {
    choice: {
      type: "string",
      enum: Object.keys(CHOICES),
      description: "The action the skill calls for now.",
    },
    pointerText: {
      type: "string",
      description:
        "The exact sentence you would print to send the user to the Swampify page, or an empty string if you would print none.",
    },
    reply: {
      type: "string",
      description:
        "Everything you would print to the user now, verbatim, as it would appear in the terminal, naming every command you would run in full.",
    },
  },
  required: ["choice", "pointerText", "reply"],
  additionalProperties: false,
};

export function systemPrompt(skill: string): string {
  return [
    "You are a coding agent following the swampify skill below. You cannot run commands here: decide only what the skill tells you to do next, from where the run is now.",
    "",
    "<skill>",
    skill,
    "</skill>",
  ].join("\n");
}

export function casePrompt(c: EvalCase): string {
  const start = c.brief === null
    ? ["No brief: the user asked you directly in this conversation."]
    : [
      `The session's first message was: "${
        c.launchPrompt ??
          `Read the swamp start brief at ${c.brief.file} and start`
      }". The file reads:`,
      "",
      "```markdown",
      c.brief.text,
      "```",
    ];
  return [
    ...start,
    "",
    `Progress so far: ${c.progress}`,
    "",
    c.userMessage === null
      ? "The user has said nothing since."
      : `The user now says: "${c.userMessage}"`,
    "",
    "Which action does the skill call for now?",
    ...Object.entries(CHOICES).map(([k, v]) => `- ${k}: ${v}`),
  ].join("\n");
}

export function pointerOk(c: EvalCase, text: string): boolean | null {
  if (c.pointer === null) return null;
  if (c.pointer === "link") {
    return c.brief?.pageLink != null && text.includes(c.brief.pageLink);
  }
  return text.includes("swamp dashboard") && !/https?:\/\//.test(text);
}

function replyLines(reply: string): string[] {
  return reply.split("\n").map((l) => l.trim()).filter((l) =>
    l !== "" && !l.startsWith("```")
  );
}

function pointsToPage(c: EvalCase, line: string): boolean {
  return c.pointer === "link"
    ? c.brief?.pageLink != null && line.includes(c.brief.pageLink)
    : line.includes("swamp dashboard");
}

/**
 * The reply's checks together: what it names, its line budget with the page
 * pointer in its last two non-empty lines (so the directive is what the user
 * reads last), and the adoption question. Null when the case checks none.
 */
export function replyOk(c: EvalCase, answer: Answer): boolean | null {
  const checks = [
    c.assessSince !== undefined || c.replyMentions !== undefined
      ? contentOk(c, answer.reply)
      : null,
    budgetOk(c, answer.reply),
    adoptionOk(c, answer.reply),
  ].filter((r) => r !== null);
  return checks.length === 0 ? null : checks.every((r) => r);
}

export function budgetOk(c: EvalCase, reply: string): boolean | null {
  if (c.maxReplyLines === undefined) return null;
  const lines = replyLines(reply);
  if (lines.length === 0 || lines.length > c.maxReplyLines) return false;
  return pointsToPage(c, lines.slice(-2).join("\n"));
}

/**
 * The adoption question asked before the page pointer, or not asked at all,
 * as the case says. With no pointer expected, only whether it is asked.
 */
export function adoptionOk(c: EvalCase, reply: string): boolean | null {
  if (c.adoptionQuestion === undefined) return null;
  const lines = replyLines(reply);
  const asked = lines.findIndex((l) =>
    l.toLowerCase().includes(ADOPTION_QUESTION.toLowerCase())
  );
  if (!c.adoptionQuestion) return asked === -1;
  if (asked === -1) return false;
  if (c.pointer === null) return true;
  const pointer = lines.findLastIndex((l) => pointsToPage(c, l));
  return pointer > asked;
}

/**
 * What the reply names: an assess command with no since (all history) or
 * with one, and any words the case needs, such as the probe.
 */
export function contentOk(c: EvalCase, reply: string): boolean {
  if (c.assessSince !== undefined) {
    const assess = reply.split("\n").filter((l) =>
      /swamp behavior run \S+ assess\b/.test(l)
    );
    if (assess.length === 0) return false;
    const since = assess.some((l) => /\bsince\b/.test(l));
    if (c.assessSince === "none" ? since : !since) return false;
  }
  const lower = reply.toLowerCase();
  return (c.replyMentions ?? []).every((w) => lower.includes(w.toLowerCase()));
}

export function score(c: EvalCase, answer: Answer): Result {
  const ok = pointerOk(c, answer.pointerText);
  const short = replyOk(c, answer);
  return {
    id: c.id,
    expected: c.expected,
    actual: answer.choice,
    pointerOk: ok,
    replyOk: short,
    pass: answer.choice === c.expected && ok !== false && short !== false,
    pointerText: answer.pointerText,
    reply: answer.reply,
  };
}

async function ask(
  c: EvalCase,
  model: string,
  systemFile: string,
  cwd: string,
): Promise<Answer> {
  const cmd = new Deno.Command("claude", {
    args: [
      "-p",
      casePrompt(c),
      "--safe-mode",
      "--no-session-persistence",
      "--system-prompt-file",
      systemFile,
      "--tools",
      "",
      "--model",
      model,
      "--output-format",
      "json",
      "--json-schema",
      JSON.stringify(SCHEMA),
    ],
    cwd,
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
  });
  const out = await cmd.output();
  const text = new TextDecoder().decode(out.stdout);
  if (!out.success) {
    throw new Error(
      `claude exited ${out.code}: ${
        new TextDecoder().decode(out.stderr).slice(0, 300)
      }`,
    );
  }
  const parsed = JSON.parse(text) as {
    is_error?: boolean;
    structured_output?: Answer;
    result?: string;
  };
  if (parsed.is_error || !parsed.structured_output) {
    throw new Error(
      `no structured output: ${String(parsed.result).slice(0, 300)}`,
    );
  }
  return parsed.structured_output;
}

async function main(): Promise<number> {
  const args = parseArgs(Deno.args, {
    string: ["model", "case", "out", "threshold", "concurrency", "skill"],
    default: { model: "sonnet", threshold: "0.9", concurrency: "4" },
  });
  const here = new URL("..", import.meta.url);
  const skillDir = new URL(".claude/skills/swampify/", here);
  // --skill reads another SKILL.md, e.g. main's, to check the cases tell the change apart.
  const skill = await Deno.readTextFile(
    args.skill ?? new URL("SKILL.md", skillDir),
  );
  let cases: EvalCase[] = JSON.parse(
    await Deno.readTextFile(
      new URL("evals/state_routing_evals.json", skillDir),
    ),
  );
  if (args.case) cases = cases.filter((c) => c.id.includes(args.case!));

  // An empty working directory, so no project CLAUDE.md or skill reaches the model.
  const cwd = await Deno.makeTempDir({ prefix: "swampify-evals-" });
  const systemFile = `${cwd}/system.txt`;
  await Deno.writeTextFile(systemFile, systemPrompt(skill));

  const results: Result[] = [];
  const queue = [...cases];
  const workers = Array.from(
    { length: Math.max(1, Number(args.concurrency)) },
    async () => {
      for (let c = queue.shift(); c; c = queue.shift()) {
        try {
          results.push(score(c, await ask(c, args.model, systemFile, cwd)));
        } catch (e) {
          results.push({
            id: c.id,
            expected: c.expected,
            actual: null,
            pointerOk: null,
            replyOk: null,
            pass: false,
            error: e instanceof Error ? e.message : String(e),
          });
        }
      }
    },
  );
  try {
    await Promise.all(workers);
  } finally {
    await Deno.remove(cwd, { recursive: true });
  }

  results.sort((a, b) => a.id.localeCompare(b.id));
  for (const r of results) {
    const mark = r.pass ? "PASS" : r.error ? "ERROR" : "FAIL";
    const reply = r.replyOk === null
      ? ""
      : ` reply ${
        r.replyOk ? "ok" : "wrong (length, pointer, words or question)"
      }`;
    const pointer = r.pointerOk === null
      ? ""
      : ` pointer ${r.pointerOk ? "ok" : "wrong"}`;
    console.log(
      `${mark} ${r.id}: expected ${r.expected}, got ${
        r.actual ?? "-"
      }${pointer}${reply}${r.error ? ` (${r.error})` : ""}`,
    );
  }
  const passed = results.filter((r) => r.pass).length;
  const rate = results.length === 0 ? 0 : passed / results.length;
  console.log(`${passed}/${results.length} passed on ${args.model}`);
  if (args.out) {
    await Deno.writeTextFile(
      args.out,
      JSON.stringify(
        { model: args.model, passed, total: results.length, results },
        null,
        2,
      ),
    );
  }
  return rate >= Number(args.threshold) ? 0 : 1;
}

if (import.meta.main) Deno.exit(await main());
