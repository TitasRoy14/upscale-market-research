'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { ReportHero } from '@/components/reports/report-hero';
import { useParams } from 'next/navigation';
import { fetchReportByReportSlug } from '@/lib/action';
import {
  FileDown,
  ChevronRight,
  TrendingUp,
  BarChart3,
  Users,
} from 'lucide-react';

type Report = {
  slug: string;
  id: number;
  reportId: string;
  title: string;
  content: string;
  categorySlug: string;
  subCategorySlug: string;
  createdAt: Date;
  updatedAt: Date;
};

type ParsedContent = {
  overview?: string;
  marketSize2024?: string;
  marketSize2033?: string;
  cagr?: string;
  segments?: Array<{
    id: string;
    title: string;
    leader?: { name: string; share: string; year: number };
    fastest?: { name: string; cagr: string };
    content: string;
  }>;
  keyCompanies?: string[];
  tableOfContents?: Array<{ id: string; title: string; level: number }>;
};

type TocItem = {
  id: string;
  title: string;
  level: number;
};

// Generate TOC from HTML content
function generateTableOfContents(htmlContent: string): TocItem[] {
  if (typeof window === 'undefined') return [];

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;

  const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const toc: TocItem[] = [];

  headings.forEach((heading, index) => {
    const tagName = heading.tagName.toLowerCase();
    const level = parseInt(tagName.replace('h', ''));
    const title = heading.textContent?.trim() || '';

    let id = heading.id;
    if (!id) {
      id = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      if (toc.some((item) => item.id === id)) {
        id = `${id}-${index}`;
      }
    }

    toc.push({ id, title, level });
  });

  return toc;
}

// Add IDs to headings for navigation
function addHeadingIds(htmlContent: string): string {
  if (typeof window === 'undefined') return htmlContent;

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;

  const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const usedIds = new Set<string>();

  headings.forEach((heading, index) => {
    if (!heading.id) {
      const title = heading.textContent?.trim() || '';
      let id = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      if (usedIds.has(id)) {
        id = `${id}-${index}`;
      }

      heading.id = id;
      usedIds.add(id);
    }
  });

  return tempDiv.innerHTML;
}

export default function ReportPage() {
  const { slug } = useParams<{ slug: string }>();
  const [activeSection, setActiveSection] = useState('overview');
  const [reportsViaSlug, setReportsViaSlug] = useState<Report>();
  const [error, setError] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const report = reportsViaSlug;

  // Parse JSON content
  const parsedContent: ParsedContent = report?.content
    ? (() => {
        try {
          return JSON.parse(report.content);
        } catch {
          return {};
        }
      })()
    : {};

  // Generate dynamic TOC from report.content if it's HTML
  const dynamicToc = useMemo(() => {
    if (!report?.content) return [];

    // Check if content is HTML (not JSON)
    if (report.content.trim().startsWith('<')) {
      return generateTableOfContents(report.content);
    }

    // If it's JSON with predefined TOC, use that
    if (parsedContent.tableOfContents) {
      return parsedContent.tableOfContents;
    }

    // Generate default TOC based on sections
    const defaultToc: TocItem[] = [
      { id: 'overview', title: 'Report Overview', level: 1 },
    ];

    if (parsedContent.overview) {
      defaultToc.push({
        id: 'size-trends',
        title: 'Market Size & Trends',
        level: 1,
      });
    }

    parsedContent.segments?.forEach((segment) => {
      defaultToc.push({ id: segment.id, title: segment.title, level: 1 });
    });

    if (parsedContent.keyCompanies?.length) {
      defaultToc.push({ id: 'companies', title: 'Key Companies', level: 1 });
    }

    return defaultToc;
  }, [report?.content, parsedContent]);

  // Process HTML content with IDs
  const processedHtmlContent = useMemo(() => {
    if (!report?.content || !report.content.trim().startsWith('<')) {
      return null;
    }
    return addHeadingIds(report.content);
  }, [report?.content]);

  useEffect(() => {
    fetchReportByReportSlug({ slug })
      .then((res) => {
        res !== null
          ? setReportsViaSlug(res)
          : setError('Failed to fetch Slug');
      })
      .catch((err) => console.log(err.message));
  }, [slug]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActiveSection((e.target as HTMLElement).id);
          }
        });
      },
      { threshold: 0.12 }
    );

    const els = document.querySelectorAll('[data-section]');
    els.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [report]);

  if (!report) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <TopHeader />
        <MainHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="rounded-lg border border-border bg-card p-6">
            <h1 className="text-lg font-semibold text-foreground">
              {error || 'Loading...'}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Please check the URL or select a report from the homepage.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopHeader />
      <MainHeader />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-border">
        <ol className="container mx-auto px-4 py-3 flex items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="opacity-50">
            /
          </li>
          <li>
            <span className="hover:text-foreground">Industry Reports</span>
          </li>
          <li aria-hidden="true" className="opacity-50">
            /
          </li>
          <li className="text-foreground">{report.title}</li>
        </ol>
      </nav>

      {/* Report Hero Header Section */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-24 h-32 bg-primary/5 border border-border rounded flex items-center justify-center text-xs text-muted-foreground">
                  Report Cover
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {report.title}
                  </h1>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                    <div>
                      <span className="font-medium">Report ID:</span>{' '}
                      {report.reportId}
                    </div>
                    <div>
                      <span className="font-medium">Format:</span> PDF
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                      {report.categorySlug}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Card - Header */}
            {parsedContent.marketSize2024 && (
              <div className="lg:col-span-1">
                <div className="border border-border rounded-lg p-6 bg-background">
                  <h3 className="text-sm font-medium text-muted-foreground mb-4">
                    Market Overview
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">
                        Market Size 2024
                      </div>
                      <div className="text-2xl font-bold text-foreground">
                        ${parsedContent.marketSize2024}B
                      </div>
                    </div>
                    {parsedContent.marketSize2033 && (
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Projected 2033
                        </div>
                        <div className="text-2xl font-bold text-foreground">
                          ${parsedContent.marketSize2033}B
                        </div>
                      </div>
                    )}
                    {parsedContent.cagr && (
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          CAGR (2025-2033)
                        </div>
                        <div className="text-2xl font-bold text-chart-1 flex items-center gap-2">
                          {parsedContent.cagr}%
                          <TrendingUp className="w-5 h-5" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-border bg-background sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {[
              'Report Summary',
              'Table of Contents',
              'Segmentation',
              'Methodology',
            ].map((tab) => (
              <button
                key={tab}
                className="px-4 py-3 text-sm font-medium border-b-2 border-transparent hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Table of Contents */}
          <aside className="lg:col-span-1 order-2 lg:order-1">
            <div className="lg:sticky lg:top-24">
              <div className="border border-border rounded-lg p-4 bg-card">
                <h2 className="text-sm font-semibold text-foreground mb-4">
                  Table of Contents
                </h2>
                <nav className="max-h-[400px] overflow-y-auto px-4 py-2 space-y-1 no-scrollbar">
                  {dynamicToc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`block py-2 text-sm transition-colors ${
                        item.level === 2
                          ? 'pl-4 text-muted-foreground'
                          : 'font-medium text-foreground'
                      } ${
                        item.level === 3 ? 'pl-8 text-muted-foreground' : ''
                      } ${
                        activeSection === item.id ? 'text-primary' : ''
                      } hover:text-primary`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
                <button className="w-full mt-6 px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  <FileDown className="w-4 h-4" />
                  Download PDF
                </button>
              </div>

              {/* Quick Actions */}
              <div className="hidden lg:block mt-6 border border-border rounded-lg p-6 bg-card">
                <h3 className="text-sm font-medium text-muted-foreground mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <FileDown className="w-4 h-4" />
                    Download Sample
                  </button>
                  <button className="w-full px-4 py-2 border border-border rounded text-sm font-medium hover:bg-muted transition-colors">
                    Request Customization
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 order-1 lg:order-2 space-y-6">
            {/* Report Hero Component */}
            {/* <ReportHero report={report} /> */}

            {/* If content is HTML, render it directly */}
            {processedHtmlContent && (
              <section id="html-content" data-section className="scroll-mt-24">
                <div className="rounded-lg border border-border bg-card p-4 md:p-6 prose prose-sm md:prose-base max-w-none">
                  <div
                    dangerouslySetInnerHTML={{ __html: processedHtmlContent }}
                  />
                </div>
              </section>
            )}

            {/* Otherwise, render structured content */}
            {!processedHtmlContent && (
              <>
                {/* Stats Card - Mobile */}
                {parsedContent.marketSize2024 && (
                  <div className="lg:hidden border border-border rounded-lg p-6 bg-card">
                    <h3 className="text-sm font-medium text-muted-foreground mb-4">
                      Market Overview
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          Market 2024
                        </div>
                        <div className="text-xl font-bold text-foreground">
                          ${parsedContent.marketSize2024}B
                        </div>
                      </div>
                      {parsedContent.marketSize2033 && (
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">
                            Proj. 2033
                          </div>
                          <div className="text-xl font-bold text-foreground">
                            ${parsedContent.marketSize2033}B
                          </div>
                        </div>
                      )}
                      {parsedContent.cagr && (
                        <div>
                          <div className="text-xs text-muted-foreground mb-1">
                            CAGR
                          </div>
                          <div className="text-xl font-bold text-chart-1 flex items-center gap-1">
                            {parsedContent.cagr}%
                            <TrendingUp className="w-4 h-4" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Market Size & Trends */}
                {parsedContent.overview && (
                  <section
                    id="size-trends"
                    data-section
                    className="scroll-mt-24"
                  >
                    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
                        Market Size & Trends
                      </h2>
                      <div className="prose max-w-none">
                        <p className="text-base leading-relaxed mb-4 text-muted-foreground">
                          {parsedContent.overview}
                        </p>
                      </div>

                      {/* Key Highlights Grid */}
                      {(parsedContent.cagr ||
                        parsedContent.marketSize2033 ||
                        parsedContent.marketSize2024) && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                          {parsedContent.cagr && (
                            <div className="border border-border rounded-lg p-5 bg-background hover:border-primary/50 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded bg-chart-1/10 flex items-center justify-center flex-shrink-0">
                                  <TrendingUp className="w-5 h-5 text-chart-1" />
                                </div>
                                <div>
                                  <h3 className="text-sm font-semibold text-foreground mb-1">
                                    Growth Rate
                                  </h3>
                                  <p className="text-2xl font-bold text-foreground">
                                    {parsedContent.cagr}%
                                  </p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    CAGR 2025-2033
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                          {parsedContent.marketSize2033 && (
                            <div className="border border-border rounded-lg p-5 bg-background hover:border-primary/50 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                                  <BarChart3 className="w-5 h-5 text-chart-2" />
                                </div>
                                <div>
                                  <h3 className="text-sm font-semibold text-foreground mb-1">
                                    Market Value
                                  </h3>
                                  <p className="text-2xl font-bold text-foreground">
                                    ${parsedContent.marketSize2033}B
                                  </p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    By 2033
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                          {parsedContent.marketSize2024 && (
                            <div className="border border-border rounded-lg p-5 bg-background hover:border-primary/50 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded bg-chart-3/10 flex items-center justify-center flex-shrink-0">
                                  <Users className="w-5 h-5 text-chart-3" />
                                </div>
                                <div>
                                  <h3 className="text-sm font-semibold text-foreground mb-1">
                                    Base Year
                                  </h3>
                                  <p className="text-2xl font-bold text-foreground">
                                    2024
                                  </p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    ${parsedContent.marketSize2024}B
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* Segment Insights */}
                {parsedContent.segments?.map((segment) => (
                  <section
                    key={segment.id}
                    id={segment.id}
                    data-section
                    className="scroll-mt-24"
                  >
                    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
                        {segment.title}
                      </h2>

                      {/* Leader & Fastest Growing */}
                      {(segment.leader || segment.fastest) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          {segment.leader && (
                            <div className="border border-border rounded-lg p-5 bg-background">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full bg-chart-1"></div>
                                <h3 className="text-sm font-semibold text-foreground">
                                  Market Leader ({segment.leader.year})
                                </h3>
                              </div>
                              <p className="text-xl font-bold text-foreground mb-1">
                                {segment.leader.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Revenue Share: {segment.leader.share}
                              </p>
                            </div>
                          )}
                          {segment.fastest && (
                            <div className="border border-border rounded-lg p-5 bg-background">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full bg-chart-2"></div>
                                <h3 className="text-sm font-semibold text-foreground">
                                  Fastest Growing
                                </h3>
                              </div>
                              <p className="text-xl font-bold text-foreground mb-1">
                                {segment.fastest.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                CAGR: {segment.fastest.cagr}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="prose max-w-none">
                        {segment.content.split('\n\n').map((para, idx) => (
                          <p
                            key={idx}
                            className="text-base leading-relaxed mb-4 text-muted-foreground"
                          >
                            {para}
                          </p>
                        ))}
                      </div>
                    </div>
                  </section>
                ))}

                {/* Key Companies */}
                {parsedContent.keyCompanies &&
                  parsedContent.keyCompanies.length > 0 && (
                    <section
                      id="companies"
                      data-section
                      className="scroll-mt-24"
                    >
                      <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 pb-3 border-b border-border">
                          Key Companies
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {parsedContent.keyCompanies.map((company, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                              <span>{company}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>
                  )}

                {/* CTA Section */}
                <section className="rounded-lg border border-primary/20 bg-primary/5 p-6 md:p-8">
                  <div className="text-center max-w-2xl mx-auto">
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      Need a Tailored Report?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Customize this report to your needs — add regions,
                      segments, or data points, with 20% free customization.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-sm font-medium">
                        Customize This Report
                      </button>
                      <button className="px-6 py-2.5 border border-border rounded hover:bg-muted transition-colors text-sm font-medium">
                        Request Free Sample
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
