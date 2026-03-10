import { ChevronRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export function TopHeader() {
  return (
    <div className="bg-gradient-to-r from-[#1A2040] to-[#28305F] text-white py-3 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        {/* Left side - hidden on mobile */}
        <div className="hidden md:block"></div>

        {/* Right side */}
        <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-8 text-sm ml-auto">
          <Link
            href="/our-offerings"
            className="hover:text-[#1BA5D0] transition-all duration-300 items-center group hidden xl:flex"
          >
            <span className="truncate">Our Offerings</span>
            <ChevronRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
          </Link>
          <Link
            href="/about-us"
            className="hover:text-[#1BA5D0] transition-all duration-300 items-center group hidden xl:flex"
          >
            <span className="truncate">About Us</span>
            <ChevronRight className="h-3 w-3 ml-1 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
          </Link>
          <Link
            href="/contact"
            className="hover:text-[#1BA5D0] transition-all duration-300 hidden lg:block"
          >
            <span className="truncate">Contact</span>
          </Link>
          <div className="flex items-center bg-white/10 rounded-full p-1 backdrop-blur-sm flex-shrink-0">
            <Input
              placeholder="Search..."
              className="w-20 sm:w-24 md:w-32 lg:w-36 h-8 text-white placeholder:text-white/70 bg-transparent border-0 focus:ring-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button
              size="sm"
              className="h-7 w-7 p-0 bg-[#2C8EBF] hover:bg-[#1BA5D0] rounded-full transition-all duration-300 hover:scale-105 flex-shrink-0"
            >
              <Search className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}