import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  it('renders direct contact channels and triggers email copy', () => {
    const onCopyEmail = vi.fn();
    render(<ContactSection onCopyEmail={onCopyEmail} />);

    fireEvent.click(screen.getByRole('button', { name: /knyokolodi@gmail\.com/i }));
    expect(onCopyEmail).toHaveBeenCalledTimes(1);

    expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute(
      'href',
      'https://wa.me/27723828823'
    );
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/kagiso-nyokolodi'
    );
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/NyokolodiK'
    );
    expect(screen.getByRole('link', { name: /resume \/ cv/i })).toHaveAttribute(
      'href',
      expect.stringContaining('drive.google.com')
    );
  });
});
