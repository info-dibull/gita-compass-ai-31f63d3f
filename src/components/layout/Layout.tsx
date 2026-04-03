import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { DynamicBreadcrumbs } from './DynamicBreadcrumbs';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideHeader?: boolean;
  hideBreadcrumbs?: boolean;
  mainClassName?: string;
}

export function Layout({ children, hideFooter, hideHeader, hideBreadcrumbs, mainClassName }: LayoutProps) {
  const isOverflowHidden = mainClassName?.includes('overflow-hidden');
  return (
    <div className={cn("flex flex-col", isOverflowHidden ? "h-screen" : "min-h-screen")}>
      {!hideHeader && <Header />}
      {!hideBreadcrumbs && <DynamicBreadcrumbs />}
      <main className={cn("flex-1 min-h-0", mainClassName)}>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
