// Generated from agent-runner/extensions/models/_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

import { z } from "npm:zod@4.6.7";
import { ClaudeConfigSchema } from "./providers/claude.ts";
import { CodexConfigSchema } from "./providers/codex.ts";
import { isObject } from "./usage.ts";

/**
 * One key for each provider. A runner may have both, so that it can be switched
 * to the other one, whose settings then count.
 */
const ProviderConfigSchema = z.object({
  claude: ClaudeConfigSchema,
  codex: CodexConfigSchema,
});

function unknownIn(
  value: Record<string, unknown>,
  schema: z.ZodObject,
  path: readonly string[],
): string[][] {
  return Object.entries(value).flatMap(([key, inner]) => {
    const here = [...path, key];
    if (!Object.hasOwn(schema.shape, key)) return [here];
    const field = schema.shape[key];
    const known = field instanceof z.ZodOptional ? field.unwrap() : field;
    if (!(known instanceof z.ZodObject)) return [];
    return isObject(inner) ? unknownIn(inner, known, here) : [here];
  });
}

/** The keys that no provider reads, each as the path to it. */
export function unknownKeys(
  providerConfig: Record<string, unknown>,
): string[][] {
  return unknownIn(providerConfig, ProviderConfigSchema, []);
}
