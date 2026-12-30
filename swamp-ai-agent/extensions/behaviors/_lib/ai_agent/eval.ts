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
import type { PriceFrom } from "./conversation.ts";
import type { Settings } from "./config.ts";
import {
  type EvalCase,
  type Evals,
  EvalSettingsError,
  mockProblems,
} from "./eval_cases.ts";
import { check, CheckTime } from "./eval_checks.ts";
import { type CaseResult, type EvalReport, UNUSED } from "./eval_reports.ts";
import { runCases, type Stopped } from "./eval_run.ts";
import { microsOf } from "./budget.ts";
import { answerQuestion, type Ended } from "./question.ts";
import {
  askerOf,
  noteOf,
  NotReadyError,
  type ReadyAgent,
  type ReadyContext,
  usd,
  withReadyAgent,
} from "./ready.ts";
import { SAMPLING, type SamplingName, samplingOf } from "./sampling.ts";

/** swamp's own limit for the runs that one run may start */
const MAX_TOOL_RUNS = 100;
const CAN_IGNORE =
  "A server can ignore temperature, topP or seed without saying so.";

const NOT_RUN: Record<Stopped, string> = {
  time: "The eval ran out of time before this case could end",
  cost: "The eval could have passed its cost limit with this case",
  tool_calls:
    `The eval had run the agent's tools ${MAX_TOOL_RUNS} times, the most that one may`,
};

const tenths = (ms: number) => Math.round(ms / 100) / 10;

export interface EvalContext extends ReadyContext {
  readonly signal: AbortSignal;
}

/**
 * Asks the cases as whoever runs this, and checks the answers. All of it takes
 * no longer than one question may, as nobody else can use the agent meanwhile
 */
export async function evaluate(
  settings: Settings,
  { costUsd, cases }: Evals,
  context: EvalContext,
): Promise<EvalReport> {
  const { model, limits } = settings;
  const { askedBy } = askerOf(context);
  const isRouted = model.provider === "gateway" ||
    model.provider === "openai-compatible";
  const startedAt = new Date();
  const started = performance.now();
  const caseMs = limits.seconds * 1000;
  const endsAt = started + caseMs;
  let toolRuns = 0;
  let toolsSpent = false;
  let ran: CaseResult[] | undefined;
  let priceFrom: PriceFrom | undefined;
  const servers = new Set<string>();
  const unused = new Set<SamplingName>();
  let mayBeIgnored = false;
  const checkTime = new CheckTime();

  const outOfTime = AbortSignal.timeout(caseMs);

  const results = await withReadyAgent(
    settings,
    context,
    AbortSignal.any([context.signal, outOfTime]),
    async (agent) => {
      priceFrom = agent.priceFrom;
      const problems = mockProblems(
        cases,
        settings,
        agent.opened.tools.definitions.map(({ name }) => name),
      );
      // given back, as anything thrown in here is told only in the log
      if (problems.length > 0) return new EvalSettingsError(problems);
      ran = await runCases<EvalCase, CaseResult>({
        cases,
        costMicros: microsOf(costUsd),
        caseMicros: microsOf(limits.costUsd),
        endsAt,
        caseMs,
        now: () => performance.now(),
        halted: () =>
          context.signal.aborted
            ? "cancelled"
            : toolsSpent
            ? "tool_calls"
            : undefined,
        run: (one, late) =>
          runCase(agent, one, late).catch((error) => broken(one, error)),
        skipped: (one, why) => {
          log(one, "not run");
          return { ...asked(one), status: "not_run", reason: NOT_RUN[why] };
        },
      });
      return ran;
    },
  ).catch((error) => {
    if (!(error instanceof NotReadyError)) throw error;
    // the cases are paid for, so what is known of them is kept
    if (ran !== undefined) {
      context.logger.warn("The eval ended with an error: {error}", {
        error: error.why,
      });
      return ran;
    }
    if (outOfTime.aborted && !error.started) {
      throw new Error("The eval ran out of time before any case could start");
    }
    throw error;
  });
  if (context.signal.aborted) throw new Error("The eval was cancelled");
  if (results instanceof Error) throw results;

  const sampling = samplingOf(model);
  const having = (status: CaseResult["status"]) =>
    results.filter((one) => one.status === status).length;
  return {
    askedBy,
    startedAt: startedAt.toISOString(),
    provider: model.provider,
    model: model.id,
    ...(model.effort === undefined ? {} : { effort: model.effort }),
    ...(priceFrom === undefined ? {} : { priceFrom }),
    ...(servers.size === 0 ? {} : { servedBy: [...servers].join(", ") }),
    ...(sampling === undefined ? {} : { sampling }),
    ...(unused.size === 0
      ? {}
      : { samplingUnused: SAMPLING.filter((name) => unused.has(name)) }),
    ...(mayBeIgnored ? { samplingNote: CAN_IGNORE } : {}),
    passed: having("passed"),
    failed: having("failed"),
    notRun: having("not_run"),
    // in whole millionths, or the sum shows what floating point adds
    costUsd: results.reduce((sum, one) => sum + microsOf(one.costUsd), 0) /
      1_000_000,
    estimated: results.some((one) => one.estimated),
    seconds: tenths(performance.now() - started),
    cases: results,
  };

  /** the app reads these lines, to show how far an eval is */
  function log({ name }: EvalCase, status: string) {
    context.logger.info("Case {name}: {status}", { name, status });
  }

  /** one that failed in a way nobody foresaw, at the most it can have cost */
  function broken(one: EvalCase, error: unknown) {
    context.logger.warn("Case {name} ended with an error: {error}", {
      name: one.name,
      error: error instanceof Error ? error.message : String(error),
    });
    const most = priceFrom === "free" ? 0 : limits.costUsd;
    const result: CaseResult = {
      ...asked(one),
      status: "failed",
      reason: "This case ended with an error. The run's log says why",
      costUsd: most,
      estimated: true,
    };
    return { result, costMicros: microsOf(most) };
  }

  async function runCase(agent: ReadyAgent, one: EvalCase, late: boolean) {
    const { name, text, mocks } = one;
    const { logger } = context;
    const stop = new AbortController();
    const began = performance.now();
    const ended = await answerQuestion(agent.question({
      text,
      earlier: { turns: [] },
      startedAt: new Date(),
      signal: AbortSignal.any([context.signal, stop.signal]),
      limits: { ...limits, seconds: Math.max(0, endsAt - began) / 1000 },
      tools: agent.opened.toolsWith({
        mocks,
        mayRun: () => {
          if (toolRuns < MAX_TOOL_RUNS) {
            toolRuns++;
            return true;
          }
          toolsSpent = true;
          stop.abort();
          return false;
        },
      }),
      onModelCall: ({ costMicros }, estimated) =>
        logger.info("{name}: model call {cost}{estimated}", {
          name,
          cost: usd(costMicros),
          estimated: estimated ? ", the most it could have been" : "",
        }),
      onToolCall: (tool) => logger.info("{name}: tool {tool}", { name, tool }),
    }));
    const { spend, modelCalls, estimated, servedBy } = ended;
    ended.samplingUnused.forEach((name) => unused.add(name));
    // told by case, as another case may have gone without the same setting
    mayBeIgnored ||= isRouted &&
      samplingOf(model, new Set(ended.samplingUnused)) !== undefined;
    if (servedBy !== undefined) servers.add(servedBy);
    const used = {
      toolCalls: ended.toolCalls.map((call) => ({
        ...call,
        // one that was refused was not given its mock
        mocked: call.ok && Object.hasOwn(mocks, call.tool),
      })),
      modelCalls,
      inputTokens: spend.inputTokens + spend.cacheReadTokens +
        spend.cacheWriteTokens,
      outputTokens: spend.outputTokens,
      costUsd: spend.costMicros / 1_000_000,
      estimated,
      seconds: tenths(performance.now() - began),
    };
    const note = noteOf(
      agent.opened.missing,
      { turns: [] },
      ended,
    );
    const result: CaseResult = {
      ...asked(one),
      ...used,
      ...judged(one, ended, used, stop.signal.aborted, late),
      ...(note === undefined ? {} : { note }),
    };
    log(one, result.status.replace("_", " "));
    return { result, costMicros: spend.costMicros };
  }

  function judged(
    { assert }: EvalCase,
    { outcome }: Ended,
    used: Omit<CaseResult, "name" | "sent" | "status" | "checks">,
    outOfToolRuns: boolean,
    late: boolean,
  ): Pick<CaseResult, "status" | "checks"> & Partial<CaseResult> {
    if (outcome.status === "answered") {
      const { answer, output } = outcome;
      const checks = check(
        assert,
        {
          ...used,
          answer,
          output: output ?? null,
          tools: used.toolCalls.map(({ tool }) => tool),
        },
        () => context.createCelEnvironment(),
        checkTime,
      );
      return {
        status: checks.every(({ passed }) => passed) ? "passed" : "failed",
        checks,
        answer,
        ...(output === undefined ? {} : { output }),
      };
    }
    // the eval's own limits say nothing about the agent
    const stopped = outOfToolRuns
      ? "tool_calls"
      : late && outcome.status === "limit" && outcome.limit === "seconds"
      ? "time"
      : undefined;
    return {
      status: stopped === undefined ? "failed" : "not_run",
      checks: [],
      reason: stopped === undefined ? outcome.reason : NOT_RUN[stopped],
    };
  }
}

const asked = ({ name, text, mocks }: EvalCase) => ({
  ...UNUSED,
  name,
  sent: text,
  ...(Object.keys(mocks).length === 0 ? {} : { mocks }),
});

/**
 * What a run says when cases did not pass. It stays in the run's record, so it
 * has the cases' names and nothing of what was asked or answered
 */
export function shortfallOf({ cases }: EvalReport): string | undefined {
  const named = (status: CaseResult["status"], what: string) => {
    const names = cases.filter((one) => one.status === status)
      .map(({ name }) => name);
    return names.length === 0
      ? []
      : [`${names.length} ${what} (${names.join(", ")})`];
  };
  const parts = [
    ...named("failed", "failed"),
    ...named("not_run", "did not run"),
  ];
  return parts.length === 0
    ? undefined
    : `Of ${cases.length} cases, ${parts.join(" and ")}`;
}
