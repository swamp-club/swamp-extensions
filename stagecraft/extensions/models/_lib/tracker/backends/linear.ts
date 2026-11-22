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

import {
  type Assigner,
  type Assignment,
  type IssueDraft,
  type RelationChange,
  type RelationType,
  requestSignal,
  type StatusChange,
  type TicketActivity,
  type TrackerAdapter,
  type TrackerComment,
  TrackerError,
  type TrackerErrorKind,
  type TrackerIssue,
  type TrackerRelation,
  type TrackerStatus,
} from "../core/adapter.ts";
import { checkRelate } from "../core/relations.ts";

// ---------------------------------------------------------------------------
// The Linear adapter: GraphQL over fetch. The stable id is the issue UUID;
// the identifier (ABC-1) changes when an issue moves team, so it is for
// display and for finding an issue, never for keying one. Relations map onto
// Linear's: parent_of is the child's parent field, blocked_by is Linear's
// blocks read the other way (X blocked_by Y is Y blocks X), duplicate_of is
// duplicate and related_to is related; similar is not read. Linear keeps no
// rules on them, so the shared ones (relations.ts) are checked before each
// write. Up to 250 of each kind are read per issue. Calls are not
// retried: every write is idempotent through the delivery ledger or by
// being a no-op when already done, so the caller re-runs. An issue has one
// assignee, so assign replaces whoever is there and reports them dropped;
// whom publish assigns is the API key's owner, Linear's viewer.
// ---------------------------------------------------------------------------

export const LINEAR_API_URL = "https://api.linear.app/graphql";
export const LINEAR = "linear";
export const LINEAR_TYPE = "@swamp/stagecraft/linear";

// Plain http is allowed only to loopback, where the tests run a local fake;
// anywhere else the API key would cross the network in cleartext. These are
// URL.hostname forms, which the parser normalizes (http://127.1 is 127.0.0.1).
const LOOPBACK_HOSTS = new Set(["127.0.0.1", "[::1]"]);

/** Why apiUrl is refused, or undefined when the API key may be sent to it. */
export function apiUrlProblem(apiUrl: string): string | undefined {
  const rule =
    "apiUrl must be https (plain http is allowed only for 127.0.0.1 and [::1])";
  let url: URL;
  try {
    url = new URL(apiUrl);
  } catch {
    return rule;
  }
  if (url.protocol === "https:") return undefined;
  if (url.protocol === "http:" && LOOPBACK_HOSTS.has(url.hostname)) {
    return undefined;
  }
  return rule;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface LinearOptions {
  /** A Linear personal API key; sent as the Authorization header. */
  apiToken: string;
  apiUrl?: string;
  /** The team create files new issues in; create is refused without it. */
  teamId?: string;
  /**
   * Issue types to Linear label names. Linear has no issue type, so create
   * labels the issue instead; an unmapped type is refused.
   */
  types?: Record<string, string>;
  timeoutMs?: number;
  /** Aborted when the caller's time limit has passed (a publish's,
   * swamp-club #4983): cuts off a request in flight, and fails the rest. */
  signal?: AbortSignal;
}

interface GraphQLError {
  message?: unknown;
  extensions?: { code?: unknown; type?: unknown };
}

const USER_FIELDS = "id name displayName";

const ISSUE_FIELDS =
  `id identifier title url state { id name } assignee { ${USER_FIELDS} }`;

// What fetchIssue reads beside ISSUE_FIELDS: every relation, both ways.
const RELATION_FIELDS = "parent { id identifier } " +
  "children(first: 250) { nodes { id identifier } } " +
  "relations(first: 250) { nodes { id type relatedIssue { id identifier } } } " +
  "inverseRelations(first: 250) { nodes { id type issue { id identifier } } }";

// What fetchIssue reads for the studio's Ticket tab (swamp-club #2969).
const CONTENT_FIELDS = "description createdAt updatedAt " +
  "labels(first: 50) { nodes { name } } " +
  `comments(first: 250) { nodes { id body createdAt user { ${USER_FIELDS} } } }`;

interface IssueRef {
  id: string;
  identifier: string;
}

interface RelatedNode extends IssueNode {
  parent: IssueRef | null;
  children: { nodes: IssueRef[] };
  relations: { nodes: { id: string; type: string; relatedIssue: IssueRef }[] };
  inverseRelations: {
    nodes: { id: string; type: string; issue: IssueRef }[];
  };
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
  labels?: { nodes: { name: string }[] };
  comments?: {
    nodes: {
      id: string;
      body: string;
      createdAt: string;
      user?: LinearUser | null;
    }[];
  };
}

/** A relation as the issue reads it, and the Linear relation id behind it
 * (absent for parent_of, which is a field). */
interface LinearRelation {
  relation: TrackerRelation;
  linearId?: string;
}

/**
 * Linear's relation types, from the side of the issue that holds them
 * (`issue type relatedIssue`), as the shared type and direction.
 */
const FROM_LINEAR: Record<
  string,
  { type: RelationType; holder: "outgoing" | "incoming" }
> = {
  // issue blocks relatedIssue: relatedIssue blocked_by issue.
  blocks: { type: "blocked_by", holder: "incoming" },
  duplicate: { type: "duplicate_of", holder: "outgoing" },
  related: { type: "related_to", holder: "outgoing" },
};

function relationsOf(node: RelatedNode): LinearRelation[] {
  const out: LinearRelation[] = [];
  const of = (
    type: RelationType,
    direction: "outgoing" | "incoming",
    other: IssueRef,
    linearId?: string,
  ) =>
    out.push({
      relation: { type, direction, issue: other.id, display: other.identifier },
      ...(linearId === undefined ? {} : { linearId }),
    });
  if (node.parent) of("parent_of", "incoming", node.parent);
  for (const child of node.children?.nodes ?? []) {
    of("parent_of", "outgoing", child);
  }
  const flip = (d: "outgoing" | "incoming") =>
    d === "outgoing" ? "incoming" : "outgoing";
  for (const r of node.relations?.nodes ?? []) {
    const known = FROM_LINEAR[r.type];
    if (known !== undefined) {
      of(known.type, known.holder, r.relatedIssue, r.id);
    }
  }
  for (const r of node.inverseRelations?.nodes ?? []) {
    const known = FROM_LINEAR[r.type];
    if (known !== undefined) {
      of(known.type, flip(known.holder), r.issue, r.id);
    }
  }
  return out;
}

/** A Linear user, as the adapter reads one. */
export interface LinearUser {
  id: string;
  name: string;
  displayName: string;
}

interface IssueNode {
  id: string;
  identifier: string;
  title: string;
  url: string;
  state: TrackerStatus;
  assignee?: LinearUser | null;
}

/** The Linear adapter: the contract, and the API key's own user. */
export interface LinearAdapter extends TrackerAdapter {
  readonly capabilities: { readonly assign: Assigner };
  /** The API key's owner: whom publish assigns when a work item starts. */
  viewer(): Promise<LinearUser>;
}

function fail(kind: TrackerErrorKind, detail: string): never {
  throw new TrackerError(kind, LINEAR, detail);
}

function requireUuid(issueId: string): void {
  if (!UUID.test(issueId)) {
    fail(
      "invalid",
      `'${issueId}' is not an issue UUID; Linear identifiers change when an ` +
        "issue moves team, so writes key on the UUID (fetch_issue finds it)",
    );
  }
}

function kindOf(status: number, errors: GraphQLError[]): TrackerErrorKind {
  const codes = errors.map((e) => String(e.extensions?.code ?? ""));
  const messages = errors.map((e) => String(e.message ?? ""));
  if (
    status === 401 || status === 403 ||
    codes.some((c) => c === "AUTHENTICATION_ERROR" || c === "FORBIDDEN")
  ) return "auth";
  if (status === 429 || codes.includes("RATELIMITED")) return "rate_limited";
  if (messages.some((m) => /entity not found/i.test(m))) return "not_found";
  if (codes.some((c) => c === "INVALID_INPUT" || c === "GRAPHQL_VALIDATION")) {
    return "invalid";
  }
  return "upstream";
}

function preview(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > 80 ? `${flat.slice(0, 80)}...` : flat;
}

/** A Linear client that speaks the tracker adapter contract. */
export function linearAdapter(options: LinearOptions): LinearAdapter {
  const apiUrl = options.apiUrl ?? LINEAR_API_URL;
  const problem = apiUrlProblem(apiUrl);
  if (problem !== undefined) fail("invalid", problem);
  const timeoutMs = options.timeoutMs ?? 30_000;

  async function graphql<T>(
    query: string,
    variables: Record<string, unknown>,
  ): Promise<T> {
    let response: Response;
    try {
      response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": options.apiToken,
        },
        body: JSON.stringify({ query, variables }),
        signal: requestSignal(timeoutMs, options.signal),
      });
    } catch (error) {
      return fail(
        "upstream",
        `could not reach ${apiUrl}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
    // The timeout also covers reading the body, so a stall after the
    // headers lands here, not in the catch above.
    let text: string;
    try {
      text = await response.text();
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        return fail(
          kindOf(response.status, []),
          `HTTP ${response.status}: timed out after ${timeoutMs} ms reading the response from ${apiUrl}`,
        );
      }
      return fail(
        kindOf(response.status, []),
        `HTTP ${response.status}: could not read the response from ${apiUrl}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
    let body: { data?: T | null; errors?: GraphQLError[] };
    try {
      body = JSON.parse(text);
    } catch {
      return fail(
        kindOf(response.status, []),
        `HTTP ${response.status} with a body that is not JSON: ${
          preview(text)
        }`,
      );
    }
    const errors = Array.isArray(body?.errors) ? body.errors : [];
    if (errors.length > 0 || !response.ok) {
      const detail = errors.map((e) =>
        String(e.message ?? "")
      ).filter((m) => m !== "").join("; ") || preview(text);
      return fail(
        kindOf(response.status, errors),
        `HTTP ${response.status}: ${detail}`,
      );
    }
    if (body?.data === undefined || body.data === null) {
      return fail("upstream", `HTTP ${response.status} with no data`);
    }
    return body.data;
  }

  function toIssue(
    node: IssueNode | null | undefined,
    ref: string,
  ): TrackerIssue {
    if (node === null || node === undefined) {
      return fail("not_found", `no issue '${ref}'`);
    }
    return {
      id: node.id,
      display: node.identifier,
      title: node.title,
      url: node.url,
      status: { id: node.state.id, name: node.state.name },
      ...(node.assignee === undefined
        ? {}
        : { details: { assignee: node.assignee } }),
      relations: [],
    };
  }

  /** The ticket's content as fetchIssue reports it; Linear has no
   * lifecycle entries, so its activity is its comments. */
  function contentOf(node: RelatedNode): Partial<TrackerIssue> {
    const assignee = node.assignee;
    return {
      description: node.description ?? "",
      labels: (node.labels?.nodes ?? []).map((l) => l.name),
      assignees: assignee === null || assignee === undefined
        ? []
        : [assignee.displayName || assignee.name],
      ...(node.createdAt === undefined ? {} : { createdAt: node.createdAt }),
      ...(node.updatedAt === undefined ? {} : { updatedAt: node.updatedAt }),
      activity: (node.comments?.nodes ?? [])
        .map((c): TicketActivity => ({
          kind: "comment",
          id: c.id,
          ...(c.user ? { author: c.user.displayName || c.user.name } : {}),
          body: c.body,
          at: c.createdAt,
        }))
        .sort((a, b) => Date.parse(a.at) - Date.parse(b.at)),
    };
  }

  /** An issue with its relations, and the Linear ids behind them. */
  async function readRelated(
    ref: string,
  ): Promise<{ issue: TrackerIssue; relations: LinearRelation[] }> {
    const data = await graphql<{ issue: RelatedNode | null }>(
      `query StagecraftIssue($id: String!) {
        issue(id: $id) { ${ISSUE_FIELDS} ${RELATION_FIELDS} ${CONTENT_FIELDS} }
      }`,
      { id: ref },
    );
    const issue = toIssue(data.issue, ref);
    const node = data.issue!;
    const relations = relationsOf(node);
    return {
      issue: {
        ...issue,
        relations: relations.map((r) => r.relation),
        ...contentOf(node),
      },
      relations,
    };
  }

  async function fetchIssue(ref: string): Promise<TrackerIssue> {
    return (await readRelated(ref)).issue;
  }

  async function setParent(
    child: string,
    parentId: string | null,
  ): Promise<void> {
    const data = await graphql<{ issueUpdate: { success: boolean } }>(
      `mutation StagecraftSetParent($id: String!, $parentId: String) {
        issueUpdate(id: $id, input: { parentId: $parentId }) { success }
      }`,
      { id: child, parentId },
    );
    if (!data.issueUpdate?.success) {
      fail("upstream", `issueUpdate (parent) on ${child} did not succeed`);
    }
  }

  /**
   * The label for an issue type: mapped by the types option, then matched
   * exactly among the labels the team can use (its own and the
   * workspace's).
   */
  async function labelFor(teamId: string, type: string): Promise<string> {
    const types = options.types ?? {};
    const name = types[type];
    if (name === undefined) {
      const known = Object.keys(types);
      return fail(
        "invalid",
        `issue type '${type}' is not in the types global argument (${
          known.length === 0 ? "it is empty" : `mapped: ${known.join(", ")}`
        }); Linear has no issue type, so each type maps to a label`,
      );
    }
    // Filtered by name on the server, so a large workspace's labels never
    // push the mapped one past a page.
    const data = await graphql<{
      issueLabels: {
        nodes: { id: string; name: string; team: { id: string } | null }[];
      };
    }>(
      `query StagecraftLabels($name: String!) {
        issueLabels(filter: { name: { eq: $name } }, first: 250) {
          nodes { id name team { id } }
        }
      }`,
      { name },
    );
    const usable = data.issueLabels.nodes.filter((l) =>
      l.team === null || l.team.id === teamId
    );
    const label = usable.find((l) => l.name === name);
    if (label === undefined) {
      return fail(
        "invalid",
        `the team has no label '${name}' for issue type '${type}', and ` +
          "neither does the workspace",
      );
    }
    return label.id;
  }

  async function viewer(): Promise<LinearUser> {
    const data = await graphql<{ viewer: LinearUser | null }>(
      `query StagecraftViewer { viewer { ${USER_FIELDS} } }`,
      {},
    );
    if (!data.viewer) return fail("upstream", "no viewer for the API key");
    return data.viewer;
  }

  const assign: Assigner = {
    async assign(issueId: string, user: string): Promise<Assignment> {
      requireUuid(issueId);
      if (user.trim() === "") return fail("invalid", "no user to assign");
      const data = await graphql<{
        issue: { state: TrackerStatus; assignee: LinearUser | null } | null;
      }>(
        `query StagecraftAssignee($id: String!) {
          issue(id: $id) { state { id name } assignee { ${USER_FIELDS} } }
        }`,
        { id: issueId },
      );
      if (data.issue === null) {
        return fail("not_found", `no issue '${issueId}'`);
      }
      const status = data.issue.state.name;
      const prior = data.issue.assignee;
      if (prior?.id === user) {
        return {
          changed: false,
          user,
          display: prior.displayName,
          status,
          dropped: [],
          details: { assignee: prior },
        };
      }
      const updated = await graphql<{
        issueUpdate: {
          success: boolean;
          issue: { assignee: LinearUser | null } | null;
        };
      }>(
        `mutation StagecraftAssign($id: String!, $assigneeId: String!) {
          issueUpdate(id: $id, input: { assigneeId: $assigneeId }) {
            success issue { assignee { ${USER_FIELDS} } }
          }
        }`,
        { id: issueId, assigneeId: user },
      );
      const result = updated.issueUpdate;
      if (!result?.success || result.issue?.assignee?.id !== user) {
        return fail(
          "upstream",
          `issueUpdate (assignee) on ${issueId} did not succeed`,
        );
      }
      return {
        changed: true,
        user,
        display: result.issue.assignee.displayName,
        status,
        // One assignee: whoever was there is replaced.
        dropped: prior ? [prior.displayName] : [],
        details: { assignee: result.issue.assignee },
      };
    },
  };

  return {
    tracker: LINEAR,
    origin: "snapshot",
    capabilities: { assign },
    viewer,
    // Linear moves a duplicate to its reserved Duplicate status itself.
    closesDuplicates: true,

    async create(draft: IssueDraft): Promise<TrackerIssue> {
      const teamId = options.teamId;
      if (teamId === undefined || teamId === "") {
        return fail(
          "invalid",
          "no teamId: set the teamId global argument to the team new " +
            "issues are filed in",
        );
      }
      const labelId = await labelFor(teamId, draft.type);
      const data = await graphql<{
        issueCreate: { success: boolean; issue: IssueNode | null };
      }>(
        `mutation StagecraftCreate($input: IssueCreateInput!) {
          issueCreate(input: $input) { success issue { ${ISSUE_FIELDS} } }
        }`,
        {
          input: {
            teamId,
            title: draft.title,
            description: draft.body,
            labelIds: [labelId],
          },
        },
      );
      const created = data.issueCreate;
      if (!created?.success || !created.issue) {
        return fail("upstream", "issueCreate did not succeed");
      }
      return toIssue(created.issue, draft.title);
    },

    fetchIssue,

    async comment(issueId: string, body: string): Promise<TrackerComment> {
      requireUuid(issueId);
      const data = await graphql<{
        commentCreate: {
          success: boolean;
          comment: { id: string; url: string } | null;
        };
      }>(
        `mutation StagecraftComment($issueId: String!, $body: String!) {
          commentCreate(input: { issueId: $issueId, body: $body }) {
            success comment { id url }
          }
        }`,
        { issueId, body },
      );
      const created = data.commentCreate;
      if (!created?.success || !created.comment) {
        return fail("upstream", `commentCreate on ${issueId} did not succeed`);
      }
      return { id: created.comment.id, url: created.comment.url };
    },

    async setStatus(
      issueId: string,
      statusName: string,
    ): Promise<StatusChange> {
      requireUuid(issueId);
      const data = await graphql<{
        issue:
          | {
            id: string;
            state: TrackerStatus;
            team: { states: { nodes: TrackerStatus[] } };
          }
          | null;
      }>(
        `query StagecraftStates($id: String!) {
          issue(id: $id) {
            id state { id name }
            team { states(first: 250) { nodes { id name } } }
          }
        }`,
        { id: issueId },
      );
      if (data.issue === null) {
        return fail("not_found", `no issue '${issueId}'`);
      }
      const states = data.issue.team.states.nodes;
      const target = states.find((s) => s.name === statusName);
      if (target === undefined) {
        return fail(
          "invalid",
          `the issue's team has no status '${statusName}' (it has: ${
            states.map((s) => s.name).join(", ")
          })`,
        );
      }
      if (data.issue.state.id === target.id) {
        return { changed: false, status: { id: target.id, name: target.name } };
      }
      const updated = await graphql<{
        issueUpdate: {
          success: boolean;
          issue: { state: TrackerStatus } | null;
        };
      }>(
        `mutation StagecraftSetStatus($id: String!, $stateId: String!) {
          issueUpdate(id: $id, input: { stateId: $stateId }) {
            success issue { state { id name } }
          }
        }`,
        { id: issueId, stateId: target.id },
      );
      const result = updated.issueUpdate;
      if (!result?.success || !result.issue) {
        return fail("upstream", `issueUpdate on ${issueId} did not succeed`);
      }
      return { changed: true, status: result.issue.state };
    },

    async relate(
      from: string,
      type: RelationType,
      to: string,
    ): Promise<RelationChange> {
      requireUuid(from);
      requireUuid(to);
      const check = await checkRelate(fetchIssue, LINEAR, from, type, to);
      if (check.exists) return { changed: false };
      if (type === "parent_of") {
        await setParent(to, from);
        return { changed: true };
      }
      // X blocked_by Y is held by Y: Y blocks X.
      const [issueId, relatedIssueId, linearType] = type === "blocked_by"
        ? [to, from, "blocks"]
        : [from, to, type === "duplicate_of" ? "duplicate" : "related"];
      const data = await graphql<{
        issueRelationCreate: { success: boolean };
      }>(
        `mutation StagecraftRelate($input: IssueRelationCreateInput!) {
          issueRelationCreate(input: $input) { success }
        }`,
        { input: { issueId, relatedIssueId, type: linearType } },
      );
      if (!data.issueRelationCreate?.success) {
        return fail(
          "upstream",
          `issueRelationCreate on ${from} did not succeed`,
        );
      }
      return { changed: true };
    },

    async unrelate(
      from: string,
      type: RelationType,
      to: string,
    ): Promise<RelationChange> {
      requireUuid(from);
      requireUuid(to);
      // Both ends: a missing one is not_found, as on relate, and either may
      // be the one that shows the relation (a parent lists only its first
      // 250 children; the child's parent field is always read).
      const source = await readRelated(from);
      const target = await readRelated(to);
      const found =
        source.relations.find((r) =>
          r.relation.type === type && r.relation.direction === "outgoing" &&
          r.relation.issue === to
        ) ?? target.relations.find((r) =>
          r.relation.type === type && r.relation.direction === "incoming" &&
          r.relation.issue === from
        );
      if (found === undefined) return { changed: false };
      if (found.linearId === undefined) {
        // parent_of: from is to's parent, so clearing to's parent removes it.
        await setParent(to, null);
        return { changed: true };
      }
      const data = await graphql<{
        issueRelationDelete: { success: boolean };
      }>(
        `mutation StagecraftUnrelate($id: String!) {
          issueRelationDelete(id: $id) { success }
        }`,
        { id: found.linearId },
      );
      if (!data.issueRelationDelete?.success) {
        return fail(
          "upstream",
          `issueRelationDelete on ${from} did not succeed`,
        );
      }
      return { changed: true };
    },
  };
}
