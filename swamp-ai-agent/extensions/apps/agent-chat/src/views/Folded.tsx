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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@swamp-club/ui";
import { ChevronRightIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Something that opens below its label. */
export function Folded(
  { label, children }: { label: ReactNode; children: ReactNode },
) {
  return (
    <Collapsible className="group/folded text-xs">
      <CollapsibleTrigger className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
        <ChevronRightIcon className="size-3.5 transition-transform group-data-[state=open]/folded:rotate-90" />
        {label}
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-1.5 flex flex-col gap-1.5 pl-5">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
