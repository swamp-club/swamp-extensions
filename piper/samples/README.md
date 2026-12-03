# @swamp/piper/samples

A sample swamp app for [`@swamp/piper`](../README.md). Type some text, pick a
voice, press **Speak**, and Piper says it on the swamp host. The result plays
right away and joins a list you can play back later.

It is also the reference for adding text to speech to your own app. The whole
round trip is in `src/App.tsx` and `src/tts/tts.ts`:

1. On open, the app runs `@swamp/piper/setup` `check` on `piper-setup`. The
   `installation` record it writes says whether piper is installed and which
   voices are there. If piper is missing, the app shows the install command from
   the error (`uv tool install piper-tts`); it never installs piper.
2. **Voices** lists a handful of voices from
   [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices) (US and
   British English, a 109-speaker English voice, German, French, Spanish), each
   with an **Install** button, plus a field for any other voice name. Install
   runs `install_voice`, which downloads the voice's `.onnx` and `.onnx.json`
   from Hugging Face, then runs `check` again.
3. **Speak** runs `@swamp/piper/speak` `synthesize` on `piper` with the text,
   voice, speaker (for multi-speaker voices, from the `voice` record's
   `speakerIds`), pace (`lengthScale`), a time-based `name` and
   `metadata: { app: "piper-samples" }`.
4. The WAV is the `audio` file `<name>-audio`. **Play** queries it, selecting
   `content` and `contentEncoding` (base64 for binary data), decodes it into a
   `Blob` and plays it with an `Audio` element.
5. The list is a `data.query` for the latest `speech` records whose
   `attributes.metadata.app` is `piper-samples`, newest first. It refreshes when
   `useDataChanges` reports a change on `piper` or `piper-setup`.

## Set up

On the swamp host, with piper installed (`uv tool install piper-tts`):

```bash
swamp extension pull @swamp/piper
swamp extension pull @swamp/piper/samples
swamp behavior create @swamp/piper/speak piper
swamp behavior create @swamp/piper/setup piper-setup
swamp app approve @swamp/piper-samples
swamp serve --dashboard
```

Open **Text to speech** in the dashboard and install a voice from the list. The
local dashboard (`swamp dashboard`) refuses method runs, so use
`swamp serve --dashboard`.

The behaviors have to be named `piper` and `piper-setup`, because `app.yaml`
allows `synthesize` on `piper`, and `check` and `install_voice` on
`piper-setup`, and nothing else. Both use the default voice directory
(`~/.local/share/piper/voices`); if you change `voiceDir`, change it on both.

## What is kept

Each request keeps its `speech` record and its WAV, as `<name>` and
`<name>-audio` on the `piper` behavior, under a time-based name, so nothing is
overwritten. Text is capped at 1000 characters, about a minute of audio. Delete
old speech with `swamp data delete`. Voices stay in the voice directory until
you remove the files.

## Development

```bash
cd piper/samples
deno task install   # bun install, through mise
deno task build     # swamp app build; commit dist/, push ships it as is
deno task check     # rebuild, fail if dist/ is stale, then tsc
deno task test      # bun tests in a temporary copy
```

The app targets app platform 1.7, for the SDK's `base64ToBlob`, so it needs a
swamp that serves 1.7. It asks for no microphone: Piper only speaks, so the app
needs nothing beyond `data:read` and its three methods.
