import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cookie, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CONSENT_KEY = 'cookie-consent-accepted';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(CONSENT_KEY);
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, 'true');
    setVisible(false);
    // Notify same-tab listeners to load AdSense
    window.dispatchEvent(new Event('cookie-consent-granted'));
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, 'essential-only');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="mx-auto max-w-4xl rounded-xl border bg-card shadow-2xl p-4 md:p-6">
            <div className="flex items-start gap-3">
              <Cookie className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div className="flex-1 space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground text-sm md:text-base">
                    🍪 We value your privacy
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mt-1">
                    We use cookies to enhance your browsing experience, serve personalized ads, and analyze traffic. 
                    By clicking "Accept All", you consent to our use of cookies. Read our{' '}
                    <Link to="/privacy-policy" className="text-primary underline hover:no-underline">
                      Privacy Policy
                    </Link>{' '}
                    and{' '}
                    <Link to="/gdpr-policy" className="text-primary underline hover:no-underline">
                      GDPR Policy
                    </Link>{' '}
                    for more details.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={accept}>
                    Accept All
                  </Button>
                  <Button size="sm" variant="outline" onClick={decline}>
                    Essential Only
                  </Button>
                </div>
              </div>
              <button
                onClick={decline}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close cookie banner"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
