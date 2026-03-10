import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { SiteFooter } from '@/components/site-footer';

export default function OfferingsPage() {
  const industries = [
    {
      title: 'Health Care',
      image: '/healthcare-medical-stethoscope.jpg',
      href: '/category/healthcare',
    },
    {
      title: 'Manufacturing',
      image: '/manufacturing-factory-industrial.jpg',
      href: '/category/manufacturing',
    },
    {
      title: 'Communication, Technology and Media',
      image: '/technology-communication-media-devices.jpg',
      href: '/category/technology',
    },
    {
      title: 'Services',
      image: '/business-services-handshake.jpg',
      href: '/category/services',
    },
    {
      title: 'Retail and Consumer',
      image: '/retail-shopping-consumer-goods.jpg',
      href: '/category/retail',
    },
    {
      title: 'Natural Resources',
      image: '/natural-resources-wind-turbines-renewable-energy.jpg',
      href: '/category/natural-resources',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #AAC8E0 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center leading-tight tracking-tight">
            The Gauge Market Research provides in-depth industry coverage
            and analysis on{' '}
            <span className="text-[#1BA5D0]">27 different industries</span> in its
            reports, which cover{' '}
            <span className="text-[#1BA5D0]">16,000+ markets</span> across{' '}
            <span className="text-[#1BA5D0]">60+ geographies</span>
          </h1>
        </div>
      </section>

      {/* Description Card */}
      <section className="container mx-auto px-4 max-w-4xl -mt-12 mb-12">
        <Card className="p-8 md:p-12 shadow-xl border border-[#D6E3EF]/60 rounded-2xl bg-white">
          <p className="text-[#28305F]/60 text-center leading-relaxed text-base md:text-lg">
            Our research reports provide market, customer, and competitor
            insights on the world's largest leading markets. Our industrial
            expertise employs in-depth analysis and industry leading research
            methodologies and sources to provide reliable data that includes
            market information such as market sizing, market characteristics,
            competitors, the value chain, and other informed economic, social,
            and political factors that provide qualitative market analysis.
          </p>
        </Card>
      </section>

      {/* CTA Buttons */}
      <section className="container mx-auto px-4 max-w-4xl mb-16">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] font-semibold"
          >
            <Link href="/contact">Need help with product development?</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto bg-transparent border-[#D6E3EF] text-[#28305F]/70 hover:text-[#2C8EBF] hover:border-[#2C8EBF]/30 hover:bg-[#2C8EBF]/5 rounded-xl transition-all duration-300 font-semibold"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="container mx-auto px-4 max-w-6xl pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl hover:shadow-[#28305F]/[0.08] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] relative">
                <img
                  src={industry.image || '/placeholder.svg'}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2040]/90 via-[#28305F]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {industry.title}
                  </h3>
                </div>
                {/* Hover accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}