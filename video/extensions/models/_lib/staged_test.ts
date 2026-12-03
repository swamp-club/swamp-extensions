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

import {
  assertEquals,
  assertRejects,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  checkSlug,
  checkVersion,
  nextVersion,
  sha256File,
  slugFromTake,
  verifyStaged,
  versionsIn,
} from "./staged.ts";
import { FakeGcs } from "./gcs/fake.ts";
import { GcsClient } from "./gcs/client.ts";
import { fakeBytes, putVersion } from "./staged_fake.ts";

const BUCKET = "staging";
const V = "2026.12.03.1";

async function withGcs(fn: (fake: FakeGcs, gcs: GcsClient) => Promise<void>) {
  const fake = new FakeGcs().start();
  try {
    const gcs = new GcsClient(
      { endpoint: fake.base, signal: new AbortController().signal },
      () => Promise.resolve(fake.accessToken),
    );
    await fn(fake, gcs);
  } finally {
    await fake.stop();
  }
}

Deno.test("slugs: a take name becomes [a-z0-9-]; anything else is refused", () => {
  assertEquals(slugFromTake("my_demo"), "my-demo");
  assertEquals(slugFromTake("demo--take_2"), "demo-take-2");
  assertEquals(slugFromTake("_"), "video");
  assertEquals(checkSlug("intro-2"), "intro-2");
  for (const bad of ["My-Demo", "a_b", "-a", "a-", "a--b", "a/b", "..", ""]) {
    assertThrows(() => checkSlug(bad), Error, "[a-z0-9-]");
  }
  assertThrows(() => checkSlug("a".repeat(101)), Error, "at most 100");
});

Deno.test("versions: YYYY.MM.DD.N in UTC, one past the day's highest, half-written ones counted", () => {
  const at = new Date("2026-12-03T23:30:00-08:00"); // already the 4th in UTC
  assertEquals(nextVersion([], at), "2026.12.04.1");
  assertEquals(
    nextVersion(["2026.12.04.1", "2026.12.04.3", "2026.12.03.9", "junk"], at),
    "2026.12.04.4",
  );
  assertEquals(
    versionsIn(
      [
        "videos/demo/2026.12.03.1/",
        "videos/demo/notes/",
        "videos/demo/2026.12.03.2/",
      ],
      "demo",
    ),
    ["2026.12.03.1", "2026.12.03.2"],
  );
  assertEquals(checkVersion(V), V);
  for (const bad of ["2026.12.3.1", "2026.12.03.0", "2026.12.03", "../x"]) {
    assertThrows(() => checkVersion(bad), Error, "YYYY.MM.DD.N");
  }
});

Deno.test("verifyStaged: a good version checks out and can be written to a directory", async () => {
  await withGcs(async (fake, gcs) => {
    const video = fakeBytes(100 * 1024, 5);
    const { manifestSha256 } = putVersion(fake, BUCKET, "demo", V, { video });
    const dir = await Deno.makeTempDir();
    try {
      const got = await verifyStaged(gcs, BUCKET, "demo", V, dir);
      assertEquals(got.manifestSha256, manifestSha256);
      assertEquals(got.manifest.title, "A demo");
      assertEquals(await Deno.readFile(got.paths.video!), video);
      assertEquals(
        await sha256File(got.paths.captions!),
        got.manifest.files.find((f) => f.role === "captions")!.sha256,
      );
      // without a directory it streams and writes nothing
      assertEquals((await verifyStaged(gcs, BUCKET, "demo", V)).paths, {});
    } finally {
      await Deno.remove(dir, { recursive: true });
    }
  });
});

Deno.test("verifyStaged: refuses what isn't exactly what the manifest says", async () => {
  await withGcs(async (fake, gcs) => {
    const check = async (
      slug: string,
      setup: () => void,
      message: string,
    ) => {
      setup();
      await assertRejects(
        () => verifyStaged(gcs, BUCKET, slug, V),
        Error,
        message,
      );
    };
    await check("none", () => {}, "is not staged: it has no manifest.json");
    await check("halfway", () => {
      fake.put(BUCKET, `videos/halfway/${V}/video.mp4`, "x");
    }, "is not staged");
    await check("notjson", () => {
      fake.put(BUCKET, `videos/notjson/${V}/manifest.json`, "{");
    }, "is not JSON");
    await check("shape", () => {
      putVersion(fake, BUCKET, "shape", V, {
        edit: (m) => {
          (m as unknown as Record<string, unknown>).schemaVersion = 2;
        },
      });
    }, "doesn't match the manifest schema");
    await check("hash", () => {
      putVersion(fake, BUCKET, "hash", V);
      const bytes = fake.get(BUCKET, `videos/hash/${V}/video.mp4`)!;
      bytes[0] ^= 1;
    }, "doesn't match the manifest's SHA-256");
    await check("size", () => {
      putVersion(fake, BUCKET, "size", V);
      fake.put(BUCKET, `videos/size/${V}/captions.srt`, "short");
    }, "the manifest says");
    await check("larger", () => {
      putVersion(fake, BUCKET, "larger", V);
      fake.put(BUCKET, `videos/larger/${V}/video.mp4`, fakeBytes(900 * 1024));
    }, "larger than the");
    await check("escape", () => {
      putVersion(fake, BUCKET, "escape", V, {
        edit: (m) => {
          m.files[1].name = "../../other/captions.srt";
        },
      });
    }, "isn't a plain file name");
    await check("moved", () => {
      putVersion(fake, BUCKET, "moved", V, {
        edit: (m) => {
          m.slug = "other";
        },
      });
    }, "its slug is other");
    await check("twovideos", () => {
      putVersion(fake, BUCKET, "twovideos", V, {
        edit: (m) => {
          m.files[1].role = "video";
        },
      });
    }, "lists 2 videos");
    await check("gone", () => {
      putVersion(fake, BUCKET, "gone", V);
      fake.objects.delete(`${BUCKET}/videos/gone/${V}/thumbnail.jpg`);
    }, "is in the manifest but missing");
  });
});
