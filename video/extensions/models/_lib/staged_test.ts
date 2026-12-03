// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import {
  checkManifest,
  checkSlug,
  checkVersion,
  type Manifest,
  ManifestSchema,
  parseUploadUrls,
  slugFromTake,
  type UploadUrls,
  versionPrefix,
  versionUri,
} from "./staged.ts";

const V = "2026.12.03.1";
const FIXTURE = new URL("../../../testdata/staged-contract/", import.meta.url);
const BEFORE_EXPIRY = new Date("2026-12-03T22:00:00Z");

function fixtureText(name: string): string {
  return Deno.readTextFileSync(new URL(name, FIXTURE));
}

function urlSet(): UploadUrls {
  return JSON.parse(fixtureText("upload-urls.json"));
}

function refuses(set: unknown, message: string, now = BEFORE_EXPIRY) {
  const text = JSON.stringify(set);
  const err = assertThrows(() => parseUploadUrls(text, now), Error, message);
  // A URL is a credential: no message may quote one.
  assertEquals((err as Error).message.includes("X-Goog-Signature"), false);
  assertEquals((err as Error).message.includes("https://"), false);
}

Deno.test("slugs and versions: [a-z0-9-] and YYYY.MM.DD.N; the layout has no videos/ prefix", () => {
  assertEquals(slugFromTake("my_demo"), "my-demo");
  assertEquals(slugFromTake("_"), "video");
  assertEquals(checkSlug("intro-2"), "intro-2");
  for (const bad of ["My-Demo", "a_b", "-a", "a-", "a--b", "a/b", "..", ""]) {
    assertThrows(() => checkSlug(bad), Error, "[a-z0-9-]");
  }
  assertThrows(() => checkSlug("a".repeat(101)), Error, "at most 100");
  assertEquals(checkVersion(V), V);
  for (const bad of ["2026.12.3.1", "2026.12.03.0", "2026.12.03", "../x"]) {
    assertThrows(() => checkVersion(bad), Error, "YYYY.MM.DD.N");
  }
  assertEquals(versionPrefix("demo", V), `demo/${V}/`);
  assertEquals(
    versionUri("swamp-youtube", "demo", V),
    `gs://swamp-youtube/demo/${V}/`,
  );
});

Deno.test("the shared fixture: ops' URL set and manifest are what this side reads and writes", () => {
  const set = parseUploadUrls(fixtureText("upload-urls.json"), BEFORE_EXPIRY);
  assertEquals(set.slug, "intro-to-swamp");
  assertEquals(set.files.map((f) => f.role), [
    "video",
    "captions",
    "transcript",
    "thumbnail",
    "edit",
    "manifest",
  ]);
  const manifest = ManifestSchema.parse(
    JSON.parse(fixtureText("manifest.json")),
  );
  checkManifest(manifest);
  assertEquals(manifest.files.some((f) => f.name === "manifest.json"), false);
  // What stage writes is byte-for-byte this form.
  assertEquals(
    JSON.stringify(manifest, null, 2) + "\n",
    fixtureText("manifest.json"),
  );
});

Deno.test("parseUploadUrls: takes swamp data get --json output too", () => {
  const envelope = JSON.stringify({
    name: "uploadUrls-intro-to-swamp",
    content: urlSet(),
  });
  assertEquals(parseUploadUrls(envelope, BEFORE_EXPIRY).version, V);
});

Deno.test("parseUploadUrls: refuses a set that isn't exactly the contract, without quoting a URL", () => {
  assertThrows(() => parseUploadUrls("{", BEFORE_EXPIRY), Error, "not JSON");
  refuses({ slug: "x" }, "isn't an upload URL set");
  refuses({ ...urlSet(), slug: "Bad_Slug" }, "[a-z0-9-]");
  refuses({ ...urlSet(), version: "2026.12.3" }, "YYYY.MM.DD.N");
  const edit = (fn: (s: UploadUrls) => void) => {
    const s = urlSet();
    fn(s);
    return s;
  };
  refuses(edit((s) => s.files.splice(2, 1)), "0 transcript URLs");
  refuses(edit((s) => s.files.push(s.files[0])), "2 video URLs");
  refuses(
    edit((s) => s.files[1].name = "subs.srt"),
    "its captions is subs.srt",
  );
  refuses(edit((s) => s.files.reverse()), "manifest.json isn't last");
  refuses(
    edit((s) => s.files[0].url = s.files[0].url.replace("https:", "http:")),
    "the video.mp4 URL isn't storage.googleapis.com over https",
  );
  refuses(
    edit((s) => s.files[0].url = s.files[1].url),
    "the video.mp4 URL isn't for swamp-youtube/intro-to-swamp/2026.12.03.1/video.mp4",
  );
  refuses(
    edit((s) =>
      s.files[0].url = s.files[0].url.replace(
        "storage.googleapis.com",
        "evil.example",
      )
    ),
    "the video.mp4 URL isn't storage.googleapis.com over https",
  );
  refuses(
    edit((s) => s.bucket = "other-bucket"),
    "the video.mp4 URL isn't for other-bucket/intro-to-swamp/2026.12.03.1/video.mp4",
  );
  refuses(
    edit((s) => s.files[0].headers["content-type"] = "video/webm"),
    "isn't signed for video/mp4",
  );
  refuses(
    edit((s) => delete s.files[3].headers["x-goog-if-generation-match"]),
    "the thumbnail.jpg URL isn't create-only",
  );
  refuses(
    edit((s) => s.files[4].headers["x-goog-resumable"] = "no"),
    "doesn't start a resumable upload",
  );
  refuses(edit((s) => s.expiresAt = "soon"), "isn't a time");
  refuses(
    urlSet(),
    "expired at 2026-12-03T23:00:00.000Z: ask ops for new ones",
    new Date("2026-12-03T23:00:00Z"),
  );
});

Deno.test("checkManifest: one video, at most one of each other role, under its fixed name", () => {
  const good = ManifestSchema.parse(JSON.parse(fixtureText("manifest.json")));
  const bad = (fn: (m: Manifest) => void, message: string) => {
    const m: Manifest = structuredClone(good);
    fn(m);
    assertThrows(() => checkManifest(m), Error, message);
  };
  bad((m) => m.files.shift(), "lists 0 videos");
  bad((m) => m.files[1].role = "video", "lists 2 videos");
  bad((m) => m.files.push({ ...m.files[1] }), "lists 2 captions files");
  bad((m) => m.files[2].name = "thumb.jpg", "its thumbnail is thumb.jpg");
  bad((m) => m.slug = "../x", "[a-z0-9-]");
});
