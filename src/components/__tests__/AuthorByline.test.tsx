import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthorByline } from '@/components/AuthorByline';

function renderByline(props: Parameters<typeof AuthorByline>[0] = {}) {
  return render(
    <MemoryRouter>
      <AuthorByline {...props} />
    </MemoryRouter>
  );
}

describe('AuthorByline', () => {
  it('renders default editorial team name', () => {
    renderByline();
    expect(
      screen.getByText('Bhagavad Gita Gyan Editorial Team')
    ).toBeInTheDocument();
    expect(screen.getByText(/Written/i)).toBeInTheDocument();
  });

  it('links to /about-author for E-E-A-T', () => {
    renderByline();
    const link = screen.getByRole('link', {
      name: /Bhagavad Gita Gyan Editorial Team/i,
    });
    expect(link).toHaveAttribute('href', '/about-author');
  });

  it('exposes schema.org Person microdata', () => {
    const { container } = renderByline();
    const wrapper = container.querySelector('[itemtype="https://schema.org/Person"]');
    expect(wrapper).not.toBeNull();
    const nameEl = container.querySelector('[itemprop="name"]');
    expect(nameEl?.textContent).toBe('Bhagavad Gita Gyan Editorial Team');
  });

  it('renders the updated date when provided', () => {
    renderByline({ updatedAt: '2026-04-20T10:50:47.757Z' });
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
    const time = screen.getByText(/April 20, 2026/i);
    expect(time.tagName.toLowerCase()).toBe('time');
    expect(time).toHaveAttribute('itemprop', 'dateModified');
  });

  it('honors a custom author name (used by blog posts)', () => {
    renderByline({ author: 'Bhagavad Gita Gyan' });
    expect(screen.getByText('Bhagavad Gita Gyan')).toBeInTheDocument();
  });

  it('omits the date block when updatedAt is missing (verse pages without commentary date)', () => {
    renderByline();
    expect(screen.queryByText(/Last updated/i)).not.toBeInTheDocument();
  });
});
