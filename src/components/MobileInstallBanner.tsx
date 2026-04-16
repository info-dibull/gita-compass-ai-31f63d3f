import { useState, useEffect } from 'react';
import { useInstallPrompt } from '@/hooks/useInstallPrompt';
import { Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MOBILE_REGEX = /Android|iPhone|iPad|iPod|webOS|BlackBerry|Opera Mini|IEMobile/i;

export function MobileInstallBanner() {
  const { isInstallable, isInstalled, promptInstall } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    const isMobile = MOBILE_REGEX.test(navigator.userAgent);
    const wasDismissed = sessionStorage.getItem('install-banner-dismissed') === '1';
    if (isMobile && !isInstalled && !wasDismissed) {
      setDismissed(false);
    }
  }, [isInstalled]);

  if (dismissed || isInstalled) return null;

  const handleDismiss = () => {
    sessionStorage.setItem('install-banner-dismissed', '1');
    setDismissed(true);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-card border border-border rounded-xl shadow-lg p-4 flex items-center gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Download className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground">Install the App</p>
          <p className="text-xs text-muted-foreground truncate">Get faster access from your home screen</p>
        </div>
        {isInstallable && (
          <Button size="sm" onClick={promptInstall} className="flex-shrink-0 text-xs">
            Install
          </Button>
        )}
        <button
          onClick={handleDismiss}
          className="flex-shrink-0 p-1.5 rounded-full hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
