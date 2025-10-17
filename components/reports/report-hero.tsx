'use client';

import { Button } from '@/components/ui/button';
import { ReportMiniChart } from '@/components/reports/report-mini-chart';
import { Report } from '@/lib/generated/prisma';
import DOMPurify from 'dompurify';

// type Report = {
//   title: string;
//   titleShort: string;
//   description: string;
//   ctas: { buyUrl?: string; freePdfUrl?: string };
//   chart: { year: number; value: number }[];
// };

export function ReportHero({ report }: { report: Report }) {
  const sanitizedContent = DOMPurify.sanitize(report.content);
  console.log(sanitizedContent);
  return (
    <header className="rounded-lg border border-border bg-card p-4 md:p-6">
      <p className="text-xs text-muted-foreground mb-2">
        Industry Reports / Defense Cybersecurity Research
      </p>
      <h1 className="text-balance text-xl md:text-2xl font-semibold text-foreground">
        {report.title}
      </h1>
      <div
        className="mt-2 text-sm text-muted-foreground gap-2.5"
        dangerouslySetInnerHTML={{ __html: sanitizedContent }}
      />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button asChild size="sm">
          <a href={'#'}>Buy Now</a>
        </Button>
        <Button asChild size="sm" variant="secondary">
          <a href={'#'}>Download Free PDF</a>
        </Button>
      </div>

      <div className="mt-6">
        {/* <ReportMiniChart data={report.chart} /> */}
      </div>
    </header>
  );
}
