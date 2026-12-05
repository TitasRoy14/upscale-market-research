import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, Globe2 } from 'lucide-react';

interface HeroSectionProps {
  visibleElements: Set<string>;
}

export function HeroSection(_props: HeroSectionProps) {
  return (
    <section className="bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-12 pt-14 md:px-10 md:pb-20 md:pt-20 lg:flex-row lg:items-center lg:gap-16 lg:pt-24">
        <div className="flex flex-1 flex-col items-start gap-7 lg:gap-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <Globe2 className="size-4" aria-hidden="true" />
            Intelligence for a changing world
          </div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl xl:text-7xl">
            Trusted market intelligence for <span className="text-primary">smarter decisions.</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Trusted market intelligence and in-depth research to help you see what&apos;s next, find opportunity, and move forward with confidence.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="#research-categories" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground">
              Explore our research <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
              Talk to an expert <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex items-center gap-3 pt-1 text-sm text-muted-foreground">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Research across 15,000+ global markets
          </div>
        </div>
        <div className="relative min-h-80 w-full overflow-hidden rounded-xl bg-secondary lg:min-h-[460px] lg:w-[46%]">
          <Image src="/images/research-city.png" alt="Modern office buildings overlooking a global city" fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-lg bg-background/95 p-5 text-foreground shadow-lg backdrop-blur-sm sm:inset-x-7 sm:bottom-7 sm:p-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">A clearer perspective</span>
              <span className="text-lg font-semibold">Insight that moves you forward.</span>
            </div>
            <ArrowDownRight className="size-6 shrink-0 text-primary" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
