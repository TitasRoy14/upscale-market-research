'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import Link from 'next/link';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { useParams } from 'next/navigation';
import { fetchReportByReportSlug } from '@/lib/action';
import {
  FileDown,
  ChevronRight,
  TrendingUp,
  BarChart3,
  Users,
  Tag,
  Wrench,
  MapPin,
  ShoppingCart,
  Phone,
  Mail,
  Calendar,
  FileText,
  Clock,
  BadgeCheck,
} from 'lucide-react';

type Report = {
  slug: string;
  id: number;
  reportId: string;
  title: string;
  content: string;
  categorySlug: string;
  subCategorySlug: string;
  price?: number;
  pages?: number;
  publishedDate?: string;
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
      id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (toc.some((item) => item.id === id)) id = `${id}-${index}`;
    }
    toc.push({ id, title, level });
  });
  return toc;
}

function addHeadingIds(htmlContent: string): string {
  if (typeof window === 'undefined') return htmlContent;
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;
  const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const usedIds = new Set<string>();
  headings.forEach((heading, index) => {
    if (!heading.id) {
      const title = heading.textContent?.trim() || '';
      let id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (usedIds.has(id)) id = `${id}-${index}`;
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
  const [sampleFormOpen, setSampleFormOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const report = reportsViaSlug;

  const parsedContent: ParsedContent = report?.content
    ? (() => { try { return JSON.parse(report.content); } catch { return {}; } })()
    : {};

  const dynamicToc = useMemo(() => {
    if (!report?.content) return [];
    if (report.content.trim().startsWith('<')) return generateTableOfContents(report.content);
    if (parsedContent.tableOfContents) return parsedContent.tableOfContents;
    const defaultToc: TocItem[] = [{ id: 'overview', title: 'Report Overview', level: 1 }];
    if (parsedContent.overview) defaultToc.push({ id: 'size-trends', title: 'Market Size & Trends', level: 1 });
    parsedContent.segments?.forEach((s) => defaultToc.push({ id: s.id, title: s.title, level: 1 }));
    if (parsedContent.keyCompanies?.length) defaultToc.push({ id: 'companies', title: 'Key Companies', level: 1 });
    return defaultToc;
  }, [report?.content, parsedContent]);

  const processedHtmlContent = useMemo(() => {
    if (!report?.content || !report.content.trim().startsWith('<')) return null;
    return addHeadingIds(report.content);
  }, [report?.content]);

  useEffect(() => {
    fetchReportByReportSlug({ slug })
      .then((res) => { res !== null ? setReportsViaSlug(res) : setError('Failed to fetch Slug'); })
      .catch((err) => console.log(err.message));
  }, [slug]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection((e.target as HTMLElement).id); }); },
      { threshold: 0.12 }
    );
    const els = document.querySelectorAll('[data-section]');
    els.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, [report]);

  const publishedDate = report?.publishedDate
    ? new Date(report.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : report?.createdAt
    ? new Date(report.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : 'N/A';

  const reportPrice = report?.price ? `$${report.price.toLocaleString()}.00` : '$4,490.00';
  const reportPages = report?.pages ?? 250;

  if (!report) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <TopHeader />
        <MainHeader />
        <div className="container mx-auto px-4 py-12">
          <div className="rounded-lg border border-border bg-card p-6">
            <h1 className="text-lg font-semibold text-foreground">{error || 'Loading...'}</h1>
            <p className="text-sm text-muted-foreground mt-1">Please check the URL or select a report from the homepage.</p>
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
      <nav aria-label="Breadcrumb" className="border-b border-border bg-muted/30">
        <ol className="container mx-auto px-4 py-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li><Link href="/reports" className="hover:text-primary transition-colors">Reports Store</Link></li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li><span className="hover:text-primary cursor-pointer capitalize">{report.categorySlug?.replace(/-/g, ' ')}</span></li>
          <li><ChevronRight className="w-3 h-3" /></li>
          <li className="text-foreground font-medium truncate max-w-[200px]">{report.title}</li>
        </ol>
      </nav>

      {/* Hero / Title Section */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Report thumbnail */}
            <div className="w-28 h-36 flex-shrink-0 bg-gradient-to-br from-primary/10 to-primary/5 border border-border rounded overflow-hidden flex items-center justify-center text-xs text-muted-foreground font-medium">
              <FileText className="w-8 h-8 text-primary/40" />
            </div>

            {/* Title + meta */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded capitalize">
                  {report.categorySlug?.replace(/-/g, ' ')}
                </span>
                {report.subCategorySlug && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-muted text-muted-foreground text-xs font-medium rounded capitalize">
                    {report.subCategorySlug?.replace(/-/g, ' ')}
                  </span>
                )}
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground leading-snug mb-3">
                {report.title}
              </h1>

              {/* Metadata strip */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary/60" />
                  <span><span className="font-medium text-foreground">Published:</span> {publishedDate}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-primary/60" />
                  <span><span className="font-medium text-foreground">Pages:</span> {reportPages}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-primary/60" />
                  <span><span className="font-medium text-foreground">Format:</span> PDF</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary/60" />
                  <span><span className="font-medium text-foreground">Delivery:</span> 2–3 Business Days</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-primary/60" />
                  <span><span className="font-medium text-foreground">Report ID:</span> {report.reportId}</span>
                </div>
              </div>

              {/* Action buttons — mobile */}
              <div className="flex flex-wrap gap-2 mt-4 lg:hidden">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
                  <FileDown className="w-4 h-4" />Download Sample PDF
                </button>
                <button className="px-4 py-2 border border-primary text-primary rounded text-sm font-medium hover:bg-primary/5 transition-colors flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />Buy Now
                </button>
              </div>
            </div>

            {/* Price badge — desktop */}
            <div className="hidden lg:flex flex-col items-end gap-2 flex-shrink-0">
              <div className="text-2xl font-bold text-foreground">{reportPrice}</div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2">
                  <FileDown className="w-4 h-4" />Sample PDF
                </button>
                <button className="px-4 py-2 border border-primary text-primary rounded text-sm font-semibold hover:bg-primary/5 transition-colors flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Anchor nav tabs */}
      <div className="border-b border-border bg-background sticky top-0 z-20 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-0 overflow-x-auto no-scrollbar">
            {['About This Report', 'Table of Contents', 'Market Insights', 'Related Reports'].map((tab, i) => (
              <button
                key={tab}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  i === 0
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Three-column layout */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT SIDEBAR — TOC */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-[53px] space-y-4">

              {/* TOC card */}
              <div className="border border-border rounded-lg bg-card overflow-hidden">
                <div className="px-4 py-3 bg-muted/50 border-b border-border">
                  <h2 className="text-sm font-semibold text-foreground">Table of Contents</h2>
                </div>
                <nav className="max-h-[420px] overflow-y-auto p-3 space-y-0.5 no-scrollbar">
                  {dynamicToc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`flex items-start gap-1.5 px-2 py-1.5 rounded text-xs transition-colors ${
                        activeSection === item.id
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      } ${item.level === 2 ? 'pl-5' : ''} ${item.level === 3 ? 'pl-8' : ''}`}
                    >
                      {item.level === 1 && <ChevronRight className="w-3 h-3 mt-0.5 flex-shrink-0 text-primary/60" />}
                      <span>{item.title}</span>
                    </a>
                  ))}
                </nav>
              </div>

              {/* Action buttons card */}
              <div className="border border-border rounded-lg bg-card overflow-hidden">
                <div className="px-4 py-3 bg-muted/50 border-b border-border">
                  <h3 className="text-sm font-semibold text-foreground">Quick Actions</h3>
                </div>
                <div className="p-3 space-y-2">
                  <button
                    onClick={() => setSampleFormOpen(!sampleFormOpen)}
                    className="w-full px-3 py-2 bg-primary text-primary-foreground rounded text-xs font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <FileDown className="w-3.5 h-3.5" />Request a Sample
                  </button>
                  <button className="w-full px-3 py-2 border border-border rounded text-xs font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-muted-foreground" />Request For Discount
                  </button>
                  <button className="w-full px-3 py-2 border border-border rounded text-xs font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-muted-foreground" />Customise Your Report
                  </button>
                  <button className="w-full px-3 py-2 border border-border rounded text-xs font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />Request Regional Data
                  </button>
                </div>
              </div>

              {/* Market stats snapshot */}
              {parsedContent.marketSize2024 && (
                <div className="border border-border rounded-lg bg-card overflow-hidden">
                  <div className="px-4 py-3 bg-muted/50 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">Market Snapshot</h3>
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">Market Size 2024</div>
                      <div className="text-xl font-bold text-foreground">${parsedContent.marketSize2024}B</div>
                    </div>
                    {parsedContent.marketSize2033 && (
                      <div>
                        <div className="text-xs text-muted-foreground mb-0.5">Projected 2033</div>
                        <div className="text-xl font-bold text-foreground">${parsedContent.marketSize2033}B</div>
                      </div>
                    )}
                    {parsedContent.cagr && (
                      <div>
                        <div className="text-xs text-muted-foreground mb-0.5">CAGR (2025–2033)</div>
                        <div className="text-xl font-bold text-chart-1 flex items-center gap-1.5">
                          {parsedContent.cagr}%
                          <TrendingUp className="w-4 h-4" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">

            {/* Mobile market stats */}
            {parsedContent.marketSize2024 && (
              <div className="lg:hidden border border-border rounded-lg p-4 bg-card">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Market Overview</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">2024</div>
                    <div className="text-lg font-bold">${parsedContent.marketSize2024}B</div>
                  </div>
                  {parsedContent.marketSize2033 && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">2033</div>
                      <div className="text-lg font-bold">${parsedContent.marketSize2033}B</div>
                    </div>
                  )}
                  {parsedContent.cagr && (
                    <div>
                      <div className="text-xs text-muted-foreground mb-0.5">CAGR</div>
                      <div className="text-lg font-bold text-chart-1">{parsedContent.cagr}%</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* HTML content */}
            {processedHtmlContent && (
              <section id="html-content" data-section className="scroll-mt-16">
                <div className="rounded-lg border border-border bg-card p-4 md:p-6 prose prose-sm md:prose-base max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: processedHtmlContent }} />
                </div>
              </section>
            )}

            {/* Structured content */}
            {!processedHtmlContent && (
              <>
                {/* Overview */}
                {parsedContent.overview && (
                  <section id="size-trends" data-section className="scroll-mt-16">
                    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                      <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 pb-3 border-b border-border flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-primary" />
                        Market Size & Trends
                      </h2>
                      <p className="text-sm leading-relaxed text-muted-foreground mb-5">{parsedContent.overview}</p>

                      {(parsedContent.cagr || parsedContent.marketSize2033 || parsedContent.marketSize2024) && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {parsedContent.cagr && (
                            <div className="border border-border rounded-lg p-4 bg-background hover:border-primary/40 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-md bg-chart-1/10 flex items-center justify-center flex-shrink-0">
                                  <TrendingUp className="w-4 h-4 text-chart-1" />
                                </div>
                                <div>
                                  <h3 className="text-xs font-semibold text-foreground mb-1">Growth Rate</h3>
                                  <p className="text-2xl font-bold text-foreground">{parsedContent.cagr}%</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">CAGR 2025–2033</p>
                                </div>
                              </div>
                            </div>
                          )}
                          {parsedContent.marketSize2033 && (
                            <div className="border border-border rounded-lg p-4 bg-background hover:border-primary/40 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-md bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                                  <BarChart3 className="w-4 h-4 text-chart-2" />
                                </div>
                                <div>
                                  <h3 className="text-xs font-semibold text-foreground mb-1">Market Value</h3>
                                  <p className="text-2xl font-bold text-foreground">${parsedContent.marketSize2033}B</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">By 2033</p>
                                </div>
                              </div>
                            </div>
                          )}
                          {parsedContent.marketSize2024 && (
                            <div className="border border-border rounded-lg p-4 bg-background hover:border-primary/40 transition-colors">
                              <div className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-md bg-chart-3/10 flex items-center justify-center flex-shrink-0">
                                  <Users className="w-4 h-4 text-chart-3" />
                                </div>
                                <div>
                                  <h3 className="text-xs font-semibold text-foreground mb-1">Base Year</h3>
                                  <p className="text-2xl font-bold text-foreground">2024</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">${parsedContent.marketSize2024}B</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* Segments */}
                {parsedContent.segments?.map((segment) => (
                  <section key={segment.id} id={segment.id} data-section className="scroll-mt-16">
                    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                      <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 pb-3 border-b border-border">
                        {segment.title}
                      </h2>
                      {(segment.leader || segment.fastest) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          {segment.leader && (
                            <div className="border border-border rounded-lg p-4 bg-background">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-chart-1"></div>
                                <h3 className="text-xs font-semibold text-foreground">Market Leader ({segment.leader.year})</h3>
                              </div>
                              <p className="text-lg font-bold text-foreground mb-0.5">{segment.leader.name}</p>
                              <p className="text-xs text-muted-foreground">Revenue Share: {segment.leader.share}</p>
                            </div>
                          )}
                          {segment.fastest && (
                            <div className="border border-border rounded-lg p-4 bg-background">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-chart-2"></div>
                                <h3 className="text-xs font-semibold text-foreground">Fastest Growing</h3>
                              </div>
                              <p className="text-lg font-bold text-foreground mb-0.5">{segment.fastest.name}</p>
                              <p className="text-xs text-muted-foreground">CAGR: {segment.fastest.cagr}</p>
                            </div>
                          )}
                        </div>
                      )}
                      {segment.content.split('\n\n').map((para, idx) => (
                        <p key={idx} className="text-sm leading-relaxed mb-3 text-muted-foreground">{para}</p>
                      ))}
                    </div>
                  </section>
                ))}

                {/* Key Companies */}
                {parsedContent.keyCompanies && parsedContent.keyCompanies.length > 0 && (
                  <section id="companies" data-section className="scroll-mt-16">
                    <div className="rounded-lg border border-border bg-card p-4 md:p-6">
                      <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 pb-3 border-b border-border">Key Companies</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {parsedContent.keyCompanies.map((company, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ChevronRight className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                            <span>{company}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}
              </>
            )}

            {/* Report attributes table */}
            <section className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="px-4 py-3 bg-muted/50 border-b border-border">
                <h2 className="text-sm font-semibold text-foreground">Report Forecast Analysis</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-border">
                    {[
                      ['Report ID', report.reportId],
                      ['Published', publishedDate],
                      ['Pages', String(reportPages)],
                      ['Format', 'PDF'],
                      ['Delivery Time', '2–3 Business Days'],
                      ['Category', report.categorySlug?.replace(/-/g, ' ')],
                      ['Sub-Category', report.subCategorySlug?.replace(/-/g, ' ') || '—'],
                      ...(parsedContent.marketSize2024 ? [['Base Year Market Size', `$${parsedContent.marketSize2024}B`]] : []),
                      ...(parsedContent.marketSize2033 ? [['Forecast Market Size', `$${parsedContent.marketSize2033}B`]] : []),
                      ...(parsedContent.cagr ? [['CAGR', `${parsedContent.cagr}% (2025–2033)`]] : []),
                      ['Customization Scope', 'Request for Customization'],
                    ].map(([label, value]) => (
                      <tr key={label} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 font-medium text-foreground w-1/2 capitalize">{label}</td>
                        <td className="px-4 py-3 text-muted-foreground capitalize">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* CTA banner */}
            <section className="rounded-lg border border-primary/20 bg-primary/5 p-6">
              <div className="text-center max-w-xl mx-auto">
                <h3 className="text-lg font-bold text-foreground mb-2">Need a Tailored Report?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Customize this report to your needs — add regions, segments, or data points, with 20% free customization.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button className="px-5 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors">
                    Customize This Report
                  </button>
                  <button className="px-5 py-2 border border-border rounded text-sm font-medium hover:bg-muted transition-colors">
                    Request Free Sample
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR — Purchase CTA */}
          <aside className="lg:col-span-3 order-3">
            <div className="lg:sticky lg:top-[53px] space-y-4">

              {/* Purchase card */}
              <div className="border border-border rounded-lg bg-card overflow-hidden shadow-sm">
                <div className="px-4 py-3 bg-primary text-primary-foreground">
                  <div className="text-xs font-medium opacity-80 mb-0.5">Report Price</div>
                  <div className="text-2xl font-bold">{reportPrice}</div>
                </div>
                <div className="p-4 space-y-2.5">
                  <button className="w-full px-4 py-2.5 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />Buy Now
                  </button>
                  <button
                    onClick={() => setSampleFormOpen(!sampleFormOpen)}
                    className="w-full px-4 py-2.5 border border-primary text-primary rounded text-sm font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
                  >
                    <FileDown className="w-4 h-4" />Download Free Sample
                  </button>

                  {/* Inline sample form */}
                  {sampleFormOpen && (
                    <div className="border border-border rounded-lg p-3 bg-background space-y-2 mt-1">
                      <p className="text-xs font-semibold text-foreground mb-2">Get a Free Sample</p>
                      <input
                        type="text"
                        placeholder="Full Name *"
                        className="w-full px-3 py-2 text-xs border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="email"
                        placeholder="Business Email *"
                        className="w-full px-3 py-2 text-xs border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number *"
                        className="w-full px-3 py-2 text-xs border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button className="w-full px-3 py-2 bg-primary text-primary-foreground rounded text-xs font-medium hover:bg-primary/90 transition-colors">
                        Submit Request
                      </button>
                    </div>
                  )}

                  <hr className="border-border" />

                  <div className="space-y-1.5">
                    <button className="w-full px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors text-left flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5" />Request For Discount
                    </button>
                    <button className="w-full px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors text-left flex items-center gap-2">
                      <Wrench className="w-3.5 h-3.5" />Customise Your Report
                    </button>
                    <button className="w-full px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors text-left flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" />Request Regional Data
                    </button>
                  </div>
                </div>
              </div>

              {/* Contact card */}
              <div className="border border-border rounded-lg bg-card p-4">
                <h3 className="text-xs font-semibold text-foreground mb-3">Have Questions?</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Speak with our research experts for a free 30-minute consultation.
                </p>
                <div className="space-y-2">
                  <a
                    href="mailto:info@gaugemarketresearch.org"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary/60" />
                    info@gaugemarketresearch.org
                  </a>
                  <a
                    href="tel:+917003014596"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-primary/60" />
                    +91 70030 14596
                  </a>
                </div>
                <button className="w-full mt-3 px-3 py-2 border border-border rounded text-xs font-medium hover:bg-muted transition-colors">
                  Contact Us
                </button>
              </div>

              {/* Trust badges */}
              <div className="border border-border rounded-lg bg-card p-4">
                <h3 className="text-xs font-semibold text-foreground mb-3">Why Choose Us?</h3>
                <div className="space-y-2">
                  {[
                    'Trusted by Fortune 500 companies',
                    'Data verified by industry experts',
                    'Free post-sale analyst support',
                    'Secure payment methods',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <BadgeCheck className="w-3.5 h-3.5 text-chart-1 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}