import { useEffect, useRef, useState } from 'react';

const AD_CLIENT = 'ca-pub-4885234064479167';
const CONSENT_KEY = 'cookie-consent-accepted';

interface AdSenseUnitProps {
  adSlot: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  className?: string;
}

export function AdSenseUnit({ adSlot, adFormat = 'auto', fullWidthResponsive = true, className = '' }: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const [consented, setConsented] = useState(() => localStorage.getItem(CONSENT_KEY) === 'true');
  const pushed = useRef(false);

  // Listen for consent changes
  useEffect(() => {
    const handleConsent = () => setConsented(localStorage.getItem(CONSENT_KEY) === 'true');
    window.addEventListener('cookie-consent-granted', handleConsent);
    window.addEventListener('storage', (e) => {
      if (e.key === CONSENT_KEY) handleConsent();
    });
    return () => {
      window.removeEventListener('cookie-consent-granted', handleConsent);
    };
  }, []);

  // Push ad when consented and script loaded
  useEffect(() => {
    if (!consented || pushed.current) return;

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

    // Wait for adsbygoogle script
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
  }, [consented]);

  if (!consented) return null;

  return (
    <div className={`my-6 flex justify-center ${className}`}>
      <ins
        className="adsbygoogle"
        ref={adRef}
        style={{ display: 'block' }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
      />
    </div>
  );
}
