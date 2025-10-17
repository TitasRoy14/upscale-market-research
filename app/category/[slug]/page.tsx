'use client';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';

import { reportsCategories } from '@/data/reports-categories';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { CategorySidebar } from '@/components/category-sidebar';
import { CategoryReportCard } from '@/components/category-report-card';
import { Card, CardContent } from '@/components/ui/card';
import { fetchReportsBySlug } from '@/lib/action';
import { Suspense, use, useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import z from 'zod';
import { Report } from '@/lib/generated/prisma';
import { Pencil } from 'lucide-react';

interface ReportGroup {
  report: Report[];
}
type ReportsData = ReportGroup[] | undefined;

interface Category {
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
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function truncateToMaxWords(content: string, maxWords = 250) {
  if (!content || typeof content !== 'string') {
    return '';
  }

  const words = content.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return content;
  }

  return words.slice(0, maxWords).join(' ') + '...';
}

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const searchParam = useSearchParams();
  const [reportsByCategory, setReportsByCategory] = useState<Report[]>([]);
  const [reportsBySubCategory, setReportsBySubCategory] = useState<Report[]>(
    []
  );
  const [categoryDatas, setCategoryData] = useState<Category>(undefined!);
  const [isLoading, setIsLoading] = useState(false);

  const subSlug = searchParam.get('subcategory');

  useEffect(() => {
    setIsLoading(true);
    async function fetchReports() {
      const { categoryData, reports, reportsBySubCategory } =
        await fetchReportsBySlug({
          slug,
          subSlug,
        });
      setReportsByCategory(reports?.report!);
      setReportsBySubCategory(reportsBySubCategory!);
      setCategoryData(categoryData!);
      // console.log({ reports, reportsBySubCategory, categoryData });
    }

    fetchReports().finally(() => setIsLoading(false));
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchReports() {
      const { reportsBySubCategory } = await fetchReportsBySlug({
        slug,
        subSlug,
      });

      setReportsBySubCategory(reportsBySubCategory!);

      console.log({ reportsBySubCategory });
    }

    fetchReports();
  }, [searchParam, subSlug]);

  if (isLoading || categoryDatas === undefined) {
    return (
      <main className="flex items-center justify-center min-h-screen px-4">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-1">
          Just a moment
          <span className="mt-2 flex gap-1">
            <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:0ms]"></span>
            <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:150ms]"></span>
            <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:300ms]"></span>
          </span>
        </h1>
      </main>
    );
  }

  const category = categoryDatas;

  if (category === null) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
          Category not found
        </h1>
        <p className="text-slate-600">
          Please check the URL or choose a category from the homepage.
        </p>
      </main>
    );
  }

  const categoryDesc = `Explore market intelligence across key segments in ${category.name}.`;

  let allReports;

  if (!reportsBySubCategory) {
    allReports = reportsByCategory;
  } else {
    allReports = reportsBySubCategory;
  }

  const featuredReports = allReports?.map((rep) => ({
    id: rep.id, // Use the actual subcategory ID
    title: `${rep.title}`,
    subtitle: `${rep.content}`,
    href: `/reports/${rep.slug}`, // More meaningful href
    slug: rep.slug,
    createdAt: rep.createdAt,
  }));

  console.log(featuredReports);
  // const featuredReports = categoryDatas?.subCategory
  //   .slice(0, 8)
  //   .map((sub, i: number) => ({
  //     id: sub.id, // Use the actual subcategory ID
  //     title: `${sub.name} Market Report`,
  //     subtitle: `${categoryDatas.name}`,
  //     href: `/reports/${categoryDatas.slug}/${sub.slug}`, // More meaningful href
  //     slug: sub.slug,
  //     createdAt: sub.createdAt,
  //   }));

  const Icon = Pencil;
  const color = 'text-blue-700';
  const bgColor = 'bg-blue-50';
  const borderColor = 'border-blue-200';
  const hoverColor = 'hover:bg-blue-100';

  return (
    <>
      <Suspense>
        <TopHeader />
        <MainHeader />
        <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          {/* Breadcrumb */}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/#reports">Reports</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{category.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Page Header: Category name + short description */}
          <section className="mt-6 mb-8 md:mb-10">
            <div className="flex items-start gap-3">
              <div
                className={`${bgColor} ${color} w-12 h-12 rounded-xl flex items-center justify-center`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-slate-800 text-balance">
                  {category.name}
                </h1>
                <p className="text-slate-600 mt-2 text-pretty">
                  {categoryDesc}
                </p>
              </div>
            </div>
          </section>

          {/* Layout: Sidebar (left) + Main (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 ">
            {/* Left Sidebar: Category + Subcategories */}
            <aside className="lg:col-span-3 h-fit">
              <CategorySidebar category={category} searchParams={searchParam} />
            </aside>

            {/* Main Content: Hero-like Featured Reports */}
            <section className="lg:col-span-9 h-fit">
              <Card className=" bg-white">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
                    <div>
                      <h2 className="text-xl md:text-2xl font-semibold text-slate-800">
                        Featured Reports
                      </h2>
                      <p className="text-slate-600 text-sm">
                        Curated highlights for {category.name}. Browse all
                        segments from the left.
                      </p>
                    </div>
                  </div>

                  {/* Reports grid */}
                  <div className="grid grid-cols-1 gap-4 md:gap-6">
                    {featuredReports.map((r) => (
                      <CategoryReportCard
                        key={r.id}
                        title={r.title}
                        subtitle={truncateToMaxWords(r.subtitle, 50)}
                        href={r.href}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </main>
      </Suspense>
    </>
  );
}
