import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const CANONICAL_DOMAIN = 'https://www.bhagavadgitagyan.com';

/**
 * Global canonical tag that automatically sets a self-referencing canonical URL
 * for every page. Normalizes the path by stripping trailing slashes, query
 * parameters, and hash fragments so crawlers always see one clean canonical.
 * Individual pages using SEOHead will override this with their own canonical
 * tag since react-helmet-async uses last-rendered-wins.
 */
export function GlobalCanonical() {
  const location = useLocation();

  // Normalize: strip trailing slash (except root "/"), ignore search & hash
  const normalizedPath =
    location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1)
      : location.pathname;

  const canonical = `${CANONICAL_DOMAIN}${normalizedPath}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonical} />
    </Helmet>
  );
}
