import type { ContactPayload, ContactResponse, ContactService } from '../types/portfolio';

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
    async submit(payload: ContactPayload): Promise<ContactResponse> {
      if (!payload.email.trim() || !payload.message.trim()) {
        throw new Error('Please complete all required fields before sending.');
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | (ContactResponse & { error?: string })
        | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error || 'Unable to send message right now. Please email knyokolodi@gmail.com.'
        );
      }

      return data;
    },
  };
}
