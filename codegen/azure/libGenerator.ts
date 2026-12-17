// The shared runtime written into every Azure extension as
// extensions/models/_lib/azure.ts. The source of truth is runtime/azure.ts,
// which is type-checked and tested in place.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

export const AZURE_LIB_PATH = "extensions/models/_lib/azure.ts";

export function generateAzureLibFile(): string {
  const source = Deno.readTextFileSync(
    new URL("./runtime/azure.ts", import.meta.url),
  );
  return `${generateCopyrightHeader()}\n\n${source}`;
}
