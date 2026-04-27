'use client';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';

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
import { Suspense, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { Report } from '@/lib/generated/prisma';
import { FileText } from 'lucide-react';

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

function truncateToMaxWords(content: string, maxWords = 250) {
  if (!content || typeof content !== 'string') return '';
  const words = content.trim().split(/\s+/);
  if (words.length <= maxWords) return content;
  return words.slice(0, maxWords).join(' ') + '...';
}

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const searchParam = useSearchParams();

  const [reportsByCategory, setReportsByCategory] = useState<Report[]>([]);
  const [reportsBySubCategory, setReportsBySubCategory] = useState<Report[]>([]);
  const [categoryDatas, setCategoryData] = useState<Category>(undefined!);
  const [isLoading, setIsLoading] = useState(false);

  const subSlug = searchParam.get('subcategory');

  useEffect(() => {
    setIsLoading(true);
    async function fetchReports() {
      const { categoryData, reports, reportsBySubCategory } = await fetchReportsBySlug({
        slug,
        subSlug,
      });

      setReportsByCategory(reports?.report ?? []);
      setReportsBySubCategory(reportsBySubCategory ?? []);
      setCategoryData(categoryData!);
    }

    fetchReports().finally(() => setIsLoading(false));
  }, [slug]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    async function fetchReports() {
      const { reportsBySubCategory } = await fetchReportsBySlug({ slug, subSlug });
      setReportsBySubCategory(reportsBySubCategory ?? []);
    }

    fetchReports();
  }, [searchParam, subSlug, slug]);

  if (isLoading || categoryDatas === undefined) {
    return (
      <main className="flex items-center justify-center min-h-screen px-4 bg-[#F8FAFC]">
        <div className="text-center space-y-4">
          <div className="relative w-12 h-12 mx-auto">
            <div className="absolute inset-0 rounded-full border-[3px] border-[#2C8EBF]/15" />
            <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#2C8EBF] animate-spin" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#28305F] tracking-tight">Loading reports</h1>
            <p className="text-sm text-[#28305F]/40 mt-1">Fetching the latest market intelligence</p>
          </div>
        </div>
      </main>
    );
  }

  const category = categoryDatas;

  if (category === null) {
    return (
      <main className="max-w-3xl mx-auto px-4 py-16 bg-slate-50 min-h-screen">
        <h1 className="text-2xl md:text-3xl font-bold text-[#1e2a4a] mb-2 font-['Poppins',sans-serif]">
          Category not found
        </h1>
        <p className="text-slate-600">Please check the URL or choose a category from the homepage.</p>
      </main>
    );
  }

  const categoryDesc = `Explore market intelligence across key segments in ${category.name}.`;

  const allReports =
    reportsBySubCategory && reportsBySubCategory.length > 0
      ? reportsBySubCategory
      : reportsByCategory;

  const featuredReports = allReports.map((rep) => ({
    id: rep.id,
    title: rep.title,
    subtitle: rep.content,
    href: `/reports/${rep.slug}`,
    slug: rep.slug,
    createdAt: rep.createdAt,
  }));

  const Icon = FileText;

  return (
    <Suspense>
      <TopHeader />
      <MainHeader />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100/50">
        <div className="bg-gradient-to-r from-[#1e2a4a] via-[#243457] to-[#2d3a5c] text-white">
          <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="text-slate-300 hover:text-white transition-colors duration-300">
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-slate-400" />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/#reports" className="text-slate-300 hover:text-white transition-colors duration-300">
                    Reports
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-slate-400" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-white font-medium">{category.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <section>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 backdrop-blur-sm w-14 h-14 rounded-xl flex items-center justify-center border border-white/20 shadow-sm">
                  <Icon className="h-7 w-7 text-cyan-300" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold text-white text-balance font-['Poppins',sans-serif] tracking-tight">
                    {category.name}
                  </h1>
                  <p className="text-slate-300 mt-2 text-pretty text-base md:text-lg">{categoryDesc}</p>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-3 h-fit">
              <div className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.06)] border border-slate-200/80 overflow-hidden">
                <CategorySidebar category={category} searchParams={searchParam} />
              </div>
            </aside>

            <section className="lg:col-span-9 h-fit">
              <Card className="bg-white border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.06)] rounded-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h2 className="text-xl md:text-2xl font-semibold text-[#1e2a4a] font-['Poppins',sans-serif]">
                          Featured Reports
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                          Curated highlights for {category.name}. Browse all segments from the sidebar.
                        </p>
                      </div>
                      <span className="bg-[#1e2a4a] text-white text-xs font-medium px-3 py-1 rounded-full">
                        {featuredReports.length} Reports
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {featuredReports.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                        <p className="text-[#1e2a4a] font-medium">No reports found for this subcategory.</p>
                        <p className="text-sm text-slate-500 mt-1">Try a different category from the sidebar.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4">
                        {featuredReports.map((r) => (
                          <CategoryReportCard
                          key={r.id}
                          title={r.title}
                          subtitle={truncateToMaxWords(r.subtitle, 250)}
                          href={r.href}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </Suspense>
  );
}