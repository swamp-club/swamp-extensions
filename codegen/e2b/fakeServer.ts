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
  readonly secrets = new Map<string, Doc>();
  readonly templates = new Map<string, Doc>();
  readonly volumes = new Map<string, Doc>();
  /** What is in the volumes: bytes, or null for a directory */
  readonly content = new Map<string, Uint8Array | null>();
  /** Files uploaded for builds, by their hash */
  readonly uploads = new Map<string, Uint8Array>();
  /** How a build ends: never, or well, or with this reason */
  buildEnds: "never" | "well" | string = "well";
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
      volumeMounts: body.volumeMounts ?? [],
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
    const binary = type.includes("octet-stream") ||
      path.startsWith("/store/") ||
      path.startsWith("/volumecontent/") && req.method === "PUT";
    const text = binary ? "" : new TextDecoder().decode(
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
    if (path.startsWith("/volumecontent/")) {
      const answer = this.#volumeContent(req, url, path, content);
      return fault?.lose ? this.#lost() : answer;
    }
    if (path.startsWith("/store/")) {
      if (req.headers.has("x-api-key")) return refuse(400, "key sent along");
      if (url.searchParams.get("signature") !== "signed") {
        return refuse(403, "unsigned");
      }
      this.uploads.set(path.slice("/store/".length), content);
      return new Response();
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
    if (path.startsWith("/volumes")) {
      return this.#volumes(method, path.slice("/volumes/".length), body);
    }
    if (path.startsWith("/secrets")) {
      return this.#secrets(method, path.slice("/secrets/".length), query, body);
    }
    if (/^\/(v\d\/)?templates/.test(path)) {
      const answer = this.#templates(method, path, query, body);
      if (answer) return answer;
    }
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
      const known = template === "base" || this.snapshots.has(template) ||
        [...this.templates.values()].some(({ name }) => name === template);
      if (!known) {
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
      return Response.json(
        JSON.parse(JSON.stringify(answer, (key, value) =>
          // A header with a randomized placeholder is left out.
          key === "headers"
            ? Object.fromEntries(
              Object.entries(value as Doc).filter(([, text]) =>
                !String(text).includes("e2b.secrets.v2.")
              ),
            )
            : value)),
      );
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

  #volumes(method: string, id: string, body: Doc): Response {
    // This list has no pages.
    const shown = [...this.volumes.values()]
      .map(({ volumeID, name }) => ({ volumeID, name }));
    if (!id && method === "GET") return Response.json(shown);
    if (!id) {
      if (shown.some(({ name }) => name === body.name)) {
        return refuse(400, `Volume with name '${body.name}' already exists`);
      }
      const volumeID = `vol-${this.#next++}`;
      const doc = { volumeID, name: body.name, token: `token-${volumeID}` };
      this.volumes.set(volumeID, doc);
      return Response.json(doc, { status: 201 });
    }
    const doc = this.volumes.get(id);
    if (!doc) return refuse(404, "Volume not found");
    if (method === "GET") return Response.json(doc);
    this.volumes.delete(id);
    return new Response(null, { status: 204 });
  }

  #volumeContent(
    req: Request,
    url: URL,
    route: string,
    content: Uint8Array,
  ): Response {
    const [, , id, what] = route.split("/");
    if (
      req.headers.has("x-api-key") ||
      req.headers.get("authorization") !==
        `Bearer ${this.volumes.get(id)?.token}`
    ) return refuse(401, "bad token");
    const path = `/${(url.searchParams.get("path") ?? "").replace(/^\/+/, "")}`;
    const missing = () =>
      Response.json({ code: "PATH_NOT_FOUND", message: "no such file" }, {
        status: 404,
      });
    const entry = (path: string) => {
      const bytes = this.content.get(path);
      return {
        name: path.split("/").at(-1),
        path,
        type: bytes ? "file" : "directory",
        size: bytes?.length ?? 6144,
        mode: 0o666,
      };
    };
    if (req.method === "PUT") {
      const parts = path.split("/").slice(1, -1);
      parts.forEach((_, i) =>
        this.content.set(`/${parts.slice(0, i + 1).join("/")}`, null)
      );
      this.content.set(path, content);
      return Response.json(entry(path), { status: 201 });
    }
    if (what === "dir") {
      const depth = Number(url.searchParams.get("depth"));
      const top = path === "/" ? "" : path;
      return Response.json(
        [...this.content.keys()].filter((one) =>
          one.startsWith(`${top}/`) &&
          one.slice(top.length + 1).split("/").length <= depth
        ).map(entry),
      );
    }
    if (!this.content.has(path)) return missing();
    if (req.method === "DELETE") {
      for (const one of this.content.keys()) {
        if (one === path || one.startsWith(`${path}/`)) {
          this.content.delete(one);
        }
      }
      return new Response(null, { status: 204 });
    }
    if (what === "path") return Response.json(entry(path));
    const bytes = this.content.get(path);
    // The real one breaks the connection for a directory.
    return bytes ? new Response(bytes as BodyInit) : this.#lost();
  }

  #secrets(
    method: string,
    id: string,
    query: URLSearchParams,
    body: Doc,
  ): Response {
    if (!id && method === "GET") {
      return this.#page([...this.secrets.values()], query);
    }
    const doc = [...this.secrets.values()].find(({ secretID, name }) =>
      secretID === id || name === (id || String(body.name)).toLowerCase()
    );
    if (!id) {
      if (doc) {
        return refuse(409, "Secret cannot be modified in its current state");
      }
      if (body.value === "refused") {
        return refuse(400, `bad value ${body.value}`);
      }
      const name = String(body.name).toLowerCase();
      const randomizedPlaceholder = body.randomizedPlaceholder ?? false;
      const created = {
        secretID: `sec_${this.#next++}`,
        name,
        currentVersion: 1,
        metadata: body.metadata ?? {},
        randomizedPlaceholder,
        placeholder: `\${e2b.secrets.${
          randomizedPlaceholder ? "v2.random" : name
        }}`,
      };
      this.secrets.set(created.secretID, created);
      return Response.json(created, { status: 201 });
    }
    if (!doc) return refuse(404, "Secret not found");
    if (method === "DELETE") {
      this.secrets.delete(String(doc.secretID));
      return new Response(null, { status: 204 });
    }
    if (method === "GET") return Response.json(doc);
    doc.currentVersion = Number(doc.currentVersion) + 1;
    if (body.metadata) doc.metadata = body.metadata;
    const { placeholder: _, ...answer } = doc;
    return Response.json(answer);
  }

  /** Adds a template, as if made elsewhere. */
  addTemplate(name: string): Doc {
    const doc: Doc = { templateID: `tpl${this.#next++}`, name, tags: {} };
    this.templates.set(String(doc.templateID), doc);
    return doc;
  }

  #templates(
    method: string,
    path: string,
    query: URLSearchParams,
    body: Doc,
  ): Response | undefined {
    const done = () => new Response(null, { status: 204 });
    const missing = () => refuse(404, "Template not found");
    const find = (id: string) =>
      [...this.templates.values()].find(({ templateID, name }) =>
        templateID === id || name === id
      );
    const shown = ({ templateID, name, status, public: open }: Doc) => ({
      templateID,
      names: [`team/${name}`],
      public: open ?? false,
      buildStatus: status,
      createdBy: { id: "1", email: "someone@example.com" },
    });
    if (path === "/v3/templates") {
      const doc = find(String(body.name)) ??
        this.addTemplate(String(body.name));
      const buildID = `build${this.#next++}`;
      const tags = body.tags ?? ["default"];
      for (const tag of tags as string[]) (doc.tags as Doc)[tag] = buildID;
      Object.assign(doc, { status: "waiting", buildID, reads: 0 });
      const { templateID } = doc;
      return Response.json({ templateID, buildID, tags }, { status: 202 });
    }
    if (path === "/v2/templates") {
      return this.#page([...this.templates.values()].map(shown), query);
    }
    if (path === "/templates/tags") {
      const [name, tag] = String(body.name ?? body.target).split(":");
      const tags = find(name)?.tags as Doc | undefined;
      if (!tags || (tag && !tags[tag])) return missing();
      for (const one of body.tags as string[]) {
        if (tag) tags[one] = tags[tag];
        else if (one === "default") {
          return refuse(400, "Cannot delete the 'default' tag");
        } else delete tags[one];
      }
      return tag ? Response.json({ tags: body.tags }, { status: 201 }) : done();
    }
    const [, id, rest = ""] =
      path.match(/^(?:\/v2)?\/templates\/([^/]+)(?:\/(.+))?$/) ?? [];
    const doc = find(id);
    if (!doc) {
      if (method === "DELETE") return undefined;
      // A snapshot can be read as a template, but is not listed as one.
      const snapshot = this.snapshots.has(`${id}:default`);
      return snapshot
        ? Response.json({ templateID: id, names: [] })
        : missing();
    }
    if (rest === "tags") {
      return this.#page(
        Object.entries(doc.tags as Doc).map(([tag, buildID]) => ({
          tag,
          buildID,
        })),
        query,
      );
    }
    if (rest.startsWith("files/")) {
      const hash = rest.slice("files/".length);
      return Response.json({
        present: this.uploads.has(hash),
        url: `${this.url}/store/${hash}?signature=signed`,
      }, { status: 201 });
    }
    if (rest.endsWith("/status")) {
      const log = ["[base] FROM", "[1/1] RUN it", "[1/1] [stderr]: oh no"].map((
        message,
        i,
      ) => ({ message, step: i ? "1" : "base", level: "info" }));
      const from = Number(query.get("logsOffset") ?? 0);
      const ended = Number(doc.reads) > 0 && this.buildEnds !== "never";
      doc.reads = Number(doc.reads) + 1;
      if (ended) doc.status = this.buildEnds === "well" ? "ready" : "error";
      return Response.json({
        status: doc.status,
        logEntries: log.slice(from, from + 2),
        ...(doc.status === "error"
          ? { reason: { message: this.buildEnds, step: "1" } }
          : {}),
      });
    }
    if (rest.startsWith("builds/")) {
      if (doc.status !== "waiting") {
        return refuse(400, "build is not in waiting state");
      }
      doc.status = "building";
      return new Response(null, { status: 202 });
    }
    if (method === "PATCH") doc.public = body.public;
    if (method === "DELETE") {
      this.templates.delete(String(doc.templateID));
      return done();
    }
    return Response.json(shown(doc));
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
