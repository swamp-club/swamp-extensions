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

// The copy box: when the clipboard refuses a Copy (a swamp app's frame may
// not write it), the text opens here, selected, for the person to copy with
// the keyboard. Focus moves into the box and back to where it was when the
// box closes, on Escape or Done.

import { useSignals } from "@preact/signals-react/runtime";
import { useEffect, useRef } from "react";
import { copyFallback } from "./state.ts";

export function CopyBox() {
  useSignals();
  const shown = copyFallback.value;
  const text = useRef<HTMLTextAreaElement | null>(null);
  const before = useRef<Element | null>(null);
  useEffect(() => {
    if (shown === null) return;
    before.current = document.activeElement;
    text.current?.focus();
    text.current?.select();
    return () => {
      const back = before.current;
      if (back instanceof HTMLElement && back.isConnected) back.focus();
    };
  }, [shown]);
  if (shown === null) return null;
  const close = () => (copyFallback.value = null);
  const mac = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform ?? "");
  return (
    <div
      className="copy-box"
      role="dialog"
      aria-modal="true"
      aria-labelledby="copy-box-title"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        close();
      }}
    >
      <h2 id="copy-box-title">{shown.what}</h2>
      <p id="copy-box-help">
        This page may not write the clipboard. The text is selected: press{" "}
        <kbd>{mac ? "⌘C" : "Ctrl+C"}</kbd> to copy it.
      </p>
      <textarea
        ref={text}
        readOnly
        value={shown.text}
        aria-describedby="copy-box-help"
        rows={Math.min(
          12,
          Math.max(
            3,
            shown.text.split("\n").length + Math.ceil(shown.text.length / 64),
          ),
        )}
        onFocus={(e) => e.currentTarget.select()}
      />
      <div className="copy-box-actions">
        <button type="button" onClick={close}>Done</button>
      </div>
    </div>
  );
}
