---
name: video
description: >
  Edit a demo video made with @swamp/video from chat: turn a screen recording
  into a finished video, then change the cut by quoting what was said ("cut
  where I said ...", "don't speed up the part where ...", "keep the bit
  about ..."), fix captions, re-render, and write the YouTube description and
  chapters, and publish it to YouTube or stage it for ops to publish. Use when
  the user names @swamp/video, a video-edit / video-recut / video-describe /
  video-publish / video-stage workflow, an edit.txt next to a recording, or
  asks to cut, speed up, slow down, caption, describe, stage or upload a
  screen recording.
---

# Editing videos with @swamp/video

A take is one recording. Everything about it lives in two places:

- **swamp data** on fixed instances the workflows create: `video-transcript`
  (words with timings), `video-screen` (idle stretches, on-screen text,
  credential boxes), `video-edit` (the edit list: the source of truth for the
  cut), `video-render` (output paths), `video-describe`.
- **files** next to the recording: `<rec>.polished.mp4` (soft captions),
  `<rec>.captioned.mp4` (burned captions), `<rec>.polished.srt`,
  `<rec>.thumbnail.jpg`, and a work dir `<rec>.video/` holding `edit.txt`,
  `storyboard.png` and `youtube.txt`.

All times you pass are **raw recording time** (seconds or `m:ss`), never output
time. The transcript and edit.txt show raw times.

## First cut

```bash
swamp workflow run @swamp/video/video-edit \
  --input recordingPath=<path> --input "title=<headline>"
```

`cards` is `simple` (a title card; needs `title`), `none`, `custom`
(`cardsFrom=<instance>` with a `cards` resource) or `brand` (needs
@swamp/video/brand; when it is installed, run its
`@swamp/video/brand/video-edit` workflow instead, which renders the brand cards
and passes them on). Pass `retakeMarkers` (raw seconds) when the user marked
retakes; a spoken "retake" is also honoured when Whisper heard it.

Afterwards, tell the user the before/after lengths from the log, where the files
are, and anything pixelated (each credential box is logged).

## Changing the cut from chat

Read the edit list first so you quote real words:

```bash
cat <rec>.video/edit.txt
```

Each line is a sentence: `N [m:ss] | words`. `{braced}` text is cut (words or
pauses, e.g. `{~2.4s}`); an unbraced `~2.4s` plays at normal speed and `>>12.0s`
plays fast-forward.

Then call the edit methods on `video-edit` (each rewrites edit.txt to match):

| User says                         | Call                                                                        |
| --------------------------------- | --------------------------------------------------------------------------- |
| "cut where I said X"              | `cut --input quote="X"`                                                     |
| "cut from where I said X to Y"    | `cut --input quote="X" --input untilQuote="Y"`                              |
| "cut 12:30 to 13:05"              | `cut --input start=12:30 --input end=13:05`                                 |
| "put back the part about X"       | `keep --input quote="X"`                                                    |
| "don't speed up the part where X" | `speed --input quote="X" --input untilQuote="<next words>" --input speed=1` |
| "speed that wait back up"         | `speed --input start=... --input end=... --input speed=auto`                |
| "open cold, up to where I say X"  | `cold-open --input quote="X"` (or `--input end=0:07`)                       |
| "no cold open"                    | `cold-open --input clear=true`                                              |

```bash
swamp model method run video-edit cut \
  --input recordingPath=<path> --input "quote=we can scratch that"
```

`occurrence=2` picks the second time a phrase was said. A wait that should stay
but play faster or slower takes `speed=<n>`.

`cut` and `keep` act on whole waits: a time range that covers only part of a
wait is refused (the message names the wait), so widen it or use `speed`.
`speed` changes only waits that play (`>>`, or a kept `~`); to bring back a wait
that was cut, `keep` it first. Chat edits refuse while edit.txt holds hand edits
that were not imported: import them (or run video-recut) first.

For caption fixes, or many changes at once, edit `edit.txt` directly: retyping a
word changes only its caption, deleting or bracing words cuts them, `>>` ↔ `~`
switches a wait between fast-forward and normal speed, and bracing a wait
(`{>>30.1s}`) cuts it. Never turn `>>` into `~` to cut a wait: that plays it in
real time. Braces must not nest (the import says which line is wrong).

A cold open plays the opening words (the hook) before the title card and its
music; a fast-forward bed never plays under it (a `bedMode: full` bed does,
unless intro music is playing). In edit.txt it is a `[cold-open]` token after
the hook's last word: move it to move the hook, delete it for none. A first cut
can open cold with video-edit's `coldOpenUntil` (the words ending the hook, or a
time). The hook needs an intro card (any cards mode but `none`);
`coldOpenTransition: fade` on the media instance crossfades into the card
instead of cutting.

Then re-render, which reads edit.txt back first:

```bash
swamp workflow run @swamp/video/video-recut \
  --input recordingPath=<path> --input "title=<same headline>"
```

The music under fast-forwards is not in edit.txt: "no music under the short
ones", "softer fades" or "keep the music going between them" are the media
instance's `bedMinSeconds`, `bedFadeSeconds` and `bedMergeSeconds` (README,
Tuning the bed); change them there, run its `show`, then video-recut with
`--input media=<instance>`.

"Quiet music under the whole thing" is `--input bedMode=full` on video-edit or
video-recut, with a media instance that has `bed` set. "Louder" or "quieter" is
its `bedLevel` (dB, default -12), and "duck it under my voice" is `bedDuck`.

"Start the intro music at the hit" (or later, or at a time they name) is the
media instance's `musicStart`, in seconds into the track: set it there and run
`show`; never trim a copy of the track.

## Joining takes

A second take goes into the first by naming both on video-recut:

```bash
swamp workflow run @swamp/video/video-edit \
  --input recordingPath=<new take> --input cards=none
swamp workflow run @swamp/video/video-recut \
  --input 'takes=["<first>","<new take>"]' --input cards=none
```

Run video-edit on the new take only: on a take already edited it rebuilds the
edit list and transcribes it again. Each take keeps its own edit.txt, and chat
edits name that take's `recordingPath`. Rerun video-recut with the same `takes`
afterwards. The joined files are `<first>.joined.*` unless `output` says
otherwise. For a crossfade, set `takeTransition: fade` on the media instance.
Only the first take can open cold.

## Describing it

Draft the title, a two-to-three sentence summary and chapters from the
transcript (`swamp data get video-transcript <take>`) and the screen text
timeline (`swamp data get video-screen <take>`; anything that looked like a
credential reads `[<kind> redacted]` there). Chapter starts are raw times taken
from edit.txt line stamps. Show the draft, then:

```bash
swamp workflow run @swamp/video/video-describe \
  --input recordingPath=<path> --input "title=..." --input "summary=..." \
  --input-file chapters.yaml   # chapters: [{start: "0:00", title: ...}, ...]
```

YouTube needs at least three chapters, each 10s or longer, starting at 0:00;
describe drops chapters that don't fit and omits them all below three. Pass
`presenter=<instance>` (a @swamp/video/presenter) to add the call to action and
links.

For a joined video, `recordingPath` is the joined path (`<first>.joined`, or the
`output` given to video-recut). Draft chapters take by take, from each take's
own transcript and edit.txt stamps, and give each chapter `take`: the take name
or its recording path (a chapter without one is in the first take).

## Publishing it

Publishing is outward-facing: run video-publish only when the user asks to
upload, after they've read `youtube.txt`. Never pick `public` or `unlisted`
yourself: left empty, a new upload is private and a re-run keeps the video's
privacy.

The `youtube` instance needs a Google OAuth client (see the README). The user
runs `authorize` and consents in their own browser; never ask them to paste a
client secret, token or code into chat. Secrets go in a vault with
`swamp vault put`, typed by the user.

```bash
swamp workflow run @swamp/video/video-publish \
  --input recordingPath=<path>   # privacyStatus, publishAt, playlistId, tags
```

The video goes up private; captions, thumbnail and playlist follow, and the
privacy asked for is set last. A failure leaves it private, and running
video-publish again finishes it. A re-run updates the same video; after a
re-render it refuses until you pass `newUpload=true` (a new video; the old one
is made private once the new one is up, never deleted, and the new one takes its
privacy: tell the user). A skipped thumbnail means the channel isn't verified.
`swamp data get youtube <take>` has the video id and URL.

## Staging it for ops

When the team publishes from ops, stage the take instead of running
video-publish: it goes to a Cloud Storage bucket as a new version, and the ops
workflow checks it, waits for approval and publishes it. Staging is
outward-facing too: run it only when the user asks, after they've read
`youtube.txt`.

```bash
swamp workflow run @swamp/video/video-stage \
  --input recordingPath=<path> --input bucket=<bucket>   # slug, tags, playlistId
```

It needs the user's own Google credentials: if it says there are none, point
them at the README's "Staging for ops" setup
(`gcloud auth
application-default login`, and Object Creator/Viewer on the
bucket). Never ask for a key in chat. The slug defaults to the take name;
staging again with the same slug updates the same YouTube video, and a
re-rendered video becomes a new video with the old one made private. Tell the
user the version and `gs://` address it prints, which
`swamp data get video-stage <slug>` also has; that's what they hand to the ops
workflow.

## Things to check before saying it's done

- A `pixelating ...` warning for every credential the user expects hidden. If
  something sensitive shows that OCR missed, cut that range.
- `allow` on the screen analysis for text that looks secret but isn't.
- Hand-written forced speeds survive re-imports only while the wait stays `>>`.
