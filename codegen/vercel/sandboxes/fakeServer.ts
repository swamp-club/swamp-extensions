// A stand-in for Vercel's sandbox API, for tests. It keeps sandboxes, sessions
// and snapshots in memory and runs commands for real, in a temporary folder
// that plays the part of the sandbox's working directory.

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
  message?: string;
  /** Do it, but lose the answer */
  lose?: boolean;
  /** Answer, but break the connection after this many characters */
  cutAfter?: number;
  times?: number;
}

interface Session {
  id: string;
  sandbox: string;
  status: string;
  createdAt: number;
  timeout: number;
  networkPolicy?: unknown;
}

interface Running {
  doc: Doc;
  frames: { stream: string; data: unknown }[];
  finished: Promise<number>;
  kill(): void;
}

const json = (body: unknown, status = 200) => Response.json(body, { status });
const noProject = () =>
  refuse(404, "not_found", "Could not find project: other");
const refuse = (status: number, code: string, message = code) =>
  json({ error: { code, message } }, status);

export class FakeVercel {
  readonly sandboxes = new Map<string, Doc>();
  readonly sessions = new Map<string, Session>();
  readonly snapshots = new Map<string, Doc>();
  readonly requests: Recorded[] = [];
  readonly faults: Fault[] = [];
  /** How many reads a sandbox takes to go from stopping to stopped */
  stopsAfterReads = 0;
  /** Longest a session may last, as a plan limits it */
  maxSessionMs = Infinity;
  pageSize = 2;
  readonly cwd: string;
  readonly url: string;
  readonly #commands = new Map<string, Running>();
  readonly #server: Deno.HttpServer<Deno.NetAddr>;
  #next = 1;
  #readsLeft = 0;

  constructor() {
    this.cwd = Deno.makeTempDirSync({ prefix: "fake-vercel-" });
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
    await Deno.remove(this.cwd, { recursive: true });
  }

  /** Requests in the form "POST /v4/sandboxes". */
  calls(match?: RegExp): string[] {
    return this.requests.map(({ method, path }) => `${method} ${path}`)
      .filter((call) => !match || match.test(call));
  }

  endSession(name: string): void {
    const session = this.sessions.get(
      String(this.sandboxes.get(name)!.currentSessionId),
    )!;
    session.status = "stopped";
    this.sandboxes.get(name)!.status = "stopped";
  }

  #id(prefix: string): string {
    return `${prefix}_${this.#next++}`;
  }

  #start(sandbox: Doc): Session {
    const session: Session = {
      id: this.#id("sbx"),
      sandbox: String(sandbox.name),
      status: "running",
      createdAt: Date.now(),
      timeout: Number(sandbox.timeout ?? 300_000),
      networkPolicy: sandbox.networkPolicy,
    };
    this.sessions.set(session.id, session);
    sandbox.currentSessionId = session.id;
    sandbox.status = "running";
    return session;
  }

  #snapshot(session: Session, creationMethod: string): Doc {
    const snapshot = {
      id: this.#id("snap"),
      sourceSessionId: session.id,
      region: "iad1",
      status: "created",
      sizeBytes: 123,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      creationMethod,
      sandbox: session.sandbox, // for the filter; the API does not return it
    };
    this.snapshots.set(snapshot.id, snapshot);
    this.sandboxes.get(session.sandbox)!.currentSnapshotId = snapshot.id;
    return snapshot;
  }

  #stop(session: Session): void {
    session.status = "stopped";
    const sandbox = this.sandboxes.get(session.sandbox)!;
    this.#readsLeft = this.stopsAfterReads;
    sandbox.status = this.#readsLeft > 0 ? "stopping" : "stopped";
    for (const { doc, kill } of this.#commands.values()) {
      if (doc.sessionId === session.id) kill();
    }
  }

  #describe(sandbox: Doc): Doc {
    const session = this.sessions.get(String(sandbox.currentSessionId));
    const { env: _env, source: _source, ports, projectId: _p, ...rest } =
      sandbox;
    return {
      sandbox: { ...rest, networkId: null },
      routes: ((ports ?? []) as number[]).map((port) => ({
        port,
        subdomain: `sb-${port}`,
        url: `https://sb-${port}.vercel.run`,
      })),
      session: session && this.#sessionDoc(session),
    };
  }

  #sessionDoc({ sandbox, ...session }: Session): Doc {
    return {
      ...session,
      cwd: this.cwd,
      projectId: "prj_1",
      sourceSandboxName: sandbox,
    };
  }

  async #handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const bytes = new Uint8Array(await req.arrayBuffer());
    const isJson = req.headers.get("content-type") === "application/json";
    const recorded: Recorded = {
      method: req.method,
      path: url.pathname,
      query: Object.fromEntries(url.searchParams),
      headers: req.headers,
      body: isJson && bytes.length
        ? JSON.parse(new TextDecoder().decode(bytes))
        : undefined,
    };
    this.requests.push(recorded);
    const call = `${req.method} ${url.pathname}`;
    const fault = this.faults.find(({ match }) => match.test(call));
    if (fault) {
      fault.times = (fault.times ?? 1) - 1;
      if (fault.times === 0) this.faults.splice(this.faults.indexOf(fault), 1);
      if (fault.status) {
        return refuse(
          fault.status,
          fault.code ?? "failed",
          fault.message,
        );
      }
    }
    if (req.headers.get("authorization") !== "Bearer test-token") {
      return refuse(403, "forbidden", "Not authorized");
    }
    if (
      req.method === "POST" && !isJson &&
      req.headers.get("content-type") !== "application/gzip"
    ) return new Response("Unsupported Media Type", { status: 415 });
    const resp = await this.#route(recorded, bytes);
    if (fault?.lose || fault?.cutAfter !== undefined) {
      const text = fault.lose ? "" : await resp.text();
      if (fault.lose) await resp.body?.cancel();
      return new Response(
        new ReadableStream({
          async start(controller) {
            controller.enqueue(
              new TextEncoder().encode(text.slice(0, fault.cutAfter) || " "),
            );
            // Lets the start of the answer arrive before the break.
            await new Promise((resolve) => setTimeout(resolve, 20));
            controller.error(new Error("cut"));
          },
        }),
        { status: resp.status, headers: resp.headers },
      );
    }
    return resp;
  }

  async #route(
    { method, path, query, headers, body = {} }: Recorded,
    bytes: Uint8Array,
  ): Promise<Response> {
    const parts = path.split("/").slice(3).map(decodeURIComponent);
    if (path === "/v4/sandboxes" && method === "POST") {
      return this.#create(body);
    }
    if (parts.length === 0) return this.#list(query);
    if (parts[0] === "snapshots") {
      return this.#snapshots(method, query, parts[1]);
    }
    if (parts[0] === "sessions") {
      const session = this.sessions.get(parts[1]);
      if (!session) return refuse(404, "not_found");
      // A finished command can still be read, like on Vercel.
      if (session.status !== "running" && method === "POST") {
        const { status } = this.sandboxes.get(session.sandbox) ?? {};
        return status === "stopping"
          ? refuse(422, "sandbox_stopping")
          : refuse(410, "sandbox_stopped");
      }
      return await this.#session(session, method, parts.slice(2), {
        query,
        headers,
        body,
        bytes,
      });
    }
    const project = query.projectId;
    if (project !== "prj_1") return noProject();
    const sandbox = this.sandboxes.get(parts[0]);
    if (!sandbox) return refuse(404, "not_found");
    if (parts[1] === "fork") {
      return this.#create({
        ...sandbox,
        currentSessionId: undefined,
        ...body,
        projectId: project,
      });
    }
    if (method === "GET") {
      if (sandbox.status === "stopping" && --this.#readsLeft <= 0) {
        sandbox.status = "stopped";
      }
      let resumed = false;
      if (query.resume === "true" && sandbox.status !== "running") {
        if (sandbox.status === "stopping") {
          return refuse(422, "sandbox_stopping");
        }
        if (sandbox.persistent === false) {
          return refuse(400, "snapshot_not_found", "Cannot resume sandbox");
        }
        this.#start(sandbox);
        resumed = true;
      }
      return json({ ...this.#describe(sandbox), resumed });
    }
    if (method === "PATCH") {
      Object.assign(sandbox, body);
      return json(this.#describe(sandbox));
    }
    this.sandboxes.delete(parts[0]);
    if (query.deleteOrphanSnapshots === "true") {
      for (const snapshot of this.snapshots.values()) {
        if (snapshot.sandbox === parts[0]) snapshot.status = "deleted";
      }
    }
    return json(this.#describe(sandbox));
  }

  #create(body: Doc): Response {
    const name = String(body.name);
    if (body.projectId !== "prj_1") return noProject();
    if (this.sandboxes.has(name)) return refuse(409, "conflict");
    const sandbox: Doc = { persistent: true, ...body, createdAt: Date.now() };
    this.sandboxes.set(name, sandbox);
    this.#start(sandbox);
    return json(this.#describe(sandbox));
  }

  #page(items: Doc[], key: string, cursor?: string): Response {
    const from = Number(cursor ?? 0);
    const next = from + this.pageSize;
    return json({
      [key]: items.slice(from, next),
      pagination: {
        count: this.pageSize,
        next: next < items.length ? String(next) : null,
      },
    });
  }

  #list(query: Record<string, string>): Response {
    if (query.project !== "prj_1") return noProject();
    if (query.namePrefix && query.sortBy !== "name") {
      return refuse(400, "bad_request", "namePrefix needs sortBy=name");
    }
    const items = [...this.sandboxes.values()]
      .filter(({ name }) => String(name).startsWith(query.namePrefix ?? ""))
      .map((sandbox) => this.#describe(sandbox).sandbox as Doc);
    return this.#page(items, "sandboxes", query.cursor);
  }

  #snapshots(
    method: string,
    query: Record<string, string>,
    id?: string,
  ): Response {
    if (!id) {
      return this.#page(
        [...this.snapshots.values()].filter(({ sandbox }) =>
          !query.name || sandbox === query.name
        ),
        "snapshots",
        query.cursor,
      );
    }
    const snapshot = this.snapshots.get(id);
    if (!snapshot) return refuse(404, "not_found");
    if (method === "DELETE") snapshot.status = "deleted";
    return json({ snapshot });
  }

  async #session(
    session: Session,
    method: string,
    [action, id, detail]: string[],
    { query, headers, body, bytes }: {
      query: Record<string, string>;
      headers: Headers;
      body: Doc;
      bytes: Uint8Array;
    },
  ): Promise<Response> {
    switch (action) {
      case "stop": {
        const persistent =
          this.sandboxes.get(session.sandbox)!.persistent !== false;
        if (persistent) this.#snapshot(session, "automatic");
        this.#stop(session);
        return json({ session: this.#sessionDoc(session) });
      }
      case "snapshot": {
        const snapshot = this.#snapshot(session, "manual");
        this.#stop(session);
        return json({ session: this.#sessionDoc(session), snapshot }, 201);
      }
      case "extend-timeout": {
        const timeout = session.timeout + Number(body.duration);
        if (timeout > this.maxSessionMs) {
          return refuse(400, "bad_request", "Longer than the plan allows");
        }
        session.timeout = timeout;
        return json({ session: this.#sessionDoc(session) });
      }
      case "network-policy":
        session.networkPolicy = body;
        return json({ session: this.#sessionDoc(session) });
      case "fs": {
        if (id === "read") {
          const file = String(body.path).startsWith("/")
            ? String(body.path)
            : `${body.cwd}/${body.path}`;
          return new Response(await Deno.readFile(file), {
            headers: { "content-type": "application/octet-stream" },
          });
        }
        const tar = new Deno.Command("tar", {
          args: ["-xzf", "-", "-C", headers.get("x-cwd") ?? this.cwd],
          stdin: "piped",
          stderr: "null",
        }).spawn();
        const writer = tar.stdin.getWriter();
        await writer.write(bytes);
        await writer.close();
        return (await tar.status).success ? json({}) : refuse(400, "bad_tar");
      }
    }
    if (method === "POST") {
      return json({ command: this.#run(session, body) });
    }
    const command = this.#commands.get(id);
    if (!command) return refuse(404, "not_found");
    if (detail === "logs") {
      await command.finished;
      return new Response(
        command.frames.map((frame) => JSON.stringify(frame) + "\n").join(""),
        { headers: { "content-type": "application/x-ndjson" } },
      );
    }
    if (query.wait === "true") await command.finished;
    return json({ command: command.doc });
  }

  #run(session: Session, body: Doc): Doc {
    const doc: Doc = {
      id: this.#id("cmd"),
      name: body.command,
      args: body.args,
      sessionId: session.id,
      startedAt: Date.now(),
      exitCode: null,
    };
    const child = new Deno.Command(String(body.command), {
      args: body.args as string[],
      cwd: String(body.cwd ?? this.cwd),
      env: {
        ...this.sandboxes.get(session.sandbox)?.env as Record<string, string>,
        ...body.env as Record<string, string>,
      },
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
    }).spawn();
    const kill = () => {
      try {
        child.kill("SIGKILL");
      } catch { /* it has ended */ }
    };
    const timer = setTimeout(kill, Number(body.timeout));
    const frames: Running["frames"] = [];
    const finished = child.output().then(({ code, stdout, stderr }) => {
      clearTimeout(timer);
      // Two frames for stdout, so a cut can fall between them.
      const text = new TextDecoder().decode(stdout);
      const half = Math.ceil(text.length / 2);
      for (
        const [stream, data] of [
          ["stdout", text.slice(0, half)],
          ["stderr", new TextDecoder().decode(stderr)],
          ["stdout", text.slice(half)],
        ]
      ) if (data) frames.push({ stream, data });
      if (session.status !== "running") {
        frames.push({
          stream: "error",
          data: { code: "sandbox_stream_closed", message: "closed" },
        } as never);
      }
      doc.exitCode = code;
      doc.durationMs = Date.now() - Number(doc.startedAt);
      return code;
    });
    this.#commands.set(String(doc.id), { doc: doc, frames, finished, kill });
    return { ...doc };
  }
}
