'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Anchor = { id: string; label: string };

export function ReportSidebar({
  sections,
  pdfUrl,
}: {
  sections: readonly Anchor[];
  pdfUrl?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 md:sticky md:top-24">
      <h2 className="text-sm font-semibold mb-3 text-foreground">
        About this report
      </h2>
      <ul className="space-y-2">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <h3 className="text-sm font-semibold mb-3 text-foreground">
          Frequently asked
        </h3>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>Coverage & methodology</li>
          <li>Region breakdown</li>
          <li>Key players</li>
        </ul>
      </div>

      <div className="mt-6">
        <Button asChild size="sm" className="w-full">
          <Link href={pdfUrl || '#'}>Download PDF</Link>
        </Button>
      </div>
    </div>
  );
}
