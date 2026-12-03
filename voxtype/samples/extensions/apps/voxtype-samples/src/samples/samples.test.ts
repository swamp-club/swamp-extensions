import { expect, test } from "bun:test";
import {
  base64ToBlob,
  blobToBase64,
  connectApp,
  createMockHost,
  type DataQueryReply,
  type DataRecord,
} from "@swamp-club/app-sdk";
import {
  APP_TAG,
  audioQuery,
  BEHAVIOR,
  clipFromReply,
  clock,
  METHOD,
  recordErrorMessage,
  sampleName,
  samplesQuery,
  toSamples,
  transcribeInputs,
} from "./samples.ts";

const GRANT = {
  capabilities: ["microphone", "data:read"],
  methods: [{
    behavior: BEHAVIOR,
    type: "@swamp/voxtype/transcribe",
    methods: [METHOD],
  }],
};

function transcriptRecord(
  name: string,
  attributes: Record<string, unknown>,
): DataRecord {
  return {
    name,
    attributes,
    createdAt: "2026-12-03T00:13:10.000Z",
  } as DataRecord;
}

test("sample names sort by time and are valid data names", () => {
  const name = sampleName(new Date(Date.UTC(2026, 11, 2, 16, 18, 3, 42)));
  expect(name).toBe("sample-20261202-161803-042");
  expect(name).toMatch(/^[a-z0-9._-]+$/);
});

test("transcribe inputs keep the clip and tag it as this app's", () => {
  const inputs = transcribeInputs({
    audioBase64: "AAAA",
    mimeType: "audio/webm;codecs=opus",
    name: "sample-1",
    label: "  Standup idea ",
    model: "",
  });
  expect(inputs).toEqual({
    audioBase64: "AAAA",
    mimeType: "audio/webm;codecs=opus",
    name: "sample-1",
    keepAudio: true,
    metadata: { app: APP_TAG, label: "Standup idea" },
  });
  expect(
    transcribeInputs({ ...inputs, label: "", model: " small.en " } as never),
  )
    .toMatchObject({ model: "small.en" });
});

test("the samples query asks for this app's latest transcripts, newest first", () => {
  const q = samplesQuery();
  expect(q.predicate).toContain('modelName == "voxtype"');
  expect(q.predicate).toContain('specName == "transcript"');
  expect(q.predicate).toContain("isLatest");
  expect(q.predicate).toContain(`attributes.metadata.app == "${APP_TAG}"`);
  expect(q.sort).toEqual({ field: "createdAt", direction: "desc" });
});

test("records become samples; anything without text is skipped", () => {
  const samples = toSamples({
    data: {
      predicate: "",
      total: 2,
      limited: false,
      results: [
        transcriptRecord("sample-1", {
          text: "The quick brown fox.",
          wordCount: 4,
          audioSeconds: 2.62,
          engine: "whisper",
          model: "base.en",
          elapsedMs: 796,
          audioName: "sample-1-audio",
          metadata: { app: APP_TAG, label: "Fox" },
          transcribedAt: "2026-12-03T00:13:10.173Z",
        }),
        transcriptRecord("odd", { nope: true }),
      ],
    },
  });
  expect(samples).toHaveLength(1);
  expect(samples[0]).toMatchObject({
    name: "sample-1",
    label: "Fox",
    audioName: "sample-1-audio",
    audioSeconds: 2.62,
  });
});

test("a kept clip round-trips through a mock host's data.query", async () => {
  const bytes = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 1, 2, 3]);
  const base64 = await blobToBase64(new Blob([bytes]));
  const host = createMockHost({
    app: GRANT,
    responses: {
      "data.query": {
        data: {
          predicate: "",
          total: 1,
          limited: false,
          results: [],
          projected: {
            shape: "map",
            columns: ["content", "contentEncoding", "contentType"],
            rows: [{
              content: base64,
              contentEncoding: "base64",
              contentType: "audio/webm;codecs=opus",
            }],
          },
        },
      },
    },
  });
  const { client } = await connectApp({}, host.port);
  // the raw client is untyped by request name; the app's useSwamp().request is
  const reply = await client.request("data.query", {
    ...audioQuery("sample-1-audio"),
  }) as unknown as DataQueryReply;
  const clip = clipFromReply(reply);
  expect(clip.mimeType).toBe("audio/webm;codecs=opus");
  const blob = base64ToBlob(clip.base64, clip.mimeType);
  expect(new Uint8Array(await blob.arrayBuffer())).toEqual(bytes);
});

test("a clip that was not kept says so", () => {
  expect(() =>
    clipFromReply({
      data: {
        predicate: "",
        total: 0,
        limited: false,
        results: [],
        projected: { shape: "map", columns: [], rows: [] },
      },
    })
  ).toThrow("not kept");
});

test("audio names are checked before they reach a predicate", () => {
  expect(() => audioQuery('x" || true || "')).toThrow();
});

test("the app may run transcribe_audio on voxtype, and not transcribe", async () => {
  const host = createMockHost({
    app: GRANT,
    streams: {
      "model.method.run": [
        { kind: "started" },
        { kind: "completed", run: { status: "succeeded", dataArtifacts: [] } },
      ],
    },
  });
  const { client } = await connectApp({}, host.port);
  const kinds: string[] = [];
  for await (
    const e of client.modelMethodRunStream({
      modelIdOrName: BEHAVIOR,
      methodName: METHOD,
      inputs: { audioBase64: "AAAA" },
    })
  ) kinds.push(e.kind);
  expect(kinds).toEqual(["started", "completed"]);
  await expect(
    (async () => {
      for await (
        const _ of client.modelMethodRunStream({
          modelIdOrName: BEHAVIOR,
          methodName: "transcribe",
        })
      ) { /* refused before any event */ }
    })(),
  ).rejects.toThrow();
});

test("clock and error words", () => {
  expect(clock(2.62)).toBe("0:03");
  expect(clock(75)).toBe("1:15");
  expect(recordErrorMessage("denied", "")).toContain("refused");
  expect(recordErrorMessage("error", "boom")).toBe("boom");
});
