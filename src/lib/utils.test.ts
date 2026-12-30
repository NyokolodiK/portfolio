import { describe, expect, it } from 'vitest';
import { filterByPredicate } from './utils';

describe('filterByPredicate', () => {
  const items = [
    { id: '1', category: 'AI' },
    { id: '2', category: 'Frontend' },
    { id: '3', category: 'AI' },
  ];

  it('returns all items when filter is All or empty', () => {
    expect(filterByPredicate(items, 'All', (i, f) => i.category === f)).toHaveLength(3);
    expect(filterByPredicate(items, '', (i, f) => i.category === f)).toHaveLength(3);
  });

  it('filters items matching the predicate', () => {
    const result = filterByPredicate(items, 'AI', (i, f) => i.category === f);
    expect(result).toHaveLength(2);
    expect(result.map((r) => r.id)).toEqual(['1', '3']);
  });
});
