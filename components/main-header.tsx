'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Navigation } from './navigation';
import { MobileMenu } from './mobile-menu';
import { navigationData } from '@/data/navigation-data';

export function MainHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 text-foreground backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6 md:px-10">
        <Link href="/" aria-label="Gauge Market Research home" className="flex shrink-0 items-baseline gap-2 text-foreground">
          <span className="text-2xl font-bold tracking-tight">gauge<span className="text-primary">.</span></span>
          <span className="hidden text-xs font-semibold uppercase leading-tight tracking-[0.08em] text-muted-foreground sm:block">market<br />research</span>
        </Link>
        <Navigation />
        <div className="flex items-center gap-3">
          <Link href="/request-proposal" className="hidden min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground sm:inline-flex">Request a proposal</Link>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open navigation menu"><Menu className="size-5" /></Button></SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto p-0 sm:w-80">
              <SheetHeader className="border-b border-border px-6 py-5"><SheetTitle className="text-left">Navigation</SheetTitle></SheetHeader>
              <MobileMenu navigationData={navigationData} onClose={() => setIsMobileMenuOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
