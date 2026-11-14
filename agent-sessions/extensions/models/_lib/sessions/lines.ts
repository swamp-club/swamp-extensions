/**
 * Reads a transcript line by line, so a file larger than the longest string
 * the runtime can hold (about 512 MB) is still read (swamp-club#4742).
 *
 * @module
 */

/** Bytes read from the file at a time. */
const CHUNK_BYTES = 1024 * 1024;

/**
 * The longest line kept, in bytes: well under the runtime's string limit. A
 * longer line is dropped and {@link OVERSIZE_LINE} stands in for it.
 */
export const MAX_LINE_BYTES = 256 * 1024 * 1024;

/**
 * What a dropped line reads as: not JSON, so a parser counts it as a skipped
 * line, and still one line, so the line count stays right.
 */
export const OVERSIZE_LINE = "\u0000oversize line";

const NEWLINE = 0x0a;

export interface TranscriptLinesOptions {
  /** Bytes read at a time; tests make it small. */
  readonly chunkBytes?: number;
  /** The longest line kept, in bytes; tests make it small. */
  readonly maxLineBytes?: number;
}

/**
 * The lines of a file, exactly as `text.split("\n")` gives them for its text,
 * read a chunk at a time. A line longer than the cap is replaced by
 * {@link OVERSIZE_LINE}. The newline byte is never part of a multi-byte UTF-8
 * character, so each line is decoded on its own.
 */
export function* transcriptLines(
  path: string,
  options: TranscriptLinesOptions = {},
): Generator<string> {
  const chunkBytes = options.chunkBytes ?? CHUNK_BYTES;
  const maxLineBytes = options.maxLineBytes ?? MAX_LINE_BYTES;
  // Keeps a byte-order mark, as Deno.readTextFile does.
  const decoder = new TextDecoder("utf-8", { ignoreBOM: true });
  const file = Deno.openSync(path, { read: true });
  try {
    const buf = new Uint8Array(chunkBytes);
    // The current line's bytes so far, unless it is already too long.
    let parts: Uint8Array[] = [];
    let length = 0;
    let oversize = false;
    const take = (bytes: Uint8Array) => {
      if (oversize) return;
      if (length + bytes.length > maxLineBytes) {
        oversize = true;
        parts = [];
        return;
      }
      // A copy: the buffer is reused for the next read.
      parts.push(bytes.slice());
      length += bytes.length;
    };
    const finish = (): string => {
      let line: string;
      if (oversize) line = OVERSIZE_LINE;
      else if (parts.length === 1) line = decoder.decode(parts[0]);
      else {
        const joined = new Uint8Array(length);
        let at = 0;
        for (const part of parts) {
          joined.set(part, at);
          at += part.length;
        }
        line = decoder.decode(joined);
      }
      parts = [];
      length = 0;
      oversize = false;
      return line;
    };
    while (true) {
      const n = file.readSync(buf);
      if (n === null) break;
      const chunk = buf.subarray(0, n);
      let start = 0;
      let newline = chunk.indexOf(NEWLINE);
      while (newline >= 0) {
        take(chunk.subarray(start, newline));
        yield finish();
        start = newline + 1;
        newline = chunk.indexOf(NEWLINE, start);
      }
      take(chunk.subarray(start));
    }
    // The text after the last newline, empty when the file ends with one.
    yield finish();
  } finally {
    file.close();
  }
}

/** A transcript's lines: a string split on newlines, or lines already read. */
export function linesOf(input: string | Iterable<string>): Iterable<string> {
  return typeof input === "string" ? input.split("\n") : input;
}
