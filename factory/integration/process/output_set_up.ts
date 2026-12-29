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
import { assert } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { parse } from "@std/yaml";
import { filesInReadme, Repo, type Shared } from "../harness.ts";

const README = new URL("../../slots/output-http/README.md", import.meta.url);
export const BOT = "1001";
const CHANNEL = "2002";
export const PURPOSE = "incident_message";
export const WEBHOOK_TOKEN = "webhook-TOPSECRET";
export const BOT_TOKEN = "bot-TOPSECRET";

/** One of the README's blocks, by the name in its first line. */
export async function block(name: string): Promise<string> {
  const text = await Deno.readTextFile(fromFileUrl(README));
  const found = [...text.matchAll(/^```\w+\n# (\S+)\n([\s\S]*?)^```$/gm)]
    .find(([, found]) => found === name)?.[2];
  assert(found, `The README has no "${name}"`);
  return found;
}

interface Message {
  id: string;
  content: string;
  author: { id: string };
  nonce?: string;
}

/**
 * What Discord's API documents of messages, for a webhook and for a bot, as
 * far as an output can tell.
 */
export class Discord {
  messages: Message[] = [];
  /** Discord's own check covers only a few minutes. False is after them. */
  knowsNonces = true;
  /** What was asked, as `POST webhook` or `GET bot`. */
  readonly asked: string[] = [];
  readonly bodies: Record<string, unknown>[] = [];
  /** Everyone it would have notified. */
  readonly notified: string[] = [];
  /** Instead of answering the next requests. */
  readonly answers: Response[] = [];
  /** Called when a request was handled, and before it is answered. */
  onHandled: (asked: string) => Promise<void> | void = () => {};
  /** Other webhooks that exist, by token. */
  readonly webhooks = new Set([WEBHOOK_TOKEN]);
  #next = 1;
  #server: Deno.HttpServer<Deno.NetAddr>;

  constructor(port = 0) {
    this.#server = Deno.serve(
      { hostname: "127.0.0.1", port, onListen() {} },
      (request) => this.#handle(request),
    );
  }

  get host(): string {
    return `127.0.0.1:${this.#server.addr.port}`;
  }

  /** Stops answering. A new one can be made on the same port. */
  close(): Promise<void> {
    return this.#server.shutdown();
  }

  texts(): string[] {
    return this.messages.map(({ content }) => content);
  }

  async #handle(request: Request): Promise<Response> {
    const { pathname, searchParams } = new URL(request.url);
    const isBot = pathname.startsWith("/api/v10/channels/");
    const asked = `${request.method} ${isBot ? "bot" : "webhook"}`;
    this.asked.push(asked);
    const body = request.body ? await request.json() : {};
    const answer = this.answers.shift() ??
      this.#answer(request, pathname, searchParams, body, isBot);
    await this.onHandled(asked);
    return answer;
  }

  #answer(
    request: Request,
    pathname: string,
    search: URLSearchParams,
    body: Record<string, unknown>,
    isBot: boolean,
  ): Response {
    const error = (status: number, code: number, message: string) =>
      Response.json({ code, message }, { status });
    let messageId: string | undefined;
    if (isBot) {
      if (request.headers.get("authorization") !== `Bot ${BOT_TOKEN}`) {
        return error(401, 0, "401: Unauthorized");
      }
      const [, channel, id] =
        pathname.match(/^\/api\/v10\/channels\/(\w+)\/messages(?:\/(\w+))?$/) ??
          [];
      if (channel !== CHANNEL) return error(404, 10003, "Unknown Channel");
      messageId = id;
    } else {
      const [, token, id] = pathname.match(
        /^\/api\/webhooks\/1\/([\w-]+)(?:\/messages\/(\w+))?$/,
      ) ??
        [];
      if (!this.webhooks.has(token)) {
        return error(404, 10015, "Unknown Webhook");
      }
      messageId = id;
    }
    if (request.method === "GET") {
      if (messageId) {
        const message = this.messages.find(({ id }) => id === messageId);
        return message
          ? Response.json(message)
          : error(404, 10008, "Unknown Message");
      }
      const limit = Number(search.get("limit") ?? 50);
      return Response.json(this.messages.toReversed().slice(0, limit));
    }
    this.bodies.push(body);
    const content = String(body.content ?? "");
    if (!content || content.length > 2000) {
      return error(400, 50035, "Invalid Form Body");
    }
    // Without allowed_mentions Discord goes by the text.
    const { parse } = (body.allowed_mentions ?? { parse: ["everyone"] }) as {
      parse: string[];
    };
    if (parse.includes("everyone") && /@(everyone|here)/.test(content)) {
      this.notified.push(content);
    }
    if (request.method === "PATCH") {
      const message = this.messages.find(({ id }) => id === messageId);
      if (!message) return error(404, 10008, "Unknown Message");
      message.content = content;
      return Response.json(message);
    }
    const nonce = body.nonce as string | undefined;
    if (nonce && nonce.length > 25) return error(400, 50035, "Nonce too long");
    const same = this.knowsNonces && body.enforce_nonce &&
      this.messages.find((message) => message.nonce === nonce);
    if (same) return Response.json(same);
    const message = {
      id: String(9000 + this.#next++),
      content,
      author: { id: isBot ? BOT : "webhook" },
      ...(nonce ? { nonce } : {}),
    };
    this.messages.push(message);
    // Only asked to wait does a webhook say what it made.
    return isBot || search.get("wait") === "true"
      ? Response.json(message)
      : new Response(null, { status: 204 });
  }
}

/** The README's settings, sent to this Discord instead. */
export async function settingsFor(
  kind: "webhook" | "bot",
  host: string,
): Promise<Record<string, unknown>> {
  const text = (await block(`discord-${kind}`))
    .replaceAll("https://discord.com", `http://${host}`)
    .replaceAll("CHANNEL", CHANNEL).replaceAll('"BOT"', `"${BOT}"`);
  const settings = parse(text) as Record<string, unknown>;
  return { ...settings, hosts: [host], allowHttp: true };
}

/** Opens an item as a source does: swamp evaluates no text that comes so. */
const OPENER = `
import { z } from "npm:zod@4.6.7";
export const model = {
  type: "@demo/opener",
  version: "2026.12.24.1",
  globalArguments: z.object({}),
  resources: {},
  methods: {
    go: {
      description: "Open an item with this title, given as character codes",
      arguments: z.object({ item: z.string(), codes: z.array(z.number()) }),
      execute: async (
        { item, codes }: { item: string; codes: number[] },
        context: { runModel(call: unknown): Promise<{ ok: boolean }> },
      ) => {
        const { ok } = await context.runModel({
          definition: item,
          method: "open",
          arguments: { title: String.fromCharCode(...codes) },
        });
        if (!ok) throw new Error("refused");
        return { dataHandles: [] };
      },
    },
  },
};
`;

/** A repo with the README's process, output and workflows. */
export class Incidents {
  private constructor(readonly repo: Repo, public discord: Discord) {}

  static async with(
    kind: "webhook" | "bot",
    test: (incidents: Incidents) => Promise<void>,
    changes: Record<string, unknown> = {},
    shared?: Shared,
    /** Another factory's channel, which that one closes. */
    theirs?: Discord,
  ): Promise<void> {
    const files = {
      ...await filesInReadme("ledgers/outputs/README.md"),
      "opener.ts": OPENER,
    };
    const discord = theirs ?? new Discord();
    let incidents: Incidents | undefined;
    try {
      await Repo.with(
        async (repo) => {
          incidents = new Incidents(repo, discord);
          await repo.must("vault", "create", "local_encryption", "ops");
          await repo.sh(
            `printf %s 'http://${discord.host}/api/webhooks/1/${WEBHOOK_TOKEN}' | swamp vault put ops discord-webhook
           printf %s '${BOT_TOKEN}' | swamp vault put ops discord-bot`,
          );
          await repo.create("@swamp/factory/output-http", "discord", {
            ...await settingsFor(kind, discord.host),
            ...changes,
          });
          await repo.run("discord", "open");
          for (
            const name of ["outputs", "outputs-again", "outputs-reconcile"]
          ) {
            await repo.workflow(name, await block(name));
          }
          await test(incidents);
        },
        files,
        shared,
      );
    } finally {
      if (!theirs) await (incidents?.discord ?? discord).close();
    }
  }

  /** The same incidents in another checkout, which shares the datastore. */
  clone(test: (incidents: Incidents) => Promise<void>): Promise<void> {
    return this.repo.clone((repo) => test(new Incidents(repo, this.discord)));
  }

  create(item: string): Promise<void> {
    return this.repo.create("@swamp/factory/item", item);
  }

  /** An open incident. Nothing is shown yet. */
  async open(item: string, title: string): Promise<void> {
    await this.create(item);
    await this.repo.create("@demo/opener", `open-${item}`);
    const codes = Array.from(title, (character) => character.charCodeAt(0));
    await this.repo.run(`open-${item}`, "go", { item, codes });
  }

  async outputs(item: string): Promise<void> {
    await this.repo.must(
      ...["workflow", "run", "outputs", "--input", `item=${item}`],
    );
  }

  note(item: string): Promise<Record<string, unknown>> {
    return this.repo.summary(item, "outputs", `out_${PURPOSE}`);
  }

  /** Makes everything that waits due, without waiting for it. */
  async passed(item: string): Promise<void> {
    const until = Number(
      await this.repo.data(`${item}-outputs`, "state-main").then((state) => {
        const it = (state.purposes as Record<string, {
          attempt: { until: string } | null;
          nextAt: string | null;
        }>)[PURPOSE];
        return Math.max(
          ...[it.attempt?.until, it.nextAt].map((time) =>
            time ? Date.parse(time) : 0
          ),
        );
      }),
    );
    const wait = until - Date.now();
    if (wait > 0) {
      await new Promise((resolve) => setTimeout(resolve, wait + 50));
    }
  }
}

export const ITEM = "incident-1";
export const RUN = ["workflow", "run", "outputs", "--input", `item=${ITEM}`];

/** Kills a run of the workflow when Discord did this, before it can say so. */
export async function killedAt(
  incidents: Incidents,
  asked: string,
): Promise<void> {
  const { repo, discord } = incidents;
  const log = await Deno.makeTempFile({ dir: repo.dir });
  let isReached = false;
  const started = Promise.withResolvers<Deno.ChildProcess>();
  discord.onHandled = async (what) => {
    if (what !== asked) return;
    isReached = true;
    discord.onHandled = () => {};
    const process = await started.promise;
    // The log's shell has made way for swamp, so this is swamp itself.
    process.kill("SIGKILL");
    await process.status;
  };
  const process = repo.startInto(log, ...RUN);
  started.resolve(process);
  await process.status;
  discord.onHandled = () => {};
  if (!isReached) {
    throw new Error(
      `No ${asked} before it ended:\n${await Deno.readTextFile(log)}`,
    );
  }
}

/** Runs the workflows until nothing is under way, as the schedule would. */
export async function settled(incidents: Incidents): Promise<void> {
  await incidents.outputs(ITEM);
  await incidents.passed(ITEM);
  await incidents.outputs(ITEM);
}
