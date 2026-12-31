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
import { join } from "@std/path";
import { type Repo, until } from "./harness.ts";

/** Who links the app: serve knows them by their id at swamp-club. */
export const PERSON = "person-1";
export const APP = "chat";
/** What the approval README gives an app to read: a wide ceiling, narrowed. */
const LEDGERS = ["--on", "data:acme-*", "--when", 'name.endsWith("-approval")'];

/** Stands for swamp-club, where that person agrees to every link at once. */
function club(): Deno.HttpServer<Deno.NetAddr> {
  const collectives = ["acme"];
  const agreed = { sub: PERSON, username: "ann", collectives, groups: [] };
  const answers: Record<string, unknown> = {
    // The admin that serve wants to see before it starts.
    "/api/auth/device/code": {
      ...{ device_code: "code", user_code: "CODE", expires_in: 600 },
      ...{ verification_uri: "http://127.0.0.1/device", interval: 1 },
    },
    "/api/auth/device/token": { access_token: "stand-in", expires_in: 3600 },
    "/api/auth/oauth2/userinfo": {
      ...{ sub: "admin-1", email: "admin@example.com", collectives },
    },
    "/api/auth/resolve-user": { sub: "admin-1" },
    "/api/v1/serve/links/capabilities": {
      ...{ version: 1, features: ["return-to"] },
    },
    "/api/v1/serve/links/changes": { ended: [], cursor: "0", more: false },
    "/api/v1/serve/links/people": { people: [] },
    "/api/v1/serve/links": {
      ...{ requestId: "request-1", digest: "digest-1", expiresIn: 600 },
      ...{ consentUrl: "http://127.0.0.1/link", interval: 1 },
    },
    "/api/v1/serve/links/request-1": {
      ...{ status: "approved", digest: "digest-1" },
      identity: { ...agreed, email: "ann@example.com" },
    },
    "/api/v1/serve/links/request-1/report": { ack: true, linkId: "link-1" },
  };
  return Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen: () => {} },
    async (request) => {
      await request.body?.cancel();
      const answer = answers[new URL(request.url).pathname];
      return answer
        ? Response.json(answer)
        : Response.json({ error: "not_found" }, { status: 404 });
    },
  );
}

/** How a run that the app started has ended, and all that serve says of it. */
export interface AppRun {
  status: string;
  said: string;
}

/** What an app goes by in the approval ledger's two records. */
interface LedgerRecord {
  kinds?: Record<
    string,
    { subject: string; itemId: string; answers: unknown[] }[]
  >;
  settings?: { approvals: Record<string, Record<string, unknown>> };
}

export interface AppRead {
  status: number;
  /** What serve said, whole. */
  said: string;
  /** The record, unless it was refused. */
  attributes?: LedgerRecord;
}

/**
 * Serves the repo with sign-in through a stand-in for swamp-club. `PERSON` has
 * linked `APP`, which may run these workflows. `byApp` runs one as the app
 * does, `direct` runs any command as somebody with a token of their own, and
 * `read` reads as the app does.
 */
export async function withLinkedApp(
  repo: Repo,
  workflows: string[],
  who: string,
  test: (
    byApp: (
      workflow: string,
      inputs?: Record<string, unknown>,
    ) => Promise<AppRun>,
    direct: (...args: string[]) => ReturnType<Repo["swamp"]>,
    read: (behavior: string, data: string) => Promise<AppRead>,
  ) => Promise<void>,
): Promise<void> {
  for (const workflow of workflows) {
    await repo.must(
      ...["access", "grant", "create", "--subject", `user:${PERSON}`],
      ...["--allow", "run,read", "--on", `workflow:${workflow}`],
    );
  }
  await repo.must(
    ...["access", "grant", "create", "--subject", `user:${PERSON}`],
    ...["--allow", "read", ...LEDGERS],
  );
  const registered = await repo.must(
    ...["access", "integration", "register", APP, "--name", "Chat", "--json"],
    ...workflows.flatMap((name) => ["--ceiling", `run,read=workflow:${name}`]),
    ...["--ceiling", "read=data:acme-*"],
  );
  const { credential } = JSON.parse(
    registered.slice(registered.indexOf("{")),
  ) as { credential: string };
  const token = ["access", "token"];
  await repo.must(...token, "mint", who, "--principal", `user:${who}`);
  const secret = (await repo.must(...token, "reveal", who, "--json"))
    .match(new RegExp(`${who}\\.[\\w-]+`))?.[0];
  if (!secret) throw new Error(`No token for ${who}`);

  const provider = club();
  const log = join(repo.dir, "serve-linked.log");
  const secretFile = join(repo.dir, "client-secret");
  await Deno.writeTextFile(secretFile, "stand-in", { mode: 0o600 });
  const server = repo.startInto(
    ...[log, "serve", "--host", "127.0.0.1", "--port", "0"] as const,
    ...["--auth-mode", "oauth", "--oauth-client-id", "stand-in"],
    ...["--oauth-provider", `http://127.0.0.1:${provider.addr.port}`],
    ...["--oauth-client-secret-file", secretFile],
    ...["--allowed-collectives", "acme", "--admins", "user:nobody"],
  );
  let ended = false;
  server.status.then(() => ended = true);
  let port = "";
  const post = async (path: string, token: string, body: unknown) => {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  };
  try {
    await until("serve is ready", async () => {
      const said = await Deno.readTextFile(log);
      if (ended) throw new Error(`serve ended:\n${said.slice(-4_000)}`);
      port = said.match(/listening on "ws:\/\/[^"]*:(\d+)"/)?.[1] ?? "";
      return port !== "" &&
        await fetch(`http://127.0.0.1:${port}/ready`).then(
          async (response) => {
            await response.body?.cancel();
            return response.ok;
          },
          () => false,
        );
    });
    const links = "/api/v1/delegations";
    const link = await post(`${links}/links`, credential, {
      external: {
        ...{ platform: "slack", team_id: "T1", user_id: "U1" },
        ...{ display: "Ann", workspace: "Acme", email: "ann@example.com" },
      },
      ceiling: {
        version: 1,
        ceiling: [
          ...workflows.map((name) => ({
            ...{ actions: ["read", "run"], resource: `workflow:${name}` },
          })),
          { actions: ["read"], resource: "data:acme-*" },
        ],
      },
    });
    const { pendingId, redeemSecret } = link.body;
    if (!pendingId) {
      throw new Error(`No link: ${link.status} ${JSON.stringify(link.body)}`);
    }
    let access = "";
    await until("the link is there", async () => {
      const { body } = await post(`${links}/redeem`, credential, {
        ...{ pendingId, redeemSecret },
      });
      access = body.accessToken ?? "";
      return access !== "";
    });
    const act = (type: string, payload: Record<string, unknown>) =>
      post("/api/v1/action", access, { type, payload });
    await test(
      async (workflow, inputs = {}) => {
        const { status, body } = await act("workflow.run", {
          ...{ workflowIdOrName: workflow, inputs },
          idempotencyKey: crypto.randomUUID(),
        });
        const runId = body.data?.runId;
        if (!runId) throw new Error(`${status} ${JSON.stringify(body)}`);
        let run: AppRun = { status: "", said: "" };
        await until(`${workflow} ends`, async () => {
          const { body } = await act("workflow.history.get", { runId });
          const said = JSON.stringify(body);
          run = { status: said.match(/"status":"(\w+)"/)?.[1] ?? "", said };
          return ["succeeded", "failed"].includes(run.status);
        });
        return run;
      },
      (...args) =>
        repo.swamp(
          ...args,
          ...["--server", `ws://127.0.0.1:${port}`, "--token", secret],
        ),
      async (behavior, data) => {
        const { status, body } = await post("/api/v1/request", access, {
          ...{ type: "data.get", id: crypto.randomUUID() },
          payload: { modelIdOrName: behavior, dataName: data },
        });
        const said = JSON.stringify(body);
        const content = body.payload?.data?.content;
        return { status, said, attributes: content && JSON.parse(content) };
      },
    );
  } finally {
    if (!ended) server.kill("SIGTERM");
    await server.status;
    await provider.shutdown();
  }
}
