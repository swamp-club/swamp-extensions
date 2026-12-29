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

import { Button, cn, Spinner, Textarea } from "@swamp-club/ui";
import { SendHorizontalIcon } from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import {
  blockerIn,
  type FormState,
  formState,
  inputFields,
  inputRequired,
  isEmptyInput,
  readForm,
  validateInput,
} from "../chat/input.ts";
import { isObj } from "../chat/model.ts";
import { InputForm } from "./InputForm.tsx";

type Input = Record<string, unknown>;

function readJson(
  text: string,
): { value: Input; errors: Record<string, string> } {
  if (text.trim() === "") return { value: {}, errors: {} };
  try {
    const value: unknown = JSON.parse(text);
    if (isObj(value)) return { value, errors: {} };
    return { value: {}, errors: { "": "the input must be a JSON object" } };
  } catch {
    return { value: {}, errors: { "": "not valid JSON" } };
  }
}

/** The message box, with a form above it when the agent takes input. */
export function Composer(props: {
  agent: string;
  inputSchema?: Input;
  /** What this conversation last sent, to start the form from. */
  lastInput?: Input;
  /** Why nothing can be sent now. */
  blocked?: string;
  busy: boolean;
  /**
   * Set while the box should get the focus back. The first answer of a
   * conversation opens it, which makes a new one of these, so it is kept above.
   */
  refocus: RefObject<boolean>;
  /** Resolves false when the question was not taken, so its text comes back. */
  onSend(question: string | undefined, input?: Input): Promise<boolean>;
}) {
  const schema = props.inputSchema;
  const fields = useMemo(() => inputFields(schema), [schema]);
  const required = inputRequired(schema);
  const [text, setText] = useState("");
  // the form's own state only once somebody changed it
  const [edited, setEdited] = useState<FormState>();
  const [json, setJson] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [opened, setOpened] = useState<boolean>();
  const form = edited ?? formState(fields, props.lastInput);
  const open = opened ?? (required && props.lastInput === undefined);

  const read = json === null ? readForm(fields, form) : readJson(json);
  const problems = schema === undefined
    ? {}
    : { ...validateInput(schema, read.value), ...read.errors };
  const valid = Object.keys(problems).length === 0;
  // a missing value is only a problem once sending was tried
  const shown = attempted ? problems : Object.fromEntries(
    Object.entries(problems).filter(([, problem]) => problem !== "required"),
  );
  const disabled = props.busy || props.blocked !== undefined;
  const typed = text.trim() !== "";
  const hasInput = schema !== undefined && !isEmptyInput(read.value);
  // with something missing, sending opens the form at it
  const canSend = !disabled && (typed || hasInput || !valid);
  const box = useRef<HTMLTextAreaElement>(null);
  const { refocus } = props;
  useEffect(() => {
    // it can't have the focus while it is off
    if (disabled || !refocus.current) return;
    refocus.current = false;
    // unless somebody has gone to something else meanwhile
    const { activeElement, body } = document;
    if (
      activeElement === null || activeElement === body ||
      activeElement === box.current
    ) box.current?.focus();
  }, [disabled, refocus]);

  const send = async () => {
    if (!canSend) return;
    if (!valid) {
      setAttempted(true);
      setOpened(true);
      return;
    }
    setText("");
    setAttempted(false);
    setOpened(false);
    // away from the button, where another Enter would send the input again
    box.current?.focus();
    refocus.current = true;
    const taken = await props.onSend(
      typed ? text : undefined,
      hasInput ? read.value : undefined,
    );
    if (!taken) setText((now) => now === "" ? text : now);
  };

  return (
    <form
      className="mx-auto w-full max-w-3xl px-4 pb-4"
      // Enter in a field submits. The form keeps its last input, so that would
      // ask and pay for the same thing again: only the button sends it
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="overflow-hidden rounded-md border bg-background shadow-xs focus-within:ring-2 focus-within:ring-ring/50">
        {fields.length > 0 && (
          <InputForm
            fields={fields}
            state={form}
            value={read.value}
            onChange={setEdited}
            json={json}
            onJson={(next) => {
              if (next === null) {
                // back to the form, with what the JSON held
                if (Object.keys(read.errors).length === 0) {
                  setEdited(formState(fields, read.value));
                }
                setJson(null);
              } else {
                setJson(
                  next === "" && json === null
                    ? JSON.stringify(read.value, null, 2)
                    : next,
                );
              }
            }}
            problems={shown}
            required={required}
            disabled={disabled}
            open={open}
            onOpen={setOpened}
          />
        )}
        <Textarea
          ref={box}
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (
              event.key !== "Enter" || event.shiftKey ||
              event.nativeEvent.isComposing ||
              // Safari ends composing before the Enter that confirms it
              event.nativeEvent.keyCode === 229
            ) return;
            event.preventDefault();
            if (typed) void send();
          }}
          disabled={disabled}
          maxLength={20_000}
          rows={2}
          aria-label={`Ask ${props.agent}`}
          placeholder={props.blocked ??
            (fields.length > 0
              ? "Add a question (optional)…"
              : `Ask ${props.agent}…`)}
          className="max-h-60 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
        <div className="flex items-center justify-end gap-2 px-2 pb-2">
          <span
            className={cn(
              "truncate text-muted-foreground text-xs",
              attempted && !valid && "text-[var(--swamp-danger)]",
            )}
          >
            {!valid
              ? blockerIn(problems)
              : hasInput && !typed
              ? "Press Send to send only the input"
              : "Enter sends, Shift+Enter starts a new line"}
          </span>
          <Button
            type="button"
            size="icon-sm"
            disabled={!canSend}
            onClick={() => void send()}
            aria-label="Send"
          >
            {props.busy
              ? <Spinner />
              : <SendHorizontalIcon className="size-4" />}
          </Button>
        </div>
      </div>
    </form>
  );
}
