import { ReactNode, useEffect, useRef, useState } from 'react';

interface DeferUntilVisibleProps {
  children: ReactNode;
  /** Distance from viewport at which to mount children (default: 400px) */
  rootMargin?: string;
  /** Min height for placeholder to prevent layout shift */
  minHeight?: string;
  /** Optional className for the wrapper/placeholder */
  className?: string;
  /** If true, mount immediately (escape hatch) */
  eager?: boolean;
}

/**
 * Mounts children only when its placeholder is near the viewport.
 * Use to defer expensive components (data-fetching, heavy renders) below the fold,
 * even when they're already lazy() — Suspense alone fires fetches at parse time.
 */
export function DeferUntilVisible({
  children,
  rootMargin = '400px 0px',
  minHeight = '0px',
  className = '',
  eager = false,
}: DeferUntilVisibleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible || !ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) return <>{children}</>;

  return <div ref={ref} className={className} style={{ minHeight }} aria-hidden="true" />;
}
