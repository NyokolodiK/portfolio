import type { ContactPayload, ContactService } from '../types/portfolio';

export function filterByPredicate<T>(
  items: T[],
  activeFilter: string,
  predicate: (item: T, filter: string) => boolean
): T[] {
  if (!activeFilter || activeFilter === 'All') return items;
  return items.filter((item) => predicate(item, activeFilter));
}

export function createContactServiceAdapter(): ContactService {
  return {
    async submit(payload: ContactPayload) {
      await new Promise((resolve) => setTimeout(resolve, 650));
      if (!payload.email.trim() || !payload.message.trim()) {
        throw new Error('Please complete all required fields before sending.');
      }
      const refId = `KN-${Date.now().toString(36).toUpperCase()}`;
      const firstName = payload.name.trim().split(/\s+/)[0] || 'there';
      return {
        ok: true,
        refId,
        message: `Thank you, ${firstName}. Your inquiry has been queued (${refId}).`,
      };
    },
  };
}
