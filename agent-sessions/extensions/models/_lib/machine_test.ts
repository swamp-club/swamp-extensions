import {
  assertEquals,
  assertMatch,
  assertNotEquals,
} from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import { type EnvReader, installId, machineKey } from "./machine.ts";

// An env object stands in for Deno.env, so no test touches the process env.
function env(vars: Record<string, string>): EnvReader {
  return { get: (k) => vars[k] };
}

async function withDir(fn: (dir: string) => Promise<void>) {
  const dir = await Deno.makeTempDir();
  try {
    await fn(dir);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

async function writeIdentity(dir: string, content: string) {
  await Deno.mkdir(dir, { recursive: true });
  await Deno.writeTextFile(join(dir, "identity.json"), content);
}

const ID = '{"userId":"259a617d-0000-4000-8000-000000000000"}';

Deno.test("installId: looks where swamp does, in swamp's order", async () => {
  await withDir(async (root) => {
    const place = (name: string) =>
      writeIdentity(
        join(root, name),
        JSON.stringify({ userId: name }),
      );
    await place("config");
    await place("swamp-home/config");
    await place("xdg/swamp");
    await place("home/.config/swamp");
    const all = {
      SWAMP_CONFIG_DIR: join(root, "config"),
      SWAMP_HOME: join(root, "swamp-home"),
      XDG_CONFIG_HOME: join(root, "xdg"),
      HOME: join(root, "home"),
    };
    assertEquals(await installId(env(all)), "config");
    const { SWAMP_CONFIG_DIR: _a, ...noConfig } = all;
    assertEquals(await installId(env(noConfig)), "swamp-home/config");
    const { SWAMP_HOME: _b, ...noHome } = noConfig;
    assertEquals(await installId(env(noHome)), "xdg/swamp");
    const { XDG_CONFIG_HOME: _c, ...homeOnly } = noHome;
    assertEquals(await installId(env(homeOnly)), "home/.config/swamp");
    assertEquals(
      await installId(env({ USERPROFILE: join(root, "home") })),
      "home/.config/swamp",
    );
  });
});

Deno.test("installId: missing, malformed or without a userId is undefined, and nothing is created", async () => {
  await withDir(async (root) => {
    const dir = join(root, "swamp");
    assertEquals(await installId(env({ SWAMP_CONFIG_DIR: dir })), undefined);
    assertEquals(await installId(env({})), undefined);
    for (const content of ["{not json", "null", '{"userId":42}', "{}"]) {
      await writeIdentity(dir, content);
      assertEquals(
        await installId(env({ SWAMP_CONFIG_DIR: dir })),
        undefined,
        content,
      );
    }
    await Deno.remove(join(dir, "identity.json"));
    await installId(env({ SWAMP_CONFIG_DIR: dir }));
    assertEquals([...Deno.readDirSync(dir)], [], "never creates identity.json");
    await writeIdentity(dir, ID);
    assertEquals(
      await installId(env({ SWAMP_CONFIG_DIR: dir })),
      "259a617d-0000-4000-8000-000000000000",
    );
  });
});

Deno.test("machineKey: 16 hex characters, stable, and changed by the id or a root", async () => {
  const host = () => "laptop";
  const key = await machineKey("id-1", "/p", "/c", host);
  assertMatch(key, /^[0-9a-f]{16}$/);
  assertEquals(await machineKey("id-1", "/p", "/c", host), key);
  assertNotEquals(await machineKey("id-2", "/p", "/c", host), key);
  assertNotEquals(await machineKey("id-1", "/q", "/c", host), key);
  assertNotEquals(await machineKey("id-1", "/p", undefined, host), key);
  // One folder spelled two ways is one key.
  assertEquals(await machineKey("id-1", "/p/", "/x/../c", host), key);
  // With an install id the hostname plays no part.
  assertEquals(await machineKey("id-1", "/p", "/c", () => "renamed"), key);
});

Deno.test("machineKey: without an install id, the hostname tells machines apart", async () => {
  const a = await machineKey(undefined, "/p", undefined, () => "a");
  const b = await machineKey(undefined, "/p", undefined, () => "b");
  assertNotEquals(a, b);
  assertNotEquals(
    await machineKey(undefined, "/p", undefined, () => undefined),
    a,
  );
  // An install id equal to a host name never collides with that host.
  assertNotEquals(await machineKey("a", "/p", undefined, () => "x"), a);
});
