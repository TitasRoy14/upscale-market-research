'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FolderOpen, ChevronRight } from 'lucide-react';

type Category = {
  name: string;
  id: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  subCategory: {
    name: string;
    id: string;
    slug: string;
    createdAt: Date;
    updatedAt: Date;
    categoryId: string;
  }[];
};

export function CategorySidebar({
  category,
  searchParams,
}: {
  category: Category;
  searchParams: ReadonlyURLSearchParams;
}) {
  const selectedSub = searchParams.get('subcategory');

  return (
    <Card className="shadow-sm border-slate-200 rounded-xl overflow-hidden bg-white">
      <CardContent className="p-0">
        {/* Header - Light Blue */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-2 border border-blue-200 shadow-sm">
              <FolderOpen className="h-5 w-5 text-[#3d5a99]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#1e2a4a] leading-tight font-['Poppins',sans-serif]">
                {category.name}
              </h3>
              <p className="text-xs text-slate-500">
                {category.subCategory.length} subcategories
              </p>
            </div>
          </div>
        </div>

        {/* Subcategories */}
        <nav
          className="p-3 max-h-[60vh] overflow-auto no-scrollbar"
          aria-label={`${category.name} subcategories`}
        >
          <div className="space-y-1">
            {/* "All" option */}
            <Link
              href={`/category/${category.slug}`}
              aria-current={!selectedSub ? 'page' : undefined}
              className={cn(
                'group flex items-center justify-between text-sm rounded-lg px-3 py-2.5 transition-all duration-200',
                !selectedSub
                  ? 'bg-blue-50 text-[#1e2a4a] border-l-3 border-[#3d5a99] font-medium'
                  : 'text-slate-600 hover:text-[#1e2a4a] hover:bg-blue-50/50'
              )}
            >
              <span>All Reports</span>
              <ChevronRight 
                className={cn(
                  'h-4 w-4 transition-transform',
                  !selectedSub ? 'text-[#3d5a99]' : 'text-slate-400 group-hover:text-[#3d5a99] group-hover:translate-x-0.5'
                )} 
              />
            </Link>

            {/* Divider */}
            <div className="border-t border-slate-100 my-2" />

            {/* Subcategory Links */}
            {category.subCategory.map((sub) => {
              const selected = selectedSub === sub.slug;
              return (
                    <Link
  key={sub.id}
  href={`?subcategory=${encodeURIComponent(sub.slug)}`}
  aria-current={selected ? 'page' : undefined}
  className={cn(
    'group flex items-center justify-between text-sm rounded-lg px-3 py-2.5 transition-colors duration-300',
    selected
      ? 'bg-blue-50 text-[#1e2a4a] border-l-3 border-[#3d5a99] font-medium'
      : 'text-slate-600 hover:text-[#1e2a4a] hover:bg-blue-50/50'
  )}
>
  <span className="truncate">{sub.name}</span>

  <ChevronRight
    className={cn(
      'h-4 w-4 flex-shrink-0 transform-gpu transition-[transform,opacity,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
      selected
        ? 'text-[#3d5a99] opacity-100 translate-x-0'
        : 'text-slate-400 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#3d5a99] group-hover:delay-75'
    )}
  />
</Link>
              );
            })}
          </div>
        </nav>

        {/* Footer Stats */}
        <div className="border-t border-slate-100 px-4 py-3 bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
          <p className="text-xs text-slate-500 text-center">
            Browse all <span className="font-semibold text-[#1e2a4a]">{category.subCategory.length}</span> segments
          </p>
        </div>
      </CardContent>
    </Card>
  );
}