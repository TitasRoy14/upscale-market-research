'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Pencil } from 'lucide-react';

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
  const Icon = Pencil;
  // const searchParams = useSearchParams();
  const selectedSub = searchParams.get('subcategory');
  const color = 'text-blue-700';
  const bgColor = 'bg-blue-50';
  const borderColor = 'border-blue-200';
  const hoverColor = 'hover:bg-blue-100';

  return (
    <Card className="shadow-md">
      <CardContent className="p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`${bgColor} rounded-lg p-2`}>
            <Icon className={`${color} h-5 w-5`} />
          </div>
          <div>
            <h3 className={`font-semibold text-slate-800 leading-tight`}>
              {category.name}
            </h3>
            <p className="text-xs text-slate-600">
              {category.subCategory.length} subcategories
            </p>
          </div>
        </div>

        {/* Subcategories */}
        <nav
          className="space-y-1.5 max-h-[60vh] overflow-auto no-scrollbar pr-1"
          aria-label={`${category.name} subcategories`}
        >
          {category.subCategory.map((sub) => {
            const selected = selectedSub === sub.slug;
            return (
              <Link
                key={sub.id}
                href={`?subcategory=${encodeURIComponent(sub.slug)}`}
                aria-current={selected ? 'page' : undefined}
                className={cn(
                  'block text-sm rounded-md px-2 py-2 transition-colors',
                  'text-slate-700 hover:text-slate-900 hover:bg-slate-50',
                  selected &&
                    'bg-teal-50 text-teal-800 hover:text-teal-900 border-l-2 border-teal-500'
                )}
              >
                <div className="truncate">{sub.name}</div>
              </Link>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}
