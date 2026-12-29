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

import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * An answer can hold text that somebody else wrote. A picture would be fetched
 * as soon as it was shown, which could carry data out in its address, so it is
 * only named. A link says where it leads, and is followed only by a click.
 */
const COMPONENTS: Components = {
  img: ({ alt, src }) => (
    <span className="text-muted-foreground">
      [picture not loaded{alt ? `: ${alt}` : ""}
      {typeof src === "string" && src !== "" ? ` (${src})` : ""}]
    </span>
  ),
  a: ({ href, children }) =>
    href !== undefined && /^https?:\/\//i.test(href)
      ? (
        <>
          <a href={href} title={href} target="_blank" rel="noreferrer noopener">
            {children}
          </a>
          {children !== href && URL.canParse(href) && (
            <span className="text-muted-foreground">
              {` (${new URL(href).host})`}
            </span>
          )}
        </>
      )
      : <span>{children}</span>,
};

/** Markdown, with any HTML in it shown as text. */
export function Answer({ text }: { text: string }) {
  return (
    <div className="answer">
      <Markdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
        {text}
      </Markdown>
    </div>
  );
}

export function Json({ value }: { value: unknown }) {
  return (
    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-md border bg-muted p-3 font-mono text-xs">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}
