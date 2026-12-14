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

// The Board view: a column per stage, a card per work item, filters above;
// before the first stage, the tickets no work item has taken yet.
// Keyboard: each column is one tab stop. Up and Down move between its
// cards, Left and Right to the neighbouring column's, Home and End to the
// column's first and last; Enter opens the work item. A card is a link, so
// it also opens in a new tab the usual way. Every status a card shows is
// written as text, never colour alone.

import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
} from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { useEffect, useRef } from "react";
import type {
  BoardCard,
  ClaimedCard,
  Park,
  TicketCard,
} from "../../extensions/models/_lib/engine/studio_cards.ts";
import {
  boardColumns,
  cardHead,
  CLAIMED,
  COLUMN_PAGE,
  durationText,
  heldCount,
  isClaimed,
  isStale,
  keyAsShown,
  relationText,
  showsAsRail,
  since,
  stageKey,
  stageOrder,
  type TicketColumn,
  ticketColumns,
  ticketKey,
  withoutFilled,
} from "./board.ts";
import { EdgeCue, useHidden } from "./cues.tsx";
import { routeHref } from "./route.ts";
import {
  board,
  boardError,
  boardFilter,
  clock,
  factory,
  go,
  good,
  graph,
  openedCols,
  showClaimed,
  showFinished,
  showHeld,
  shown,
  sourceError,
  tickets,
  ticketsError,
} from "./state.ts";

/** The Board scrolls across only; its columns scroll their own cards. */
const AXES = ["x"] as const;

/** Which card of each column holds the column's tab stop. */
const active = new Map<string, number>();

function parkText(p: Park): string {
  const over = `${p.count} of ${p.limit}` +
    (p.granted > 0 ? ` + ${p.granted} granted` : "");
  return p.kind === "dispatch-cap"
    ? `PARKED: dispatch cap, ${over}`
    : p.on === "exit"
    ? `PARKED: cycle limit on exit ${p.transition} (${over}), to ${p.to}`
    : `PARKED: cycle limit on ${p.to} (${over}), exit ${p.transition}`;
}

function Card(props: {
  card: BoardCard;
  stage: string;
  row: number;
  /** Whether this card holds its column's tab stop. */
  tabStop: boolean;
  stale: boolean;
}) {
  useSignals();
  const { card, stage, row, stale, tabStop } = props;
  const now = clock.value;
  const inStage = since(card.enteredAt, now);
  const waited = card.waiting === null ? null : since(card.waiting.since, now);
  const head = cardHead(card);
  const href = routeHref({ view: "work-item", key: card.key });
  const open = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    // A new tab or window opens the usual way.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    void go({ view: "work-item", key: card.key });
  };
  const classes = [
    "card",
    card.waiting !== null ? "waiting" : "",
    card.parked.length > 0 ? "parked" : "",
    stale ? "stale" : "",
    card.hold !== undefined ? "held" : "",
  ].filter((c) => c !== "").join(" ");
  const heldFor = card.hold === undefined ? null : since(card.hold.since, now);
  return (
    <li>
      <a
        className={classes}
        href={href}
        data-stage={stage}
        data-row={row}
        tabIndex={tabStop ? 0 : -1}
        onClick={open}
        onFocus={() => active.set(stage, row)}
      >
        <span className={`card-title${card.title === null ? " untitled" : ""}`}>
          {card.title ?? keyAsShown(card.key, card.trackerRef)}
        </span>
        {
          /* The key is one line, cut off; its full text stays in the card,
            so it is read out, and shows on hover and focus. */
        }
        {(head.key !== "" || head.ref !== null) && (
          <span className="card-head">
            <span className="card-key" title={head.key || undefined}>
              {head.key}
            </span>
            {head.ref !== null && (
              <span className="card-ref" title={head.ref}>{head.ref}</span>
            )}
          </span>
        )}
        <span className="card-meta">
          {inStage === null
            ? "in stage: time unknown"
            : `in stage ${durationText(inStage)}`}
          {card.cycle > 1 && ` · cycle ${card.cycle}`}
        </span>
        {card.hold !== undefined && (
          <span className="badge b-held">
            HELD by {card.hold.by}
            {heldFor !== null && ` ${durationText(heldFor)}`}:{" "}
            {card.hold.reason}
          </span>
        )}
        {card.waiting !== null && (
          <span className="badge b-wait">
            WAITING ON A PERSON{waited !== null && ` ${durationText(waited)}`}
            {card.waiting.exits.length > 0 &&
              `: ${
                card.waiting.exits.map((x) =>
                  x.gateIds.length > 0
                    ? `${x.transition} (${x.gateIds.join(", ")})`
                    : x.transition
                ).join("; ")
              }`}
          </span>
        )}
        {card.parked.map((p, i) => (
          <span className="badge b-park" key={i}>{parkText(p)}</span>
        ))}
        {card.parksPending === true && (
          <span className="card-pending">
            whether a cycle limit parks it is still being worked out
          </span>
        )}
        {stale && (
          <span className="badge b-stale">
            STALE PIN: an older definition than the factory's
          </span>
        )}
        {card.problem !== undefined && (
          <span className="card-problem">{card.problem}</span>
        )}
      </a>
    </li>
  );
}

/** A ticket no work item has taken: opens the ticket's page. */
function TicketCardView(props: {
  card: TicketCard | ClaimedCard;
  column: string;
  factory: string;
  row: number;
  tabStop: boolean;
}) {
  useSignals();
  const { card, column, factory, row, tabStop } = props;
  const filed = since(card.createdAt, clock.value);
  const route = { view: "ticket", factory, id: card.id } as const;
  const open = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    e.preventDefault();
    void go(route);
  };
  const meta = [
    card.type,
    filed === null ? null : `filed ${durationText(filed)} ago`,
  ].filter((m) => m !== null).join(" · ");
  return (
    <li>
      <a
        className="card ticket-card"
        href={routeHref(route)}
        data-stage={column}
        data-row={row}
        tabIndex={tabStop ? 0 : -1}
        onClick={open}
        onFocus={() => active.set(column, row)}
      >
        <span className="card-title">{card.title}</span>
        <span className="card-head">
          <span className="card-key" title={card.display}>{card.display}</span>
        </span>
        {meta !== "" && <span className="card-meta">{meta}</span>}
        {card.relations.length > 0 && (
          <span className="card-rel">
            {card.relations.map((r) => `${relationText(r)} ${r.display}`)
              .join(" · ")}
          </span>
        )}
        {isClaimed(card) && (
          <span className="badge b-claim">
            CLAIMED as {card.key}
            {card.factory !== factory && ` for ${card.factory}`}: start not run
          </span>
        )}
        {card.previous !== null && (
          <span className="card-meta">
            earlier: {card.previous.key} ({card.previous.stage})
          </span>
        )}
      </a>
    </li>
  );
}

/**
 * Open or close a column that shows no cards. The button pressed is
 * replaced, so focus moves to the one that undoes it: the opened column's
 * close button, or the rail.
 */
function setOpened(id: string, open: boolean) {
  const next = new Set(openedCols.value);
  if (open) next.add(id);
  else next.delete(id);
  openedCols.value = next;
  requestAnimationFrame(() =>
    document.querySelector<HTMLElement>(
      `[data-cue="${CSS.escape(id)}"] ${open ? ".rail-close" : ".rail-open"}`,
    )?.focus()
  );
}

/**
 * A column that shows no cards, as a narrow strip: its name, written down
 * the strip, and its count. Pressing it opens the column (swamp-club #3380).
 */
function Rail(props: {
  id: string;
  headingId: string;
  name: string;
  total: number;
  /** What the count is: "work item(s)", "ticket(s)". */
  noun: string;
  /** Why it shows nothing, when that is not that nothing is there. */
  note?: string;
  terminal?: boolean;
}) {
  useSignals();
  const { id, headingId, name, total, noun, note, terminal } = props;
  const label = `${name}: ${total} ${noun}${note ? `, ${note}` : ""}. Open`;
  return (
    <section
      className={`col rail${terminal ? " terminal" : ""}`}
      aria-labelledby={headingId}
      data-cue={id}
      data-cue-name={name}
    >
      <h2 id={headingId} className="rail-head">
        <button
          type="button"
          className="rail-open"
          aria-expanded="false"
          aria-label={label}
          title={label}
          onClick={() => setOpened(id, true)}
        >
          <span className="col-count">{total}</span>
          <span className="rail-name">{name}</span>
        </button>
      </h2>
    </section>
  );
}

/** In the head of a column opened from its rail: back to the rail. */
function CloseRail({ id, name }: { id: string; name: string }) {
  useSignals();
  return (
    <button
      type="button"
      className="rail-close"
      aria-expanded="true"
      aria-label={`Close ${name} to a strip`}
      title={`Close ${name} to a strip`}
      onClick={() => setOpened(id, false)}
    >
      ◂
    </button>
  );
}

/** One of the ticket columns before the first stage. */
function TicketColumnView(
  { col, factory }: { col: TicketColumn; factory: string },
) {
  useSignals();
  // "tickets-": a stage column's heading is col-<stage>, so never this.
  const id = `tickets-${col.id.slice(1)}`;
  const key = ticketKey(col.id);
  if (showsAsRail({ id: key, cards: col.cards }, openedCols.value)) {
    return (
      <Rail
        id={key}
        headingId={id}
        name={col.name}
        total={col.total}
        noun="ticket(s)"
      />
    );
  }
  return (
    <section
      className="col tickets"
      aria-labelledby={id}
      data-cue={key}
      data-cue-name={col.name}
    >
      <h2 id={id} className="col-head">
        <span className="col-name">{col.name}</span>
        <span className="col-count">
          {col.total}
          <span className="sr-only">&nbsp;ticket(s)</span>
        </span>
        {col.cards.length === 0 && <CloseRail id={key} name={col.name} />}
      </h2>
      {col.total === 0 && (
        <p className="col-note">
          {col.id === CLAIMED
            ? "no ticket is claimed and waiting to start"
            : "no tickets waiting"}
        </p>
      )}
      <ul className="col-cards">
        {col.cards.map((card, row, all) => (
          <TicketCardView
            key={card.id}
            card={card}
            column={col.id}
            factory={factory}
            row={row}
            tabStop={row ===
              Math.min(active.get(col.id) ?? 0, all.length - 1)}
          />
        ))}
      </ul>
      {col.cards.length < col.total && (
        <button
          type="button"
          className="more"
          onClick={() =>
            shown.value = {
              ...shown.value,
              [col.id]: col.cards.length + COLUMN_PAGE,
            }}
        >
          Show more ({col.total - col.cards.length} more)
        </button>
      )}
    </section>
  );
}

/** Arrow keys over the cards: within a column, and across columns. */
function onBoardKey(e: ReactKeyboardEvent<HTMLDivElement>) {
  const from = (e.target as HTMLElement).closest<HTMLAnchorElement>(
    "a.card",
  );
  if (from === null) return;
  const lists = [...e.currentTarget.querySelectorAll<HTMLElement>(
    ".col-cards",
  )].filter((l) => l.querySelector("a.card") !== null);
  const list = from.closest<HTMLElement>(".col-cards");
  const col = list === null ? -1 : lists.indexOf(list);
  if (col < 0) return;
  const cards = (l: HTMLElement) => [
    ...l.querySelectorAll<HTMLAnchorElement>("a.card"),
  ];
  const here = cards(lists[col]);
  const row = here.indexOf(from);
  let to: HTMLAnchorElement | undefined;
  switch (e.key) {
    case "ArrowDown":
      to = here[Math.min(row + 1, here.length - 1)];
      break;
    case "ArrowUp":
      to = here[Math.max(row - 1, 0)];
      break;
    case "Home":
      to = here[0];
      break;
    case "End":
      to = here.at(-1);
      break;
    case "ArrowRight":
    case "ArrowLeft": {
      const next = lists[col + (e.key === "ArrowRight" ? 1 : -1)];
      if (next === undefined) break;
      const there = cards(next);
      to = there[Math.min(row, there.length - 1)];
      break;
    }
    default:
      return;
  }
  e.preventDefault();
  if (to === undefined || to === from) return;
  from.tabIndex = -1;
  to.tabIndex = 0;
  to.focus();
}

function Filters() {
  useSignals();
  const f = boardFilter.value;
  const set = (patch: Partial<typeof f>) => {
    boardFilter.value = { ...f, ...patch };
    shown.value = {};
  };
  const check = (
    key: "waiting" | "parked" | "stalePin",
    label: string,
  ) => (
    <label className="filter">
      <input
        type="checkbox"
        checked={f[key]}
        onChange={(e) => set({ [key]: e.currentTarget.checked })}
      />
      {label}
    </label>
  );
  return (
    <div className="board-tools" role="group" aria-label="Filter work items">
      {check("waiting", "Waiting on a person")}
      {check("parked", "Parked")}
      {check("stalePin", "Stale pin")}
      <label className="filter search">
        <span>Search</span>
        <input
          type="search"
          value={f.text}
          placeholder="key or title"
          onChange={(e) =>
            set({ text: e.currentTarget.value })}
        />
      </label>
      <span className="sep" />
      {tickets.value?.data.supported && (
        <label className="filter">
          <input
            type="checkbox"
            checked={showClaimed.value}
            onChange={(e) => (showClaimed.value = e.currentTarget.checked)}
          />
          Show claimed
        </label>
      )}
      <label className="filter">
        <input
          type="checkbox"
          checked={showFinished.value}
          onChange={(e) => (showFinished.value = e.currentTarget.checked)}
        />
        Show finished
      </label>
      <label className="filter">
        <input
          type="checkbox"
          checked={showHeld.value}
          onChange={(e) => (showHeld.value = e.currentTarget.checked)}
        />
        Show held
      </label>
    </div>
  );
}

export function BoardMode() {
  useSignals();
  const box = useRef<HTMLDivElement>(null);
  const hidden = useHidden(box, AXES);
  const read = board.value;
  const g = good.value;
  const layout = graph.value;
  const currentDigest = g?.view.digest ?? null;
  const stages = layout === null || g === null ? [] : stageOrder(
    layout,
    (id) => g.definition.stages.find((s) => s.id === id)?.terminal === true,
  );
  const columns = read === null ? [] : boardColumns(stages, read.items, {
    filter: boardFilter.value,
    currentDigest,
    showFinished: showFinished.value,
    showHeld: showHeld.value,
    shown: shown.value,
  });
  const total = read?.items.length ?? 0;
  const matching = columns.reduce((n, c) => n + c.total, 0);
  const held = read === null ? 0 : heldCount(read.items);
  const heldNote = held === 0
    ? ""
    : showHeld.value
    ? ` · ${held} held`
    : ` · ${held} held, hidden`;
  // Held work items Show held hides are not counted as filtered out.
  const shownTotal = showHeld.value ? total : total - held;
  const waiting = tickets.value?.factory === factory.value
    ? tickets.value?.data ?? null
    : null;
  const ticketCols = ticketColumns(waiting, {
    filter: boardFilter.value,
    showClaimed: showClaimed.value,
    shown: shown.value,
  });
  // An opened column that now shows cards is dropped from the opened set,
  // so it is a rail again once it shows none (swamp-club #4312).
  useEffect(() => {
    const next = withoutFilled(openedCols.value, [
      ...ticketCols.map((c) => ({ id: ticketKey(c.id), cards: c.cards })),
      ...columns.map((c) => ({ id: stageKey(c.stage), cards: c.cards })),
    ]);
    if (next !== openedCols.value) openedCols.value = next;
  });
  return (
    <section className="board-mode" id="mode-panel" aria-label="Board">
      <Filters />
      {sourceError.value !== null && (
        <div className="problem">{sourceError.value}</div>
      )}
      {boardError.value !== null && (
        <div className="problem">
          The work items could not be read: {boardError.value}
        </div>
      )}
      {read !== null && read.problems.length > 0 && (
        <div className="problem">
          {read.problems.length} work item(s) could not be read in full:
          <ul>
            {read.problems.map((p) => (
              <li key={p.key}>
                <code>{p.key}</code>: {p.error}
              </li>
            ))}
          </ul>
        </div>
      )}
      {ticketsError.value !== null && (
        <div className="problem">
          The tickets with no work item could not be read: {ticketsError.value}
        </div>
      )}
      {waiting !== null && waiting.supported && waiting.problems.length > 0 && (
        <div className="problem">
          {waiting.problems.length} ticket record(s) on {waiting.tracker}{" "}
          could not be read:
          <ul>
            {waiting.problems.map((p) => (
              <li key={p.key}>
                <code>{p.key}</code>: {p.error}
              </li>
            ))}
          </ul>
        </div>
      )}
      {
        /* The count, with the edge cues either side of it: above the
          columns, so a cue never covers a column's head (swamp-club #3380). */
      }
      <div className="board-head">
        <EdgeCue
          box={box}
          hidden={hidden.x}
          axis="x"
          side="before"
          noun="column"
        />
        <p className="board-count" role="status" aria-live="polite">
          {read === null
            // A failed read says why above, not that it is still reading.
            ? factory.value === null || boardError.value !== null
              ? ""
              : "Reading work items…"
            : total === 0
            ? `No work items in ${read.factory} yet.`
            : matching === shownTotal
            ? `${shownTotal} work item(s)${heldNote}`
            : `${matching} of ${shownTotal} work item(s) match${heldNote}`}
        </p>
        <EdgeCue
          box={box}
          hidden={hidden.x}
          axis="x"
          side="after"
          noun="column"
        />
      </div>
      <div className="board" ref={box} onKeyDown={onBoardKey}>
        {factory.value !== null &&
          ticketCols.map((col) => (
            <TicketColumnView
              key={col.id}
              col={col}
              factory={factory.value!}
            />
          ))}
        {columns.map((col) => {
          const id = `col-${col.stage}`;
          const key = stageKey(col.stage);
          const finished = col.terminal && !showFinished.value;
          const hiddenNote = finished && col.total > 0
            ? "finished: Show finished lists them"
            : undefined;
          if (
            showsAsRail({ id: key, cards: col.cards }, openedCols.value)
          ) {
            return (
              <Rail
                key={col.stage}
                id={key}
                headingId={id}
                name={col.stage}
                total={col.total}
                noun="work item(s)"
                note={hiddenNote}
                terminal={col.terminal}
              />
            );
          }
          return (
            <section
              className={`col${col.terminal ? " terminal" : ""}${
                col.known ? "" : " unknown"
              }`}
              key={col.stage}
              aria-labelledby={id}
              data-cue={key}
              data-cue-name={col.stage}
            >
              <h2 id={id} className="col-head">
                <span className="col-name">{col.stage}</span>
                <span className="col-count">
                  {col.total}
                  <span className="sr-only">&nbsp;work item(s)</span>
                </span>
                {col.cards.length === 0 && (
                  <CloseRail id={key} name={col.stage} />
                )}
              </h2>
              {!col.known && (
                <p className="col-note">
                  not in the factory's current definition
                </p>
              )}
              {hiddenNote !== undefined && (
                <p className="col-note">{hiddenNote}</p>
              )}
              <ul className="col-cards">
                {col.cards.map((card, row, all) => (
                  <Card
                    key={card.key}
                    card={card}
                    stage={col.stage}
                    row={row}
                    tabStop={row ===
                      Math.min(active.get(col.stage) ?? 0, all.length - 1)}
                    stale={isStale(card, currentDigest)}
                  />
                ))}
              </ul>
              {col.cards.length < col.total && !finished && (
                <button
                  type="button"
                  className="more"
                  onClick={() =>
                    shown.value = {
                      ...shown.value,
                      [col.stage]: col.cards.length + COLUMN_PAGE,
                    }}
                >
                  Show more ({col.total - col.cards.length} more)
                </button>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
