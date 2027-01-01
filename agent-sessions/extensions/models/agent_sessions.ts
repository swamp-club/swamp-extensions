import { z } from "npm:zod@4.6.7";
import {
  AGENT_SESSION_TYPE_TAG,
  AgentSessionRecordV2Schema,
} from "./_lib/contract/session_record.ts";
import { defaultProjectsDir } from "./_lib/claude_code/discover.ts";
import { defaultCodexDir } from "./_lib/codex/discover.ts";
import { expandHome, NoTranscriptsError } from "./_lib/sessions/place.ts";
import {
  type DataHandle,
  type ImportContext,
  ImportIndexSchema,
  importSessions,
} from "./_lib/importer.ts";
import { rescrubSessions } from "./_lib/rescrub.ts";
import { swampWhoami, type WhoamiResult } from "./_lib/whoami.ts";
import { installId, machineKey } from "./_lib/machine.ts";
import { assessSessions } from "./_lib/assess/assess.ts";
import { RegistryIndexSchema } from "./_lib/assess/registry.ts";
import {
  SWAMPIFY_CANDIDATES_TYPE_TAG,
  SWAMPIFY_COMPARISON_TYPE_TAG,
  SWAMPIFY_OFFER_TYPE_TAG,
  SwampifyCandidateSetV2Schema,
  SwampifyComparisonV3Schema,
  SwampifyOfferV1Schema,
} from "./_lib/contract/swampify.ts";
import {
  SWAMPIFY_OCCURRENCES_DATA_NAME,
  SwampifyOccurrencesV1Schema,
} from "./_lib/assess/occurrences.ts";
import {
  type CompareArgs,
  CompareArgsSchema,
  type CompareImporter,
  CompareImportFailure,
  compareOption,
} from "./_lib/swampify/compare.ts";
import {
  chooseRuns,
  runTokens,
  swampCommand,
  swampRuns,
} from "./_lib/swampify/swamp_runs.ts";
import {
  AgentSessionsProbeV1Schema,
  PROBE_TYPE_TAG,
} from "./_lib/probe/schema.ts";
import { builtInRoots, customRoot } from "./_lib/probe/roots.ts";
import { runProbe } from "./_lib/probe/run.ts";
import { type Identity, pathShape } from "./_lib/probe/shape.ts";
import {
  type BuiltArgs,
  BuiltArgsSchema,
  markBuilt,
  type OfferArgs,
  OfferArgsSchema,
  type PickArgs,
  PickArgsSchema,
  pickOption,
  writeOffer,
} from "./_lib/swampify/offer.ts";

/**
 * Import coding-agent sessions (Claude Code transcripts, swamp-club#4156, and
 * Codex rollouts, swamp-club#4158) as agent session records the dashboard's
 * agent sessions page reads, with every call labelled and findings per
 * session (swamp-club#4157).
 *
 * @module
 */

/**
 * The importer version records carry; a change re-imports every session.
 * `model.version` repeats it as a literal so the registry can catalog the
 * behavior type; a test keeps the two equal.
 */
export const VERSION = "2027.01.01.1";

/** Arguments of the import method. */
export const ImportArgsSchema = z.object({
  since: z.iso.date().or(z.iso.datetime()).optional().describe(
    "Only import sessions whose transcript, rollout or any subagent's changed on or after this date: YYYY-MM-DD (local midnight) or an ISO 8601 time. A session started earlier but active since is imported.",
  ),
  projectsDir: z.string().min(1).optional().describe(
    "Claude Code's transcript root. Defaults to CLAUDE_CONFIG_DIR/projects, else ~/.claude/projects.",
  ),
  codexDir: z.string().min(1).optional().describe(
    "Codex's rollout root. Defaults to CODEX_HOME/sessions, else ~/.codex/sessions.",
  ),
  worktreeGlobs: z.array(z.string().min(1)).default([])
    .describe(
      "Where your worktrees live, so a session whose worktree was removed can still be placed: globs such as ~/worktrees/*/<repo>, where <repo> is a repo's directory name. A match counts only when the session ran on one of that repo's branches. Empty by default: a removed worktree's sessions are skipped.",
    ),
  repos: z.array(z.string().min(1)).default([]).describe(
    "Other repos whose sessions to import too, as paths (~ and paths relative to this repo work). Their records land in this repo.",
  ),
  all: z.boolean().default(false).describe(
    "Import every session on this machine whose repo can be found, not just this repo's. Every project's commands and paths, personal and client repos included, land in this repo's data, readable by anyone who can read it. Use exclude for repos that must stay out.",
  ),
  exclude: z.array(z.string().min(1)).default([]).describe(
    "Repos to leave out, as paths or remote URLs. Excluding one clone leaves out every clone of its remote. Excluding this repo is an error.",
  ),
});

type ImportArgs = z.infer<typeof ImportArgsSchema>;

/** Arguments of the assess method: the same scope as import, so one scope serves both. */
export const AssessArgsSchema = ImportArgsSchema.extend({
  since: z.iso.date().or(z.iso.datetime()).optional().describe(
    "Assess sessions active on or after this date: YYYY-MM-DD (local midnight) or an ISO 8601 time. Leave it out to assess every session on disk (all history).",
  ),
  all: z.boolean().default(false).describe(
    "Assess every session on this machine, including those whose folder is gone or is not a git repo, not just this repo's. Nothing is written into those folders; the candidate set lands in this repo's data. Use exclude for paths that must stay out.",
  ),
});

type AssessArgs = z.infer<typeof AssessArgsSchema>;

/**
 * Reads `since`: a date alone is local midnight, as a person means "since
 * Monday"; a full ISO 8601 time is taken as written.
 */
export function sinceDate(since: string): Date {
  const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(since);
  return day
    ? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3]))
    : new Date(since);
}

/** Arguments of the probe method. */
export const ProbeArgsSchema = z.object({
  root: z.string().min(1).optional().describe(
    "Probe this folder (or one database file) instead of the built-in roots: another agent's history kept elsewhere. ~ works.",
  ),
  replace: z.boolean().default(false).describe(
    "Overwrite agent-sessions-probe-<agent>.md files already in the workspace. Off by default: the file there may hold your edits.",
  ),
});

type ProbeArgs = z.infer<typeof ProbeArgsSchema>;

/** The names that identify this machine's user, masked wherever the probe meets them. */
export function probeIdentity(
  env: { get(key: string): string | undefined },
  home: string | undefined,
  hostname: string | undefined,
): Identity {
  const names = new Set<string>();
  const homeName = home?.replaceAll("\\", "/").replace(/\/+$/, "").split("/")
    .at(-1);
  for (
    const n of [
      homeName,
      env.get("USER"),
      env.get("USERNAME"),
      env.get("LOGNAME"),
      hostname,
      hostname?.split(".")[0],
    ]
  ) {
    if (n && n.length >= 2) names.add(n);
  }
  return { ...(home ? { home } : {}), names: [...names] };
}

interface MethodContext extends ImportContext {
  readonly repoDir: string;
  readonly definition?: { readonly name: string };
  queryData?(predicate: string, select?: string): Promise<unknown[]>;
}

/**
 * Where import reads transcripts and this machine's key for them, as import
 * and compare both resolve them: the arguments, else the defaults.
 */
async function importRoots(
  args: { projectsDir?: string; codexDir?: string },
): Promise<{
  home: string | undefined;
  projectsDir: string;
  codexDir: string | undefined;
  machine: string;
}> {
  const home = Deno.env.get("HOME") ?? Deno.env.get("USERPROFILE");
  const projectsDir = args.projectsDir ?? defaultProjectsDir(Deno.env, home);
  if (!projectsDir) {
    throw new Error(
      "Cannot find Claude Code's transcripts: no HOME or CLAUDE_CONFIG_DIR. Pass projectsDir.",
    );
  }
  const codexDir = args.codexDir ?? defaultCodexDir(Deno.env, home);
  // Machines sharing a datastore each keep their own index.
  const machine = await machineKey(
    await installId(Deno.env),
    projectsDir,
    codexDir,
  );
  return { home, projectsDir, codexDir, machine };
}

/**
 * The import context compare hands import, keeping every write as it happens
 * so a failure partway still hands compare what was written
 * (swamp-club#6095). Built field by field, as spreading a host context can
 * drop its methods.
 */
export function recordingWrites(
  ctx: ImportContext,
): { recording: ImportContext; written: DataHandle[] } {
  const written: DataHandle[] = [];
  const recording: ImportContext = {
    logger: ctx.logger,
    readResource: (name) => ctx.readResource(name),
    writeResource: async (spec, name, data, overrides) => {
      const handle = await ctx.writeResource(spec, name, data, overrides);
      written.push(handle);
      return handle;
    },
    // without it, import keeps stale child ids instead of deleting them;
    // a name it deletes is no longer something it wrote
    ...(ctx.deleteResource
      ? {
        deleteResource: async (name: string) => {
          await ctx.deleteResource!(name);
          for (let i = written.length - 1; i >= 0; i--) {
            if (written[i].name === name) written.splice(i, 1);
          }
        },
      }
      : {}),
  };
  return { recording, written };
}

/**
 * The import compare runs when no record holds the build yet
 * (swamp-club#6086): the same importer as import, from the transcript roots
 * and worktree globs compare was given (else import's defaults), in the scope
 * compare gives.
 */
export function compareImporter(
  ctx: ImportContext & { readonly repoDir: string },
  roots: {
    projectsDir?: string;
    codexDir?: string;
    worktreeGlobs?: readonly string[];
  } = {},
  whoami: () => Promise<WhoamiResult> = () => swampWhoami(),
): CompareImporter {
  return async (scope, since) => {
    const { recording, written } = recordingWrites(ctx);
    try {
      const { home, projectsDir, codexDir, machine } = await importRoots(roots);
      const { dataHandles } = await importSessions(recording, {
        repoDir: ctx.repoDir,
        projectsDir,
        ...(codexDir ? { codexDir } : {}),
        repos: scope.repos,
        all: scope.all,
        exclude: scope.exclude,
        worktreeGlobs: (roots.worktreeGlobs ?? []).map((g) =>
          expandHome(g, home)
        ),
        since,
        ...(home ? { home } : {}),
        machine,
        importerVersion: VERSION,
        whoami,
      });
      return dataHandles;
    } catch (error) {
      throw new CompareImportFailure(
        error instanceof Error ? error.message : String(error),
        written,
        { cause: error },
      );
    }
  };
}

/** Agent sessions model: imports coding-agent sessions as repo data. */
export const model = {
  type: "@swamp/agent-sessions",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.31.1",
      description:
        "Import sessions by repo identity: repos, all and exclude arguments, a repo tag (no global arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.31.2",
      description:
        "Label every call swamp, bypass or neutral and write findings; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.02.1",
      description:
        "Import Codex sessions too, with an optional codexDir argument; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.03.1",
      description:
        "Quoted free text in a command line (commit messages, PR bodies, inline scripts, echo) keeps only its length; worktreeGlobs defaults to empty; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.10.1",
      description:
        "Add the assess method, which mines transcripts into a Swampify candidate set; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.11.1",
      description:
        "Swampify follows core's contract: assess writes candidate set v2, and offer, pick and built write the Swampify offer; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.13.1",
      description:
        "Add the compare method, which writes a Swampify comparison per built option; assess also writes per-occurrence figures for it; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.14.1",
      description:
        "Read transcripts line by line, so ones over 512 MB are read, and follow symlinks in projectsDir and codexDir; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.14.2",
      description:
        "Add the probe method, which describes another agent's history for private sharing; assess with no since reads all history on disk instead of 30 days; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.14.3",
      description:
        "compare writes comparison v3: the model tokens of a run's agent-runner steps, the latest successful run beside the first, build cost across later fixing sessions, and occurrences with no calls reported apart; a prompt unit's chore time counts overlapping calls once; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.25.1",
      description:
        "Mask emails in every shape a call can hold: domains starting with a digit, non-ASCII addresses, escaped or URL-encoded at signs, quoted local parts and logins at a bracketed IP; every session is imported again once, rewriting records that held one (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.25.2",
      description:
        "Import also applies the current redaction to stored session records it cannot import again, such as those whose transcripts are gone, once per redaction change; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.1",
      description:
        "compare imports the sessions since the pick when no record holds the build yet, so it works right after built; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
      description:
        "The comparison resource declares comparison v3, which compare writes, so swamp no longer warns that its data does not match the schema; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.3",
      description:
        "compare uses what an import that failed partway wrote, and an unreadable candidate set is a refusal saying to run assess again; every session is imported again once (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Redaction masks more token shapes, secrets given by position and one-time codes in URLs, in labels too; every session is imported again once and stored records are redacted again (no arguments to change)",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],

  resources: {
    session: {
      description:
        "One coding-agent session or subagent: its turns and tool calls, never its prompts or replies (agent session record v2)",
      schema: AgentSessionRecordV2Schema,
      lifetime: "infinite" as const,
      garbageCollection: 1,
      tags: { type: AGENT_SESSION_TYPE_TAG },
    },
    swampifyCandidates: {
      description:
        "The repeated chores worth automating, ranked, with counts, per-occurrence costs and short redacted excerpts (Swampify candidate set v2)",
      schema: SwampifyCandidateSetV2Schema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
      tags: { type: SWAMPIFY_CANDIDATES_TYPE_TAG },
    },
    swampifyOffer: {
      description:
        "What the user's agent offered from the candidate set: one to five options in its own words, the candidates it set aside and why, and the user's pick and what it became (Swampify offer v1)",
      schema: SwampifyOfferV1Schema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
      tags: { type: SWAMPIFY_OFFER_TYPE_TAG },
    },
    swampifyComparison: {
      description:
        "One built Swampify option measured: the build cost, what the chore cost raw before (the chore's own calls up to whole turns), the first swamp run, occurrences by hand and through swamp since, and the break-even (Swampify comparison v3)",
      schema: SwampifyComparisonV3Schema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
      tags: { type: SWAMPIFY_COMPARISON_TYPE_TAG },
    },
    swampifyOccurrences: {
      description:
        "Each occurrence of the candidates assess found, and of the offer's options' candidates: when, which session, its turns, and the chore's and the whole turns' cost. Numbers and ids only, for compare",
      schema: SwampifyOccurrencesV1Schema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
      tags: { type: SWAMPIFY_OCCURRENCES_DATA_NAME },
    },
    probe: {
      description:
        "What probe found under one root of another agent's history: layout, formats, key paths, value shapes, versions and redacted samples cut to 60 characters (agent-sessions probe v1)",
      schema: AgentSessionsProbeV1Schema,
      lifetime: "infinite" as const,
      garbageCollection: 5,
      tags: { type: PROBE_TYPE_TAG },
    },
    registryIndex: {
      description:
        "The registry's public extension names, cached for a day, for matching covered CLIs",
      schema: RegistryIndexSchema,
      lifetime: "infinite" as const,
      garbageCollection: 1,
    },
    importIndex: {
      description:
        "Size and mtime of each transcript imported on one machine from one set of transcript roots, so unchanged sessions are skipped; named import-index-<hash of swamp's install id and the roots>",
      schema: ImportIndexSchema,
      lifetime: "infinite" as const,
      garbageCollection: 1,
    },
  },

  methods: {
    import: {
      description:
        "Import this repo's Claude Code and Codex sessions, its worktrees' and their subagents' as agent session records, and those of other repos named in repos, or every repo with all. Must run on the machine that holds the transcripts.",
      arguments: ImportArgsSchema,
      execute: async (args: ImportArgs, ctx: MethodContext) => {
        const { home, projectsDir, codexDir, machine } = await importRoots(
          args,
        );
        // With no transcript root at all the stored records are still
        // redacted: a machine whose transcripts are all gone is the case
        // swamp-club#5069 is about. If that rewrote any, the run succeeds with
        // a warning, so its writes belong to a successful run; otherwise it
        // fails saying so, as before.
        let dataHandles: DataHandle[] = [];
        let noTranscripts: NoTranscriptsError | undefined;
        try {
          ({ dataHandles } = await importSessions(ctx, {
            repoDir: ctx.repoDir,
            projectsDir,
            ...(codexDir ? { codexDir } : {}),
            repos: args.repos,
            all: args.all,
            exclude: args.exclude,
            worktreeGlobs: args.worktreeGlobs.map((g) => expandHome(g, home)),
            ...(args.since ? { since: sinceDate(args.since) } : {}),
            ...(home ? { home } : {}),
            machine,
            importerVersion: VERSION,
            whoami: () => swampWhoami(),
          }));
        } catch (error) {
          if (!(error instanceof NoTranscriptsError)) throw error;
          noTranscripts = error;
        }
        // Stored records import cannot rewrite from a transcript get the
        // current redaction too (swamp-club#5069).
        const queryData = ctx.queryData;
        const behaviorName = ctx.definition?.name;
        if (!queryData || !behaviorName) {
          ctx.logger.warn(
            "This host offers no data queries, so stored session records were not checked against the current redaction. Run import locally to do it.",
          );
        } else {
          const scrub = await rescrubSessions(
            {
              logger: ctx.logger,
              writeResource: (spec, name, data, overrides) =>
                ctx.writeResource(spec, name, data, overrides),
              readResource: (name) => ctx.readResource(name),
              queryData: (predicate, select) => queryData(predicate, select),
            },
            behaviorName,
            // As import redacts: no cwd (stored paths are already relative),
            // home and both transcript roots.
            {
              cwd: "",
              logDirs: [projectsDir, ...(codexDir ? [codexDir] : [])],
              ...(home ? { home } : {}),
            },
            // What this run just imported is already current.
            new Set(dataHandles.map((h) => h.name)),
          );
          dataHandles = [...dataHandles, ...scrub.dataHandles];
          if (noTranscripts && scrub.rewritten > 0) {
            ctx.logger.warn(
              `${noTranscripts.message} Stored session records were still redacted again.`,
            );
            return { dataHandles };
          }
        }
        if (noTranscripts) throw noTranscripts;
        return { dataHandles };
      },
    },
    assess: {
      description:
        "Read Claude Code transcripts and Codex rollouts in a window (default: all history on disk) and scope, prompts and replies included, and write one swampify-candidates item: the repeated chores worth automating, ranked, with counts, per-occurrence costs and short redacted excerpts. No model is called; the only network call fetches the registry's public extension list. Must run on the machine that holds the transcripts.",
      arguments: AssessArgsSchema,
      execute: async (args: AssessArgs, ctx: MethodContext) => {
        const home = Deno.env.get("HOME") ?? Deno.env.get("USERPROFILE");
        const projectsDir = args.projectsDir ??
          defaultProjectsDir(Deno.env, home);
        if (!projectsDir) {
          throw new Error(
            "Cannot find Claude Code's transcripts: no HOME or CLAUDE_CONFIG_DIR. Pass projectsDir.",
          );
        }
        const codexDir = args.codexDir ?? defaultCodexDir(Deno.env, home);
        const { dataHandles } = await assessSessions(ctx, {
          repoDir: ctx.repoDir,
          projectsDir,
          ...(codexDir ? { codexDir } : {}),
          repos: args.repos,
          all: args.all,
          exclude: args.exclude,
          worktreeGlobs: args.worktreeGlobs.map((g) => expandHome(g, home)),
          ...(args.since ? { since: sinceDate(args.since) } : {}),
          ...(home ? { home } : {}),
          importerVersion: VERSION,
          now: new Date(),
          registryUrl: Deno.env.get("SWAMP_CLUB_URL") ?? undefined,
          fetcher: (url, init) => fetch(url, init),
        });
        return { dataHandles };
      },
    },
    probe: {
      description:
        "Describe another coding agent's history (pi, Amp, Windsurf, Devin, or any folder named with root) without its content, so the swamp team can add support: for each root found, write an agent-sessions-probe-<agent> item and agent-sessions-probe-<agent>.md in the workspace root with the layout, formats, key paths, value shapes, versions and redacted samples cut to 60 characters. Reads only; calls no model and sends nothing anywhere. Must run on the machine that holds the history.",
      arguments: ProbeArgsSchema,
      execute: async (args: ProbeArgs, ctx: MethodContext) => {
        const home = Deno.env.get("HOME") ?? Deno.env.get("USERPROFILE");
        let hostname: string | undefined;
        try {
          hostname = Deno.hostname();
        } catch {
          // No --allow-sys: the login names still mask.
        }
        const identity = probeIdentity(Deno.env, home, hostname);
        const roots = args.root
          ? [
            customRoot(
              expandHome(args.root, home),
              pathShape(expandHome(args.root, home), identity),
            ),
          ]
          : builtInRoots(Deno.env, home);
        const { dataHandles } = await runProbe(ctx, {
          roots,
          identity,
          repoDir: ctx.repoDir,
          replace: args.replace,
          now: new Date(),
          probeVersion: VERSION,
        });
        return { dataHandles };
      },
    },
    offer: {
      description:
        "Write the Swampify offer from the latest candidate set on this behavior: one to five options the user's agent made of the candidates it read, and those it set aside. Refuses candidate ids the set does not hold.",
      arguments: OfferArgsSchema,
      execute: async (args: OfferArgs, ctx: MethodContext) => {
        const { dataHandles } = await writeOffer(ctx, args, {
          now: new Date(),
          writerVersion: VERSION,
        });
        return { dataHandles };
      },
    },
    pick: {
      description:
        "Record which option of the Swampify offer the user picked, or decline=true when they picked none.",
      arguments: PickArgsSchema,
      execute: async (args: PickArgs, ctx: MethodContext) => {
        const { dataHandles } = await pickOption(ctx, args, {
          now: new Date(),
          writerVersion: VERSION,
        });
        return { dataHandles };
      },
    },
    built: {
      description:
        "Record the behavior or workflow the picked option became, once it has been built and run.",
      arguments: BuiltArgsSchema,
      execute: async (args: BuiltArgs, ctx: MethodContext) => {
        const { dataHandles } = await markBuilt(ctx, args, {
          now: new Date(),
          writerVersion: VERSION,
        });
        return { dataHandles };
      },
    },
    compare: {
      description:
        "Measure a built Swampify option, raw against swamp, and write swampify-comparison-<option id>: the build cost (the build session and later sessions that fixed the target), past occurrences as ranges, the first swamp run and the latest successful one with their agent-runner steps' model tokens, occurrences by hand and through swamp since the build, and the break-even. Reads records; when none holds the build yet, it first imports the sessions since the pick in the candidate set's scope. Run import and assess first so the forward figures are current; must run where the transcripts and swamp's run records are.",
      arguments: CompareArgsSchema,
      execute: async (args: CompareArgs, ctx: MethodContext) => {
        const queryData = ctx.queryData;
        const behaviorName = ctx.definition?.name;
        if (!queryData || !behaviorName) {
          throw new Error(
            "compare needs swamp's data queries, which this host does not offer. Run it locally.",
          );
        }
        const swamp = swampCommand();
        const { dataHandles } = await compareOption(
          {
            logger: ctx.logger,
            writeResource: (spec, name, data, overrides) =>
              ctx.writeResource(spec, name, data, overrides),
            readResource: (name) => ctx.readResource(name),
            queryData: (predicate, select) => queryData(predicate, select),
            behaviorName,
          },
          args,
          {
            now: new Date(),
            writerVersion: VERSION,
            // compare run before the build session is imported
            // (swamp-club#6086)
            importSessions: compareImporter(ctx, {
              ...(args.projectsDir ? { projectsDir: args.projectsDir } : {}),
              ...(args.codexDir ? { codexDir: args.codexDir } : {}),
              ...(args.worktreeGlobs
                ? { worktreeGlobs: args.worktreeGlobs }
                : {}),
            }),
            runs: async (target, since) => {
              const chosen = chooseRuns(
                await swampRuns(target, ctx.repoDir, swamp, since),
              );
              if (chosen === undefined) return undefined;
              const measure = async (run: typeof chosen.first) => ({
                ...run,
                ...await runTokens(target, run, ctx.repoDir, swamp, queryData),
              });
              return {
                first: await measure(chosen.first),
                ...(chosen.latest
                  ? { latest: await measure(chosen.latest) }
                  : {}),
              };
            },
          },
        );
        return { dataHandles };
      },
    },
  },
};
