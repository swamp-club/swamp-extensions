/**
 * Name of a `list` input that filters on something the definition also has as
 * a global argument.
 *
 * Swamp fills a method input that is left out from the global argument of the
 * same name. A filter called `name` would then hide everything but the
 * definition's own resource, without a word, so such a filter is `withName`.
 */
export function listInputName(filter: string): string {
  return `with${filter[0].toUpperCase()}${filter.slice(1)}`;
}

/** Description of a filter renamed by {@link listInputName} */
export function listInputDescription(
  filter: string,
  description?: string,
): string {
  const text = description?.trim();
  const note = `Sent to the API as \`${filter}\`.`;
  if (!text) return note;
  // Some descriptions are cut after their first line, in mid-sentence.
  return `${text}${/[.!?:;]$/.test(text) ? "" : "."} ${note}`;
}

/** Schema entry that keeps the old name of a renamed filter known */
export function oldListInputSchema(filter: string): string {
  return `${filter}: z.any().describe(${
    JSON.stringify(
      `Renamed to \`${listInputName(filter)}\`. Passing it is an error.`,
    )
  }).optional()`;
}

/**
 * Statement that refuses the old name of a renamed filter.
 *
 * Swamp passes the definition's own value under that name, so only a value
 * that differs comes from the caller. The value is not in the message, since a
 * global argument can come from a vault. Comparing as text is enough: the two
 * are the same value unless the caller gave one.
 */
export function oldListInputCheck(filter: string): string {
  const key = JSON.stringify(filter);
  return `if (args[${key}] !== undefined && String(args[${key}]) !== String(g[${key}])) throw new Error(${
    JSON.stringify(
      `list: the input \`${filter}\` is now called \`${
        listInputName(filter)
      }\``,
    )
  });`;
}
