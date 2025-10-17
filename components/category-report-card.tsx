import Link from 'next/link';
import { convert } from 'html-to-text';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Suspense } from 'react';

export function CategoryReportCard({
  title,
  subtitle,
  href = '#',
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  const plainText = convert(subtitle!);

  return (
    <Suspense>
      <Card className="">
        <CardContent className="p-5">
          <div className="space-y-2">
            <h3 className="text-base md:text-lg font-semibold text-slate-800">
              {title}
            </h3>
            {subtitle ? (
              <p className="text-sm text-slate-600">{plainText}</p>
            ) : null}
          </div>
          <div className="mt-4">
            <Button asChild className="bg-teal-600 hover:bg-teal-700">
              <Link href={href}>View report</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Suspense>
  );
}
