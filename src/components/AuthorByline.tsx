import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

interface AuthorBylineProps {
  author?: string;
  updatedAt?: string;
  className?: string;
}

/**
 * Author byline for E-E-A-T (AdSense / Google "People-First Content").
 * Renders a "Written by ... Last updated ..." line that links to the author bio page.
 */
export function AuthorByline({
  author = 'Bhagavad Gita Gyan Editorial Team',
  updatedAt,
  className = '',
}: AuthorBylineProps) {
  const formatted = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground ${className}`}
      itemScope
      itemType="https://schema.org/Person"
    >
      <ShieldCheck className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
      <span>
        Written &amp; reviewed by{' '}
        <Link
          to="/about-author"
          className="font-semibold text-foreground hover:text-primary underline-offset-2 hover:underline"
          itemProp="name"
        >
          {author}
        </Link>
      </span>
      {formatted && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            Last updated:{' '}
            <time dateTime={updatedAt} itemProp="dateModified">
              {formatted}
            </time>
          </span>
        </>
      )}
    </div>
  );
}
