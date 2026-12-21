import { assert, assertEquals, assertFalse } from "jsr:@std/assert@1.0.19";
import {
  callText,
  capText,
  elideQuotedText,
  highEntropy,
  redact,
  type RedactContext,
  REDACTION_VERSION,
  redactProse,
  stripHeredocs,
} from "./redact.ts";
import { actionTarget } from "./classify/action.ts";
import { claudeAction } from "./claude_code/actions.ts";
import { commandLine } from "./codex/parse.ts";

/** A Claude Code call's raw target and stored text, as the parser takes them. */
const callTarget = (tool: string, input: unknown) =>
  actionTarget(claudeAction(tool, input));
const claudeText = (tool: string, input: unknown, ctx: RedactContext) =>
  callText(claudeAction(tool, input), ctx);

const CTX: RedactContext = {
  cwd: "/home/alice/src/demo",
  home: "/home/alice",
  logDirs: ["/home/alice/.claude/projects", "/home/alice/.codex/sessions"],
};

Deno.test("redact: the session's cwd becomes relative", () => {
  assertEquals(
    redact(
      "cat /home/alice/src/demo/models/a.yaml && cd /home/alice/src/demo",
      CTX,
    ),
    "cat models/a.yaml && cd .",
  );
});

Deno.test("redact: home becomes ~", () => {
  assertEquals(redact("ls /home/alice/other", CTX), "ls ~/other");
});

Deno.test("redact: harness log paths are masked", () => {
  assertEquals(
    redact("cat /home/alice/.claude/projects/-x/abc.jsonl | wc -l", CTX),
    "cat $HARNESS_LOGS/… | wc -l",
  );
  assertEquals(
    redact("ls ~/.claude/projects/-x", { cwd: "/w" }),
    "ls $HARNESS_LOGS/…",
  );
  // Every harness's root, whichever harness ran the command (swamp-club#4158).
  assertEquals(
    redact("jq . /home/alice/.codex/sessions/2026/11/02/r.jsonl", CTX),
    "jq . $HARNESS_LOGS/…",
  );
  assertEquals(
    redact("ls ~/.codex/sessions/2026", { cwd: "/w" }),
    "ls $HARNESS_LOGS/…",
  );
});

Deno.test("redact: the harness scratch folder is masked", () => {
  assertEquals(
    redact("cat /tmp/nix-shell.ab12/claude-1000/-p/s1/scratchpad/x.txt", CTX),
    "cat $SCRATCH",
  );
  assertEquals(redact("ls /tmp/claude-501/p/q", CTX), "ls $SCRATCH");
  // a separator after the path ends it, so the next command survives
  assertEquals(
    redact("cd /tmp/claude-501/p/q; swamp behavior run b built", CTX),
    "cd $SCRATCH; swamp behavior run b built",
  );
  assertEquals(
    redact("ls /tmp/claude-501/p&&echo ok|tail >/tmp/claude-501/x", CTX),
    "ls $SCRATCH&&echo ok|tail >$SCRATCH",
  );
});

Deno.test("redact: git SHAs and sha256 digests are shortened, a bare 64-hex value is redacted", () => {
  const sha1 = "0123456789abcdef0123456789abcdef01234567";
  const sha256 = "a".repeat(64);
  assertEquals(
    redact(`git show ${sha1}; docker pull img@sha256:${sha256}`, CTX),
    "git show 0123456789; docker pull img@sha256:aaaaaaaaaa",
  );
  assertEquals(
    redact(`curl -H "X-Foo: ${sha256}"`, CTX),
    `curl -H "X-Foo: ‹redacted›"`,
  );
});

Deno.test("redact: key=value secrets are masked, case-insensitively", () => {
  assertEquals(
    redact("API_KEY=sk-123 run --input token=abc PASSWORD=x secret=y", CTX),
    "API_KEY=‹redacted› run --input token=‹redacted› PASSWORD=‹redacted› secret=‹redacted›",
  );
});

Deno.test("redact: authorization headers and bearer tokens are masked", () => {
  assertEquals(
    redact(`curl -H 'Authorization: Bearer eyJhbGciOi.abc' https://x`, CTX),
    `curl -H 'Authorization: Bearer ‹redacted›' https://x`,
  );
  assertEquals(
    redact("curl -H authorization:abc123 u", CTX),
    "curl -H authorization:‹redacted› u",
  );
  assertEquals(
    redact("echo bearer abcdefgh12345", CTX),
    "echo Bearer ‹redacted›",
  );
});

Deno.test("redact: secret flags followed by a space are masked", () => {
  assertEquals(
    redact("mysql --password hunter2 --token t0k -u root", CTX),
    "mysql --password ‹redacted› --token ‹redacted› -u root",
  );
  // A flag with no value keeps the next flag.
  assertEquals(
    redact("login --password --user x", CTX),
    "login --password --user x",
  );
});

Deno.test("redact: emails are masked", () => {
  assertEquals(
    redact("git commit --author 'A <alice@example.com>'", CTX),
    "git commit --author 'A <‹email›>'",
  );
});

// Every shape an address can take in a call target is masked, wherever it
// sits in the command (swamp-club#4508).
Deno.test("redact: emails of every shape are masked", () => {
  const shapes = [
    "jane@example.com",
    "jane_doe@example.com",
    // A domain whose first label starts with a digit.
    "bob@3m.com",
    "ops@1password.com",
    "x@8x8.com",
    "jane@123mail.com",
    // Non-ASCII local parts and domains, precomposed and decomposed.
    "josé@example.com",
    "josé@example.com",
    "jane@exämple.de",
    "jane@пример.рф",
    "jane@xn--80ak6aa92e.com",
    // A TLD in punycode, or written with vowel signs (combining marks).
    "jane@example.xn--p1ai",
    "jane@example.भारत",
    "jane@example.இந்தியா",
    // An encoded or escaped at sign.
    "jane%40example.com",
    "jane%2Btag%40example.com",
    "JANE%40EXAMPLE.COM",
    "jane\\@example.com",
    "jane\\\\@example.com",
    // Other ways to write an at sign.
    "jane%2540example.com",
    "jane&#64;example.com",
    "jane&#x40;example.com",
    "jane\\u0040example.com",
    "jane＠example.com",
    // Punctuation inside a local part.
    "mary.o'neil@example.com",
    "a&b@example.com",
    "a~b@example.com",
    "a!b@example.com",
    "a#b@example.com",
    // A quoted local part.
    '"jane doe"@example.com',
  ];
  for (const addr of shapes) {
    assertEquals(
      redact(`swamp behavior run crm push --input email=${addr}`, CTX),
      "swamp behavior run crm push --input email=‹email›",
      addr,
    );
    assertEquals(
      redact(`for e in ${addr} kim@example.org; do echo $e; done`, CTX),
      "for e in ‹email› ‹email›; do echo $e; done",
      addr,
    );
  }
  assertEquals(
    redact("curl 'https://x/api?email=jane%40example.com&n=1'", CTX),
    "curl 'https://x/api?email=‹email›&n=1'",
  );
});

Deno.test("redact: a login at an IP address is masked in every shape", () => {
  assertEquals(
    redact("mail jane@[192.168.0.1] bob@[IPv6:2001:db8::1]", CTX),
    "mail ‹email› ‹email›",
  );
  assertEquals(
    redact("ssh josé@10.0.0.1 jane%40[10.0.0.1] jane\\@10.0.0.1", CTX),
    "ssh ‹email› ‹email› ‹email›",
  );
  // A word in brackets is not an IP literal.
  assertEquals(redact("echo foo@[cafe]", CTX), "echo foo@[cafe]");
});

Deno.test("callText: every address in one shell command is masked", () => {
  assertEquals(
    claudeText("Bash", {
      command:
        "for e in alice@example.com bob@3m.com josé@example.com; do swamp behavior run crm push --input email=$e --input cc=ops@1password.com; done",
    }, CTX).text,
    "for e in ‹email› ‹email› ‹email›; do swamp behavior run crm push --input email=$e --input cc=‹email›; done",
  );
});

Deno.test("redact: the email mask keeps quotes, keys and a sentence's dot", () => {
  assertEquals(
    redact("swamp x --input 'email=jane@example.com'", CTX),
    "swamp x --input 'email=‹email›'",
  );
  assertEquals(
    redact(`notify "jane@example.com" 'bob@3m.com'`, CTX),
    `notify "‹email›" '‹email›'`,
  );
  assertEquals(redact("mail jane@example.com.", CTX), "mail ‹email›.");
  // A hyphen after the address, as in a branch name, ends it.
  assertEquals(
    redact("git checkout -b jane@example.com-fix", CTX),
    "git checkout -b ‹email›-fix",
  );
  assertEquals(
    redact("git push origin jane@mail.example.com-x", CTX),
    "git push origin ‹email›-x",
  );
  // So do an underscore or a digit, as in a file name.
  assertEquals(
    redact("ls export_jane@example.com_v2 bob@example.com2", CTX),
    "ls ‹email›_v2 ‹email›2",
  );
});

Deno.test("redact: a quoted local part never spans two quoted arguments", () => {
  for (
    const s of [
      `curl -H "Content-Type: application/json" -d "@body.json" https://x`,
      `swamp x --title "Fix it" --input-file "@plan.md"`,
      `az rest --url "https://x/" --body "@body.json"`,
    ]
  ) {
    assertEquals(redact(s, CTX), s);
  }
  assertEquals(
    redact(`mail --to "jane doe"@example.com`, CTX),
    "mail --to ‹email›",
  );
  // After a quote, a bracket, a semicolon or an escaped quote too.
  assertEquals(
    redact(`mail '"jane doe"@example.com'`, CTX),
    "mail '‹email›'",
  );
  assertEquals(redact(`["jane"@example.com]`, CTX), "[‹email›]");
  assertEquals(redact(`x;"j"@example.com`, CTX), "x;‹email›");
  assertEquals(
    redact('\\"jane\\"@example.com', CTX),
    "\\‹email›",
  );
});

Deno.test("redact: refs and specifiers ending in a number are not emails", () => {
  for (
    const s of [
      "npm i foo@1.2.3-beta.1",
      "uses: actions/checkout@v4",
      "git show HEAD@{1}",
      "docker pull image@sha256:abc",
      "npx foo@latest",
    ]
  ) {
    assertEquals(redact(s, CTX), s);
  }
  // A version whose last part is all letters reads as an email. Masking it
  // costs only readability; a missed address would be a leak.
  assertEquals(redact("npm i foo@1.0.0-rc.alpha", CTX), "npm i ‹email›");
});

Deno.test("redact: the email rule stays fast on long runs of address characters", () => {
  // The rule is quadratic on a long run with no at sign, as it was before
  // swamp-club#4508 (tens of milliseconds at the redaction input bound); the
  // bound only catches a regression far beyond that.
  for (
    const s of ["a".repeat(4000), "%".repeat(4000), "a@".repeat(2000)]
  ) {
    const start = performance.now();
    redact(s, CTX);
    assert(performance.now() - start < 2000);
  }
});

Deno.test("stripHeredocs: drops the body and keeps the rest of the line", () => {
  const cmd = "cat > f.yaml <<'EOF' && echo done\nsecret body\nmore\nEOF\nls";
  assertEquals(stripHeredocs(cmd), "cat > f.yaml <<EOF … EOF && echo done\nls");
});

Deno.test("capText: cuts to 1000 characters and marks it", () => {
  assertEquals(capText("short"), { text: "short" });
  const cut = capText("x".repeat(1500));
  assertEquals(cut.text.length, 1000);
  assert(cut.text.endsWith("…"));
  assertEquals(cut.truncated, true);
  // A cut never splits a surrogate pair.
  const emoji = capText("x".repeat(998) + "😀" + "y".repeat(10));
  assertEquals(emoji.text, "x".repeat(998) + "…");
});

Deno.test("callTarget: only allowlisted fields, never model-written text", () => {
  assertEquals(
    callTarget("Bash", { command: "ls", description: "List" }),
    "ls",
  );
  assertEquals(callTarget("Read", { file_path: "/a" }), "/a");
  assertEquals(callTarget("Skill", { skill: "swamp", args: "do x" }), "swamp");
  assertEquals(
    callTarget("WebFetch", { url: "https://x", prompt: "sum" }),
    "https://x",
  );
  assertEquals(callTarget("Grep", { pattern: "secret", path: "src" }), "src");
  assertEquals(callTarget("WebSearch", { query: "how to" }), "");
  assertEquals(callTarget("Agent", { description: "d", prompt: "p" }), "");
  assertEquals(callTarget("Write", { file_path: "/a", content: "body" }), "/a");
  assertEquals(callTarget("mcp__x__y", { q: "z" }), "");
  assertEquals(callTarget("Bash", "not an object"), "");
});

Deno.test("callText: redacts, then caps", () => {
  assertEquals(
    claudeText("Bash", { command: "cat /home/alice/src/demo/a token=1" }, CTX),
    { text: "cat a token=‹redacted›" },
  );
});

Deno.test("redact: the cwd and home are replaced only at a path boundary", () => {
  assertEquals(
    redact("ls /home/alice/src/demo-two/x /home/alice/src/demo", CTX),
    "ls ~/src/demo-two/x .",
  );
  assertEquals(redact("ls /home/alicebob/x", CTX), "ls /home/alicebob/x");
  assertEquals(
    redact("curl http://x/www/y", { cwd: "/w" }),
    "curl http://x/www/y",
  );
});

Deno.test("redact: user:password, here-strings, mysql -p and provider tokens are masked", () => {
  assertEquals(
    redact("curl -u admin:hunter2 https://x", CTX),
    "curl -u admin:‹redacted› https://x",
  );
  assertEquals(
    redact("gh auth login --with-token <<< ghp_abc", CTX),
    "gh auth login --with-token <<< ‹redacted›",
  );
  assertEquals(
    redact("mysql -u root -psecret db", CTX),
    "mysql -u root -p‹redacted› db",
  );
  assertEquals(
    redact(
      "deploy ghp_0123456789abcdefABCDEF0123 AKIAABCDEFGHIJKLMNOP sk-ant-api03-abcdefghij xoxb-1234567890-abc",
      CTX,
    ),
    "deploy ‹redacted› ‹redacted› ‹redacted› ‹redacted›",
  );
  // git push -u has no user:password, and is left alone.
  assertEquals(
    redact("git push -u origin main", CTX),
    "git push -u origin main",
  );
});

Deno.test("redact: home is masked before any non-name character", () => {
  assertEquals(
    redact("sed 's#/home/alice#~#g' && grep '/home/alice[^\"]*'", CTX),
    "sed 's#~#~#g' && grep '~[^\"]*'",
  );
});

Deno.test("redact: quoted and prefixed secret flags are masked", () => {
  assertEquals(
    redact(`login --password 'hunter2' --token "abc 123" --api-key='x'`, CTX),
    "login --password ‹redacted› --token ‹redacted› --api-key=‹redacted›",
  );
  assertEquals(
    redact(
      "az login --client-secret abc --db-password=def --private-key k",
      CTX,
    ),
    "az login --client-secret ‹redacted› --db-password=‹redacted› --private-key ‹redacted›",
  );
  // A flag that only contains a secret's name, not ends in it, is kept.
  assertEquals(redact("x --token-file t.txt", CTX), "x --token-file t.txt");
});

Deno.test("redact: login-style -p passwords are masked, quoted or not", () => {
  assertEquals(
    redact("docker login -u me -p s3cret registry.io", CTX),
    "docker login -u me -p ‹redacted› registry.io",
  );
  assertEquals(
    redact("sshpass -p 'pw' ssh host", CTX),
    "sshpass -p ‹redacted› ssh host",
  );
  assertEquals(redact("mysql -p'x y' db", CTX), "mysql -p‹redacted› db");
  // Elsewhere -p is just a flag.
  assertEquals(redact("mkdir -p a/b", CTX), "mkdir -p a/b");
});

Deno.test("redact: a password in a URL is masked, the user and host kept", () => {
  assertEquals(
    redact("psql postgres://admin:hunter2@localhost:5432/db", CTX),
    "psql postgres://admin:‹redacted›@localhost:5432/db",
  );
  assertEquals(
    redact("git clone https://u:p!ss@github.com/o/r", CTX),
    "git clone https://u:‹redacted›@github.com/o/r",
  );
});

Deno.test("redact: secret-named headers are masked", () => {
  assertEquals(
    redact(`curl -H 'X-Api-Key: abc' -H "PRIVATE-TOKEN: def" u`, CTX),
    `curl -H 'X-Api-Key: ‹redacted›' -H "PRIVATE-TOKEN: ‹redacted›" u`,
  );
});

Deno.test("redact: versioned specifiers are not emails", () => {
  assertEquals(
    redact("deno add jsr:@std/path@1.1.4 && npm i zod@4.6.7", CTX),
    "deno add jsr:@std/path@1.1.4 && npm i zod@4.6.7",
  );
  assertEquals(
    redact("swamp extension pull @swamp/aws@2026.10.30.1", CTX),
    "swamp extension pull @swamp/aws@2026.10.30.1",
  );
  assertEquals(redact("mail bob@mail.example.org", CTX), "mail ‹email›");
  assertEquals(
    redact("ssh -p 22 alice@10.0.2.2 true", CTX),
    "ssh -p 22 ‹email› true",
  );
});

Deno.test("redact: the transcript root is masked even when the cwd is home", () => {
  assertEquals(
    redact("cat /home/alice/.claude/projects/-home-alice-x/s.jsonl", {
      ...CTX,
      cwd: "/home/alice",
    }),
    "cat $HARNESS_LOGS/…",
  );
});

Deno.test("stripHeredocs: an empty body, and an unterminated one, are dropped", () => {
  assertEquals(
    stripHeredocs("cat > f <<EOF\nEOF\nls"),
    "cat > f <<EOF … EOF\nls",
  );
  assertEquals(
    stripHeredocs("cat > f <<'END'\nsecret file body\nno end"),
    "cat > f <<EOF …",
  );
  // A here-string is not a heredoc.
  assertEquals(stripHeredocs("gh x <<< tok\nls"), "gh x <<< tok\nls");
});

Deno.test("redact: positional secrets in config set, gh secret set and vault writes", () => {
  assertEquals(
    redact("aws configure set aws_secret_access_key wJalrXUtnFEMI", CTX),
    "aws configure set aws_secret_access_key ‹redacted›",
  );
  assertEquals(
    redact("npm config set //registry.npmjs.org/:_authToken abc", CTX),
    "npm config set //registry.npmjs.org/:_authToken ‹redacted›",
  );
  assertEquals(
    redact("gh secret set API --body 'v'", CTX),
    "gh secret set API --body ‹redacted›",
  );
  assertEquals(
    redact("vault kv put secret/app user=bob pass=x @file && ls", CTX),
    "vault kv put secret/app user=‹redacted› pass=‹redacted› @file && ls",
  );
  // A config set of a harmless name is kept.
  assertEquals(
    redact("git config set user.name Bob", CTX),
    "git config set user.name Bob",
  );
});

Deno.test("redact: a long underscore flag does not backtrack forever", () => {
  const flag = ` --a${"_b".repeat(40)} value`;
  const start = performance.now();
  assertEquals(redact(flag, CTX), flag);
  assert(performance.now() - start < 1000);
});

Deno.test("callText: a huge target is cut before redaction and marked truncated", () => {
  const start = performance.now();
  const out = claudeText(
    "Bash",
    { command: `echo ${"z".repeat(200_000)}` },
    CTX,
  );
  assert(performance.now() - start < 2000);
  assertEquals(out.text.length, 1000);
  assertEquals(out.truncated, true);
});

Deno.test("redact: JSON-body secrets, plain or escaped, and cookies are masked", () => {
  assertEquals(
    redact(`curl -d '{"user":"bob","password":"hunter2"}' u`, CTX),
    `curl -d '{"user":"bob","password":"‹redacted›"}' u`,
  );
  assertEquals(
    redact(`curl -d "{\\"api_key\\": \\"abc\\"}" u`, CTX),
    `curl -d "{\\"api_key\\": \\"‹redacted›\\"}" u`,
  );
  assertEquals(
    redact(`curl -H 'Cookie: session=abc; theme=dark' -H 'X-Auth: tok' u`, CTX),
    `curl -H 'Cookie: ‹redacted›' -H 'X-Auth: ‹redacted›' u`,
  );
  assertEquals(
    redact("curl -b 'sid=abc' https://x", CTX),
    "curl -b ‹redacted› https://x",
  );
});

Deno.test("callText: a heredoc with no terminator and endless blank lines stays fast", () => {
  const start = performance.now();
  const out = claudeText(
    "Bash",
    { command: `cat <<A\n${" \n".repeat(200_000)}` },
    CTX,
  );
  assert(performance.now() - start < 2000);
  assertEquals(out.text, "cat <<EOF …");
});

Deno.test("callText: a token split by the input bound is dropped, not kept in part", () => {
  // Paths under the cwd shrink to almost nothing, so the cut lands well
  // inside the stored cap.
  const filler = "/home/alice/src/demo/x ".repeat(173);
  const out = claudeText(
    "Bash",
    { command: `${filler}ghp_${"A".repeat(40)} tail` },
    CTX,
  );
  assertFalse(out.text.includes("ghp_"));
  assertEquals(out.truncated, true);
});

Deno.test("redact: secret assignments keep no part of a quoted value", () => {
  assertEquals(
    redact(`export DB_PASSWORD="correct horse battery" && run`, CTX),
    "export DB_PASSWORD=‹redacted› && run",
  );
  assertEquals(
    redact(
      "docker run -e POSTGRES_PASSWORD='hunter two' -e PASS=x -e AUTH=y img",
      CTX,
    ),
    "docker run -e POSTGRES_PASSWORD=‹redacted› -e PASS=‹redacted› -e AUTH=‹redacted› img",
  );
});

Deno.test("redact: a URL password holding / or @ is masked whole", () => {
  assertEquals(
    redact("psql postgres://admin:ab/c@d@db/app", CTX),
    "psql postgres://admin:‹redacted›@db/app",
  );
});

Deno.test("stripHeredocs: a shift in shell arithmetic is not a heredoc", () => {
  assertEquals(
    stripHeredocs("echo $((1<<n))\nls -la"),
    "echo $((1<<n))\nls -la",
  );
});

Deno.test("redact: a 40-hex value is shortened as a git SHA only in git context", () => {
  const hex = "0123456789abcdef0123456789abcdef01234567";
  assertEquals(redact(`git show ${hex}`, CTX), "git show 0123456789");
  assertEquals(
    redact(`curl https://x/commit/${hex} && npm i pkg@${hex}`, CTX),
    "curl https://x/commit/0123456789 && npm i pkg@0123456789",
  );
  assertEquals(
    redact(`curl -H 'X-Foo: ${hex}' u`, CTX),
    "curl -H 'X-Foo: ‹redacted›' u",
  );
});

Deno.test("redact: URL signatures, hex or base64, are masked", () => {
  assertEquals(
    redact(`curl 'https://s/o?X-Goog-Signature=${"ab".repeat(256)}&x=1'`, CTX),
    "curl 'https://s/o?X-Goog-Signature=‹redacted›'",
  );
  assertEquals(
    redact("curl 'https://a.blob/x?sv=1&sig=AbC%2Bd%3D&se=2'", CTX),
    "curl 'https://a.blob/x?sv=1&sig=‹redacted›'",
  );
  assertEquals(redact(`echo ${"f".repeat(128)}`, CTX), "echo ‹redacted›");
});

Deno.test("elideQuotedText: quoted free text keeps only its length", () => {
  const cases: [string, string][] = [
    [
      "git commit -m 'customer Bigbank is leaving'",
      "git commit -m ‹text, 27 chars›",
    ],
    [
      'git commit --message="Fix outage" && git push',
      "git commit --message=‹text, 10 chars› && git push",
    ],
    ["git commit -m'wip: secret plan'", "git commit -m‹text, 16 chars›"],
    [
      "gh pr create --title 'Roadmap' --body \"acquisition of Acme\"",
      "gh pr create --title ‹text, 7 chars› --body ‹text, 19 chars›",
    ],
    [
      "python3 -c 'import os; print(os.environ)'",
      "python3 -c ‹text, 28 chars›",
    ],
    ["node -e \"const apiKey = 'abc'\"", "node -e ‹text, 20 chars›"],
    ["deno eval 'console.log(1)'", "deno eval ‹text, 14 chars›"],
    ["perl -E 'say 1'", "perl -E ‹text, 5 chars›"],
    [
      "echo 'The client Acme Corp is getting acquired' > notes.txt",
      "echo ‹text, 40 chars› > notes.txt",
    ],
    ["printf '%s\\n' \"hi there\"", "printf ‹text, 4 chars› ‹text, 8 chars›"],
    ["sudo FOO=1 echo 'x y'", "sudo FOO=1 echo ‹text, 3 chars›"],
    ["/usr/bin/python3.12 -c 'x'", "/usr/bin/python3.12 -c ‹text, 1 chars›"],
    // A quoted string may span lines.
    ["python -c \"a = 1\nb = 'q'\"\nls", "python -c ‹text, 13 chars›\nls"],
    // Each command in a pipeline or list has its own program.
    [
      "ls 'my dir' | grep x; echo \"done\"",
      "ls 'my dir' | grep x; echo ‹text, 4 chars›",
    ],
    [
      "(cd /tmp && git commit -m 'x')",
      "(cd /tmp && git commit -m ‹text, 1 chars›)",
    ],
    ["echo $(git commit -m 'y')", "echo $(git commit -m ‹text, 1 chars›)"],
    // Escapes inside double quotes and $'…' do not end the string.
    ['git commit -m "say \\"hi\\" now"', "git commit -m ‹text, 14 chars›"],
    ["echo $'it\\'s'", "echo ‹text, 5 chars›"],
  ];
  for (const [input, want] of cases) {
    assertEquals(elideQuotedText(input), want, input);
  }
});

Deno.test("elideQuotedText: an open quote drops the rest of the text", () => {
  assertEquals(
    elideQuotedText("git commit -m 'never closed\nmore text"),
    "git commit -m ‹text, 22 chars›",
  );
});

Deno.test("elideQuotedText: commands, targets and unquoted words stay", () => {
  for (
    const kept of [
      "bash -c 'git status && ls'",
      'sh -c "swamp model get x"',
      "git commit -m wip",
      "grep -r 'TODO' src",
      "cat 'models/my model.yaml'",
      "curl 'https://example.com/a?b=1'",
      "FOO='a b' deno test",
      "git log --format='%H %s'",
      "echo",
      "git checkout -b 'feature/x'",
    ]
  ) {
    assertEquals(elideQuotedText(kept), kept, kept);
  }
});

Deno.test("callText: a shell call's free text is elided before redaction", () => {
  assertEquals(
    claudeText("Bash", {
      command:
        "git commit -m 'mail bob@example.com' && cat /home/alice/src/demo/a.ts",
    }, CTX).text,
    "git commit -m ‹text, 20 chars› && cat a.ts",
  );
  // Only shell calls: a path keeps its quotes' content.
  assertEquals(
    claudeText("Read", { file_path: "/home/alice/src/demo/echo 'x'.ts" }, CTX)
      .text,
    "echo 'x'.ts",
  );
});

Deno.test("elideQuotedText: forms the verify reviews found", () => {
  const cases: [string, string][] = [
    // Every part of a text word is text: an apostrophe written '\'' too.
    ["git commit -m 'it'\\''s for Acme'", "git commit -m ‹text, 13 chars›"],
    ["git commit -m \"a\"'b c'", "git commit -m ‹text, 4 chars›"],
    ["git commit -m 'a'b; ls", "git commit -m ‹text, 2 chars›; ls"],
    // Short-option clusters ending in a text flag.
    ['git commit -am "msg"', "git commit -am ‹text, 3 chars›"],
    ["git -C r commit -qam 'moved'", "git -C r commit -qam ‹text, 5 chars›"],
    // Shell keywords before the program.
    [
      'for f in a; do echo "x y"; done',
      "for f in a; do echo ‹text, 3 chars›; done",
    ],
    [
      "if git commit -m 'x'; then echo 'y'; fi",
      "if git commit -m ‹text, 1 chars›; then echo ‹text, 1 chars›; fi",
    ],
    ["{ git commit -m 'x'; }", "{ git commit -m ‹text, 1 chars›; }"],
    // Wrapper options, and their values.
    [
      "sudo -u root git commit -m 'x'",
      "sudo -u root git commit -m ‹text, 1 chars›",
    ],
    ["sudo -n git commit -m 'x'", "sudo -n git commit -m ‹text, 1 chars›"],
    ["env -i python3 -c 'x=1'", "env -i python3 -c ‹text, 3 chars›"],
    ["time -p node -e 'x'", "time -p node -e ‹text, 1 chars›"],
    [
      "timeout 30 git commit -m 'x'",
      "timeout 30 git commit -m ‹text, 1 chars›",
    ],
    ["nice -n 5 echo 'x'", "nice -n 5 echo ‹text, 1 chars›"],
    // Comments are free text; one does not throw off later quotes.
    [
      "ls # don't\ngit commit -m 'secret'",
      "ls #‹text, 6 chars›\ngit commit -m ‹text, 6 chars›",
    ],
    ["echo hi # it's\nls 'a b'", "echo hi #‹text, 5 chars›\nls 'a b'"],
    // The outer command's state survives a $(…) or a subshell.
    ["echo $(date) 'free text'", "echo $(date) ‹text, 9 chars›"],
    ["(ls) && echo 'x'", "(ls) && echo ‹text, 1 chars›"],
    // A redirection's & does not end the command.
    ["echo 2>&1 'x'", "echo 2>&1 ‹text, 1 chars›"],
    [
      "echo 'x' &>/dev/null; echo 'y'",
      "echo ‹text, 1 chars› &>/dev/null; echo ‹text, 1 chars›",
    ],
  ];
  for (const [input, want] of cases) {
    assertEquals(elideQuotedText(input), want, input);
  }
});

Deno.test("elideQuotedText: redirect targets and other words are kept", () => {
  for (
    const kept of [
      "echo x > 'out file.txt'",
      'printf x >>"$LOG"',
      "echo x 2> 'err.log'",
      "git log --format='%H' # ",
      "curl 'https://example.com/#frag'",
      "echo a#b",
    ]
  ) {
    const out = elideQuotedText(kept);
    for (
      const target of [
        "'out file.txt'",
        '"$LOG"',
        "'err.log'",
        "'%H'",
        "'https://example.com/#frag'",
        "a#b",
      ]
    ) {
      if (kept.includes(target)) {
        assert(out.includes(target), `${kept} → ${out}`);
      }
    }
  }
});

Deno.test("callText: a Codex argv message with an apostrophe is elided whole", () => {
  const command = commandLine(["git", "commit", "-m", "it's for Acme"]);
  const stored = callText({ kind: "shell", command }, CTX).text;
  assertEquals(stored, "git commit -m ‹text, 13 chars›");
  assertFalse(stored.includes("Acme"));
});

Deno.test("prose redaction masks secrets prose carries without a flag", () => {
  const ctx = { cwd: "/home/u/repo", home: "/home/u" };
  const cases: Array<[string, string]> = [
    [
      "use eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U now",
      "eyJhbGciOiJIUzI1NiJ9",
    ],
    [
      "key -----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA\n-----END RSA PRIVATE KEY----- done",
      "MIIEpAIBAAKCAQEA",
    ],
    ["-----BEGIN OPENSSH PRIVATE KEY-----", "BEGIN OPENSSH PRIVATE KEY"],
    [
      "the maps key AIzaSyA1234567890abcdefghijklmnopqrstu works",
      "AIzaSyA1234567890",
    ],
    ["stripe sk_live_4eC39HqLyjWDarjtT1zdp7dc", "sk_live_4eC39"],
    ["the session ASIAIOSFODNN7EXAMPLE", "ASIAIOSFODNN7EXAMPLE"],
    ["ssh into 10.20.30.40 and fe80::1ff:fe23:4567:890a", "10.20.30.40"],
    ["ssh into 10.20.30.40 and fe80::1ff:fe23:4567:890a", "fe80::1ff"],
    [
      "get https://bucket.s3.amazonaws.com/f.zip?X-Amz-Credential=AKIA%2F&X-Amz-Signature=abc123",
      "X-Amz-Signature",
    ],
    ["my password is hunter2 ok", "hunter2"],
    ["PIN: 4821", "4821"],
    ["the api key: zx81-spectrum-qq", "zx81-spectrum-qq"],
    [
      "random wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY trailing",
      "wJalrXUtnFEMI",
    ],
    ["ghp_abcdefghijklmnopqrstuvwxyz0123456789 leaked", "ghp_abcdef"],
    ["read /home/u/repo/src/a.ts and /home/u/notes", "/home/u"],
  ];
  for (const [text, secret] of cases) {
    const out = redactProse(text, ctx);
    assert(!out.includes(secret), `${secret} survived in ${out}`);
  }
});

Deno.test("prose redaction leaves ordinary prose readable", () => {
  const ctx = { cwd: "/repo" };
  for (
    const text of [
      "Triage issue #4621 and post the attestation",
      "run deno fmt then deno check on SwampifyCandidateSetSchema",
      "deploy v1.2.3 at 12:30:45",
      "use std::vector here",
    ]
  ) {
    assertEquals(redactProse(text, ctx), text);
  }
  assertEquals(highEntropy("SwampifyCandidateSetV1Schema"), false);
  assertEquals(highEntropy("aB3dE5fG7hJ9kL1mN3pQ5rS7tU9"), true);
});

Deno.test("redactProse: a random key with fewer than two digits is masked", () => {
  const ctx = { cwd: "/repo" };
  // The shape a property run found leaking through a call excerpt: one
  // digit, so the two-digit rule alone let it through.
  const key = "AaBz7rQfVKeEjgWGlyMiwoPdSHvkmhNY";
  assertEquals(highEntropy(key), true);
  assertEquals(highEntropy("QfVKeEjgWGlyMiwoPdSHvkmhNYrtXbLu"), true);
  assertEquals(redactProse(`curl run ${key}`, ctx).includes(key), false);
  for (
    const id of [
      "SwampifyCandidateSetSummaryV2Schema",
      "AbstractSingletonProxyFactoryBean",
      "readSwampifyCandidateSetSummary",
      "MaxSpotPriceAsPercentageOfOptimalOnDemandPrice",
      "ReplicationConfigurationTemplate",
    ]
  ) {
    assertEquals(highEntropy(id), false, id);
  }
});

Deno.test("elideQuotedText: a raw comment shaped like a placeholder is still elided", () => {
  const raw = "ls #‹text, call kim about the merger…";
  assertEquals(elideQuotedText(raw), "ls #‹text, 33 chars›");
  // Stored text redacted again keeps only what elision can have left.
  assertEquals(elideQuotedText(raw, { stored: true }), "ls #‹text, 33 chars›");
  for (
    const cut of [
      "ls #‹te…",
      "ls #…",
      "ls #‹text, 12 ch…",
      "ls #‹text, 9 chars›…",
    ]
  ) {
    assertEquals(elideQuotedText(cut, { stored: true }), cut);
  }
  // A cut placeholder is only ever at the very end of the text.
  assertEquals(
    elideQuotedText("ls #‹te…\nls", { stored: true }),
    "ls #‹text, 4 chars›\nls",
  );
  assertEquals(
    elideQuotedText("ls #‹text, 5 chars›", { stored: true }),
    "ls #‹text, 5 chars›",
  );
});

// What every rule does to stored text, hashed. A change to any rule changes
// the digest, and import re-applies the rules to stored records only when
// REDACTION_VERSION moves (swamp-club#5069), so the two are pinned together.
// Never edit an existing pin: bump REDACTION_VERSION and add one.
const REDACTION_PINS: Readonly<Record<string, string>> = {
  "2026.11.25.1":
    "cf6e65b3055705be25b518e5ba468da555e6ce803bfbe92a171ac37d35560eb2",
};

const REDACTION_CORPUS = [
  "cat /home/alice/src/demo/models/x.yaml /home/alice/notes /home/alicebob/x",
  "ls /tmp/nix-shell.ABC/claude-1000/demo/s1/scratchpad/x.txt ~/.claude/projects/demo/s.jsonl",
  "cat /home/alice/.codex/sessions/2026/x.jsonl",
  "git show 0123456789abcdef0123456789abcdef01234567",
  "curl https://x/?k=0123456789abcdef0123456789abcdef01234567",
  "docker pull img@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "curl -H 'Authorization: Bearer abcdefghijklmnop' -H 'X-Api-Key: k1' -H 'Cookie: a=1; b=2'",
  `curl -d '{"password":"p","token":"t"}' -b sid=1 -u bob:pw https://u:p@h/x`,
  "mysql -psecret && sshpass -p pw ssh h && gh auth login <<< ghp_abcdefghijklmnopqrstuvwxyz0123",
  "aws configure set aws_secret_access_key x && gh secret set N --body v && vault kv put s a=1 b=2",
  "run --password x --client-secret 'y' DB_PASSWORD=\"two words\" AUTH=z",
  "key AKIAABCDEFGHIJKLMNOP sk-ant-abcdefghijkl xoxb-abcdefghijkl glpat-abcdefghijklmnopqrstu",
  "mail jane@example.com bob@3m.com josé@example.com jane@пример.рф jane@example.भारत",
  "mail jane%40example.com jane%2540example.com jane&#64;example.com jane&#x40;example.com",
  'mail jane\\@example.com jane\\u0040example.com jane＠example.com "jane doe"@example.com',
  "mail mary.o'neil@example.com a&b@example.com jane@example.com-fix x@example.com_v2",
  "ssh alice@10.0.2.2 josé@10.0.0.1 jane@[192.168.0.1] foo@[cafe]",
  "npm i zod@4.6.7 foo@1.2.3-beta.1 foo@1.0.0-rc.alpha && git show HEAD@{1}",
  "git commit -m 'it'\\''s done' && gh pr create --title \"T\" --body 'B' && echo \"x\" # note",
  "python3 -c 'print(1)' && node -e \"x\" && sudo -u root git commit -am 'msg'",
  "cat > f.yaml <<'EOF' && echo done\nsecret body\nEOF\nls",
  "cat <<A\nunterminated body",
  "ls #‹text, 5 chars› && echo $((1<<4))",
  "ls #‹te…",
  "ls #‹te…\nls",
];

Deno.test("REDACTION_VERSION moves whenever a redaction rule does", async () => {
  const outputs = REDACTION_CORPUS.map((c) => [
    redact(c, CTX),
    elideQuotedText(stripHeredocs(c)),
    elideQuotedText(c, { stored: true }),
  ]);
  const bytes = new TextEncoder().encode(JSON.stringify(outputs));
  const digest = [
    ...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)),
  ].map((b) => b.toString(16).padStart(2, "0")).join("");
  assertEquals(
    REDACTION_PINS[REDACTION_VERSION],
    digest,
    "The redaction rules changed: bump REDACTION_VERSION in redact.ts and pin the new version to this digest, so import redacts stored records again.",
  );
  assertEquals(
    new Set(Object.values(REDACTION_PINS)).size,
    Object.keys(REDACTION_PINS).length,
    "Each REDACTION_VERSION pins a different digest.",
  );
});
