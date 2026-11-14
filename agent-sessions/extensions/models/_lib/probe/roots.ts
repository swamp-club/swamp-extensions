/**
 * Where other coding agents keep their history, as the README's "Agent
 * support" section records it (swamp-club#4752): the probe's built-in roots.
 * Each root names its agent and how sure the research is; a root whose files
 * are known to be encrypted or binary is still probed for layout and size.
 *
 * @module
 */

import { join } from "jsr:@std/path@1.1.4";

/** One place an agent may keep history. */
export interface ProbeRoot {
  /** A short slug: names the data item and the Markdown file. */
  readonly agent: string;
  /** The agent, for people. */
  readonly label: string;
  readonly path: string;
  /** How the path is shown: its default spelled with `~`, never a user's own override. */
  readonly display: string;
  /** What the research says about this root, for the report. */
  readonly note: string;
}

/** Files the probe never opens, whatever root they sit under: credentials and settings, not history. */
export const NEVER_OPEN = new Set([
  "secrets.json",
  "user_token",
  "session.json",
  "settings.json",
  "auth.json",
  "credentials.json",
  "mcp_config.json",
  "mcp.json",
  // Typed prompts (Amp's, and other agents'), not sessions.
  "history.jsonl",
  "hooks.json",
]);

/** Folders the probe never enters: memories and rules, not history. */
export const NEVER_ENTER = new Set(["memories", "rules"]);

/**
 * Whether a folder is never entered: memories and rules anywhere, and
 * Codeium's code index (`.codeium/database`), which is not history.
 */
export function neverEnter(path: string): boolean {
  const parts = path.replaceAll("\\", "/").split("/");
  const name = parts.at(-1) ?? "";
  return NEVER_ENTER.has(name) ||
    (name === "database" && parts.at(-2) === ".codeium");
}

interface Env {
  get(key: string): string | undefined;
}

/**
 * The built-in roots on this machine, for pi, Amp, Windsurf (Cascade and its
 * hook transcripts) and Devin Desktop's local sessions. Codeium's IDE plugins
 * run Windsurf's language server and have no history root of their own
 * known, so they are covered by the Windsurf roots.
 */
export function builtInRoots(env: Env, home: string | undefined): ProbeRoot[] {
  const roots: ProbeRoot[] = [];
  const add = (r: ProbeRoot) => {
    if (!roots.some((x) => x.path === r.path)) roots.push(r);
  };
  const piSessions = env.get("PI_CODING_AGENT_SESSION_DIR");
  const piAgent = env.get("PI_CODING_AGENT_DIR");
  if (piSessions) {
    add({
      agent: "pi",
      label: "pi",
      path: piSessions,
      display: "$PI_CODING_AGENT_SESSION_DIR",
      note: "pi's session folder, moved by PI_CODING_AGENT_SESSION_DIR.",
    });
  } else if (piAgent) {
    add({
      agent: "pi",
      label: "pi",
      path: join(piAgent, "sessions"),
      display: "$PI_CODING_AGENT_DIR/sessions",
      note: "pi's session folder under PI_CODING_AGENT_DIR.",
    });
  } else if (home) {
    add({
      agent: "pi",
      label: "pi",
      path: join(home, ".pi", "agent", "sessions"),
      display: "~/.pi/agent/sessions",
      note:
        "pi's session folder: one JSONL file per session under a folder named for its working directory (confirmed from pi's source).",
    });
  }
  const xdgData = env.get("XDG_DATA_HOME");
  const dataHome = xdgData ??
    (home ? join(home, ".local", "share") : undefined);
  const dataDisplay = xdgData ? "$XDG_DATA_HOME" : "~/.local/share";
  if (dataHome) {
    add({
      agent: "amp",
      label: "Amp",
      path: join(dataHome, "amp", "threads"),
      display: `${dataDisplay}/amp/threads`,
      note:
        "Amp's local thread files, as community readers describe them. Threads live on Amp's servers; this folder may be a partial cache.",
    });
  }
  if (home) {
    add({
      agent: "windsurf",
      label: "Windsurf (Cascade)",
      path: join(home, ".codeium", "windsurf", "cascade"),
      display: "~/.codeium/windsurf/cascade",
      note:
        "Windsurf's Cascade conversations: encrypted protobuf, one file per conversation, so only layout and size can be read.",
    });
    add({
      agent: "windsurf-transcripts",
      label: "Windsurf (hook transcripts)",
      path: join(home, ".windsurf", "transcripts"),
      display: "~/.windsurf/transcripts",
      note:
        "JSONL transcripts Windsurf writes only when a transcript hook is set up; at most 100 files are kept.",
    });
  }
  const devin = env.get("DEVIN_SESSIONS_DIR");
  if (devin) {
    add({
      agent: "devin",
      label: "Devin Desktop",
      path: devin,
      display: "$DEVIN_SESSIONS_DIR",
      note: "Devin Desktop's local sessions, moved by DEVIN_SESSIONS_DIR.",
    });
  } else if (dataHome) {
    add({
      agent: "devin",
      label: "Devin Desktop",
      path: join(dataHome, "devin", "cli"),
      display: `${dataDisplay}/devin/cli`,
      note:
        "Devin Desktop's (formerly Windsurf) local sessions, a SQLite database whose schema is not published.",
    });
  }
  return roots;
}

/** A root the user named with `root`. */
export function customRoot(path: string, display: string): ProbeRoot {
  return {
    agent: "custom",
    label: "Another agent",
    path,
    display,
    note: "A root named with the root input.",
  };
}
