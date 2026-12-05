'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import Link from 'next/link';

interface MobileMenuProps {
  navigationData: any[];
  onClose: () => void;
}

// Add the slugify function to match your routing
function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function MobileMenu({ navigationData, onClose }: MobileMenuProps) {
  const [openMobileDropdowns, setOpenMobileDropdowns] = useState<Set<string>>(
    new Set()
  );
  const [openCategoryDropdowns, setOpenCategoryDropdowns] = useState<
    Set<string>
  >(new Set());

  const toggleMobileDropdown = (title: string) => {
    setOpenMobileDropdowns((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  const toggleCategoryDropdown = (title: string) => {
    setOpenCategoryDropdowns((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  return (
    <div className="px-6 py-4 space-y-2">
      {/* Mobile Request Proposal Button */}
      <Button asChild className="mb-4 w-full bg-primary text-primary-foreground sm:hidden" onClick={onClose}>
        <Link href="/request-proposal">Request Proposal</Link>
      </Button>

      {navigationData.map((item) => (
        <Collapsible
          key={item.title}
          open={openMobileDropdowns.has(item.title)}
          onOpenChange={() => toggleMobileDropdown(item.title)}
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between font-medium text-slate-800 py-3 px-0 h-auto hover:bg-slate-50"
            >
              <div className="flex items-center">
                <item.icon className="h-4 w-4 mr-2 text-teal-600" />
                <span className="text-base truncate">{item.title}</span>
              </div>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 flex-shrink-0 ${
                  openMobileDropdowns.has(item.title) ? 'rotate-180' : ''
                }`}
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-1 mt-2">
            <div className="pl-4 space-y-1">
              {/* Handle Reports Store with megaMenuCategories */}
              {item.title === 'Reports Store' && item.megaMenuCategories
                ? item.megaMenuCategories.map((category: any) => (
                    <Collapsible
                      key={category.title}
                      open={openCategoryDropdowns.has(category.title)}
                      onOpenChange={() =>
                        toggleCategoryDropdown(category.title)
                      }
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          className="w-full justify-between py-2 px-3 text-slate-700 font-medium bg-slate-50 rounded-lg hover:bg-slate-100 h-auto"
                        >
                          <div className="flex items-center">
                            <category.icon className="h-4 w-4 text-teal-600 mr-2" />
                            <span className="text-sm truncate">
                              {category.title}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-3 w-3 transition-transform duration-300 flex-shrink-0 ${
                              openCategoryDropdowns.has(category.title)
                                ? 'rotate-180'
                                : ''
                            }`}
                          />
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="space-y-1 mt-1">
                        <div className="pl-6 space-y-1">
                          {category.subcategories?.map((subcat: string) => (
                            <Link
                              key={subcat}
                              href={`/category/${slugify(
                                category.title
                              )}?subcategory=${slugify(subcat)}`}
                              className="block py-1 px-3 text-slate-600 hover:text-teal-600 hover:bg-teal-50 transition-colors rounded-lg text-xs"
                              onClick={onClose}
                            >
                              {subcat}
                            </Link>
                          ))}
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  ))
                : /* Handle other navigation items with regular subcategories */
                  item.subcategories?.map((sub: any) => (
                    <Link
                      key={sub.title}
                      href={sub.href}
                      className="flex items-center py-2 px-3 text-slate-700 hover:text-teal-600 hover:bg-teal-50 transition-colors rounded-lg"
                      onClick={onClose}
                    >
                      <sub.icon className="h-4 w-4 text-teal-600 mr-2" />
                      <span className="text-sm">{sub.title}</span>
                    </Link>
                  ))}
            </div>
          </CollapsibleContent>
          <Separator className="my-3" />
        </Collapsible>
      ))}

      {/* Mobile Contact Links */}
      <div className="pt-4 space-y-2 border-t border-slate-200">
        <Link
          href="#"
          className="block py-2 text-slate-600 hover:text-teal-600 transition-colors truncate"
          onClick={onClose}
        >
          Our Offerings
        </Link>
        <Link
          href="#"
          className="block py-2 text-slate-600 hover:text-teal-600 transition-colors truncate"
          onClick={onClose}
        >
          About Us
        </Link>
        <Link
          href="#"
          className="block py-2 text-slate-600 hover:text-teal-600 transition-colors truncate"
          onClick={onClose}
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
