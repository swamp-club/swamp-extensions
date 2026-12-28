// Generates the `_lib/` files of the exe.dev package. The sources live in
// runtime/ as real modules (so codegen checks, lints and tests them); this
// copies them under a header.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

export const LIB_FILES = [
  "exe_dev.ts",
  "vm.ts",
  "files.ts",
  "share.ts",
  "integration.ts",
  "keys.ts",
  "domain.ts",
  "backup.ts",
];

/** Generates one shared file that the exe.dev models import. */
export function generateExeDevLibFile(name: string): string {
  const source = Deno.readTextFileSync(
    new URL(`./runtime/${name}`, import.meta.url),
  )
    // Drop the source file's own header comment; the generated banner below
    // replaces it.
    .replace(/^(\/\/.*\n)+\n/, "");
  return `${generateCopyrightHeader()}

// Auto-generated shared helper for exe.dev extension models.
// Do not edit manually. Re-generate with: deno task generate:exe-dev

${source}`;
}
