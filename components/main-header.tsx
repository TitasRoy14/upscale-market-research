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
import logo from '@/public/new-logo.png';
import Image from 'next/image';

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

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-md shadow-lg border-[#D6E3EF]/60'
          : 'bg-white/95 shadow-sm border-[#D6E3EF]/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16 md:h-20 gap-2 md:gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group cursor-pointer flex-shrink-0 min-w-0"
          >
            <div className="relative">
              <Image
                src={logo}
                alt="Logo"
                height={100}
                width={300}
                className=""
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <Navigation />

          {/* Right Side */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0 ml-auto">
            <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white px-3 sm:px-4 md:px-5 2xl:px-6 py-2 md:py-3 font-semibold rounded-full shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl hover:shadow-[#2C8EBF]/30 transition-all duration-300 hover:scale-105 hidden sm:flex text-xs sm:text-sm 2xl:text-sm whitespace-nowrap animate-blink-shadow">
              <Link
                href="/request-proposal"
                className="hidden lg:inline 2xl:inline"
              >
                Request Proposal
              </Link>
              <span className="lg:hidden 2xl:hidden">Request</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="xl:hidden h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 hover:bg-[#F4F7FB]"
                >
                  <Menu className="h-4 w-4 sm:h-5 sm:w-5 text-[#28305F]" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:w-80 p-0 overflow-y-auto"
              >
                <SheetHeader className="px-6 py-4 border-b border-[#D6E3EF]/60">
                  <SheetTitle className="text-left text-lg font-semibold text-[#28305F]">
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