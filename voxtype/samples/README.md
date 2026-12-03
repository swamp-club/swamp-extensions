# @swamp/voxtype/samples

A sample swamp app for [`@swamp/voxtype`](../README.md). Press **Record**,
say something, press **Stop**. The dashboard hands the clip to the app, the
app sends it to the `transcribe_audio` method of `@swamp/voxtype/transcribe`,
and the transcript shows up in the list with a **Play** button for the clip.

It is also the reference for adding speech to text to your own app. The
whole round trip is in `src/App.tsx` and `src/samples/samples.ts`:

1. `useAudioRecorder().start({ maxSeconds })` records through the dashboard.
   The app's frame cannot use the microphone itself. The browser asks the
   viewer on the first recording.
2. `blobToBase64(clip.blob)` turns the clip into base64. `useMethodRun().run`
   sends it to `transcribe_audio` on the `voxtype` behavior with the clip's
   `mimeType` (webm/opus in Chromium and Firefox, mp4 in Safari; the behavior
   converts it with ffmpeg), a `name`, `keepAudio: true` and
   `metadata: { app: "voxtype-samples", label }`.
3. The list is a `data.query` for the latest `transcript` records whose
   `attributes.metadata.app` is `voxtype-samples`, newest first. It refreshes
   when `useDataChanges` reports a change on `voxtype`.
4. **Play** queries the kept clip `<name>-audio`, selecting `content` and
   `contentEncoding` (base64 for binary data). `base64ToBlob` turns it back
   into a blob for an `Audio` element.

## Set up

On the swamp host, with [VoxType](https://voxtype.io) and ffmpeg installed:

```bash
swamp extension pull @swamp/voxtype
swamp extension pull @swamp/voxtype/samples
swamp behavior create @swamp/voxtype/transcribe voxtype
swamp behavior run @swamp/voxtype/setup install_model voxtype-setup \
  --input model=base.en                         # if no model is installed yet
swamp app approve @swamp/voxtype-samples
swamp serve --dashboard
```

Open **Speech samples** in the dashboard. Approving the app asks an admin to
confirm the `microphone` capability: while the app is open, it can record
when the viewer presses Record. The local dashboard (`swamp dashboard`)
refuses method runs, so record under `swamp serve --dashboard`.

The behavior has to be named `voxtype`, because `app.yaml` allows
`transcribe_audio` on that behavior only. That method takes audio and no file
path, so the app cannot have a file on the host read. The **Model** field
passes `model` for one clip. Leave it empty to use VoxType's configured model. Clips are capped
at 2 minutes. The host's own limit is 5 minutes and 4 MB.

## What is kept

Each sample keeps its transcript and the clip, as `<name>` and
`<name>-audio` on the `voxtype` behavior. The latest 3 versions of a clip and
10 of a transcript are kept. Every sample gets its own time-based name, so
nothing is overwritten. Delete old samples with `swamp data delete`.

## Development

```bash
cd voxtype/samples
deno task install   # bun install, through mise
deno task build     # swamp app build; commit dist/, push ships it as is
deno task check     # rebuild, fail if dist/ is stale, then tsc
deno task test      # bun tests in a temporary copy
```

The app needs a swamp with app platform 1.7 (`useAudioRecorder` and the
`microphone` capability) to build and test.
