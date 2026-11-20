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

import { assertEquals } from "@std/assert";
import { fileReference, isSkillName, skillCandidates } from "./file_refs.ts";

Deno.test("file refs: a prompt whose whole value is a relative path names a file", () => {
  assertEquals(
    fileReference("agent-constraints/planning-conventions.md"),
    "agent-constraints/planning-conventions.md",
  );
  assertEquals(fileReference("  ./prompts/review.md\n"), "prompts/review.md");
  assertEquals(fileReference("README.md"), "README.md");
});

Deno.test("file refs: prose, absolute paths, URLs, .. and hidden folders are not references", () => {
  for (
    const text of [
      "You are a reviewer. Read agent-constraints/x.md.",
      "/etc/passwd",
      "~/notes.md",
      "https://example.com/a.md",
      "../outside.md",
      "a/../../b.md",
      ".git/config.txt",
      ".swamp/secrets/key.json",
      ".Git/config.txt",
      "vendor/.git/HEAD.txt",
      "a/.SWAMP/b.json",
      "prompts/{{name}}.md",
      "no-extension",
      "two words.md",
      "",
    ]
  ) {
    assertEquals(fileReference(text), null, text);
  }
});

Deno.test("file refs: skills are looked up in the repo for any agent, hidden folders aside", () => {
  assertEquals(
    skillCandidates("planning", [
      ".git",
      ".claude",
      "src",
      ".agents",
      ".swamp",
    ]),
    [
      "skills/planning/SKILL.md",
      ".agents/skills/planning/SKILL.md",
      ".claude/skills/planning/SKILL.md",
    ],
  );
  assertEquals(skillCandidates("../x", [".claude"]), []);
  assertEquals(skillCandidates("plugin:skill", [".claude"]), []);
  assertEquals(isSkillName("code-review_2.1"), true);
  assertEquals(isSkillName("a/b"), false);
});

Deno.test("file refs: a hidden folder in any case is never searched for skills", () => {
  assertEquals(skillCandidates("s", [".GIT", ".Swamp", ".agents"]), [
    "skills/s/SKILL.md",
    ".agents/skills/s/SKILL.md",
  ]);
});
