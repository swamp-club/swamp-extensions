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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@swamp-club/ui";
import { useState } from "react";
import { copyButton } from "./CopyButton.tsx";
import { JsonTree } from "./JsonTree.tsx";

/** Data to read and copy, also on the whole screen. */
export function JsonView({ value, title }: { value: unknown; title: string }) {
  const [full, setFull] = useState(false);
  return (
    <>
      <JsonTree value={value} copy={copyButton} onFull={() => setFull(true)} />
      <Dialog open={full} onOpenChange={setFull}>
        <DialogContent className="flex h-[95dvh] w-[95vw] max-w-none flex-col sm:max-w-none">
          <DialogHeader>
            <DialogTitle className="break-words">{title}</DialogTitle>
            <DialogDescription className="sr-only">
              The same data, on the whole screen
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-0 flex-1 overflow-auto">
            <JsonTree value={value} copy={copyButton} full />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
