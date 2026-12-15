import { assert, assertEquals } from "@std/assert";
import { generateAwsCredentialSource } from "./awsCredentials.ts";

// The credential utilities are emitted as source text. Write the exported
// variant to a temp file and import it, so the tests run the code every
// extension and generated model actually ships.

type Kind =
  | "session-expired"
  | "credentials-unavailable"
  | "token-expired"
  | "credentials-rejected"
  | "other";

interface CredentialLib {
  classifyAwsCredentialError: (
    code: string | undefined,
    status: number | undefined,
    message?: string,
  ) => Kind;
  formatAwsCredentialHint: (
    kind: Kind,
    awsProfile: string | undefined,
    context: string,
  ) => string | undefined;
}

async function importCredentialLib(): Promise<CredentialLib> {
  const tmp = await Deno.makeTempFile({ suffix: ".ts" });
  try {
    await Deno.writeTextFile(
      tmp,
      generateAwsCredentialSource({ exported: true, includePreflight: false }),
    );
    return await import(
      `file://${tmp}?v=${crypto.randomUUID()}`
    ) as CredentialLib;
  } finally {
    await Deno.remove(tmp);
  }
}

const lib = await importCredentialLib();

// Error messages copied verbatim from the SDK versions locked by the
// extensions (@aws-sdk/credential-provider-sso 3.974.0,
// @aws-sdk/token-providers 3.1190.0, @aws-sdk/credential-provider-node
// 3.973.0). A rewording in a later SDK fails here instead of silently
// changing which hint users see.
const SSO_REFRESH =
  "To refresh this SSO session run aws sso login with the corresponding profile.";
const TOKEN_REFRESH =
  "To refresh this SSO session run 'aws sso login' with the corresponding profile.";

const SSO_SESSION_MESSAGES = [
  `The SSO session associated with this profile has expired. ${SSO_REFRESH}`,
  `The SSO session associated with this profile is invalid. ${SSO_REFRESH}`,
  `The SSO token has expired and could not be refreshed. ${SSO_REFRESH}`,
  `The SSO token has expired and could not be refreshed. Token is expired. ${TOKEN_REFRESH}`,
  `The SSO session token associated with profile=dev was not found or is invalid. ${TOKEN_REFRESH}`,
  `Token is expired. ${TOKEN_REFRESH}`,
];

// Credential-provider failures that have nothing to do with an SSO session.
const NON_SSO_MESSAGES = [
  // What an instance-profile host sees when IMDS times out or is throttled:
  // the default chain swallows the IMDS error and throws this (swamp-club
  // #5727, #5729).
  "Could not load credentials from any providers",
  "Unable to find environment variable credentials.",
  "Invalid response received from instance metadata service.",
  "TimeoutError from instance metadata service",
  // SSO configuration errors: aws sso login does not fix these.
  "Profile dev is not configured with SSO credentials.",
  "Conflicting SSO region",
  "Incomplete configuration. The fromSSO() argument hash must include ",
  "",
];

for (const message of SSO_SESSION_MESSAGES) {
  Deno.test(`classify: SSO session message → session-expired: ${message}`, () => {
    assertEquals(
      lib.classifyAwsCredentialError(
        "CredentialsProviderError",
        undefined,
        message,
      ),
      "session-expired",
    );
  });
}

for (const message of NON_SSO_MESSAGES) {
  Deno.test(`classify: non-SSO provider message → credentials-unavailable: ${JSON.stringify(message)}`, () => {
    assertEquals(
      lib.classifyAwsCredentialError(
        "CredentialsProviderError",
        undefined,
        message,
      ),
      "credentials-unavailable",
    );
    assertEquals(
      lib.classifyAwsCredentialError("ProviderError", undefined, message),
      "credentials-unavailable",
    );
  });
}

Deno.test("classify: CredentialsProviderError without a message → credentials-unavailable", () => {
  assertEquals(
    lib.classifyAwsCredentialError("CredentialsProviderError", undefined),
    "credentials-unavailable",
  );
});

Deno.test("classify: TokenProviderError → session-expired", () => {
  assertEquals(
    lib.classifyAwsCredentialError("TokenProviderError", undefined),
    "session-expired",
  );
});

Deno.test("classify: expired temporary credentials → token-expired", () => {
  // S3 says ExpiredToken; JSON-protocol services say ExpiredTokenException.
  assertEquals(
    lib.classifyAwsCredentialError("ExpiredToken", 400),
    "token-expired",
  );
  assertEquals(
    lib.classifyAwsCredentialError("ExpiredTokenException", 400),
    "token-expired",
  );
});

Deno.test("classify: rejected credentials and everything else are unchanged", () => {
  assertEquals(
    lib.classifyAwsCredentialError("InvalidAccessKeyId", 403),
    "credentials-rejected",
  );
  assertEquals(
    lib.classifyAwsCredentialError("SignatureDoesNotMatch", 403),
    "credentials-rejected",
  );
  assertEquals(
    lib.classifyAwsCredentialError("AccessDenied", 403),
    "credentials-rejected",
  );
  assertEquals(lib.classifyAwsCredentialError("AccessDenied", 401), "other");
  assertEquals(lib.classifyAwsCredentialError("NoSuchKey", 404), "other");
  assertEquals(lib.classifyAwsCredentialError(undefined, 403), "other");
});

Deno.test("hint: only session-expired tells the user to run aws sso login", () => {
  const kinds: Kind[] = [
    "credentials-unavailable",
    "token-expired",
    "credentials-rejected",
  ];
  for (const profile of [undefined, "dev"]) {
    for (const kind of kinds) {
      const hint = lib.formatAwsCredentialHint(kind, profile, "Datastore");
      assert(hint !== undefined, `${kind} should have a hint`);
      assert(
        !/sso/i.test(hint.replace("or SSO profile", "")),
        `${kind} hint must not point at SSO: ${hint}`,
      );
    }
    const sso = lib.formatAwsCredentialHint(
      "session-expired",
      profile,
      "Datastore",
    );
    assert(sso?.includes("aws sso login"));
  }
  assertEquals(
    lib.formatAwsCredentialHint("other", "dev", "Datastore"),
    undefined,
  );
});

Deno.test("hint: credentials-unavailable names the chain and defers to the SDK reason", () => {
  const hint = lib.formatAwsCredentialHint(
    "credentials-unavailable",
    undefined,
    "Datastore",
  );
  assertEquals(
    hint,
    "Datastore could not load AWS credentials from the credential chain " +
      "(environment, shared config or SSO profile, web identity, container " +
      "or instance metadata); the SDK's reason follows.",
  );
});

Deno.test("hint: token-expired names the profile when there is one", () => {
  assertEquals(
    lib.formatAwsCredentialHint("token-expired", "dev", "Model"),
    "Model temporary AWS credentials expired: refresh profile 'dev', then retry.",
  );
  assertEquals(
    lib.formatAwsCredentialHint("token-expired", undefined, "Model"),
    "Model temporary AWS credentials expired: refresh the source that issued them, then retry.",
  );
});
