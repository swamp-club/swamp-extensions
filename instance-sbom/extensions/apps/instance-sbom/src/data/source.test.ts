import { describe, expect, test } from "bun:test";
import {
  buildRows,
  isStale,
  loadFleet,
  readShareRecord,
  type Requester,
  SHARE_NAME,
  SHARE_PREDICATE,
  ShareCache,
  shareContentPredicate,
  type ShareRef,
  STALE_AFTER_MS,
} from "./source.ts";
import { findComponent } from "../sbom/fleet.ts";
import {
  SAMPLE_MEMBERS,
  SAMPLE_SHARES,
  sampleQuery,
  sampleQueryReply,
  uuid,
} from "../preview/sample.ts";

type Answer = (p?: Record<string, unknown>) => unknown;

function fakeClient(over: Record<string, Answer> = {}) {
  const sent: { type: string; payload?: Record<string, unknown> }[] = [];
  const answers: Record<string, Answer> = {
    "federation.member.list": () => ({
      members: structuredClone(SAMPLE_MEMBERS),
    }),
    "data.query": (p) => sampleQuery(p),
    ...over,
  };
  const client: Requester = {
    request<T>(type: string, payload?: Record<string, unknown>): Promise<T> {
      sent.push({ type, payload });
      const answer = answers[type];
      if (!answer) return Promise.reject(new Error(`unexpected ${type}`));
      return Promise.resolve(answer(payload) as T);
    },
  };
  return { client, sent };
}

const contentReads = (sent: { payload?: Record<string, unknown> }[]) =>
  sent.filter((s) => s.payload?.select === "content");

describe("loadFleet", () => {
  test("lists every member instance; the hub is left out; one is not sharing", async () => {
    const { client, sent } = fakeClient();
    const fleet = await loadFleet(client, new ShareCache());
    expect(fleet.rows.map((r) => [r.memberName, r.state])).toEqual([
      ["edge-eu", "not-sharing"],
      ["payments", "sharing"],
      ["payments", "sharing"],
    ]);
    const list = sent.find((s) => s.payload?.predicate === SHARE_PREDICATE)!;
    expect(list.type).toBe("data.query");
    expect(SHARE_PREDICATE).toContain(SHARE_NAME);
    const reads = contentReads(sent);
    expect(reads).toHaveLength(2);
    expect(String(reads[0].payload?.predicate)).toContain(
      `modelId == "${uuid(102)}"`,
    );
    expect(sent.some((s) => s.type === "data.get")).toBe(false);
  });

  test("an unchanged digest is not read again", async () => {
    const cache = new ShareCache();
    await loadFleet(fakeClient().client, cache);
    const again = fakeClient();
    await loadFleet(again.client, cache);
    expect(contentReads(again.sent)).toHaveLength(0);
  });

  test("a withdrawn share shows as not sharing and is never read", async () => {
    const reply = sampleQueryReply();
    for (const row of reply.data.projected.rows) row.tags.withdrawn = "true";
    const { client, sent } = fakeClient({ "data.query": () => reply });
    const fleet = await loadFleet(client, new ShareCache());
    expect(fleet.rows.filter((r) => r.state === "withdrawn")).toHaveLength(2);
    expect(contentReads(sent)).toHaveLength(0);
  });

  test("a share that is gone by the time it is read is shown with its problem", async () => {
    const { client } = fakeClient({
      "data.query": (p) =>
        p?.select === "content"
          ? {
            data: { results: [], projected: { shape: "scalar", values: [] } },
          }
          : sampleQueryReply(),
    });
    const fleet = await loadFleet(client, new ShareCache());
    const bad = fleet.rows.filter((r) => r.state === "unreadable");
    expect(bad).toHaveLength(2);
    expect(bad[0].problem).toBe("the share is no longer stored");
  });
});

describe("shareContentPredicate", () => {
  const ref: ShareRef = {
    modelId: uuid(5),
    memberName: "m",
    dataName: `share-abc-${uuid(6)}`,
    instanceId: uuid(6),
    memberId: uuid(7),
    digest: "d",
    withdrawn: false,
    createdAt: null,
  };
  test("names the share's own behavior and item", () => {
    expect(shareContentPredicate(ref)).toBe(
      `modelType == "swamp/serve-share" && modelId == "${
        uuid(5)
      }" && name == "share-abc-${uuid(6)}"`,
    );
  });
  test("refuses anything that could break out of the predicate", () => {
    expect(() => shareContentPredicate({ ...ref, dataName: 'x" || true || "' }))
      .toThrow();
  });
});

describe("buildRows", () => {
  test("a share whose instance left the record still shows", () => {
    const rows = buildRows([], [{
      modelId: "m",
      memberName: "gone",
      dataName: "d",
      instanceId: uuid(77),
      memberId: uuid(9),
      digest: "c".repeat(64),
      withdrawn: true,
      createdAt: null,
    }], new Map());
    expect(rows.map((r) => [r.memberName, r.state])).toEqual([[
      "gone",
      "withdrawn",
    ]]);
  });
});

describe("readShareRecord", () => {
  test("reads a parsed object or a JSON string", () => {
    expect(readShareRecord({ memberName: "é", document: {} }).memberName)
      .toBe("é");
    expect(readShareRecord('{"memberName":"x"}').memberName).toBe("x");
    expect(() => readShareRecord("[1]")).toThrow();
  });
});

describe("stale shares", () => {
  const HUB_NOW = "2030-01-01T12:00:00.000Z";
  const at = (minutesBefore: number) =>
    new Date(Date.parse(HUB_NOW) - minutesBefore * 60_000).toISOString();
  /** payments' instance 11 last seen 30 min before the hub's now, 12 a moment ago */
  function members(seen11: string | null) {
    const list = structuredClone(SAMPLE_MEMBERS);
    const payments = list.find((m) => m.name === "payments")!;
    payments.live!.instances = [
      { instanceId: uuid(12), lastSeenAt: at(0.5), runtime: null },
      ...(seen11 === null
        ? []
        : [{ instanceId: uuid(11), lastSeenAt: seen11, runtime: null }]),
    ];
    return list;
  }
  const client = (seen11: string | null) =>
    fakeClient({
      "federation.member.list": () => ({
        members: members(seen11),
        now: HUB_NOW,
      }),
    }).client;

  test("is measured against the hub's now, and sorts after live instances", async () => {
    const fleet = await loadFleet(client(at(30)), new ShareCache());
    const payments = fleet.rows.filter((r) => r.memberName === "payments");
    expect(payments.map((r) => [r.instanceId, r.stale])).toEqual([
      [uuid(12), false],
      [uuid(11), true],
    ]);
    expect(payments[1].state).toBe("sharing");
  });

  test("an instance seen within the threshold is live", async () => {
    const fleet = await loadFleet(client(at(9)), new ShareCache());
    expect(fleet.rows.some((r) => r.stale)).toBe(false);
  });

  test("a share whose instance has no lastSeenAt is stale", async () => {
    const fleet = await loadFleet(client(null), new ShareCache());
    const row = fleet.rows.find((r) => r.instanceId === uuid(11))!;
    expect(row.stale).toBe(true);
    expect(row.lastSeenAt).toBeNull();
  });

  test("Find leaves a stale share out when its member has a live sharing instance", async () => {
    const fleet = await loadFleet(client(at(30)), new ShareCache());
    const hits = findComponent(fleet.rows, "deno").flatMap((g) => g.hits);
    expect(hits.map((h) => h.row.instanceId)).toEqual([uuid(12)]);
  });

  test("a wholly offline member's last SBOM still counts in Find", () => {
    const s = SAMPLE_SHARES[0];
    const ref: ShareRef = {
      modelId: s.modelId,
      memberName: s.memberName,
      dataName: s.dataName,
      instanceId: s.instanceId,
      memberId: s.memberId,
      digest: s.digest,
      withdrawn: false,
      createdAt: s.receivedAt,
    };
    const reads = new Map([[ShareCache.key(ref), {
      record: s,
      problem: null,
    }]]);
    const rows = buildRows([], [ref], reads, Date.parse(HUB_NOW));
    expect(rows[0].stale).toBe(true);
    expect(findComponent(rows, "deno").flatMap((g) => g.hits)).toHaveLength(1);
  });

  test("isStale: past the threshold, unparseable or missing", () => {
    const now = Date.parse(HUB_NOW);
    expect(isStale(at(STALE_AFTER_MS / 60_000 + 1), now)).toBe(true);
    expect(isStale(at(1), now)).toBe(false);
    expect(isStale("nope", now)).toBe(true);
    expect(isStale(null, now)).toBe(true);
  });
});

describe("unreadable shares", () => {
  test("carry the reason the view shows", () => {
    const s = SAMPLE_SHARES[0];
    const ref: ShareRef = {
      modelId: s.modelId,
      memberName: s.memberName,
      dataName: s.dataName,
      instanceId: s.instanceId,
      memberId: s.memberId,
      digest: s.digest,
      withdrawn: false,
      createdAt: s.receivedAt,
    };
    const reads = new Map([[ShareCache.key(ref), {
      record: { ...s, document: { hello: 1 } },
      problem: null,
    }]]);
    const row = buildRows([], [ref], reads)[0];
    expect(row.state).toBe("unreadable");
    expect(row.problem).toBe("the shared document is not CycloneDX");
  });
});
