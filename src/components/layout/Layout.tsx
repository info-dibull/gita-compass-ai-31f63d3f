import { ReactNode, lazy, Suspense } from 'react';
import { Header } from './Header';
import { DynamicBreadcrumbs } from './DynamicBreadcrumbs';
import { cn } from '@/lib/utils';

// Footer is below-the-fold on most pages — lazy load to reduce initial JS
const Footer = lazy(() => import('./Footer').then(m => ({ default: m.Footer })));

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideHeader?: boolean;
  hideBreadcrumbs?: boolean;
  mainClassName?: string;
}

export function Layout({ children, hideFooter, hideHeader, hideBreadcrumbs, mainClassName }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {!hideHeader && <Header />}
      {!hideBreadcrumbs && <DynamicBreadcrumbs />}
      <main className={cn("flex-1", mainClassName)}>
        {children}
      </main>
      {!hideFooter && (
        <Suspense fallback={<div className="h-32" aria-hidden="true" />}>
          <Footer />
        </Suspense>
      )}
    </div>
  );
}
