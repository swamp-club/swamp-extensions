# @swamp/factory/output-http

Makes one object in another system, such as a chat message or a ticket, show
what your factory wants shown. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the `output@1` slot.

It is configured, not coded: its settings describe the requests in CEL. What to
show is not its business. It asks the item's
[outputs ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md).

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
then its outputs ledger from
[the outputs ledger's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#start),
and a webhook of a Discord channel. Save the settings
[below](#discord-with-a-webhook) as `discord.yaml`. The second command asks for
the webhook's URL:

```sh
swamp vault create local_encryption ops
swamp vault put ops discord-webhook
swamp extension pull @swamp/factory/output-http
swamp behavior run @swamp/factory/output-http open discord --input-file discord.yaml
swamp behavior run discord deliver \
  --input item=acme-42 --input purpose=incident_message
```

The message is in the channel, and the note on the item says `delivered`. In a
factory [workflows](#the-workflows) do this whenever an item changes.

## Methods

Every argument is required.

| Method      | Arguments         | What it does                                                                                                                             |
| ----------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `open`      | none              | Saves the settings it was created with, and sends nothing. Safe to run again with the same ones.                                         |
| `deliver`   | `item`, `purpose` | Makes the object show what the outputs ledger of `item` wants shown for `purpose`, if it does not yet.                                   |
| `reconcile` | `item`, `purpose` | [Compares](#does-it-still-show-that) a delivered object with that, and reports it. Never makes one.                                      |
| `repin`     | `settings`        | Changes the settings, with all of the new ones, and takes the secrets as they are now. For its owner only: it decides where messages go. |

## What it does

`deliver` takes an `item` and a `purpose`, and:

| What it finds                     | What it does                                    |
| --------------------------------- | ----------------------------------------------- |
| the object shows what it should   | nothing                                         |
| it shows something else           | updates it                                      |
| there is none yet                 | creates it, and records its id                  |
| it is gone                        | creates another, and records the new id         |
| the target fails, or says to wait | records that, and it is tried again later       |
| the target refuses                | records that, and a person has to look          |
| an attempt was cut off            | [finds out first](#when-an-attempt-was-cut-off) |

A delivery that failed is a result like any other: the method succeeds, and the
item's note says `behind` or `stuck`. The method fails only when it could not
record the result.

## Settings

| Setting          | Means                                                                                                                                                                                                                                                                            | Without it                      |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `hosts`          | The only hosts it sends to, with the port when it is not the usual one: `chat.example.com:8443`. `open` refuses one that cannot match, and URLs that lead elsewhere, where it can tell without content.                                                                          | Refused                         |
| `secrets`        | [Vault references](#secrets), by name. For URLs and headers only.                                                                                                                                                                                                                | None                            |
| `create`         | The request that makes an object: `method`, `url`, `headers` and `body`.                                                                                                                                                                                                         | Refused                         |
| `update`         | The request that changes it. Its expressions can also read `id`.                                                                                                                                                                                                                 | Refused                         |
| `find`           | A request that looks for an object by its marker, and `found`, which gives its id or null. It is sent before every `create`, so it must be allowed: a refused one stops the first delivery. Use the whole marker in it.                                                          | `whenUnsure` decides            |
| `whenUnsure`     | `resend` or `person`. See [below](#when-an-attempt-was-cut-off).                                                                                                                                                                                                                 | Refused, unless there is `find` |
| `read`           | A GET that looks at an object by its `id`, and `same`, which says whether it shows the content. For [`reconcile`](#does-it-still-show-that).                                                                                                                                     | `reconcile` answers `unknown`   |
| `reconcile`      | `restore: true` puts back, once, what somebody changed.                                                                                                                                                                                                                          | A change is only reported       |
| `id`             | Where a reply to `create` has the object's id.                                                                                                                                                                                                                                   | Refused                         |
| `gone`           | Whether a refused update means that the object is gone. True makes another, so be exact.                                                                                                                                                                                         | Refused                         |
| `replyStatus`    | What a reply of 2xx really means, as a status from 200 to 599, for a target that says 200 when it refuses. See [below](#a-target-that-says-200-and-means-no).                                                                                                                    | A 2xx is done                   |
| `retryAfter`     | Where a 429 says how many seconds to wait, if it has no `Retry-After` header.                                                                                                                                                                                                    | Only the header counts          |
| `reason`         | The target's own word for what went wrong. It is saved.                                                                                                                                                                                                                          | Only the status is noted        |
| `text`           | What is done to every text of the content: `escape`, the characters that get a backslash, as one in the text then does too, and `longest`, where it is cut. In names inside it, all but letters, digits and `_` becomes `_`; of two names that end up the same, the last counts. | Refused                         |
| `timeoutSeconds` | For each request, 10 at most.                                                                                                                                                                                                                                                    | `10`                            |
| `allowHttp`      | Allows `http`, and only to this machine.                                                                                                                                                                                                                                         | Only `https`                    |

`url`, `headers` and `body` are CEL over `content` and `marker`. `id`, `gone`,
`replyStatus`, `retryAfter`, `reason` and `found` are CEL over the reply's
`status`, `headers` and `body`, which is data when the reply is JSON. A `body`
is data too: it is sent as JSON, so no text in it can break out.

There are no defaults for where to send or what counts as gone.

### A target that says 200 and means no

Slack answers most errors with status 200 and `"ok": false`. By HTTP that is a
success, so the message would be noted as delivered. `replyStatus` says which
status to act on instead, for all four requests:

```yaml
replyStatus: |
  body.ok ? 200
    : body.error == "ratelimited" ? 429
    : body.error in ["internal_error", "fatal_error"] ? 500
    : 400
```

- It is only read when the reply says 2xx. What it gives is then handled like a
  reply with that status, and the reason has both:
  `create: status 200, taken as 400, channel_not_found`.
- `gone`, `reason` and the others still read the real `status`, so go by `body`
  there.
- **When it gives no status,** as for a page of HTML, nothing counts as done. An
  update, a `find` or a `read` is tried again. After a `create` a person looks,
  also with `resend` or a `find`: each try could have worked, and would make one
  more.
- For a target that failed, give 500. 502, 503 and 504 count as a gateway's
  answer, so with `whenUnsure: person` a person has to look.
- An older version of this output refuses the setting. Before you go back to
  one, run `repin` without it.

### Text from outside

An incident's title may come from anybody. Every text in the content is cut,
escaped and freed of characters that disguise text, before any expression sees
it. Your settings can't skip that. Write what you do want as markup in the
settings themselves, as `**` is below.

### Discord, with a webhook

```yaml
# discord-webhook
hosts: [discord.com]
secrets:
  webhook: ${{ vault.get(ops, discord-webhook) }}
create:
  method: POST
  url: secrets.webhook + "?wait=true"
  body: |
    {
      "content": "**" + content.title + "**\n" + content.state,
      "allowed_mentions": {"parse": []},
      "flags": 4
    }
update:
  method: PATCH
  url: secrets.webhook + "/messages/" + id
  body: |
    {
      "content": "**" + content.title + "**\n" + content.state,
      "allowed_mentions": {"parse": []},
      "flags": 4
    }
read:
  method: GET
  url: secrets.webhook + "/messages/" + id
  same: body.content == "**" + content.title + "**\n" + content.state
id: body.id
gone: status == 404 && body.code == 10008
retryAfter: body.retry_after
reason: string(body.code) + " " + body.message
whenUnsure: resend
text: { escape: '\*_~`|<>[]()#-@:', longest: 500 }
```

- `allowed_mentions` with an empty `parse` means that nobody is notified,
  whatever a text says. Keep it in `update` as well: Discord goes back to its
  own rules for an edit that lacks it.
- `flags: 4` turns off link previews.
- `gone` is only true for Discord's "unknown message" (10008). A webhook that
  was deleted (10015) and a permission that was taken away (403) end up with a
  person instead.
- To notify people on purpose, name them in the settings:
  `{"parse": [], "roles": ["<role id>"]}`, and write `<@&<role id>>` in
  `content`.

### Discord, with a bot

A bot can look for its own messages, so an attempt that was cut off is settled
without a duplicate or a person. It needs permission to send messages and to
read the channel's history. Put in your channel's id and your bot's user id:

```yaml
# discord-bot
hosts: [discord.com]
secrets:
  bot: ${{ vault.get(ops, discord-bot) }}
create:
  method: POST
  url: '"https://discord.com/api/v10/channels/CHANNEL/messages"'
  headers: { Authorization: '"Bot " + secrets.bot' }
  body: |
    {
      "content": "**" + content.title + "**\n" + content.state + "\n-# " + marker,
      "allowed_mentions": {"parse": []},
      "flags": 4,
      "nonce": marker,
      "enforce_nonce": true
    }
update:
  method: PATCH
  url: '"https://discord.com/api/v10/channels/CHANNEL/messages/" + id'
  headers: { Authorization: '"Bot " + secrets.bot' }
  body: |
    {
      "content": "**" + content.title + "**\n" + content.state + "\n-# " + marker,
      "allowed_mentions": {"parse": []},
      "flags": 4
    }
find:
  method: GET
  url: '"https://discord.com/api/v10/channels/CHANNEL/messages?limit=100"'
  headers: { Authorization: '"Bot " + secrets.bot' }
  found: |
    body.exists(m, m.author.id == "BOT" && m.content.contains(marker))
      ? body.filter(m, m.author.id == "BOT" && m.content.contains(marker))[0].id
      : null
read:
  method: GET
  url: '"https://discord.com/api/v10/channels/CHANNEL/messages/" + id'
  headers: { Authorization: '"Bot " + secrets.bot' }
  same: body.content == "**" + content.title + "**\n" + content.state + "\n-# " + marker
id: body.id
gone: status == 404 && body.code == 10008
retryAfter: body.retry_after
reason: string(body.code) + " " + body.message
text: { escape: '\*_~`|<>[]()#-@:', longest: 500 }
```

The small last line of each message is its marker, which `find` looks for. It
checks the author, since anybody could copy the line.

### Slack, to ask for an approval

People can answer an approval through an app that they linked to `swamp serve`.
The
[approval ledger's README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md#through-an-app-people-linked)
says what such an app has to do. This posts the question, with a button for that
app. Post it with the app's own bot token, since Slack sends a click to the app
that posted the message. The outputs ledger's settings say what to show:

```yaml
# slack-purpose
purposes:
  approval_owner:
    output: { type: "@swamp/factory/output-http", name: slack }
    when: '"approval_plan" in notes'
    content:
      title: item.title
      approval: '"owner"'
      subject: notes.approval_plan.subject
      state: notes.approval_plan.state
```

These are the settings of `slack`. Put in your channel's id. The bot needs the
scope `chat:write` and to be in the channel:

```yaml
# slack
hosts: [slack.com]
secrets:
  bot: ${{ vault.get(ops, slack-bot) }}
create:
  method: POST
  url: '"https://slack.com/api/chat.postMessage"'
  headers: { Authorization: '"Bearer " + secrets.bot' }
  body: |
    {
      "channel": "CHANNEL",
      "text": "An approval is asked for",
      "unfurl_links": false,
      "unfurl_media": false,
      "blocks": [
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.title.trim() == "" ? "(no title)" : content.title}},
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.subject}},
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.approval + ": " + content.state}}
      ] + (content.state == "waiting" ? [
        {"type": "actions", "elements": [
          {"type": "button", "action_id": "factory_answer",
            "text": {"type": "plain_text", "text": "Answer"},
            "value": content.approval + " " + content.subject}]}
      ] : [])
    }
update:
  method: POST
  url: '"https://slack.com/api/chat.update"'
  headers: { Authorization: '"Bearer " + secrets.bot' }
  body: |
    {
      "channel": "CHANNEL",
      "ts": id,
      "text": "An approval is asked for",
      "blocks": [
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.title.trim() == "" ? "(no title)" : content.title}},
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.subject}},
        {"type": "section", "text": {"type": "plain_text", "emoji": false,
          "text": content.approval + ": " + content.state}}
      ] + (content.state == "waiting" ? [
        {"type": "actions", "elements": [
          {"type": "button", "action_id": "factory_answer",
            "text": {"type": "plain_text", "text": "Answer"},
            "value": content.approval + " " + content.subject}]}
      ] : [])
    }
id: body.ts
gone: body.error == "message_not_found"
replyStatus: |
  body.ok ? 200
    : body.error == "ratelimited" ? 429
    : body.error in ["internal_error", "fatal_error"] ? 500
    : 400
reason: body.error
whenUnsure: resend
text: { escape: "", longest: 500 }
```

To have it asked by itself:

1. Put `slack-purpose` in place of the settings in
   [the workflows](#the-workflows), in each `open`, and your items' prefix in
   place of `incident-`.
2. Let your process
   [start `outputs`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#your-process)
   when an item enters a state. That takes the button away once it is decided.
3. Run `outputs` in the stage before the wait, between `ask` and `move`, as
   [the approval ledger's README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md#in-your-process)
   shows. That posts the question.
4. Run `outputs-again` too. When serve ends while a question is being posted,
   the item goes on to wait, and only this workflow finds out whether the
   question has to be posted again. Without it, a question that never reached
   Slack is not posted while the item waits.

- **Text from outside goes into `plain_text` only.** `escape` puts a backslash
  before a character, and Slack's markup does not go by that. So keep `content`
  out of `text` and of `mrkdwn`.
- **Each line is a block of its own.** Slack puts the lines of one `plain_text`
  together.
- **The button says which approval and which version the message is about.** An
  app compares that with what serve has, and shows none of it as true.
- **When it is decided, the update takes the button away.** A new version
  changes the same message, and Slack notifies nobody of a change.
- **`resend` can post the question twice.** Either button leads to the same
  version, so that does no harm.
- There is no `find` and no `read`: both need the right to read the channel.

### A pull request

For a branch that is already at the forge, as
[`workspace-git`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/workspace-git/README.md)
delivers it. The outputs ledger's settings say what to show, and wait for the
push:

```yaml
# pull-request-purpose
purposes:
  pull_request:
    output: { type: "@swamp/factory/output-http", name: forge }
    when: '"delivered" in notes.evidence_commit.kinds'
    content: {
      title: item.title,
      item: item.name,
      head: item.name,
      base: '"main"',
    }
```

`head` is the item's name, which is the branch unless you set another. These are
the settings of `forge` for GitHub. Put in your own `acme` and `shop`. The token
needs to read and write pull requests of that one repository, and nothing else:

```yaml
# pull-request-github
hosts: [api.github.com]
secrets:
  token: ${{ vault.get(ops, forge-token) }}
create:
  method: POST
  url: '"https://api.github.com/repos/acme/shop/pulls"'
  headers: { Authorization: '"Bearer " + secrets.token' }
  body: |
    {
      "title": content.title,
      "head": content.head,
      "base": content.base,
      "body": "Made for `" + content.item + "`.\n\n<!-- " + marker + " -->"
    }
update:
  method: PATCH
  url: '"https://api.github.com/repos/acme/shop/pulls/" + id'
  headers: { Authorization: '"Bearer " + secrets.token' }
  body: '{"title": content.title}'
find:
  method: GET
  url: '"https://api.github.com/repos/acme/shop/pulls?state=all&head=acme:" + content.head'
  headers: { Authorization: '"Bearer " + secrets.token' }
  found: |
    body.exists(p, p.body != null && p.body.contains(marker))
      ? body.filter(p, p.body != null && p.body.contains(marker))[0].number
      : null
read:
  method: GET
  url: '"https://api.github.com/repos/acme/shop/pulls/" + id'
  headers: { Authorization: '"Bearer " + secrets.token' }
  same: body.title == content.title
id: body.number
gone: "false"
reason: body.message
text: { escape: "", longest: 200 }
```

For Forgejo:

```yaml
# pull-request-forgejo
hosts: [git.example.com]
secrets:
  token: ${{ vault.get(ops, forge-token) }}
create:
  method: POST
  url: '"https://git.example.com/api/v1/repos/acme/shop/pulls"'
  headers: { Authorization: '"token " + secrets.token' }
  body: |
    {
      "title": content.title,
      "head": content.head,
      "base": content.base,
      "body": "Made for `" + content.item + "`.\n\n<!-- " + marker + " -->"
    }
update:
  method: PATCH
  url: '"https://git.example.com/api/v1/repos/acme/shop/pulls/" + id'
  headers: { Authorization: '"token " + secrets.token' }
  body: '{"title": content.title}'
find:
  method: GET
  url: '"https://git.example.com/api/v1/repos/acme/shop/pulls?state=all&limit=50&head=" + content.head'
  headers: { Authorization: '"token " + secrets.token' }
  found: |
    body.exists(p, p.body.contains(marker))
      ? body.filter(p, p.body.contains(marker))[0].number
      : null
read:
  method: GET
  url: '"https://git.example.com/api/v1/repos/acme/shop/pulls/" + id'
  headers: { Authorization: '"token " + secrets.token' }
  same: body.title == content.title
id: body.number
gone: "false"
reason: body.message
text: { escape: "", longest: 200 }
```

- **The forge itself adds later commits** to the pull request when they are
  pushed. An update only changes the title.
- **`gone` is never true:** no forge deletes a pull request, so a 404 means that
  something else is wrong, such as a token's rights. A person looks then.
- **It finds its own by the marker** in the text, which readers don't see. Leave
  that line in. An older Forgejo takes no branch to look for, and gives the
  newest 50.
- **If somebody already opened one for the branch,** the forge refuses another.
  The purpose is `stuck`, and you give it that one's number with
  [`retry`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#when-it-is-stuck).
- **It doesn't merge,** and a merge does not tell the factory. A webhook can,
  through a
  [source](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/source-payload/README.md).

## When an attempt was cut off

A process can be killed, or a connection can break, after the target made the
object and before its id was recorded. The attempt itself is on record before
anything is sent, so the next one knows. It first waits until nothing can still
be on its way, up to 50 seconds. Then:

- **The id is known:** the update is sent again, which changes nothing twice.
- **With `find`:** it looks for the marker and takes over what it finds. If
  looking fails, nothing is made. It looks before the first one too, since
  another clone may have made it and never told. That needs
  `@swamp/factory/outputs` 2026.12.28.1 or later, whose markers no other factory
  makes: two factories with the same names can share a channel. An older one's
  marker may also be another factory's, so with that it only looks after an
  attempt that was cut off.
- **With `whenUnsure: resend`:** it makes another. This is _at least once_:
  **there may be two objects.** Choose it when a message twice is better than
  none.
- **With `whenUnsure: person`:** it stops, the note says `stuck` and how the
  attempt ended, and somebody
  [looks and says](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#when-it-is-stuck)
  what is there.

A Discord webhook can't look anything up, so it is one of the last two. With a
bot, Discord's own check of the `nonce` covers the first few minutes, and `find`
the channel's newest 100 messages. If more than that came in between, a second
message is possible.

A target that couldn't be reached at all got nothing, and neither did one that
answered 429 or another 4xx. No reply in time, or a broken one, may mean that
the object was made. What a reply of 5xx means depends on your settings:

- **With `find` or `resend`** it may mean that too, and the next attempt settles
  it as above.
- **With `person`** the target's own answer, such as 500 or 503, is a failure
  like any other and is tried again. If the target did make the object before it
  failed, there are then two.
- **With `person`, a gateway's answer** needs a person: 502, 504, 520 and 524
  mean that the gateway does not know what the target did. Discord sits behind
  Cloudflare, so an outage there can send your items to a person.

**On an S3 or GCS datastore, use `find`, or let one `swamp serve` deliver.**
Until [swamp-club#6382](https://swamp-club.com/lab/6382) is fixed, another clone
does not see there what a killed one did, also not that it had sent the message.
Without `find` it then sends again, also with `person`, and there are two
objects. Without a server, let one `drive` run at a time. That makes it rarer,
and does not rule it out. With `find` two can still come of it when two clones
look at the same moment.

**A run that wakes up late sends nothing more,** such as after the machine was
asleep. If it had already made an object,
[a person looks](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#two-objects).

## Does it still show that

Somebody can edit or delete a message by hand, and nothing tells the factory.
`reconcile` asks the target, for one item and purpose, what `read` says. It
never makes an object and changes none itself. The outputs ledger saves the
report:

| `found`     | Means                                                  | What it does                                               |
| ----------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| `same`      | The object shows what it should.                       | Nothing.                                                   |
| `different` | It shows something else.                               | Nothing, or with `restore` the next delivery edits it.     |
| `gone`      | `gone` says that it was deleted.                       | The purpose is `stuck`: a person decides, and may `retry`. |
| `unknown`   | No `read`, no clear reply, or it changed meanwhile.    | Nothing.                                                   |
| `not_asked` | It is behind or stuck, so there is nothing to compare. | Nothing.                                                   |

`did` says which: `nothing`, `will_edit` or `needs_person`.

```yaml
reconcile: { restore: true }
```

`restore` overwrites what a person wrote, so turn it on only if you want that.
It puts the same content back once. If the object differs again, a person
decides. Without it an edit by hand stays until the content changes. New content
always replaces it, and after `gone` new content makes a new object.

`same` compares with what the target gives back. If yours changes the text it
stores, allow for that, or every run says `different`.

## Secrets

Keep them in a vault, and refer to them in `secrets`. Only `url` and `headers`
can read them. They are never saved: not in a record, a note or an error. A
secret goes into a URL as it is, since it can be a whole URL. One with
characters such as `/`, `?` or `#` in it belongs in a header. A vault reference
in any other setting
[is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).

The secret may decide where a message goes, as a webhook's URL does. So `open`
keeps a digest of each, and a run that brings another **sends nothing**. After
you changed one on purpose, its owner says so with the settings as they are:

```sh
swamp vault put ops discord-webhook
swamp data query 'modelName == "discord" && name == "settings-main"' --select attributes.settings --json
swamp behavior run discord repin --input 'settings:json={...}'
```

Then `retry` what got stuck meanwhile, on the outputs ledger of each item.

Whoever can `repin` decides where your messages go, so keep it for the owner.

## Set it up

`open` saves the settings and sends nothing. Nothing is delivered before it, and
the output goes only by those settings until somebody calls `repin`.

### The workflows

The first shows what one item should. Your process starts it when the item
[enters a state](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/outputs/README.md#your-process).
By then the item has moved, so nothing here can hold it up. `swamp serve` looks
for such changes about every 30 seconds.

```yaml
# outputs
trigger:
  signal:
    key: item-changed
    scope: item
inputs:
  type: object
  properties:
    item: { type: string }
  required: [item]
jobs:
  - name: prepare
    steps:
      - name: prepare
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/outputs"
          behaviorName: ${{ inputs.item }}-outputs
          methodName: prepare
  - name: render
    dependsOn:
      - job: prepare
        condition: { type: completed }
    steps:
      - name: open
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/outputs"
          behaviorName: ${{ inputs.item }}-outputs
          methodName: open
          inputs:
            settings:
              purposes:
                incident_message:
                  output: { type: "@swamp/factory/output-http", name: discord }
                  content: { title: item.title, state: item.state }
      - name: render
        dependsOn:
          - step: open
            condition: { type: succeeded }
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ inputs.item }}-outputs
          methodName: render
  - name: deliver
    dependsOn:
      - job: render
        condition: { type: succeeded }
    steps:
      - name: deliver-${{ self.note.attributes.summary.purpose }}
        forEach:
          item: note
          in: >-
            ${{ data.query('modelName == "' + inputs.item + '"
            && name.startsWith("note-outputs-")
            && "summary" in attributes
            && attributes.summary.state == "behind"') }}
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ self.note.attributes.summary.output }}
          methodName: deliver
          inputs:
            item: ${{ inputs.item }}
            purpose: ${{ self.note.attributes.summary.purpose }}
```

`guard: ${{ false }}` is there so that `swamp serve` can go on by itself after
it was stopped or crashed. Swamp skips a step whose guard is true, so this one
never skips. Having a guard tells swamp that the step may run again when it was
cut off. Without one swamp leaves the run to a person, and a stage that called
`outputs` stays there with it. Each step may run again:

- `prepare` saves nothing.
- `open` changes nothing when the settings are the same.
- `render` works out the same content from the same item, and changes nothing
  then. If the item has moved on, it works out what to show now.
- `deliver` asks the ledger first. What was delivered is not sent again. While
  an attempt that was cut off may still land, it sends nothing and succeeds. So
  the run goes on, and
  [what becomes of that attempt](#when-an-attempt-was-cut-off) is settled by a
  later run, which `outputs-again` starts.

The second runs on a schedule. It looks again at every item that moved in the
last hour, in case a kill or a lost signal kept the first from running, and then
delivers whatever is behind and due:

```yaml
# outputs-again
trigger:
  schedule: "*/5 * * * *"
jobs:
  - name: prepare
    steps:
      - name: prepare-${{ self.moved.modelName }}
        forEach:
          item: moved
          in: >-
            ${{ data.query('modelType == "@swamp/factory/item"
            && modelName.startsWith("incident-") && name == "_lifecycle"
            && timestamp(createdAt) > timestamp("' + run.startedAt + '")
            - duration("1h")') }}
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/outputs"
          behaviorName: ${{ self.moved.modelName }}-outputs
          methodName: prepare
  - name: open
    dependsOn:
      - job: prepare
        condition: { type: completed }
    steps:
      - name: open-${{ self.moved.modelName }}
        forEach:
          item: moved
          in: >-
            ${{ data.query('modelType == "@swamp/factory/item"
            && modelName.startsWith("incident-") && name == "_lifecycle"
            && timestamp(createdAt) > timestamp("' + run.startedAt + '")
            - duration("1h")') }}
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/outputs"
          behaviorName: ${{ self.moved.modelName }}-outputs
          methodName: open
          inputs:
            settings:
              purposes:
                incident_message:
                  output: { type: "@swamp/factory/output-http", name: discord }
                  content: { title: item.title, state: item.state }
  - name: render
    dependsOn:
      - job: open
        condition: { type: completed }
    steps:
      - name: render-${{ self.moved.modelName }}
        forEach:
          item: moved
          in: >-
            ${{ data.query('modelType == "@swamp/factory/item"
            && modelName.startsWith("incident-") && name == "_lifecycle"
            && timestamp(createdAt) > timestamp("' + run.startedAt + '")
            - duration("1h")') }}
        guard: ${{ false }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/outputs"
          behaviorName: ${{ self.moved.modelName }}-outputs
          methodName: render
  - name: deliver
    dependsOn:
      - job: render
        condition: { type: completed }
    steps:
      - name: deliver-${{ self.note.modelName }}-${{ self.note.attributes.summary.purpose }}
        forEach:
          item: note
          in: >-
            ${{ data.query('modelType == "@swamp/factory/item"
            && name.startsWith("note-outputs-")
            && "summary" in attributes
            && attributes.summary.state == "behind"
            && (attributes.summary.nextAt == null
            || attributes.summary.nextAt < "' + run.startedAt + '")') }}
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ self.note.attributes.summary.output }}
          methodName: deliver
          inputs:
            item: ${{ self.note.modelName }}
            purpose: ${{ self.note.attributes.summary.purpose }}
```

Both may run at once, and as often as you like: an output does one thing at a
time, and what is delivered is not sent again.

The third [compares](#does-it-still-show-that) what was delivered in the last
week with what is there now, once an hour. It makes one request for each object:

```yaml
# outputs-reconcile
trigger:
  schedule: "17 * * * *"
jobs:
  - name: reconcile
    steps:
      - name: reconcile-${{ self.note.modelName }}-${{ self.note.attributes.summary.purpose }}
        forEach:
          item: note
          in: >-
            ${{ data.query('modelType == "@swamp/factory/item"
            && name.startsWith("note-outputs-")
            && "summary" in attributes
            && attributes.summary.output != null
            && (attributes.summary.deliveredAt == null
            || timestamp(attributes.summary.deliveredAt)
            > timestamp("' + run.startedAt + '") - duration("168h"))') }}
        guard: ${{ false }}
        task:
          type: behavior
          behavior: ${{ self.note.attributes.summary.output }}
          methodName: reconcile
          inputs:
            item: ${{ self.note.modelName }}
            purpose: ${{ self.note.attributes.summary.purpose }}
```

What did not match, for each item:

```sh
swamp data query 'modelType == "@swamp/factory/outputs" && name.startsWith("reconciled-") && attributes.found != "same"'
```

Give the first two the same settings for `open`. Where they differ, whichever
comes second is refused.

## Who may run it

Whoever may run `open` or `repin` on the output decides where it sends, and
whoever may do so on an outputs ledger decides what it says. Keep both for the
owner. Give people `retry` on the ledgers at most.

When sign-in is on under `swamp serve`, `service:lifecycle-trigger` needs
`signal` on the workflow, or nothing is sent until the schedule finds it:

```sh
swamp access grant create --subject service:lifecycle-trigger --allow signal --on workflow:outputs
```

With `--steps-require-explicit-grant` the workflows' steps need grants too. A
run that a signal started acts as `service:signal-trigger`, not as the trigger
that sent it, and a scheduled one as `service:scheduler`:

```sh
# grants
swamp access grant create --subject service:lifecycle-trigger --allow signal --on workflow:outputs
swamp access grant create --subject service:signal-trigger --allow run --on behavior:discord --methods deliver
swamp access grant create --subject service:signal-trigger --allow run --on 'behavior:incident-*' --methods prepare,open,render,begin,record,show,advance,note
swamp access grant create --subject service:signal-trigger --allow run --on 'behavior:@swamp/factory/outputs' --methods prepare,open
swamp access grant create --subject service:scheduler --allow run --on behavior:discord --methods deliver,reconcile
swamp access grant create --subject service:scheduler --allow run --on 'behavior:incident-*' --methods prepare,open,render,begin,record,inspect,inspected,show,advance,note
swamp access grant create --subject service:scheduler --allow run --on 'behavior:@swamp/factory/outputs' --methods prepare,open
```

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
