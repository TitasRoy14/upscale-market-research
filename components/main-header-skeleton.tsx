import React from 'react';
import { Skeleton } from './ui/skeleton';

const MainHeaderSkeleton = () => {
  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b bg-white/95 shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16 md:h-20 gap-2 md:gap-4">
          {/* Logo Skeleton */}
          <div className="flex items-center flex-shrink-0 min-w-0">
            <div className="relative">
              <Skeleton className="h-6 w-32 sm:h-7 sm:w-36 md:h-8 md:w-40 2xl:h-9 2xl:w-44 mb-1" />
              <Skeleton className="h-3 w-24 sm:h-3 sm:w-28 md:h-4 md:w-32" />
            </div>
          </div>

          {/* Desktop Navigation Skeleton - Hidden on mobile */}
          <div className="hidden 2xl:flex items-center space-x-2 flex-1 justify-center min-w-0 max-w-3xl mx-4">
            {[...Array(5)].map((_, index) => (
              <Skeleton key={index} className="h-8 w-20 rounded-md" />
            ))}
          </div>

          {/* Compact Desktop Navigation Skeleton - Hidden on mobile */}
          <div className="hidden xl:flex 2xl:hidden items-center space-x-3 flex-shrink min-w-0">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="relative flex items-center space-x-1">
                <Skeleton className="h-3 w-3 rounded" />
                <Skeleton className="h-7 w-16 rounded-md" />
              </div>
            ))}
            <Skeleton className="h-7 w-12 rounded-md" />
          </div>

          {/* Right Side Skeleton */}
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0 ml-auto">
            {/* Request Proposal Button Skeleton */}
            <Skeleton className="h-8 w-20 sm:h-10 sm:w-24 md:h-12 md:w-28 2xl:w-32 rounded-full hidden sm:block" />

            {/* Shopping Cart Skeleton */}
            <div className="relative">
              <Skeleton className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-full" />
              <Skeleton className="absolute -top-1 -right-1 md:-top-2 md:-right-2 h-4 w-4 md:h-5 md:w-5 rounded-full" />
            </div>

            {/* Mobile Menu Button Skeleton */}
            <Skeleton className="xl:hidden h-8 w-8 sm:h-10 sm:w-10 rounded" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default MainHeaderSkeleton;
