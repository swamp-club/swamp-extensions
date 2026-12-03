/**
 * The sample app's logic, kept out of React so the tests reach it: the names
 * clips are stored under, the method inputs for one, the queries that read
 * transcripts and kept clips back, and turning their replies into samples.
 */

import type {
  DataQueryPayload,
  DataQueryReply,
  DataRecord,
} from "@swamp-club/app-sdk";

/** The @swamp/voxtype/transcribe instance the app runs, as app.yaml pins it. */
export const BEHAVIOR = "voxtype";
/** Base64 audio only: the one method app.yaml grants. */
export const METHOD = "transcribe_audio";
/** Marks the app's own samples, so other transcripts stay out of the list. */
export const APP_TAG = "voxtype-samples";
/** Kept short: a sample, not a meeting. The host's ceiling is 5 minutes. */
export const MAX_SECONDS = 120;

export interface Sample {
  name: string;
  text: string;
  label: string;
  wordCount: number;
  audioSeconds: number | null;
  engine: string | null;
  model: string | null;
  elapsedMs: number;
  /** The kept clip's data name, when there is one to play. */
  audioName: string | null;
  transcribedAt: string;
}

/** A data name for a clip recorded at `now`: sample-20261202-161803-042. */
export function sampleName(now: Date): string {
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `sample-${now.getUTCFullYear()}${p(now.getUTCMonth() + 1)}${
    p(now.getUTCDate())
  }-${p(now.getUTCHours())}${p(now.getUTCMinutes())}${p(now.getUTCSeconds())}-${
    p(now.getUTCMilliseconds(), 3)
  }`;
}

/** The transcribe inputs for one recorded clip. */
export function transcribeInputs(clip: {
  audioBase64: string;
  mimeType: string;
  name: string;
  label: string;
  model: string;
}): Record<string, unknown> {
  const inputs: Record<string, unknown> = {
    audioBase64: clip.audioBase64,
    mimeType: clip.mimeType,
    name: clip.name,
    keepAudio: true,
    metadata: { app: APP_TAG, label: clip.label.trim() },
  };
  if (clip.model.trim()) inputs.model = clip.model.trim();
  return inputs;
}

/** The latest transcript of every sample this app recorded, newest first. */
export function samplesQuery(limit = 50): DataQueryPayload {
  return {
    predicate: `modelName == "${BEHAVIOR}" && specName == "transcript" && ` +
      `isLatest && attributes.metadata.app == "${APP_TAG}"`,
    sort: { field: "createdAt", direction: "desc" },
    limit,
  };
}

/** The kept clip `audioName`, with its bytes as base64. */
export function audioQuery(audioName: string): DataQueryPayload {
  if (!/^[a-z0-9._-]+$/.test(audioName)) {
    throw new Error(`not a sample's audio name: ${audioName}`);
  }
  return {
    predicate: `modelName == "${BEHAVIOR}" && name == "${audioName}" && ` +
      `specName == "audio" && isLatest`,
    select:
      '{"content": content, "contentEncoding": contentEncoding, "contentType": contentType}',
    limit: 1,
  };
}

const str = (v: unknown): string | null => typeof v === "string" ? v : null;
const num = (v: unknown): number | null => typeof v === "number" ? v : null;

/** One transcript record as a sample, or null when it is not one. */
export function toSample(record: DataRecord): Sample | null {
  const a = record.attributes ?? {};
  const text = str(a.text);
  if (text === null) return null;
  const metadata = (a.metadata ?? {}) as Record<string, unknown>;
  return {
    name: record.name,
    text,
    label: str(metadata.label) ?? "",
    wordCount: num(a.wordCount) ?? 0,
    audioSeconds: num(a.audioSeconds),
    engine: str(a.engine),
    model: str(a.model),
    elapsedMs: num(a.elapsedMs) ?? 0,
    audioName: str(a.audioName),
    transcribedAt: str(a.transcribedAt) ?? record.createdAt,
  };
}

export function toSamples(
  reply: DataQueryReply | null | undefined,
): Sample[] {
  return (reply?.data.results ?? []).flatMap((r) => {
    const s = toSample(r);
    return s ? [s] : [];
  });
}

/** The kept clip from an audioQuery reply, ready for base64ToBlob. */
export function clipFromReply(
  reply: DataQueryReply,
): { base64: string; mimeType: string } {
  const p = reply.data.projected;
  const row = p?.shape === "map" ? p.rows[0] : undefined;
  if (!row) throw new Error("the clip was not kept, or has been cleaned up");
  if (row.contentEncoding !== "base64" || typeof row.content !== "string") {
    throw new Error("the clip came back in an unexpected encoding");
  }
  const mimeType = typeof row.contentType === "string"
    ? row.contentType
    : "audio/webm";
  return { base64: row.content, mimeType };
}

/** 2.6 → "0:03", 75 → "1:15". */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Why a recording failed, in words for the viewer. */
export function recordErrorMessage(status: string, message: string): string {
  switch (status) {
    case "denied":
      return "Microphone access was refused. Allow it in the browser, then try again.";
    case "unsupported":
      return "This dashboard cannot record for apps. It needs a swamp with app platform 1.7, served over HTTPS or localhost.";
    default:
      return message || "The recording failed.";
  }
}
