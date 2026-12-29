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

import { type ReactNode, useMemo } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { codeCopyOf, type Copy, showHidden } from "../chat/text.ts";
import { highlighted } from "./highlight.ts";

/** Draws a copy button. The views that draw text are tested without one. */
export type CopyButtonFor = (label: string, copy: () => Copy) => ReactNode;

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
  code: ({ children }) => (
    <code>
      {typeof children === "string" ? showHidden(children) : children}
    </code>
  ),
};

interface Node {
  type: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

const textIn = ({ value = "", children = [] }: Node): string =>
  value + children.map(textIn).join("");

function CodeBlock({ node, copy }: { node: Node; copy?: CopyButtonFor }) {
  const text = textIn(node);
  const names = node.children?.[0]?.properties?.className;
  const language = Array.isArray(names)
    ? names.map(String).find((name) => name.startsWith("language-"))
      ?.slice("language-".length)
    : undefined;
  return (
    <div className="code-block">
      <pre><code>{highlighted(showHidden(text), language)}</code></pre>
      {copy && (
        <div className="mt-1 flex justify-end">
          {copy("Copy code", () => codeCopyOf(text))}
        </div>
      )}
    </div>
  );
}

/** Markdown, with any HTML in it shown as text. */
export function Answer(
  { text, copy }: { text: string; copy?: CopyButtonFor },
) {
  // the same components each time, or every code block would start afresh
  const components = useMemo((): Components => ({
    ...COMPONENTS,
    pre: ({ node }) => node && <CodeBlock node={node as Node} copy={copy} />,
  }), [copy]);
  return (
    <div className="answer">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </Markdown>
    </div>
  );
}
