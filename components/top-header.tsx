import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function TopHeader() {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-between gap-4 px-6 text-xs md:px-10">
        <span className="font-medium text-background/75">A clearer view of what&apos;s next.</span>
        <div className="flex items-center gap-5"><Link href="/about-us" className="hidden text-background/80 transition-colors hover:text-background sm:block">About us</Link><Link href="/our-offerings" className="hidden text-background/80 transition-colors hover:text-background sm:block">Our offerings</Link><Link href="/contact" className="inline-flex items-center gap-1 text-background transition-colors hover:text-background/70">Contact <ArrowUpRight className="size-3" /></Link></div>
      </div>
    </div>
  );
}
