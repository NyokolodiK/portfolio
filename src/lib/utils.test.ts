import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildWhatsAppUrl, createContactServiceAdapter, filterByPredicate } from './utils';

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

describe('buildWhatsAppUrl', () => {
  it('encodes inquiry details into a wa.me URL', () => {
    const url = buildWhatsAppUrl(
      {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        projectType: 'Principal Frontend Role',
        message: 'Let us discuss a frontend architecture role.',
      },
      '27723828823'
    );
    expect(url.startsWith('https://wa.me/27723828823?text=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('Ada Lovelace');
    expect(decodeURIComponent(url)).toContain('Principal Frontend Role');
  });
});

describe('createContactServiceAdapter', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('opens WhatsApp with pre-filled inquiry for valid payloads', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    const adapter = createContactServiceAdapter();
    const res = await adapter.submit({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      projectType: 'Principal Frontend Role',
      message: 'We would love to chat about a Principal Frontend role.',
    });

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/27723828823?text='),
      '_blank',
      'noopener,noreferrer'
    );
    expect(res.ok).toBe(true);
    expect(res.refId).toMatch(/^WA-/);
    expect(res.whatsappUrl).toContain('https://wa.me/27723828823?text=');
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
