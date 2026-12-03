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

import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  applyChanges,
  type Change,
  describeChange,
  sameTransform,
  settableTransform,
} from "./stage_plan.ts";
import type { ObsRequester } from "./obs_client.ts";

function recorder(fail?: string) {
  const sent: { requestType: string; requestData: Record<string, unknown> }[] =
    [];
  let next = 40;
  const obs: ObsRequester = {
    request: (requestType, requestData = {}) => {
      if (requestType === fail) {
        return Promise.reject(new Error(`OBS refused ${requestType}`));
      }
      sent.push({ requestType, requestData });
      return Promise.resolve(
        requestType.startsWith("Create") ? { sceneItemId: next++ } : {},
      );
    },
  };
  return { obs, sent };
}

const PLAN: Change[] = [
  {
    requestType: "CreateInput",
    requestData: { sceneName: "S", inputName: "swamp-video: ring" },
    bind: "ring#1",
  },
  {
    requestType: "SetSceneItemIndex",
    requestData: {
      sceneName: "S",
      sceneItemId: { ref: "ring#1" },
      sceneItemIndex: 3,
    },
  },
];

Deno.test("a created item's id is used by the changes after it", async () => {
  const { obs, sent } = recorder();
  await applyChanges(obs, PLAN);
  assertEquals(sent[1].requestData.sceneItemId, 40);
});

Deno.test("a failed change says how far the plan got", async () => {
  const { obs } = recorder("SetSceneItemIndex");
  await assertRejects(
    () => applyChanges(obs, PLAN),
    Error,
    "OBS refused SetSceneItemIndex (change 2 of 2; 1 sent before it)",
  );
});

Deno.test("a dry-run line names a new item instead of an id", () => {
  assertEquals(
    describeChange(PLAN[1]),
    'SetSceneItemIndex {"sceneName":"S","sceneItemId":"<new item: ring#1>","sceneItemIndex":3}',
  );
});

Deno.test("transforms compare on the fields placement sets", () => {
  const current = {
    positionX: 192.000001,
    positionY: 108,
    scaleX: 0.6,
    sourceWidth: 2560,
  };
  assertEquals(
    sameTransform(current, { positionX: 192, positionY: 108 }),
    true,
  );
  assertEquals(sameTransform(current, { positionX: 193 }), false);
  // Without bounds the scale is ours to compare.
  assertEquals(
    sameTransform(current, { scaleX: 0.5, boundsType: "OBS_BOUNDS_NONE" }),
    false,
  );
  // With bounds OBS works it out; only a flip counts.
  assertEquals(
    sameTransform({ scaleX: 0.31, boundsType: "OBS_BOUNDS_STRETCH" }, {
      scaleX: 1,
      boundsType: "OBS_BOUNDS_STRETCH",
    }),
    true,
  );
  assertEquals(
    sameTransform({ scaleX: -0.31, boundsType: "OBS_BOUNDS_STRETCH" }, {
      scaleX: 1,
      boundsType: "OBS_BOUNDS_STRETCH",
    }),
    false,
  );
  assertEquals(sameTransform({}, { boundsType: "OBS_BOUNDS_STRETCH" }), false);
});

Deno.test("a restore leaves out what OBS won't take back", () => {
  assertEquals(
    settableTransform({
      positionX: 1,
      boundsWidth: 0,
      boundsHeight: 0.5,
      boundsType: "OBS_BOUNDS_NONE",
      sourceWidth: 1280,
      width: 640,
    }),
    { positionX: 1, boundsType: "OBS_BOUNDS_NONE" },
  );
});
