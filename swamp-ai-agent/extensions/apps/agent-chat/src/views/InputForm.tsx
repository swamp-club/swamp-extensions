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

import {
  Badge,
  Button,
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Field as UiField,
  FieldDescription,
  FieldLabel,
  Input,
  NativeSelect,
  NativeSelectOption,
  Switch,
  Textarea,
} from "@swamp-club/ui";
import { BracesIcon, ChevronRightIcon, ListIcon } from "lucide-react";
import type { Field, FormState } from "../chat/input.ts";

/** A value as it reads in one line. */
const shown = (v: unknown) => typeof v === "string" ? v : JSON.stringify(v);

/**
 * The form for an agent's structured input, or its JSON, with problems. It
 * sits at the top of the composer; folded, it is one line naming the values.
 */
export function InputForm(props: {
  fields: Field[];
  state: FormState;
  onChange(state: FormState): void;
  /** The input as read from the form or the JSON, for the folded line. */
  value: Record<string, unknown>;
  /** The whole input as JSON, when edited that way. */
  json: string | null;
  onJson(json: string | null): void;
  /** Problems by property, "" for the input as a whole. */
  problems: Record<string, string>;
  required: boolean;
  disabled: boolean;
  open: boolean;
  onOpen(open: boolean): void;
}) {
  const problemCount = Object.keys(props.problems).length;
  const set = (name: string, value: string | boolean | undefined) =>
    props.onChange({ ...props.state, [name]: value });
  const entries = Object.entries(props.value);
  return (
    <Collapsible
      open={props.open}
      onOpenChange={props.onOpen}
      className="group border-b bg-muted/20"
    >
      <div className="flex items-center gap-2 px-3 py-1.5">
        <CollapsibleTrigger className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm">
          <ChevronRightIcon className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-90" />
          <span className="shrink-0 font-medium">Input</span>
          {props.open || entries.length === 0
            ? (
              <span className="truncate text-muted-foreground text-xs">
                {props.required ? "required" : "optional"}
              </span>
            )
            : (
              // folded: what will be sent, in one line
              <span className="flex min-w-0 gap-1 overflow-hidden">
                {entries.map(([k, v]) => (
                  <Badge
                    key={k}
                    variant="secondary"
                    className="max-w-48 shrink-0 font-mono font-normal"
                    title={`${k}: ${shown(v)}`}
                  >
                    <span className="text-muted-foreground">{k}</span>
                    <span className="truncate">{shown(v)}</span>
                  </Badge>
                ))}
              </span>
            )}
          {problemCount > 0 && (
            <Badge
              className="shrink-0"
              style={{
                background: "var(--swamp-danger)",
                color: "var(--swamp-on-accent)",
              }}
            >
              {problemCount} to fix
            </Badge>
          )}
        </CollapsibleTrigger>
        {props.open && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-7 gap-1 text-xs"
            onClick={() => props.onJson(props.json === null ? "" : null)}
            title={props.json === null
              ? "Edit the input as JSON"
              : "Edit the input as a form"}
          >
            {props.json === null
              ? <BracesIcon className="size-3.5" />
              : <ListIcon className="size-3.5" />}
            {props.json === null ? "JSON" : "Form"}
          </Button>
        )}
      </div>
      <CollapsibleContent className="max-h-[max(5rem,min(22rem,35vh))] overflow-y-auto px-3 pb-3">
        {props.json !== null
          ? (
            <UiField className="gap-1">
              <Textarea
                className="field-sizing-content min-h-24 font-mono text-xs"
                value={props.json}
                disabled={props.disabled}
                onChange={(e) => props.onJson(e.currentTarget.value)}
                aria-label="Input as JSON"
              />
              {props.problems[""] && <Problem>{props.problems[""]}</Problem>}
              {Object.entries(props.problems).filter(([k]) => k).map((
                [k, v],
              ) => <Problem key={k}>{`${k}: ${v}`}</Problem>)}
            </UiField>
          )
          : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-x-3 gap-y-2">
              {props.fields.map((f) => (
                <FieldView
                  key={f.name}
                  field={f}
                  value={props.state[f.name]}
                  problem={props.problems[f.name]}
                  disabled={props.disabled}
                  onChange={(v) => set(f.name, v)}
                />
              ))}
              {props.problems[""] && (
                <Problem className="col-span-full">
                  {props.problems[""]}
                </Problem>
              )}
            </div>
          )}
      </CollapsibleContent>
    </Collapsible>
  );
}

function Problem(
  { children, className }: { children: string; className?: string },
) {
  return (
    <p
      className={cn("text-xs", className)}
      style={{ color: "var(--swamp-danger)" }}
      role="alert"
    >
      {children}
    </p>
  );
}

function FieldView(props: {
  field: Field;
  value: string | boolean | undefined;
  problem?: string;
  disabled: boolean;
  onChange(value: string | boolean | undefined): void;
}) {
  const { field: f } = props;
  const id = `input-${f.name}`;
  const wide = f.kind === "json" || f.kind === "list";
  const text = typeof props.value === "string" ? props.value : "";
  let control;
  switch (f.kind) {
    case "boolean":
      control = f.required || f.default !== undefined
        ? (
          <Switch
            id={id}
            className="my-1.5"
            checked={props.value === true}
            disabled={props.disabled}
            onCheckedChange={(on) => props.onChange(on)}
          />
        )
        : (
          <NativeSelect
            id={id}
            size="sm"
            className="w-full"
            value={props.value === undefined ? "" : String(props.value)}
            disabled={props.disabled}
            onChange={(e) =>
              props.onChange(
                e.target.value === "" ? undefined : e.target.value === "true",
              )}
          >
            <NativeSelectOption value="">not set</NativeSelectOption>
            <NativeSelectOption value="true">true</NativeSelectOption>
            <NativeSelectOption value="false">false</NativeSelectOption>
          </NativeSelect>
        );
      break;
    case "enum":
      control = (
        <NativeSelect
          id={id}
          size="sm"
          className="w-full"
          value={text}
          disabled={props.disabled}
          onChange={(e) => props.onChange(e.target.value || undefined)}
        >
          {!f.required || text === ""
            ? (
              <NativeSelectOption value="">
                {f.required ? "choose…" : "not set"}
              </NativeSelectOption>
            )
            : null}
          {f.options!.map((o) => (
            <NativeSelectOption key={String(o)} value={String(o)}>
              {String(o)}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      );
      break;
    case "list":
    case "json":
      control = (
        <Textarea
          id={id}
          rows={2}
          className={cn(
            "field-sizing-content max-h-32 min-h-0 py-1.5 text-sm",
            f.kind === "json" && "font-mono text-xs",
          )}
          value={text}
          disabled={props.disabled}
          placeholder={f.kind === "list" ? "one per line" : "JSON"}
          onChange={(e) => props.onChange(e.currentTarget.value)}
        />
      );
      break;
    default:
      control = (
        <Input
          id={id}
          className="h-8"
          inputMode={f.kind === "text" ? undefined : "decimal"}
          value={text}
          disabled={props.disabled}
          onChange={(e) => props.onChange(e.currentTarget.value)}
          aria-invalid={props.problem ? true : undefined}
        />
      );
  }
  return (
    <UiField
      className={cn(
        "min-w-0 gap-1 [&_[data-slot=native-select-wrapper]]:w-full",
        wide && "col-span-full",
      )}
    >
      <FieldLabel htmlFor={id} className="flex items-center gap-1.5">
        <span className="font-mono text-xs">{f.name}</span>
        {f.required && (
          <span className="text-muted-foreground text-[10px]">required</span>
        )}
        <span className="text-muted-foreground text-[10px]">
          {f.kind === "list" ? `list of ${f.itemKind}` : f.kind}
        </span>
      </FieldLabel>
      {control}
      {props.problem
        ? <Problem>{props.problem}</Problem>
        : f.description && (
          <FieldDescription
            className="truncate text-xs"
            title={f.description}
          >
            {f.description}
          </FieldDescription>
        )}
    </UiField>
  );
}
