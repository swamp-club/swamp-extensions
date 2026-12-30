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

import { assertEquals, assertStringIncludes } from "@std/assert";
import { failure, finalError, insteadOf } from "./errors.ts";

const isFinal = (error: Error) =>
  (error as { stopSource?: unknown }).stopSource === true;

Deno.test("failure: is final only for what an operator has to change", () => {
  for (
    const [final, text, hint] of [
      [true, "NOT_IMPLEMENTED - not supported by stream queues", "is a stream"],
      [
        true,
        "PRECONDITION_FAILED - invalid arg 'x-consumer-timeout' for queue 'orders'",
        "only quorum queues do",
      ],
      [
        false,
        "Handshake terminated by server: 403 (ACCESS-REFUSED)",
        "refused the login",
      ],
      [false, "ACCESS_REFUSED - queue 'orders' in exclusive use", "alone"],
      [false, "ACCESS_REFUSED - read access to queue", "may not read"],
      [
        false,
        "Expected ConnectionOpenOk; got <ConnectionClose channel:0>",
        "virtual host",
      ],
      [
        // has the code of the final one, and may name its setting
        false,
        "PRECONDITION_FAILED - delivery acknowledgement on channel 1 timed out. See x-consumer-timeout",
        "held longer than its ack timeout",
      ],
      [false, "NOT_FOUND - no queue 'orders' in vhost '/'", "does not exist"],
      [false, "received fatal alert: CertificateRequired", "client cert"],
      [false, "invalid peer certificate: UnknownIssuer", "trusted CA"],
      [false, "certificate not valid for name", "another host name"],
      [false, "received corrupt message", "does not speak TLS"],
      [false, "Socket closed abruptly during opening handshake", "broke off"],
      [false, "connect ECONNREFUSED 127.0.0.1:5672", "could not be reached"],
      [false, "CONNECTION_FORCED - broker forced connection closure", "FORCED"],
    ] as const
  ) {
    const error = failure("it failed", new Error(text));
    assertStringIncludes(error.message, hint);
    assertEquals(isFinal(error), final, text);
  }
});

Deno.test("failure, insteadOf: an error made from a final one is final too", () => {
  for (const make of [finalError, (text: string) => new Error(text)]) {
    const error = make("why");
    assertEquals(isFinal(error), make === finalError);
    const told = failure("it failed", error);
    assertEquals(told.message, "it failed: why");
    assertEquals(isFinal(told), isFinal(error));
    assertEquals(isFinal(insteadOf(error, "other")), isFinal(error));
  }
  for (const thrown of [undefined, null, "text"]) {
    assertEquals(isFinal(failure("it failed", thrown)), false);
  }
});
