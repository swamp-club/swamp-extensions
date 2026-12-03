import { useCallback, useEffect, useRef, useState } from "react";
import {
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
  NativeSelect,
  NativeSelectOption,
  Spinner,
  Textarea,
  toast,
} from "@swamp-club/ui";
import {
  audioQuery,
  clock,
  failureMessage,
  FEATURED_VOICES,
  installationQuery,
  installInputs,
  MAX_CHARS,
  PACES,
  sampleText,
  SETUP,
  SPEAK,
  type Speech,
  speechName,
  speechQuery,
  synthesizeInputs,
  toInstallation,
  toSpeakers,
  toSpeeches,
  voiceRecordsQuery,
  wavBlob,
  wavFromReply,
} from "./tts/tts.ts";

const errorText = (err: unknown) =>
  failureMessage(err instanceof Error ? err.message : String(err));

/** Fetch a stored WAV and play it; resolves when playback starts. */
function usePlayer() {
  const { request } = useSwamp();
  const current = useRef<HTMLAudioElement | null>(null);
  return useCallback(async (audioName: string) => {
    const reply = await request("data.query", audioQuery(audioName));
    const url = URL.createObjectURL(
      wavBlob(wavFromReply(reply)),
    );
    current.current?.pause();
    const audio = new Audio(url);
    current.current = audio;
    audio.addEventListener("ended", () => URL.revokeObjectURL(url));
    await audio.play();
  }, [request]);
}

function PlayButton({ audioName }: { audioName: string }) {
  const play = usePlayer();
  const [loading, setLoading] = useState(false);
  return (
    <Button
      size="sm"
      variant="outline"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        try {
          await play(audioName);
        } catch (err) {
          toast.error(errorText(err));
        } finally {
          setLoading(false);
        }
      }}
    >
      {loading ? "Loading…" : "Play"}
    </Button>
  );
}

function SpeechCard({ speech }: { speech: Speech }) {
  const facts = [
    clock(speech.audioSeconds),
    speech.voice + (speech.speaker !== null ? ` #${speech.speaker}` : ""),
    `${(speech.elapsedMs / 1000).toFixed(1)}s to speak`,
    new Date(speech.synthesizedAt).toLocaleString(),
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-start justify-between gap-2">
          <span className="font-normal whitespace-pre-wrap">{speech.text}</span>
          <PlayButton audioName={speech.audioName} />
        </CardTitle>
        <CardDescription>{facts.join(" · ")}</CardDescription>
      </CardHeader>
    </Card>
  );
}

function VoicesCard(
  { installed, onInstall, installing, disabled }: {
    installed: Set<string>;
    onInstall: (voice: string) => void;
    installing: Set<string>;
    disabled: boolean;
  },
) {
  const [custom, setCustom] = useState("");
  const button = (voice: string) =>
    installed.has(voice)
      ? <Badge variant="secondary">Installed</Badge>
      : (
        <Button
          size="sm"
          variant="outline"
          disabled={disabled || installing.has(voice)}
          onClick={() => onInstall(voice)}
        >
          {installing.has(voice)
            ? (
              <span className="flex items-center gap-2">
                <Spinner />Installing…
              </span>
            )
            : "Install"}
        </Button>
      );
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voices</CardTitle>
        <CardDescription>
          Downloaded from{" "}
          <a
            className="underline"
            href="https://huggingface.co/rhasspy/piper-voices"
            target="_blank"
            rel="noreferrer"
          >
            rhasspy/piper-voices
          </a>{" "}
          into the host's voice directory, by{" "}
          <code>@swamp/piper/setup install_voice</code>.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col divide-y">
          {FEATURED_VOICES.map((v) => (
            <li
              key={v.voice}
              className="flex items-center justify-between gap-3 py-2"
            >
              <div className="flex flex-col">
                <span>{v.label}</span>
                <span className="text-xs text-muted-foreground">
                  <code>{v.voice}</code> · {v.mb} MB
                </span>
              </div>
              {button(v.voice)}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="custom-voice">Any other voice from the catalog</Label>
          <div className="flex gap-2">
            <Input
              id="custom-voice"
              value={custom}
              placeholder="e.g. it_IT-paola-medium"
              onChange={(e) => setCustom(e.target.value)}
            />
            <Button
              variant="outline"
              disabled={disabled || !custom.trim() ||
                installing.has(custom.trim())}
              onClick={() => {
                onInstall(custom.trim());
                setCustom("");
              }}
            >
              Install
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function App() {
  const { app, connected } = useSwamp();
  const checkRun = useMethodRun();
  const installRun = useMethodRun();
  const speakRun = useMethodRun();
  const play = usePlayer();

  const [text, setText] = useState("");
  const [voice, setVoice] = useState("");
  const [speaker, setSpeaker] = useState("");
  const [pace, setPace] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [installing, setInstalling] = useState<Set<string>>(new Set());

  const speech = useRequest("data.query", speechQuery());
  const installation = useRequest("data.query", installationQuery());
  const voiceRecords = useRequest("data.query", voiceRecordsQuery());
  const { version } = useDataChanges({ behaviors: [SPEAK, SETUP] });
  useEffect(() => {
    if (version === 0) return;
    speech.refetch();
    installation.refetch();
    voiceRecords.refetch();
  }, [version]);

  const inst = toInstallation(installation.data);
  const installed = new Set(inst?.voices ?? []);
  const speakers = toSpeakers(voiceRecords.data);
  const speeches = toSpeeches(speech.data);
  const local = app.local;

  const check = useCallback(async () => {
    try {
      await checkRun.run({
        modelIdOrName: SETUP,
        methodName: "check",
        inputs: {},
      });
      setCheckError(null);
      installation.refetch();
    } catch (err) {
      setCheckError(errorText(err));
    }
  }, [checkRun, installation]);

  // Ask the host what is installed once, when the app opens.
  const checked = useRef(false);
  useEffect(() => {
    if (local || !connected || checked.current) return;
    checked.current = true;
    check();
  }, [local, connected, check]);

  // Keep the chosen voice one that is installed.
  useEffect(() => {
    if (installed.size === 0 || installed.has(voice)) return;
    const first = FEATURED_VOICES.find((v) => installed.has(v.voice))?.voice ??
      [...installed][0];
    setVoice(first);
    setSpeaker("");
  }, [inst?.checkedAt]);

  async function install(name: string) {
    let inputs: Record<string, unknown>;
    try {
      inputs = installInputs(name);
    } catch (err) {
      toast.error(errorText(err));
      return;
    }
    setInstalling((s) => new Set(s).add(name));
    try {
      await installRun.run({
        modelIdOrName: SETUP,
        methodName: "install_voice",
        inputs,
      });
      toast.success(`${name} is installed.`);
      await check();
      voiceRecords.refetch();
      if (!voice) setVoice(name);
    } catch (err) {
      toast.error(`Could not install ${name}: ${errorText(err)}`);
    } finally {
      setInstalling((s) => {
        const next = new Set(s);
        next.delete(name);
        return next;
      });
    }
  }

  async function speak() {
    const name = speechName(new Date());
    let inputs: Record<string, unknown>;
    try {
      inputs = synthesizeInputs({
        text,
        voice,
        name,
        speaker,
        lengthScale: pace,
      });
    } catch (err) {
      toast.error(errorText(err));
      return;
    }
    setSpeaking(true);
    try {
      await speakRun.run({
        modelIdOrName: SPEAK,
        methodName: "synthesize",
        inputs,
      });
      speech.refetch();
      await play(`${name}-audio`);
    } catch (err) {
      toast.error(`Could not speak: ${errorText(err)}`);
    } finally {
      setSpeaking(false);
    }
  }

  const blocked = local
    ? "The local dashboard runs no methods. Open this app under swamp serve --dashboard."
    : null;
  const voiceSpeakers = speakers[voice] ?? [];

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">{app.title}</h1>
          <p className="text-sm text-muted-foreground">
            Type something; piper speaks it on the swamp host. No cloud API.
          </p>
        </div>
        <Badge variant={connected ? "default" : "secondary"}>
          {connected ? "Connected" : "Reconnecting"}
        </Badge>
      </header>

      {blocked && (
        <Alert>
          <AlertTitle>Read only</AlertTitle>
          <AlertDescription>{blocked}</AlertDescription>
        </Alert>
      )}

      {checkError
        ? (
          <Alert variant="destructive">
            <AlertTitle>Piper is not ready</AlertTitle>
            <AlertDescription className="flex flex-col items-start gap-2">
              <span>{checkError}</span>
              <Button size="sm" variant="outline" onClick={check}>
                Check again
              </Button>
            </AlertDescription>
          </Alert>
        )
        : (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            {checkRun.state.status === "running"
              ? (
                <>
                  <Spinner /> Checking piper on the host…
                </>
              )
              : inst
              ? `piper ${inst.version ?? ""} · ${inst.voices.length} voice${
                inst.voices.length === 1 ? "" : "s"
              } installed`
              : "Piper has not been checked yet."}
          </p>
        )}

      <Card>
        <CardHeader>
          <CardTitle>Say something</CardTitle>
          <CardDescription>
            Up to {MAX_CHARS} characters. Line breaks become pauses.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Textarea
            value={text}
            rows={4}
            maxLength={MAX_CHARS}
            placeholder={voice ? sampleText(voice) : "Install a voice first"}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="voice">Voice</Label>
              <NativeSelect
                id="voice"
                value={voice}
                disabled={installed.size === 0}
                onChange={(e) => {
                  setVoice(e.target.value);
                  setSpeaker("");
                }}
              >
                {installed.size === 0 && (
                  <NativeSelectOption value="">
                    No voices installed
                  </NativeSelectOption>
                )}
                {[...installed].sort().map((v) => (
                  <NativeSelectOption key={v} value={v}>{v}</NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="speaker">Speaker</Label>
              <NativeSelect
                id="speaker"
                value={speaker}
                disabled={voiceSpeakers.length === 0}
                onChange={(e) => setSpeaker(e.target.value)}
              >
                <NativeSelectOption value="">
                  {voiceSpeakers.length ? "Default" : "Single speaker"}
                </NativeSelectOption>
                {voiceSpeakers.map((s) => (
                  <NativeSelectOption key={s} value={s}>{s}</NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pace">Pace</Label>
              <NativeSelect
                id="pace"
                value={String(pace)}
                onChange={(e) => setPace(Number(e.target.value))}
              >
                {PACES.map((p) => (
                  <NativeSelectOption
                    key={p.lengthScale}
                    value={String(p.lengthScale)}
                  >
                    {p.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={speak}
              disabled={blocked !== null || speaking || !voice}
            >
              {speaking
                ? (
                  <span className="flex items-center gap-2">
                    <Spinner />Speaking…
                  </span>
                )
                : "Speak"}
            </Button>
            <Button
              variant="ghost"
              disabled={!voice}
              onClick={() => setText(sampleText(voice))}
            >
              Use a sample sentence
            </Button>
          </div>
        </CardContent>
      </Card>

      <VoicesCard
        installed={installed}
        installing={installing}
        onInstall={install}
        disabled={blocked !== null}
      />

      {speech.error && (
        <Alert variant="destructive">
          <AlertTitle>Could not read the speech list</AlertTitle>
          <AlertDescription>{speech.error}</AlertDescription>
        </Alert>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold">Spoken</h2>
        {speeches.map((s) => <SpeechCard key={s.name} speech={s} />)}
        {speeches.length === 0 && !speech.error && (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Nothing spoken yet</EmptyTitle>
              <EmptyDescription>
                Install a voice, type something, then press Speak.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </main>
  );
}
