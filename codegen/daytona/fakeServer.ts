// A stand-in for Daytona, for tests: the API that manages sandboxes and the
// service inside them, at one address. It answers as the real one was seen to
// (see codegen/designs/daytona.md), and runs commands for real, in a temporary
// folder that plays the part of the sandbox's disk.

type Doc = Record<string, unknown>;

export interface Recorded {
  method: string;
  path: string;
  query: Record<string, string>;
  headers: Headers;
  body: Doc | null | undefined;
  /** What a form carried as a file */
  file?: Uint8Array;
}

/** Makes matching requests go wrong, once unless `times` says otherwise. */
export interface Fault {
  match: RegExp;
  /** Answer this instead of doing anything */
  status?: number;
  code?: string;
  message?: string;
  /** Answer with this text and status 200 */
  text?: string;
  /** Wait this long before doing anything */
  delayMs?: number;
  headers?: Record<string, string>;
  /** Do it, but lose the answer */
  lose?: boolean;
  times?: number;
}

interface Command {
  doc: Doc;
  frames: { channel: string; data: string }[];
  finished: Promise<void>;
  kill(): void;
}

const refuse = (
  status: number,
  code: string,
  message = code,
  headers?: Record<string, string>,
) => Response.json({ code, message }, { status, headers });
const accepted = (doc: Doc) => Response.json(doc, { status: 202 });
const nothing = () => new Response(null, { status: 204 });

const base64 = (bytes: Uint8Array) => {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
};

export class FakeDaytona {
  readonly sandboxes = new Map<string, Doc>();
  readonly snapshots = new Map<string, Doc>();
  readonly images = new Map<string, Doc>();
  readonly secrets = new Map<string, Doc>();
  readonly volumes = new Map<string, Doc>();
  readonly registries = new Map<string, Doc>();
  /** What each image was made from, by which a repeat is recognised */
  readonly #contents = new Map<string, string>();
  readonly requests: Recorded[] = [];
  readonly faults: Fault[] = [];
  /** How many reads a change of status takes */
  slowness = 0;
  /** What a new sandbox comes to */
  startsAs = "running";
  /** Names that a search does not find yet */
  readonly unindexed = new Set<string>();
  readonly home: string;
  readonly url: string;
  pageSize = 2;
  /** Frames of output to a page */
  framesPerPage = 1;
  /** Claims that the start of the output was dropped */
  truncatedHead = false;
  readonly #tokens = new Map<string, string>();
  readonly #replays = new Map<string, Doc>();
  readonly #next = new Map<string, { status: string; reads: number }>();
  readonly #commands = new Map<string, Command>();
  readonly #server: Deno.HttpServer<Deno.NetAddr>;
  #count = 1;

  constructor() {
    this.home = Deno.makeTempDirSync({ prefix: "fake-daytona-" });
    this.#server = Deno.serve({
      port: 0,
      hostname: "127.0.0.1",
      onListen: () => {},
      onError: () => new Response(null, { status: 500 }),
    }, (req) => this.#handle(req));
    this.url = `http://127.0.0.1:${this.#server.addr.port}`;
  }

  async close(): Promise<void> {
    for (const command of this.#commands.values()) command.kill();
    await this.#server.shutdown();
    await Deno.remove(this.home, { recursive: true });
  }

  /** Requests in the form "POST /sandboxes". */
  calls(match?: RegExp): string[] {
    return this.requests.map(({ method, path }) => `${method} ${path}`)
      .filter((call) => !match || match.test(call));
  }

  named(name: string): Doc {
    return [...this.sandboxes.values()].findLast((doc) => doc.name === name)!;
  }

  /** Commands that were not cleaned up. */
  get commands(): Doc[] {
    return [...this.#commands.values()].map(({ doc }) => doc);
  }

  /** Adds a sandbox, as if made elsewhere. */
  add(body: Doc): Doc {
    const policy = (body.lifecycle_policy ?? {}) as Doc;
    const doc: Doc = {
      id: `sbx_${String(this.#count++).padStart(4, "0")}-test-1`,
      name: body.name,
      status: "running",
      start_pending: false,
      persistent: body.persistent ?? false,
      labels: body.labels ?? {},
      env: body.env ?? {},
      network_policy: body.network_policy ?? null,
      lifecycle_policy: {
        timeout_seconds: 300,
        on_timeout: body.persistent ? "pause" : "delete",
        ...policy,
      },
      toolbox_proxy_url: `${this.url}/toolbox`,
      revision: 1,
      error: null,
    };
    this.sandboxes.set(String(doc.id), doc);
    this.#restart(doc);
    return doc;
  }

  #restart(doc: Doc): void {
    const policy = doc.lifecycle_policy as Doc;
    policy.timeout_at = new Date(
      Date.now() + Number(policy.timeout_seconds) * 1000,
    ).toISOString();
  }

  #turn(doc: Doc, via: string, status: string): void {
    doc.status = this.slowness ? via : status;
    if (this.slowness) {
      this.#next.set(String(doc.id), { status, reads: this.slowness });
    }
  }

  async #handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = decodeURIComponent(url.pathname);
    const query = Object.fromEntries(url.searchParams);
    const type = req.headers.get("Content-Type") ?? "";
    let body: Doc | null | undefined;
    let file: Uint8Array | undefined;
    if (type.startsWith("multipart/")) {
      const form = await req.formData();
      const part = (form.get("file") ?? form.get("context")) as File;
      file = new Uint8Array(await part.arrayBuffer());
      form.delete("context");
      form.delete("file");
      if ([...form.keys()].length) body = Object.fromEntries(form);
    } else {
      const text = await req.text();
      body = text ? JSON.parse(text) : undefined;
    }
    this.requests.push({
      method: req.method,
      path,
      query,
      headers: req.headers,
      body,
      file,
    });
    const call = `${req.method} ${path}`;
    const fault = this.faults.find(({ match, times = 1 }) =>
      times > 0 && match.test(call)
    );
    if (fault) fault.times = (fault.times ?? 1) - 1;
    if (fault?.delayMs) {
      await new Promise((done) => setTimeout(done, fault.delayMs));
    }
    if (fault?.text !== undefined) return new Response(fault.text);
    if (fault?.status) {
      return refuse(
        fault.status,
        fault.code ?? "FAULT",
        fault.message,
        fault.headers,
      );
    }
    const token = req.headers.get("Authorization")?.replace("Bearer ", "");
    const answer = path.startsWith("/toolbox/")
      ? await this.#toolbox(req.method, path, query, body ?? {}, file, token)
      : token === "test-key"
      ? this.#api(req, path, query, body, file)
      : refuse(401, "UNAUTHORIZED", `bad key ${token}`);
    if (!fault?.lose) return answer;
    // Breaks the connection after its headers.
    return new Response(
      new ReadableStream({
        pull: (controller) => controller.error(new Error("cut")),
      }),
    );
  }

  #page(items: Doc[], field: string, query: Record<string, string>): Response {
    const start = Number(query.cursor ?? 0);
    const end = start + this.pageSize;
    return Response.json({
      [field]: items.slice(start, end),
      next_cursor: end < items.length ? String(end) : null,
    });
  }

  #api(
    req: Request,
    path: string,
    query: Record<string, string>,
    body: Doc | null | undefined,
    file?: Uint8Array,
  ): Response {
    const { method } = req;
    const [, area, id, action, part] = path.split("/");
    if (area === "snapshots") return this.#snapshot(method, id, query);
    if (area === "images") return this.#image(method, id, query, body, file);
    if (["secrets", "volumes", "registries"].includes(area)) {
      return this.#named(req, area as "secrets", id, query, body ?? {});
    }
    if (id === "search") {
      const labels = Object.entries(JSON.parse(query.labels ?? "{}"));
      return this.#page(
        [...this.sandboxes.values()].filter((doc) =>
          !this.unindexed.has(String(doc.name)) &&
          String(doc.name).startsWith(query.name_prefix ?? "") &&
          (!query.status || doc.status === query.status) &&
          labels.every(([key, value]) => (doc.labels as Doc)[key] === value)
        ),
        "sandboxes",
        query,
      );
    }
    if (method === "POST" && (!id || id === "from-snapshot")) {
      return this.#create(body as Doc, id ? this.snapshots : undefined);
    }
    const doc = this.sandboxes.get(id);
    if (!doc) return refuse(404, "SANDBOX_NOT_FOUND");
    if (!action) {
      if (method === "DELETE") {
        this.#turn(doc, "deleting", "deleted");
        return accepted(doc);
      }
      const seen = { ...doc };
      const next = this.#next.get(id);
      if (next && --next.reads <= 0) {
        doc.status = next.status;
        this.#next.delete(id);
      }
      return Response.json(seen);
    }
    const resting = ["paused", "stopped"].includes(String(doc.status));
    switch (`${method} ${action}`) {
      case "POST start":
      case "POST resume":
        if (!resting) return refuse(409, "CONFLICT", "not at rest");
        this.#turn(doc, "booting", "running");
        this.#restart(doc);
        return accepted(doc);
      case "POST stop":
      case "POST pause":
        if (!doc.persistent) return refuse(409, "CONFLICT", "not persistent");
        if (doc.status !== "running") return refuse(409, "CONFLICT");
        if (action === "pause") this.#turn(doc, "pausing", "paused");
        else this.#turn(doc, "stopping", "stopped");
        return accepted(doc);
      case "POST access-token": {
        const token = `token-${this.#count++}`;
        this.#tokens.set(token, id);
        return Response.json({
          access_token: token,
          expires_at: new Date(Date.now() + 3_600_000).toISOString(),
        });
      }
      case "POST fork":
        return this.#create(
          {
            ...doc,
            ...body,
            labels: {},
            status: undefined,
          },
          undefined,
          String(doc.status),
        );
      case "POST snapshots": {
        if (doc.status !== "running") {
          return refuse(409, "SANDBOX_NOT_RUNNING");
        }
        const name = String(body?.name);
        if (this.snapshots.has(name)) return refuse(409, "CONFLICT", "taken");
        const made = {
          id: `snap_${this.#count++}`,
          name,
          sandbox_id: id,
          status: "building",
        };
        this.snapshots.set(name, made);
        return accepted({ ...made });
      }
      case "POST images": {
        const name = String(body?.name);
        if (this.images.has(name)) return refuse(409, "IMAGE_NAME_TAKEN");
        const made = { id: `img_${this.#count++}`, name, status: "pending" };
        this.images.set(name, { ...made, origin: "capture" });
        return accepted(made);
      }
      case "GET secrets": {
        const { revision, ...seen } = doc.attached as Doc ??
          { secrets: [], status: null, revision: 0 };
        if (seen.status === "pending") {
          doc.attached = { ...seen, revision, status: "applied" };
        }
        return Response.json(seen, { headers: { ETag: `"sv-${revision}"` } });
      }
      case "PUT secrets": {
        const revision = Number((doc.attached as Doc)?.revision ?? 0);
        if (req.headers.get("If-Match") !== `"sv-${revision}"`) {
          return refuse(412, "STALE_SECRETS_REVISION");
        }
        const wanted = body?.secrets as (string | Doc)[];
        const bindings = wanted.map((one) =>
          typeof one === "string"
            ? { name: one, env: one }
            : { env: one.name, ...one } as Doc
        );
        const unknown = bindings.find(({ name }) =>
          !this.secrets.has(String(name))
        );
        if (unknown) return refuse(400, "BAD_REQUEST", "unknown secret");
        const now = {
          secrets: bindings.map(({ name }) => name),
          bindings,
          status: "pending",
        };
        doc.attached = { ...now, revision: revision + 1 };
        return accepted(now);
      }
      case "PATCH lifecycle-policy":
        Object.assign(doc.lifecycle_policy as Doc, body);
        this.#restart(doc);
        return Response.json(doc.lifecycle_policy);
      case "PUT labels":
        doc.labels = body?.labels;
        return Response.json(doc);
      case "GET network-policy":
        return Response.json(doc.network_policy ?? {}, {
          headers: { ETag: `"${doc.revision}"` },
        });
      case "PUT network-policy": {
        const seen = req.headers.get("If-Match");
        if (!seen) return refuse(428, "IF_MATCH_REQUIRED");
        if (seen !== `"${doc.revision}"`) {
          return refuse(412, "STALE_NETWORK_POLICY_REVISION");
        }
        doc.revision = Number(doc.revision) + 1;
        doc.network_policy = body;
        return accepted(body ?? {});
      }
      case "PUT ports":
        return Response.json({
          port: Number(part),
          public: body?.public,
          url: `https://${part}-${id}.test`,
        });
      case "DELETE ports":
        return nothing();
    }
    return refuse(404, "NOT_FOUND", `${method} ${path}`);
  }

  #create(body: Doc, from?: Map<string, Doc>, status?: string): Response {
    const replayed = this.#replays.get(String(body.idempotency_key));
    if (replayed) return accepted(replayed);
    if (from) {
      const snapshot = from.get(String(body.snapshot));
      if (!snapshot) return refuse(404, "SNAPSHOT_NOT_FOUND");
      if (snapshot.status !== "ready") {
        return refuse(409, "SNAPSHOT_NOT_READY");
      }
    }
    const doc = this.add(body);
    this.#replays.set(String(body.idempotency_key), doc);
    if (this.startsAs === "failed") doc.error = "queue_timed_out";
    this.#turn(doc, "queued", status ?? this.startsAs);
    return accepted({ ...doc, access_token: "secret-token" });
  }

  #snapshot(
    method: string,
    id: string,
    query: Record<string, string>,
  ): Response {
    if (id === "search") {
      return this.#page([...this.snapshots.values()], "snapshots", query);
    }
    const doc = [...this.snapshots.values()].find((doc) =>
      doc.id === id || doc.name === id
    );
    if (!doc) return refuse(404, "SNAPSHOT_NOT_FOUND");
    if (method === "DELETE") {
      this.snapshots.delete(String(doc.name));
      return nothing();
    }
    const seen = { ...doc };
    if (doc.status === "building") doc.status = "ready";
    return Response.json(seen);
  }

  #image(
    method: string,
    id: string | undefined,
    query: Record<string, string>,
    body: Doc | null | undefined,
    file?: Uint8Array,
  ): Response {
    const all = [...this.images.values()];
    if (id === "search") {
      return this.#page(all.filter((doc) => !doc.platform), "images", query);
    }
    if (!id) {
      const name = String(body!.name);
      const content = JSON.stringify([body, file && base64(file)]);
      const taken = this.images.get(name);
      if (taken && this.#contents.get(name) !== content) {
        return refuse(409, "IMAGE_NAME_TAKEN", "exists with other content");
      }
      const doc = taken ?? { id: `img_${this.#count++}`, name };
      if (doc.status !== "ready") doc.status = "pending";
      this.#contents.set(name, content);
      this.images.set(name, doc);
      return accepted({ id: doc.id, status: doc.status });
    }
    const doc = all.find((doc) => doc.id === id || doc.name === id);
    if (!doc) return refuse(404, "NOT_FOUND");
    if (method === "DELETE") {
      if (doc.platform) return refuse(404, "IMAGE_NOT_FOUND");
      this.images.delete(String(doc.name));
      return nothing();
    }
    const seen = { ...doc };
    if (doc.status === "pending") {
      const bad = this.#contents.get(String(doc.name))?.includes("exit 3");
      doc.status = bad ? "failed" : "ready";
      if (bad) doc.error = `${"#1 a step\n".repeat(100)}error: exit code: 3\n`;
    }
    return Response.json(seen);
  }

  /** Secrets, volumes and registries, which are there at once. */
  #named(
    req: Request,
    area: "secrets" | "volumes" | "registries",
    id: string | undefined,
    query: Record<string, string>,
    body: Doc,
  ): Response {
    const { method } = req;
    const all = this[area];
    const listed = area === "registries" ? id === undefined : id === "search";
    if (method === "GET" && listed) {
      return this.#page([...all.values()], area, query);
    }
    const key = id ?? String(body.name);
    // Values are never given back.
    const { value: _v, aws: _a, password: _p, ...known } = body;
    const doc = all.get(key) ??
      [...all.values()].find((doc) => doc.id === key);
    if (method === "PUT") {
      if (doc && req.headers.get("If-None-Match") === "*") {
        return refuse(412, "SECRET_ALREADY_EXISTS");
      }
      const made = area === "secrets"
        ? { name: key, kind: body.aws ? "aws" : "value", ...known }
        : { host: key, ...known };
      all.set(key, made);
      return Response.json(made, { status: doc ? 200 : 201 });
    }
    if (method === "POST") {
      if (doc) return refuse(409, "CONFLICT", "a volume has that name");
      if ((body.type ?? "disk") === "disk") {
        return refuse(403, "FEATURE_NOT_ENABLED", "'disk_volumes' is not on");
      }
      const made = { id: `vol_${this.#count++}`, status: "ready", ...known };
      all.set(key, made);
      return Response.json(made, { status: 201 });
    }
    if (!doc) return refuse(404, "NOT_FOUND");
    if (method === "PATCH") Object.assign(doc, known);
    if (method === "DELETE") {
      // A volume can be read for a while after it.
      if (area === "volumes") doc.status = "deleted";
      else all.delete(key);
      return nothing();
    }
    return Response.json(doc);
  }

  // --- Inside a sandbox ---

  async #toolbox(
    method: string,
    path: string,
    query: Record<string, string>,
    body: Doc,
    file: Uint8Array | undefined,
    token = "",
  ): Promise<Response> {
    const [, , id, area, item, action] = path.split("/");
    if (this.#tokens.get(token) !== id) return refuse(401, "UNAUTHORIZED");
    const doc = this.sandboxes.get(id);
    if (doc?.status !== "running") return refuse(409, "SANDBOX_NOT_RUNNING");
    if (area === "files") return await this.#file(item, query, file);
    if (!item) {
      if (method === "POST") return this.#start(doc, body);
      return Response.json({
        items: this.commands.filter(({ tag }) => tag === query.tag),
      });
    }
    const command = this.#commands.get(item);
    if (!command) return refuse(404, "PROCESS_NOT_FOUND");
    if (method === "DELETE") {
      this.#commands.delete(item);
      return nothing();
    }
    if (action === "wait") {
      let timer: ReturnType<typeof setTimeout> | undefined;
      await Promise.race([
        command.finished,
        new Promise((done) =>
          timer = setTimeout(done, Number(query.timeoutMs))
        ),
      ]);
      clearTimeout(timer);
      // What the real one says as well when only the wait is over.
      return Response.json({ reason: "timed_out" });
    }
    if (action === "logs") {
      const start = Number(query.cursor ?? 0);
      const end = start + this.framesPerPage;
      return Response.json({
        frames: command.frames.slice(start, end),
        nextCursor: String(end),
        eof: end >= command.frames.length,
        truncatedHead: this.truncatedHead,
      });
    }
    return Response.json(command.doc);
  }

  #start(sandbox: Doc, body: Doc): Response {
    if (String(body.cwd ?? "").startsWith("/missing")) {
      return refuse(
        400,
        "PROCESS_START_FAILED",
        `cwd "${body.cwd}" does not exist`,
      );
    }
    const [program, ...args] = body.argv as string[];
    const child = new Deno.Command(program, {
      args,
      cwd: this.home,
      env: {
        ...sandbox.env as Record<string, string>,
        ...body.env as Record<string, string>,
      },
      stdin: "null",
      stdout: "piped",
      stderr: "piped",
    }).spawn();
    const id = `p${this.#count++}`;
    const doc: Doc = { id, tag: body.tag, state: "running", user: body.user };
    const kill = () => {
      try {
        child.kill("SIGKILL");
      } catch { /* it has ended */ }
    };
    const frames: Command["frames"] = [];
    const collect = async (channel: "stdout" | "stderr") => {
      for await (const chunk of child[channel]) {
        frames.push({ channel, data: base64(chunk) });
      }
    };
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      kill();
    }, Number(body.timeoutMs));
    const finished = (async () => {
      const [{ code, signal }] = await Promise.all([
        child.status,
        collect("stdout"),
        collect("stderr"),
      ]);
      clearTimeout(timer);
      Object.assign(doc, {
        state: "terminal",
        reason: timedOut ? "timed_out" : signal ? "signaled" : "exited",
        exitCode: signal ? null : code,
      });
    })();
    this.#commands.set(id, { doc, frames, finished, kill });
    return Response.json({ ...doc });
  }

  async #file(
    action: string,
    query: Record<string, string>,
    file?: Uint8Array,
  ): Promise<Response> {
    const path = `${this.home}${query.path}`;
    if (action === "upload") {
      await Deno.mkdir(path.slice(0, path.lastIndexOf("/")), {
        recursive: true,
      });
      await Deno.writeFile(path, file!);
      return Response.json({});
    }
    const info = await Deno.stat(path).catch(() => null);
    if (!info) return refuse(404, "FILE_NOT_FOUND");
    if (action === "permissions") {
      await Deno.chmod(path, parseInt(query.mode, 8));
      return Response.json({});
    }
    if (action === "info") {
      return Response.json({
        size: info.size,
        isDir: info.isDirectory,
        permissions: (info.mode! & 0o777).toString(8).padStart(4, "0"),
      });
    }
    return new Response(await Deno.readFile(path));
  }
}
