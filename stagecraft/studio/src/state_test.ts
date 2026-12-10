// Copyright (C) 2026 System Initiative, Inc.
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

// Simulate mode's state on a served file that changes: the server is a stub
// of fetch that answers with whatever text the test has saved last.

import { assert, assertEquals, assertMatch } from "@std/assert";
import { browserAddress, memoryAddress } from "./address.ts";
import { setBasePath } from "./route.ts";
import {
  api,
  autoOrientation,
  board,
  boardError,
  copyEntry,
  discardWalk,
  drawn,
  factories,
  factory,
  flashText,
  followAddress,
  frame,
  frameIndex,
  frames,
  go,
  goFrame,
  good,
  graph,
  itemCopy,
  itemTab,
  itemTicket,
  itemTicketError,
  listen,
  loadBoard,
  loadDefinitionFile,
  loadTicket,
  loadWorkItem,
  mode,
  orientationSetting,
  pickEntry,
  pickOrientation,
  pickScenario,
  pinnedIsOlder,
  playing,
  prepareItemCopy,
  reloadFactories,
  resetPickedFor,
  runFirstRead,
  runs,
  scenario,
  selectFactory,
  selection,
  setAddress,
  setConnected,
  setPlaying,
  setStudioSource,
  setTheme,
  simOverlay,
  sourceError,
  stale,
  startRoute,
  type StudioEvent,
  systemLight,
  takeStep,
  theme,
  themeSetting,
  walk,
  walkError,
  walkPending,
  walkPlayed,
  workItem,
  workItemError,
  workItemKey,
} from "./state.ts";
import { readWorkItem } from "../../extensions/models/_lib/engine/studio_work_item.ts";
import {
  LOOPED_REVIEW,
  scenarioItem,
} from "../../extensions/models/_lib/engine/studio_work_items_testing.ts";
import { testEnv } from "../../extensions/models/_lib/engine/test_support.ts";
import {
  exampleText,
  loadOk,
  modelPath,
  raisePlanLimit,
} from "./test_support.ts";
import { copyIsCurrent, loadItem } from "./work_item.ts";

const NAME = "build-swamp-extension";

// The page reads through its source (broker_source.ts in the app): here one
// that answers each read with whatever the test's fetch stub gives, and
// lets the test send the page an event.
const sourceListeners = new Set<(event: StudioEvent) => void>();
setStudioSource({
  get: (path) => globalThis.fetch(path),
  subscribe(listener) {
    sourceListeners.add(listener);
    return () => sourceListeners.delete(listener);
  },
  theme: () => null,
});
const sendEvent = (event: StudioEvent) =>
  sourceListeners.forEach((listener) => listener(event));

async function served(run: (save: (text: string) => void) => Promise<void>) {
  let text = "";
  const real = globalThis.fetch;
  globalThis.fetch = () =>
    Promise.resolve(
      new Response(
        JSON.stringify({ path: modelPath(NAME), text, digest: "sha256:x" }),
        { headers: { "content-type": "application/json" } },
      ),
    );
  try {
    await run((next) => (text = next));
  } finally {
    globalThis.fetch = real;
  }
}

const churn = () => runs.value?.find((r) => r.name === "plan-churn");

Deno.test("state: a reload re-runs the scenarios and replays the walk; a broken file keeps the last results", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    assertEquals(runs.value?.map((r) => [r.name, r.ok && r.played.passed]), [
      ["plan-churn", true],
      ["plan-to-release", true],
      ["duplicate-exit", true],
      ["duplicate-after-retarget", true],
    ]);
    assertEquals(scenario.value, "plan-churn");

    // Branch before the fifth revise and try approve instead.
    pickScenario("plan-churn");
    goFrame(15);
    await takeStep({ move: "approve" });
    assertEquals(walk.value?.branchAt, 15);
    assertEquals(frames.value.length, 17);
    assertEquals(frameIndex.value, 16);
    assert(frames.value[16].refused);
    assert(copyEntry.value?.passed, JSON.stringify(copyEntry.value));

    // The agent raises plan's cycle limit: the scenario's expected refusal
    // now goes through, and the walk replays on the new definition.
    const before = walkPlayed.value;
    save(raisePlanLimit(text));
    await loadDefinitionFile();
    const run = churn();
    assert(run?.ok);
    assert(!run.played.passed);
    assert(
      run.played.failures.some((f) => f.step === 16),
      JSON.stringify(run.played.failures),
    );
    assert(walkPlayed.value !== before);
    assertEquals(walk.value?.steps, [{ move: "approve" }]);

    // A file that fails the schema keeps the last results, marked stale.
    const last = runs.value;
    save(text.replace("initial: true", "initial: maybe"));
    await loadDefinitionFile();
    assert(stale.value);
    assertEquals(runs.value, last);
  });
});

Deno.test("state: a step taken while a reload runs keeps the reload's results, and the walk ends on the new definition", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    // The agent saves while the person takes a step: neither is lost.
    save(raisePlanLimit(text));
    const reload = loadDefinitionFile();
    const step = takeStep({ move: "approve" });
    await Promise.all([reload, step]);
    const run = churn();
    assert(run?.ok);
    assert(!run.played.passed, "the reload's results were kept");
    assertEquals(walk.value?.steps, [{ move: "approve" }]);
    assertEquals(walkPlayed.value?.frames.length, 17);
    assertEquals(frameIndex.value, 16);
  });
});

Deno.test("state: a walk discarded while its step is still playing leaves nothing behind", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    const step = takeStep({ move: "approve" });
    discardWalk();
    await step;
    assertEquals(walk.value, null);
    assertEquals(walkPlayed.value, null);
    assertEquals(copyEntry.value, null);
    assertEquals(frames.value.length, 22);
  });
});

Deno.test("state: stepping or jumping pauses playback, and a new step's Copy entry waits for it", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    setPlaying(true);
    goFrame(15);
    assertEquals(playing.value, false);

    await takeStep({ move: "approve" });
    assert(copyEntry.value !== null);
    // While the next step plays, the last walk's entry is not offered.
    const step = takeStep({ wait: 60 });
    assertEquals(copyEntry.value, null);
    await step;
    assert(copyEntry.value?.text.includes("wait: 60"));
  });
});

Deno.test("state: a walk the engine cannot run keeps its banner's walk, and Copy says why instead of checking", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    // A wait too long for the clock throws in the engine.
    await takeStep({ wait: 1e300 });
    assert(walk.value !== null, "the walk stays, so Discard does too");
    assertEquals(walkPending.value, false);
    assertEquals(walkPlayed.value, null);
    assert(walkError.value?.includes("Invalid time value"), walkError.value!);
    assertEquals(frame.value, null);
    assertEquals(copyEntry.value, null);
    assert(flashText.value?.startsWith("The walk could not run"));

    discardWalk();
    assertEquals(walkError.value, null);
    assertEquals(frames.value.length, 22);
    flashText.value = null;
  });
});

Deno.test("state: while a step plays, the frames it replaces stay and take no clicks or steps", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    // A first step: the scenario's frames stay while it plays.
    const first = takeStep({ move: "approve" });
    assert(walkPending.value);
    assertEquals(frames.value.length, 22);
    assert(frame.value !== null, "no false could-not-run while it plays");
    goFrame(3);
    assertEquals(frameIndex.value, 15);
    setPlaying(true);
    assertEquals(playing.value, false);
    await takeStep({ wait: 60 });
    await first;
    assertEquals(walkPending.value, false);
    assertEquals(walk.value?.steps, [{ move: "approve" }]);
    assertEquals(frameIndex.value, 16);

    // A later step: the walk's own frames stay while it plays.
    const second = takeStep({ wait: 60 });
    assert(walkPending.value);
    assertEquals(frames.value.length, 17);
    await second;
    assertEquals(frames.value.length, 18);
    assertEquals(frameIndex.value, 17);
  });
});

Deno.test("state: steps and reloads at once share one settle, which ends on the newest walk and definition", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    const step = takeStep({ move: "approve" });
    save(raisePlanLimit(text));
    const reload = loadDefinitionFile();
    // A discard and a new branch while both run.
    discardWalk();
    goFrame(15);
    const again = takeStep({ wait: 60 });
    await Promise.all([step, reload, again]);
    assertEquals(walk.value?.steps, [{ wait: 60 }]);
    assertEquals(walkPending.value, false);
    assertEquals(walkPlayed.value?.frames.length, 17);
    const run = churn();
    assert(run?.ok);
    assert(!run.played.passed, "the reload's results were kept");
    assert(copyEntry.value?.text.includes("wait: 60"));
  });
});

Deno.test("state: a step from a scenario that did not run says why", async () => {
  const text = (await exampleText(NAME)).replace(
    /\n( *)- scenario: plan-churn\n/,
    (m, pad) => `${m}${pad}  bogus: 1\n`,
  );
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    assert(churn()?.ok === false);
    await takeStep({ move: "approve" });
    assertEquals(walk.value, null);
    assertEquals(
      flashText.value,
      "plan-churn could not run, so there is no frame to step from",
    );
    flashText.value = null;
  });
});

Deno.test("state: the walk's entry takes a free name, and flags the placeholder override note", async () => {
  const text = (await exampleText(NAME)).replace(
    "- scenario: plan-to-release\n",
    "- scenario: plan-churn-walk\n",
  );
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    assert(runs.value?.some((r) => r.name === "plan-churn-walk"));
    pickScenario("plan-churn");
    goFrame(15);
    await takeStep({ override: { stage: "plan", note: "one more pass" } });
    assert(
      copyEntry.value?.text.includes("- scenario: plan-churn-walk-2\n"),
      copyEntry.value?.text,
    );
    assertEquals(copyEntry.value?.placeholders, ["plan"]);

    // A file that cannot be read keeps the last good definition, whose
    // scenarios the next step's name still avoids. (served restores fetch.)
    globalThis.fetch = () => Promise.reject(new Error("offline"));
    await loadDefinitionFile();
    assertEquals(runs.value?.some((r) => r.name === "plan-churn-walk"), true);
    await takeStep({ wait: 60 });
    assert(
      copyEntry.value?.text.includes("- scenario: plan-churn-walk-2\n"),
      copyEntry.value?.text,
    );
  });
});

Deno.test("state: a walk open when the definition goes away is not left playing", async () => {
  const text = await exampleText(NAME);
  await served(async (save) => {
    save(text);
    await selectFactory(NAME);
    pickScenario("plan-churn");
    goFrame(15);
    const step = takeStep({ move: "approve" });
    assert(walkPending.value);
    // As when the last factory is removed: no good definition is left.
    good.value = null;
    await step;
    assert(walk.value !== null);
    assertEquals(walkPending.value, false);
  });
});

Deno.test("state: a selected factory removed for real says so, and the page moves to the next", async () => {
  const text = await exampleText(NAME);
  let listed = [NAME, "other"];
  const real = globalThis.fetch;
  globalThis.fetch = (input) => {
    const url = String(input);
    const body = url === "/api/factories"
      ? { factories: listed.map((name) => ({ name, path: modelPath(name) })) }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    await selectFactory(NAME);
    await reloadFactories();
    assertEquals(factory.value, NAME);
    assertEquals(flashText.value, null);

    listed = ["other"];
    await reloadFactories();
    assertEquals(flashText.value, `factory '${NAME}' was removed`);
    assertEquals(factory.value, "other");
  } finally {
    globalThis.fetch = real;
  }
});

/**
 * Waits until `done` holds, for a reload the page started without awaiting
 * it. Under load its reads can be far apart, so there is no quiet period to
 * wait for: only the reads themselves, or a deadline that fails saying what
 * never came.
 */
async function until(what: string, done: () => boolean, seen: () => unknown) {
  const deadline = Date.now() + 10_000;
  while (!done()) {
    if (Date.now() > deadline) {
      throw new Error(`gave up waiting for ${what}: ${JSON.stringify(seen())}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}

Deno.test("state: after its connection comes back, the page reads the list and the definition again", async () => {
  const text = await exampleText(NAME);
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (input) => {
    const url = String(input);
    asked.push(url);
    const body = url === "/api/factories"
      ? { factories: [{ name: NAME, path: modelPath(NAME) }] }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  // A reload asks for the list as the open is dispatched, so a reload that
  // should not happen shows by the next task; one more yield covers a
  // reload that would start a little later.
  const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0));
  try {
    await selectFactory(NAME);
    // startStudio sets the page's connection before it listens.
    setConnected(true);
    listen();
    asked.length = 0;
    // The first connection reads nothing again.
    setConnected(true);
    await nextTask();
    assertEquals(asked, []);

    setConnected(false);
    setConnected(true);
    await until(
      "the list and the definition",
      () => asked.includes(api(NAME)),
      () => asked,
    );
    // The theme report is read again too, so a theme edited meanwhile shows.
    assertEquals(
      asked.sort(),
      ["/api/factories", api(NAME), "/api/theme"].sort(),
    );

    // Connected again with no drop before it does not.
    asked.length = 0;
    setConnected(true);
    await nextTask();
    assertEquals(asked, []);
  } finally {
    globalThis.fetch = realFetch;
  }
});

/** A fetch stub answering the list and the definition, noting each read. */
async function listAndDefinition(asked: string[]): Promise<typeof fetch> {
  const text = await exampleText(NAME);
  return (input) => {
    const url = String(input);
    asked.push(url);
    const body = url === "/api/factories"
      ? { factories: [{ name: NAME, path: modelPath(NAME) }] }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
}

Deno.test("state: a page that starts disconnected reads the list and the definition when its connection comes up", async () => {
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = await listAndDefinition(asked);
  try {
    await selectFactory(NAME);
    // Inside the dashboard, the app's socket can open after the page starts.
    setConnected(false);
    listen();
    asked.length = 0;
    setConnected(true);
    await until(
      "the list and the definition",
      () => asked.includes(api(NAME)),
      () => asked,
    );
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("state: first reads refused while disconnected run again when the connection comes back, and only then", async () => {
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = await listAndDefinition(asked);
  const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0));
  try {
    await selectFactory(NAME);
    setConnected(false);
    listen();
    let runs = 0;
    await runFirstRead(() => {
      runs++;
      return runs === 1
        ? Promise.reject(new Error("Not connected"))
        : Promise.resolve();
    });
    assertEquals(sourceError.value, "Not connected");
    asked.length = 0;
    setConnected(true);
    // The page's own first reads run again, for the view its address
    // names, in place of the plain re-read.
    await until("the first reads again", () => runs === 2, () => runs);
    await nextTask();
    assertEquals(asked.filter((u) => u !== "/api/theme"), []);
    // Connected again with no drop runs nothing more.
    setConnected(true);
    await nextTask();
    assertEquals(runs, 2);
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("state: first reads that fail while connected are not retried on every answer (studio serve)", async () => {
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = await listAndDefinition(asked);
  const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0));
  try {
    await selectFactory(NAME);
    setConnected(true);
    listen();
    let runs = 0;
    await runFirstRead(() => {
      runs++;
      return Promise.reject(new Error("model.search failed"));
    });
    // studio serve says connected after every answer, errors included.
    for (let i = 0; i < 3; i++) setConnected(true);
    await nextTask();
    assertEquals(runs, 1);
    assertEquals(sourceError.value, "model.search failed");
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("state: a connection that comes up while the first reads run retries them at once when they fail", async () => {
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = await listAndDefinition(asked);
  try {
    await selectFactory(NAME);
    setConnected(false);
    listen();
    let runs = 0;
    let refuse: (e: Error) => void = () => {};
    const first = runFirstRead(() => {
      runs++;
      return runs === 1
        ? new Promise<void>((_, reject) => (refuse = reject))
        : Promise.resolve();
    });
    asked.length = 0;
    setConnected(true);
    // No plain re-read while the first reads are still out.
    assertEquals(asked, []);
    refuse(new Error("Not connected"));
    await first;
    assertEquals(runs, 2);
  } finally {
    globalThis.fetch = realFetch;
  }
});

Deno.test("state: a board whose read failed is read again when the remote serve is readable again", async () => {
  const text = await exampleText(NAME);
  const realFetch = globalThis.fetch;
  let limited = true;
  const asked: string[] = [];
  globalThis.fetch = (input) => {
    const url = String(input);
    asked.push(url);
    const [status, body] = url.startsWith("/api/work-items?")
      ? limited
        ? [422, { error: "wss://swamp.example.com is rate-limiting" }]
        : [200, { factory: NAME, items: [], problems: [] }]
      : url === "/api/factories"
      ? [200, { factories: [{ name: NAME, path: modelPath(NAME) }] }]
      : [200, { path: modelPath(NAME), text, digest: "sha256:x" }];
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    await selectFactory(NAME);
    mode.value = "board";
    listen();
    await loadBoard();
    assertMatch(boardError.value ?? "", /rate-limiting/);
    limited = false;
    asked.length = 0;
    sendEvent({ kind: "readable" });
    await until("the board", () => boardError.value === null, () => asked);
    // The list and the definition are read again too; wait for both, so no
    // read outlives this test's fetch.
    await until(
      "the list and the definition",
      () => asked.includes(api(NAME)),
      () => asked,
    );
    assertEquals(boardError.value, null);
    assertEquals(board.value?.items, []);
  } finally {
    mode.value = "design";
    globalThis.fetch = realFetch;
  }
});

Deno.test("state: a first view of a board shows the cards before their parks, then the full read; a refresh reads once in full (#4799)", async () => {
  const text = await exampleText(NAME);
  const realFetch = globalThis.fetch;
  const asked: string[] = [];
  const card = (parksPending: boolean) => ({
    key: "team-a",
    title: null,
    trackerRef: null,
    status: "active",
    stage: "plan",
    cycle: 1,
    enteredAt: null,
    waiting: null,
    parked: [],
    pinnedDigest: "sha256:x",
    ...(parksPending ? { parksPending: true } : {}),
  });
  let shownQuick: unknown = undefined;
  globalThis.fetch = (input) => {
    const url = String(input);
    asked.push(url);
    const body = url.startsWith("/api/work-items?")
      ? {
        factory: NAME,
        items: [card(url.endsWith("&parks=later"))],
        problems: [],
      }
      : url.startsWith("/api/tickets?")
      ? { tracker: null, tickets: [], claimed: [] }
      : url === "/api/factories"
      ? { factories: [{ name: NAME, path: modelPath(NAME) }] }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    // The full read answers after the quick one has been shown.
    if (url.startsWith("/api/work-items?") && !url.endsWith("&parks=later")) {
      shownQuick = board.value?.items[0]?.parksPending;
    }
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        status: 200,
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    await selectFactory(NAME);
    mode.value = "board";
    asked.length = 0;
    await loadBoard();
    const reads = asked.filter((u) => u.startsWith("/api/work-items?"));
    assertEquals(reads, [
      `/api/work-items?factory=${NAME}&parks=later`,
      `/api/work-items?factory=${NAME}`,
    ]);
    assertEquals(shownQuick, true);
    assertEquals(board.value?.items[0]?.parksPending, undefined);
    asked.length = 0;
    await loadBoard();
    assertEquals(
      asked.filter((u) => u.startsWith("/api/work-items?")),
      [`/api/work-items?factory=${NAME}`],
    );
  } finally {
    mode.value = "design";
    globalThis.fetch = realFetch;
  }
});

// --- the address -------------------------------------------------------------------

/** A browser's address bar and history, for the routing tests. */
function withAddress(start: string) {
  const g = globalThis as unknown as Record<string, unknown>;
  const before = { location: g.location, history: g.history };
  const pushed: string[] = [];
  const location = { pathname: start };
  g.location = location;
  g.history = {
    pushState: (_: unknown, __: string, href: string) => {
      pushed.push(href);
      location.pathname = href;
    },
    replaceState: (_: unknown, __: string, href: string) => {
      location.pathname = href;
    },
  };
  return {
    location,
    pushed,
    restore() {
      g.location = before.location;
      g.history = before.history;
      mode.value = "design";
      workItemKey.value = null;
    },
  };
}

Deno.test("state: each view is an address: the tabs and the picker push it, and a work item's page keeps its own", async () => {
  const text = await exampleText(NAME);
  const address = withAddress("/");
  const asked: string[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = (input: string | URL | Request) => {
    const url = String(input);
    asked.push(url);
    const body = url.startsWith("/api/work-items")
      ? { factory: NAME, items: [], problems: [] }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    await selectFactory(NAME, "push");
    assertEquals(address.location.pathname, `/f/${NAME}/design`);
    await go({ view: "board", factory: NAME });
    assertEquals(mode.value, "board");
    assertEquals(address.location.pathname, `/f/${NAME}/board`);
    // Asking for the board keeps the server's poll of its work items alive.
    for (let i = 0; i < 10 && board.value === null; i++) {
      await new Promise((r) => setTimeout(r, 0));
    }
    assert(asked.includes(`/api/work-items?factory=${NAME}`), asked.join());
    assertEquals(board.value?.factory, NAME);
    await go({ view: "work-item", key: "team-a" });
    assertEquals([mode.value, workItemKey.value], ["work-item", "team-a"]);
    assertEquals(address.location.pathname, "/w/team-a");
    // The picker on a work item's page leaves its address alone.
    await selectFactory(NAME, "push");
    assertEquals(address.location.pathname, "/w/team-a");
    assertEquals(address.pushed, [
      `/f/${NAME}/design`,
      `/f/${NAME}/board`,
      "/w/team-a",
    ]);
    // Going to the view already shown adds no entry.
    await go({ view: "work-item", key: "team-a" });
    assertEquals(address.pushed.length, 3);
  } finally {
    globalThis.fetch = real;
    address.restore();
  }
});

Deno.test("state: an address naming a factory the repo does not have says so", async () => {
  const address = withAddress("/");
  try {
    factories.value = [{ name: NAME, path: modelPath(NAME) }];
    await go({ view: "simulate", factory: "nobody" });
    assertEquals(mode.value, "simulate");
    assert(factory.value !== "nobody");
    assertEquals(flashText.value, "no factory named 'nobody'");
  } finally {
    address.restore();
  }
});

Deno.test("state: in the swamp app the view lives in memory: the frame's address and history are never touched, and the dashboard is told each move", async () => {
  // The dashboard's sandboxed frame: WebKit refuses a path change there
  // (#5583), so any history call fails the test, and the frame's own path is
  // its launch page, which names no view.
  const g = globalThis as unknown as Record<string, unknown>;
  const before = { location: g.location, history: g.history };
  const refuse = () => {
    throw new Error("history touched in the app's frame");
  };
  const frame = { pathname: "/w/ws/app-files/tok/index.html" };
  g.location = frame;
  g.history = { pushState: refuse, replaceState: refuse };
  const text = await exampleText(NAME);
  const real = globalThis.fetch;
  globalThis.fetch = (input: string | URL | Request) => {
    const url = String(input);
    const body = url.startsWith("/api/work-items")
      ? { factory: NAME, items: [], problems: [] }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  const told: string[] = [];
  const address = memoryAddress(`/f/${NAME}/board`, (p) => told.push(p));
  try {
    setBasePath("/w/ws/app-files/tok");
    setAddress(address);
    flashText.value = null;
    // It opens on the view the dashboard's address names, not the frame's.
    const start = startRoute();
    assertEquals(start, { view: "board", factory: NAME });
    assertEquals(flashText.value, null);
    factories.value = [{ name: NAME, path: modelPath(NAME) }];
    await selectFactory(NAME, "replace");
    await go({ view: "work-item", key: "team-a" });
    assertEquals(address.current(), "/w/team-a");
    // The dashboard's back: the page shows that view, and is not told back.
    followAddress();
    address.moved(`/f/${NAME}/board`);
    for (let i = 0; i < 10 && mode.value !== "board"; i++) {
      await new Promise((r) => setTimeout(r, 0));
    }
    assertEquals(mode.value, "board");
    assertEquals(told, ["/w/team-a"]);
    assertEquals(frame.pathname, "/w/ws/app-files/tok/index.html");
  } finally {
    globalThis.fetch = real;
    g.location = before.location;
    g.history = before.history;
    setAddress(browserAddress());
    setBasePath("");
    mode.value = "design";
    workItemKey.value = null;
  }
});

// --- the work-item page ------------------------------------------------------------

Deno.test("state: a work item's page draws the definition it pinned, its overlay and frame, and says when the file has moved on", async () => {
  const stored = await scenarioItem(
    "build-swamp-extension.yaml",
    LOOPED_REVIEW,
    "team-loop-abcd",
  );
  const data = await readWorkItem(stored.query, "team-loop-abcd", testEnv());
  assert(data !== null);
  const original = await exampleText(NAME);
  let text = original;
  const address = withAddress("/");
  const asked: string[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = (input: string | URL | Request) => {
    const url = String(input);
    asked.push(url);
    const body = url.startsWith("/api/work-items/")
      ? { ...data, run: { ...data.run, factory: NAME } }
      : { path: modelPath(NAME), text, digest: "sha256:x" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    factories.value = [{ name: NAME, path: modelPath(NAME) }];
    await go({ view: "work-item", key: "team-loop-abcd" });
    await loadWorkItem();
    assert(asked.includes("/api/work-items/team-loop-abcd"), asked.join());
    assertEquals(address.location.pathname, "/w/team-loop-abcd");
    const item = workItem.value;
    assert(item !== null);
    // The graph and the panels show the pinned definition and the run.
    assertEquals(drawn.value?.definition, item.definition);
    assert(graph.value !== null);
    assertEquals(frame.value, item.frame);
    assertEquals(simOverlay.value?.current, "plan-review");
    assertEquals(simOverlay.value?.entries, { plan: 2, "plan-review": 2 });
    // The factory it started in is picked, and its file is the pinned one.
    assertEquals(factory.value, NAME);
    assertEquals(pinnedIsOlder.value, false);
    // A timeline entry selects its stage on the graph.
    const rework = item.data.run.journal.findIndex((e) =>
      e.type === "advanced" && e.transition === "rework"
    );
    pickEntry(rework);
    assertEquals(selection.value, { kind: "stage", stage: "plan" });
    // The file moves on: the item is still drawn on its pin, and says so.
    text = original.replace(
      "Plan the change to the extension.",
      "Plan the change to the extension, carefully.",
    );
    await loadDefinitionFile();
    assertEquals(pinnedIsOlder.value, true);
    assertEquals(drawn.value?.definition, item.definition);
    // A re-read that fails keeps the item, with the reason.
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(JSON.stringify({ error: "the datastore is away" }), {
          status: 422,
          headers: { "content-type": "application/json" },
        }),
      );
    await loadWorkItem();
    assertEquals(workItem.value, item);
    assertEquals(workItemError.value, "the datastore is away");
    // An unknown key is an error the page shows, not a stale item.
    globalThis.fetch = () =>
      Promise.resolve(
        new Response(JSON.stringify({ error: "no work item 'nope'" }), {
          status: 404,
          headers: { "content-type": "application/json" },
        }),
      );
    await go({ view: "work-item", key: "nope" });
    await loadWorkItem();
    assertEquals(workItem.value, null);
    assertEquals(workItemError.value, "no work item 'nope'");
  } finally {
    globalThis.fetch = real;
    address.restore();
    workItem.value = null;
    workItemError.value = null;
    selection.value = null;
  }
});

Deno.test("state: a work item with a ticket opens on the Ticket tab, which reads its ticket, and a failed read stays in the tab", async () => {
  const stored = await scenarioItem(
    "build-swamp-extension.yaml",
    LOOPED_REVIEW,
    "team-loop-abcd",
  );
  const data = await readWorkItem(stored.query, "team-loop-abcd", testEnv());
  assert(data !== null);
  const { kind } = data.run.tracker;
  const ticketed = {
    ...data,
    run: { ...data.run, factory: NAME, externalRefs: { [kind]: "T-1" } },
  };
  const address = withAddress("/");
  const asked: string[] = [];
  let ticket: Response | null = null;
  const real = globalThis.fetch;
  globalThis.fetch = (input: string | URL | Request) => {
    const url = String(input);
    asked.push(url);
    if (url.endsWith("/ticket") && ticket !== null) {
      return Promise.resolve(ticket);
    }
    const body = url.startsWith("/api/work-items/")
      ? url.includes("plain")
        ? { ...data, run: { ...data.run, key: "plain" } }
        : ticketed
      : { error: "not here" };
    return Promise.resolve(
      new Response(JSON.stringify(body), {
        headers: { "content-type": "application/json" },
      }),
    );
  };
  try {
    itemTab.value = "metrics";
    await go({ view: "work-item", key: "team-loop-abcd" });
    await loadWorkItem();
    assertEquals(itemTab.value, "ticket");
    // A re-read of the same item leaves the tab a person chose.
    itemTab.value = "timeline";
    await loadWorkItem();
    assertEquals(itemTab.value, "timeline");
    // The tab's read: the ticket route, held by key.
    ticket = new Response(JSON.stringify({ state: "none" }), {
      headers: { "content-type": "application/json" },
    });
    await loadTicket();
    assert(asked.includes("/api/work-items/team-loop-abcd/ticket"));
    assertEquals(itemTicket.value?.key, "team-loop-abcd");
    assertEquals(itemTicket.value?.data, { state: "none" });
    // A failed read says why, and keeps what it had; the item is untouched.
    const item = workItem.value;
    ticket = new Response(JSON.stringify({ error: "does not parse" }), {
      status: 422,
      headers: { "content-type": "application/json" },
    });
    await loadTicket();
    assertEquals(itemTicketError.value, "does not parse");
    assertEquals(itemTicket.value?.data, { state: "none" });
    assertEquals(workItem.value, item);
    // An item that names no ticket opens on Now.
    await go({ view: "work-item", key: "plain" });
    await loadWorkItem();
    assertEquals(itemTab.value, "now");
  } finally {
    globalThis.fetch = real;
    address.restore();
    workItem.value = null;
    workItemError.value = null;
    itemTicket.value = null;
    itemTicketError.value = null;
    itemTab.value = "now";
  }
});

Deno.test("state: of two scenario copies asked for, a late answer to the earlier one does not replace the later", async () => {
  const stored = await scenarioItem(
    "build-swamp-extension.yaml",
    LOOPED_REVIEW,
    "team-loop-abcd",
  );
  const full = await readWorkItem(stored.query, "team-loop-abcd", testEnv(), {
    payloads: true,
  });
  assert(full !== null);
  const shorter = {
    ...full,
    run: { ...full.run, journal: full.run.journal.slice(0, -1) },
  };
  // Each payload read waits until the test answers it.
  const held: ((body: unknown) => void)[] = [];
  const real = globalThis.fetch;
  globalThis.fetch = () =>
    new Promise((resolve) =>
      held.push((body) =>
        resolve(
          new Response(JSON.stringify(body), {
            headers: { "content-type": "application/json" },
          }),
        )
      )
    );
  try {
    workItem.value = loadItem(shorter);
    const earlier = prepareItemCopy();
    workItem.value = loadItem(full);
    const later = prepareItemCopy();
    assertEquals(held.length, 2);
    held[1](full);
    await later;
    held[0](shorter);
    await earlier;
    const copy = itemCopy.value;
    assert(copy !== null);
    assertEquals(copy.asked.entries, full.run.journal.length);
    assert(copyIsCurrent(copy, workItem.value.data.run));
  } finally {
    globalThis.fetch = real;
    workItem.value = null;
    itemCopy.value = null;
  }
});

Deno.test("state: auto orientation holds only for the factory it was picked for (swamp-club #3380)", async () => {
  const [ten, starter] = [await loadOk("ten-stage"), await loadOk("starter")];
  const [setting, was] = [orientationSetting.value, mode.value];
  try {
    mode.value = "design";
    orientationSetting.value = "auto";
    // ten-stage is 1640px across: at 834px it reads down.
    good.value = ten;
    pickOrientation({ width: 834, height: 2000 });
    assertEquals(autoOrientation.value, "down");
    // Widened until across would fit at 80%: below 85%, it stays down.
    pickOrientation({ width: 1320, height: 2000 });
    assertEquals(autoOrientation.value, "down");
    // starter fits across at 80% in an 834px pane. Opened fresh it reads
    // across, and opened after ten-stage it does too: no carry-over.
    good.value = starter;
    pickOrientation({ width: 834, height: 2000 });
    assertEquals(autoOrientation.value, "across");
  } finally {
    orientationSetting.value = setting;
    mode.value = was;
    autoOrientation.value = "across";
    resetPickedFor();
    good.value = null;
  }
});

Deno.test("state: a pane that measures nothing keeps the auto orientation (swamp-club #4312)", async () => {
  const ten = await loadOk("ten-stage");
  const [setting, was] = [orientationSetting.value, mode.value];
  try {
    mode.value = "design";
    orientationSetting.value = "auto";
    good.value = ten;
    pickOrientation({ width: 834, height: 2000 });
    assertEquals(autoOrientation.value, "down");
    // Hidden while mounted: every fit would clamp to 40% and read across.
    pickOrientation({ width: 0, height: 0 });
    assertEquals(autoOrientation.value, "down");
    pickOrientation({ width: 834, height: 0 });
    assertEquals(autoOrientation.value, "down");
    // Shown again at 1320px, where across fits at 80%: below 85%, the
    // choice held for this definition keeps it down.
    pickOrientation({ width: 1320, height: 2000 });
    assertEquals(autoOrientation.value, "down");
  } finally {
    orientationSetting.value = setting;
    mode.value = was;
    autoOrientation.value = "across";
    resetPickedFor();
    good.value = null;
  }
});

Deno.test("state: the theme follows the system until a person picks light or dark", () => {
  const [setting, os] = [themeSetting.value, systemLight.value];
  try {
    setTheme("system");
    systemLight.value = true;
    assertEquals(theme.value, "light");
    // The system changes while the page is open: auto follows it.
    systemLight.value = false;
    assertEquals(theme.value, "dark");
    // A choice holds whatever the system asks for.
    setTheme("light");
    assertEquals(theme.value, "light");
    systemLight.value = false;
    assertEquals(theme.value, "light");
    setTheme("dark");
    systemLight.value = true;
    assertEquals(theme.value, "dark");
  } finally {
    // setTheme, so what it stored is put back too.
    setTheme(setting);
    systemLight.value = os;
  }
});
