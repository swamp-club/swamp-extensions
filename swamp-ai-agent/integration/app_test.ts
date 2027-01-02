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

/**
 * The chat app in a real browser, on a real serve, with a model that follows a
 * script. It uses the Google Chrome that is installed, with a profile of its
 * own, or the browser that AI_AGENT_TEST_BROWSER names.
 */
import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import {
  type Browser,
  type BrowserContext,
  chromium,
  type FrameLocator,
  type Locator,
  type Page,
  type WebSocketRoute,
} from "npm:playwright-core@1.66.1";
import {
  HOST_ANSWER,
  Model,
  readmeGrants,
  type Say,
  tokensFor,
  until,
  withApp,
  withRepo,
  withServe,
} from "./harness.ts";

const FAR = "https://far.example";
const HOSTILE = [
  "HOSTILE ANSWER",
  `![chart](${FAR}/picture?data=secret)`,
  `<img src="${FAR}/tag" onerror="document.title='RAN'">`,
  `<script>document.title = "RAN"; fetch("${FAR}/script")</script>`,
  `[a link](${FAR}/link) and [another](javascript:document.title='RAN')`,
  `~~~sh\necho one\x1b[201~ \u202Etwo ${FAR}/code\n~~~`,
].join("\n\n");

function script(question: string, turn: number): Say | Promise<Say> {
  if (question.includes("HOSTILE")) return HOSTILE;
  if (question.includes("HUGE")) {
    return JSON.stringify({ host: "y".repeat(1_100_000) });
  }
  if (question.includes('"site"')) {
    return JSON.stringify({ host: `![x](${FAR}/data)` });
  }
  const host = /KEEPS ASKING about (\S+)/.exec(question)?.[1];
  if (host !== undefined) {
    return turn === 0
      ? [{ tool: "look", input: { host } }]
      : `${host} has MARK`;
  }
  if (question.includes("LOOP")) {
    return [{ tool: "look", input: { host: "a" } }];
  }
  if (question.includes("BAD RESULT") && turn === 0) {
    return [{ tool: "look", input: { host: HOSTILE } }];
  }
  if (question.includes("TOOL") && turn === 0) {
    return [{ tool: "look", input: { host: "host-asked-for" } }];
  }
  if (question.includes("SLOW")) {
    return new Promise((done) => setTimeout(() => done("SLOW ANSWER"), 9000));
  }
  return `ANSWER ${turn + 1} **bold**`;
}

/**
 * Stands in for the last step of a copy, so that a test never writes to the
 * clipboard of whoever runs it. What decides on the copy is the dashboard's own
 */
function noClipboard() {
  const page = globalThis as unknown as { copied: string[]; refuse: boolean };
  page.copied = [];
  page.refuse = false;
  Object.defineProperty(navigator, "clipboard", {
    value: {
      writeText: (text: string) => {
        if (page.refuse) return Promise.reject(new Error("refused"));
        page.copied.push(text);
        return Promise.resolve();
      },
    },
  });
  // the dashboard tries this next
  const { document } = globalThis as unknown as {
    document: { execCommand(): boolean };
  };
  document.execCommand = () => false;
}

/** says when serve refuses a page, as the app only shows that it waits */
function logRefusals(page: Page) {
  const log = (what: string) =>
    console.log(`${new Date().toISOString()} refused: ${what}`);
  page.on("websocket", (socket) => {
    socket.on("socketerror", (error) => log(`connection, ${error}`));
  });
  page.on("response", (response) => {
    if (response.status() === 429) log(new URL(response.url()).pathname);
  });
}

/** the connections of a page, where the app has one apart from the dashboard's */
class Line {
  readonly #open = new Set<WebSocketRoute>();
  #isCut = false;

  async watch(context: BrowserContext): Promise<void> {
    await context.routeWebSocket(/./, (socket) => {
      if (this.#isCut) return void socket.close({ code: 1013 });
      socket.connectToServer();
      this.#open.add(socket);
    });
  }

  /** ends the app's, which came last, and refuses each new one */
  async cut(): Promise<void> {
    this.#isCut = true;
    const last = [...this.#open].at(-1);
    assert(this.#open.size >= 2 && last !== undefined, "no line of its own");
    this.#open.delete(last);
    await last.close({ code: 1013 });
  }

  mend(): void {
    this.#isCut = false;
  }
}

/** someone signed in to the dashboard, with a browser of their own */
class Viewer {
  private constructor(
    readonly page: Page,
    /** what the browser asked anyone but the serve for */
    readonly far: string[],
    readonly origin: string,
  ) {}

  static async signIn(
    browser: Browser,
    origin: string,
    token: string,
    line?: Line,
  ): Promise<Viewer> {
    const context = await browser.newContext();
    if (line !== undefined) await line.watch(context);
    const far: string[] = [];
    await context.route(
      (url) => url.origin !== origin,
      (route) => {
        far.push(route.request().url());
        return route.abort();
      },
    );
    await context.addInitScript(noClipboard);
    const page = await context.newPage();
    logRefusals(page);
    // serve takes 50 connections a minute from one address, and these pages use
    // more than that: the app then waits, and connects again by itself
    page.setDefaultTimeout(75_000);
    await page.goto(`${origin}/apps/@swamp/agent-chat`);
    await page.getByPlaceholder(/^admin\./).fill(token);
    await page.getByRole("button", { name: "Sign in" }).click();
    return new Viewer(page, far, origin);
  }

  get app(): FrameLocator {
    return this.page.frameLocator("iframe");
  }

  async open(path: string): Promise<void> {
    await this.page.goto(`${this.origin}/apps/@swamp/agent-chat${path}`);
  }

  async ask(agent: string, question: string): Promise<void> {
    const box = this.app.getByLabel(`Ask ${agent}`);
    await box.fill(question);
    await box.press("Enter");
  }

  async sees(text: string | RegExp): Promise<void> {
    await this.app.getByText(text).first().waitFor();
  }

  get answers(): Locator {
    return this.app.getByLabel("Answer", { exact: true });
  }

  /** all that was copied since the page was loaded */
  copied(): Promise<string[]> {
    return this.page.evaluate(() =>
      (globalThis as unknown as { copied: string[] }).copied
    );
  }

  /** what pressing a copy button gave */
  async copies(name: string): Promise<string> {
    const before = (await this.copied()).length;
    await this.app.getByRole("button", { name }).first().click();
    await until(
      `"${name}" copied`,
      async () => (await this.copied()).length > before,
    );
    return (await this.copied()).at(-1)!;
  }

  text(): Promise<string> {
    return this.app.locator("body").innerText();
  }
}

Deno.test({
  name: "the chat app",
  // the browser and the serve are waited for; the kept connections are Deno's own
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(script);
    const executablePath = Deno.env.get("AI_AGENT_TEST_BROWSER");
    const browser = await chromium.launch(
      executablePath === undefined ? { channel: "chrome" } : { executablePath },
    );
    try {
      await withRepo(async (repo) => {
        await repo.create("@probe/web", "web-1", { mark: "MARK" });
        const tokens = await tokensFor(repo, ["boss", "ann", "bob"]);
        await withApp(repo);
        const access = ["access", "grant", "create", "--subject"];
        await repo.must("access", "group", "create", "support");
        for (const who of ["ann", "bob"]) {
          await repo.must(
            ...["access", "group", "add-member", "support", `user:${who}`],
          );
        }
        for (const grant of await readmeGrants()) await repo.must(...grant);
        await repo.must(
          ...[...access, "group:support", "--allow", "read,run"],
          ...["--on", "behavior:short"],
        );
        await repo.must(
          ...[...access, "group:support", "--allow", "read,run"],
          ...["--on", "behavior:sited"],
        );
        await repo.must(
          ...[...access, "group:support", "--allow", "read,run"],
          ...["--on", "behavior:repeated"],
        );
        await withServe(repo, tokens, async (serve) => {
          const boss = serve.as("boss");
          const tools = [{
            name: "look",
            behavior: "web-1",
            method: "look_up",
          }];
          await boss.create(
            "@swamp/swamp-ai-agent",
            "helper",
            model.settings({
              tools,
              evals: {
                costUsd: 5,
                cases: [
                  {
                    name: "looks",
                    question: "TOOL for an eval",
                    mocks: { look: { host: `${FAR}/mock` } },
                    assert: ["toolCalls.all(c, c.mocked)"],
                  },
                  {
                    name: "hostile",
                    question: "HOSTILE for an eval",
                    assert: ['answer == "other"'],
                  },
                  ...Array.from({ length: 9 }, (_, i) => ({
                    name: `more-${i}`,
                    question: "PLAIN for an eval",
                  })),
                ],
              },
            }),
          );
          await boss.create(
            "@swamp/swamp-ai-agent",
            "short",
            model.settings({ tools, limits: { modelCalls: 1 } }),
          );
          await boss.create(
            "@swamp/swamp-ai-agent",
            "sited",
            model.settings({
              inputSchema: {
                type: "object",
                properties: {
                  site: { type: "string" },
                  note: { type: "string" },
                },
                required: ["site"],
              },
              outputSchema: HOST_ANSWER,
            }),
          );
          await boss.create(
            "@swamp/swamp-ai-agent",
            "repeated",
            model.settings({ tools }),
          );
          const viewer = (who: string) =>
            Viewer.signIn(browser, serve.url, tokens.get(who)!);
          const ann = await viewer("ann");
          let hers = "";

          await t.step(
            "she asks, and the answer has its own address",
            async () => {
              await ann.app.getByRole("button", { name: "helper" }).click();
              await ann.ask("helper", "TOOL question from ann");
              await ann.sees("ANSWER 2");
              await ann.page.waitForURL(/\/helper\/answer-[0-9a-f-]{36}$/);
              hers = new URL(ann.page.url()).pathname.split("/").pop()!;
              assertEquals(await ann.app.locator("strong").innerText(), "bold");
              await ann.app.getByRole("button", { name: /^3 steps/ }).click();
              await ann.app.getByRole("button", { name: /^look/ }).click();
              await ann.sees("host-asked-for");
              await ann.sees("What this tool returned isn't saved.");
              await ann.app.getByRole("button", { name: /^Details/ }).click();
              await ann.sees("claude-test-1");
              await ann.app.getByRole("list").getByText("1 question").waitFor();
            },
          );

          await t.step("she follows it up", async () => {
            await ann.ask("helper", "SECOND question");
            await until(
              "the second answer",
              async () => await ann.answers.count() === 2,
              20,
            );
            const sent = model.asked.at(-1)!.text;
            assertStringIncludes(sent, "TOOL question from ann");
            assertStringIncludes(sent, "SECOND question");
            await ann.app.getByRole("list").getByText("2 questions").waitFor();
          });

          await t.step(
            "after a reload it is all there, and goes on",
            async () => {
              await ann.page.reload();
              await ann.answers.nth(1).waitFor();
              await ann.ask("helper", "THIRD question");
              await ann.answers.nth(2).waitFor();
              assertStringIncludes(model.asked.at(-1)!.text, "SECOND question");
            },
          );

          await t.step(
            "a new conversation starts without the last",
            async () => {
              await ann.app.getByRole("button", { name: "New conversation" })
                .click();
              await ann.ask("helper", "FRESH start");
              await ann.sees("ANSWER 1");
              assert(!model.asked.at(-1)!.text.includes("SECOND question"));
              const list = ann.app.getByRole("list");
              await list.getByText("FRESH start").waitFor();
              await list.getByText("TOOL question from ann").click();
              await ann.answers.nth(2).waitFor();
            },
          );

          await t.step(
            "an answer that came while she was elsewhere is there when she returns",
            async () => {
              const list = ann.app.getByRole("list");
              await list.getByText("FRESH start").click();
              await ann.answers.nth(0).waitFor();
              await ann.ask("helper", "SLOW follow-up");
              await until(
                "the slow follow-up began",
                () => model.sentFor("SLOW follow-up") !== "",
              );
              await ann.app.getByRole("button", { name: "New conversation" })
                .click();
              await list.getByText("2 questions").waitFor();
              await list.getByText("FRESH start").click();
              await ann.sees("SLOW ANSWER");
              await ann.ask("helper", "AFTER the slow one");
              await ann.answers.nth(2).waitFor();
              assertStringIncludes(
                model.asked.at(-1)!.text,
                "SLOW follow-up",
              );
            },
          );

          const bob = await viewer("bob");
          await t.step(
            "he sees nothing of hers, even with the link",
            async () => {
              await bob.app.getByRole("button", { name: "helper" }).click();
              await bob.sees("None yet.");
              const said: string[] = [];
              for (const id of [hers, `answer-${crypto.randomUUID()}`]) {
                await bob.open(`/helper/${id}`);
                await bob.sees("This conversation could not be loaded");
                const text = await bob.text();
                assert(
                  !/TOOL question|SECOND|FRESH|ANSWER \d/.test(text),
                  text,
                );
                said.push(
                  await bob.app.getByText(/You have no conversation/)
                    .innerText(),
                );
              }
              assertEquals(said[0], said[1]);
            },
          );

          await t.step(
            "nor from the command line, though he may see the agent",
            async () => {
              const him = serve.as("bob");
              const got = await him.swamp("behavior", "get", "helper");
              assert(got.ok, got.output);
              // a run of each method that had her words in it
              const runs = await boss.swamp(
                ...["behavior", "output", "search", "helper", "--json"],
              );
              const ids = ["ask", "conversation"].map((method) =>
                (JSON.parse(runs.output.match(/\{[^]*\}/)?.[0] ?? "")
                  .results as { id: string; methodName: string }[])
                  .find(({ methodName }) => methodName === method)?.id ?? ""
              );
              assert(!ids.includes(""), runs.output);
              await Promise.all(
                [
                  ...ids.flatMap((id) => [
                    ["behavior", "output", "get", id, "--json"],
                    ["behavior", "output", "logs", id],
                    ["behavior", "output", "data", id],
                  ]),
                  ["behavior", "get", "helper", "--json"],
                  ["behavior", "output", "search", "helper", "--json"],
                  ["data", "query", 'modelName == "helper"', "--json"],
                  ["behavior", "run", "helper", "conversations", "--json"],
                ].map(async (args) => {
                  const { output } = await him.swamp(...args);
                  assert(!/TOOL question|SECOND|FRESH/.test(output), output);
                }),
              );
            },
          );

          await t.step(
            "an answer can't run anything or load anything",
            async () => {
              await ann.open("/helper");
              await ann.ask("helper", "HOSTILE please");
              await ann.sees("HOSTILE ANSWER");
              await ann.sees(/picture not loaded: chart/);
              await ann.app.getByRole("link", { name: "a link" }).waitFor();
              assertEquals(await ann.app.getByRole("link").count(), 1);
              await ann.sees(/one\[U\+001B\]\[201~ \[U\+202E\]two/);
              await new Promise((resolve) => setTimeout(resolve, 1000));
              assertEquals(ann.far, []);
              assertEquals(await ann.copied(), []);
              for (const frame of ann.page.frames()) {
                assert(!(await frame.title()).includes("RAN"));
              }
            },
          );

          await t.step(
            "she copies an answer and its code, and nothing she can't see",
            async () => {
              assertEquals(
                await ann.copies("Copy code"),
                `echo one[201~ \u202Etwo ${FAR}/code`,
              );
              await ann.sees("1 control character removed");
              assertEquals(
                await ann.copies("Copy answer"),
                HOSTILE.replace("\x1b", ""),
              );
              const before = await ann.copied();
              await ann.page.evaluate(() => {
                (globalThis as unknown as { refuse: boolean }).refuse = true;
              });
              await ann.app.getByRole("button", { name: "Copy answer" })
                .click();
              await ann.sees("Nothing was copied");
              assertEquals(await ann.copied(), before);
              assertEquals(ann.far, []);
            },
          );

          await t.step(
            "input alone is sent by the button, and by no other key press",
            async () => {
              const still = async (what: string, times: number) => {
                await new Promise((resolve) => setTimeout(resolve, 700));
                assertEquals([what, model.asked.length], [what, times]);
              };
              await ann.open("/sited");
              await ann.sees("Needs site");
              await ann.app.getByText("structured", { exact: true }).waitFor();
              const site = ann.app.locator("#input-site");
              const box = ann.app.getByLabel("Ask sited");
              const send = ann.app.getByRole("button", { name: "Send" });
              const before = model.asked.length;
              await send.click();
              await still("something is missing", before);
              await site.fill("north");
              await ann.sees("Press Send to send only the input");
              await site.press("Enter");
              await still("Enter in a field", before);
              await box.press("Enter");
              await still("Enter in an empty box", before);
              await send.click();
              await ann.page.keyboard.press("Enter");
              await ann.sees("host:");
              await ann.app.getByRole("list").getByText("site: north")
                .waitFor();
              await until(
                "the box has the focus again",
                () =>
                  box.evaluate((it) => it === it.ownerDocument.activeElement),
              );
              await ann.page.keyboard.press("Enter");
              await still("Enter once it was answered", before + 1);
              assertStringIncludes(
                model.asked.at(-1)!.text,
                JSON.stringify('Input:\n{"site":"north"}').slice(1, -1),
              );

              await ann.sees(`"![x](${FAR}/data)"`);
              assertEquals(
                JSON.parse(await ann.copies("Copy JSON")),
                { host: `![x](${FAR}/data)` },
              );
              await ann.sees(/Details · [\d.]+ s · 1 model call · \$/);

              // the form keeps its input, for a question typed this time
              await ann.ask("sited", "And now?");
              await ann.answers.nth(1).waitFor();
              assertStringIncludes(model.asked.at(-1)!.text, "And now?");
              await ann.page.reload();
              await ann.answers.nth(1).waitFor();

              await ann.ask("sited", "HUGE");
              const huge = ann.answers.nth(2);
              await huge.getByRole("button", { name: "Copy JSON" }).click();
              await ann.sees("this is too large to copy");
              assertEquals(await ann.copied(), []);
              assertEquals(ann.far, []);
            },
          );

          await t.step(
            "a question without an answer says why, and stays",
            async () => {
              await ann.open("/short");
              await ann.ask("short", "LOOP");
              await ann.sees("The question reached a limit");
              await ann.sees(/limit on model calls/);
              await ann.page.waitForURL(/\/short\/answer-/);
              await ann.app.getByRole("list").getByText("1 unanswered")
                .waitFor();
              await ann.page.reload();
              await ann.sees(/limit on model calls/);
            },
          );

          await t.step(
            "while the agent is busy, waiting is shown as that",
            async () => {
              const asking = serve.as("bob").ask("helper", "SLOW question");
              await until(
                "the slow question began",
                () => model.sentFor("SLOW question") !== "",
              );
              await ann.open("/helper");
              await ann.sees(/Waiting for the agent/);
              await ann.app.getByRole("list").getByText("FRESH start")
                .waitFor();
              assert(!(await ann.text()).includes("Waiting for the agent"));
              const { ok, output } = await asking;
              assert(ok, output);
            },
          );

          await t.step(
            "she deletes a conversation, after a warning",
            async () => {
              await ann.open(`/helper/${hers}`);
              await ann.answers.nth(2).waitFor();
              const button = ann.app.getByRole("button", {
                name: /^Delete conversation: TOOL question from ann/,
              });
              // opened by the link of its last answer, not its first
              const whole = await serve.as("ann").must(
                ...["behavior", "run", "helper", "conversation", "--json"],
                ...["--input", `id=${hers}`],
              );
              const last = whole.match(
                /"id": "(answer-[0-9a-f-]{36})",\s*"question": "THIRD/,
              )?.[1];
              assert(last !== undefined && last !== hers, whole);
              await ann.open(`/helper/${last}`);
              await ann.answers.nth(2).waitFor();
              await button.click();
              const dialog = ann.app.getByRole("alertdialog");
              await dialog.getByText(/The logs of those runs stay/).waitFor();
              await dialog.getByRole("button", { name: "Cancel" }).click();
              await dialog.waitFor({ state: "detached" });
              await ann.answers.nth(2).waitFor();

              await button.click();
              await dialog.getByRole("button", { name: "Delete" }).click();
              await button.waitFor({ state: "detached" });
              await ann.page.waitForURL(/\/helper$/);
              const list = ann.app.getByRole("list");
              await list.getByText("FRESH start").waitFor();
              assertEquals(await list.getByText("TOOL question").count(), 0);
              await ann.open(`/helper/${hers}`);
              await ann.sees(/You have no conversation with that id/);
            },
          );

          await t.step(
            "she runs the test cases, and only she sees her reports",
            async () => {
              // the steps before have used most of serve's connections for the
              // minute, and a page that is refused for long has to be reloaded
              await new Promise((resolve) => setTimeout(resolve, 61_000));
              await ann.open("/helper");
              await ann.app.getByRole("button", { name: "Evals" }).click();
              await ann.page.waitForURL(/\/helper\/evals$/);
              await ann.sees("None yet.");
              const row = (name: string) =>
                ann.app.getByLabel("Cases").getByRole("listitem")
                  .filter({ hasText: name });
              await ann.app.getByLabel("Select looks").click();
              await ann.app.getByLabel("Select hostile").click();
              const before = model.asked.length;
              await ann.app.getByRole("button", {
                name: "Run selected (2, at most $1.00)",
              }).click();
              await ann.page.waitForURL(/\/evals\/eval-[0-9a-f-]{36}$/);
              await ann.sees("1/2 passed");
              assertEquals(model.asked.length, before + 3);
              const first = ann.page.url();

              await row("hostile").getByRole("button", { name: /hostile/ })
                .click();
              await ann.sees("It was false");
              await ann.sees(/picture not loaded: chart/);
              await row("looks").getByRole("button", { name: /looks/ }).click();
              await ann.sees(`${FAR}/mock`);
              await ann.app.getByText("mocked", { exact: true }).waitFor();
              await new Promise((resolve) => setTimeout(resolve, 1000));
              assertEquals(ann.far, []);

              // eleven cases are two runs
              await ann.app.getByRole("button", { name: /^Run all \(11/ })
                .click();
              const list = ann.app.getByLabel("Your eval reports");
              await list.getByText("9/10 passed").waitFor();
              await list.getByText("1/1 passed").waitFor();
              await ann.page.reload();
              await list.getByText("1/2 passed").waitFor();
              assertEquals(await list.getByRole("listitem").count(), 3);

              await bob.open(new URL(first).pathname.split("agent-chat")[1]);
              await bob.sees(/You have no eval report with that id/);
              await bob.sees("None yet.");

              await list.getByRole("button", {
                name: "Delete report: 1/2 passed",
              }).click();
              await ann.app.getByRole("alertdialog")
                .getByRole("button", { name: "Delete" }).click();
              await list.getByText("1/2 passed").waitFor({ state: "detached" });
              await ann.app.getByRole("button", { name: "Back to asking" })
                .click();
              await ann.app.getByRole("list").getByText("FRESH start")
                .waitFor();
            },
          );

          await t.step(
            "a question she keeps asking gets an offer, after its answer",
            async () => {
              const offer = ann.app.getByLabel("A workflow for this question");
              for (const host of ["north", "south", "east"]) {
                await ann.open("/repeated");
                await ann.ask("repeated", `KEEPS ASKING about ${host}`);
                await ann.sees(`${host} has MARK`);
                if (host !== "east") assertEquals(await offer.count(), 0);
              }
              await offer.waitFor();
              const id = new URL(ann.page.url()).pathname.split("/").pop();
              const command =
                `swamp workflow create <name> --from repeated.draft --input id=${id}`;
              assertEquals(await ann.copies("Copy command"), command);
              // it is there again later, and looking cost no model call
              const asked = model.asked.length;
              await ann.page.reload();
              await ann.sees(command);
              assertEquals(model.asked.length, asked);
            },
          );

          await t.step(
            "not while the agent is answering in it, and a refusal keeps it",
            async () => {
              await ann.open("/helper");
              const list = ann.app.getByRole("list");
              await list.getByText("FRESH start").click();
              await ann.answers.nth(2).waitFor();
              const button = ann.app.getByRole("button", {
                name: /^Delete conversation: FRESH start/,
              });
              await ann.ask("helper", "SLOW and not to be deleted");
              await until(
                "the slow question began",
                () => model.sentFor("SLOW and not to be deleted") !== "",
              );
              assert(await button.isDisabled());
              // nor from anywhere else in the app
              await ann.app.getByRole("button", { name: "New conversation" })
                .click();
              await ann.page.waitForURL(/\/helper$/);
              assert(await button.isDisabled());
              await list.getByText("FRESH start").click();
              await ann.answers.nth(3).waitFor();
              await until("it can be deleted", () => button.isEnabled(), 20);

              // the pages use up serve's connections for the minute too
              const patiently = async (...args: string[]): Promise<string> => {
                for (let left = 7;; left--) {
                  try {
                    return await boss.must(...args);
                  } catch (error) {
                    const { message } = error as Error;
                    if (
                      left === 0 || !message.includes("too many in a minute")
                    ) {
                      throw error;
                    }
                    await new Promise((resolve) => setTimeout(resolve, 10_000));
                  }
                }
              };
              const granted = JSON.parse(
                (await patiently("access", "grant", "list", "--json"))
                  .match(/[[{][^]*[\]}]/)![0],
              );
              const grants: {
                id: string;
                actions: string[];
                resource: { kind: string; pattern: string };
              }[] = granted.grants ?? granted;
              const run = grants.find(({ actions, resource }) =>
                actions.includes("run") && resource.pattern === "helper"
              );
              assert(run !== undefined, JSON.stringify(granted));
              await patiently("access", "grant", "revoke", run.id);
              await button.click();
              await ann.app.getByRole("alertdialog")
                .getByRole("button", { name: "Delete" }).click();
              await ann.sees(/Access denied|may not|denied/);
              assertEquals(await ann.answers.count(), 4);
            },
          );
        }, { dashboard: true });
      });
    } finally {
      await browser.close();
    }
  },
});

Deno.test({
  name: "the chat app, with an agent that keeps nothing",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model(script);
    const executablePath = Deno.env.get("AI_AGENT_TEST_BROWSER");
    const browser = await chromium.launch(
      executablePath === undefined ? { channel: "chrome" } : { executablePath },
    );
    try {
      await withRepo(async (repo) => {
        await repo.create("@probe/web", "web-1", { mark: "MARK" });
        const tokens = await tokensFor(repo, ["boss"]);
        await withApp(repo);
        await withServe(repo, tokens, async (serve) => {
          await serve.as("boss").create(
            "@swamp/swamp-ai-agent",
            "none",
            model.settings({
              keepAnswersFor: "ephemeral",
              limits: { modelCalls: 2 },
              tools: [{ name: "look", behavior: "web-1", method: "look_up" }],
              evals: {
                costUsd: 5,
                cases: [{
                  name: "one",
                  question: "PLAIN for an eval",
                  assert: ["false"],
                }],
              },
            }),
          );
          const boss = await Viewer.signIn(
            browser,
            serve.url,
            tokens.get("boss")!,
          );
          await boss.app.getByRole("button", { name: "none" }).click();
          await boss.sees("You see each one once.");
          await boss.sees("not kept");

          await boss.ask("none", "FIRST question");
          await boss.sees("ANSWER 1");
          await boss.sees("your next question starts anew");
          await boss.page.waitForURL(/\/none\/answer-[0-9a-f-]{36}$/);
          const list = boss.app.getByRole("complementary");
          await list.getByText("This agent doesn't keep answers.").waitFor();

          // the next one stands alone, and the model isn't sent the last
          await boss.ask("none", "SECOND question");
          await until(
            "only the second",
            async () => {
              const text = await boss.text();
              return text.includes("SECOND question") &&
                text.includes("ANSWER 1") && !text.includes("FIRST question");
            },
            20,
          );
          assert(!model.asked.at(-1)!.text.includes("FIRST question"));

          // one that fails says why, and what it cost
          await boss.ask("none", "LOOP question");
          await boss.sees(/limit on model calls.*It cost \$0\.\d+/);
          await boss.sees("LOOP question");
          assertEquals(
            await boss.app.getByRole("button", { name: /^Details/ }).count(),
            0,
          );

          // it has no address of its own
          await boss.page.waitForURL(/\/none$/);

          // an answer that is left is gone, which it says, and one can go on
          await boss.ask("none", "THIRD question");
          await boss.sees("ANSWER 1");
          await boss.page.waitForURL(/\/none\/answer-[0-9a-f-]{36}$/);
          assert(!(await boss.text()).includes("LOOP question"));
          await boss.page.reload();
          await boss.sees("You have no conversation with that id");
          await boss.ask("none", "FOURTH question");
          await boss.sees("ANSWER 1");

          await boss.app.getByRole("button", { name: "Evals" }).click();
          await boss.sees("so you see each one once");
          await boss.app.getByRole("button", { name: /^Run all/ }).click();
          await boss.sees(/0 passed, 1 failed/);
        }, { dashboard: true });
      });
    } finally {
      await browser.close();
    }
  },
});

Deno.test({
  name: "the chat app, with an answer that expires while it is open",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async () => {
    await using model = new Model(script);
    const executablePath = Deno.env.get("AI_AGENT_TEST_BROWSER");
    const browser = await chromium.launch(
      executablePath === undefined ? { channel: "chrome" } : { executablePath },
    );
    try {
      await withRepo(async (repo) => {
        const tokens = await tokensFor(repo, ["boss"]);
        await withApp(repo);
        await withServe(repo, tokens, async (serve) => {
          await serve.as("boss").create(
            "@swamp/swamp-ai-agent",
            "short",
            model.settings({ keepAnswersFor: "1m" }),
          );
          const boss = await Viewer.signIn(
            browser,
            serve.url,
            tokens.get("boss")!,
          );
          await boss.app.getByRole("button", { name: "short" }).click();
          await boss.ask("short", "FIRST question");
          await boss.sees("ANSWER 1");
          const saved = Date.now();
          const list = boss.app.getByRole("list");
          await list.getByText("FIRST question").waitFor();
          await until(
            "its minute is over",
            () => Date.now() > saved + 61_000,
            90,
          );

          // a follow-up is refused before the model is asked, and says why
          const before = model.asked.length;
          await boss.ask("short", "SECOND question");
          await boss.sees("It may have expired");
          assertEquals(model.asked.length, before);
          // the list knows by now, and what was typed is not lost
          await list.getByText("FIRST question").waitFor({ state: "detached" });
          assertEquals(
            await boss.app.getByLabel("Ask short").inputValue(),
            "SECOND question",
          );

          // opened again, it is gone, and one can go on without it
          await boss.page.reload();
          await boss.sees("You have no conversation with that id");
          assert(!/FIRST question|ANSWER 1/.test(await boss.text()));
          await boss.app.getByRole("button", { name: "New conversation" })
            .click();
          await boss.ask("short", "THIRD question");
          await boss.sees("ANSWER 1");
          assert(!model.asked.at(-1)!.text.includes("FIRST question"));
        }, { dashboard: true });
      });
    } finally {
      await browser.close();
    }
  },
});

Deno.test({
  name: "the chat app, with an agent that keeps what its tools return",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(script);
    const executablePath = Deno.env.get("AI_AGENT_TEST_BROWSER");
    const browser = await chromium.launch(
      executablePath === undefined ? { channel: "chrome" } : { executablePath },
    );
    try {
      await withRepo(async (repo) => {
        await repo.create("@probe/web", "web-1", { mark: '{"in":["a text"]}' });
        const tokens = await tokensFor(repo, ["boss"]);
        await withApp(repo);
        await withServe(repo, tokens, async (serve) => {
          const boss = serve.as("boss");
          await boss.create(
            "@swamp/swamp-ai-agent",
            "keeps",
            model.settings({
              tools: [{ name: "look", behavior: "web-1", method: "look_up" }],
              trace: { toolResults: true, keepFor: "2d" },
            }),
          );
          const viewer = await Viewer.signIn(
            browser,
            serve.url,
            tokens.get("boss")!,
          );
          const { app, page } = viewer;
          // few connections, so nothing here waits for a turn
          page.setDefaultTimeout(15_000);
          const press = async (name: string | RegExp, key = "Enter") => {
            await app.getByRole("button", { name }).first().focus();
            await page.keyboard.press(key);
          };

          await t.step("it says so before anybody asks", async () => {
            await app.getByRole("button", { name: "keeps" }).click();
            await viewer.sees(
              "This agent keeps what its tools return for 2 days. Whoever may read its data can read it.",
            );
          });

          await t.step("its steps open with the keyboard", async () => {
            await viewer.ask("keeps", "BAD RESULT question");
            await viewer.sees("ANSWER 2");
            await press(/^3 steps · used look$/);
            const steps = app.getByRole("list", { name: "Steps" });
            await steps.waitFor();
            assertEquals(await steps.getByRole("listitem").count(), 3);
            assertEquals(await steps.getByLabel("worked").count(), 3);
            await press(/^look/, "Space");
            await viewer.sees("What this tool returned can be opened above.");
            await viewer.sees("Kept for 2 days");
          });

          await t.step("what the tool returned runs nothing", async () => {
            await press("Open what the tools returned");
            const result = app.getByRole("region", {
              name: "What it returned",
            });
            await result.getByRole("button", { name: "Unfold all" }).click();
            await result.getByText("HOSTILE ANSWER").first().waitFor();
            await result.getByText("[U+202E]").first().waitFor();
            assertEquals(await result.locator("img, script, a").count(), 0);
            assert(await page.title() !== "RAN");
            assertEquals(viewer.far, []);
            assertEquals(
              await app.getByRole("button", {
                name: "Open what the tools returned",
              }).count(),
              0,
            );
          });

          await t.step("JSON in a text opens as data", async () => {
            await press("Show as data");
            await viewer.sees("JSON in a text");
            assertEquals(await app.getByText("[1 item]").count() > 0, true);
            await press("Show as it was");
          });

          await t.step(
            "it fills the screen, and Escape ends that",
            async () => {
              const result = app.getByRole("region", {
                name: "What it returned",
              });
              await result.getByRole("button", { name: "Full screen" }).click();
              const dialog = app.getByRole("dialog", {
                name: "What it returned",
              });
              await dialog.getByRole("button", { name: "Unfold all" }).click();
              await dialog.getByText("HOSTILE ANSWER").first().waitFor();
              const [box, whole] = await Promise.all([
                dialog.boundingBox(),
                app.locator("html").boundingBox(),
              ]);
              assert(box!.width > whole!.width * 0.9, JSON.stringify(box));
              await page.keyboard.press("Escape");
              await dialog.waitFor({ state: "detached" });
            },
          );

          await t.step("one that is gone says so", async () => {
            const id = new URL(page.url()).pathname.split("/").pop()!;
            // what a cleanup does once its time is up
            await boss.must(
              ...["data", "delete", "keeps", id.replace("answer", "trace")],
              "--force",
            );
            await page.reload();
            await viewer.sees("ANSWER 2");
            await press(/^3 steps/);
            await press("Open what the tools returned");
            await viewer.sees("It could not be opened");
            await viewer.sees(/Nothing is kept of what the tools returned/);
          });
        }, { dashboard: true });
      });
    } finally {
      await browser.close();
    }
  },
});

Deno.test({
  name: "the chat app, while its connection is refused",
  sanitizeResources: false,
  sanitizeOps: false,
  fn: async (t) => {
    await using model = new Model(script);
    const executablePath = Deno.env.get("AI_AGENT_TEST_BROWSER");
    const browser = await chromium.launch(
      executablePath === undefined ? { channel: "chrome" } : { executablePath },
    );
    try {
      await withRepo(async (repo) => {
        const tokens = await tokensFor(repo, ["boss"]);
        await withApp(repo);
        await withServe(repo, tokens, async (serve) => {
          const boss = serve.as("boss");
          for (const name of ["first", "second"]) {
            await boss.create(
              "@swamp/swamp-ai-agent",
              name,
              model.settings({}),
            );
          }
          const line = new Line();
          const viewer = await Viewer.signIn(
            browser,
            serve.url,
            tokens.get("boss")!,
            line,
          );
          const open = (agent: string) =>
            viewer.app.getByRole("button", { name: agent, exact: true })
              .click();
          const isReconnecting = async () => {
            await viewer.sees("Reconnecting to swamp");
            assert(!(await viewer.text()).includes("Waiting for the agent"));
          };

          await t.step("a list opened meanwhile loads afterwards", async () => {
            await open("first");
            await viewer.ask("first", "EARLIER question");
            await viewer.sees("ANSWER 1");
            await open("second");
            await viewer.sees("None yet.");
            await line.cut();
            await open("first");
            await isReconnecting();
            line.mend();
            await viewer.sees("EARLIER question");
            assert(!(await viewer.text()).includes("Reconnecting"));
          });

          await t.step("so does one that was being loaded", async () => {
            await open("second");
            await viewer.sees("None yet.");
            const slow = boss.ask("first", "SLOW question");
            await until(
              "the agent is busy",
              () => model.asked.some(({ text }) => text.includes("SLOW")),
            );
            await open("first");
            await viewer.sees("Waiting for the agent");
            await line.cut();
            await isReconnecting();
            line.mend();
            // the agent is still busy, and what was lost is no longer shown
            await viewer.sees("Waiting for the agent");
            assert(!(await viewer.text()).includes("Try again"));
            await slow;
            await viewer.sees("EARLIER question");
          });
        }, { dashboard: true });
      });
    } finally {
      await browser.close();
    }
  },
});
