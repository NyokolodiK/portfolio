import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    window.location.hash = '';
    window.scrollTo = vi.fn();
  });

  it('renders hero, case studies, and opens a full-page case study', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /principal frontend/i })
    ).toBeInTheDocument();

    const openBtn = screen.getByRole('button', {
      name: /open ai agent assistant case study/i,
    });
    fireEvent.click(openBtn);

    expect(
      screen.getByRole('button', { name: /back to portfolio/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /ai agent assistant/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /ai travel assistant system architecture diagram/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Native Platform MCP')).toBeInTheDocument();
    expect(screen.getAllByText('Arize Signal').length).toBeGreaterThanOrEqual(2);
  });

  it('filters certifications by provider', () => {
    render(<App />);

    expect(screen.getByText(/certifications \(15\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'DataCamp' }));
    expect(screen.getByText(/certifications \(7\)/i)).toBeInTheDocument();
  });
});
