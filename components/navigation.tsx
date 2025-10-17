'use client';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import {
  Building2,
  TrendingUp,
  Database,
  Search,
  FileText,
  ShoppingBag,
  Smartphone,
  Factory,
  Heart,
  Cpu,
  Zap,
  Globe,
  Users,
  Target,
  BarChart3,
  Award,
  Car,
  Leaf,
  Banknote,
  Plane,
  Home,
  Gamepad2,
  Shirt,
} from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { fetchCatAndSubCategoryForNavigation } from '@/lib/action';

type SubCategory = {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  categoryId: string;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
  subCategory: SubCategory[];
};

type CategoriesAndSub = Category[];

// Add the slugify function to match your routing
function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function Navigation() {
  const [categories, setCategories] = useState<CategoriesAndSub>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Debounced hover handlers
  const handleMouseEnter = useCallback((itemTitle: string) => {
    // Clear any existing hide timeout
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    // Clear existing hover timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    // Set new hover timeout
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(itemTitle);
    }, 150); // 150ms delay before showing
  }, []);

  const handleMouseLeave = useCallback(() => {
    // Clear hover timeout if still pending
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    // Set hide timeout
    hideTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200); // 200ms delay before hiding
  }, []);

  // Keep dropdown open when hovering over it
  const handleDropdownMouseEnter = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  }, []);

  // Hide dropdown when leaving dropdown area
  const handleDropdownMouseLeave = useCallback(() => {
    hideTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 200);
  }, []);

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  // Cache key and expiry time (24 hours)
  const CACHE_KEY = 'navigation_categories';
  const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

  // Function to get cached data
  const getCachedData = useCallback(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        const now = Date.now();

        // Check if cache is still valid (within 24 hours)
        if (now - timestamp < CACHE_EXPIRY) {
          return data;
        }
      }
    } catch (error) {
      console.error('Error reading from cache:', error);
    }
    return null;
  }, []);

  // Function to set cached data
  const setCachedData = useCallback((data: CategoriesAndSub) => {
    try {
      const cacheObject = {
        data,
        timestamp: Date.now(),
      };
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject));
    } catch (error) {
      console.error('Error writing to cache:', error);
    }
  }, []);

  // Fetch categories with caching, error handling and loading state
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);

        // Try to get cached data first
        const cachedCategories = getCachedData();

        if (cachedCategories) {
          setCategories(cachedCategories);
          setIsLoading(false);
          return;
        }

        // If no valid cache, fetch from API
        const categoriesAndSub = await fetchCatAndSubCategoryForNavigation();
        setCategories(categoriesAndSub);

        // Cache the new data
        setCachedData(categoriesAndSub);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        setCategories([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [getCachedData, setCachedData]);

  // Icon and color mappings for categories
  const categoryIconMap: Record<string, any> = {
    'healthcare-life-sciences': Heart,
    'technology-media': Cpu,
    'automotive-transportation': Car,
    'electronics-semiconductors': Smartphone,
    'industrial-manufacturing': Factory,
    'energy-sustainability': Leaf,
    'financial-services': Banknote,
    'consumer-goods-retail': ShoppingBag,
    'aerospace-defense': Plane,
    'construction-real-estate': Home,
    'entertainment-gaming': Gamepad2,
    'textiles-apparel': Shirt,
  };

  const categoryColorMap: Record<string, string> = {
    'healthcare-life-sciences': 'text-red-600',
    'technology-media': 'text-blue-600',
    'automotive-transportation': 'text-green-600',
    'electronics-semiconductors': 'text-purple-600',
    'industrial-manufacturing': 'text-orange-600',
    'energy-sustainability': 'text-emerald-600',
    'financial-services': 'text-yellow-600',
    'consumer-goods-retail': 'text-pink-600',
    'aerospace-defense': 'text-indigo-600',
    'construction-real-estate': 'text-teal-600',
    'entertainment-gaming': 'text-violet-600',
    'textiles-apparel': 'text-rose-600',
  };

  // Don't render complex menu until data is loaded
  if (isLoading) {
    return (
      <>
        {/* Desktop Navigation Skeleton */}
        <nav className="hidden 2xl:flex items-center space-x-2 flex-1 justify-center min-w-0 max-w-3xl mx-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="relative">
              <Skeleton className="h-8 w-20 rounded-md" />
            </div>
          ))}
        </nav>

        {/* Compact Desktop Navigation Skeleton */}
        <nav className="hidden xl:flex 2xl:hidden items-center space-x-3 flex-shrink min-w-0">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="relative flex items-center space-x-1">
              <Skeleton className="h-3 w-3 rounded" />
              <Skeleton className="h-7 w-16 rounded-md" />
            </div>
          ))}
          <Skeleton className="h-7 w-12 rounded-md" />
        </nav>
      </>
    );
  }

  // Navigation data with database-driven Reports Store and static other items
  const navigationData = [
    {
      title: 'Reports Store',
      href: '#',
      icon: Building2,
      megaMenuCategories: categories.map((category) => ({
        title: category.name,
        slug: category.slug,
        icon: categoryIconMap[category.slug] || Building2,
        color: categoryColorMap[category.slug] || 'text-gray-600',
        subcategories: category.subCategory.map((sub) => ({
          name: sub.name,
          slug: sub.slug,
        })),
      })),
      subcategories: categories.map((category) => ({
        title: category.name,
        href: `/category/${category.slug}`,
        icon: categoryIconMap[category.slug] || Building2,
      })),
    },
    {
      title: 'Mega Trends',
      href: '#',
      icon: TrendingUp,
      subcategories: [
        { title: 'AI & Machine Learning', href: '#', icon: Zap },
        { title: 'Sustainability', href: '#', icon: Globe },
        { title: 'Digital Transformation', href: '#', icon: TrendingUp },
        { title: 'Future of Work', href: '#', icon: Users },
        { title: 'Climate Change', href: '#', icon: Globe },
        { title: 'Demographic Shifts', href: '#', icon: Users },
      ],
    },
    {
      title: 'Market Intelligence',
      href: '#',
      icon: Database,
      subcategories: [
        { title: 'Data Analytics', href: '#', icon: Database },
        { title: 'Market Forecasting', href: '#', icon: TrendingUp },
        { title: 'Competitive Intelligence', href: '#', icon: Target },
        { title: 'Industry Benchmarks', href: '#', icon: BarChart3 },
        { title: 'Custom Dashboards', href: '#', icon: FileText },
        { title: 'API Access', href: '#', icon: Zap },
      ],
    },
    {
      title: 'Custom Research',
      href: '#',
      icon: Search,
      subcategories: [
        { title: 'Primary Research', href: '#', icon: Search },
        { title: 'Secondary Research', href: '#', icon: FileText },
        { title: 'Market Sizing', href: '#', icon: Target },
        { title: 'Competitive Analysis', href: '#', icon: BarChart3 },
        { title: 'Consumer Surveys', href: '#', icon: Users },
        { title: 'Expert Interviews', href: '#', icon: Award },
      ],
    },
    {
      title: 'Continuous Research',
      href: '#',
      icon: FileText,
      subcategories: [
        { title: 'Market Monitoring', href: '#', icon: TrendingUp },
        { title: 'Trend Analysis', href: '#', icon: BarChart3 },
        { title: 'Regular Updates', href: '#', icon: FileText },
        { title: 'Alert Systems', href: '#', icon: Zap },
        { title: 'Quarterly Reports', href: '#', icon: Database },
        { title: 'Annual Subscriptions', href: '#', icon: Award },
      ],
    },
  ];

  return (
    <>
      {/* Desktop Navigation - Only show on very large screens */}
      <nav className="hidden 2xl:flex items-center space-x-2 flex-1 justify-center min-w-0 max-w-3xl mx-4 rounded-md">
        {navigationData.map((item) => (
          <div
            key={item.title}
            className="relative"
            onMouseEnter={() => handleMouseEnter(item.title)}
            onMouseLeave={handleMouseLeave}
          >
            <Button
              variant="ghost"
              className="text-slate-700 hover:text-teal-600 font-medium transition-colors duration-200 relative py-2 flex items-center h-auto px-1 hover:bg-transparent group text-xs min-w-0"
            >
              <span className="truncate max-w-[90px] whitespace-nowrap">
                {item.title}
              </span>
              <ChevronDown
                className={`h-3 w-3 ml-1 transition-transform duration-200 flex-shrink-0 ${
                  activeDropdown === item.title ? 'rotate-180' : ''
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-teal-600 transition-[width] duration-200 ${
                  activeDropdown === item.title ? 'w-full' : 'w-0'
                }`}
              ></span>
            </Button>

            {/* Mega Menu Dropdown - Centered and Responsive */}
            {item.title === 'Reports Store' ? (
              <div
                className={`absolute top-full left-0 right-0 mx-auto w-[min(70vw,112rem)] max-w-7xl bg-white border border-slate-200 shadow-2xl transition-opacity duration-200 z-50 mt-2 will-change-transform ${
                  activeDropdown === item.title
                    ? 'opacity-100 visible'
                    : 'opacity-0 invisible'
                }`}
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <div className="px-8 py-6 max-h-[80vh] overflow-y-auto">
                  <div className="grid grid-cols-4 gap-6">
                    {item.megaMenuCategories?.map((category: any) => (
                      <div key={category.title} className="min-w-0">
                        <div className="flex items-center mb-4 pb-2 border-b border-slate-100">
                          <category.icon
                            className={`h-4 w-4 ${category.color} mr-2 flex-shrink-0`}
                          />
                          <Link
                            href={`/category/${category.slug}`}
                            className="font-bold text-slate-800 text-sm truncate hover:text-teal-600 transition-colors duration-150"
                          >
                            {category.title}
                          </Link>
                          <ChevronDown className="h-3 w-3 ml-auto text-slate-400 flex-shrink-0" />
                        </div>
                        <div className="space-y-2">
                          {category.subcategories.map((subcategory: any) => (
                            <Link
                              key={subcategory.name}
                              href={`/category/${category.slug}?subcategory=${subcategory.slug}`}
                              className="block text-xs text-slate-600 hover:text-teal-600 hover:bg-teal-50 px-2 py-1 rounded transition-colors duration-150 truncate"
                            >
                              {subcategory.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                    <Link
                      href="/reports"
                      className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors duration-150"
                    >
                      View All Categories →
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              // Regular dropdown for other navigation items
              <div
                className={`absolute top-full left-1/2 transform -translate-x-1/2 w-96 bg-white border border-slate-200 shadow-2xl rounded-lg transition-opacity duration-200 z-50 mt-2 will-change-transform ${
                  activeDropdown === item.title
                    ? 'opacity-100 visible'
                    : 'opacity-0 invisible'
                }`}
                onMouseEnter={handleDropdownMouseEnter}
                onMouseLeave={handleDropdownMouseLeave}
              >
                <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 rounded-t-lg">
                  <h3 className="font-semibold text-slate-800 truncate">
                    {item.title}
                  </h3>
                </div>
                <div className="p-2 max-h-96 overflow-y-auto">
                  {item.subcategories &&
                    item.subcategories.map((sub: any) => (
                      <Link
                        key={sub.title}
                        href={sub.href}
                        className="flex items-center px-3 py-3 hover:bg-teal-50 transition-colors duration-150 cursor-pointer rounded-lg"
                      >
                        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                          <sub.icon className="h-4 w-4 text-teal-600" />
                        </div>
                        <div className="font-medium text-slate-800 hover:text-teal-600 transition-colors duration-150 text-sm truncate">
                          {sub.title}
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Compact Desktop Navigation - For xl screens */}
      <nav className="hidden xl:flex 2xl:hidden items-center space-x-3 flex-shrink min-w-0">
        {navigationData.slice(0, 1).map((item) => (
          <div
            key={item.title}
            className="relative"
            onMouseEnter={() => handleMouseEnter(`compact-${item.title}`)}
            onMouseLeave={handleMouseLeave}
          >
            <Button
              variant="ghost"
              className="text-slate-700 hover:text-teal-600 font-medium transition-colors duration-200 relative py-2 flex items-center h-auto px-2 hover:bg-transparent group text-xs min-w-0"
            >
              <item.icon className="h-3 w-3 mr-1 flex-shrink-0" />
              <span className="truncate max-w-[80px]">
                {item.title.split(' ')[0]}
              </span>
              <ChevronDown
                className={`h-3 w-3 ml-1 transition-transform duration-200 flex-shrink-0 ${
                  activeDropdown === `compact-${item.title}` ? 'rotate-180' : ''
                }`}
              />
            </Button>

            {/* Compact Mega Menu - Centered and Responsive */}
            <div
              className={`absolute top-full left-0 right-0 mx-auto w-[min(70vw,112rem)] max-w-6xl bg-white border border-slate-200 shadow-2xl transition-opacity duration-200 z-50 mt-2 will-change-transform ${
                activeDropdown === `compact-${item.title}`
                  ? 'opacity-100 visible'
                  : 'opacity-0 invisible'
              }`}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-3 gap-4">
                  {item.megaMenuCategories?.map((category: any) => (
                    <div key={category.title} className="min-w-0">
                      <div className="flex items-center mb-3 pb-2 border-b border-slate-100">
                        <category.icon
                          className={`h-3 w-3 ${category.color} mr-2 flex-shrink-0`}
                        />
                        <Link
                          href={`/category/${category.slug}`}
                          className="font-bold text-slate-800 text-xs truncate hover:text-teal-600 transition-colors duration-150"
                        >
                          {category.title}
                        </Link>
                      </div>
                      <div className="space-y-1">
                        {category.subcategories.map((subcategory: any) => (
                          <Link
                            key={subcategory.name}
                            href={`/category/${category.slug}?subcategory=${subcategory.slug}`}
                            className="block text-xs text-slate-600 hover:text-teal-600 px-2 py-1 rounded truncate transition-colors duration-150"
                            title={subcategory.name}
                          >
                            {subcategory.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 text-center">
                  <Link
                    href="/reports"
                    className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors duration-150"
                  >
                    View All Categories →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Other navigation items */}
        {navigationData.slice(1, 3).map((item) => (
          <div
            key={item.title}
            className="relative"
            onMouseEnter={() => handleMouseEnter(`compact-${item.title}`)}
            onMouseLeave={handleMouseLeave}
          >
            <Button
              variant="ghost"
              className="text-slate-700 hover:text-teal-600 font-medium transition-colors duration-200 relative py-2 flex items-center h-auto px-2 hover:bg-transparent group text-xs min-w-0"
            >
              <item.icon className="h-3 w-3 mr-1 flex-shrink-0" />
              <span className="truncate max-w-[80px]">
                {item.title.split(' ')[0]}
              </span>
              <ChevronDown
                className={`h-3 w-3 ml-1 transition-transform duration-200 flex-shrink-0 ${
                  activeDropdown === `compact-${item.title}` ? 'rotate-180' : ''
                }`}
              />
            </Button>

            <div
              className={`absolute top-full right-0 w-64 bg-white border border-slate-200 shadow-2xl rounded-lg transition-opacity duration-200 z-50 mt-2 will-change-transform ${
                activeDropdown === `compact-${item.title}`
                  ? 'opacity-100 visible'
                  : 'opacity-0 invisible'
              }`}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              <div className="p-2">
                {item.subcategories?.map((sub: any) => (
                  <Link
                    key={sub.title}
                    href={sub.href}
                    className="flex items-center px-3 py-2 hover:bg-teal-50 transition-colors duration-150 cursor-pointer rounded-lg"
                  >
                    <sub.icon className="h-3 w-3 text-teal-600 mr-2 flex-shrink-0" />
                    <div className="font-medium text-slate-800 hover:text-teal-600 transition-colors duration-150 text-xs truncate">
                      {sub.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div
          className="relative"
          onMouseEnter={() => handleMouseEnter('compact-more')}
          onMouseLeave={handleMouseLeave}
        >
          <Button
            variant="ghost"
            className="text-slate-700 hover:text-teal-600 font-medium transition-colors duration-200 relative py-2 flex items-center h-auto px-2 hover:bg-transparent group text-xs flex-shrink-0"
          >
            <span>More</span>
            <ChevronDown
              className={`h-3 w-3 ml-1 transition-transform duration-200 flex-shrink-0 ${
                activeDropdown === 'compact-more' ? 'rotate-180' : ''
              }`}
            />
          </Button>

          <div
            className={`absolute top-full right-0 w-64 bg-white border border-slate-200 shadow-2xl rounded-lg transition-opacity duration-200 z-50 mt-2 will-change-transform ${
              activeDropdown === 'compact-more'
                ? 'opacity-100 visible'
                : 'opacity-0 invisible'
            }`}
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <div className="p-2">
              {navigationData.slice(3).map((item) => (
                <Link
                  key={item.title}
                  href={item.href || '/'}
                  className="flex items-center px-3 py-2 hover:bg-teal-50 transition-colors duration-150 group/sub cursor-pointer rounded-lg w-full"
                >
                  <item.icon className="h-4 w-4 text-teal-600 mr-2 flex-shrink-0" />
                  <div className="font-medium text-slate-800 group-hover/sub:text-teal-600 transition-colors duration-150 text-sm truncate">
                    {item.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
