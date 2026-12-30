import { afterEach, describe, expect, it, vi } from 'vitest';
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
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('posts to /api/contact and returns confirmation for valid payloads', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        ok: true,
        refId: 'KN-TEST1',
        message: 'Thank you, Ada. Your inquiry has been delivered (KN-TEST1).',
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const adapter = createContactServiceAdapter();
    const res = await adapter.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      projectType: 'Principal Frontend Role',
      message: 'We would love to chat about a Principal Frontend role.',
    });

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
    expect(res.ok).toBe(true);
    expect(res.refId).toBe('KN-TEST1');
  });

  it('surfaces server error messages when /api/contact fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ ok: false, error: 'Service unavailable' }),
      })
    );

    const adapter = createContactServiceAdapter();
    await expect(
      adapter.submit({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        projectType: 'Principal Frontend Role',
        message: 'Testing error propagation from server.',
      })
    ).rejects.toThrow('Service unavailable');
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
