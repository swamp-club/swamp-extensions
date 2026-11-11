import { assert, assertEquals, assertFalse } from "jsr:@std/assert@1.0.19";
import { parse } from "jsr:@std/yaml@1.0.10";
import {
  SWAMPIFY_LIMITS,
  SwampifyOfferOptionSchema,
} from "../contract/swampify.ts";
import {
  CANDIDATES_READ,
  swampifyVerdictJsonSchema,
  SwampifyVerdictSchema,
} from "./verdict.ts";

const WORKFLOW = new URL(
  "../../../workflows/swampify_understand.yaml",
  import.meta.url,
);

interface Step {
  name: string;
  forEach: { item: string; in: string };
  concurrency: number;
  task: {
    type: string;
    methodName: string;
    inputs: Record<string, unknown>;
  };
}

async function readingStep(): Promise<Step> {
  const workflow = parse(await Deno.readTextFile(WORKFLOW)) as {
    name: string;
    jobs: { steps: Step[] }[];
  };
  assertEquals(workflow.name, "@swamp/agent-sessions/swampify-understand");
  return workflow.jobs[0].steps[0];
}

Deno.test("reading workflow: its outputSchema is the verdict schema", async () => {
  const step = await readingStep();
  assertEquals(step.task.inputs.outputSchema, swampifyVerdictJsonSchema());
});

Deno.test("reading workflow: one read-only run per reading, leaving no session", async () => {
  const step = await readingStep();
  assertEquals(step.forEach, { item: "reading", in: "${{ inputs.readings }}" });
  // Readers share one behavior, which swamp locks per method run.
  assertEquals(step.concurrency, 1);
  assertEquals(step.task.type, "model_method");
  assertEquals(step.task.methodName, "run");
  // @swamp/agent-runner's run arguments (2026.11.11.1 adds outputSchema and
  // persistSession); a name it does not take would fail the run.
  assertEquals(Object.keys(step.task.inputs).sort(), [
    "additionalDirs",
    "model",
    "outputSchema",
    "persistSession",
    "prompt",
    "providerConfig",
    "readOnly",
  ]);
  assertEquals(step.task.inputs.readOnly, true);
  assertEquals(step.task.inputs.persistSession, false);
  assertEquals(step.task.inputs.providerConfig, {
    claude: { allowedTools: ["Read", "Grep", "Glob"] },
  });
});

const chore = {
  candidateId: "a".repeat(32),
  isChore: true,
  lowValue: false,
  mergeInto: null,
  name: "n".repeat(SWAMPIFY_LIMITS.labelLength),
  why: "w".repeat(SWAMPIFY_LIMITS.whyLength),
  becomes: "workflow",
  registryType: "@swamp/git",
  outline: Array.from(
    { length: SWAMPIFY_LIMITS.steps },
    () => "s".repeat(SWAMPIFY_LIMITS.stepLength),
  ),
  confidence: "high",
  sessionsRead: 3,
} as const;

Deno.test("verdict: a chore at every bound becomes an offer option the contract takes", () => {
  const verdict = SwampifyVerdictSchema.parse(chore);
  const option = SwampifyOfferOptionSchema.safeParse({
    id: "0".repeat(16),
    name: verdict.name,
    why: verdict.why,
    becomes: verdict.becomes,
    registryType: verdict.registryType,
    outline: verdict.outline,
    candidateIds: [verdict.candidateId],
  });
  assert(option.success, JSON.stringify(option.error?.issues));
});

Deno.test("verdict: one past a bound, an extra field or a fourth session is refused", () => {
  const over = (patch: Record<string, unknown>) =>
    SwampifyVerdictSchema.safeParse({ ...chore, ...patch }).success;
  assertFalse(over({ name: "n".repeat(SWAMPIFY_LIMITS.labelLength + 1) }));
  assertFalse(over({ why: "w".repeat(SWAMPIFY_LIMITS.whyLength + 1) }));
  assertFalse(over({ outline: [] }));
  assertFalse(over({ sessionsRead: 4 }));
  assertFalse(over({ excerpt: "quoted text" }));
  assert(
    over({
      isChore: false,
      name: null,
      why: null,
      becomes: null,
      outline: null,
      registryType: null,
    }),
  );
});

Deno.test("verdict: every field is required, as codex's strict output needs", () => {
  const schema = swampifyVerdictJsonSchema() as {
    required: string[];
    properties: Record<string, unknown>;
    additionalProperties: boolean;
  };
  assertEquals(
    [...schema.required].sort(),
    Object.keys(schema.properties).sort(),
  );
  assertEquals(schema.additionalProperties, false);
  assert(CANDIDATES_READ <= SWAMPIFY_LIMITS.candidates);
});
