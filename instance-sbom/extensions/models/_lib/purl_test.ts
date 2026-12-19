import { assertEquals } from "jsr:@std/assert@1.0.19";
import {
  denoCpe,
  denoPurl,
  extensionPurl,
  jsrPurl,
  npmPurl,
  packagePurl,
  swampPurl,
} from "./purl.ts";

Deno.test("npmPurl: scoped names percent-encode the @", () => {
  assertEquals(
    npmPurl("@types/react", "19.3.3"),
    "pkg:npm/%40types/react@19.3.3",
  );
  assertEquals(npmPurl("lodash", "4.17.21"), "pkg:npm/lodash@4.17.21");
  assertEquals(npmPurl("x", "1.0.0+build"), "pkg:npm/x@1.0.0%2Bbuild");
});

Deno.test("jsrPurl: purl-spec has no jsr type, so the generic form", () => {
  assertEquals(jsrPurl("@std/path", "1.1.4"), "pkg:generic/jsr/std/path@1.1.4");
  assertEquals(
    packagePurl("jsr", "@std/path", "1.1.4"),
    "pkg:generic/jsr/std/path@1.1.4",
  );
  assertEquals(
    jsrPurl("@a/b", "1.0.0-rc.1+x"),
    "pkg:generic/jsr/a/b@1.0.0-rc.1%2Bx",
  );
  assertEquals(packagePurl("pypi", "x", "1"), null);
});

Deno.test("extensionPurl and swampPurl", () => {
  assertEquals(
    extensionPurl("@swamp/serve-hub", "2026.11.29.2"),
    "pkg:generic/swamp/swamp/serve-hub@2026.11.29.2",
  );
  assertEquals(
    swampPurl("20261218.014708.0"),
    "pkg:generic/swamp-club/swamp@20261218.014708.0",
  );
});

Deno.test("denoPurl: the GitHub tag, with its v", () => {
  assertEquals(denoPurl("2.9.9"), "pkg:github/denoland/deno@v2.9.9");
  assertEquals(
    denoPurl("2.9.9+abc"),
    "pkg:github/denoland/deno@v2.9.9%2Babc",
  );
});

Deno.test("denoCpe: the version without a v, CPE-quoted", () => {
  assertEquals(denoCpe("2.9.9"), "cpe:2.3:a:deno:deno:2.9.9:*:*:*:*:*:*:*");
  assertEquals(
    denoCpe("2.9.9+abc"),
    "cpe:2.3:a:deno:deno:2.9.9\\+abc:*:*:*:*:*:*:*",
  );
});
