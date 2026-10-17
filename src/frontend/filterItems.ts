// TODO: declare Item with id, title and completed using the correct types.

export type Item = { id: string; title: string; completed: boolean };
// TODO: implement both filters without changing the input.
export function filterItems(
  items: readonly Item[],
  query: string,
  unfinishedOnly: boolean,
): Item[] {
  const trimmeredQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesQuery = item.title.toLowerCase().includes(trimmeredQuery);
    const matchesUnfinished = unfinishedOnly ? !item.completed : true;
    return matchesQuery && matchesUnfinished;
  });
}
