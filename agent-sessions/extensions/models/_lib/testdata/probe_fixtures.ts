/**
 * Synthetic history for the probe's tests, in the shapes the README's agent
 * support section records: a pi-like JSONL tree, an Amp-like folder of JSON
 * threads, a SQLite database (built at test time, never committed) and a
 * binary root. Every file is seeded with things that must never reach the
 * probe's output: prompts, secrets, emails, absolute home paths, the login
 * and host names, a project name repeated across sessions, a rare name and
 * an id that repeats in only two sessions.
 *
 * @module
 */

import { DatabaseSync } from "node:sqlite";
import { join } from "jsr:@std/path@1.1.4";
import type { Identity } from "../probe/shape.ts";

/** The login and host the fixtures pretend to run under. */
export const FIXTURE_USER = "fixtureuser";
export const FIXTURE_HOST = "fixture-host";
export const FIXTURE_HOME = `/home/${FIXTURE_USER}`;

export const FIXTURE_IDENTITY: Identity = {
  home: FIXTURE_HOME,
  names: [FIXTURE_USER, FIXTURE_HOST],
};

/** Prompts longer than the cut: none may appear whole. */
export const LONG_PROMPTS = [
  "Please refactor the quarterly-revenue reconciliation module so that it never double counts refunds issued after month end",
  "Write a migration that renames every customer_ledger column to the new naming scheme and backfills the archived invoices",
  "Investigate why the nightly export for the Porcupine Logistics account fails whenever the warehouse feed arrives late",
  "Draft release notes for version two of the billing service covering the proration changes and the new dunning schedule",
];

/** Secrets in the shapes the extension's redaction knows. */
export const SECRETS = [
  "ghp_FAKEfixture0123456789abcdefghijklmnop",
  "sk-ant-api03-FAKEfixtureKeyValue0123456789",
  "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJmaXh0dXJlIn0.c2lnbmF0dXJlZml4dHVyZQ",
  "AKIAFAKEFIXTURE01234",
];

/** Substrings that must not survive into the item or the Markdown. */
export const NEVER_SURVIVES = [
  ...SECRETS,
  "hunter2-fixture",
  "zelda.fixture@example.org",
  FIXTURE_USER,
  FIXTURE_HOST,
  "acme-client",
  "secret-plan",
  "Zebulon",
  "acct-77aa",
  "MIIfixturePrivateKeyBody",
  ...LONG_PROMPTS,
];

/** Short tokens that repeat across sessions as structure: they stay. */
export const KEPT_TOKENS = [
  "session",
  "message",
  "user",
  "assistant",
  "toolResult",
  "claude-sonnet-4-5",
  "anthropic",
];

const uuid = (n: number) =>
  `0000000${n}-aaaa-4bbb-8ccc-${String(n).padStart(12, "0")}`;

function piSession(i: number): string {
  const cwd = `${FIXTURE_HOME}/src/acme-client`;
  const at = (s: number) =>
    `2026-10-0${i + 1}T09:00:${String(s).padStart(2, "0")}.000Z`;
  const lines: unknown[] = [
    { type: "session", version: 3, id: uuid(i), timestamp: at(0), cwd },
    {
      type: "message",
      id: `m${i}1`,
      parentId: null,
      timestamp: at(1),
      project: "acme-client",
      message: {
        role: "user",
        content: [{
          type: "text",
          text: `${LONG_PROMPTS[i]}. My token is ${
            SECRETS[i]
          } and mail me at zelda.fixture@example.org; the password is hunter2-fixture`,
        }],
      },
    },
    {
      type: "message",
      id: `m${i}2`,
      parentId: `m${i}1`,
      timestamp: at(2),
      message: {
        role: "assistant",
        provider: "anthropic",
        model: "claude-sonnet-4-5",
        content: [{
          type: "toolCall",
          name: "bash",
          arguments: {
            command:
              `cat ${cwd}/docs/secret-plan.md && echo ${FIXTURE_USER}@${FIXTURE_HOST}`,
          },
        }],
        usage: { input: 1200 + i, output: 300 + i },
      },
    },
    {
      type: "message",
      id: `m${i}3`,
      parentId: `m${i}2`,
      timestamp: at(3),
      message: {
        role: "toolResult",
        content: [{
          type: "text",
          text:
            "-----BEGIN RSA PRIVATE KEY-----\nMIIfixturePrivateKeyBody\n-----END RSA PRIVATE KEY-----",
        }],
      },
    },
    {
      type: "message",
      id: `m${i}4`,
      parentId: `m${i}3`,
      timestamp: at(4),
      message: {
        role: "assistant",
        provider: "anthropic",
        model: "claude-sonnet-4-5",
        content: [{ type: "text", text: `Done. ${LONG_PROMPTS[(i + 1) % 4]}` }],
      },
    },
  ];
  // A rare name in one session, an id in two: neither repeats enough.
  if (i === 0) lines.push({ type: "label", id: "l0", author: "Zebulon" });
  if (i < 2) {
    lines.push({ type: "custom", id: `c${i}`, accountRef: "acct-77aa" });
  }
  return lines.map((l) => JSON.stringify(l)).join("\n") + "\n";
}

function ampThread(i: number): string {
  return JSON.stringify(
    {
      v: 12,
      id: `T-${uuid(i)}`,
      created: 1760000000000 + i * 1000,
      title: LONG_PROMPTS[i],
      env: {
        initial: {
          trees: [{ uri: `file://${FIXTURE_HOME}/src/acme-client` }],
          platform: { clientVersion: "0.0.1760000000-g01d6fa" },
        },
      },
      messages: [
        {
          role: "user",
          messageId: 1,
          content: [{ type: "text", text: `${LONG_PROMPTS[i]} ${SECRETS[i]}` }],
          meta: { sentAt: 1760000000000 + i * 1000 },
        },
        {
          role: "assistant",
          messageId: 2,
          content: [{
            type: "tool_use",
            name: "Bash",
            input: { cmd: `ls ${FIXTURE_HOME}/src/acme-client` },
          }],
          usage: { model: "claude-sonnet-4-5" },
        },
        {
          role: "user",
          messageId: 3,
          content: [{
            type: "tool_result",
            content: "secret-plan.md\nnotes.txt",
          }],
        },
        {
          role: "assistant",
          messageId: 4,
          content: [{ type: "text", text: LONG_PROMPTS[(i + 2) % 4] }],
          usage: { model: "claude-sonnet-4-5" },
        },
      ],
    },
    null,
    2,
  );
}

/** Builds a SQLite database of sessions and messages. */
export function writeSqliteFixture(path: string): void {
  const db = new DatabaseSync(path);
  try {
    db.exec(
      "CREATE TABLE sessions (id TEXT PRIMARY KEY, title TEXT, cwd TEXT, created_at TEXT)",
    );
    db.exec(
      "CREATE TABLE messages (id INTEGER PRIMARY KEY, session_id TEXT, role TEXT, content TEXT, meta TEXT, attachment BLOB)",
    );
    const addSession = db.prepare("INSERT INTO sessions VALUES (?, ?, ?, ?)");
    const addMessage = db.prepare(
      "INSERT INTO messages (session_id, role, content, meta, attachment) VALUES (?, ?, ?, ?, ?)",
    );
    for (let i = 0; i < 4; i++) {
      addSession.run(
        uuid(i),
        LONG_PROMPTS[i],
        `${FIXTURE_HOME}/src/acme-client`,
        `2026-10-0${i + 1}T10:00:00.000Z`,
      );
      for (const role of ["user", "assistant", "user", "assistant"]) {
        addMessage.run(
          uuid(i),
          role,
          role === "user"
            ? `${LONG_PROMPTS[i]} zelda.fixture@example.org ${
              SECRETS[(i + 1) % 4]
            }`
            : LONG_PROMPTS[(i + 3) % 4],
          JSON.stringify({ model: "claude-sonnet-4-5", host: FIXTURE_HOST }),
          new Uint8Array([0, 159, 146, 150, i]),
        );
      }
    }
  } finally {
    db.close();
  }
}

/** Where each fixture root is. */
export interface ProbeFixture {
  readonly dir: string;
  readonly pi: string;
  readonly amp: string;
  readonly sqlite: string;
  readonly binary: string;
}

/** Writes every fixture root into a temp folder. */
export async function writeProbeFixture(): Promise<ProbeFixture> {
  const dir = await Deno.makeTempDir({ prefix: "agent-sessions-probe-" });
  const pi = join(dir, "pi", "sessions");
  const project = join(pi, `--home-${FIXTURE_USER}-src-acme-client--`);
  await Deno.mkdir(project, { recursive: true });
  for (let i = 0; i < 4; i++) {
    await Deno.writeTextFile(
      join(project, `2026-10-0${i + 1}T09-00-00-000Z_${uuid(i)}.jsonl`),
      piSession(i),
    );
  }
  // Credentials beside history are never opened.
  await Deno.writeTextFile(
    join(pi, "secrets.json"),
    JSON.stringify({ token: SECRETS[0] }),
  );
  const amp = join(dir, "amp", "threads");
  await Deno.mkdir(amp, { recursive: true });
  for (let i = 0; i < 4; i++) {
    await Deno.writeTextFile(join(amp, `T-${uuid(i)}.json`), ampThread(i));
  }
  const sqliteDir = join(dir, "devin", "cli");
  await Deno.mkdir(sqliteDir, { recursive: true });
  writeSqliteFixture(join(sqliteDir, "sessions.db"));
  const binary = join(dir, "cascade");
  await Deno.mkdir(binary, { recursive: true });
  for (let i = 0; i < 3; i++) {
    const bytes = new Uint8Array(4096);
    for (let j = 0; j < bytes.length; j++) bytes[j] = (j * 31 + i * 7) % 256;
    await Deno.writeFile(join(binary, `${uuid(i)}.pb`), bytes);
  }
  return { dir, pi, amp, sqlite: sqliteDir, binary };
}
