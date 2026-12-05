import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ResearchCategory {
  title: string;
  icon: LucideIcon;
  subcategories: string[];
}

interface ReportsCategoriesProps {
  visibleElements: Set<string>;
  reportsCategories: ResearchCategory[];
}

function slugify(name: string) {
  return name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function ReportsCategories({ reportsCategories }: ReportsCategoriesProps) {
  return (
    <section id="research-categories" className="scroll-mt-24 bg-secondary py-20 text-secondary-foreground md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Explore by industry</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">Intelligence for the markets that matter.</h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">Explore in-depth research across industries, from established markets to emerging opportunities.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reportsCategories.map((category) => (
            <Link key={category.title} href={`/category/${slugify(category.title)}`} className="group flex min-h-44 flex-col justify-between gap-8 rounded-lg border border-border bg-card p-6 text-card-foreground transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary"><category.icon className="size-5" aria-hidden="true" /></span>
                <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-semibold leading-snug">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.subcategories.length} market segments</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
