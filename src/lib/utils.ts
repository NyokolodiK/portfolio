export function filterByPredicate<T>(
  items: T[],
  activeFilter: string,
  predicate: (item: T, filter: string) => boolean
): T[] {
  if (!activeFilter || activeFilter === 'All') return items;
  return items.filter((item) => predicate(item, activeFilter));
}
