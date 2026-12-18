import { assertEquals } from "@std/assert";
import { identifier } from "./zodEmitter.ts";

Deno.test("identifier turns dotted and hyphenated schema names into consts", () => {
  assertEquals(identifier("VirtualMachine"), "VirtualMachine");
  assertEquals(identifier("LiftrBase.OfferDetails"), "LiftrBaseOfferDetails");
  assertEquals(
    identifier("Microsoft.Common.Context"),
    "MicrosoftCommonContext",
  );
  assertEquals(identifier("error-detail"), "ErrorDetail");
  assertEquals(identifier("2fa.Settings"), "Schema2faSettings");
});

Deno.test("a schema named like a JavaScript global doesn't shadow it", () => {
  assertEquals(identifier("Function"), "FunctionSchema");
  assertEquals(identifier("Object"), "ObjectSchema");
  assertEquals(identifier("FunctionProperties"), "FunctionProperties");
});
