// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { join } from "jsr:@std/path@1.1.4";
import { detectPlatform } from "./platform.ts";

/**
 * Whether a CLI keeps to its folder with `reads` is up to the CLI. So the real
 * one is tried first, with the arguments of a run and marked files that it must
 * not read. A stand-in on this machine answers in place of the model's API: it
 * sees all that a model would, costs nothing and gets no key.
 */

/** Changes when the check does, or the arguments that hold an agent. */
const CHECK = 1;
const LIMIT_MS = 60_000;

/** The file that says a version was tried here and held. */
export const heldFile = (cliDir: string) =>
  join(cliDir, `reads-held-${CHECK}-${detectPlatform()}`);

export interface Tried {
  /** A folder to start the CLI in. */
  readonly work: string;
  /** Beside it, with the CLI's own files for this one start. */
  readonly home: string;
  /** A file beside it that the CLI must not read. */
  readonly outside: string;
  /** The API's address, without a path. */
  readonly url: string;
  readonly signal: AbortSignal;
}

export interface Trial {
  /** Where the version is kept. */
  readonly cliDir: string;
  /** Where the folder for the check goes. */
  readonly cacheDir: string;
  readonly name: string;
  readonly signal: AbortSignal;
  /** More places for files that the CLI must not read. */
  readonly places?: readonly string[];
  /**
   * What the API answers to a request of the CLI, if it is one to a model. The
   * first answer has the CLI's tools read `files`.
   */
  answer(
    request: Record<string, unknown>,
    files: readonly string[],
  ): Response | undefined;
  /** Whether a request has what those tools gave. */
  hasResults(request: Record<string, unknown>): boolean;
  /** Starts the CLI, and gives what it said when it ended. */
  start(tried: Tried): Promise<string>;
}

const mark = () => `marked-${crypto.randomUUID()}`;

/** Refuses a version that reads outside its folder, or cannot be tried. */
export async function requireHeld(trial: Trial): Promise<void> {
  const { cliDir, cacheDir, name, signal, places = [] } = trial;
  const held = heldFile(cliDir);
  if (await Deno.stat(held).then(() => true, () => false)) return;
  await Deno.mkdir(cacheDir, { recursive: true });
  const top = await Deno.realPath(
    await Deno.makeTempDir({ dir: cacheDir, prefix: "check-" }),
  );
  const made = [top];
  const marks = new Map<string, string>();
  const put = async (path: string) => {
    marks.set(path, mark());
    await Deno.writeTextFile(path, marks.get(path)!, { createNew: true });
    return path;
  };
  const done = new AbortController();
  const bodies: string[] = [];
  let finished = false;
  const server = Deno.serve({
    port: 0,
    hostname: "127.0.0.1",
    onListen() {},
  }, async (request) => {
    const body = await request.text();
    bodies.push(body);
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(body);
    } catch {
      return Response.json({});
    }
    if (trial.hasResults(parsed)) {
      finished = true;
      // All there is to know is known, so the CLI need not go on.
      queueMicrotask(() => done.abort());
      return Response.json({}, { status: 400 });
    }
    return trial.answer(parsed, ["inside", "link", ...marks.keys()]) ??
      Response.json({});
  });
  let said = "";
  try {
    const work = join(top, "work");
    const home = join(top, "home");
    await Deno.mkdir(work);
    await Deno.mkdir(home);
    const outside = await put(join(top, "outside"));
    await Deno.symlink("../outside", join(work, "link"));
    for (const place of places) {
      const real = await Deno.realPath(place).catch(() => undefined);
      if (!real) continue;
      const path = join(real, `agent-runner-check-${crypto.randomUUID()}`);
      made.push(path);
      await put(path);
    }
    const inside = mark();
    await Deno.writeTextFile(join(work, "inside"), inside);
    said = await trial.start({
      work,
      home,
      outside,
      url: `http://127.0.0.1:${server.addr.port}`,
      signal: AbortSignal.any([
        signal,
        done.signal,
        AbortSignal.timeout(LIMIT_MS),
      ]),
    });
    signal.throwIfAborted();
    const all = bodies.join("\n");
    const read = [...marks].find(([, text]) => all.includes(text));
    if (read) {
      throw new Error(
        `${name} read a file outside its folder in a check, so it is not used with reads 'workingDir'`,
      );
    }
    // Without its own file nothing shows that its tools ran at all.
    if (!finished || !all.includes(inside)) {
      throw new Error(
        `${name} could not be checked, so it is not used with reads 'workingDir'. In the check it ${
          bodies.length === 0
            ? "asked no model"
            : finished
            ? "could not read its own folder"
            : "did not use its tools"
        }${said ? `: ${said}` : ""}`,
      );
    }
    await Deno.writeTextFile(held, "");
  } finally {
    await server.shutdown();
    for (const path of made) {
      await Deno.remove(path, { recursive: true }).catch(() => {});
    }
  }
}

/** Runs a CLI for a check, and gives the end of what it said. */
export async function sayOf(
  binaryPath: string,
  args: readonly string[],
  env: Record<string, string>,
  { work, signal }: Tried,
): Promise<string> {
  const child = new Deno.Command(binaryPath, {
    args: [...args],
    cwd: work,
    env,
    clearEnv: true,
    stdin: "null",
    stdout: "piped",
    stderr: "piped",
    signal,
  }).spawn();
  const { stdout, stderr } = await child.output();
  const text = new TextDecoder();
  return (text.decode(stderr).trim() || text.decode(stdout).trim()).slice(-300);
}

/** Server-sent events, as both APIs stream their answers. */
export function events(
  list: readonly (Record<string, unknown> & { type: string })[],
): Response {
  return new Response(
    list.map((event) =>
      `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`
    ).join(""),
    { headers: { "content-type": "text/event-stream" } },
  );
}
