import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { navigationData } from '@/data/navigation-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Image from 'next/image';
import Link from 'next/link';
import RfpForm from '@/components/rfp-form';

export default function RequestForProposalPage() {
  return (
    <main>
      {/* Headers */}
      <TopHeader />
      <MainHeader />

      {/* Hero + Form Row */}
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Form (spans 2 columns on desktop) */}
            <div className="lg:col-span-2">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl text-foreground">
                    Request For Proposal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <RfpForm />
                </CardContent>
              </Card>
            </div>

            {/* Right: Info Cards */}
            <aside className="lg:col-span-1 space-y-6">
              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-base text-foreground">
                    Why Choose Us?
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-3">
                  <div className="flex items-start gap-3">
                    <Image
                      src={
                        '/placeholder.svg?height=60&width=60&query=award%20trophy%20icon'
                      }
                      alt="Award icon"
                      width={60}
                      height={60}
                      className="rounded"
                    />
                    <p>
                      Trusted market insights across 60+ geographies and 16,000+
                      markets.
                    </p>
                  </div>
                  <p>
                    Flexible engagement models tailored to your timelines and
                    budget.
                  </p>
                  <p>
                    Analyst support to refine scope, data cuts, and
                    deliverables.
                  </p>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader>
                  <CardTitle className="text-base text-foreground">
                    Data-Driven Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Leverage historicals, forecasts, and competitive landscapes.
                  </p>
                  <p>
                    Methodology transparency with clear assumptions and sources.
                  </p>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* As Seen In */}
      <section aria-labelledby="as-seen-in" className="bg-card">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <h2
            id="as-seen-in"
            className="text-sm font-semibold text-muted-foreground mb-4"
          >
            As Seen In: Featured & Recognized by Industry Leaders
          </h2>
          <Card className="border">
            <CardContent className="py-5">
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm text-foreground font-medium truncate">
                    Packaging Digest spotlights our latest global decanters
                    market analysis
                  </p>
                  <p className="text-xs text-muted-foreground">August 2025</p>
                </div>
                <Image
                  src={
                    '/placeholder.svg?height=40&width=120&query=partner%20logo'
                  }
                  alt="Partner logo"
                  width={120}
                  height={40}
                />
                <Link
                  href="#"
                  className="text-sm text-primary underline whitespace-nowrap"
                >
                  Read More
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Overview Paragraph */}
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-4 pb-2 md:pb-4">
          <Card className="border">
            <CardContent className="py-6 text-sm leading-relaxed text-muted-foreground">
              The Business Research Company offers an extensive collection of
              industry‑specific research reports readily available to address
              your unique requirements. Share your scope using the form above
              and our team will connect to craft a customized solution aligned
              to your goals, timelines, and markets of interest.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Questions & Answers */}
      <section aria-labelledby="faq" className="bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <h2
            id="faq"
            className="text-lg md:text-xl font-semibold text-foreground mb-4"
          >
            Questions And Answers
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left">
                What makes your research different from other firms?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Methodology transparency, multi-source triangulation, and
                analyst support ensure reliable, decision‑grade insights with
                clear assumptions and coverage across 60+ geographies.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left">
                Do you provide custom segments and cuts for my business needs?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Yes. We tailor scope, segmentation, and deliverables—combining
                published data with custom research where needed.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left">
                Can you help with competitive analysis and market sizing?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Absolutely. We provide market sizing models, competitor
                benchmarking, share estimates, and growth drivers/restraints.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left">
                How accurate are your forecasts?
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Forecasts are triangulated using historicals, primary
                interviews, and secondary sources with routine back‑testing
                against actuals.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </main>
  );
}
