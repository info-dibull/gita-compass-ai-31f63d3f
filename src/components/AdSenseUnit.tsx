import { useEffect, useRef, useState } from 'react';

const AD_CLIENT = 'ca-pub-4885234064479167';
const CONSENT_KEY = 'cookie-consent-accepted';

interface AdSenseUnitProps {
  adSlot: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  className?: string;
}

// TEMPORARILY DISABLED: AdSense ads are disabled site-wide while awaiting AdSense
// approval. Google flagged the site for "Low value content" and showing ads before
// approval is a red flag. Re-enable by removing the early `return null` below once
// approval is granted.
const ADSENSE_ENABLED = false;

export function AdSenseUnit({ adSlot, adFormat = 'auto', fullWidthResponsive = true, className = '' }: AdSenseUnitProps) {
  // Early no-op while ads are disabled — keeps all call sites intact.
  if (!ADSENSE_ENABLED) return null;

  const containerRef = useRef<HTMLDivElement>(null);
  const adRef = useRef<HTMLModElement>(null);
  const [consented, setConsented] = useState(() => localStorage.getItem(CONSENT_KEY) === 'true');
  const [inView, setInView] = useState(false);
  const pushed = useRef(false);

  // Listen for consent changes
  useEffect(() => {
    const handleConsent = () => setConsented(localStorage.getItem(CONSENT_KEY) === 'true');
    window.addEventListener('cookie-consent-granted', handleConsent);
    const onStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_KEY) handleConsent();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('cookie-consent-granted', handleConsent);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // Intersection Observer — only mount the ad when the placeholder is near the viewport
  useEffect(() => {
    if (!containerRef.current || inView) return;

    // Fallback for older browsers
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' } // start loading ~600px before entering viewport
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [inView]);

  // Push ad when consented, in view, and script loaded
  useEffect(() => {
    if (!consented || !inView || pushed.current) return;

    const tryPush = () => {
      try {
        if ((window as any).adsbygoogle && adRef.current) {
          (window as any).adsbygoogle.push({});
          pushed.current = true;
        }
      } catch (e) {
        // AdSense not ready yet
      }
    };

    const interval = setInterval(() => {
      if ((window as any).adsbygoogle) {
        tryPush();
        clearInterval(interval);
      }
    }, 500);

    const timeout = setTimeout(() => clearInterval(interval), 15000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [consented, inView]);

  if (!consented) return <div ref={containerRef} className={className} aria-hidden="true" />;

  return (
    <div ref={containerRef} className={`my-6 flex justify-center min-h-[100px] ${className}`}>
      {inView && (
        <ins
          className="adsbygoogle"
          ref={adRef}
          style={{ display: 'block' }}
          data-ad-client={AD_CLIENT}
          data-ad-slot={adSlot}
          data-ad-format={adFormat}
          data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
        />
      )}
    </div>
  );
}
