# @swamp/video

Turn any screen recording into a finished demo video. Record however you like
(OBS, a desktop recorder, a phone), then:

```bash
swamp workflow run @swamp/video/video-edit \
  --input recordingPath=~/Videos/demo.mkv --input "title=Build a swamp extension"
```

and you get, next to the recording:

| File                           | What                                               |
| ------------------------------ | -------------------------------------------------- |
| `demo.polished.mp4`            | the cut, with a soft caption track                 |
| `demo.polished.srt`            | the same captions as a file                        |
| `demo.captioned.mp4`           | the cut with captions burned in                    |
| `demo.thumbnail.jpg`           | 1280x720 thumbnail (the title card, or a frame)    |
| `demo.video/edit.txt`          | the cut as an editable transcript                  |
| `demo.video/storyboard.png`    | a contact sheet of the take                        |

The extension is private in the registry. It is the core of a family:
`@swamp/video/brand` (the Swamp Club look), `@swamp/video/obs` (the brand look
in an OBS scene, with recording control to follow) and `@swamp/video/hyprland`
(hotkeys, retake markers) build on it, and none of them is needed for the core
to work.

## What the edit does

From a verbatim transcript (fillers kept, so they can be cut):

- **cuts** ums and uhs, the first of an immediate repeat ("the the"), pauses
  over 1.5s (keeping a little air either side, cut edges eased into real
  silence), dead air at the start, and **retakes**: a retake marker cuts the
  sentence you abandoned. Markers come from `retakeMarkers` (raw seconds, e.g.
  from a hotkey) or a spoken "retake" when Whisper heard it (it often drops
  the word, so treat spoken markers as best effort);
- **fast-forwards** waits of 4s or more so each plays in about 4s (up to 32x)
  with a racing wall clock on screen and the voice muted, and waits where the
  screen sat idle in about 1s (up to 64x). Beside a kept word a fast-forward
  starts and ends with a little air at normal speed, voice and all (grown into
  real silence like a cut edge), so a word Whisper timed tightly is not
  clipped;
- **pixelates** credentials it reads on screen (AWS, GitHub, OpenAI-style,
  Slack, Google keys, JWTs, long high-entropy strings, `token=`/`password:`
  values) for as long as they show.

Render then adds the cards, intro music and a quiet bed under fast-forwards (or
under [the whole video](#tuning-the-bed)), normalizes the voice to -14 LUFS (two
passes), and writes the files above. It can also
[join several takes](#joining-takes) into one video.

## Requirements

- `ffmpeg` and `ffprobe` 7.0 or newer (render passes its graph with
  `-/filter_complex`), with libass for burned captions
- `tesseract` (screen text and credential detection)
- `chromium` (or any Chromium; set `chromium` on the render behavior) for the
  simple title card
- transcription, one of:
  - `uv` (default): runs faster-whisper, fetched on first use
  - `whisper-cli` from whisper.cpp, with `ggml-<model>.bin` in
    `~/.cache/whisper.cpp`
- for staging takes for ops only: the Google Cloud CLI (`gcloud`), signed in
  for Application Default Credentials (see [Staging for ops](#staging-for-ops))

### Why faster-whisper is the default

Both were run on the same 22:49 reference take with the same verbatim prompt
and `large-v3-turbo`:

|                                   | faster-whisper (uv) | whisper.cpp 1.9.5 |
| --------------------------------- | ------------------- | ----------------- |
| fillers kept (um, uh, ...)        | 70                  | 27                |
| time (16 threads)                 | 45s                 | 188s              |
| a silent 5:48 agent wait          | nothing transcribed | "Thank you." every 30s |

whisper.cpp has no voice-activity filter in this mode and invents text in
silence, which would break fast-forward detection. It remains available with
`backend: whisper-cpp` for machines without Python.

## Workflows

| Workflow                       | Does                                                        |
| ------------------------------ | ----------------------------------------------------------- |
| `@swamp/video/video-edit`      | transcribe and watch the screen (in parallel), build, render |
| `@swamp/video/video-recut`     | read `edit.txt` back, render again; `takes` joins several    |
| `@swamp/video/video-describe`  | YouTube title, description and chapters                      |
| `@swamp/video/video-publish`   | upload to YouTube: video, captions, thumbnail, then privacy  |
| `@swamp/video/video-stage`     | stage a take in Cloud Storage as a new version, for ops      |

They use fixed instances (`video-transcript`, `video-screen`, `video-edit`,
`video-render`, `video-describe`), created on first run; each take's data is
named after the recording, so many takes share them.

`video-edit` inputs: `recordingPath`, `title`, `subtitle`, `kicker`, `cards`
(`simple` | `none` | `custom` | `brand`), `cardsFrom`, `media`, `bedMode`,
`retakeMarkers`, `coldOpenUntil`, `pixelate`, `burn`.

`video-recut` inputs: `recordingPath` or `takes`, `output`, `editFile` (with
`recordingPath` only), `title`, `subtitle`, `kicker`, `cards`, `cardsFrom`,
`media`, `bedMode`, `pixelate`, `burn`.

## Changing the cut

**From chat** (the bundled `video` skill drives these), on `video-edit`:

```bash
swamp model method run video-edit cut   --input recordingPath=<rec> --input "quote=we can scratch that"
swamp model method run video-edit cut   --input recordingPath=<rec> --input quote=So --input "untilQuote=moving on"
swamp model method run video-edit keep  --input recordingPath=<rec> --input start=12:30 --input end=12:41
swamp model method run video-edit speed --input recordingPath=<rec> --input "quote=while it builds" --input speed=1
```

Times are raw recording time. `occurrence` picks a later repeat of a quote.
`cut` and `keep` act on whole waits, and refuse a range that covers only part
of one.
`speed` takes `1` (normal speed), a number, or `auto`, and changes only waits
that play; `keep` brings back a cut one. Chat edits rewrite edit.txt, so they
refuse while it holds hand edits that were not imported yet.

**By hand**, in `<rec>.video/edit.txt` (demo-polish's format, so its files
import unchanged):

```
2 [0:32] | Great, >>348.4s so I'm gonna, oh, I was just about to pause the recording, {um, ~1.7s} but {we can scratch that.}
```

- one line per sentence, with its raw start time;
- `{braced}` text is cut; remove the braces to keep it; deleting words or a
  whole line also cuts them;
- `~2.4s` is a pause played at normal speed and `>>12.0s` a wait played
  fast-forward; change one into the other, or brace either (`{~2.4s}`, as
  build writes trimmed pauses) to cut it;
- retyping a word changes only its caption ("Cooper Netties" → "Kubernetes");
- braces must not nest: `{a {b} c}` is an error naming the line (demo-polish
  silently kept `c`);
- `[cold-open]` after a word ends a cold open there (see below); move it to
  move the hook, delete it for none. One per file. demo-polish itself doesn't
  know the marker, so a marked file no longer imports there unchanged;
- the `# max-pause:` header sets the pause threshold for the import; a value
  that isn't a number of seconds above 0 is an error naming the line.

Import with `--input path=<file>` to edit a copy elsewhere: later imports,
chat edits and a rebuild use that file until another path is given. A rebuild
saves hand edits it would overwrite to `<file>.bak` first.

Then `swamp workflow run @swamp/video/video-recut --input recordingPath=<rec>`.
Chat edits rewrite `edit.txt`, so the file always matches the edit list. A wait
speed set from chat survives re-imports while the wait stays `>>`.

## Cold open

A take can open cold: the presenter's first few seconds (the hook) play before
anything else, then the intro card comes in with its music, then the rest of
the take. Mark where the hook ends in any of three ways:

```bash
swamp workflow run @swamp/video/video-edit --input recordingPath=<rec> \
  --input "title=..." --input "coldOpenUntil=and that's what we'll build today"
swamp model method run video-edit cold-open --input recordingPath=<rec> --input "quote=build today"
swamp model method run video-edit cold-open --input recordingPath=<rec> --input end=0:07
```

or put `[cold-open]` after the hook's last word in edit.txt. `coldOpenUntil`
reads a time (`0:07`, `7.5`) as a time and anything else as the words ending
the hook; a time ends it after the last word that starts before it. Remove one
with `cold-open --input clear=true` or by deleting the marker.

- The hook keeps a little air after its last word, and stops short of a
  fast-forward rather than splitting one. A hook that would keep no words, or
  leave nothing after it, is refused.
- The hook cuts straight to the card by default; `coldOpenTransition: fade` on
  the media instance crossfades instead. A fade needs a hook longer than the
  0.7s crossfade and an intro longer than 1.4s (it fades in and out); render
  refuses shorter ones before it starts, naming which.
- The bed stays out of the hook: it plays only under the fast-forwards after
  the card. The intro music comes in with the card.
- Overlays keep take time: a lower third at `at` shows during the hook, and
  when it runs past the hook it plays the rest of the way out after the card
  (an animated one picks up where it left off).
- Captions and chapters follow the hook: only what comes after it shifts by
  the card.
- A cold open needs an intro card; with `cards: none` it is ignored (with a
  warning). Without one designated, nothing changes.
- The video's first frame is the presenter, not the card; the thumbnail is
  still made as before.

## Joining takes

Forgot something? Record a second take, give it a first cut, then render the
takes as one video:

```bash
swamp workflow run @swamp/video/video-edit \
  --input recordingPath=demo-2.mkv --input cards=none
swamp workflow run @swamp/video/video-recut \
  --input 'takes=["demo-1.mkv","demo-2.mkv"]' --input cards=none
```

Run `video-edit` only on the new take: re-running it on an edited one rebuilds
its edit list and transcribes it again. `video-recut` reads each take's
`edit.txt` back, so hand edits and chat edits to any take carry through, and
each take stays editable on its own.

The result is one `demo-1.joined.polished.mp4`, with its `.captioned.mp4`,
`.polished.srt`, thumbnail and `video-render` data; each take's own render is
left alone. `output` picks another path (without the suffix).

- Each take keeps its own edit list, pixelation and loudness measurement, so
  the voices match. With `pixelate` on, every take needs its screen analysis.
- Cards, music and the bed go around the whole video, once. Only the first take
  can open cold; a cold open on a later take is ignored with a warning. With a
  crossfade between takes, the hook has to end before the crossfade starts.
- `brand` or `custom` cards from an instance use the joined name's cards, else
  the first take's, else (with a warning) the ones it wrote last.
- Takes meet at a hard cut. `takeTransition: fade` on the media instance
  crossfades them instead (0.7s), which shortens the video by that much per join.
- The output takes the first take's frame rate and size (or the media instance's
  size). A take that differs is converted, with a warning.
- `video-describe` takes the joined path as `recordingPath` (e.g.
  `demo-1.joined`, or your `output`). Each chapter's `start` is a raw time in
  one take, and `take` names that take, by name (`demo-2`) or by the recording
  path you passed to `video-recut`; a chapter without `take` is in the first
  take. Each one is mapped through its take's edit list and moved to where that
  take starts in the joined video:

  ```yaml
  chapters:
    - { start: "0:00", title: Setup }
    - { start: "1:12", title: First run }
    - { start: "0:05", title: The missing step, take: demo-2 }
  ```

## Cards

Render takes a `cards` object; every source produces the same contract:

| Field              | Shape                         | Use                                         |
| ------------------ | ----------------------------- | ------------------------------------------- |
| `intro`            | `{path, seconds}`             | first frame (after a cold open's hook), crossfades into the take |
| `outro`            | `{path, seconds}`             | crossfades in at the end                    |
| `lowerThird`       | `{path, seconds, at}`         | full-frame transparent overlay, `at` output seconds into the take |
| `fastForwardBadge` | `{path}`                      | full-frame transparent overlay over every fast-forward |

Cards may be stills (PNG/JPEG/WebP, held for `seconds`) or videos (cut to
`seconds`). An intro or outro must be longer than the 0.7s crossfade; a
shorter one is refused, naming the card. Overlays may be stills or videos
with alpha (ProRes 4444 `.mov` or VP9 `.webm`): an animated lower third plays
once from `at`, so its own entrance and exit show; an animated badge loops.
Modes:

- `simple` (default): demo-polish's kicker / title / subtitle card, drawn by
  headless Chromium at the video's size;
- `none`;
- `custom`: the paths above, or `from: <instance>` to use any behavior that
  writes a `cards` resource (per take, or one shared record);
- `brand`: `from: <@swamp/video/brand instance>`; without it render stops and
  says so. With @swamp/video/brand installed, its
  `@swamp/video/brand/video-edit` workflow renders the brand cards and runs
  `video-edit` with them, so brand is the default there.

## Per-person settings

Nothing personal lives in the code. Keep yours in your repo:

```bash
swamp model create @swamp/video/presenter presenter \
  --global-arg "name=Your Name" --global-arg "title=Your Role" \
  --global-arg email=you@example.com --global-arg campaignUrl=https://example.com/you \
  --global-arg "cta=Book a call"
swamp model method run presenter show

swamp model create @swamp/video/media media \
  --global-arg encoder=vaapi --global-arg music=~/Music/sting.wav --global-arg bed=~/Music/bed.mp3
swamp model method run media show
```

`campaignUrl` is limited to 2331 bytes, what the outro's QR code holds.

Pass `--input media=media` to video-edit and video-recut, and `--input presenter=presenter` to video-describe.
Media settings: `width`/`height` (default: the recording's), `encoder`
(`libx264`, `vaapi`, `qsv`, `nvenc`), `quality`, `vaapiDevice`, `music`,
`musicStart`, `bed`,
`bedMode` (`waits` | `full`), `bedLevel`, `bedDuck`, `bedMinSeconds`,
`bedFadeSeconds`, `bedMergeSeconds`, `coldOpenTransition` (`cut` | `fade`),
`takeTransition` (`cut` | `fade`), `loudness` (LUFS), `font`.

### Starting the intro music later

Most stock tracks open with a quiet build, and the intro card plays only the
first few seconds of `music`. Set `musicStart` to the seconds into the track
where the card should start it, at the hit, instead of trimming a copy of the
track:

```bash
swamp model edit media   # musicStart: 30.65
swamp model method run media show
```

A `musicStart` at or past the end of the track stops the render with an error.
It applies to the media instance's `music`: a render given its own `music`
plays that track from its start.

### Tuning the bed

The bed plays under every fast-forward by default, fading in and out over 0.4s.
Three media settings change that (`bedFadeSeconds` is also used in full mode),
all in seconds of the finished video:

| Setting           | Default | Effect                                                         |
| ----------------- | ------- | -------------------------------------------------------------- |
| `bedMinSeconds`   | `0`     | fast-forwards shorter than this stay sped up but silent        |
| `bedFadeSeconds`  | `0.4`   | how long the bed fades in and out                              |
| `bedMergeSeconds` | `0`     | fast-forwards closer than this share one bed, counted together |

Only the bed changes: the cut, clock and badge stay as they are. Set them with
`swamp model edit media`, then run `swamp model method run media show` and
video-recut with `--input media=media`.

For informal demos, `bedMode: full` plays the bed under the whole video instead
(or pass `--input bedMode=full` to video-edit or video-recut, which needs a
media instance with `bed` set):

| Setting          | Default | Effect                                                  |
| ---------------- | ------- | ------------------------------------------------------- |
| `bedLevel`       | `-12`   | dB on the bed after it is normalized to -16 LUFS        |
| `bedFadeSeconds` | `1.5`   | how long it fades in at the start and out at the end    |
| `bedDuck`        | `false` | push the bed down while the voice is talking            |

- `bedLevel` `-12` sits about 14 LU under the voice. Being relative to the
  normalized bed, it comes out the same whatever the track's own loudness.
- The voice is normalized before the bed is mixed in, so the voice stays on
  `loudness`.
- The bed runs from the first frame to the last, including a cold open's hook
  and the outro. With intro `music` playing, it comes in as that music starts to
  fade, so the two don't compete, which also keeps it out of the hook.
- `bedMinSeconds` and `bedMergeSeconds` don't apply; the bed stays at one level
  under fast-forwards.
- A track long enough for the video plays once. A shorter one repeats, each
  repeat crossfading into the next over 4s (a quarter of the track for one
  under 16s), so there is no hard jump back to its start. The same goes for a
  bed under fast-forwards.
- Settings written by an older `show` hold a 0.4s `bedFadeSeconds`. Run the
  instance's `show` again to pick up the 1.5s default.
- The media instance is shared, so `bedMode: full` on it applies to any render
  that uses it, `@swamp/video/brand` ones included.

## Publishing to YouTube

`video-publish` uploads a described take to YouTube. Title and description,
chapters included, come from `video-describe`, the files from the render.

### One-time setup

1. In a Google Cloud project, enable the **YouTube Data API v3** and create an
   OAuth client of type **Desktop app**. On the OAuth consent screen, set the
   publishing status to **In production** (or use an Internal app on
   Workspace): in Testing mode Google expires the refresh token after 7 days.
2. Put the client secret in a vault (it's prompted for, not echoed), and
   create the instance:

   ```bash
   swamp vault put <vault> youtube-client-secret
   swamp model create @swamp/video/youtube youtube \
     --global-arg clientId=<id>.apps.googleusercontent.com \
     --global-arg 'clientSecret=${{ vault.get(<vault>, youtube-client-secret) }}'
   ```

3. Authorize once, with the account that owns the channel:

   ```bash
   swamp model method run youtube authorize
   ```

   It logs a consent URL and waits on `127.0.0.1:8391` for Google's redirect.
   If the browser is on another machine, forward the port first
   (`ssh -L 8391:127.0.0.1:8391 <host>`), or run with `--input listen=false`,
   open the URL, copy the address the browser ends up on (it may fail to load)
   and run `authorize` again with `--input redirectUrl=<that address>`.

The scope asked for is `youtube.force-ssl`, the narrowest one that covers
captions and video updates. The refresh token is a sensitive field, so swamp
keeps it in the vault and only a reference in data; access tokens are never
stored.

### Uploading

```bash
swamp workflow run @swamp/video/video-publish --input recordingPath=<path> \
  --input privacyStatus=unlisted --input playlistId=<id>
```

Inputs: `recordingPath`, `youtube` (instance, default `youtube`),
`privacyStatus` (`private`, `unlisted` or `public`; left empty, a new upload
is private and a re-run keeps the video's privacy), `publishAt` (ISO 8601, on a
private video, which goes public then; left empty, a re-run keeps any
schedule), `playlistId`, `tags` and `categoryId` (left empty, a new upload
has no tags and category 28, Science & Technology, and a re-run keeps the
video's own), `madeForKids` (default false), `newUpload` (only acts when the
render changed).

The order keeps a half-finished video out of sight: the video is uploaded
private, then the captions (`<rec>.polished.srt`), the thumbnail
(`<rec>.thumbnail.jpg`) and the playlist entry go up, and only then is the
privacy you asked for set. If anything fails, the video stays private, and
running `video-publish` again finishes the missing pieces. An interrupted
upload resumes where it stopped, in the same run or the next one.

A re-run updates the same video (its id is in `swamp data get youtube
<take>`): a changed title, description, tags or privacy is updated in place,
keeping settings changed in YouTube Studio; changed captions or thumbnail are
sent again; anything unchanged is skipped. YouTube can't replace a video's
file, so after a re-render the upload stops until you pass
`--input newUpload=true`. That uploads a new video and, once it's complete,
makes the old one private. With no `privacyStatus` or `publishAt` given, the
new video takes the old one's privacy, and its schedule if that is still to
come, so a public video stays public. The old video is never deleted; if
making it private fails, the next run tries again.

Things YouTube decides:

- **Custom thumbnails need a verified channel.** On an unverified one the
  thumbnail is skipped with a warning; verify, and the next run sets it.
  Until then each re-run tries it again, which costs about 50 quota units.
- **Unaudited API projects upload private only.** Videos uploaded through an
  API project created after July 2020 stay private until the project passes
  YouTube's API compliance audit, whatever privacy is asked for.
- **Quota.** A project gets 10,000 units a day by default, and an upload costs
  far more than anything else. A re-run with nothing changed costs one
  unit (plus the thumbnail retry on an unverified channel).
  When the quota runs out, the error says so; re-run after midnight Pacific.
- Titles are at most 100 characters and descriptions 5000 bytes, with no `<`
  or `>`; these are checked before anything is sent.

## Staging for ops

`video-publish` uploads from your machine with the channel's credentials.
Publishing from ops instead splits it in two: you **stage** a finished take in
a Cloud Storage bucket, and an ops workflow checks it, waits for approval and
publishes it. You need no YouTube credentials, only write access to the
bucket. Whether you can run or approve the ops workflow is up to its swamp
grants.

### One-time setup

1. Install the [Google Cloud CLI](https://cloud.google.com/sdk/docs/install)
   (`gcloud`).
2. Sign in for Application Default Credentials with your work Google account.
   This is what the stage behavior uses; `gcloud auth login` alone is not
   enough.

   ```bash
   gcloud auth application-default login
   ```

   It opens a browser. On a machine without one, add `--no-browser` and follow
   the steps it prints. The credentials land in
   `~/.config/gcloud/application_default_credentials.json`.
3. Ask whoever runs the bucket for **Storage Object Creator** and **Storage
   Object Viewer** on it. Creator lets you add new objects but never
   overwrite or delete one; Viewer lets the stage find the next version
   number. Ask them for the bucket's name too.

Instead of gcloud, the stage behavior also takes a service-account key or
authorized_user JSON through its `gcsCredentialsJson` global argument, read
from a vault:

```bash
swamp model create @swamp/video/stage video-stage \
  --global-arg 'gcsCredentialsJson=${{ vault.get(<vault>, gcs-key) }}'
```

Without it, credentials come from `GOOGLE_APPLICATION_CREDENTIALS`, then
gcloud's file above, then the metadata server (on Google Cloud).

### Staging a take

After `video-describe`:

```bash
swamp workflow run @swamp/video/video-stage --input recordingPath=<path> \
  --input bucket=<bucket>
```

It writes `gs://<bucket>/videos/<slug>/<version>/`:

| Object          | What                                                            |
| --------------- | --------------------------------------------------------------- |
| `video.mp4`     | the polished render                                             |
| `captions.srt`  | its captions (when there are any)                               |
| `thumbnail.jpg` | its thumbnail (when there is one; at most 2 MB)                 |
| `manifest.json` | title, description, chapters, tags, playlist, each file's SHA-256 and size; written last |

Inputs: `recordingPath`, `bucket`, `slug` (left empty, the take name with
anything outside `[a-z0-9-]` turned into hyphens), `tags`, `playlistId`,
`stage` (instance, default `video-stage`).

- **The slug is the video.** Every version of one slug is the same YouTube
  video: stage again with the same slug and ops updates that video.
- **Versions are dated.** `2026.12.03.1`, then `2026.12.03.2` the same day
  (UTC). Two people staging the same slug at once get different versions.
- **Nothing is overwritten.** Every object is created only if it doesn't
  exist, and old versions are kept. A version with no `manifest.json` is a
  stage that stopped part-way: ops refuses it, and the next stage skips its
  number.
- **The limits are checked first.** Title, description and tags must meet
  YouTube's limits before anything is uploaded.

`swamp data get video-stage <slug>` has the latest version staged, its
`gs://` address and its `manifestSha256`.

### Publishing a staged version (ops)

The ops side calls two methods on one `@swamp/video/youtube` instance per
channel, authorized there as in [One-time setup](#one-time-setup) above.
One instance keeps two publishes of a slug from racing, since swamp runs an
instance's methods one at a time. Its `gcsCredentialsJson` global argument
gives it read access to the bucket.

- `verify_staged` (`bucket`, `slug`, `version`) reads the manifest, checks
  every file's size and SHA-256 without saving anything, and records
  `verified.<slug>`: the `manifestSha256` and what publishing would do,
  `first-upload`, `update` (same video file, so the recorded video is
  updated) or `new-cut` (a different video file), with `previousVideoId`.
- `publish_staged` (`bucket`, `slug`, `version`, `privacyStatus`,
  `publishAt`, `categoryId`, `madeForKids`, `expectManifestSha256`,
  `workDir`) copies the version to a temporary directory under `workDir`,
  checks it again, and publishes it the way `upload` does. With
  `expectManifestSha256` it refuses any version but the one verified. A new
  cut uploads a new video, which takes the old one's privacy unless
  `privacyStatus` is given, and then makes the old one private. The temporary
  copy is removed afterwards, whether or not it worked. Left empty,
  `privacyStatus` makes a new upload private and keeps an updated video's
  privacy. Tags and playlist come from the manifest. Both methods warn
  when the version is older than the one last published for the slug.

It records `published.<slug>`: `videoId`, `url`, `version`, `videoSha256`,
`manifestSha256`, `privacyStatus` and, after a new cut, `previousVideoId`.

An ops workflow puts an approval between the two:

```yaml
- name: verify
  task:
    type: behavior
    behaviorType: "@swamp/video/youtube"
    behaviorName: marketing-youtube
    methodName: verify_staged
    inputs: { bucket: <bucket>, slug: "${{ inputs.slug }}", version: "${{ inputs.version }}" }
# ... a manual_approval step ...
- name: publish
  task:
    type: behavior
    behaviorType: "@swamp/video/youtube"
    behaviorName: marketing-youtube
    methodName: publish_staged
    inputs:
      bucket: <bucket>
      slug: ${{ inputs.slug }}
      version: ${{ inputs.version }}
      privacyStatus: ${{ inputs.privacyStatus }}
      expectManifestSha256: ${{ data.latest("marketing-youtube", "verified." + inputs.slug).attributes.manifestSha256 }}
```

## Behaviors

| Type                       | Methods                                     | Writes                    |
| -------------------------- | ------------------------------------------- | ------------------------- |
| `@swamp/video/transcript`  | `transcribe`, `import` (a demo-polish transcript.json) | `transcript` per take |
| `@swamp/video/screen`      | `analyze`                                   | `screen` per take         |
| `@swamp/video/edit`        | `build`, `cut`, `keep`, `speed`, `cold-open`, `export`, `import` | `editList` per take |
| `@swamp/video/render`      | `render`                                    | `video` per take          |
| `@swamp/video/describe`    | `describe`                                  | `youtube` per take        |
| `@swamp/video/youtube`     | `authorize`, `upload`, `verify_staged`, `publish_staged` | `credentials`, `upload` per take, `verified` and `published` per slug |
| `@swamp/video/stage`       | `stage`                                     | `staged` per slug         |
| `@swamp/video/presenter`   | `show`                                      | `presenter`               |
| `@swamp/video/media`       | `show`                                      | `settings`                |

Large files (renders, the storyboard, the voice-loudness envelope,
edit.txt) stay on disk next to the recording; swamp data holds metadata and
paths. The screen text timeline in swamp data has every detected credential
replaced with `[<kind> redacted]`. The frames sampled for OCR show the screen
raw, so they are deleted once the analysis and its (pixelated) storyboard are
done, along with any `<rec>.video/frames/` an earlier version left.
Busy screens are read every `activeEvery` seconds (5 by default), so a secret
on screen for less than that can be missed: lower it for takes that show keys,
and check the `pixelating ...` warnings. A secret seen at two positions in a
row (scrolling output) is covered across the band between them for that
interval. Finding secrets needs OCR, so `redact` without `ocr` is refused.

A take is named after the recording's file name. Two recordings with the same
name share that name, so the behaviors check the stored recording path and
stop with an error rather than mixing up their data: rename one of them.

## Development

```bash
deno check extensions/models/*.ts
deno lint extensions/models/ .claude/skills/
deno fmt --check extensions/models/ .claude/skills/
deno test --allow-read --allow-write --allow-env --allow-net=127.0.0.1 extensions/models/
```

Tests run with a fake process boundary (no ffmpeg, whisper, tesseract or
Chromium), an in-memory swamp, and local fakes of YouTube and Cloud Storage on
127.0.0.1. The edit list is a port of demo-polish:
`scripts/gen_parity_fixtures.py` (the original's functions, copied in) writes
golden fixtures to `testdata/parity/`, and the tests require the TypeScript to
match them exactly.
