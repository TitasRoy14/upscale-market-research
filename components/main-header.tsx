'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import Link from 'next/link';
import { Navigation } from './navigation';
import { MobileMenu } from './mobile-menu';
import { navigationData } from '@/data/navigation-data';

export function MainHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // const navigationData = await getNavigationData();

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md shadow-lg'
          : 'bg-white/95 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16 md:h-20 gap-2 md:gap-4">
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center group cursor-pointer flex-shrink-0 min-w-0"
          >
            <div className="relative">
              <div className="text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-bold text-slate-800 group-hover:text-slate-700 transition-colors">
                <span className="truncate">The Business</span>
                <span className="text-teal-600 group-hover:text-teal-500 transition-colors text-xl sm:text-2xl md:text-3xl 2xl:text-4xl">
                  ■
                </span>
              </div>
              <div className="text-xs md:text-sm text-slate-500 font-medium tracking-wide">
                <span className="truncate">Research Company</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <Navigation />

          {/* Right Side */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0 ml-auto">
            <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-3 sm:px-4 md:px-5 2xl:px-6 py-2 md:py-3 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hidden sm:flex text-xs sm:text-sm 2xl:text-sm whitespace-nowrap animate-blink-shadow">
              <Link
                href="/request-proposal"
                className="hidden lg:inline 2xl:inline"
              >
                Request Proposal
              </Link>
              <span className="lg:hidden 2xl:hidden">Request</span>
            </Button>
            {/* <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-teal-50 rounded-full transition-all duration-300 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 flex-shrink-0"
            >
              <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5" />
              <Badge className="absolute -top-1 -right-1 md:-top-2 md:-right-2 h-4 w-4 md:h-5 md:w-5 p-0 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </Badge>
            </Button> */}

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="xl:hidden h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0"
                >
                  <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:w-80 p-0 overflow-y-auto"
              >
                <SheetHeader className="px-6 py-4 border-b border-slate-200">
                  <SheetTitle className="text-left text-lg font-semibold text-slate-800">
                    Navigation
                  </SheetTitle>
                </SheetHeader>
                <MobileMenu
                  navigationData={navigationData}
                  onClose={() => setIsMobileMenuOpen(false)}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
