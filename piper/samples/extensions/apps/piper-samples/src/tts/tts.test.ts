import { expect, test } from "bun:test";
import {
  blobToBase64,
  connectApp,
  createMockHost,
  type DataQueryReply,
  type DataRecord,
} from "@swamp-club/app-sdk";
import {
  APP_TAG,
  audioQuery,
  clock,
  failureMessage,
  FEATURED_VOICES,
  installationQuery,
  installInputs,
  MAX_CHARS,
  sampleText,
  SETUP,
  SPEAK,
  speechName,
  speechQuery,
  synthesizeInputs,
  toInstallation,
  toSpeakers,
  toSpeeches,
  VOICE_NAME,
  wavBlob,
  wavFromReply,
} from "./tts.ts";

const GRANT = {
  capabilities: ["data:read"],
  methods: [
    { behavior: SPEAK, type: "@swamp/piper/speak", methods: ["synthesize"] },
    {
      behavior: SETUP,
      type: "@swamp/piper/setup",
      methods: ["check", "install_voice"],
    },
  ],
};

function record(
  name: string,
  attributes: Record<string, unknown>,
): DataRecord {
  return {
    name,
    attributes,
    createdAt: "2026-12-03T00:43:28.000Z",
  } as DataRecord;
}

function reply(results: DataRecord[]): DataQueryReply {
  return {
    data: { predicate: "", total: results.length, limited: false, results },
  };
}

test("speech names sort by time and are valid data names", () => {
  const name = speechName(new Date(Date.UTC(2026, 11, 2, 16, 18, 3, 42)));
  expect(name).toBe("tts-20261202-161803-042");
  expect(name).toMatch(/^[a-z0-9._-]+$/);
});

test("every featured voice is a voice name with a sample sentence", () => {
  for (const v of FEATURED_VOICES) {
    expect(v.voice).toMatch(VOICE_NAME);
    expect(sampleText(v.voice)).toBe(v.sample);
  }
  expect(sampleText("xx_XX-other-low")).toContain("piper");
});

test("synthesize inputs tag the speech as this app's and skip defaults", () => {
  expect(
    synthesizeInputs({
      text: "  Hello there.  ",
      voice: "en_US-lessac-medium",
      name: "tts-1",
      speaker: "",
      lengthScale: 1,
    }),
  ).toEqual({
    text: "Hello there.",
    voice: "en_US-lessac-medium",
    name: "tts-1",
    metadata: { app: APP_TAG },
  });
  expect(
    synthesizeInputs({
      text: "Hi",
      voice: "en_GB-vctk-medium",
      name: "tts-2",
      speaker: "p226",
      lengthScale: 1.25,
    }),
  ).toMatchObject({ speaker: "p226", lengthScale: 1.25 });
});

test("empty and overlong text are refused before any run", () => {
  const base = { voice: "en_US-lessac-medium", name: "tts-1" };
  expect(() => synthesizeInputs({ ...base, text: " \n " })).toThrow(
    "Type something",
  );
  expect(() => synthesizeInputs({ ...base, text: "a".repeat(MAX_CHARS + 1) }))
    .toThrow(String(MAX_CHARS));
});

test("install inputs take voice names, including underscored ones", () => {
  expect(installInputs(" en_US-hfc_female-medium ")).toEqual({
    voice: "en_US-hfc_female-medium",
  });
  expect(() => installInputs("../../etc/passwd")).toThrow("not a voice name");
  expect(() => installInputs("lessac")).toThrow("not a voice name");
});

test("queries ask for the right behavior and spec", () => {
  const s = speechQuery();
  expect(s.predicate).toContain(`modelName == "${SPEAK}"`);
  expect(s.predicate).toContain('specName == "speech"');
  expect(s.predicate).toContain(`attributes.metadata.app == "${APP_TAG}"`);
  expect(s.sort).toEqual({ field: "createdAt", direction: "desc" });
  expect(installationQuery().predicate).toContain(`modelName == "${SETUP}"`);
  expect(() => audioQuery('x" || true || "')).toThrow();
});

test("records become speech, installation and speaker lists", () => {
  const speeches = toSpeeches(reply([
    record("tts-1", {
      text: "Hello there.",
      voice: "en_GB-vctk-medium",
      speaker: 1,
      audioSeconds: 1.2,
      elapsedMs: 363,
      audioName: "tts-1-audio",
      synthesizedAt: "2026-12-03T00:43:28.039Z",
    }),
    record("odd", { nope: true }),
  ]));
  expect(speeches).toHaveLength(1);
  expect(speeches[0]).toMatchObject({
    name: "tts-1",
    speaker: 1,
    audioName: "tts-1-audio",
  });

  expect(
    toInstallation(reply([
      record("piper", {
        version: "1.8.0",
        voices: ["en_US-lessac-medium"],
        checkedAt: "2026-12-03T00:43:27.515Z",
      }),
    ])),
  ).toEqual({
    version: "1.8.0",
    voices: ["en_US-lessac-medium"],
    checkedAt: "2026-12-03T00:43:27.515Z",
  });
  expect(toInstallation(reply([]))).toBeNull();

  expect(
    toSpeakers(reply([
      record("en_GB-vctk-medium", { speakerIds: { p226: 1, p225: 0 } }),
      record("en_US-lessac-medium", { speakerIds: {} }),
    ])),
  ).toEqual({ "en_GB-vctk-medium": ["p225", "p226"] });
});

test("a stored WAV round-trips through a mock host's data.query", async () => {
  const bytes = new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3]);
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
            columns: ["content", "contentEncoding"],
            rows: [{ content: base64, contentEncoding: "base64" }],
          },
        },
      },
    },
  });
  const { client } = await connectApp({}, host.port);
  const r = await client.request("data.query", {
    ...audioQuery("tts-1-audio"),
  }) as unknown as DataQueryReply;
  const blob = wavBlob(wavFromReply(r));
  expect(blob.type).toBe("audio/wav");
  expect(new Uint8Array(await blob.arrayBuffer())).toEqual(bytes);
});

test("the app may run its three methods, and nothing else", async () => {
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
  for (
    const [behavior, method] of [
      [SPEAK, "synthesize"],
      [SETUP, "check"],
      [SETUP, "install_voice"],
    ]
  ) {
    const kinds: string[] = [];
    for await (
      const e of client.modelMethodRunStream({
        modelIdOrName: behavior,
        methodName: method,
        inputs: {},
      })
    ) kinds.push(e.kind);
    expect(kinds).toEqual(["started", "completed"]);
  }
  await expect(
    (async () => {
      for await (
        const _ of client.modelMethodRunStream({
          modelIdOrName: SETUP,
          methodName: "voices",
        })
      ) { /* refused before any event */ }
    })(),
  ).rejects.toThrow();
});

test("a missing piper becomes the install line; clock formats", () => {
  expect(
    failureMessage("piper is not installed (piper not found): install it"),
  ).toContain("uv tool install piper-tts");
  expect(failureMessage("boom")).toBe("boom");
  expect(clock(3.18)).toBe("0:03");
  expect(clock(75)).toBe("1:15");
});
