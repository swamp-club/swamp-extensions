import { useEffect, useRef, useState } from "react";
import {
  AudioRecordError,
  base64ToBlob,
  blobToBase64,
} from "@swamp-club/app-sdk";
import {
  useAudioRecorder,
  useDataChanges,
  useMethodRun,
  useRequest,
  useSwamp,
} from "@swamp-club/app-sdk/react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Input,
  Label,
  Progress,
  Spinner,
  toast,
} from "@swamp-club/ui";
import {
  audioQuery,
  BEHAVIOR,
  clipFromReply,
  clock,
  MAX_SECONDS,
  METHOD,
  recordErrorMessage,
  type Sample,
  sampleName,
  samplesQuery,
  toSamples,
  transcribeInputs,
} from "./samples/samples.ts";

/** A clip sent for transcription that has no transcript yet. */
interface Pending {
  name: string;
  label: string;
  url: string;
  seconds: number;
  error: string | null;
}

function Recorder(
  { onClip, disabledReason }: {
    onClip: (
      clip: { blob: Blob; mimeType: string; durationMs: number },
    ) => void;
    disabledReason: string | null;
  },
) {
  const recorder = useAudioRecorder();
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef(0);
  const recording = recorder.status === "recording";

  useEffect(() => {
    if (!recording) return;
    startedAt.current = Date.now();
    setElapsed(0);
    const t = setInterval(
      () => setElapsed((Date.now() - startedAt.current) / 1000),
      250,
    );
    return () => clearInterval(t);
  }, [recording]);

  async function start() {
    try {
      const clip = await recorder.start({ maxSeconds: MAX_SECONDS });
      if (clip.ended === "hidden" || clip.ended === "closed") {
        toast.error("The recording ended when the dashboard was hidden.");
      }
      onClip(clip);
    } catch (err) {
      const status = err instanceof AudioRecordError ? err.status : "error";
      toast.error(
        recordErrorMessage(
          status,
          err instanceof Error ? err.message : String(err),
        ),
      );
    }
  }

  const blocked = disabledReason ??
    (recorder.supported ? null : recordErrorMessage("unsupported", ""));

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {recording
          ? (
            <Button variant="destructive" onClick={() => recorder.stop()}>
              Stop
            </Button>
          )
          : (
            <Button
              onClick={start}
              disabled={blocked !== null || recorder.status === "requesting"}
            >
              {recorder.status === "requesting"
                ? "Waiting for the microphone…"
                : "Record"}
            </Button>
          )}
        <span className="tabular-nums text-muted-foreground">
          {recording ? `${clock(elapsed)} / ${clock(MAX_SECONDS)}` : ""}
        </span>
      </div>
      {recording && (
        <Progress
          value={Math.round(recorder.level * 100)}
          aria-label="Input level"
        />
      )}
      {blocked && <p className="text-sm text-muted-foreground">{blocked}</p>}
    </div>
  );
}

function PlayButton({ sample }: { sample: Sample }) {
  const { request } = useSwamp();
  const [loading, setLoading] = useState(false);
  if (!sample.audioName) return null;
  const audioName = sample.audioName;

  async function play() {
    setLoading(true);
    try {
      const reply = await request("data.query", audioQuery(audioName));
      const clip = clipFromReply(reply);
      const url = URL.createObjectURL(base64ToBlob(clip.base64, clip.mimeType));
      const audio = new Audio(url);
      audio.addEventListener("ended", () => URL.revokeObjectURL(url));
      await audio.play();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button size="sm" variant="outline" onClick={play} disabled={loading}>
      {loading ? "Loading…" : "Play"}
    </Button>
  );
}

function SampleCard({ sample }: { sample: Sample }) {
  const facts = [
    sample.audioSeconds !== null ? clock(sample.audioSeconds) : null,
    `${sample.wordCount} words`,
    [sample.engine, sample.model].filter(Boolean).join(" "),
    `${(sample.elapsedMs / 1000).toFixed(1)}s to transcribe`,
    new Date(sample.transcribedAt).toLocaleString(),
  ].filter(Boolean);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2">
          <span>{sample.label || sample.name}</span>
          <PlayButton sample={sample} />
        </CardTitle>
        <CardDescription>{facts.join(" · ")}</CardDescription>
      </CardHeader>
      <CardContent>
        {sample.text
          ? <p className="whitespace-pre-wrap">{sample.text}</p>
          : <p className="text-muted-foreground italic">No speech heard.</p>}
      </CardContent>
    </Card>
  );
}

function PendingCard({ pending }: { pending: Pending }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-2">
          <span>{pending.label || pending.name}</span>
          <audio controls src={pending.url} className="h-8" />
        </CardTitle>
        <CardDescription>{clock(pending.seconds)}</CardDescription>
      </CardHeader>
      <CardContent>
        {pending.error
          ? <p className="text-[var(--swamp-danger)]">{pending.error}</p>
          : (
            <p className="flex items-center gap-2 text-muted-foreground">
              <Spinner /> Transcribing…
            </p>
          )}
      </CardContent>
    </Card>
  );
}

export function App() {
  const { app, connected } = useSwamp();
  const method = useMethodRun();
  const [label, setLabel] = useState("");
  const [model, setModel] = useState("");
  const [pending, setPending] = useState<Pending[]>([]);

  const { data, error, refetch } = useRequest("data.query", samplesQuery());
  const { version } = useDataChanges({ behaviors: [BEHAVIOR] });
  useEffect(() => {
    if (version > 0) refetch();
  }, [version, refetch]);
  const samples = toSamples(data);

  // a pending clip leaves the list once its transcript is in
  useEffect(() => {
    const done = new Set(samples.map((s) => s.name));
    setPending((list) => {
      const left = list.filter((p) => p.error || !done.has(p.name));
      for (const p of list) if (!left.includes(p)) URL.revokeObjectURL(p.url);
      return left.length === list.length ? list : left;
    });
  }, [data]);

  async function transcribe(
    clip: { blob: Blob; mimeType: string; durationMs: number },
  ) {
    const name = sampleName(new Date());
    const entry: Pending = {
      name,
      label: label.trim(),
      url: URL.createObjectURL(clip.blob),
      seconds: clip.durationMs / 1000,
      error: null,
    };
    setPending((list) => [entry, ...list]);
    setLabel("");
    try {
      await method.run({
        modelIdOrName: BEHAVIOR,
        methodName: METHOD,
        inputs: transcribeInputs({
          audioBase64: await blobToBase64(clip.blob),
          mimeType: clip.mimeType,
          name,
          label: entry.label,
          model,
        }),
      });
      refetch();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setPending((list) =>
        list.map((p) => p.name === name ? { ...p, error: message } : p)
      );
      toast.error(`Transcription failed: ${message}`);
    }
  }

  const disabledReason = app.local
    ? "The local dashboard runs no methods. Open this app under swamp serve --dashboard to record."
    : null;

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">{app.title}</h1>
          <p className="text-sm text-muted-foreground">
            Record a clip; VoxType turns it into text on the swamp host.
          </p>
        </div>
        <Badge variant={connected ? "default" : "secondary"}>
          {connected ? "Connected" : "Reconnecting"}
        </Badge>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>New sample</CardTitle>
          <CardDescription>
            Up to{" "}
            {clock(MAX_SECONDS)}. The clip is kept with its transcript so you
            can play it back.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="label">Label (optional)</Label>
              <Input
                id="label"
                value={label}
                placeholder="e.g. Standup idea"
                onChange={(e) => setLabel(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="model">Model (optional)</Label>
              <Input
                id="model"
                value={model}
                placeholder="VoxType's configured model"
                onChange={(e) => setModel(e.target.value)}
              />
            </div>
          </div>
          <Recorder onClip={transcribe} disabledReason={disabledReason} />
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Could not read the samples</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <section className="flex flex-col gap-3">
        {pending.map((p) => <PendingCard key={p.name} pending={p} />)}
        {samples.map((s) => <SampleCard key={s.name} sample={s} />)}
        {pending.length === 0 && samples.length === 0 && !error && (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No samples yet</EmptyTitle>
              <EmptyDescription>
                Press Record, say something, then Stop.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </main>
  );
}
