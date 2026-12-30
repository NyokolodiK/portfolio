import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ContactSection } from './ContactSection';
import type { ContactService } from '../../types/portfolio';

describe('ContactSection', () => {
  it('shows validation errors and focuses the first invalid field on submit', async () => {
    const mockService: ContactService = {
      submit: vi.fn(),
    };
    render(
      <ContactSection
        contactService={mockService}
        onCopyEmail={vi.fn()}
        onNotify={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /send via whatsapp/i }));

    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/please share a brief overview/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/name/i)).toHaveFocus();
    expect(mockService.submit).not.toHaveBeenCalled();
  });

  it('submits valid inquiry and renders WhatsApp confirmation link', async () => {
    const mockService: ContactService = {
      submit: vi.fn().mockResolvedValue({
        ok: true,
        refId: 'WA-TEST123',
        whatsappUrl: 'https://wa.me/27723828823?text=Hello',
        message: 'Thanks, Kagiso. WhatsApp has been opened with your pre-filled message.',
      }),
    };
    const onNotify = vi.fn();

    render(
      <ContactSection
        contactService={mockService}
        onCopyEmail={vi.fn()}
        onNotify={onNotify}
      />
    );

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'Kagiso Nyokolodi' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'kagiso@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Looking to collaborate on an AI architecture engagement.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /send via whatsapp/i }));

    await waitFor(() => {
      expect(screen.getByText(/ready for whatsapp/i)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /open whatsapp/i })).toHaveAttribute(
      'href',
      'https://wa.me/27723828823?text=Hello'
    );
    expect(onNotify).toHaveBeenCalledWith('Message sent successfully');
  });
});
