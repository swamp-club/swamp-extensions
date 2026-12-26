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

interface Pull {
  number: number;
  title: string;
  body: string;
  state: string;
  head: { ref: string };
  base: { ref: string };
}

/** What GitHub and Forgejo document of pull requests, as far as an output sees. */
export class Forge {
  static readonly TOKEN = "forge-TOPSECRET";
  readonly pulls: Pull[] = [];
  readonly asked: string[] = [];
  /** Breaks off the answer to the next one that makes something. */
  breaksNext = false;
  readonly #server = Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen() {} },
    (request) => this.#answer(request),
  );

  close(): Promise<void> {
    return this.#server.shutdown();
  }

  /** Adds the README's output, sent to this forge instead. */
  async connect(
    repo: Repo,
    kind: "github" | "forgejo" = "github",
  ): Promise<void> {
    const host = `127.0.0.1:${this.#server.addr.port}`;
    await repo.must("vault", "create", "local_encryption", "ops");
    await repo.sh(
      `printf %s '${Forge.TOKEN}' | swamp vault put ops forge-token`,
    );
    const text = (await block(`pull-request-${kind}`)).replaceAll(
      /https:\/\/(api\.github|git\.example)\.com/g,
      `http://${host}`,
    );
    const settings = parse(text) as Record<string, unknown>;
    await repo.create("@swamp/factory/output-http", "forge", {
      ...settings,
      hosts: [host],
      allowHttp: true,
      timeoutSeconds: 1,
    });
    await repo.run("forge", "open");
  }

  /** Works out what the item's pull request should show, and shows it. */
  async outputs(repo: Repo, item: string): Promise<void> {
    await repo.runType("@swamp/factory/outputs", "open", `${item}-outputs`, {
      settings: parse(await block("pull-request-purpose")),
    });
    await repo.run(`${item}-outputs`, "render");
    await repo.run("forge", "deliver", { item, purpose: "pull_request" });
  }

  async #answer(request: Request): Promise<Response> {
    const { pathname, searchParams } = new URL(request.url);
    this.asked.push(`${request.method} ${pathname}`);
    const say = (status: number, message: string) =>
      Response.json({ message }, { status });
    const [, isForgejo, id] = pathname.match(
      /^(\/api\/v1)?\/repos\/acme\/shop\/pulls(?:\/(\d+))?$/,
    ) ?? [];
    const token = `${isForgejo ? "token" : "Bearer"} ${Forge.TOKEN}`;
    if (request.headers.get("authorization") !== token) {
      return say(401, "Bad credentials");
    }
    const pull = this.pulls.find(({ number }) => String(number) === id);
    if (id && !pull) return say(404, "Not Found");
    if (request.method === "GET") {
      if (pull) return Response.json(pull);
      const head = searchParams.get("head")?.replace(/^acme:/, "");
      return Response.json(
        this.pulls.filter((one) => !head || one.head.ref === head),
      );
    }
    const body = await request.json();
    if (pull) {
      Object.assign(pull, body);
      return Response.json(pull);
    }
    if (this.pulls.some(({ head }) => head.ref === body.head)) {
      return say(422, "A pull request already exists");
    }
    const made = {
      number: this.pulls.length + 1,
      title: body.title,
      body: body.body,
      state: "open",
      head: { ref: body.head },
      base: { ref: body.base },
    };
    this.pulls.push(made);
    if (this.breaksNext) {
      this.breaksNext = false;
      return new Response("bad gateway", { status: 502 });
    }
    return Response.json(made, { status: 201 });
  }
}
