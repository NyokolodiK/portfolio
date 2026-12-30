import { PROFILE } from '../data/portfolio';
import type { ContactPayload, ContactResponse, ContactService } from '../types/portfolio';

export function filterByPredicate<T>(
  items: T[],
  activeFilter: string,
  predicate: (item: T, filter: string) => boolean
): T[] {
  if (!activeFilter || activeFilter === 'All') return items;
  return items.filter((item) => predicate(item, activeFilter));
}

export function buildWhatsAppUrl(payload: ContactPayload, whatsappNumber = PROFILE.whatsappNumber): string {
  const text = [
    `Hi Kagiso, I'm ${payload.name.trim()} (${payload.email.trim()}).`,
    `Inquiry: ${payload.projectType}`,
    '',
    payload.message.trim(),
  ].join('\n');

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function createContactServiceAdapter(): ContactService {
  return {
    async submit(payload: ContactPayload): Promise<ContactResponse> {
      if (!payload.email.trim() || !payload.message.trim()) {
        throw new Error('Please complete all required fields before sending.');
      }

      const refId = `WA-${Date.now().toString(36).toUpperCase()}`;
      const whatsappUrl = buildWhatsAppUrl(payload);

      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }

      const firstName = payload.name.trim().split(/\s+/)[0] || 'there';
      return {
        ok: true,
        refId,
        whatsappUrl,
        message: `Thanks, ${firstName}. WhatsApp has been opened with your pre-filled message.`,
      };
    },
  };
}
