import { execGit } from "./runner.ts";
import { Attr, getTracer } from "./tracing.ts";
import { SpanStatusCode } from "npm:@opentelemetry/api@1.9.0";
import {
  GlobalArgsSchema,
  SelectedCommitResultSchema,
  SelectionSnapshotSchema,
} from "./schemas.ts";
import {
  assertNoOperationInProgress,
  canonicalScopeDigest,
  git,
  inScope,
  isZeroOid,
  readBaseline,
  readRepoFacts,
  readSelection,
  readTreeScope,
} from "./selection.ts";
import {
  absolutePath,
  canonicalPath,
  currentDir,
  isWindows,
  isWithin,
  pathKey,
  realPathOrSelf,
  samePath,
  windowsFileUrlPath,
} from "./paths.ts";
import type {
  AmendArgs,
  BranchArgs,
  CherryPickArgs,
  CloneArgs,
  CommitArgs,
  CommitSelectedArgs,
  ConfigArgs,
  DiffArgs,
  EnsureCheckoutArgs,
  EnsureWorktreeArgs,
  FetchArgs,
  GlobalArgs,
  InspectSelectedArgs,
  IsAncestorArgs,
  LogArgs,
  PullArgs,
  PushArgs,
  RemoteRefArgs,
  RemoveWorktreeArgs,
  SelectedCommitResult,
  SelectionSnapshot,
  StatusArgs,
  UpstreamStateArgs,
  VerifySelectedArgs,
  VerifyWorktreeArgs,
  WorktreeDiffArgs,
} from "./schemas.ts";
import type { DataHandle, GitContext } from "./types.ts";

function resolveGlobalArgs(raw: Record<string, unknown>): GlobalArgs {
  return GlobalArgsSchema.parse(raw);
}

function scrubCredentials(text: string): string {
  return text.replace(/([a-z][a-z0-9+.-]*:\/\/)[^@/\s]*@/gi, "$1***@");
}

/**
 * The error to rethrow: unchanged unless its message carries credentials — a
 * URL parse error repeats its input — in which case a scrubbed copy.
 */
function scrubError(error: unknown): unknown {
  if (!(error instanceof Error)) return error;
  const message = scrubCredentials(error.message);
  return message === error.message ? error : new Error(message);
}

// ---------------------------------------------------------------------------
// clone
// ---------------------------------------------------------------------------

export async function runClone(
  args: CloneArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.clone", async (span) => {
    try {
      const argv = ["clone"];

      if (args.depth !== undefined && args.depth > 0) {
        argv.push("--depth", String(args.depth));
      }
      if (args.branch) {
        argv.push("--branch", args.branch);
      }

      let url = args.url;
      if (args.token) {
        if (!url.startsWith("https://")) {
          throw new Error(
            "token authentication requires an https:// URL",
          );
        }
        const parsed = new URL(url);
        parsed.username = "x-access-token";
        parsed.password = args.token;
        url = parsed.toString();
      }
      argv.push("--", url);

      if (args.path) {
        argv.push(args.path);
      }

      const result = await execGit(argv, { signal: ctx.signal });
      if (result.exitCode !== 0) {
        throw new Error(
          `git clone failed (exit ${result.exitCode}): ${
            scrubCredentials(result.stderr)
          }`,
        );
      }

      const clonedPath = args.path ||
        args.url.split("/").pop()?.replace(/\.git$/, "") || "repo";

      span.setAttribute(Attr.METHOD, "clone");
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(`cloned ${scrubCredentials(args.url)} to ${clonedPath}`);

      const safeUrl = scrubCredentials(args.url);
      const handle = await ctx.writeResource("cloneResult", "clone", {
        path: clonedPath,
        url: safeUrl,
        ...(args.depth !== undefined ? { depth: args.depth } : {}),
        ...(args.branch ? { branch: args.branch } : {}),
      }, {
        tags: { method: "clone", url: safeUrl },
      });

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: scrubCredentials(
          error instanceof Error ? error.message : String(error),
        ),
      });
      throw scrubError(error);
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// ensure_checkout
// ---------------------------------------------------------------------------

/** Where a repository lives, independent of how its URL is spelled. */
export interface RemoteIdentity {
  host: string;
  path: string;
}

/** Percent-decodes a URL path, keeping it as-is when an escape is malformed. */
function decodePath(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

/**
 * Reduce a remote URL to host + repository path so the different spellings of
 * one repository compare equal: https (with or without userinfo and port),
 * ssh://, scp-style `user@host:owner/name`, file://, and plain local paths.
 * Relative local paths resolve against `base`. The port is deliberately not
 * part of the identity — `ssh://git@host:22/o/r` and `git@host:o/r` are the
 * same repository.
 */
export function normaliseRemote(url: string, base: string): RemoteIdentity {
  const trimmed = url.trim();
  let host = "";
  let path: string;

  const scheme = /^([a-z][a-z0-9+.-]*):\/\//i.exec(trimmed);
  // git for Windows reads C:/repo as a local path, not host C. A
  // drive-relative C:repo is ambiguous to git too and stays scp-style.
  const drive = isWindows() && /^[a-z]:[\\/]/i.test(trimmed);
  const scp = drive ? null : /^(?:[^@/]+@)?([^:/]+):(.+)$/.exec(trimmed);
  if (scheme) {
    const parsed = new URL(trimmed);
    if (scheme[1].toLowerCase() === "file") {
      path = realPathOrSelf(
        isWindows() ? windowsFileUrlPath(trimmed) : decodePath(parsed.pathname),
      );
    } else {
      host = parsed.hostname.toLowerCase();
      path = decodePath(parsed.pathname);
    }
  } else if (scp) {
    host = scp[1].toLowerCase();
    path = scp[2];
  } else {
    path = realPathOrSelf(absolutePath(trimmed, base));
  }
  // A Windows local path compares as the filesystem does: either separator,
  // any case.
  if (!host && isWindows()) path = pathKey(path).replaceAll("\\", "/");

  path = path.replace(/\/+$/, "").replace(/^\/+/, "");
  // Hosted forges treat owner/name case-insensitively and serve name and
  // name.git as one repository. A local filesystem does neither, so local
  // paths compare exactly — this check is what stops reset running against
  // the wrong checkout.
  if (host) path = path.replace(/\.git$/, "").toLowerCase();
  return { host, path };
}

function sameRemote(a: RemoteIdentity, b: RemoteIdentity): boolean {
  return a.host === b.host && a.path === b.path;
}

/**
 * Environment that hands git an Authorization header for `url`'s origin only,
 * via GIT_CONFIG_COUNT/KEY/VALUE. The token never reaches argv (visible in the
 * process table) or .git/config, so a rotated token works on every re-run.
 * Entries are appended after any GIT_CONFIG_* the operator already exported.
 */
function tokenEnv(url: string, token: string): Record<string, string> {
  const parsed = new URL(url);
  const existing = Number.parseInt(Deno.env.get("GIT_CONFIG_COUNT") ?? "", 10);
  const index = Number.isInteger(existing) && existing > 0 ? existing : 0;
  const origin = `${parsed.protocol}//${parsed.host}/`;
  return {
    GIT_CONFIG_COUNT: String(index + 1),
    [`GIT_CONFIG_KEY_${index}`]: `http.${origin}.extraHeader`,
    [`GIT_CONFIG_VALUE_${index}`]: `Authorization: Basic ${
      btoa(`x-access-token:${token}`)
    }`,
  };
}

/** Returns `url` without userinfo when it is an http(s) URL carrying any. */
function withoutUserinfo(url: string): string | undefined {
  if (!/^https?:\/\//i.test(url)) return undefined;
  const parsed = new URL(url);
  if (!parsed.username && !parsed.password) return undefined;
  parsed.username = "";
  parsed.password = "";
  return parsed.toString();
}

type PathState = "absent" | "empty" | "file" | "dangling" | "populated";

async function inspectPath(path: string): Promise<PathState> {
  let info: Deno.FileInfo;
  try {
    // lstat so a symlink whose target is gone is not mistaken for "absent".
    info = await Deno.lstat(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) return "absent";
    throw error;
  }
  if (info.isSymlink) {
    try {
      info = await Deno.stat(path);
    } catch (error) {
      if (error instanceof Deno.errors.NotFound) return "dangling";
      throw error;
    }
  }
  if (!info.isDirectory) return "file";
  for await (const _ of Deno.readDir(path)) return "populated";
  return "empty";
}

export async function runEnsureCheckout(
  args: EnsureCheckoutArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.ensure_checkout",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const remote = globals.remote;
        const safeUrl = scrubCredentials(args.url);
        const target = absolutePath(args.path, currentDir());

        if (args.token && !args.url.startsWith("https://")) {
          throw new Error("token authentication requires an https:// URL");
        }
        const authEnv = args.token ? tokenEnv(args.url, args.token) : undefined;
        const url = args.token
          ? withoutUserinfo(args.url) ?? args.url
          : args.url;

        const git = async (
          argv: string[],
          opts: { cwd?: string; auth?: boolean } = {},
        ) => {
          const result = await execGit(argv, {
            cwd: opts.cwd,
            signal: ctx.signal,
            ...(opts.auth && authEnv ? { env: authEnv } : {}),
          });
          if (result.exitCode !== 0) {
            throw new Error(
              `git ${argv[0]} failed (exit ${result.exitCode}): ${
                scrubCredentials(result.stderr)
              }`,
            );
          }
          return result.stdout.trim();
        };

        // Fails early with a clear message for a missing branch or a tag: a
        // tag would clone into a detached HEAD that every re-run then fails
        // to fetch as a branch.
        const assertBranchExists = async (
          repository: string,
          ref: string,
          cwd?: string,
        ) => {
          const result = await execGit(
            [
              "ls-remote",
              "--exit-code",
              "--heads",
              "--",
              repository,
              `refs/heads/${ref}`,
            ],
            { cwd, signal: ctx.signal, ...(authEnv ? { env: authEnv } : {}) },
          );
          if (result.exitCode === 2) {
            throw new Error(
              `ref ${ref} is not a branch on ${safeUrl} — ensure_checkout only supports branches`,
            );
          }
          if (result.exitCode !== 0) {
            throw new Error(
              `git ls-remote failed (exit ${result.exitCode}): ${
                scrubCredentials(result.stderr)
              }`,
            );
          }
        };

        // Undefined when HEAD is unborn: a clone of an empty remote, or a clone
        // killed after writing its config but before fetching.
        const readHead = async (): Promise<string | undefined> => {
          const result = await execGit(["rev-parse", "--verify", "HEAD"], {
            cwd: target,
            signal: ctx.signal,
          });
          return result.exitCode === 0 ? result.stdout.trim() : undefined;
        };

        const state = await inspectPath(target);
        let ref: string;
        let sha: string;
        let action: "cloned" | "updated" | "reused";

        if (state === "absent" || state === "empty") {
          if (args.ref) await assertBranchExists(url, args.ref);

          const argv = ["clone", "--origin", remote];
          if (args.depth !== undefined && args.depth > 0) {
            argv.push("--depth", String(args.depth));
          }
          if (args.ref) argv.push("--branch", args.ref);
          argv.push("--", url, target);
          await git(argv, { auth: true });

          const cloned = await readHead();
          if (!cloned) {
            throw new Error(
              `${target} has no commits — the remote repository is empty`,
            );
          }
          sha = cloned;
          ref = await git(["symbolic-ref", "--short", "HEAD"], { cwd: target });
          action = "cloned";
        } else {
          if (state === "dangling") {
            throw new Error(
              `refusing to check out into ${target}: it is a symlink whose target does not exist`,
            );
          }
          if (state === "file") {
            throw new Error(
              `refusing to check out into ${target}: it exists and is not a directory`,
            );
          }

          const toplevel = await execGit(["rev-parse", "--show-toplevel"], {
            cwd: target,
            signal: ctx.signal,
          });
          if (toplevel.exitCode !== 0) {
            throw new Error(
              `refusing to check out into ${target}: it is not empty and not a git checkout`,
            );
          }
          // git reports the symlink-resolved path (macOS /tmp is
          // /private/tmp), so compare resolved paths on both sides.
          const root = realPathOrSelf(toplevel.stdout.trim());
          if (!samePath(root, realPathOrSelf(target))) {
            throw new Error(
              `refusing to check out into ${target}: it is inside the checkout at ${root}, not the root of a checkout`,
            );
          }

          const stored = await execGit(["remote", "get-url", remote], {
            cwd: target,
            signal: ctx.signal,
          });
          if (stored.exitCode !== 0) {
            throw new Error(
              `refusing to update ${target}: it has no remote named ${remote}`,
            );
          }
          const storedUrl = stored.stdout.trim();
          if (
            !sameRemote(
              normaliseRemote(storedUrl, target),
              normaliseRemote(args.url, currentDir()),
            )
          ) {
            throw new Error(
              `refusing to update ${target}: its ${remote} remote is ${
                scrubCredentials(storedUrl)
              }, a different repository from ${safeUrl}`,
            );
          }

          // A credentialed URL left by the plain clone method would make git
          // send a stale token alongside the header; drop it from .git/config.
          const cleaned = args.token ? withoutUserinfo(storedUrl) : undefined;
          if (cleaned) {
            await git(["remote", "set-url", remote, cleaned], { cwd: target });
          }

          if (args.ref) {
            await assertBranchExists(remote, args.ref, target);
            ref = args.ref;
          } else {
            const symref = await git(
              ["ls-remote", "--symref", "--", remote, "HEAD"],
              { cwd: target, auth: true },
            );
            const match = /^ref: refs\/heads\/(\S+)\s+HEAD$/m.exec(symref);
            if (!match) {
              throw new Error(
                `could not determine the default branch of ${safeUrl}`,
              );
            }
            ref = match[1];
          }

          // A single-branch clone (clone --depth implies it) only fetches the
          // branch it was cloned at. Without widening its fetch refspec,
          // checkout -B <ref> <remote>/<ref> succeeds but sets no upstream,
          // which breaks later pull/push/upstream_state. Only the standard
          // wildcard and exact-branch sources are recognised; hand-customised
          // refspecs (negative, remapped destinations) are not interpreted.
          const specs = await execGit(
            ["config", "--get-all", `remote.${remote}.fetch`],
            { cwd: target, signal: ctx.signal },
          );
          const covered = specs.stdout.split("\n").some((line) => {
            const source = line.trim().replace(/^\+/, "").split(":")[0];
            return source === "refs/heads/*" || source === `refs/heads/${ref}`;
          });
          if (!covered) {
            await git(["remote", "set-branches", "--add", remote, ref], {
              cwd: target,
            });
          }

          // fetch --depth against a complete clone would truncate its history,
          // so depth only applies to a checkout that is already shallow.
          const shallow = await git(["rev-parse", "--is-shallow-repository"], {
            cwd: target,
          });
          const fetchArgv = ["fetch", "--prune"];
          if (
            shallow === "true" && args.depth !== undefined && args.depth > 0
          ) {
            fetchArgv.push("--depth", String(args.depth));
          }
          fetchArgv.push(remote);
          await git(fetchArgv, { cwd: target, auth: true });

          const before = await readHead();
          if (args.reset) {
            await git(["checkout", "--force", "-B", ref, `${remote}/${ref}`], {
              cwd: target,
            });
            await git(["clean", "-fd"], { cwd: target });
            sha = await git(["rev-parse", "--verify", "HEAD"], { cwd: target });
            action = sha === before ? "reused" : "updated";
          } else {
            if (!before) {
              throw new Error(
                `${target} has no commits yet (an interrupted clone, or a clone of a then-empty remote) — re-run with reset: true to check out ${ref}`,
              );
            }
            sha = before;
            action = "reused";

            // reset is off, so HEAD stays wherever it is. Say so when that is
            // not ref — unless it is the working branch this call maintains.
            const current = await execGit(
              ["symbolic-ref", "--quiet", "--short", "HEAD"],
              { cwd: target, signal: ctx.signal },
            );
            const head = current.exitCode === 0
              ? current.stdout.trim()
              : "a detached HEAD";
            if (head !== ref && head !== args.branch) {
              ctx.logger.warn(
                `${target} is on ${head}, not ${ref}; reset is off, so it was fetched but left there`,
              );
            }
          }
        }

        if (args.branch) {
          await git(["checkout", "-B", args.branch], { cwd: target });
        }

        span.setAttribute(Attr.METHOD, "ensure_checkout");
        span.setAttribute(Attr.REF, ref);
        if (args.branch) span.setAttribute(Attr.BRANCH, args.branch);

        ctx.logger.info(`${action} ${safeUrl} at ${target} (${ref} ${sha})`);

        // Every character outside [A-Za-z0-9_-] — dots included — becomes '-',
        // so no '..', slash, backslash, or null byte reaches the data name.
        const safePath = args.path.replace(/[^A-Za-z0-9_-]/g, "-");
        const handle = await ctx.writeResource(
          "checkoutResult",
          `checkout-${safePath}`,
          {
            path: realPathOrSelf(target),
            url: safeUrl,
            ref,
            ...(args.branch ? { branch: args.branch } : {}),
            sha,
            action,
          },
          {
            tags: { method: "ensure_checkout", url: safeUrl, action },
          },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: scrubCredentials(
            error instanceof Error ? error.message : String(error),
          ),
        });
        throw scrubError(error);
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// diff
// ---------------------------------------------------------------------------

export async function runDiff(
  args: DiffArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.diff", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const argv = ["diff"];

      if (args.nameOnly) {
        argv.push("--name-only");
      }
      if (args.diffFilter) {
        argv.push(`--diff-filter=${args.diffFilter}`);
      }
      if (args.stat) {
        argv.push("--stat");
      }

      if (args.threeWay) {
        argv.push(`${args.base}...${args.head}`);
      } else {
        argv.push(args.base, args.head);
      }

      if (args.paths && args.paths.length > 0) {
        argv.push("--");
        argv.push(...args.paths);
      }

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git diff failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const raw = result.stdout;
      const files = args.nameOnly
        ? raw.split("\n").filter((l) => l.trim().length > 0)
        : [];

      span.setAttribute(Attr.METHOD, "diff");
      span.setAttribute(Attr.BASE_REF, args.base);
      span.setAttribute(Attr.HEAD_REF, args.head);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      const handle = await ctx.writeResource("diffResult", "diff", {
        files,
        raw,
        count: files.length,
        base: args.base,
        head: args.head,
      }, {
        tags: { method: "diff", base: args.base, head: args.head },
      });

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// status
// ---------------------------------------------------------------------------

export async function runStatus(
  args: StatusArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.status", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const argv = ["status", "--porcelain"];

      if (args.paths && args.paths.length > 0) {
        argv.push("--");
        argv.push(...args.paths);
      }

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git status failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const raw = result.stdout;
      const lines = raw.split("\n").filter((l) => l.trim().length > 0);

      const entries = lines.map((line) => ({
        status: line.substring(0, 2),
        path: line.substring(3),
      }));

      span.setAttribute(Attr.METHOD, "status");
      span.setAttribute(Attr.REPO_PATH, globals.repoPath);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      const handle = await ctx.writeResource("statusResult", "status", {
        entries,
        clean: lines.length === 0,
        count: lines.length,
        raw,
      }, {
        tags: { method: "status", clean: String(lines.length === 0) },
      });

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// log
// ---------------------------------------------------------------------------

const NUL = "\x00";
const GIT_NUL_FORMAT = "%H%x00%an%x00%aI%x00%s%x00";

export async function runLog(
  args: LogArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.log", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const argv = ["log"];

      if (args.format) {
        argv.push(`--format=${args.format}`);
      } else {
        argv.push(`--format=${GIT_NUL_FORMAT}`);
      }

      if (args.maxCount !== undefined) {
        argv.push("-n", String(args.maxCount));
      }

      if (args.paths && args.paths.length > 0) {
        argv.push("--");
        argv.push(...args.paths);
      }

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git log failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const raw = result.stdout;
      let commits: {
        sha: string;
        author: string;
        date: string;
        message: string;
      }[] = [];

      if (!args.format) {
        commits = raw
          .split(NUL)
          .reduce((records, _field, idx, fields) => {
            if (idx % 4 === 0 && idx + 3 < fields.length) {
              const sha = fields[idx].trim();
              if (sha.length > 0) {
                records.push({
                  sha,
                  author: fields[idx + 1],
                  date: fields[idx + 2],
                  message: fields[idx + 3],
                });
              }
            }
            return records;
          }, [] as typeof commits);
      }

      span.setAttribute(Attr.METHOD, "log");
      span.setAttribute(Attr.REPO_PATH, globals.repoPath);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      const handle = await ctx.writeResource("logResult", "log", {
        commits,
        count: commits.length,
        ...(args.format ? { raw } : {}),
      }, {
        tags: { method: "log" },
      });

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// commit / amend shared helpers
// ---------------------------------------------------------------------------

/**
 * Resolve the author/committer date pair for a commit-creating method.
 *
 * Setting only the author date — what `git commit --date` does — leaves a real
 * wall-clock committer timestamp on the object. Default `git log` hides it, so
 * the discrepancy surfaces much later and is surprising when it does. Supplying
 * `authorDate` alone therefore sets both. A caller who genuinely wants the two
 * to differ sets `committerDate` explicitly.
 */
function resolveCommitDates(
  args: { authorDate?: string; committerDate?: string },
): { authorDate?: string; committerDate?: string } {
  return {
    authorDate: args.authorDate,
    committerDate: args.committerDate ?? args.authorDate,
  };
}

/** Format for {@link readCommitMetadata} — `%s` last, as a subject has no newline. */
const COMMIT_META_FORMAT = "%H%n%aI%n%cI%n%s";

/**
 * Read back the SHA, dates, and subject of HEAD in a single git invocation.
 *
 * The SHA and dates are the result's identity, so a failure to read them throws.
 * The subject is tolerated when absent — callers fall back to the message they
 * asked for, preserving the behavior the separate `log -1 --format=%s` call had.
 */
async function readCommitMetadata(
  opts: { cwd?: string; signal?: AbortSignal },
): Promise<
  { sha: string; authorDate: string; committerDate: string; subject?: string }
> {
  const result = await execGit(
    ["log", "-1", `--format=${COMMIT_META_FORMAT}`],
    opts,
  );
  if (result.exitCode !== 0) {
    throw new Error(
      `git log -1 failed (exit ${result.exitCode}): ${result.stderr}`,
    );
  }

  const lines = result.stdout.split("\n");
  const [sha, authorDate, committerDate] = lines;
  if (!sha || !authorDate || !committerDate) {
    throw new Error(
      `git log -1 returned unexpected output: ${JSON.stringify(result.stdout)}`,
    );
  }

  return {
    sha: sha.trim(),
    authorDate: authorDate.trim(),
    committerDate: committerDate.trim(),
    subject: lines.length > 3 && lines[3].length > 0 ? lines[3] : undefined,
  };
}

// ---------------------------------------------------------------------------
// commit
// ---------------------------------------------------------------------------

export async function runCommit(
  args: CommitArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.commit", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const cwd = globals.repoPath;

      if (args.addAll) {
        const addResult = await execGit(["add", "-A"], {
          cwd,
          signal: ctx.signal,
        });
        if (addResult.exitCode !== 0) {
          throw new Error(
            `git add failed (exit ${addResult.exitCode}): ${addResult.stderr}`,
          );
        }
      } else if (args.paths && args.paths.length > 0) {
        const addResult = await execGit(["add", "--", ...args.paths], {
          cwd,
          signal: ctx.signal,
        });
        if (addResult.exitCode !== 0) {
          throw new Error(
            `git add failed (exit ${addResult.exitCode}): ${addResult.stderr}`,
          );
        }
      }

      const commitArgv = [];
      if (globals.authorName) {
        commitArgv.push("-c", `user.name=${globals.authorName}`);
      }
      if (globals.authorEmail) {
        commitArgv.push("-c", `user.email=${globals.authorEmail}`);
      }
      commitArgv.push("commit", "-m", args.message);

      // A fresh commit takes both dates through the environment. `--date` is
      // deliberately not used here: it sets only the author date.
      const dates = resolveCommitDates(args);
      const commitEnv: Record<string, string> = {};
      if (dates.authorDate) commitEnv.GIT_AUTHOR_DATE = dates.authorDate;
      if (dates.committerDate) {
        commitEnv.GIT_COMMITTER_DATE = dates.committerDate;
      }

      const commitResult = await execGit(commitArgv, {
        cwd,
        signal: ctx.signal,
        // Only the commit itself carries dates — staging has no timestamp.
        env: Object.keys(commitEnv).length > 0 ? commitEnv : undefined,
      });
      if (commitResult.exitCode !== 0) {
        throw new Error(
          `git commit failed (exit ${commitResult.exitCode}): ${commitResult.stderr}`,
        );
      }

      const meta = await readCommitMetadata({ cwd, signal: ctx.signal });
      const sha = meta.sha;

      span.setAttribute(Attr.METHOD, "commit");
      span.setAttribute(Attr.COMMIT_SHA, sha);
      span.setAttribute(Attr.EXIT_CODE, commitResult.exitCode);

      ctx.logger.info(`committed ${sha.substring(0, 8)}: ${args.message}`);

      const handle = await ctx.writeResource(
        "commitResult",
        `commit-${sha.substring(0, 8)}`,
        {
          sha,
          message: args.message,
          authorDate: meta.authorDate,
          committerDate: meta.committerDate,
        },
        {
          tags: { method: "commit", sha },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// amend
// ---------------------------------------------------------------------------

export async function runAmend(
  args: AmendArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.amend", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const cwd = globals.repoPath;

      const oldShaResult = await execGit(["rev-parse", "HEAD"], {
        cwd,
        signal: ctx.signal,
      });
      if (oldShaResult.exitCode !== 0) {
        throw new Error(
          "cannot amend: no HEAD commit exists (empty repository)",
        );
      }
      const oldSha = oldShaResult.stdout.trim();

      if (args.addAll) {
        const addResult = await execGit(["add", "-A"], {
          cwd,
          signal: ctx.signal,
        });
        if (addResult.exitCode !== 0) {
          throw new Error(
            `git add failed (exit ${addResult.exitCode}): ${addResult.stderr}`,
          );
        }
      } else if (args.paths && args.paths.length > 0) {
        const addResult = await execGit(["add", "--", ...args.paths], {
          cwd,
          signal: ctx.signal,
        });
        if (addResult.exitCode !== 0) {
          throw new Error(
            `git add failed (exit ${addResult.exitCode}): ${addResult.stderr}`,
          );
        }
      }

      const commitArgv = [];
      if (globals.authorName) {
        commitArgv.push("-c", `user.name=${globals.authorName}`);
      }
      if (globals.authorEmail) {
        commitArgv.push("-c", `user.email=${globals.authorEmail}`);
      }
      commitArgv.push("commit", "--amend");

      if (args.keepMessage) {
        commitArgv.push("--no-edit");
      } else {
        commitArgv.push("-m", args.message!);
      }

      // Amend needs a different mechanism from commit, and the difference is
      // not cosmetic: `git commit --amend` reuses the original commit's author
      // info and IGNORES GIT_AUTHOR_DATE — silently, with exit 0. The author
      // date must go through `--date`, which also preserves the original author
      // name and email (unlike `--reset-author`, which overwrites them with the
      // committer identity). Do not "simplify" this to match runCommit's
      // env-only path; doing so drops the author date without any error.
      const dates = resolveCommitDates(args);
      if (dates.authorDate) {
        commitArgv.push(`--date=${dates.authorDate}`);
      }

      const commitResult = await execGit(commitArgv, {
        cwd,
        signal: ctx.signal,
        env: dates.committerDate
          ? { GIT_COMMITTER_DATE: dates.committerDate }
          : undefined,
      });
      if (commitResult.exitCode !== 0) {
        throw new Error(
          `git commit --amend failed (exit ${commitResult.exitCode}): ${commitResult.stderr}`,
        );
      }

      const meta = await readCommitMetadata({ cwd, signal: ctx.signal });
      const newSha = meta.sha;
      const message = meta.subject ?? args.message ?? "";

      span.setAttribute(Attr.METHOD, "amend");
      span.setAttribute(Attr.COMMIT_SHA, newSha);
      span.setAttribute(Attr.EXIT_CODE, commitResult.exitCode);

      ctx.logger.info(
        `amended ${oldSha.substring(0, 8)} → ${newSha.substring(0, 8)}`,
      );

      const handle = await ctx.writeResource(
        "amendResult",
        `amend-${newSha.substring(0, 8)}`,
        {
          oldSha,
          newSha,
          message,
          authorDate: meta.authorDate,
          committerDate: meta.committerDate,
        },
        {
          tags: { method: "amend", oldSha, newSha },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// push
// ---------------------------------------------------------------------------

export async function runPush(
  args: PushArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.push", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const remote = args.remote || globals.remote;
      const argv = ["push"];

      if (args.forceWithLease) {
        argv.push("--force-with-lease");
      } else if (args.force) {
        argv.push("--force");
      }
      if (args.setUpstream) {
        argv.push("-u");
      }

      argv.push(remote, args.branch);

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git push failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      span.setAttribute(Attr.METHOD, "push");
      span.setAttribute(Attr.REMOTE, remote);
      span.setAttribute(Attr.BRANCH, args.branch);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      const forceLabel = args.forceWithLease
        ? " (force-with-lease)"
        : args.force
        ? " (force)"
        : "";
      ctx.logger.info(
        `pushed ${args.branch} to ${remote}${forceLabel}`,
      );

      const safeBranch = args.branch.replace(/\//g, "-");
      const handle = await ctx.writeResource(
        "pushResult",
        `push-${safeBranch}`,
        {
          remote,
          branch: args.branch,
          forced: args.force || args.forceWithLease,
          forceWithLease: args.forceWithLease,
        },
        {
          tags: { method: "push", remote, branch: args.branch },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// branch
// ---------------------------------------------------------------------------

export async function runBranch(
  args: BranchArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.branch", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const cwd = globals.repoPath;

      if (args.list) {
        const result = await execGit(["branch", "--list"], {
          cwd,
          signal: ctx.signal,
        });
        if (result.exitCode !== 0) {
          throw new Error(
            `git branch --list failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        let current: string | undefined;
        const branches = result.stdout
          .split("\n")
          .filter((l) => l.trim().length > 0)
          .map((line) => {
            const trimmed = line.trim();
            if (trimmed.startsWith("* ")) {
              current = trimmed.substring(2);
              return current;
            }
            return trimmed;
          });

        span.setAttribute(Attr.METHOD, "branch");
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        const handle = await ctx.writeResource(
          "branchResult",
          "branch-list",
          { current, branches },
          { tags: { method: "branch", action: "list" } },
        );

        return { dataHandles: [handle] };
      }

      if (!args.name) {
        throw new Error("branch name is required when not listing");
      }

      if (args.create) {
        // With force, checkout -B resets an existing branch instead of
        // failing, so report created only when the branch was new.
        let existed = false;
        if (args.force) {
          const probe = await execGit(
            ["rev-parse", "--verify", "--quiet", `refs/heads/${args.name}`],
            { cwd, signal: ctx.signal },
          );
          existed = probe.exitCode === 0;
        }

        const flag = args.orphan ? "--orphan" : args.force ? "-B" : "-b";
        const argv = ["checkout", flag, args.name];
        if (!args.orphan && args.startPoint) {
          argv.push(args.startPoint);
        }

        const result = await execGit(argv, { cwd, signal: ctx.signal });
        if (result.exitCode !== 0) {
          throw new Error(
            `git checkout ${flag} failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        span.setAttribute(Attr.METHOD, "branch");
        span.setAttribute(Attr.BRANCH, args.name);
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        const label = args.orphan ? "orphan branch" : "branch";
        ctx.logger.info(
          `${
            existed ? "reset" : "created"
          } and switched to ${label} ${args.name}`,
        );

        const safeName = args.name.replace(/\//g, "-");
        const handle = await ctx.writeResource(
          "branchResult",
          `branch-${safeName}`,
          { current: args.name, created: !existed, orphan: args.orphan },
          { tags: { method: "branch", action: "create", branch: args.name } },
        );

        return { dataHandles: [handle] };
      }

      const result = await execGit(["checkout", args.name], {
        cwd,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git checkout failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      span.setAttribute(Attr.METHOD, "branch");
      span.setAttribute(Attr.BRANCH, args.name);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(`switched to branch ${args.name}`);

      const safeName = args.name.replace(/\//g, "-");
      const handle = await ctx.writeResource(
        "branchResult",
        `branch-${safeName}`,
        { current: args.name, created: false },
        { tags: { method: "branch", action: "switch", branch: args.name } },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// config
// ---------------------------------------------------------------------------

export async function runConfig(
  args: ConfigArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.config", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const cwd = globals.repoPath;
      const resourceName = `config-${args.key.replace(/\./g, "-")}`;

      if (args.value !== undefined) {
        const scopeFlag = args.scope === "global" ? "--global" : "--local";
        const result = await execGit(
          ["config", scopeFlag, args.key, args.value],
          { cwd, signal: ctx.signal },
        );
        if (result.exitCode !== 0) {
          throw new Error(
            `git config set failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        span.setAttribute(Attr.METHOD, "config");
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        ctx.logger.info(`set ${args.key}`);

        const handle = await ctx.writeResource(
          "configResult",
          resourceName,
          { key: args.key, value: args.value },
          { tags: { method: "config", key: args.key } },
        );

        return { dataHandles: [handle] };
      }

      const result = await execGit(["config", args.key], {
        cwd,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git config get failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const value = result.stdout.trim();

      span.setAttribute(Attr.METHOD, "config");
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      const handle = await ctx.writeResource(
        "configResult",
        resourceName,
        { key: args.key, value },
        { tags: { method: "config", key: args.key } },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// pull
// ---------------------------------------------------------------------------

export async function runPull(
  args: PullArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.pull", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const remote = args.remote || globals.remote;
      const argv = ["pull"];

      if (args.rebase) {
        argv.push("--rebase");
      }
      if (args.ffOnly) {
        argv.push("--ff-only");
      }

      argv.push(remote);
      if (args.branch) {
        argv.push(args.branch);
      }

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git pull failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const raw = result.stdout + result.stderr;
      const alreadyUpToDate = raw.includes("Already up to date");

      span.setAttribute(Attr.METHOD, "pull");
      span.setAttribute(Attr.REMOTE, remote);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(
        `pulled from ${remote}${
          alreadyUpToDate ? " (already up to date)" : ""
        }`,
      );

      const handle = await ctx.writeResource(
        "pullResult",
        "pull",
        {
          remote,
          ...(args.branch ? { branch: args.branch } : {}),
          alreadyUpToDate,
          raw: raw.trim(),
        },
        {
          tags: { method: "pull", remote },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// fetch
// ---------------------------------------------------------------------------

export async function runFetch(
  args: FetchArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.fetch", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const remote = args.remote || globals.remote;
      const argv = ["fetch"];

      if (args.tags) {
        argv.push("--tags");
      }
      if (args.prune) {
        argv.push("--prune");
      }
      if (args.depth !== undefined && args.depth > 0) {
        argv.push("--depth", String(args.depth));
      }

      argv.push(remote);

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git fetch failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      span.setAttribute(Attr.METHOD, "fetch");
      span.setAttribute(Attr.REMOTE, remote);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(
        `fetched from ${remote}${args.tags ? " (with tags)" : ""}${
          args.prune ? " (pruned)" : ""
        }`,
      );

      const handle = await ctx.writeResource(
        "fetchResult",
        "fetch",
        {
          remote,
          tags: args.tags,
          pruned: args.prune,
          raw: (result.stdout + result.stderr).trim(),
        },
        {
          tags: { method: "fetch", remote },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// cherry-pick
// ---------------------------------------------------------------------------

export async function runCherryPick(
  args: CherryPickArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.cherry-pick", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const cwd = globals.repoPath;

      if (args.abort) {
        const result = await execGit(["cherry-pick", "--abort"], {
          cwd,
          signal: ctx.signal,
        });
        if (result.exitCode !== 0) {
          throw new Error(
            `git cherry-pick --abort failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        span.setAttribute(Attr.METHOD, "cherry-pick");
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        ctx.logger.info("aborted cherry-pick");

        const handle = await ctx.writeResource(
          "cherryPickResult",
          "cherry-pick-abort",
          {
            commits: [],
            conflict: false,
            aborted: true,
            raw: (result.stdout + result.stderr).trim(),
          },
          {
            tags: { method: "cherry-pick", action: "abort" },
          },
        );

        return { dataHandles: [handle] };
      }

      if (!args.commits || args.commits.length === 0) {
        throw new Error(
          "commits are required when not aborting a cherry-pick",
        );
      }

      const argv = ["cherry-pick"];
      if (args.noCommit) {
        argv.push("--no-commit");
      }
      argv.push("--", ...args.commits);

      const result = await execGit(argv, { cwd, signal: ctx.signal });
      const raw = (result.stdout + result.stderr).trim();

      if (result.exitCode !== 0) {
        const isConflict = raw.includes("CONFLICT") ||
          raw.includes("could not apply");

        if (!isConflict) {
          throw new Error(
            `git cherry-pick failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        const statusResult = await execGit(
          ["diff", "--name-only", "--diff-filter=U"],
          { cwd, signal: ctx.signal },
        );
        const conflictFiles = statusResult.stdout
          .split("\n")
          .filter((l) => l.trim().length > 0);

        span.setAttribute(Attr.METHOD, "cherry-pick");
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        ctx.logger.warn(
          `cherry-pick conflict: ${conflictFiles.length} file(s)`,
        );

        const handle = await ctx.writeResource(
          "cherryPickResult",
          "cherry-pick",
          {
            commits: args.commits,
            conflict: true,
            conflictFiles,
            raw,
          },
          {
            tags: { method: "cherry-pick", conflict: "true" },
          },
        );

        return { dataHandles: [handle] };
      }

      span.setAttribute(Attr.METHOD, "cherry-pick");
      span.setAttribute(
        Attr.CHERRY_PICK_SHA,
        args.commits.join(","),
      );
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(
        `cherry-picked ${args.commits.length} commit(s)`,
      );

      const handle = await ctx.writeResource(
        "cherryPickResult",
        "cherry-pick",
        {
          commits: args.commits,
          conflict: false,
          raw,
        },
        {
          tags: { method: "cherry-pick" },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// upstream-state
// ---------------------------------------------------------------------------

export async function runUpstreamState(
  args: UpstreamStateArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.upstream-state",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;

        let branch: string;
        if (args.branch) {
          branch = args.branch;
        } else {
          const headResult = await execGit(
            ["rev-parse", "--abbrev-ref", "HEAD"],
            { cwd, signal: ctx.signal },
          );
          if (headResult.exitCode !== 0) {
            throw new Error(
              `git rev-parse --abbrev-ref HEAD failed (exit ${headResult.exitCode}): ${headResult.stderr}`,
            );
          }
          branch = headResult.stdout.trim();
        }

        const upstreamRef = args.branch ? `${args.branch}@{u}` : "@{u}";
        const upstreamResult = await execGit(
          ["rev-parse", "--abbrev-ref", "--symbolic-full-name", upstreamRef],
          { cwd, signal: ctx.signal },
        );

        const trackingRefAvailable = upstreamResult.exitCode === 0;
        let upstream = "";
        let configuredUpstream = "";
        let ahead = 0;
        let behind = 0;

        if (trackingRefAvailable) {
          upstream = upstreamResult.stdout.trim();

          const countResult = await execGit(
            ["rev-list", "--left-right", "--count", `${upstream}...${branch}`],
            { cwd, signal: ctx.signal },
          );
          if (countResult.exitCode !== 0) {
            throw new Error(
              `git rev-list --left-right --count failed (exit ${countResult.exitCode}): ${countResult.stderr}`,
            );
          }

          const parts = countResult.stdout.trim().split(/\s+/);
          if (
            parts.length !== 2 ||
            !Number.isFinite(Number(parts[0])) ||
            !Number.isFinite(Number(parts[1]))
          ) {
            throw new Error(
              `unexpected rev-list output (expected "behind\\tahead"): ${countResult.stdout.trim()}`,
            );
          }
          behind = parseInt(parts[0], 10);
          ahead = parseInt(parts[1], 10);
          configuredUpstream = upstream;
        } else {
          const remoteResult = await execGit(
            ["config", "--get", `branch.${branch}.remote`],
            { cwd, signal: ctx.signal },
          );
          const mergeResult = await execGit(
            ["config", "--get", `branch.${branch}.merge`],
            { cwd, signal: ctx.signal },
          );
          const remote = remoteResult.exitCode === 0
            ? remoteResult.stdout.trim()
            : "";
          const merge = mergeResult.exitCode === 0
            ? mergeResult.stdout.trim()
            : "";
          if (remote !== "" && merge !== "") {
            const shortMerge = merge.replace(/^refs\/heads\//, "");
            configuredUpstream = `${remote}/${shortMerge}`;
          }
        }

        const hasUpstream = trackingRefAvailable ||
          configuredUpstream !== "";
        const pushed = trackingRefAvailable && ahead === 0;
        const synced = trackingRefAvailable && ahead === 0 && behind === 0;

        span.setAttribute(Attr.METHOD, "upstream-state");
        span.setAttribute(Attr.BRANCH, branch);
        span.setAttribute(Attr.EXIT_CODE, 0);
        if (trackingRefAvailable) {
          span.setAttribute(Attr.UPSTREAM_REF, upstream);
        }

        ctx.logger.info(
          trackingRefAvailable
            ? `${branch} tracking ${upstream}: ahead=${ahead} behind=${behind}`
            : hasUpstream
            ? `${branch} has configured upstream ${configuredUpstream} but no local tracking ref`
            : `${branch} has no upstream`,
        );

        const safeBranch = branch.replace(/\//g, "-");
        const handle = await ctx.writeResource(
          "upstreamStateResult",
          `upstream-state-${safeBranch}`,
          {
            branch,
            hasUpstream,
            upstream,
            configuredUpstream,
            trackingRefAvailable,
            ahead,
            behind,
            pushed,
            synced,
          },
          {
            tags: {
              method: "upstream-state",
              branch,
              pushed: String(pushed),
              synced: String(synced),
            },
          },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// remote-ref
// ---------------------------------------------------------------------------

export async function runRemoteRef(
  args: RemoteRefArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan("git.remote-ref", async (span) => {
    try {
      const globals = resolveGlobalArgs(ctx.globalArgs);
      const remote = args.remote || globals.remote;

      const argv = ["ls-remote", "--", remote, args.ref];

      const result = await execGit(argv, {
        cwd: globals.repoPath,
        signal: ctx.signal,
      });
      if (result.exitCode !== 0) {
        throw new Error(
          `git ls-remote failed (exit ${result.exitCode}): ${result.stderr}`,
        );
      }

      const lines = result.stdout
        .split("\n")
        .filter((l) => l.trim().length > 0)
        .filter((l) => !l.endsWith("^{}"));

      if (lines.length === 0) {
        throw new Error(
          `ref not found: '${args.ref}' does not exist on remote '${remote}'`,
        );
      }

      if (lines.length > 1) {
        const refs = lines.map((l) => l.split("\t")[1] || l).join(", ");
        throw new Error(
          `ambiguous ref: '${args.ref}' matches multiple refs on remote '${remote}': ${refs}`,
        );
      }

      const parts = lines[0].split("\t");
      if (parts.length < 2) {
        throw new Error(
          `unexpected ls-remote output: ${lines[0]}`,
        );
      }

      const sha = parts[0].trim();
      const resolvedRef = parts[1].trim();

      span.setAttribute(Attr.METHOD, "remote-ref");
      span.setAttribute(Attr.REMOTE, remote);
      span.setAttribute(Attr.REF, resolvedRef);
      span.setAttribute(Attr.EXIT_CODE, result.exitCode);

      ctx.logger.info(
        `${resolvedRef} on ${remote}: ${sha.substring(0, 8)}`,
      );

      const safeRef = resolvedRef.replace(/\//g, "-");
      const handle = await ctx.writeResource(
        "remoteRefResult",
        `remote-ref-${safeRef}`,
        {
          remote,
          ref: resolvedRef,
          sha,
        },
        {
          tags: { method: "remote-ref", remote, ref: resolvedRef },
        },
      );

      return { dataHandles: [handle] };
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

// ---------------------------------------------------------------------------
// is-ancestor
// ---------------------------------------------------------------------------

export async function runIsAncestor(
  args: IsAncestorArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.is-ancestor",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;

        const result = await execGit(
          ["merge-base", "--is-ancestor", args.ancestor, args.descendant],
          { cwd, signal: ctx.signal },
        );

        if (result.exitCode !== 0 && result.exitCode !== 1) {
          throw new Error(
            `git merge-base --is-ancestor failed (exit ${result.exitCode}): ${result.stderr}`,
          );
        }

        const isAncestor = result.exitCode === 0;

        span.setAttribute(Attr.METHOD, "is-ancestor");
        span.setAttribute(Attr.EXIT_CODE, result.exitCode);

        ctx.logger.info(
          `${args.ancestor} ${
            isAncestor ? "is" : "is not"
          } an ancestor of ${args.descendant}`,
        );

        const handle = await ctx.writeResource(
          "isAncestorResult",
          "is-ancestor",
          {
            ancestor: args.ancestor,
            descendant: args.descendant,
            isAncestor,
          },
          {
            tags: {
              method: "is-ancestor",
              ancestor: args.ancestor,
              descendant: args.descendant,
              isAncestor: String(isAncestor),
            },
          },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// worktree helpers (remove_worktree, ensure_worktree, verify_worktree)
// ---------------------------------------------------------------------------

interface WorktreeEntry {
  worktree: string;
  bare: boolean;
  head?: string;
  branch?: string;
  detached: boolean;
  locked: boolean;
  prunable: boolean;
}

function parseWorktreeList(raw: string): WorktreeEntry[] {
  const entries: WorktreeEntry[] = [];
  let current: Partial<WorktreeEntry> = {};

  const flush = () => {
    if (current.worktree !== undefined) {
      entries.push({
        worktree: current.worktree,
        bare: current.bare ?? false,
        ...(current.head !== undefined ? { head: current.head } : {}),
        ...(current.branch !== undefined ? { branch: current.branch } : {}),
        detached: current.detached ?? false,
        locked: current.locked ?? false,
        prunable: current.prunable ?? false,
      });
    }
    current = {};
  };

  for (const line of raw.split("\n")) {
    if (line === "") {
      flush();
      continue;
    }
    if (line.startsWith("worktree ")) {
      current.worktree = line.substring("worktree ".length);
    }
    if (line === "bare") current.bare = true;
    if (line.startsWith("HEAD ")) current.head = line.substring("HEAD ".length);
    if (line.startsWith("branch ")) {
      current.branch = line.substring("branch ".length)
        .replace(/^refs\/heads\//, "");
    }
    if (line === "detached") current.detached = true;
    if (line === "locked" || line.startsWith("locked ")) current.locked = true;
    if (line === "prunable" || line.startsWith("prunable ")) {
      current.prunable = true;
    }
  }
  flush();
  return entries;
}

interface RegisteredWorktree extends WorktreeEntry {
  /** canonicalPath of `worktree`. */
  path: string;
}

interface RepoLayout {
  /** Canonical path of the primary checkout, or the bare repository. */
  primary: string;
  /** Canonical path of the common git directory. */
  commonDir: string;
  /** Every registered worktree, primary first, as git lists them. */
  worktrees: RegisteredWorktree[];
}

export async function readLayout(
  cwd: string,
  signal: AbortSignal,
): Promise<RepoLayout> {
  const list = await execGit(["worktree", "list", "--porcelain"], {
    cwd,
    signal,
  });
  if (list.exitCode !== 0) {
    throw new Error(
      `git worktree list failed (exit ${list.exitCode}): ${list.stderr}`,
    );
  }
  const common = await execGit(["rev-parse", "--git-common-dir"], {
    cwd,
    signal,
  });
  if (common.exitCode !== 0) {
    throw new Error(
      `git rev-parse --git-common-dir failed (exit ${common.exitCode}): ${common.stderr}`,
    );
  }
  const base = absolutePath(cwd, currentDir());
  const worktrees = parseWorktreeList(list.stdout).map((entry) => ({
    ...entry,
    path: canonicalPath(entry.worktree, base),
  }));
  if (worktrees.length === 0) {
    throw new Error(`git worktree list returned no worktrees for ${cwd}`);
  }
  return {
    primary: worktrees[0].path,
    commonDir: canonicalPath(common.stdout.trim(), base),
    worktrees,
  };
}

/**
 * Refuses a worktree location that is outside `root`, inside the git
 * directory, the primary checkout, an ancestor of any registered worktree, or
 * inside a secondary worktree. An exact match with a secondary worktree is
 * allowed — that is the reuse case. Nesting inside the primary is allowed
 * (the common `.claude/worktrees` layout).
 */
export function assertPlacement(
  target: string,
  layout: RepoLayout,
  root: string | undefined,
): void {
  if (root !== undefined) {
    const bound = canonicalPath(root, currentDir());
    if (!isWithin(target, bound)) {
      throw new Error(`${target} is outside the worktree root ${bound}`);
    }
  }
  if (
    samePath(target, layout.commonDir) || isWithin(target, layout.commonDir)
  ) {
    throw new Error(
      `${target} is inside the git directory ${layout.commonDir}`,
    );
  }
  layout.worktrees.forEach((w, index) => {
    if (samePath(w.path, target)) {
      if (index === 0) throw new Error(`${target} is the primary checkout`);
      return;
    }
    if (isWithin(w.path, target)) {
      throw new Error(`${target} contains the worktree at ${w.path}`);
    }
    if (index > 0 && isWithin(target, w.path)) {
      throw new Error(`${target} is inside the worktree at ${w.path}`);
    }
  });
}

interface WorktreeState {
  head: string;
  dirty: boolean;
  /** The operation left half-done, or undefined when there is none. */
  inProgress?: string;
}

const IN_PROGRESS: Record<string, string> = {
  "rebase-merge": "a rebase",
  "rebase-apply": "a rebase",
  "MERGE_HEAD": "a merge",
  "CHERRY_PICK_HEAD": "a cherry-pick",
  "REVERT_HEAD": "a revert",
};

async function inspectWorktree(
  path: string,
  signal: AbortSignal,
): Promise<WorktreeState> {
  const head = await execGit(["rev-parse", "--verify", "HEAD"], {
    cwd: path,
    signal,
  });
  if (head.exitCode !== 0) {
    throw new Error(
      `git rev-parse HEAD failed in ${path} (exit ${head.exitCode}): ${head.stderr}`,
    );
  }
  // --no-optional-locks: status must not refresh the index, so verify_worktree
  // stays read-only.
  const status = await execGit(
    ["--no-optional-locks", "status", "--porcelain"],
    { cwd: path, signal },
  );
  if (status.exitCode !== 0) {
    throw new Error(
      `git status failed in ${path} (exit ${status.exitCode}): ${status.stderr}`,
    );
  }
  const names = Object.keys(IN_PROGRESS);
  const paths = await execGit(
    ["rev-parse", ...names.flatMap((n) => ["--git-path", n])],
    { cwd: path, signal },
  );
  if (paths.exitCode !== 0) {
    throw new Error(
      `git rev-parse --git-path failed in ${path} (exit ${paths.exitCode}): ${paths.stderr}`,
    );
  }
  let inProgress: string | undefined;
  const resolved = paths.stdout.trim().split("\n");
  for (let i = 0; i < names.length && inProgress === undefined; i++) {
    try {
      // --git-path is relative to the worktree when the git dir is inside it.
      await Deno.lstat(absolutePath(resolved[i], path));
      inProgress = IN_PROGRESS[names[i]];
    } catch (error) {
      if (!(error instanceof Deno.errors.NotFound)) throw error;
    }
  }
  return {
    head: head.stdout.trim(),
    dirty: status.stdout.trim().length > 0,
    ...(inProgress !== undefined ? { inProgress } : {}),
  };
}

/** Every character outside [A-Za-z0-9_-] becomes '-', as in ensure_checkout. */
function safeDataName(value: string): string {
  return value.replace(/[^A-Za-z0-9_-]/g, "-");
}

// ---------------------------------------------------------------------------
// remove-worktree
// ---------------------------------------------------------------------------

export async function runRemoveWorktree(
  args: RemoveWorktreeArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.remove-worktree",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;

        const listResult = await execGit(
          ["worktree", "list", "--porcelain"],
          { cwd, signal: ctx.signal },
        );
        if (listResult.exitCode !== 0) {
          throw new Error(
            `git worktree list failed (exit ${listResult.exitCode}): ${listResult.stderr}`,
          );
        }

        const worktrees = parseWorktreeList(listResult.stdout);

        const resolvedPath = args.path.replace(/\/+$/, "");
        // git lists worktrees symlink-resolved, so compare canonical forms:
        // /tmp/wt on macOS is registered as /private/tmp/wt.
        const base = absolutePath(cwd, currentDir());
        const target = canonicalPath(resolvedPath, currentDir());

        const primaryPath = worktrees.length > 0
          ? worktrees[0].worktree
          : undefined;
        if (
          primaryPath !== undefined &&
          samePath(target, canonicalPath(primaryPath, base))
        ) {
          throw new Error(
            "cannot remove the primary checkout",
          );
        }

        const registered = worktrees.find(
          (w) => samePath(canonicalPath(w.worktree, base), target),
        );

        if (!registered) {
          span.setAttribute(Attr.METHOD, "remove-worktree");
          span.setAttribute(Attr.EXIT_CODE, 0);

          ctx.logger.info(
            `worktree ${resolvedPath} already absent`,
          );

          const handle = await ctx.writeResource(
            "removeWorktreeResult",
            "remove-worktree",
            {
              path: resolvedPath,
              removed: false,
              alreadyAbsent: true,
              reason: "worktree not registered",
            },
            {
              tags: { method: "remove-worktree", removed: "false" },
            },
          );

          return { dataHandles: [handle] };
        }

        const statusResult = await execGit(
          ["status", "--porcelain"],
          { cwd: registered.worktree, signal: ctx.signal },
        );
        if (statusResult.exitCode !== 0) {
          throw new Error(
            `git status failed for worktree (exit ${statusResult.exitCode}): ${statusResult.stderr}`,
          );
        }
        if (statusResult.stdout.trim().length > 0) {
          throw new Error(
            "worktree has uncommitted changes — commit or discard before removing",
          );
        }

        const removeResult = await execGit(
          ["worktree", "remove", registered.worktree],
          { cwd, signal: ctx.signal },
        );
        if (removeResult.exitCode !== 0) {
          throw new Error(
            `git worktree remove failed (exit ${removeResult.exitCode}): ${removeResult.stderr}`,
          );
        }

        span.setAttribute(Attr.METHOD, "remove-worktree");
        span.setAttribute(Attr.EXIT_CODE, removeResult.exitCode);

        ctx.logger.info(`removed worktree ${resolvedPath}`);

        const handle = await ctx.writeResource(
          "removeWorktreeResult",
          "remove-worktree",
          {
            path: resolvedPath,
            removed: true,
            alreadyAbsent: false,
            reason: "worktree removed",
          },
          {
            tags: { method: "remove-worktree", removed: "true" },
          },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// ensure_worktree
// ---------------------------------------------------------------------------

/**
 * The exact ref (or SHA) `base` names. A bare name means refs/heads/<name> —
 * never a suffix match, which would let `main` resolve to feature/main.
 */
function qualifyBase(base: string): string {
  if (/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(base)) return base;
  if (base.startsWith("refs/heads/") || base.startsWith("refs/tags/")) {
    return base;
  }
  if (base.startsWith("refs/")) {
    throw new Error(
      `base ${base} is not supported — use a full SHA, refs/heads/<name>, or refs/tags/<name>`,
    );
  }
  return `refs/heads/${base}`;
}

/**
 * Fetches `ref` from `remote` and returns the commit it points at. The fetch
 * lands in a private ref unique to this call, with --no-write-fetch-head
 * (FETCH_HEAD is shared), --refmap= (without it git also updates the
 * remote-tracking ref, and concurrent calls fail on its lock) and --no-tags,
 * so parallel calls against one repository never contend.
 */
async function fetchBase(
  cwd: string,
  remote: string,
  ref: string,
  signal: AbortSignal,
): Promise<string> {
  const tmp = `refs/swamp/tmp/${crypto.randomUUID()}`;
  try {
    const fetched = await execGit(
      [
        "fetch",
        "--quiet",
        "--no-write-fetch-head",
        "--no-tags",
        "--refmap=",
        remote,
        `+${ref}:${tmp}`,
      ],
      { cwd, signal },
    );
    if (fetched.exitCode !== 0) {
      throw new Error(
        `git fetch of ${ref} from ${remote} failed (exit ${fetched.exitCode}): ${
          scrubCredentials(fetched.stderr)
        }`,
      );
    }
    // ^{commit} peels an annotated tag to the commit it tags.
    const commit = await execGit(
      ["rev-parse", "--verify", "--end-of-options", `${tmp}^{commit}`],
      { cwd, signal },
    );
    if (commit.exitCode !== 0) {
      throw new Error(`${ref} on ${remote} does not point at a commit`);
    }
    return commit.stdout.trim();
  } finally {
    // No signal, and errors ignored: an aborted run should still remove the
    // temp ref, and a failed cleanup must not mask the fetch error.
    await Promise.resolve(execGit(["update-ref", "-d", tmp], { cwd }))
      .catch(() => {});
  }
}

/**
 * Throws when the primary checkout has changes. An untracked entry that is
 * exactly a registered worktree nested inside the primary does not count —
 * otherwise the first nested worktree would make every later call fail.
 */
async function assertCleanPrimary(
  layout: RepoLayout,
  signal: AbortSignal,
): Promise<void> {
  const primary = layout.worktrees[0];
  if (primary.bare) return;
  const status = await execGit(
    [
      "--no-optional-locks",
      "status",
      "--porcelain",
      "-z",
      "--untracked-files=all",
    ],
    { cwd: primary.worktree, signal },
  );
  if (status.exitCode !== 0) {
    throw new Error(
      `git status failed in the primary checkout (exit ${status.exitCode}): ${status.stderr}`,
    );
  }
  // -z: paths are NUL-terminated and never C-quoted, so a path with a space
  // still matches. A rename or copy carries its source as a second entry.
  const nested = new Set(
    layout.worktrees.slice(1).map((w) => pathKey(w.path)),
  );
  const entries = status.stdout.split("\0");
  const changes: string[] = [];
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (entry === "") continue;
    if (entry[0] === "R" || entry[0] === "C") i++;
    if (
      entry.startsWith("?? ") &&
      nested.has(pathKey(canonicalPath(entry.substring(3), primary.path)))
    ) {
      continue;
    }
    changes.push(entry);
  }
  if (changes.length > 0) {
    throw new Error(
      `the primary checkout ${primary.path} has changes and requireCleanPrimary is set: ${
        changes.slice(0, 5).join("; ")
      }`,
    );
  }
}

export async function runEnsureWorktree(
  args: EnsureWorktreeArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.ensure_worktree",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;
        const remote = globals.remote;
        const signal = ctx.signal;

        const git = async (argv: string[], at: string = cwd) => {
          const result = await execGit(argv, { cwd: at, signal });
          if (result.exitCode !== 0) {
            throw new Error(
              `git ${argv[0]} ${
                argv[1] ?? ""
              } failed (exit ${result.exitCode}): ${result.stderr}`,
            );
          }
          return result.stdout.trim();
        };

        const layout = await readLayout(cwd, signal);
        // Resolved once, against the current directory as ensure_checkout
        // does; git only ever sees the absolute path, so it cannot resolve a
        // relative one against repoPath instead.
        const target = canonicalPath(args.path, currentDir());
        assertPlacement(target, layout, args.root);
        if (args.requireCleanPrimary) await assertCleanPrimary(layout, signal);

        const baseRef = qualifyBase(args.base);
        const baseRefCommit = await fetchBase(cwd, remote, baseRef, signal);

        const existing = layout.worktrees.find((w) => samePath(w.path, target));
        const holder = layout.worktrees.find((w) =>
          w.branch === args.branch && !samePath(w.path, target)
        );
        if (holder) {
          throw new Error(
            `branch ${args.branch} is checked out in the worktree at ${holder.path}`,
          );
        }

        // Where the work item's history ends, read before anything changes so
        // a lineage failure leaves the repository untouched.
        let tip: string;
        let plan: "create" | "attach" | "readd" | "reuse";
        if (existing) {
          if (existing.detached || existing.branch === undefined) {
            throw new Error(
              `${target} is a worktree with a detached HEAD, not branch ${args.branch}`,
            );
          }
          if (existing.branch !== args.branch) {
            throw new Error(
              `${target} is the worktree for branch ${existing.branch}, not ${args.branch}`,
            );
          }
          // git does not mark a locked worktree prunable, so check the
          // directory itself as well.
          const missing = existing.prunable ||
            (await inspectPath(target)) === "absent";
          if (missing && existing.locked) {
            throw new Error(
              `${target} is registered but missing and locked — unlock it (git worktree unlock) before it can be re-added`,
            );
          }
          if (!missing) {
            const state = await inspectWorktree(target, signal);
            if (state.inProgress) {
              throw new Error(
                `${target} has ${state.inProgress} in progress — finish or abort it first`,
              );
            }
          }
          tip = await git([
            "rev-parse",
            "--verify",
            `refs/heads/${args.branch}`,
          ]);
          plan = missing ? "readd" : "reuse";
        } else {
          const state = await inspectPath(target);
          if (state !== "absent" && state !== "empty") {
            throw new Error(
              `refusing to create a worktree at ${target}: it exists and is not an empty directory`,
            );
          }
          const branchTip = await execGit(
            ["rev-parse", "--verify", "--quiet", `refs/heads/${args.branch}`],
            { cwd, signal },
          );
          if (branchTip.exitCode === 0) {
            tip = branchTip.stdout.trim();
            plan = "attach";
          } else {
            tip = baseRefCommit;
            plan = "create";
          }
        }

        const mergeBase = await execGit(["merge-base", tip, baseRefCommit], {
          cwd,
          signal,
        });
        // Exit 1 means no common ancestor; anything else is a git failure.
        if (mergeBase.exitCode === 1) {
          throw new Error(
            `branch ${args.branch} shares no history with ${baseRef} (${baseRefCommit})`,
          );
        }
        if (mergeBase.exitCode !== 0) {
          throw new Error(
            `git merge-base failed (exit ${mergeBase.exitCode}): ${mergeBase.stderr}`,
          );
        }
        const baseCommit = mergeBase.stdout.trim();
        if (
          args.expectedBaseCommit !== undefined &&
          baseCommit !== args.expectedBaseCommit
        ) {
          throw new Error(
            `baseCommit is ${baseCommit}, expected ${args.expectedBaseCommit} — ${baseRef} moved since it was approved, or ${args.branch} is on a different lineage`,
          );
        }

        if (plan === "create") {
          await git([
            "worktree",
            "add",
            "--quiet",
            "-b",
            args.branch,
            "--",
            target,
            baseRefCommit,
          ]);
        } else if (plan === "attach") {
          await git(["worktree", "add", "--quiet", "--", target, args.branch]);
        } else if (plan === "readd") {
          // The directory is gone but still registered; --force re-adds it.
          await git([
            "worktree",
            "add",
            "--quiet",
            "--force",
            "--",
            target,
            args.branch,
          ]);
        }
        const action = plan === "create"
          ? "created"
          : plan === "reuse"
          ? "reused"
          : "attached";

        const state = await inspectWorktree(target, signal);

        span.setAttribute(Attr.METHOD, "ensure_worktree");
        span.setAttribute(Attr.BRANCH, args.branch);
        span.setAttribute(Attr.BASE_REF, baseRef);

        ctx.logger.info(
          `${action} worktree ${target} on ${args.branch} (base ${baseCommit})`,
        );

        const handle = await ctx.writeResource(
          "worktreeResult",
          `worktree-${safeDataName(args.branch)}`,
          {
            primaryRoot: layout.primary,
            subjectRoot: target,
            branch: args.branch,
            remote,
            baseRef,
            baseRefCommit,
            baseCommit,
            head: state.head,
            action,
            dirty: state.dirty,
          },
          { tags: { method: "ensure_worktree", action } },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: scrubCredentials(
            error instanceof Error ? error.message : String(error),
          ),
        });
        throw scrubError(error);
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// verify_worktree
// ---------------------------------------------------------------------------

export async function runVerifyWorktree(
  args: VerifyWorktreeArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.verify_worktree",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;
        const remote = globals.remote;
        const signal = ctx.signal;

        const layout = await readLayout(cwd, signal);
        const target = canonicalPath(args.path, currentDir());
        const index = layout.worktrees.findIndex((w) =>
          samePath(w.path, target)
        );
        if (index === -1) {
          throw new Error(
            `${target} is not a registered worktree of ${layout.primary}`,
          );
        }
        if (index === 0) {
          throw new Error(`${target} is the primary checkout, not a worktree`);
        }
        const entry = layout.worktrees[index];
        if (entry.prunable || (await inspectPath(target)) === "absent") {
          throw new Error(
            `${target} is registered but its directory is missing`,
          );
        }

        // Every check runs, so one failure lists every mismatch at once.
        const mismatches: string[] = [];
        try {
          assertPlacement(target, layout, args.root);
        } catch (error) {
          mismatches.push(
            error instanceof Error ? error.message : String(error),
          );
        }

        const common = await execGit(["rev-parse", "--git-common-dir"], {
          cwd: target,
          signal,
        });
        const linked = common.exitCode === 0
          ? canonicalPath(common.stdout.trim(), target)
          : `(unreadable: ${common.stderr.trim()})`;
        if (!samePath(linked, layout.commonDir)) {
          mismatches.push(
            `git directory: expected ${layout.commonDir}, found ${linked}`,
          );
        }

        const actualBranch = entry.detached || entry.branch === undefined
          ? "a detached HEAD"
          : entry.branch;
        if (actualBranch !== args.branch) {
          mismatches.push(
            `branch: expected ${args.branch}, found ${actualBranch}`,
          );
        }

        const state = await inspectWorktree(target, signal);
        if (state.inProgress) {
          mismatches.push(
            `state: expected no operation in progress, found ${state.inProgress}`,
          );
        }

        const present = await execGit(
          ["cat-file", "-e", `${args.expectedBaseCommit}^{commit}`],
          { cwd: target, signal },
        );
        if (present.exitCode !== 0) {
          mismatches.push(
            `base: expected commit ${args.expectedBaseCommit} is not present locally`,
          );
        } else {
          const ancestor = await execGit(
            ["merge-base", "--is-ancestor", args.expectedBaseCommit, "HEAD"],
            { cwd: target, signal },
          );
          if (ancestor.exitCode === 1) {
            mismatches.push(
              `base: expected ${args.expectedBaseCommit} to be an ancestor of HEAD ${state.head}, it is not`,
            );
          } else if (ancestor.exitCode !== 0) {
            throw new Error(
              `git merge-base --is-ancestor failed (exit ${ancestor.exitCode}): ${ancestor.stderr}`,
            );
          }
        }

        if (args.expectedUrl !== undefined) {
          const stored = await execGit(["remote", "get-url", remote], {
            cwd: target,
            signal,
          });
          if (stored.exitCode !== 0) {
            mismatches.push(
              `remote: expected ${remote} to point at ${
                scrubCredentials(args.expectedUrl)
              }, but there is no remote named ${remote}`,
            );
          } else if (
            !sameRemote(
              normaliseRemote(stored.stdout.trim(), target),
              normaliseRemote(args.expectedUrl, currentDir()),
            )
          ) {
            mismatches.push(
              `remote: expected ${remote} to point at ${
                scrubCredentials(args.expectedUrl)
              }, found ${scrubCredentials(stored.stdout.trim())}`,
            );
          }
        }

        if (mismatches.length > 0) {
          throw new Error(
            `worktree ${target} failed verification:\n- ${
              mismatches.join("\n- ")
            }`,
          );
        }

        span.setAttribute(Attr.METHOD, "verify_worktree");
        span.setAttribute(Attr.BRANCH, args.branch);

        ctx.logger.info(`verified worktree ${target} on ${args.branch}`);

        const handle = await ctx.writeResource(
          "worktreeVerification",
          `worktree-verification-${safeDataName(args.branch)}`,
          {
            primaryRoot: layout.primary,
            subjectRoot: target,
            branch: args.branch,
            head: state.head,
            baseCommit: args.expectedBaseCommit,
            dirty: state.dirty,
            verifiedAt: new Date().toISOString(),
          },
          { tags: { method: "verify_worktree" } },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: scrubCredentials(
            error instanceof Error ? error.message : String(error),
          ),
        });
        throw scrubError(error);
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// worktree-diff
// ---------------------------------------------------------------------------

export async function runWorktreeDiff(
  args: WorktreeDiffArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.worktree-diff",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const cwd = globals.repoPath;

        const pathArgs: string[] = [];
        if (args.paths && args.paths.length > 0) {
          pathArgs.push("--");
          pathArgs.push(...args.paths);
        }

        // Always enumerate tracked changed files for accurate files/count.
        const nameOnlyArgv = ["diff", "--name-only", args.base, ...pathArgs];
        const nameOnlyResult = await execGit(nameOnlyArgv, {
          cwd,
          signal: ctx.signal,
        });
        if (nameOnlyResult.exitCode !== 0) {
          throw new Error(
            `git diff failed (exit ${nameOnlyResult.exitCode}): ${nameOnlyResult.stderr}`,
          );
        }

        const trackedFiles = nameOnlyResult.stdout
          .split("\n")
          .filter((l) => l.trim().length > 0);

        // Get the primary diff output (patch, stat, or name-only).
        let raw: string;
        if (args.nameOnly) {
          raw = nameOnlyResult.stdout;
        } else {
          const diffArgv = ["diff", args.base];
          if (args.stat) {
            diffArgv.push("--stat");
          }
          diffArgv.push(...pathArgs);

          const diffResult = await execGit(diffArgv, {
            cwd,
            signal: ctx.signal,
          });
          if (diffResult.exitCode !== 0) {
            throw new Error(
              `git diff failed (exit ${diffResult.exitCode}): ${diffResult.stderr}`,
            );
          }
          raw = diffResult.stdout;
        }

        // Enumerate untracked non-ignored files.
        const lsArgv = [
          "ls-files",
          "--others",
          "--exclude-standard",
          ...pathArgs,
        ];

        const lsResult = await execGit(lsArgv, {
          cwd,
          signal: ctx.signal,
        });
        if (lsResult.exitCode !== 0) {
          throw new Error(
            `git ls-files failed (exit ${lsResult.exitCode}): ${lsResult.stderr}`,
          );
        }

        const untrackedFiles = lsResult.stdout
          .split("\n")
          .filter((l) => l.trim().length > 0);

        // Collect patches for untracked files in full-diff mode.
        if (!args.nameOnly && !args.stat && untrackedFiles.length > 0) {
          for (const file of untrackedFiles) {
            const noIndexResult = await execGit(
              ["diff", "--no-index", "--", "/dev/null", file],
              { cwd, signal: ctx.signal },
            );
            // git diff --no-index exits 1 when files differ (expected)
            if (noIndexResult.exitCode !== 0 && noIndexResult.exitCode !== 1) {
              throw new Error(
                `git diff --no-index failed for ${file} (exit ${noIndexResult.exitCode}): ${noIndexResult.stderr}`,
              );
            }
            raw += noIndexResult.stdout;
          }
        }

        const allFiles = [...trackedFiles, ...untrackedFiles];

        span.setAttribute(Attr.METHOD, "worktree-diff");
        span.setAttribute(Attr.BASE_REF, args.base);
        span.setAttribute(Attr.REPO_PATH, cwd);
        span.setAttribute(Attr.EXIT_CODE, 0);

        const handle = await ctx.writeResource(
          "worktreeDiffResult",
          "worktree-diff",
          {
            files: allFiles,
            untrackedFiles,
            raw,
            count: allFiles.length,
            base: args.base,
          },
          {
            tags: { method: "worktree-diff", base: args.base },
          },
        );

        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

// ---------------------------------------------------------------------------
// inspect_selected / commit_selected / verify_selected
// ---------------------------------------------------------------------------

function snapshotName(scope: string): string {
  return `selection-${scope}`;
}

function receiptName(scope: string): string {
  return `selected-commit-${scope}`;
}

interface CommitInfo {
  sha: string;
  parents: string[];
  tree: string;
  authorDate: string;
  committerDate: string;
  message: string;
}

async function readCommitInfo(
  root: string,
  sha: string,
  signal?: AbortSignal,
): Promise<CommitInfo> {
  const out = await git(
    // --no-show-signature: with log.showSignature set, a signed commit's
    // verification output would come first and shift every field.
    [
      "show",
      "-s",
      "--no-show-signature",
      "--format=%H%n%P%n%T%n%aI%n%cI%n%B",
      sha,
      "--",
    ],
    { cwd: root, signal },
  );
  const [full, parents, tree, authorDate, committerDate, ...body] = out.split(
    "\n",
  );
  if (!full || !tree || !authorDate || !committerDate) {
    throw new Error(
      `git show returned unexpected output for ${sha}: ${JSON.stringify(out)}`,
    );
  }
  return {
    sha: full.trim(),
    parents: (parents ?? "").trim().split(" ").filter((p) => p !== ""),
    tree: tree.trim(),
    authorDate: authorDate.trim(),
    committerDate: committerDate.trim(),
    message: body.join("\n").trimEnd(),
  };
}

/** True when `sha` names a commit present in the repository. */
async function commitExists(
  root: string,
  sha: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const result = await execGit(["cat-file", "-e", `${sha}^{commit}`], {
    cwd: root,
    signal,
  });
  return result.exitCode === 0;
}

/** Whether the repository's config asks for signed commits (commit.gpgSign). */
async function wantsSignature(
  root: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const result = await execGit(
    ["config", "--type=bool", "--get", "commit.gpgsign"],
    { cwd: root, signal },
  );
  if (result.exitCode === 1) return false; // not set
  if (result.exitCode !== 0) {
    throw new Error(
      `could not read commit.gpgsign (exit ${result.exitCode}): ${result.stderr.trim()}`,
    );
  }
  return result.stdout.trim() === "true";
}

async function isAncestorOf(
  root: string,
  ancestor: string,
  descendant: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const result = await execGit(
    ["merge-base", "--is-ancestor", ancestor, descendant],
    { cwd: root, signal },
  );
  if (result.exitCode === 0) return true;
  if (result.exitCode === 1) return false;
  throw new Error(
    `git merge-base --is-ancestor failed (exit ${result.exitCode}): ${result.stderr.trim()}`,
  );
}

async function readSnapshot(
  ctx: GitContext,
  scope: string,
): Promise<SelectionSnapshot> {
  const stored = await ctx.readResource(snapshotName(scope));
  if (!stored) {
    throw new Error(
      `no selection snapshot for scope '${scope}': run inspect_selected first`,
    );
  }
  const parsed = SelectionSnapshotSchema.safeParse(stored);
  if (!parsed.success) {
    throw new Error(
      `the selection snapshot for scope '${scope}' is malformed: ${parsed.error.message}`,
    );
  }
  return parsed.data;
}

async function readReceipt(
  ctx: GitContext,
  scope: string,
): Promise<SelectedCommitResult | null> {
  const stored = await ctx.readResource(receiptName(scope));
  if (!stored) return null;
  const parsed = SelectedCommitResultSchema.safeParse(stored);
  if (!parsed.success) {
    throw new Error(
      `the commit receipt for scope '${scope}' is malformed: ${parsed.error.message}`,
    );
  }
  return parsed.data;
}

function staleError(scope: string, why: string): Error {
  return new Error(
    `the selection snapshot for scope '${scope}' is stale: ${why}. Run inspect_selected again`,
  );
}

/** True when no commit in `since..head` touches any scope path. */
async function scopeUntouchedSince(
  root: string,
  since: string,
  head: string,
  paths: readonly string[],
  signal?: AbortSignal,
): Promise<boolean> {
  if (since === head) return true;
  const result = await execGit(
    ["rev-list", "-1", `${since}..${head}`, "--", ...paths],
    { cwd: root, signal, env: { GIT_LITERAL_PATHSPECS: "1" } },
  );
  if (result.exitCode !== 0) {
    throw new Error(
      `git rev-list failed (exit ${result.exitCode}): ${result.stderr.trim()}`,
    );
  }
  return result.stdout.trim() === "";
}

/**
 * Brings the repository's own index up to `sha` for the scope only, so the
 * committed paths do not show as staged changes that revert the commit.
 * Entries outside the scope are not touched.
 */
async function syncScopeIndex(
  root: string,
  sha: string,
  paths: readonly string[],
  signal?: AbortSignal,
): Promise<void> {
  const sync = await execGit(["reset", "-q", sha, "--", ...paths], {
    cwd: root,
    signal,
    env: { GIT_LITERAL_PATHSPECS: "1" },
  });
  if (sync.exitCode !== 0) {
    throw new Error(
      `HEAD is at ${sha}, but the index could not be updated for the scope (exit ${sync.exitCode}): ${sync.stderr.trim()}. ` +
        `Re-run commit_selected to finish: it finds the scope committed and updates the index`,
    );
  }
}

export async function runInspectSelected(
  args: InspectSelectedArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.inspect_selected",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const signal = ctx.signal;
        const facts = await readRepoFacts(globals.repoPath, signal);
        await assertNoOperationInProgress(facts.root, signal);

        const { selection } = await readSelection(
          facts.root,
          facts.head,
          args.paths,
          { signal, requireMatch: true },
        );
        const baseline = await readBaseline(
          facts.root,
          facts.objectFormat,
          args.paths,
          selection,
          signal,
        );

        const snapshot: SelectionSnapshot = {
          repoRoot: realPathOrSelf(facts.root),
          scope: args.scope,
          objectFormat: facts.objectFormat,
          head: facts.head,
          paths: args.paths,
          changes: selection.changes,
          scopeEntries: selection.scopeEntries,
          scopeDigest: selection.scopeDigest,
          targetTree: selection.targetTree,
          scopeIndexDigest: await canonicalScopeDigest(
            baseline.scopeIndexEntries,
          ),
          partiallyStaged: baseline.partiallyStaged,
          unrelatedStaged: baseline.unrelatedStaged,
          unrelatedIndexDigest: baseline.unrelatedIndexDigest,
          unrelatedWorktreeDigest: baseline.unrelatedWorktreeDigest,
          empty: selection.changes.length === 0,
          inspectedAt: new Date().toISOString(),
        };

        span.setAttribute(Attr.METHOD, "inspect_selected");
        span.setAttribute(Attr.REPO_PATH, facts.root);

        ctx.logger.info(
          `scope '${args.scope}': ${selection.changes.length} change(s) to commit, ${baseline.unrelatedStaged.length} unrelated staged path(s) left alone`,
        );

        const handle = await ctx.writeResource(
          "selectionSnapshot",
          snapshotName(args.scope),
          snapshot,
          { tags: { method: "inspect_selected", scope: args.scope } },
        );
        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

export async function runCommitSelected(
  args: CommitSelectedArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.commit_selected",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const signal = ctx.signal;
        const scope = args.scope;
        const snapshot = await readSnapshot(ctx, scope);
        const facts = await readRepoFacts(globals.repoPath, signal);
        const root = facts.root;
        if (!samePath(realPathOrSelf(root), snapshot.repoRoot)) {
          throw new Error(
            `the selection snapshot for scope '${scope}' was taken in ${snapshot.repoRoot}, not ${root}`,
          );
        }
        const paths = snapshot.paths;

        const { result } = await readSelection(root, facts.head, paths, {
          signal,
          whileStaged: async (index, selection) => {
            if (selection.scopeDigest !== snapshot.scopeDigest) {
              throw staleError(
                scope,
                "the selected files changed in the working tree",
              );
            }
            // The working tree still matches the snapshot and HEAD already
            // holds it: an earlier run, or someone else, committed the scope.
            if (selection.headDigest === snapshot.scopeDigest) {
              return { kind: "noop" as const };
            }
            if (facts.head !== snapshot.head) {
              throw staleError(
                scope,
                `HEAD moved from ${snapshot.head} to ${facts.head}`,
              );
            }
            const baseline = await readBaseline(
              root,
              facts.objectFormat,
              paths,
              selection,
              signal,
            );
            if (
              baseline.unrelatedIndexDigest !== snapshot.unrelatedIndexDigest
            ) {
              throw staleError(
                scope,
                "staged changes outside the scope changed",
              );
            }
            if (
              baseline.partiallyStaged.length > 0 && !args.allowPartiallyStaged
            ) {
              throw new Error(
                `selected paths have staged content that differs from both HEAD and the working tree, which committing would discard: ${
                  baseline.partiallyStaged.join(", ")
                }. Pass allowPartiallyStaged to commit the working-tree content anyway`,
              );
            }
            await assertNoOperationInProgress(root, signal);
            if (selection.targetTree !== snapshot.targetTree) {
              throw staleError(scope, "the target tree changed");
            }

            const commitArgv: string[] = [];
            if (globals.authorName) {
              commitArgv.push("-c", `user.name=${globals.authorName}`);
            }
            if (globals.authorEmail) {
              commitArgv.push("-c", `user.email=${globals.authorEmail}`);
            }
            commitArgv.push("commit-tree", selection.targetTree);
            if (!isZeroOid(facts.head)) commitArgv.push("-p", facts.head);
            // commit-tree ignores commit.gpgSign, which git commit (and the
            // commit method) honour; ask for a signature explicitly.
            if (await wantsSignature(root, signal)) commitArgv.push("-S");
            commitArgv.push("-m", args.message);

            const dates = resolveCommitDates(args);
            const commitEnv: Record<string, string> = {};
            if (dates.authorDate) commitEnv.GIT_AUTHOR_DATE = dates.authorDate;
            if (dates.committerDate) {
              commitEnv.GIT_COMMITTER_DATE = dates.committerDate;
            }
            const sha = (await git(commitArgv, {
              cwd: root,
              signal,
              env: Object.keys(commitEnv).length > 0 ? commitEnv : undefined,
            })).trim();

            // The expected old value makes this a compare-and-swap: a HEAD that
            // moved after the checks above is refused, not overwritten.
            const subject = args.message.split("\n")[0];
            await git(
              [
                "update-ref",
                "-m",
                `commit (selected): ${subject}`,
                "HEAD",
                sha,
                facts.head,
              ],
              { cwd: index.call.cwd, signal },
            );
            return { kind: "committed" as const, sha, baseline };
          },
        });
        if (!result) throw new Error("commit_selected produced no outcome");

        let receipt: SelectedCommitResult;
        if (result.kind === "committed") {
          await syncScopeIndex(root, result.sha, paths, signal);
          const info = await readCommitInfo(root, result.sha, signal);
          receipt = {
            scope,
            repoRoot: snapshot.repoRoot,
            inspectedHead: snapshot.head,
            status: "committed",
            ownCommit: true,
            sha: info.sha,
            parent: info.parents[0] ?? "",
            tree: info.tree,
            paths,
            scopeDigest: snapshot.scopeDigest,
            message: args.message,
            authorDate: info.authorDate,
            committerDate: info.committerDate,
            unrelatedIndexDigest: result.baseline.unrelatedIndexDigest,
            unrelatedWorktreeDigest: result.baseline.unrelatedWorktreeDigest,
            committedAt: new Date().toISOString(),
          };
          ctx.logger.info(
            `committed scope '${scope}' as ${info.sha.substring(0, 8)}`,
          );
        } else {
          if (isZeroOid(facts.head)) {
            throw new Error("commit_selected found nothing to commit");
          }
          const previous = await readReceipt(ctx, scope);
          // The earlier receipt, when its commit still holds this content and
          // is still in HEAD's history. A commit that was reset away and
          // garbage-collected makes merge-base fail; fall back to HEAD then.
          // Only a missing commit means "fall back"; any other failure
          // (cancellation, git not starting) propagates.
          const holdsIt = async (sha: string) =>
            sha === facts.head ||
            (await commitExists(root, sha, signal) &&
              await isAncestorOf(root, sha, facts.head, signal));
          // Same content, paths and repository: a content digest alone is
          // shared by every deletion-only scope.
          const samePaths = (a: readonly string[], b: readonly string[]) =>
            a.length === b.length &&
            [...a].sort().every((p, i) => p === [...b].sort()[i]);
          const earlier = previous &&
              previous.scopeDigest === snapshot.scopeDigest &&
              samePaths(previous.paths, snapshot.paths) &&
              previous.repoRoot === snapshot.repoRoot &&
              await holdsIt(previous.sha) &&
              // Same content can come back after the scope changed and changed
              // back; then the earlier commit (and its evidence) is not the one
              // HEAD's scope came from.
              await scopeUntouchedSince(
                root,
                previous.sha,
                facts.head,
                paths,
                signal,
              )
            ? previous
            : null;
          const info = await readCommitInfo(
            root,
            earlier?.sha ?? facts.head,
            signal,
          );
          const { selection } = await readSelection(
            root,
            facts.head,
            paths,
            { signal },
          );
          const baseline = await readBaseline(
            root,
            facts.objectFormat,
            paths,
            selection,
            signal,
          );

          // HEAD moved since inspection and now holds the scope, but the index
          // still has the entries it had at inspection: an earlier run moved
          // HEAD and then failed to update the index. Finish that update. When
          // HEAD has not moved, any difference is the user's own staging (a
          // git rm --cached, say) and is left alone, as it is when the index
          // changed some other way since inspection. A receipt from this same
          // inspection proves the update already finished (receipts are
          // written only after it), so staging done since then is the user's
          // too and is never reset.
          const indexDigest = await canonicalScopeDigest(
            baseline.scopeIndexEntries,
          );
          const alreadyUpdated = earlier !== null &&
            earlier.inspectedHead === snapshot.head;
          if (
            !alreadyUpdated &&
            facts.head !== snapshot.head &&
            indexDigest !== selection.headDigest
          ) {
            if (indexDigest !== snapshot.scopeIndexDigest) {
              throw new Error(
                `HEAD already holds scope '${scope}', but the index differs from HEAD inside the scope and changed after inspect_selected; it was left alone. Run inspect_selected again`,
              );
            }
            // The index is unchanged since inspection, so the snapshot's
            // partially staged paths are exact. (Measured now, every scope path
            // would look partially staged: the index still holds the old HEAD.)
            if (
              snapshot.partiallyStaged.length > 0 && !args.allowPartiallyStaged
            ) {
              throw new Error(
                `HEAD already holds scope '${scope}', but updating the index would discard staged content that differs from both HEAD and the working tree: ${
                  snapshot.partiallyStaged.join(", ")
                }. Pass allowPartiallyStaged to update it anyway`,
              );
            }
            // Writing the index mid-merge or mid-rebase is refused here too,
            // as it is before a commit.
            await assertNoOperationInProgress(root, signal);
            await syncScopeIndex(root, facts.head, paths, signal);
            ctx.logger.info(
              `updated the index for scope '${scope}' to HEAD ${
                facts.head.substring(0, 8)
              }`,
            );
          }

          // A commit this scope produced: recorded by an earlier receipt, or
          // built from this very snapshot (a run whose index update failed
          // wrote no receipt). Its evidence — the commit-time state of the
          // unrelated work — is kept, so verify_selected still checks against
          // it rather than against the state at this re-run.
          const inspected = isZeroOid(snapshot.head) ? "" : snapshot.head;
          const fromSnapshot = (info.parents[0] ?? "") === inspected &&
            info.tree === snapshot.targetTree;
          receipt = {
            scope,
            repoRoot: snapshot.repoRoot,
            inspectedHead: earlier?.inspectedHead ?? snapshot.head,
            status: "noop",
            ownCommit: (earlier?.ownCommit ?? false) || fromSnapshot,
            sha: info.sha,
            parent: info.parents[0] ?? "",
            tree: info.tree,
            paths,
            scopeDigest: snapshot.scopeDigest,
            message: info.message,
            authorDate: info.authorDate,
            committerDate: info.committerDate,
            // Without an earlier receipt, a commit built from this snapshot
            // was checked against the snapshot's unrelated index digest, and
            // the failed index update touched only the scope, so that digest
            // is the commit-time one. The snapshot's worktree digest is the
            // closest record of the working tree at commit time.
            unrelatedIndexDigest: earlier?.unrelatedIndexDigest ??
              (fromSnapshot
                ? snapshot.unrelatedIndexDigest
                : baseline.unrelatedIndexDigest),
            unrelatedWorktreeDigest: earlier?.unrelatedWorktreeDigest ??
              (fromSnapshot
                ? snapshot.unrelatedWorktreeDigest
                : baseline.unrelatedWorktreeDigest),
            committedAt: earlier?.committedAt ?? new Date().toISOString(),
          };
          ctx.logger.info(
            `scope '${scope}' is already committed in ${
              info.sha.substring(0, 8)
            }; nothing to do`,
          );
        }

        span.setAttribute(Attr.METHOD, "commit_selected");
        span.setAttribute(Attr.COMMIT_SHA, receipt.sha);

        const handle = await ctx.writeResource(
          "selectedCommitResult",
          receiptName(scope),
          receipt,
          {
            tags: {
              method: "commit_selected",
              scope,
              status: receipt.status,
              sha: receipt.sha,
            },
          },
        );
        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}

export async function runVerifySelected(
  args: VerifySelectedArgs,
  ctx: GitContext,
): Promise<{ dataHandles: DataHandle[] }> {
  return await getTracer().startActiveSpan(
    "git.verify_selected",
    async (span) => {
      try {
        const globals = resolveGlobalArgs(ctx.globalArgs);
        const signal = ctx.signal;
        const scope = args.scope;
        // The receipt alone: a later inspect_selected under the same scope
        // name replaces the snapshot, but not what this commit was checked
        // against.
        const receipt = await readReceipt(ctx, scope);
        if (!receipt) {
          throw new Error(
            `no commit receipt for scope '${scope}': run commit_selected first`,
          );
        }
        const facts = await readRepoFacts(globals.repoPath, signal);
        const root = facts.root;
        if (!samePath(realPathOrSelf(root), receipt.repoRoot)) {
          throw new Error(
            `the commit receipt for scope '${scope}' was written in ${receipt.repoRoot}, not ${root}`,
          );
        }
        const paths = receipt.paths;

        let info: CommitInfo;
        try {
          info = await readCommitInfo(root, receipt.sha, signal);
        } catch (error) {
          throw new Error(
            `scope '${scope}' failed verification: ${receipt.sha} is not a readable commit (${
              error instanceof Error ? error.message : String(error)
            })`,
          );
        }

        // Every check runs, so one failure lists every mismatch at once.
        const checks: { name: string; passed: boolean }[] = [];
        const mismatches: string[] = [];
        const check = (name: string, passed: boolean, why: string) => {
          checks.push({ name, passed });
          if (!passed) mismatches.push(why);
        };

        const parent = info.parents[0] ?? "";
        check(
          "parent",
          parent === receipt.parent,
          `${info.sha} has parent ${parent || "(none)"}, the receipt says ${
            receipt.parent || "(none)"
          }`,
        );
        check(
          "tree",
          info.tree === receipt.tree,
          `${info.sha} has tree ${info.tree}, the receipt says ${receipt.tree}`,
        );

        if (receipt.ownCommit) {
          const inspected = isZeroOid(receipt.inspectedHead)
            ? ""
            : receipt.inspectedHead;
          check(
            "parent-is-inspected-head",
            parent === inspected,
            `${info.sha} has parent ${
              parent || "(none)"
            }, but the scope was inspected at ${
              inspected || "an unborn branch"
            }`,
          );
          const diffArgv = [
            "diff-tree",
            "-r",
            "-z",
            "--name-only",
            "--no-renames",
            "--no-commit-id",
          ];
          if (parent === "") diffArgv.push("--root", info.sha);
          else diffArgv.push(parent, info.sha);
          const touched = (await git(diffArgv, { cwd: root, signal }))
            .split("\0").filter((p) => p !== "");
          const outside = touched.filter((p) => !inScope(p, paths));
          check(
            "scope-only",
            outside.length === 0,
            `${info.sha} changes paths outside the scope: ${
              outside.join(", ")
            }`,
          );
        }

        const committed = await readTreeScope(root, info.sha, paths, signal);
        check(
          "scope-content",
          committed.digest === receipt.scopeDigest,
          `${info.sha} does not hold the inspected content of the scope`,
        );

        const headIsCommit = facts.head === info.sha;
        check(
          "reachable-from-head",
          headIsCommit ||
            (!isZeroOid(facts.head) &&
              await isAncestorOf(root, info.sha, facts.head, signal)),
          `${info.sha} is not HEAD (${facts.head}) or an ancestor of it`,
        );

        const baseline = await readBaseline(
          root,
          facts.objectFormat,
          paths,
          {
            headEntries: committed.entries,
            scopeEntries: committed.entries,
            baseTree: info.tree,
          },
          signal,
        );
        check(
          "index-matches-commit",
          (await canonicalScopeDigest(baseline.scopeIndexEntries)) ===
            committed.digest,
          `the index does not match ${info.sha} inside the scope`,
        );
        check(
          "unrelated-staged-preserved",
          baseline.unrelatedIndexDigest === receipt.unrelatedIndexDigest,
          "staged changes outside the scope differ from when the scope was committed",
        );
        check(
          "unrelated-worktree-preserved",
          baseline.unrelatedWorktreeDigest === receipt.unrelatedWorktreeDigest,
          "working-tree changes outside the scope differ from when the scope was committed",
        );

        if (mismatches.length > 0) {
          throw new Error(
            `scope '${scope}' failed verification:\n- ${
              mismatches.join("\n- ")
            }`,
          );
        }

        span.setAttribute(Attr.METHOD, "verify_selected");
        span.setAttribute(Attr.COMMIT_SHA, info.sha);
        ctx.logger.info(
          `verified scope '${scope}' in ${info.sha.substring(0, 8)}`,
        );

        const handle = await ctx.writeResource(
          "selectedCommitVerification",
          `selected-verification-${scope}`,
          {
            scope,
            sha: info.sha,
            parent,
            tree: info.tree,
            head: facts.head,
            headIsCommit,
            checks,
            verifiedAt: new Date().toISOString(),
          },
          { tags: { method: "verify_selected", scope } },
        );
        return { dataHandles: [handle] };
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error instanceof Error ? error.message : String(error),
        });
        throw error;
      } finally {
        span.end();
      }
    },
  );
}
