import { describe, expect, it } from 'vitest';
import { createContactServiceAdapter, filterByPredicate } from './utils';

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

describe('createContactServiceAdapter', () => {
  it('returns a queued reference id for valid payloads', async () => {
    const adapter = createContactServiceAdapter();
    const res = await adapter.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      projectType: 'Principal Frontend Role',
      message: 'We would love to chat about a Principal Frontend role.',
    });
    expect(res.ok).toBe(true);
    expect(res.refId).toMatch(/^KN-/);
    expect(res.message).toContain('Ada');
  });

  it('rejects when required fields are empty', async () => {
    const adapter = createContactServiceAdapter();
    await expect(
      adapter.submit({
        name: 'Ada',
        email: '',
        projectType: 'Principal Frontend Role',
        message: '',
      })
    ).rejects.toThrow();
  });
});
