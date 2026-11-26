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

/**
 * The `code` swamp reads on a vault `get()` rejection to tell a key that does
 * not exist from every other failure (credentials, permissions, network).
 */
export const SECRET_NOT_FOUND_CODE = "secret_not_found";

export class AzureKvOperationError extends Error {
  override readonly name: string;
  readonly httpStatusCode: number | undefined;
  /** {@link SECRET_NOT_FOUND_CODE} when get() found no such secret. */
  readonly code: string | undefined;

  constructor(
    message: string,
    opts: {
      name: string;
      cause?: unknown;
      httpStatusCode?: number;
      code?: string;
    },
  ) {
    super(message, { cause: opts.cause });
    this.name = opts.name;
    this.httpStatusCode = opts.httpStatusCode;
    this.code = opts.code;
  }
}

/**
 * True for the 404 Key Vault returns when a secret does not exist. Matches
 * Key Vault's own `SecretNotFound` code as well as the status, so a 404 from
 * anything else (a proxy, a mistyped vault path) is not read as a missing key.
 */
export function isAzureSecretNotFound(error: unknown): boolean {
  const e = error as { statusCode?: unknown; code?: unknown } | null;
  return e?.statusCode === 404 && e?.code === "SecretNotFound";
}

export function wrapAzureKvError(
  op: string,
  error: unknown,
): AzureKvOperationError {
  if (!(error instanceof Error)) {
    return new AzureKvOperationError(
      `${op}: ${String(error)}`,
      { name: "AzureKvOperationError" },
    );
  }

  const statusCode = (error as { statusCode?: number }).statusCode;

  return new AzureKvOperationError(
    `${op}: ${error.message}`,
    {
      name: error.name === "Error" ? "AzureKvOperationError" : error.name,
      cause: error,
      httpStatusCode: statusCode,
    },
  );
}
