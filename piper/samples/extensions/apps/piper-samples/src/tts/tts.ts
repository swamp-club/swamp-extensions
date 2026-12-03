/**
 * The sample app's logic, kept out of React so the tests reach it: the voices
 * it offers to install, the method inputs it sends, the queries that read
 * speech, voices and audio back, and turning their replies into plain values.
 */

import {
  base64ToBlob,
  type DataQueryPayload,
  type DataQueryReply,
  type DataRecord,
} from "@swamp-club/app-sdk";

/** The @swamp/piper/speak instance the app runs, as app.yaml pins it. */
export const SPEAK = "piper";
/** The @swamp/piper/setup instance the app runs, as app.yaml pins it. */
export const SETUP = "piper-setup";
/** Marks the app's own speech, so other speech stays out of the list. */
export const APP_TAG = "piper-samples";
/** Kept short so the WAV comes back through the dashboard comfortably. */
export const MAX_CHARS = 1000;

/** A voice the app offers to install with one click. */
export interface FeaturedVoice {
  voice: string;
  label: string;
  /** Model size in MB, as the piper-voices catalog lists it. */
  mb: number;
  /** A sentence in the voice's language to try it with. */
  sample: string;
}

/** A small, varied set from rhasspy/piper-voices; any other installs by name. */
export const FEATURED_VOICES: FeaturedVoice[] = [
  {
    voice: "en_US-lessac-medium",
    label: "Lessac · US English",
    mb: 63,
    sample: "The swamp is quiet tonight, and the frogs are keeping time.",
  },
  {
    voice: "en_US-amy-medium",
    label: "Amy · US English",
    mb: 63,
    sample: "Your deployment finished in four minutes and twelve seconds.",
  },
  {
    voice: "en_US-ryan-high",
    label: "Ryan · US English, high quality",
    mb: 121,
    sample: "Good morning. Here is what changed overnight.",
  },
  {
    voice: "en_GB-alan-medium",
    label: "Alan · British English",
    mb: 63,
    sample: "The kettle's on, and the build is green.",
  },
  {
    voice: "en_GB-vctk-medium",
    label: "VCTK · British English, 109 speakers",
    mb: 77,
    sample: "Pick a different speaker and listen to the same sentence.",
  },
  {
    voice: "de_DE-thorsten-medium",
    label: "Thorsten · German",
    mb: 63,
    sample: "Guten Tag! Die Sprachausgabe läuft komplett lokal.",
  },
  {
    voice: "fr_FR-siwis-medium",
    label: "Siwis · French",
    mb: 63,
    sample: "Bonjour ! Cette voix est générée sur votre machine.",
  },
  {
    voice: "es_ES-davefx-medium",
    label: "Davefx · Spanish",
    mb: 63,
    sample: "¡Hola! Esta voz se genera en tu propio ordenador.",
  },
];

/** The shape of a piper voice name: en_US-lessac-medium. */
export const VOICE_NAME = /^[a-z]{2,3}_[A-Za-z0-9]+-[^\/\s-]+-[^\/\s-]+$/;

/** A sentence to try a voice with: its featured sample, or a generic one. */
export function sampleText(voice: string): string {
  return FEATURED_VOICES.find((v) => v.voice === voice)?.sample ??
    "This sentence was spoken by piper, on the swamp host.";
}

/** One piece of speech from the list. */
export interface Speech {
  name: string;
  text: string;
  voice: string;
  speaker: number | null;
  audioSeconds: number;
  elapsedMs: number;
  audioName: string;
  synthesizedAt: string;
}

/** What `check` found: whether piper is there, and the installed voices. */
export interface Installation {
  version: string | null;
  voices: string[];
  checkedAt: string;
}

/** A data name for speech made at `now`: tts-20261202-161803-042. */
export function speechName(now: Date): string {
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `tts-${now.getUTCFullYear()}${p(now.getUTCMonth() + 1)}${
    p(now.getUTCDate())
  }-${p(now.getUTCHours())}${p(now.getUTCMinutes())}${p(now.getUTCSeconds())}-${
    p(now.getUTCMilliseconds(), 3)
  }`;
}

/** The synthesize inputs for one request. */
export function synthesizeInputs(req: {
  text: string;
  voice: string;
  name: string;
  speaker?: string;
  lengthScale?: number;
}): Record<string, unknown> {
  const text = req.text.trim();
  if (!text) throw new Error("Type something to say.");
  if (text.length > MAX_CHARS) {
    throw new Error(`Keep it under ${MAX_CHARS} characters.`);
  }
  const inputs: Record<string, unknown> = {
    text,
    voice: req.voice,
    name: req.name,
    metadata: { app: APP_TAG },
  };
  if (req.speaker) inputs.speaker = req.speaker;
  if (req.lengthScale !== undefined && req.lengthScale !== 1) {
    inputs.lengthScale = req.lengthScale;
  }
  return inputs;
}

/** The install_voice inputs, after checking the name looks like a voice. */
export function installInputs(voice: string): Record<string, unknown> {
  const v = voice.trim();
  if (!VOICE_NAME.test(v)) {
    throw new Error(
      `"${v}" is not a voice name: <language>-<name>-<quality>, like en_US-lessac-medium`,
    );
  }
  return { voice: v };
}

/** The latest speech this app made, newest first. */
export function speechQuery(limit = 30): DataQueryPayload {
  return {
    predicate: `modelName == "${SPEAK}" && specName == "speech" && ` +
      `isLatest && attributes.metadata.app == "${APP_TAG}"`,
    sort: { field: "createdAt", direction: "desc" },
    limit,
  };
}

/** The latest `check` result. */
export function installationQuery(): DataQueryPayload {
  return {
    predicate: `modelName == "${SETUP}" && specName == "installation" && ` +
      `isLatest`,
    limit: 1,
  };
}

/** Every voice install_voice has recorded (for multi-speaker ids). */
export function voiceRecordsQuery(): DataQueryPayload {
  return {
    predicate: `modelName == "${SETUP}" && specName == "voice" && isLatest`,
    limit: 200,
  };
}

/** The WAV `audioName`, with its bytes as base64. */
export function audioQuery(audioName: string): DataQueryPayload {
  if (!/^[a-z0-9._-]+$/.test(audioName)) {
    throw new Error(`not a speech audio name: ${audioName}`);
  }
  return {
    predicate: `modelName == "${SPEAK}" && name == "${audioName}" && ` +
      `specName == "audio" && isLatest`,
    select: '{"content": content, "contentEncoding": contentEncoding}',
    limit: 1,
  };
}

const str = (v: unknown): string | null => typeof v === "string" ? v : null;
const num = (v: unknown): number | null => typeof v === "number" ? v : null;
const results = (reply: DataQueryReply | null | undefined): DataRecord[] =>
  reply?.data.results ?? [];

/** One speech record, or null when it is not one. */
export function toSpeech(record: DataRecord): Speech | null {
  const a = record.attributes ?? {};
  const text = str(a.text);
  const audioName = str(a.audioName);
  if (text === null || audioName === null) return null;
  return {
    name: record.name,
    text,
    voice: str(a.voice) ?? "",
    speaker: num(a.speaker),
    audioSeconds: num(a.audioSeconds) ?? 0,
    elapsedMs: num(a.elapsedMs) ?? 0,
    audioName,
    synthesizedAt: str(a.synthesizedAt) ?? record.createdAt,
  };
}

export function toSpeeches(
  reply: DataQueryReply | null | undefined,
): Speech[] {
  return results(reply).flatMap((r) => {
    const s = toSpeech(r);
    return s ? [s] : [];
  });
}

/** The latest installation record, or null before the first check. */
export function toInstallation(
  reply: DataQueryReply | null | undefined,
): Installation | null {
  const a = results(reply)[0]?.attributes;
  if (!a || !Array.isArray(a.voices)) return null;
  return {
    version: str(a.version),
    voices: a.voices.filter((v): v is string => typeof v === "string"),
    checkedAt: str(a.checkedAt) ?? "",
  };
}

/** Speaker names to ids per voice, for voices with more than one speaker. */
export function toSpeakers(
  reply: DataQueryReply | null | undefined,
): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const r of results(reply)) {
    const ids = r.attributes?.speakerIds;
    if (!ids || typeof ids !== "object") continue;
    const names = Object.entries(ids as Record<string, unknown>)
      .filter(([, id]) => typeof id === "number")
      .sort(([, a], [, b]) => (a as number) - (b as number))
      .map(([name]) => name);
    if (names.length > 1) out[r.name] = names;
  }
  return out;
}

/** The WAV from an audioQuery reply, as base64 for base64ToBlob. */
export function wavFromReply(reply: DataQueryReply): string {
  const p = reply.data.projected;
  const row = p?.shape === "map" ? p.rows[0] : undefined;
  if (!row) throw new Error("the audio is gone: it may have been cleaned up");
  if (row.contentEncoding !== "base64" || typeof row.content !== "string") {
    throw new Error("the audio came back in an unexpected encoding");
  }
  return row.content;
}

/** A WAV blob from base64 (what data.query returns for binary content). */
export function wavBlob(base64: string): Blob {
  return base64ToBlob(base64, "audio/wav");
}

/** The pace choices: piper's length scale, where above 1 is slower. */
export const PACES = [
  { label: "Faster", lengthScale: 0.8 },
  { label: "Normal", lengthScale: 1 },
  { label: "Slower", lengthScale: 1.25 },
];

/** 2.6 → "0:03", 75 → "1:15". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Make a method failure readable: piper missing gets its install line. */
export function failureMessage(message: string): string {
  if (message.includes("piper is not installed")) {
    return "Piper is not installed on the swamp host. Install it there with " +
      "`uv tool install piper-tts` (or `pipx install piper-tts`), then " +
      "press Check again.";
  }
  return message;
}
