/**
 * Redaction and call text for agent session records. A record never holds
 * transcript content: a call's text is only its target (a command line, a
 * path, a skill name or a URL), chosen per tool by an allowlist, then
 * redacted and capped. The rules follow the agent observation prototype's
 * `redact()`, generalised off its author's machine.
 *
 * @module
 */

import { actionTarget, type CallAction } from "./classify/action.ts";
import { AGENT_SESSION_LIMITS } from "./contract/session_record.ts";

/** Where a session ran, so its paths can be made relative or masked. */
export interface RedactContext {
  /** The session's working directory; paths under it become relative. */
  readonly cwd: string;
  /** The user's home directory; it becomes `~`. */
  readonly home?: string;
  /** The harnesses' transcript roots; paths under them become `$HARNESS_LOGS/…`. */
  readonly logDirs?: readonly string[];
}

const REDACTED = "‹redacted›";

/**
 * The version of the redaction rules, bumped whenever a rule changes (and
 * only then). A session record carries it in its `redaction` tag; import
 * re-applies the rules to every stored record whose tag is absent or older,
 * so one whose transcript is gone is not left holding what an older rule
 * missed (swamp-club#5069). CalVer, compared part by part as numbers
 * (2026.11.25.1 is newer than 2026.11.3.1), never as strings.
 */
export const REDACTION_VERSION = "2027.01.01.1";

/** Tag key that carries the redaction version a session record was written under. */
export const REDACTION_TAG = "redaction";

// A heredoc and its body, as the prototype's strip_heredocs matches it: the
// body is file content, so only the marker and the rest of its line stay. An
// empty body matches too. `<<<` is a here-string, not a heredoc.
// A shift inside shell arithmetic, $((1<<n)), is not a heredoc.
const HEREDOC =
  /(?<!<|\$\(\([^)\n]*)<<(?!<)-?\s*['"]?([A-Za-z_]\w*)['"]?([^\n]*)\n(?:.*?\n)?[ \t]*\1[ \t]*(?=\n|$)/gs;

// A heredoc left without its terminator (an interrupted command): its body
// runs to the end, so everything after its line is dropped.
const OPEN_HEREDOC =
  /(?<!<|\$\(\([^)\n]*)<<(?!<|EOF …)-?\s*['"]?([A-Za-z_]\w*)['"]?([^\n]*)\n[\s\S]*$/;

// The harness's per-session scratch folder, e.g.
// /tmp/nix-shell.ABC/claude-1000/<project>/<session>/scratchpad/x.txt. It ends
// at a shell separator, so the command chained after it stays a command.
const SCRATCH =
  /(?:\/tmp|\/var\/folders\/[^\s'"]+?)\/(?:[\w.-]+\/)?claude-\d+\/[^\s'";&|()<>]+/g;

// A 40-hex string is shortened where it reads as a git SHA (a git command,
// a ref after @ or #, a /commit/ URL, sha1:); elsewhere it may be a key, and
// is redacted. A 64-hex string is shortened only as a sha256 digest. A longer
// hex run (a URL signature) is always redacted.
const SHA1_HEX = /\b[0-9a-f]{40}\b/g;
const SHA_CONTEXT = /(?:^|[\s;&|(])(?:git|gh|jj)\s/;
const SHA_PREFIX = /(?:[@#]|\/commits?\/|sha1:|\.\.)$/;
const SHA256_HEX = /(sha256:)?\b([0-9a-f]{64})\b/gi;
const LONG_HEX = /\b[0-9a-f]{65,}\b/gi;

// A secret's value: a quoted string or one word.
const VALUE = `(?:'[^']*'|"[^"]*"|[^\\s'"]+)`;

// An HTTP credential in a header or after a scheme name.
const AUTH_HEADER =
  /\b(authorization:\s*|proxy-authorization:\s*)(bearer|basic|token|digest)?\s*[^\s'"]+/gi;
const BEARER = /\bbearer\s+[A-Za-z0-9._~+/=-]{8,}/gi;

// Any other header whose name says it carries a secret: X-Api-Key: …,
// PRIVATE-TOKEN: …, x-goog-api-key: ….
const KEY_HEADER =
  /\b([\w-]*(?:api-?key|token|secret|password|session|x-auth)[\w-]*:\s*)[^\s'"]+/gi;

// A cookie header's whole value, which is a list: Cookie: a=1; b=2.
const COOKIE_HEADER = /\b((?:set-)?cookie:\s*)[^'"\n]+/gi;

// A secret in a JSON body, quoted or with escaped quotes inside a shell
// string: -d '{"password":"x"}', -d "{\"token\": \"x\"}".
const JSON_SECRET =
  /("(?:[\w-]*(?:password|passwd|token|secret|api_?key|apikey|access_?key|private_?key|cookie)[\w-]*)"\s*:\s*)"(?:[^"\\]|\\.)*"/gi;
const ESCAPED_JSON_SECRET =
  /(\\"(?:[\w-]*(?:password|passwd|token|secret|api_?key|apikey|access_?key|private_?key|cookie)[\w-]*)\\"\s*:\s*)\\"(?:[^"\\]|\\[^"])*\\"/gi;

// curl's cookie flag: -b 'session=x', --cookie x.
const CURL_COOKIE =
  /(\bcurl\b[^\n|;&]*?\s(?:-b|--cookie)(?:\s+|=))(?:'[^']*'|"[^"]*"|[^\s'"]+)/g;

// A secret passed as a flag's value, quoted or not, including flags that
// only end in a secret's name: --password x, --client-secret 'x', --db-password=x.
const SECRET_FLAG = new RegExp(
  `((?:^|\\s)--?(?:[A-Za-z0-9]+[-_])*(?:password|passwd|token|secret|api-?key|access-?key|private-?key))(\\s+|=)(?![-<])${VALUE}`,
  "gi",
);

// An assignment to a secret-named variable, quoted or not:
// DB_PASSWORD="correct horse", -e POSTGRES_PASSWORD='two words', AUTH=x.
const KEY_VALUE = new RegExp(
  `(token|secret|passwd|password|passphrase|pass|credentials?|creds?|auth|key|signature|sig)=${VALUE}`,
  "gi",
);

// curl and friends: -u user:password, --user=user:password.
const USER_PASS =
  /((?:^|\s)(?:-u|--user)(?:\s+|=))(['"]?)([^\s:'"]+):[^\s'"]+\2/g;

// A password in a URL: postgres://admin:hunter2@host/db.
// It runs to the last @ of the URL, so a password holding / or @ is masked
// whole.
const URL_PASSWORD = /\b([a-z][a-z0-9+.-]*:\/\/[^\s:/@'"]+:)[^\s'"]*@/gi;

// A here-string feeds its word to stdin, often a token: gh auth login <<< ghp_…
const HERE_STRING = /<<<\s*(?:'[^']*'|"[^"]*"|\S+)/g;

// A password glued to -p, or after it: mysql -psecret, docker login -p x,
// sshpass -p x.
const DASH_P_PASSWORD = new RegExp(
  `(\\b(?:mysql|mysqldump|mysqladmin|mariadb|sshpass|login)\\b[^\\n|;&]*?\\s-p)(\\s*)(?!-)${VALUE}`,
  "g",
);

// Secrets given as a positional value: aws configure set aws_secret_access_key
// x, npm config set //host/:_authToken x, gh secret set NAME --body x, and
// every key=value of vault kv put or vault write.
const CONFIG_SET = new RegExp(
  `(\\b(?:configure|config)\\s+set\\s+[^\\s=]*(?:secret|password|passwd|token|key)[^\\s=]*\\s+)(?![-<])${VALUE}`,
  "gi",
);
const GH_SECRET_BODY = new RegExp(
  `(\\bsecret\\s+set\\s+\\S+\\s+(?:--body|-b)(?:\\s+|=))${VALUE}`,
  "g",
);
const VAULT_WRITE = /\bvault\s+(?:kv\s+put|kv\s+patch|write)\b[^\n|;&]*/g;
const VAULT_PAIR = new RegExp(`(\\s[\\w.-]+=)(?!@)${VALUE}`, "g");

// Well-known provider token shapes, wherever they appear.
const PROVIDER_TOKEN =
  /(?<![A-Za-z0-9])(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-ant-[A-Za-z0-9_-]{10,}|sk-[A-Za-z0-9_-]{20,}|xox[abposr]-[A-Za-z0-9-]{10,}|A[KS]IA[0-9A-Z]{16}|glpat-[A-Za-z0-9_-]{20,})/g;

// A PEM private key, whole or only its first line; a quote right after that
// line means a search for the marker, not a key. This and the next rules
// ignore case, since an assessment label is made from a lower-cased key.
const PEM_PRIVATE_KEY =
  /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----(?!['"])(?:[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----|[\s\S]*$)/gi;

// A JSON Web Token: three base64url parts, the first a JSON header.
const JWT =
  /(?<![A-Za-z0-9])eyJ[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]{4,}/gi;

// Shapes that carry no keyword: Google API keys and OAuth tokens, Stripe keys,
// Hugging Face, npm, PyPI, Shopify, Docker and SendGrid tokens.
const KEYLESS_TOKEN =
  /(?<![A-Za-z0-9])(?:AIza[0-9A-Za-z_-]{35}|ya29\.[0-9A-Za-z_-]{20,}|(?:sk|rk|pk)_(?:live|test)_[0-9A-Za-z]{16,}|hf_[0-9A-Za-z]{30,}|npm_[0-9A-Za-z]{36,}|pypi-AgE[0-9A-Za-z_-]{40,}|shp(?:at|ca|pa|ss)_[0-9a-f]{32}|dckr_(?:pat|oat)_[0-9A-Za-z_-]{20,}|SG\.[0-9A-Za-z_-]{16,}\.[0-9A-Za-z_-]{32,})/gi;

// A chat webhook, whose path is its credential: Slack, Discord.
const WEBHOOK_URL =
  /(\bhttps?:\/\/(?:hooks\.slack(?:-gov)?\.com\/(?:services|workflows|triggers)|(?:[\w-]+\.)?discord(?:app)?\.com\/api(?:\/v\d+)?\/webhooks)\/)[^\s'";&|()<>]+/gi;

// The words between a program and its option, up to the end of its command.
// A quoted word or a continued line may hold a separator.
const ARGS = String
  .raw`(?:'[^']*'|"(?:[^"\\]|\\.)*"|\\[\s\S]|[^\n|;&()\`'"\\])*?`;

// One shell word, which ends at a separator as the shell reads it.
const WORD = String.raw`(?:'[^']*'|"(?:[^"\\]|\\.)*"|\\.|[^\s'";|&()<>\\])+`;

// curl's -u and -U (a proxy's), alone or ending a cluster (-su), whose value may be a bare token
// or be glued to the flag.
const CURL_USER = new RegExp(
  `(\\bcurl\\b${ARGS}\\s(?:-[A-Za-z]*[uU]\\s+|-[uU](?=[^\\s'";]{6})|--(?:proxy-)?user(?:\\s+|=)))${WORD}`,
  "g",
);

// redis-cli -a x, --pass x.
const REDIS_PASSWORD = new RegExp(
  `(\\b(?:redis|valkey)-cli\\b${ARGS}\\s(?:-a|--pass)\\s+)${WORD}`,
  "g",
);

// htpasswd with -b takes the password as its last word: after a file and a
// user, or after the user alone with -n.
const HTPASSWD = new RegExp(`\\bhtpasswd(?:[^\\S\\n]+${WORD})+`, "g");
const HTPASSWD_WORD = new RegExp(WORD, "g");

// What echo or printf pipes into a command that reads a secret from stdin.
const PIPED_SECRET =
  /(\b(?:echo|printf)\s+)[^\n|;&]*[^\n|;&\s](\s*\|(?:[^\n|;&]*\s)?(?:sudo\s+(?:-[ugpCDhrtTU]\s+[^\s-]\S*\s+|-(?![ugpCDhrtTU]\s)[\w-]+(?:=\S+)?\s+)*(?:-[A-Za-z]*S[A-Za-z]*|--stdin)(?![\w-])|chpasswd\b|passwd\s[^\n|;&]*--stdin\b|[^\n|;&]*\s--(?:password-stdin|with-token)\b))/g;

// A personal access token's variable: PAT=x, GITHUB_PAT=x. PAT also names a
// search pattern, so only a value made of token characters counts.
const PAT_VALUE =
  /((?<![A-Za-z0-9])PAT=)(?:'[\w.~+/=-]+'|"[\w.~+/=-]+"|[\w.~+/=-]+(?![^\s;|&)]))/g;

// A quoted value assigned to a secret's name in code: apiKey = 'x'.
const CODE_SECRET =
  /((?:token|secret|passwd|password|passphrase|api_?key|access_?key|private_?key|credentials?|creds?)\s*=\s*)(\\?["'])(?!\s)(?:(?!\2)[^\n])+\2/gi;

// A one-time code in a URL. `t` is often a timestamp, so it counts only on a
// path that confirms something or signs someone in.
const URL_CODE = /([?&](?:code|otp)=)[^\s&#'"]+/gi;
const URL_LINK_TOKEN =
  /(\/[\w.~%-]*(?:reset|verif|confirm|invit|magic|activat|log-?in|sign-?in)[^\s?#'"]*\?(?:[^\s#'"]*&)?t=)[^\s&#'"]+/gi;

/** Masks the password of an `htpasswd -b` command. */
function maskHtpasswd(command: string): string {
  const words = [...command.matchAll(HTPASSWD_WORD)].slice(1);
  let flags = "";
  let i = 0;
  while (i < words.length && words[i][0].startsWith("-")) {
    const flag = words[i++][0];
    flags += flag;
    // -C and -r take a number.
    if (/[Cr]$/.test(flag)) i++;
  }
  if (!flags.includes("b")) return command;
  const password = words[i + (flags.includes("n") ? 1 : 2)];
  if (password === undefined) return command;
  return command.slice(0, password.index) + REDACTED +
    command.slice(password.index + password[0].length);
}

/** Masks a `user:password` or a bare token, keeping the user and the quotes. */
function maskUserPass(value: string): string {
  const quote = /^['"]/.exec(value)?.[0] ?? "";
  const inner = quote ? value.slice(1, -1) : value;
  const colon = inner.indexOf(":");
  // A user alone, as an email, is left to the email rule.
  if (colon < 0 && /@[\w-]+\./.test(inner)) return value;
  // An API key given as the user has nothing after its colon.
  if (colon === inner.length - 1 && colon > 0) {
    return `${quote}${REDACTED}:${quote}`;
  }
  return colon < 0
    ? REDACTED
    : `${quote}${inner.slice(0, colon + 1)}${REDACTED}${quote}`;
}

// A path ends where no file-name character follows, so <cwd>-two or
// /home/alicebob is not the cwd or the home it starts with.
const PATH_END = "(?![\\w.-])";

// An email in any script (swamp-club#4508). A local part is a run of letters,
// marks and digits in any script and ._%+-, with ' & ~ ! # allowed between
// two of them (mary.o'neil). It leaves out quotes, = and /, so a quoted
// address keeps its quotes and email=<address> keeps its key. A quoted local
// part ("jane doe") must not follow a local-part character, and its text must
// neither start nor end with a space, so it never runs from one quoted
// argument's closing quote to the next one's opening quote.
const LOCAL_CHAR = String.raw`[\p{L}\p{M}\p{N}._%+-]`;
const EMAIL_LOCAL = String
  .raw`(?:(?<!${LOCAL_CHAR})"(?:[^"\s]|[^"\s][^"\n]{0,62}[^"\s])"|${LOCAL_CHAR}+(?:['&~!#]${LOCAL_CHAR}+)*)`;
// An at sign: plain, escaped by backslashes (\@), URL-encoded once or more
// (%40, %2540), an HTML entity (&#64;, &#x40;), a \u0040 escape, or
// fullwidth (＠).
const EMAIL_AT = String
  .raw`(?:\\*@|%(?:25)*40|&#(?:0*64|x0*40);|\\+u0040|[＠﹫])`;
// The domain's labels may start with a digit (3m.com), but its TLD is
// punycode or a letter then letters and marks (.com, .рф, .भारत). That TLD is
// what keeps a versioned specifier such as zod@4.6.7 or @std/path@1.1.4 from
// reading as an email. A hyphen, an underscore or a digit may follow the TLD,
// as in a branch named jane@example.com-fix or a file named
// export_jane@example.com_v2.
const EMAIL_LABEL = String.raw`[\p{L}\p{M}\p{N}_-]+`;
const EMAIL = new RegExp(
  String
    .raw`${EMAIL_LOCAL}${EMAIL_AT}(?:${EMAIL_LABEL}\.)+(?:xn--[a-z0-9-]+|\p{L}[\p{L}\p{M}]+)(?![\p{L}\p{M}])`,
  "giu",
);

// A login at an IP address (ssh user@10.0.2.2), bare or as a bracketed
// literal (user@[192.168.0.1], user@[IPv6:2001:db8::1]), which names a local
// user as an email names a person. Its local part and at sign are an email's;
// a bracketed literal holds a dot or a colon, so foo@[cafe] is kept.
const USER_AT_IP = new RegExp(
  String
    .raw`${EMAIL_LOCAL}${EMAIL_AT}(?:(?:\d{1,3}\.){3}\d{1,3}\b|\[(?:IPv6:)?[0-9A-F]*[.:][0-9A-F:.]*\])`,
  "giu",
);

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function trimSlash(p: string): string {
  return p.length > 1 ? p.replace(/[\\/]+$/, "") : p;
}

/** Replaces heredoc bodies with `<<EOF … EOF`, keeping the rest of the line. */
export function stripHeredocs(text: string): string {
  return text
    .replace(HEREDOC, (_m, _tag, rest) => `<<EOF … EOF${rest}`)
    .replace(OPEN_HEREDOC, (_m, _tag, rest) => `<<EOF …${rest}`);
}

/** Applies every redaction rule to one piece of call text. */
export function redact(text: string, ctx: RedactContext): string {
  let s = text.replace(PEM_PRIVATE_KEY, () => REDACTED);
  // The harness's own folders first: they can sit under the cwd or home.
  s = s.replace(SCRATCH, () => "$SCRATCH");
  for (const dir of ctx.logDirs ?? []) {
    const root = trimSlash(dir);
    if (root.length <= 1) continue;
    s = s.replace(
      new RegExp(`${escapeRegExp(root)}(?:/[^\\s'"]*)?`, "g"),
      () => "$HARNESS_LOGS/…",
    );
  }
  s = s.replace(
    /~\/(?:\.claude\/projects|\.codex\/sessions)\/[^\s'"]+/g,
    () => "$HARNESS_LOGS/…",
  );
  const cwd = trimSlash(ctx.cwd);
  if (cwd.length > 1) {
    // Only at a path boundary, so a sibling such as <cwd>-two is left alone.
    s = s.replace(
      new RegExp(`${escapeRegExp(cwd)}(?:/|${PATH_END})`, "g"),
      (m) => m.endsWith("/") ? "" : ".",
    );
  }
  if (ctx.home && trimSlash(ctx.home).length > 1) {
    s = s.replace(
      new RegExp(
        `${escapeRegExp(trimSlash(ctx.home))}(?:(?=/)|${PATH_END})`,
        "g",
      ),
      () => "~",
    );
  }
  const gitLine = SHA_CONTEXT.test(s);
  s = s.replace(
    SHA1_HEX,
    (m, offset: number, whole: string) =>
      gitLine || SHA_PREFIX.test(whole.slice(Math.max(0, offset - 8), offset))
        ? m.slice(0, 10)
        : REDACTED,
  );
  s = s.replace(LONG_HEX, () => REDACTED);
  s = s.replace(
    SHA256_HEX,
    (_m, digest, hex) => digest ? `${digest}${hex.slice(0, 10)}` : REDACTED,
  );
  s = s.replace(
    AUTH_HEADER,
    (_m, header, scheme) => `${header}${scheme ? `${scheme} ` : ""}${REDACTED}`,
  );
  s = s.replace(BEARER, `Bearer ${REDACTED}`);
  s = s.replace(COOKIE_HEADER, (_m, header) => `${header}${REDACTED}`);
  s = s.replace(KEY_HEADER, (_m, header) => `${header}${REDACTED}`);
  s = s.replace(JSON_SECRET, (_m, key) => `${key}"${REDACTED}"`);
  s = s.replace(ESCAPED_JSON_SECRET, (_m, key) => `${key}\\"${REDACTED}\\"`);
  s = s.replace(CURL_COOKIE, (_m, flag) => `${flag}${REDACTED}`);
  s = s.replace(HERE_STRING, () => `<<< ${REDACTED}`);
  s = s.replace(
    PIPED_SECRET,
    (_m, echo, reader) => `${echo}${REDACTED}${reader}`,
  );
  s = s.replace(SECRET_FLAG, (_m, flag, sep) => `${flag}${sep}${REDACTED}`);
  s = s.replace(
    USER_PASS,
    (_m, flag, quote, user) => `${flag}${quote}${user}:${REDACTED}${quote}`,
  );
  s = s.replace(
    CURL_USER,
    (m, flag) => `${flag}${maskUserPass(m.slice(flag.length))}`,
  );
  s = s.replace(REDIS_PASSWORD, (_m, flag) => `${flag}${REDACTED}`);
  s = s.replace(HTPASSWD, maskHtpasswd);
  s = s.replace(WEBHOOK_URL, (_m, before) => `${before}${REDACTED}`);
  s = s.replace(URL_PASSWORD, (_m, before) => `${before}${REDACTED}@`);
  s = s.replace(CONFIG_SET, (_m, before) => `${before}${REDACTED}`);
  s = s.replace(GH_SECRET_BODY, (_m, before) => `${before}${REDACTED}`);
  s = s.replace(
    VAULT_WRITE,
    (m) => m.replace(VAULT_PAIR, (_p, key) => `${key}${REDACTED}`),
  );
  s = s.replace(DASH_P_PASSWORD, (_m, flag, sep) => `${flag}${sep}${REDACTED}`);
  s = s.replace(PROVIDER_TOKEN, () => REDACTED);
  s = s.replace(JWT, () => REDACTED);
  s = s.replace(KEYLESS_TOKEN, () => REDACTED);
  s = s.replace(
    CODE_SECRET,
    (_m, before, quote) => `${before}${quote}${REDACTED}${quote}`,
  );
  s = s.replace(PAT_VALUE, (_m, key) => `${key}${REDACTED}`);
  s = s.replace(URL_CODE, (_m, key) => `${key}${REDACTED}`);
  s = s.replace(URL_LINK_TOKEN, (_m, before) => `${before}${REDACTED}`);
  s = s.replace(KEY_VALUE, (_m, key) => `${key}=${REDACTED}`);
  s = s.replace(EMAIL, "‹email›");
  s = s.replace(USER_AT_IP, "‹email›");
  return s;
}

// Rules for prose: the prompt text the assessment keeps as short excerpts
// and labels (swamp-club#4621). Call text never goes through them.

// The same key in prose, where code quoted in a prompt can split it across
// strings, so a quote after its first line does not clear it.
const PROSE_PRIVATE_KEY =
  /-----BEGIN [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----(?:[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY(?: BLOCK)?-----|[\s\S]*$)/gi;

// Shapes too close to ordinary words or digests for a command line: AWS key
// ids in any case, as a label lower-cases them, and Azure account keys (88
// base64 characters ending in ==, as an npm sha512 digest also is).
const PROSE_CLOUD_KEY = /\b(?:A[KS]IA[0-9A-Z]{16}|[A-Za-z0-9+/]{86}==)/gi;

// A query string that signs or authorises a URL (S3, GCS, Azure SAS, or a
// token parameter): the whole query goes.
const SIGNED_QUERY =
  /\b(https?:\/\/[^\s?#'"]+)\?([^\s#'"]*?(?:x-amz-signature|x-amz-credential|x-goog-signature|x-goog-credential|signature=|sig=|(?:^|[&?])se=|access_token=|token=|key=|auth=)[^\s#'"]*)/gi;

// A secret written out in prose: "the password is hunter2", "pin: 1234".
const PROSE_SECRET =
  /\b((?:password|passphrase|passcode|passwd|pwd|pin|secret|token|api[ -]?key|access[ -]?key)(?:\s+is|\s*[:=])\s*)(?:'[^']*'|"[^"]*"|[^\s'",;]+)/gi;

const IPV4 =
  /\b(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b/g;
const IPV6 =
  /(?<![\w:])(?:(?:[0-9a-f]{1,4}:){7}[0-9a-f]{1,4}|(?:[0-9a-f]{1,4}:){1,6}:(?:[0-9a-f]{1,4}(?::[0-9a-f]{1,4}){0,5})?|::(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})(?![\w:])/gi;

// An AWS secret access key's shape: 40 base64 characters, mixed case.
const AWS_SECRET = /(?<![A-Za-z0-9/+=])[A-Za-z0-9/+]{40}(?![A-Za-z0-9/+=])/g;

// A long run of key-like characters; kept only if it reads as text.
const LONG_TOKEN = /[A-Za-z0-9+/_=-]{24,}/g;

/** Shannon entropy in bits per character. */
function entropy(s: string): number {
  const counts = new Map<string, number>();
  for (const ch of s) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let bits = 0;
  for (const n of counts.values()) {
    const p = n / s.length;
    bits -= p * Math.log2(p);
  }
  return bits;
}

/**
 * The share of a token's letter runs, split before each capital, that are
 * one or two letters long. CamelCase words run long ("Candidate", "Set");
 * a random mix of cases breaks into short runs ("Qf", "V", "Ke").
 */
function shortRunShare(token: string): number {
  const runs = token.replace(/[^A-Za-z]/g, "").match(/[A-Z][a-z]*|^[a-z]+/g) ??
    [];
  if (runs.length === 0) return 0;
  return runs.filter((r) => r.length <= 2).length / runs.length;
}

/**
 * Whether a long token looks like a secret: upper and lower case letters
 * and at least two digits, at four or more bits per character; or, with
 * fewer digits, at 3.5 or more bits per character in mostly short case runs,
 * as a random key without digits is. Words, paths and CamelCase identifiers
 * fall short of that; a long run of acronyms ("VPCDHCPOptions") may not, and
 * then shows redacted, which costs only readability in an excerpt or label.
 */
export function highEntropy(token: string): boolean {
  if (!/[A-Z]/.test(token) || !/[a-z]/.test(token)) return false;
  if ((token.match(/\d/g) ?? []).length >= 2) return entropy(token) >= 4;
  return entropy(token) >= 3.5 && shortRunShare(token) >= 0.4;
}

/** How much prose the rules read; excerpts are far shorter. */
const PROSE_INPUT_LIMIT = AGENT_SESSION_LIMITS.textLength * 4;

/**
 * Redacts prose: every call-text rule, then the rules for secrets prose
 * carries without a flag or a header: signed URL queries, "password is …", IP addresses and other long
 * high-entropy strings.
 */
export function redactProse(text: string, ctx: RedactContext): string {
  let s = text.slice(0, PROSE_INPUT_LIMIT);
  s = s.replace(PROSE_PRIVATE_KEY, () => REDACTED);
  s = s.replace(SIGNED_QUERY, (_m, url) => `${url}?${REDACTED}`);
  s = redact(s, ctx);
  s = s.replace(PROSE_CLOUD_KEY, () => REDACTED);
  s = s.replace(
    AWS_SECRET,
    (m) =>
      /[A-Z]/.test(m) && /[a-z]/.test(m) && /[0-9/+]/.test(m) &&
        entropy(m) >= 3.5
        ? REDACTED
        : m,
  );
  s = s.replace(PROSE_SECRET, (_m, before) => `${before}${REDACTED}`);
  s = s.replace(IPV4, "‹ip›");
  s = s.replace(
    IPV6,
    (m) => (m.includes("::") || m.split(":").length >= 4) ? "‹ip›" : m,
  );
  s = s.replace(LONG_TOKEN, (m) => highEntropy(m) ? REDACTED : m);
  return s;
}

/** A call's stored text, cut to the record's cap. */
export interface CallText {
  readonly text: string;
  readonly truncated?: true;
}

/** Cuts text to the record's 1000-character cap, marking it when it was cut. */
export function capText(text: string): CallText {
  const max = AGENT_SESSION_LIMITS.textLength;
  if (text.length <= max) return { text };
  let cut = text.slice(0, max - 1);
  // Never leave half a surrogate pair at the cut.
  const last = cut.charCodeAt(cut.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) cut = cut.slice(0, -1);
  return { text: `${cut}…`, truncated: true };
}

// Every regex runs on a bounded prefix, so a call holding a huge blob (a
// minified one-liner, an inline hex dump, a giant heredoc) cannot make them
// slow. Heredocs are stripped from a larger prefix, since their bodies are
// what is dropped; redaction then reads a smaller one, with room over the
// stored cap for paths that redaction shortens.
const HEREDOC_INPUT_LIMIT = AGENT_SESSION_LIMITS.textLength * 16;
const REDACT_INPUT_LIMIT = AGENT_SESSION_LIMITS.textLength * 4;

/**
 * Cuts text to a limit, dropping a short word the cut splits, so no partial
 * token too short for the token rules to recognise stays. A cut through a
 * long blob keeps the blob's start.
 */
function cutAt(text: string, limit: number): string {
  return text.length > limit
    ? text.slice(0, limit).replace(/(^|\s)\S{1,200}$/, "$1")
    : text;
}

// Free text a command line carries: a commit message, a PR body, an inline
// script, what `echo` writes. Per program, the flags whose quoted value is
// text, not a target; `*` means every quoted argument.
const TEXT_FLAGS: ReadonlyMap<RegExp, ReadonlySet<string>> = new Map([
  [/^git$/, new Set(["-m", "--message"])],
  [/^gh$/, new Set(["--body", "-b", "--title", "-t", "--notes", "-n"])],
  [/^python(\d+(\.\d+)?)?$/, new Set(["-c"])],
  [/^node$/, new Set(["-e", "--eval", "-p", "--print"])],
  [/^deno$/, new Set(["eval"])],
  [/^ruby$/, new Set(["-e"])],
  [/^perl$/, new Set(["-e", "-E"])],
  [/^(echo|printf)$/, new Set(["*"])],
]);
// Words that run the next word as the program, and shell keywords that can
// stand before it (`then echo "x"`, `{ git commit -m 'x'; }`).
const WRAPPERS = new Set([
  "sudo",
  "env",
  "time",
  "nohup",
  "command",
  "exec",
  "nice",
  "timeout",
]);
const KEYWORDS = new Set([
  "if",
  "then",
  "else",
  "elif",
  "do",
  "while",
  "until",
  "{",
  "!",
]);
// Wrapper options that take the next word as their value (`sudo -u root`).
const WRAPPER_VALUE_OPTIONS: ReadonlyMap<string, ReadonlySet<string>> = new Map(
  [
    [
      "sudo",
      new Set(["-u", "-g", "-C", "-D", "-h", "-p", "-r", "-t", "-U", "-T"]),
    ],
    ["env", new Set(["-u", "-C", "-S", "--unset", "--chdir"])],
    ["nice", new Set(["-n"])],
    ["timeout", new Set(["-s", "-k", "--signal", "--kill-after"])],
  ],
);
const ASSIGNMENT = /^[A-Za-z_][A-Za-z0-9_]*=/;
// What elision leaves of a comment, so eliding stored text again keeps it: a
// whole placeholder, or, only where the comment runs to the end of the text,
// any start of one the cap cut, then its ellipsis (#‹te…, #…).
const ELIDED = /^‹text, \d+ chars›$/;
const ELIDED_CUT =
  /^(?:‹(?:t(?:e(?:x(?:t(?:,(?: (?:\d+(?: (?:c(?:h(?:a(?:r(?:s(?:›)?)?)?)?)?)?)?)?)?)?)?)?)?)?)?…$/;
const REDIRECT = /^(\d*[<>]{1,2}|&>{1,2})$/;
const SHORT_CLUSTER = /^-[A-Za-z]+$/;

function textFlagsOf(program: string): ReadonlySet<string> | undefined {
  const name = program.replace(/^.*[\\/]/, "").replace(/\.exe$/i, "");
  for (const [re, flags] of TEXT_FLAGS) if (re.test(name)) return flags;
  return undefined;
}

/** Whether `flag` (a word, or a word's start glued to a quote) names text. */
function isTextFlag(flags: ReadonlySet<string>, flag: string): boolean {
  if (flags.has(flag.replace(/=$/, ""))) return true;
  // A short-option cluster ending in a text flag: `-am`, `-qam`, `-m'x'`.
  return SHORT_CLUSTER.test(flag) && flags.has(`-${flag.at(-1)}`);
}

/** One simple command's scan state; a subshell or `$(…)` has its own. */
interface CommandState {
  words: string[];
  word: string;
  flags: ReadonlySet<string> | undefined;
  programSeen: boolean;
  // The wrapper last read, the words its options still take, and whether
  // timeout's duration is still to come.
  wrapper: string;
  wrapperValues: number;
  afterTimeout: boolean;
  // Where the current word's elided text starts in the output, and its length.
  textStart: number;
  textLen: number;
}

function freshCommand(): CommandState {
  return {
    words: [],
    word: "",
    flags: undefined,
    programSeen: false,
    wrapper: "",
    wrapperValues: 0,
    afterTimeout: false,
    textStart: -1,
    textLen: 0,
  };
}

/**
 * Replaces the quoted free text of a shell command line (see `TEXT_FLAGS`)
 * with its length, so a record keeps that text was there but not what it
 * said. Once part of a word is text, the rest of that word is too, so a
 * message written `'it'\''s'` is dropped whole. Comments are free text as
 * well. A quoted string may span lines; one left open runs to the end of the
 * text, so an unbalanced quote is dropped rather than kept. Unquoted words,
 * redirect targets and the commands of `sh -c` are kept: they are targets.
 * With `stored`, for a record's stored text redacted again, a comment that is
 * already a placeholder (whole, or cut by the cap) is kept as it is.
 */
export function elideQuotedText(
  text: string,
  options: { readonly stored?: boolean } = {},
): string {
  let out = "";
  let i = 0;
  const stack: CommandState[] = [];
  let st = freshCommand();
  const placeholder = (n: number) => `‹text, ${n} chars›`;
  // Adds `n` characters of text to the current word's elided run.
  const addText = (n: number) => {
    if (st.textStart < 0) {
      st.textStart = out.length;
      st.textLen = n;
    } else {
      out = out.slice(0, st.textStart);
      st.textLen += n;
    }
    out += placeholder(st.textLen);
    st.word += "‹text›";
  };
  const endWord = () => {
    st.textStart = -1;
    const w = st.word;
    st.word = "";
    if (w === "") return;
    st.words.push(w);
    if (st.programSeen) return;
    if (st.wrapperValues > 0) {
      st.wrapperValues--;
      return;
    }
    if (ASSIGNMENT.test(w) || KEYWORDS.has(w)) return;
    if (WRAPPERS.has(w)) {
      st.wrapper = w;
      st.afterTimeout = w === "timeout";
      return;
    }
    if (w.startsWith("-") && st.wrapper !== "") {
      if (WRAPPER_VALUE_OPTIONS.get(st.wrapper)?.has(w)) st.wrapperValues = 1;
      return;
    }
    if (st.afterTimeout) {
      // timeout's duration.
      st.afterTimeout = false;
      return;
    }
    st.programSeen = true;
    st.flags = textFlagsOf(w);
  };
  const endCommand = () => {
    endWord();
    st = freshCommand();
  };
  // Whether a quote starting now is free text: an argument of echo, or the
  // value of a text flag (`-m 'x'`, `--body='x'`, `-m'x'`), never a
  // redirect's target.
  const isText = (): boolean => {
    if (st.textStart >= 0) return true;
    if (st.flags === undefined || !st.programSeen) return false;
    if (/[<>]$/.test(st.word)) return false;
    const prev = st.words.at(-1) ?? "";
    if (st.word === "" && REDIRECT.test(prev)) return false;
    if (st.flags.has("*")) return true;
    return isTextFlag(st.flags, st.word === "" ? prev : st.word);
  };
  while (i < text.length) {
    const c = text[i];
    const ansi = c === "$" && text[i + 1] === "'";
    if (c === "'" || c === '"' || ansi) {
      const quote = ansi ? "'" : c;
      let j = i + (ansi ? 2 : 1);
      while (j < text.length && text[j] !== quote) {
        if (text[j] === "\\" && (quote === '"' || ansi)) j++;
        j++;
      }
      const closed = j < text.length && text[j] === quote;
      const body = text.slice(i + (ansi ? 2 : 1), Math.min(j, text.length));
      const end = closed ? j + 1 : text.length;
      if (isText()) addText(body.length);
      else {
        out += text.slice(i, end);
        st.word += text.slice(i, end);
      }
      i = end;
      continue;
    }
    if (c === "\\" && i + 1 < text.length) {
      if (st.textStart >= 0) addText(1);
      else {
        out += text.slice(i, i + 2);
        st.word += text.slice(i, i + 2);
      }
      i += 2;
      continue;
    }
    // A comment is free text to the end of its line.
    if (c === "#" && st.word === "") {
      endWord();
      let j = i + 1;
      while (j < text.length && text[j] !== "\n") j++;
      const body = text.slice(i + 1, j);
      // In stored text redacted again, a comment already elided stays. Only
      // there: a raw command's comment is always elided, whatever it says.
      out += options.stored &&
          (ELIDED.test(body) || (j === text.length && ELIDED_CUT.test(body)))
        ? `#${body}`
        : j > i + 1
        ? `#${placeholder(j - i - 1)}`
        : "#";
      i = j;
      continue;
    }
    // `&` in a redirection (`2>&1`, `>&2`, `&>f`) is part of the word.
    const redirectAmp = c === "&" &&
      (/[<>]$/.test(st.word) || text[i + 1] === ">");
    if (c === " " || c === "\t") endWord();
    else if (c === "(") {
      endWord();
      stack.push(st);
      st = freshCommand();
    } else if (c === ")") {
      endWord();
      st = stack.pop() ?? freshCommand();
      st.textStart = -1;
    } else if (";|&\n`".includes(c) && !redirectAmp) endCommand();
    else if (st.textStart >= 0) {
      // Unquoted text glued to an elided part of the same word.
      addText(1);
      i++;
      continue;
    } else st.word += c;
    out += c;
    i++;
  }
  return out;
}

/** A call's stored text: its allowed target, redacted and capped. */
export function callText(action: CallAction, ctx: RedactContext): CallText {
  const target = actionTarget(action);
  let cut = target.length > HEREDOC_INPUT_LIMIT;
  let text = cutAt(target, HEREDOC_INPUT_LIMIT);
  if (action.kind === "shell") text = elideQuotedText(stripHeredocs(text));
  cut ||= text.length > REDACT_INPUT_LIMIT;
  text = cutAt(text, REDACT_INPUT_LIMIT);
  const capped = capText(redact(text, ctx));
  return cut && !capped.truncated
    ? { text: capped.text, truncated: true }
    : capped;
}
