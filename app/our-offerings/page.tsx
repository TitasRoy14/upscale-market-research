import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';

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
    <div className="min-h-screen">
      {/* Top Header */}
      <TopHeader />
      {/* Main Header */}
      <MainHeader />
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground text-center leading-tight">
            The Business Research Company provides in-depth industry coverage
            and analysis on{' '}
            <span className="text-chart-2">27 different industries</span> in its
            reports, which cover{' '}
            <span className="text-chart-2">16,000+ markets</span> across{' '}
            <span className="text-chart-2">60+ geographies</span>
          </h1>
        </div>
      </section>

      {/* Description Card */}
      <section className="container mx-auto px-4 max-w-4xl -mt-12 mb-12">
        <Card className="p-8 md:p-12 shadow-lg">
          <p className="text-muted-foreground text-center leading-relaxed text-base md:text-lg">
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
            className="w-full sm:w-auto bg-chart-2 hover:bg-chart-2/90 text-primary-foreground"
          >
            <Link href="/contact">Need help with product development?</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto bg-transparent"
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
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] relative">
                <img
                  src={industry.image || '/placeholder.svg'}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/20" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-primary-foreground">
                    {industry.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
