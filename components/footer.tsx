import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, MessagesSquare, CircleCheck } from 'lucide-react';

interface FooterProps { visibleElements: Set<string> }

export function Footer(_props: FooterProps) {
  return (
    <>
      <section className="bg-background py-20 text-foreground md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">What we do</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">The right insight, for the right decision.</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">From comprehensive market reports to tailored research, we help you turn complex questions into confident action.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Link href="#research-categories" className="group flex min-h-64 flex-col justify-between gap-8 rounded-xl border border-border bg-secondary p-7 text-foreground transition-colors hover:border-primary/40 md:p-9">
              <div className="flex items-start justify-between gap-4"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">01 / Research</span><ArrowUpRight className="size-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
              <div className="flex flex-col gap-3"><h3 className="text-2xl font-semibold">Market research reports</h3><p className="max-w-md leading-relaxed text-muted-foreground">Detailed analysis, forecasts and strategic insights across industries and geographies.</p><span className="mt-2 text-sm font-semibold text-primary">Explore research <ArrowRight className="ml-1 inline size-4" /></span></div>
            </Link>
            <Link href="/request-proposal" className="group flex min-h-64 flex-col justify-between gap-8 rounded-xl bg-primary p-7 text-primary-foreground transition-colors hover:bg-foreground md:p-9">
              <div className="flex items-start justify-between gap-4"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">02 / Solutions</span><ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
              <div className="flex flex-col gap-3"><h3 className="text-2xl font-semibold">Custom research</h3><p className="max-w-md leading-relaxed text-primary-foreground/80">Research tailored to your questions, strategic priorities and business objectives.</p><span className="mt-2 text-sm font-semibold">Request a proposal <ArrowRight className="ml-1 inline size-4" /></span></div>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-secondary py-20 text-secondary-foreground md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Why Gauge</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">A research partner you can rely on.</h2>
            <p className="leading-relaxed text-muted-foreground">Our industry experts bring together quality information and a proactive approach to help you make informed business decisions.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Authentic data and information', description: 'We extract data and information from reliable industry sources.' },
              { icon: MessagesSquare, title: 'A proactive approach', description: 'Connect with our analysts for research customized to your needs.' },
              { icon: CircleCheck, title: 'Our commitment to you', description: 'We offer a refund if we fail to deliver what was promised or meet the agreed timelines.' },
            ].map((item) => <div key={item.title} className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 text-card-foreground"><item.icon className="size-6 text-primary" aria-hidden="true" /><h3 className="text-lg font-semibold">{item.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p></div>)}
          </div>
        </div>
      </section>
      <section className="bg-background py-16 text-foreground md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center md:px-10">
          <div className="flex max-w-2xl flex-col gap-3"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Let&apos;s talk</p><h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Ready to make your next move?</h2><p className="leading-relaxed text-muted-foreground">Speak with our research advisors about the intelligence that fits your goals.</p></div>
          <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-foreground md:self-auto">Contact our team <ArrowRight className="size-4" /></Link>
        </div>
      </section>
      <footer className="bg-foreground py-14 text-background md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="flex max-w-sm flex-col gap-4"><Link href="/" className="text-xl font-semibold tracking-tight">gauge<span className="text-background/60">.</span><span className="ml-2 text-sm font-medium">market research</span></Link><p className="text-sm leading-relaxed text-background/70">Empowering global enterprises with market intelligence, custom research and data-driven insights.</p></div>
            <div className="flex flex-col items-start gap-3 text-sm"><h3 className="mb-1 font-semibold">Explore</h3><Link className="text-background/70 hover:text-background" href="/#research-categories">Research categories</Link><Link className="text-background/70 hover:text-background" href="/our-offerings">Our offerings</Link><Link className="text-background/70 hover:text-background" href="/about-us">About us</Link><Link className="text-background/70 hover:text-background" href="/contact">Contact</Link></div>
            <div className="flex flex-col items-start gap-3 text-sm"><h3 className="mb-1 font-semibold">Get in touch</h3><a className="flex items-center gap-2 text-background/70 hover:text-background" href="mailto:info@gaugemarketresearch.org"><Mail className="size-4" />info@gaugemarketresearch.org</a><a className="flex items-center gap-2 text-background/70 hover:text-background" href="tel:+917003014596"><Phone className="size-4" />+91 70030 14596</a><p className="flex items-start gap-2 text-background/70"><MapPin className="mt-0.5 size-4 shrink-0" />96 Topsia Road, Kolkata 700039, West Bengal, India</p></div>
          </div>
          <div className="mt-12 border-t border-background/20 pt-6 text-sm text-background/60">© {new Date().getFullYear()} Gauge Market Research. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}
