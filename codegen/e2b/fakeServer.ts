// A stand-in for E2B, for tests: the API that manages sandboxes and the
// service inside them, at one address. It answers as the real one was seen to
// (see codegen/designs/e2b.md), and runs commands for real, in a temporary
// folder that plays the part of the home directory.

type Doc = Record<string, unknown>;

export interface Recorded {
  method: string;
  path: string;
  query: Record<string, string>;
  headers: Headers;
  body: Doc | undefined;
}

/** Makes matching requests go wrong, once unless `times` says otherwise. */
export interface Fault {
  match: RegExp;
  /** Answer this instead of doing anything */
  status?: number;
  code?: string;
  headers?: Record<string, string>;
  /** Do it, but lose the answer */
  lose?: boolean;
  /** Answer, but break the connection part-way */
  cut?: boolean;
  times?: number;
}

interface Running {
  pid: number;
  finished: Promise<{ code: number; signal: boolean }>;
  kill(): void;
}

const refuse = (status: number, message: string, error_code?: string) =>
  Response.json({ code: status, message, error_code }, { status });
const missing = (id: string) =>
  refuse(404, `Sandbox "${id}" doesn't exist or you don't have access to it`);

function envelope(message: Doc, last = false): Uint8Array {
  const json = new TextEncoder().encode(JSON.stringify(message));
  const bytes = new Uint8Array(5 + json.length);
  bytes[0] = last ? 2 : 0;
  new DataView(bytes.buffer).setUint32(1, json.length);
  bytes.set(json, 5);
  return bytes;
}

export class FakeE2b {
  readonly sandboxes = new Map<string, Doc>();
  readonly snapshots = new Map<string, Doc>();
  readonly requests: Recorded[] = [];
  readonly faults: Fault[] = [];
  /** How many reads a sandbox takes to finish pausing */
  pausesAfterReads = 0;
  /** Longest a sandbox may run, as a plan limits it */
  maxRunMs = 3_600_000;
  /** Refuse to start commands, with this text */
  streamError = "";
  /** Forget commands as soon as they end */
  forgetful = false;
  pageSize = 2;
  readonly home: string;
  readonly url: string;
  readonly #answers = new Map<string, { body: string; answer: Response }>();
  readonly #commands = new Map<string, Running>();
  readonly #server: Deno.HttpServer<Deno.NetAddr>;
  #next = 1;
  #readsLeft = 0;

  constructor() {
    this.home = Deno.makeTempDirSync({ prefix: "fake-e2b-" });
    this.#server = Deno.serve({
      port: 0,
      hostname: "127.0.0.1",
      onListen: () => {},
      // Broken connections are deliberate here.
      onError: () => new Response(null, { status: 500 }),
    }, (req) => this.#handle(req));
    this.url = `http://127.0.0.1:${this.#server.addr.port}`;
  }

  async close(): Promise<void> {
    for (const command of this.#commands.values()) command.kill();
    await this.#server.shutdown();
    await Deno.remove(this.home, { recursive: true });
  }

  /** Requests in the form "POST /v2/sandboxes". */
  calls(match?: RegExp): string[] {
    return this.requests.map(({ method, path }) => `${method} ${path}`)
      .filter((call) => !match || match.test(call));
  }

  /** The sandbox with this name. */
  named(name: string): Doc {
    return [...this.sandboxes.values()].find(({ metadata }) =>
      (metadata as Doc)?.["swamp-name"] === name
    )!;
  }

  /** Adds a sandbox, as if made elsewhere. */
  add(body: Doc): Doc {
    const id = `i${String(this.#next++).padStart(19, "0")}`;
    const doc: Doc = {
      sandboxID: id,
      clientID: "client",
      templateID: String(body.templateID ?? "tpl").split(":")[0],
      alias: "base",
      cpuCount: 2,
      memoryMB: 512,
      diskSizeMB: 1024,
      envdVersion: "0.14.0",
      envdAccessToken: `envd-token-${id}`,
      state: "running",
      startedAt: new Date().toISOString(),
      metadata: body.metadata,
      network: { allowPublicTraffic: false, ...body.network as Doc },
      allowInternetAccess: body.allow_internet_access,
      lifecycle: { onTimeout: body.autoPause ? "pause" : "kill" },
      pausedRetentionSeconds: body.pausedRetentionSeconds ?? null,
      expiresAt: null,
      from: body.templateID,
    };
    this.sandboxes.set(id, doc);
    this.#runFor(doc, Number(body.timeout ?? 15));
    return doc;
  }

  #runFor(doc: Doc, seconds: number): void {
    const end = Math.min(
      Date.now() + seconds * 1000,
      Date.parse(String(doc.startedAt)) + this.maxRunMs,
    );
    doc.endAt = new Date(end).toISOString();
  }

  async #handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = decodeURIComponent(url.pathname);
    const content = new Uint8Array(await req.arrayBuffer());
    const type = req.headers.get("content-type") ?? "";
    const text = type.includes("octet-stream") ? "" : new TextDecoder().decode(
      type.includes("connect") ? content.subarray(5) : content,
    );
    const body = text ? JSON.parse(text) as Doc : undefined;
    this.requests.push({
      method: req.method,
      path,
      query: Object.fromEntries(url.searchParams),
      headers: req.headers,
      body,
    });
    const line = `${req.method} ${path}`;
    const fault = this.faults.find((fault) =>
      fault.match.test(line) && (fault.times ?? 1) > 0
    );
    if (fault) fault.times = (fault.times ?? 1) - 1;
    if (fault?.status) {
      const { status, code, headers } = fault;
      return Response.json(
        { code: status, message: "made to fail", error_code: code },
        { status, headers },
      );
    }

    if (path === "/files" || path.startsWith("/process.Process/")) {
      const answer = await this.#inside(req, url, path, body, content, fault);
      return fault?.lose ? this.#lost() : answer;
    }
    if (req.headers.get("x-api-key") !== "test-key") {
      return refuse(401, "Invalid API key");
    }
    const once = req.headers.get("idempotency-key");
    const known = once && this.#answers.get(once);
    if (known) {
      return known.body === text
        ? known.answer.clone()
        : refuse(409, "mismatch", "idempotency_request_mismatch");
    }
    const answer = this.#api(req.method, path, url.searchParams, body ?? {});
    if (once && answer.ok) {
      this.#answers.set(once, { body: text, answer: answer.clone() });
    }
    return fault?.lose ? this.#lost() : answer;
  }

  /** An answer whose connection breaks before it is complete. */
  #lost(): Response {
    return new Response(
      new ReadableStream({ pull: (c) => c.error(new Error("lost")) }),
    );
  }

  #page(items: Doc[], query: URLSearchParams): Response {
    const from = Number(query.get("nextToken") ?? 0);
    const to = from + this.pageSize;
    return Response.json(items.slice(from, to), {
      headers: to < items.length ? { "x-next-token": String(to) } : {},
    });
  }

  #api(
    method: string,
    path: string,
    query: URLSearchParams,
    body: Doc,
  ): Response {
    if (path === "/v2/sandboxes" && method === "GET") {
      const wanted = [
        ...new URLSearchParams(query.get("metadata") ?? ""),
      ];
      const states = (query.get("state") ?? "running").split(",");
      return this.#page(
        [...this.sandboxes.values()].filter((doc) =>
          states.includes(String(doc.state)) &&
          wanted.every(([key, value]) =>
            (doc.metadata as Doc | undefined)?.[key] === value
          )
        ).map(({ envdAccessToken: _, network: _n, from: _f, ...doc }) => doc),
        query,
      );
    }
    if (path === "/v2/sandboxes") {
      const template = String(body.templateID);
      if (template !== "base" && !this.snapshots.has(template)) {
        return refuse(404, `template '${template}' not found`);
      }
      const { sandboxID, envdAccessToken } = this.add(body);
      return Response.json({
        sandboxID,
        envdAccessToken,
        trafficAccessToken: "traffic-token",
        clientID: "client",
        templateID: "tpl",
        envdVersion: "0.14.0",
      }, { status: 201 });
    }
    if (path === "/snapshots") {
      const id = query.get("sandboxID");
      const name = query.get("name");
      return this.#page(
        [...this.snapshots.values()].filter((doc) =>
          (!id || doc.sandbox === id) &&
          (!name || String(doc.snapshotID).includes(name))
        ).map(({ snapshotID, names }) => ({ snapshotID, names })),
        query,
      );
    }
    if (path.startsWith("/templates/")) {
      const id = path.slice("/templates/".length);
      if (!this.snapshots.has(id)) return refuse(404, "template not found");
      if ([...this.sandboxes.values()].some(({ from }) => from === id)) {
        return refuse(400, "there are running sandboxes using it");
      }
      this.snapshots.delete(id);
      return new Response(null, { status: 204 });
    }

    const [, id, action] = path.match(
      /^(?:\/v2)?\/sandboxes\/([^/]+)(?:\/(.+))?$/,
    ) ?? [];
    const doc = this.sandboxes.get(id);
    if (!doc) return missing(id);
    const done = () => new Response(null, { status: 204 });
    if (!action) {
      if (method === "DELETE") {
        this.sandboxes.delete(id);
        return done();
      }
      if (doc.state === "paused" && !doc.pauseMode && this.#readsLeft-- <= 0) {
        doc.pauseMode = doc.saving;
      }
      const { from: _, saving: _s, ...answer } = doc;
      return Response.json(answer);
    }
    if (action === "paused-retention") {
      doc.pausedRetentionSeconds = body.pausedRetentionSeconds;
      return done();
    }
    if (action === "connect") {
      const status = doc.state === "running" ? 200 : 201;
      if (doc.state === "paused") {
        if (!doc.pauseMode) return refuse(409, "sandbox is pausing");
        doc.state = "running";
        doc.startedAt = new Date().toISOString();
        delete doc.pauseMode;
        this.#runFor(doc, Number(body.timeout));
      }
      return Response.json({ sandboxID: id }, { status });
    }
    if (action === "pause") {
      if (doc.state === "paused") return refuse(409, "already paused");
      doc.state = "paused";
      doc.saving = body.memory === false ? "filesystem" : "full";
      this.#readsLeft = this.pausesAfterReads;
      return done();
    }
    // The real one does not tell a paused sandbox from a missing one either.
    if (doc.state !== "running") return missing(id);
    if (action === "timeout") {
      this.#runFor(doc, Number(body.timeout));
      return done();
    }
    if (action === "network") {
      const { allow_internet_access, ...network } = body;
      doc.network = { allowPublicTraffic: false, ...network };
      doc.allowInternetAccess = allow_internet_access;
      return done();
    }
    if (action === "snapshots") {
      const snapshotID = body.name
        ? `team/${body.name}:default`
        : `snap${this.#next++}:default`;
      const names = body.name ? [`team/${body.name}`] : [];
      this.snapshots.set(snapshotID, { snapshotID, names, sandbox: id });
      return Response.json({ snapshotID, names }, { status: 201 });
    }
    return refuse(404, "no such path");
  }

  async #inside(
    req: Request,
    url: URL,
    path: string,
    body: Doc | undefined,
    content: Uint8Array,
    fault?: Fault,
  ): Promise<Response> {
    const id = req.headers.get("e2b-sandbox-id") ?? "";
    const doc = this.sandboxes.get(id);
    if (doc?.state !== "running") {
      return refuse(502, "The sandbox was not found");
    }
    if (
      req.headers.get("x-access-token") !== doc.envdAccessToken ||
      req.headers.get("e2b-sandbox-port") !== "49983"
    ) return refuse(401, "unauthenticated");
    if (path === "/files") {
      const file = url.searchParams.get("path")!;
      if (req.method === "POST") {
        await Deno.writeFile(file, content);
        return Response.json([{ path: file, type: "file" }]);
      }
      try {
        const bytes = await Deno.readFile(file);
        if (!fault?.cut) return new Response(bytes);
        return new Response(
          new ReadableStream({
            start: (c) => c.enqueue(bytes.slice(0, 1)),
            pull: (c) => c.error(new Error("cut")),
          }, { highWaterMark: 2 }),
        );
      } catch {
        return refuse(404, `path '${file}' does not exist`);
      }
    }
    const stream = (body: BodyInit) =>
      new Response(body, {
        headers: { "content-type": "application/connect+json" },
      });
    const error = (code: string, message: string) =>
      stream(envelope({ error: { code, message } }, true) as BodyInit);
    const process = body!.process as Doc;
    const tag = String(body!.tag ?? process.tag ?? crypto.randomUUID());
    if (path.endsWith("/Start")) {
      if (process.cwd === "/nope") {
        return error("invalid_argument", "cwd '/nope' does not exist");
      }
      if (this.streamError) return error("permission_denied", this.streamError);
      this.#run(tag, process);
    }
    const command = this.#commands.get(tag);
    if (!command) {
      return error("not_found", `process with tag ${tag} not found`);
    }
    return stream(
      new ReadableStream({
        start: async (c) => {
          c.enqueue(envelope({ event: { start: { pid: command.pid } } }));
          if (fault?.cut) {
            await new Promise((resolve) => setTimeout(resolve, 20));
            return c.error(new Error("cut"));
          }
          const { code, signal } = await command.finished;
          try {
            c.enqueue(envelope({
              event: {
                end: signal
                  ? { exitCode: -1, status: "signal: killed" }
                  // As in the real one, a 0 is left out.
                  : { ...(code ? { exitCode: code } : {}), exited: true },
              },
            }));
            c.enqueue(envelope({}, true));
            c.close();
          } catch { /* nobody is listening any more */ }
        },
      }),
    );
  }

  #run(tag: string, process: Doc): void {
    const args = process.args as string[];
    // The runtime looks for its marker in /proc, which not every machine that
    // runs these tests has.
    if (args[1].includes("/proc/")) {
      this.#commands.get(String(args[3]).split("=")[1])?.kill();
    }
    const child = new Deno.Command(String(process.cmd), {
      args,
      cwd: String(process.cwd ?? this.home),
      env: process.envs as Record<string, string>,
      stdin: "null",
      stdout: "null",
      stderr: "null",
    }).spawn();
    this.#commands.set(tag, {
      pid: child.pid,
      finished: child.status.then(({ code, signal }) => {
        if (this.forgetful) this.#commands.delete(tag);
        return { code, signal: signal !== null };
      }),
      kill: () => {
        try {
          child.kill("SIGKILL");
        } catch { /* it has ended */ }
      },
    });
  }
}
