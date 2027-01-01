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
import { parse } from "@std/yaml";
import type { Repo } from "../harness.ts";
import { block } from "./output_set_up.ts";

interface Block {
  type: string;
  text?: { type: string; text: string };
  elements?: { action_id: string; value: string }[];
}
interface Message {
  ts: string;
  text: string;
  blocks: Block[];
}

/** What Slack does with messages, as far as an output sees: errors are 200. */
export class Slack {
  static readonly TOKEN = "xoxb-TOPSECRET";
  readonly messages: Message[] = [];
  readonly asked: string[] = [];
  /** Errors to give instead of doing the next requests. */
  readonly errors: string[] = [];
  /** Called when a message was posted, and before that is answered. */
  onPosted: () => Promise<void> = () => Promise.resolve();
  readonly #server = Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen() {} },
    (request) => this.#answer(request),
  );

  close(): Promise<void> {
    return this.#server.shutdown();
  }

  /** Adds the README's output, sent to this Slack instead. */
  async connect(repo: Repo, channel = "C1"): Promise<void> {
    const host = `127.0.0.1:${this.#server.addr.port}`;
    await repo.must("vault", "create", "local_encryption", "ops");
    await repo.sh(
      `printf %s '${Slack.TOKEN}' | swamp vault put ops slack-bot`,
    );
    const text = (await block("slack"))
      .replaceAll("https://slack.com", `http://${host}`)
      .replaceAll("CHANNEL", channel);
    await repo.create("@swamp/factory/output-http", "slack", {
      ...parse(text) as Record<string, unknown>,
      hosts: [host],
      allowHttp: true,
    });
    await repo.run("slack", "open");
  }

  /** Works out what the item's question should show, and shows it. */
  async outputs(repo: Repo, item: string): Promise<void> {
    await repo.runType("@swamp/factory/outputs", "open", `${item}-outputs`, {
      settings: parse(await block("slack-purpose")),
    });
    await repo.run(`${item}-outputs`, "render");
    await repo.run("slack", "deliver", { item, purpose: "approval_owner" });
  }

  /** The value of the only button there is, or undefined without one. */
  button(): string | undefined {
    return this.messages.flatMap(({ blocks }) => blocks)
      .flatMap(({ elements }) => elements ?? [])
      .find(({ action_id }) => action_id === "factory_answer")?.value;
  }

  async #answer(request: Request): Promise<Response> {
    const method = new URL(request.url).pathname.replace("/api/", "");
    this.asked.push(method);
    const no = (error: string) => Response.json({ ok: false, error });
    if (request.headers.get("authorization") !== `Bearer ${Slack.TOKEN}`) {
      return no("invalid_auth");
    }
    const { channel, ts, text, blocks } = await request.json();
    const error = this.errors.shift();
    if (blocks.some(({ text }: Block) => text && !text.text.trim())) {
      return no("invalid_blocks");
    }
    if (error) return no(error);
    if (channel !== "C1") return no("channel_not_found");
    const message = this.messages.find((one) => one.ts === ts);
    if (method === "chat.update") {
      if (!message) return no("message_not_found");
      Object.assign(message, { text, blocks });
      return Response.json({ ok: true, channel, ts });
    }
    if (method !== "chat.postMessage") return no("unknown_method");
    const made = `17000000${this.messages.length}.000100`;
    this.messages.push({ ts: made, text, blocks });
    await this.onPosted();
    return Response.json({ ok: true, channel, ts: made });
  }
}
