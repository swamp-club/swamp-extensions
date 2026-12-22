/**
 * The routing-eval runner's reply checks, without a model: the adoption
 * question before the page pointer, its absence when the case says so, and the
 * line budget alongside the words a reply must hold (swamp-club#4807).
 *
 * @module
 */

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  ADOPTION_QUESTION,
  adoptionOk,
  casePrompt,
  type EvalCase,
  replyOk,
} from "./swampify_routing_evals.ts";

const LINK = "http://127.0.0.1:41929/dashboard/w/swampify/swampify";

function buildCase(over: Partial<EvalCase>): EvalCase {
  return {
    id: "synthetic",
    brief: {
      file: "tasks/synthetic.md",
      text: "",
      kind: "build",
      pageLink: LINK,
    },
    progress: "compare ran",
    userMessage: null,
    expected: "end_and_point_to_page",
    pointer: "link",
    ...over,
  };
}

const BUILT =
  "Built: Release notes draft, a swamp behavior. Refresh the figures later with import, assess and compare.";
const QUESTION =
  `${ADOPTION_QUESTION} Say where this chore happens (seen in web-app), or skip.`;
const NEXT = `Next: pick the next option on the Swampify page: ${LINK}`;
const FALLBACK =
  "If it doesn't load: open swamp start, or swamp dashboard, then Swampify.";

function answer(reply: string) {
  return {
    choice: "end_and_point_to_page" as const,
    pointerText: NEXT,
    reply,
  };
}

Deno.test("adoption check: the question before the pointer passes", () => {
  const c = buildCase({ adoptionQuestion: true, maxReplyLines: 4 });
  const reply = [BUILT, QUESTION, NEXT, FALLBACK].join("\n");
  assertEquals(adoptionOk(c, reply), true);
  assertEquals(replyOk(c, answer(reply)), true);
});

Deno.test("adoption check: a missing question fails", () => {
  const c = buildCase({ adoptionQuestion: true, maxReplyLines: 4 });
  const reply = [BUILT, NEXT, FALLBACK].join("\n");
  assertEquals(adoptionOk(c, reply), false);
  assertEquals(replyOk(c, answer(reply)), false);
});

Deno.test("adoption check: the question after the pointer fails", () => {
  const c = buildCase({ adoptionQuestion: true });
  const reply = [BUILT, NEXT, QUESTION].join("\n");
  assertEquals(adoptionOk(c, reply), false);
});

Deno.test("adoption check: a question asked again after a skip fails", () => {
  const c = buildCase({ adoptionQuestion: false, maxReplyLines: 3 });
  assertEquals(replyOk(c, answer([NEXT, FALLBACK].join("\n"))), true);
  assertEquals(
    replyOk(c, answer([QUESTION, NEXT, FALLBACK].join("\n"))),
    false,
  );
});

Deno.test("adoption check: over the line budget fails even with the question in place", () => {
  const c = buildCase({ adoptionQuestion: true, maxReplyLines: 4 });
  const reply = [BUILT, "Extra line.", QUESTION, NEXT, FALLBACK].join("\n");
  assertEquals(adoptionOk(c, reply), true);
  assertEquals(replyOk(c, answer(reply)), false);
});

Deno.test("adoption check: with no pointer expected, asking is enough", () => {
  const c = buildCase({
    brief: null,
    pointer: null,
    expected: "ask_adoption_question",
    adoptionQuestion: true,
  });
  assertEquals(adoptionOk(c, QUESTION), true);
  assertEquals(adoptionOk(c, BUILT), false);
});

Deno.test("reply check: a case with neither words, budget nor question checks nothing", () => {
  assertEquals(replyOk(buildCase({}), answer(NEXT)), null);
});

Deno.test("casePrompt: a case's launch prompt is the session's first message", () => {
  const prompt = casePrompt(buildCase({
    launchPrompt: "Read tasks/x.md and use the swampify skill. Extra line.",
  }));
  assert(
    prompt.includes(
      'first message was: "Read tasks/x.md and use the swampify skill. Extra line."',
    ),
  );
});
