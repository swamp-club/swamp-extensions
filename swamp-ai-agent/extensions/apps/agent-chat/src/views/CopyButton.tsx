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

import { useCopyText } from "@swamp-club/app-sdk/react";
import { Button } from "@swamp-club/ui";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import type { Copy } from "../chat/text.ts";
import type { CopyButtonFor } from "./Answer.tsx";

function CopyButton({ label, copy }: { label: string; copy(): Copy }) {
  const clipboard = useCopyText();
  const [note, setNote] = useState("");
  if (!clipboard.supported) return null;
  const done = clipboard.status === "copied";
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
      <span role="status">
        {clipboard.status !== "error"
          ? note
          : clipboard.error?.code === "too_large"
          ? "Nothing was copied: this is too large to copy"
          : "Nothing was copied: the dashboard refused it"}
      </span>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        aria-label={label}
        title={label}
        onClick={async () => {
          const { text, removed } = copy();
          setNote("");
          if (await clipboard.copy(text) && removed > 0) {
            setNote(
              `Copied. ${removed} control character${
                removed === 1 ? "" : "s"
              } removed`,
            );
          }
        }}
      >
        {done
          ? <CheckIcon className="size-3.5" />
          : <CopyIcon className="size-3.5" />}
      </Button>
    </span>
  );
}

export const copyButton: CopyButtonFor = (label, copy) => (
  <CopyButton label={label} copy={copy} />
);
