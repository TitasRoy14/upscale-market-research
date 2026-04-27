import Link from 'next/link';
import { convert } from 'html-to-text';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, ArrowRight } from 'lucide-react';

export function CategoryReportCard({
  title,
  subtitle,
  href = '#',
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  const plainText = subtitle ? convert(subtitle) : '';

  return (
    <Card className="group border border-slate-200/90 rounded-xl bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#90a7da] hover:shadow-[0_12px_28px_rgba(30,42,74,0.12)]">
      <CardContent className="p-5">
        <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3d5a99] rounded-lg">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#1e2a4a] to-[#3d5a99] flex items-center justify-center shadow-sm">
              <FileText className="w-5 h-5 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-semibold text-[#1e2a4a] line-clamp-2 transition-colors duration-300 group-hover:text-[#304a85] font-['Poppins',sans-serif]">
                {title}
              </h3>

              {subtitle ? (
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">{plainText}</p>
              ) : null}

              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#3d5a99]">
                View report
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
}