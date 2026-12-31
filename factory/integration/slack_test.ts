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
import { assert, assertEquals } from "@std/assert";
import { filesInReadme, me, Repo } from "./harness.ts";
import { Slack } from "./process/slack.ts";

const ITEM = "acme-1";
const LEDGER = `${ITEM}-approval`;
const TITLE = "Fix *it* <!channel> <https://evil.example|here> & @here";

/** An item whose plan waits for one approval, and the README's Slack output. */
async function asking(
  test: (repo: Repo, slack: Slack, subject: string) => Promise<void>,
  { channel, title = TITLE }: { channel?: string; title?: string } = {},
): Promise<void> {
  const slack = new Slack();
  try {
    await Repo.with(async (repo) => {
      await repo.create("@swamp/factory/item", ITEM);
      await repo.create("@swamp/factory/approval", LEDGER);
      await repo.run(ITEM, "open", { title });
      await repo.run(LEDGER, "open", {
        settings: {
          signIn: "not_checked",
          people: { me: [await me(repo, ITEM)] },
          approvals: { plan: { owner: { from: ["me"] } } },
        },
      });
      await slack.connect(repo, channel);
      await slack.outputs(repo, ITEM);
      assertEquals(slack.asked, [], "nothing is asked yet");
      const subject = await repo.advance(ITEM, "plan", "v1");
      await repo.run(LEDGER, "ask", { subject });
      await test(repo, slack, subject);
    }, await filesInReadme());
  } finally {
    await slack.close();
  }
}
/** Waits until Slack may be asked again, a minute after it said no. */
async function untilDue(repo: Repo): Promise<void> {
  const { until } = await repo.data("slack", "paused-main");
  const { nextAt } = await note(repo);
  const due = [until, nextAt].map((time) => Date.parse(String(time)));
  const wait = Math.max(...due) + 50 - Date.now();
  await new Promise((go) => setTimeout(go, Math.max(0, wait)));
}
const note = (repo: Repo) =>
  repo.summary(ITEM, "outputs", "out_approval_owner");

Deno.test("the README's Slack message asks for an approval, and loses its button once it is given", async () => {
  await asking(async (repo, slack, subject) => {
    await slack.outputs(repo, ITEM);
    assertEquals(slack.messages.length, 1);
    const [message] = slack.messages;
    // Slack reads markup in `text` and in mrkdwn, and nothing else.
    assertEquals(message.text, "An approval is asked for");
    // It also shows a line break in plain_text as a space.
    const lines = () =>
      message.blocks.flatMap(({ text }) => text ? [text] : []);
    assertEquals(
      lines(),
      [TITLE, subject, "owner: waiting"].map((text) => ({
        ...{ type: "plain_text", emoji: false, text },
      })),
    );
    assert(!JSON.stringify(message.blocks).includes("mrkdwn"));
    assertEquals(slack.button(), `owner ${subject}`);

    // A new version asks again in the same message.
    const next = await repo.advance(ITEM, "plan", "v2");
    await repo.run(LEDGER, "ask", { subject: next });
    await slack.outputs(repo, ITEM);
    assertEquals([slack.messages.length, slack.button()], [1, `owner ${next}`]);

    await repo.run(LEDGER, "answer", {
      ...{ subject: next, approval: "owner", answer: "approved" },
    });
    await slack.outputs(repo, ITEM);
    assertEquals(slack.button(), undefined);
    assertEquals(lines().at(-1)?.text, "owner: approved");
    assertEquals((await note(repo)).state, "delivered");
    await repo.sh(`! grep -rl -- '${Slack.TOKEN}' .`);
  });
});

Deno.test("what Slack refuses with 200 is not noted as delivered", async () => {
  await asking(async (repo, slack) => {
    await slack.outputs(repo, ITEM);
    const { state, reason } = await note(repo);
    assertEquals([state, reason], [
      "stuck",
      "create: status 200, taken as 400, channel_not_found",
    ]);
  }, { channel: "C2" });
  await asking(async (repo, slack, subject) => {
    await slack.outputs(repo, ITEM);
    assertEquals((await note(repo)).state, "delivered");

    // Somebody deleted it, so the question is asked in another one.
    slack.messages.length = 0;
    await repo.run(LEDGER, "answer", {
      ...{ subject, approval: "owner", answer: "rejected" },
    });
    await slack.outputs(repo, ITEM);
    assertEquals(slack.asked.slice(-2), ["chat.update", "chat.postMessage"]);
    assertEquals([slack.messages.length, slack.button()], [1, undefined]);

    // It comes later. Until then the message says what it said before.
    const next = await repo.advance(ITEM, "plan", "v2");
    await repo.run(LEDGER, "ask", { subject: next });
    slack.errors.push("ratelimited");
    await slack.outputs(repo, ITEM);
    const { state, reason } = await note(repo);
    assertEquals([state, reason, slack.button()], [
      ...["behind", "update: status 200, taken as 429, ratelimited"],
      undefined,
    ]);
    await untilDue(repo);
    await slack.outputs(repo, ITEM);
    assertEquals([(await note(repo)).state, slack.button()], [
      "delivered",
      `owner ${next}`,
    ]);
  });
});

Deno.test("an item with a blank title is asked about too, since Slack takes no empty text", () =>
  asking(async (repo, slack, subject) => {
    await slack.outputs(repo, ITEM);
    const { state, reason } = await note(repo);
    assertEquals(state, "delivered", String(reason));
    assertEquals(slack.messages[0].blocks[0].text?.text, "(no title)");
    assertEquals(slack.button(), `owner ${subject}`);
  }, { title: " " }));
