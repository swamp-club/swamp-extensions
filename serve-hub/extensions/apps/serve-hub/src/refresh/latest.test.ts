import { expect, test } from "bun:test";
import { LatestLoad } from "./latest.ts";

const settle = () => new Promise((r) => setTimeout(r, 0));

test("requests while one is in flight become one rerun, and every answer lands", async () => {
  const waiting: ((n: number) => void)[] = [];
  const seen: number[] = [];
  const load = new LatestLoad<number>(
    () => new Promise((r) => waiting.push(r)),
    (n) => seen.push(n),
    () => {},
  );
  for (let i = 0; i < 50; i++) load.request();
  expect(waiting).toHaveLength(1);
  waiting[0](1);
  await settle();
  expect(seen).toEqual([1]);
  expect(waiting).toHaveLength(2);
  waiting[1](2);
  await settle();
  expect(seen).toEqual([1, 2]);
  expect(waiting).toHaveLength(2);
});

test("a failure does not wedge it, and nothing lands after dispose", async () => {
  let fail = true;
  const seen: string[] = [];
  const load = new LatestLoad<string>(
    () => fail ? Promise.reject(new Error("no")) : Promise.resolve("ok"),
    (s) => seen.push(s),
    () => seen.push("failed"),
  );
  load.request();
  await settle();
  fail = false;
  load.request();
  await settle();
  expect(seen).toEqual(["failed", "ok"]);
  load.request();
  load.dispose();
  await settle();
  expect(seen).toEqual(["failed", "ok"]);
});

test("hold drops the queued rerun but not the answer in flight", async () => {
  let runs = 0;
  const seen: number[] = [];
  const load = new LatestLoad<number>(
    () => Promise.resolve(++runs),
    (n) => seen.push(n),
    () => {},
  );
  load.request();
  load.request();
  expect(load.hold()).toBe(true);
  await settle();
  expect({ runs, seen }).toEqual({ runs: 1, seen: [1] });
});
