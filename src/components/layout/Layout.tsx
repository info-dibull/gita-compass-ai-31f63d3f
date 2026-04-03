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
  return (
    <div className="min-h-screen flex flex-col">
      {!hideHeader && <Header />}
      {!hideBreadcrumbs && <DynamicBreadcrumbs />}
      <main className={cn("flex-1", mainClassName)}>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
