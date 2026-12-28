/**
 * Source of `storeDeleted`, which generated `delete` methods call to mark the
 * records of the deleted resource, and no others, as deleted in swamp. Appended
 * to the `_lib` file of the providers that share it.
 */
export function generateStoreDeletedSource(): string {
  return SOURCE;
}

const SOURCE = String.raw`
/** What storeDeleted needs from swamp's execution context. */
export interface DeleteContext {
  modelId: string;
  dataOutputOverrides?: { specName: string; resolvedVarySuffix?: string }[];
  /** Missing on older versions of swamp */
  queryData?(predicate: string): Promise<unknown[]>;
  writeResource(
    spec: string,
    name: string,
    data: unknown,
    options?: { lifecycle: "deleted" },
  ): Promise<unknown>;
}

/** How a resource is known in its stored records. */
export interface DeletedResource {
  /** The identifier given to delete */
  id: string | number;
  /** The field of a record that holds the identifier */
  idField: string;
  /** The field that holds its name, which some APIs accept as well */
  nameField: string;
  /** The name to store it under when no record of it exists */
  instanceName: string;
}

interface StoredRecord {
  name: string;
  specName: string;
  lifecycle?: string;
  attributes: Record<string, unknown>;
}

/** The fields that can hold a record's identifier, the first one set counts. */
function identifierFields(resource: DeletedResource): string[] {
  // The state of an earlier delete or sync may hold it under id only, and that
  // of a lookup under uid.
  return [resource.idField, "id", "uid"];
}

function identifierOf(
  { attributes }: StoredRecord,
  resource: DeletedResource,
): string {
  const field = identifierFields(resource).find((field) =>
    (attributes[field] ?? "") !== ""
  );
  return field === undefined ? "" : String(attributes[field]);
}

/**
 * The state records of a deleted resource, or undefined when they cannot be
 * told apart from those of others.
 */
function recordsOf(
  states: StoredRecord[],
  resource: DeletedResource,
  existed: boolean,
): StoredRecord[] | undefined {
  const id = String(resource.id);
  const withIdentifier = (id: string) =>
    states.filter((record) => identifierOf(record, resource) === id);
  const matched = withIdentifier(id);
  // If nothing was deleted, there is no resource to find under another name.
  if (matched.length > 0 || !existed) return matched;
  const live = states.filter((record) => record.lifecycle !== "deleted");
  const named = live.filter((record) =>
    String(record.attributes[resource.nameField] ?? "") === id
  );
  if (named.length === 1) {
    // Its other records, if any, hold the same identifier.
    const own = identifierOf(named[0], resource);
    return own === "" ? named : withIdentifier(own);
  }
  // The API may have accepted something else that a record holds, such as an
  // alias, or the identifier in another case.
  const unclear = live.some((record) =>
    identifierOf(record, resource) === "" ||
    Object.values(record.attributes).some((value) =>
      typeof value === "string" && value.toLowerCase() === id.toLowerCase()
    )
  );
  return unclear ? undefined : [];
}

/**
 * Stores the final state of a deleted resource and marks every record of it as
 * deleted: its state, whatever name each is stored under, and the results of
 * lookups that found it. The definition's other records stay as they are. When
 * its records cannot be told apart, nothing is marked here, and swamp marks all
 * of the definition's.
 */
export async function storeDeleted(
  context: DeleteContext,
  resource: DeletedResource,
  state: { existed: boolean } & Record<string, unknown>,
): Promise<{ dataHandles: unknown[] }> {
  let records: StoredRecord[] = [];
  let matched: StoredRecord[] | undefined;
  try {
    if (context.queryData) {
      records = await context.queryData(
        ${"`modelId == ${JSON.stringify(context.modelId)} && attributes != null`"},
      ) as StoredRecord[];
      matched = recordsOf(
        records.filter((record) => record.specName === "state"),
        resource,
        state.existed,
      );
    }
  } catch (error) {
    // The resource is already gone, so a failed lookup must not fail the method.
    console.warn(${"`[DELETE] Could not read the stored records: ${error}`"});
  }

  // Swamp adds a workflow's vary suffix to every name written, so a record is
  // written by its name without it, and one that lacks it cannot be.
  const suffixOf = (spec: string): string => {
    const suffix = context.dataOutputOverrides
      ?.find((override) => override.specName === spec)?.resolvedVarySuffix;
    return suffix ? ${"`-${suffix}`"} : "";
  };
  const writable = (record: StoredRecord) =>
    record.name.endsWith(suffixOf(record.specName));
  const baseName = (record: StoredRecord) =>
    record.name.slice(0, record.name.length - suffixOf(record.specName).length);

  const id = String(resource.id);
  const free = [resource.instanceName, id, ${"`id-${id}`"}]
    .map((name) =>
      name.replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "")
    )
    .find((name) =>
      !records.some((record) =>
        record.specName === "state" && record.name === name + suffixOf("state")
      )
    );
  if (
    matched === undefined || !matched.every(writable) ||
    (matched.length === 0 && free === undefined)
  ) {
    return {
      dataHandles: [
        await context.writeResource("state", resource.instanceName, state),
      ],
    };
  }

  const gone = { lifecycle: "deleted" } as const;
  const dataHandles: unknown[] = [];
  if (matched.length === 0) {
    // Never stored. The definition's name may hold another resource by now.
    dataHandles.push(await context.writeResource("state", free!, state, gone));
  }
  const ids = new Set([id]);
  for (const record of matched) {
    // Deleted by name, it still has the identifier it was stored with.
    const own: Record<string, unknown> = {};
    for (const field of identifierFields(resource)) {
      const value = record.attributes[field];
      if (value === undefined || value === null) continue;
      own[field] = value;
      ids.add(String(value));
    }
    dataHandles.push(
      await context.writeResource("state", baseName(record), {
        ...state,
        ...own,
      }, gone),
    );
  }
  for (const record of records) {
    const { specName, attributes, lifecycle } = record;
    if (
 specName === "lookupResult" && ids.has(String(attributes.id)) && lifecycle !== "deleted" && writable(record)
) {
      dataHandles.push(
        await context.writeResource(
          specName,
          baseName(record),
          attributes,
          gone,
        ),
      );
    }
  }
  return { dataHandles };
}
`;
