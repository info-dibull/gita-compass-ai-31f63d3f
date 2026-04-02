import { useEffect } from 'react';

/**
 * Redirects non-www traffic to www.bhagavadgitagyan.com.
 * Place inside the app root. This is a client-side fallback;
 * a server-side 301 at the DNS/hosting level is recommended too.
 */
export function NonWwwRedirect() {
  useEffect(() => {
    const { hostname, href } = window.location;
    if (hostname === 'bhagavadgitagyan.com') {
      window.location.replace(href.replace('://bhagavadgitagyan.com', '://www.bhagavadgitagyan.com'));
    }
  }, []);
  return null;
}
