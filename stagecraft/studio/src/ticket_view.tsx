// Copyright (C) 2026 System Initiative, Inc.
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

// The ticket page, /f/<factory>/ticket/<id>: a ticket on the factory's
// tracker that no work item has taken, as the tracker recorded it, and the
// command that claims it for the factory and starts its work item. Opened
// from a Not started or Claimed card on the Board.

import { useSignals } from "@preact/signals-react/runtime";
import { startFromTicketCommand } from "./board.ts";
import {
  copyLine,
  loadTicketPage,
  ticketAt,
  ticketPage,
  ticketPageError,
  tickets,
} from "./state.ts";
import { Crumbs, TicketBody } from "./work_item_view.tsx";

/** What the command will do for this ticket, from the factory's tickets,
 * which the ticket page reads with the ticket. */
function claimNote(factory: string, id: string): string {
  const read = tickets.value;
  const data = read?.factory === factory ? read.data : null;
  const claimed = data?.supported
    ? data.claimed.find((c) => c.id === id)
    : undefined;
  if (claimed !== undefined) {
    return `Claimed as ${claimed.key} for ${claimed.factory}, but not ` +
      "started: this command starts it.";
  }
  return "This command claims the ticket and starts its work item, tied " +
    "to the ticket.";
}

export function TicketMode() {
  useSignals();
  const at = ticketAt.value;
  const held = ticketPage.value;
  const error = ticketPageError.value;
  if (at === null) return null;
  const read = held !== null && held.factory === at.factory &&
      held.id === at.id
    ? held.data
    : null;
  const ticket = read?.state === "ok" ? read.ticket : null;
  const command = startFromTicketCommand(
    ticket?.tracker ?? "<tracker>",
    ticket?.display ?? at.id,
    at.factory,
  );
  return (
    <section className="ticket-mode" id="mode-panel" aria-label="Ticket">
      <div className="item-head">
        <Crumbs board={at.factory} itemKey={ticket?.display ?? at.id} />
        <h1>
          {ticket === null
            ? (
              <>
                Ticket <span className="key">{at.id}</span>
              </>
            )
            : (
              <>
                <span className="key">{ticket.display}</span> {ticket.title}
              </>
            )}
        </h1>
      </div>
      <div className="insp ticket">
        {error !== null && (
          <p className="problem" role="alert">
            Could not read the ticket: {error}
          </p>
        )}
        {read === null
          ? error === null &&
            <p className="empty" role="status">Reading the ticket…</p>
          : read.state === "ok"
          ? (
            <>
              <h4>Start work on it</h4>
              <p className="hint">{claimNote(at.factory, at.id)}</p>
              <div className="claim">
                <code className="claim-command">{command}</code>
                <button
                  type="button"
                  className="wide"
                  onClick={() => void copyLine(command)}
                >
                  Copy
                </button>
              </div>
              <TicketBody ticket={read.ticket} factory={at.factory} />
            </>
          )
          : (
            <p className="empty">
              The factory's tracker has no record of ticket {at.id}.
            </p>
          )}
        <button
          type="button"
          className="wide"
          onClick={() => void loadTicketPage()}
        >
          Refresh
        </button>
      </div>
    </section>
  );
}
