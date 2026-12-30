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

import { ChevronRightIcon } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { dataIn } from "../chat/steps.ts";
import { jsonCopyOf, showHidden } from "../chat/text.ts";
import type { CopyButtonFor } from "./Answer.tsx";

/** How many entries of one list or object show at first, and with each more. */
const PAGE = 100;
const LONG_STRING = 400;
const MAX_TEXT = 100_000;
const FIRST_LEVELS = 2;
const ALL = { levels: 10, entries: 1000 };

const isContainer = (value: unknown): value is object =>
  typeof value === "object" && value !== null &&
  Object.keys(value).length > 0;

/** The lists and objects to start open: the outer ones first, up to a limit. */
export function openedIn(
  value: unknown,
  levels: number,
): { open: ReadonlySet<object>; whole: boolean } {
  const open = new Set<object>();
  let entries = 0;
  let level = [value].filter(isContainer);
  for (let depth = 0; depth < levels && level.length > 0; depth++) {
    const next: object[] = [];
    for (const one of level) {
      const shown = Object.values(one).slice(0, PAGE);
      if (entries + shown.length > ALL.entries) return { open, whole: false };
      entries += shown.length;
      open.add(one);
      for (const inner of shown) if (isContainer(inner)) next.push(inner);
    }
    level = next;
  }
  return { open, whole: level.length === 0 };
}

function More({ onClick, children }: { onClick(): void; children: ReactNode }) {
  return (
    <button
      type="button"
      className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function Leaf({ value }: { value: unknown }) {
  if (typeof value !== "string") {
    return <span className="json-value">{JSON.stringify(value)}</span>;
  }
  return <TextLeaf value={value} />;
}

/** A string, and what is in it when that is JSON. */
function TextLeaf({ value }: { value: string }) {
  const [all, setAll] = useState(false);
  const [asData, setAsData] = useState(false);
  const inside = useMemo(() => dataIn(value), [value]);
  const open = useMemo(() => openedIn(inside, FIRST_LEVELS).open, [inside]);
  const long = value.length > LONG_STRING;
  const other = isContainer(inside) && (
    <>
      {" "}
      <More onClick={() => setAsData(!asData)}>
        {asData ? "Show as it was" : "Show as data"}
      </More>
    </>
  );
  if (asData) {
    return (
      <>
        <span className="text-muted-foreground">JSON in a text</span>
        {other}
        <Node value={inside} open={open} />
      </>
    );
  }
  return (
    <span className="whitespace-pre-wrap break-words">
      <span className="json-text">
        "{showHidden(long && !all ? value.slice(0, LONG_STRING) : value)}"
      </span>
      {long && (
        <>
          {" "}
          <More onClick={() => setAll(!all)}>
            {all
              ? "Show less"
              : `Show ${
                (value.length - LONG_STRING).toLocaleString("en")
              } more`}
          </More>
        </>
      )}
      {other}
    </span>
  );
}

function Node({ name, value, open }: {
  name?: string;
  value: unknown;
  open: ReadonlySet<object>;
}) {
  const container = isContainer(value);
  const [isOpen, setOpen] = useState(container && open.has(value));
  const [count, setCount] = useState(PAGE);
  const key = name !== undefined && (
    <span className="text-muted-foreground">{`${showHidden(name)}: `}</span>
  );
  if (!container) {
    return (
      <div className="min-w-0 pl-4">
        {key}
        <Leaf value={value} />
      </div>
    );
  }
  const names = Object.keys(value);
  const list = Array.isArray(value);
  const size = `${names.length.toLocaleString("en")} ${
    list ? "item" : "field"
  }${names.length === 1 ? "" : "s"}`;
  return (
    <div className="min-w-0">
      <button
        type="button"
        className="flex w-full min-w-0 items-center gap-0.5 rounded text-left hover:bg-accent"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
      >
        <ChevronRightIcon
          className={`size-3.5 shrink-0 text-muted-foreground transition-transform ${
            isOpen ? "rotate-90" : ""
          }`}
        />
        <span className="min-w-0 break-words">
          {key}
          <span className="text-muted-foreground">
            {list ? `[${size}]` : `{${size}}`}
          </span>
        </span>
      </button>
      {isOpen && (
        <div className="ml-1.5 border-l pl-2">
          {names.slice(0, count).map((one) => (
            <Node
              key={one}
              name={one}
              value={(value as Record<string, unknown>)[one]}
              open={open}
            />
          ))}
          {names.length > count && (
            <div className="pl-4">
              <More onClick={() => setCount(count + PAGE)}>
                Show more ({(names.length - count).toLocaleString("en")} left)
              </More>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Data as a tree that folds, or as text. Every key and value is only text. */
export function JsonTree(
  { value, copy, onFull, full = false }: {
    value: unknown;
    copy?: CopyButtonFor;
    /** Shows it on the whole screen. */
    onFull?(): void;
    /** It has the whole screen. */
    full?: boolean;
  },
) {
  const [asText, setAsText] = useState(false);
  // a new one draws the tree again, with that much of it open
  const [unfold, setUnfold] = useState({ levels: FIRST_LEVELS, turn: 0 });
  const { open, whole } = useMemo(() => openedIn(value, unfold.levels), [
    value,
    unfold,
  ]);
  const tree = isContainer(value);
  const text = useMemo(
    () => asText ? showHidden(JSON.stringify(value, null, 2) ?? "") : "",
    [asText, value],
  );
  const to = (levels: number) =>
    setUnfold(({ turn }) => ({ levels, turn: turn + 1 }));
  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-md border bg-muted p-3 text-xs">
      <div className="flex flex-wrap items-center gap-3">
        {tree && (
          <>
            <More onClick={() => setAsText(!asText)}>
              {asText ? "Show as a tree" : "Show as text"}
            </More>
            {!asText && (
              <>
                <More onClick={() => to(ALL.levels)}>Unfold all</More>
                <More
                  onClick={() =>
                    to(0)}
                >
                  Fold all
                </More>
              </>
            )}
          </>
        )}
        {onFull && <More onClick={onFull}>Full screen</More>}
        <span className="ml-auto">
          {copy?.("Copy JSON", () => jsonCopyOf(value))}
        </span>
      </div>
      {!asText && unfold.levels === ALL.levels && !whole && (
        <p className="text-muted-foreground">
          This is large, so its inner parts stay folded.
        </p>
      )}
      <div
        className={`min-w-0 overflow-auto font-mono leading-relaxed ${
          full ? "" : "max-h-96"
        }`}
      >
        {asText
          ? (
            <pre className="whitespace-pre-wrap break-words">
              {text.slice(0, MAX_TEXT)}
            </pre>
          )
          : <Node key={unfold.turn} value={value} open={open} />}
      </div>
      {text.length > MAX_TEXT && (
        <p className="text-muted-foreground">
          Only the start is shown. Copy takes all of it, unless it is over about
          a million characters.
        </p>
      )}
    </div>
  );
}
