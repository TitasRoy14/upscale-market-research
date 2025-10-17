'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { ReportSidebar } from '@/components/reports/report-sidebar';
import { ReportHero } from '@/components/reports/report-hero';
import { ReportSections } from '@/components/reports/report-sections';
import { reportsIndex } from '@/data/reports/digital-battlefield';
import { useParams } from 'next/navigation';
import { fetchReportByReportSlug } from '@/lib/action';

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

export default function ReportPage() {
  const { slug } = useParams<{ slug: string }>();
  const [visible, setVisible] = useState<Set<string>>(new Set());
  const [reportsViaSlug, setReportsViaSlug] = useState<Report>();
  const [error, setError] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const report = reportsViaSlug; //reportsIndex[slug];

  useEffect(() => {
    fetchReportByReportSlug({ slug })
      .then((res) => {
        res !== null
          ? setReportsViaSlug(res)
          : setError('Failed to fetch Slug');
        console.log(res);
      })
      .catch((err) => console.log(err.message));
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(
              (prev) => new Set([...prev, (e.target as HTMLElement).id])
            );
          }
        });
      },
      { threshold: 0.12 }
    );

    const els = document.querySelectorAll('[data-animate]');
    els.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopHeader />
      <MainHeader />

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
          <li className="text-foreground">{report?.title ?? 'Report'}</li>
        </ol>
      </nav>

      <main className="container mx-auto px-4 py-6 grid grid-cols-1 gap-6 md:grid-cols-9">
        {/* Left sidebar */}
        {/* <aside className="md:col-span-3">
          {report ? (
            <ReportSidebar sections={report.anchors} pdfUrl={report.pdfUrl} />
          ) : null}
        </aside> */}

        {/* Main content - expanded to cover removed overview area */}
        <section className="md:col-span-7">
          {report ? (
            <>
              <div
                id="hero"
                // data-animate
                // className={`animate-duration-700 ${
                //   visible.has('hero')
                //     ? 'animate-fadeInUp'
                //     : 'opacity-0 translate-y-2'
                // }`}
              >
                <ReportHero report={report} />
              </div>

              {/* <div
                id="analysis"
                data-animate
                className={`mt-6 animate-duration-700 ${
                  visible.has('analysis')
                    ? 'animate-fadeInUp'
                    : 'opacity-0 translate-y-2'
                }`}
              >
                <ReportSections report={report} />
              </div> */}
            </>
          ) : (
            <div className="rounded-lg border border-border bg-card p-6">
              <h1 className="text-lg font-semibold text-foreground">
                Report not found
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Please check the URL or select a report from the homepage.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
