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

// The studio page as the app's entry sees it: the exports of
// stagecraft/studio/src/app_entry.ts, which Deno type-checks with the rest
// of the studio. The app's tsc checks only the app's own files against
// these, since the page imports Deno specifiers tsc cannot resolve.

declare module "@stagecraft/studio" {
  export type BrokerRequest = (
    type: string,
    payload?: Record<string, unknown>,
  ) => Promise<unknown>;

  export interface BrokerSourceOptions {
    builtinCss: string;
    visible?: () => boolean;
    timers?: boolean;
    themePath?: string;
    relistSeconds?: number;
  }

  export class BrokerSource {
    constructor(request: BrokerRequest, options: BrokerSourceOptions);
    tick(): Promise<void>;
    shown(): Promise<void>;
    start(): Promise<void>;
  }

  export interface Address {
    current(): string;
    write(href: string, path: string, how: "push" | "replace"): void;
    follow(moved: () => void): void;
  }

  export interface MemoryAddress extends Address {
    moved(path: string): void;
  }

  export function memoryAddress(
    start: string,
    tell: (path: string) => void,
  ): MemoryAddress;

  export interface StudioStart {
    source: BrokerSource;
    basePath: string;
    hostTheme?: "light" | "dark";
    connected?: boolean;
    address?: Address;
  }

  export function startStudio(how: StudioStart): Promise<void>;
  export function setConnected(connected: boolean): void;
  export function setHostTheme(mode: "light" | "dark"): void;
}

declare module "@stagecraft/studio/studio.css?raw" {
  const text: string;
  export default text;
}
