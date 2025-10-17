import { MainHeader } from '@/components/main-header';
import { TopHeader } from '@/components/top-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  FileText,
  BarChart3,
  Globe,
  Database,
  FileCheck,
  TrendingUp,
  Users,
  Building2,
  FileSpreadsheet,
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Top Header */}
      <TopHeader />
      {/* Main Header */}
      <MainHeader />
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Your Growth Insights Partner
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            Develop job-tracking growth strategies with our acclaimed market
            intelligence
          </p>
        </div>
      </section>

      {/* Who are we */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6">
            <h2 className="text-3xl font-bold mb-6">Who are we?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We are a leading market research company that excels in
                customer, market, product and competitive information. We
                provide actionable market insights using secondary research,
                expert interviews, proprietary data and in-house knowledge.
              </p>
              <p>
                Today's 300+ in-house experts in 28 countries translate
                1,500,000 datasets across 27 industries including services,
                manufacturing, healthcare, financial services, and technology.
                We offer targeted intelligence services to enable your strategic
                decision-making, from choosing your markets to targeting your
                customers and out-smarting your competition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our services include */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">Our services include:</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Button size="lg" className="h-auto py-4 text-lg" asChild>
              <Link href="/services/market-reports">Market Reports</Link>
            </Button>
            <Button size="lg" className="h-auto py-4 text-lg" asChild>
              <Link href="/services/customized-studies">
                Customized Studies
              </Link>
            </Button>
            <Button size="lg" className="h-auto py-4 text-lg" asChild>
              <Link href="/services/continuous-research">
                Continuous Research
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Market Intelligence Specialist */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">
              Our Market Intelligence Specialist:
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-primary text-primary-foreground py-2 -mx-6 -mt-6">
                  Senior Management
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 mt-6">
                  Our senior management panel includes former C-suite executives
                  from Fortune 500 companies including Thomson Reuters,
                  Datamonitor, and Morgan Stanley, and has over 25 years of
                  diverse business research experience. Global blue-chip
                  companies in manufacturing, technology, healthcare and other
                  industries are among their clients.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/specialists/senior-management">Explore</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-primary text-primary-foreground py-2 -mx-6 -mt-6">
                  Global Consultants
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 mt-6">
                  We have a panel of highly-qualified consultants. Includes
                  MBAs, MRICS, CPAs, and CAs who have obtained their master's
                  degrees from the world's top institutions. They are trained
                  and certified in research ethics and practices from the Market
                  Research Society.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/specialists/global-consultants">Explore</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-primary text-primary-foreground py-2 -mx-6 -mt-6">
                  Experts Panel
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 mt-6">
                  Our expert panel has a proven track record of achieving
                  transformative results. Their years of experience serving
                  clients in a variety of industry verticals provide expertise
                  that enables us to deliver actionable insights. They are
                  subject matter experts in their areas of expertise, providing
                  perspectives on industry trends, market dynamics, and
                  providing research, leveraging their deep expertise in
                  consumer behavior and market trends.
                </p>
                <Button className="w-full" asChild>
                  <Link href="/specialists/experts-panel">Explore</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">Additional Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/press">
                <FileText className="h-5 w-5" />
                In The Press
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/market-insights">
                <BarChart3 className="h-5 w-5" />
                Market Insights
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/infographics">
                <TrendingUp className="h-5 w-5" />
                Infographics
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/case-studies">
                <FileCheck className="h-5 w-5" />
                Case Studies
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/blogs">
                <FileSpreadsheet className="h-5 w-5" />
                Blogs
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start gap-3 bg-transparent"
              asChild
            >
              <Link href="/resources/viewpoint">
                <Globe className="h-5 w-5" />
                Our Viewpoint
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">Why Choose Us</h2>
          </div>
          <div className="space-y-6 mb-8">
            <div className="flex gap-4 items-start">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg shrink-0">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <p className="text-muted-foreground leading-relaxed">
                  We have a global team of certified research consultants to
                  ensure you receive accurate and reliable market insights.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg shrink-0">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <p className="text-muted-foreground leading-relaxed">
                  Our team uses a range of advanced research methodologies and
                  these data have been established sources.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-primary text-primary-foreground p-3 rounded-lg shrink-0">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-muted-foreground leading-relaxed">
                  We provide flexible delivery formats - in person or by video
                  conference with extensive opportunities for questions and
                  discussions.
                </p>
              </div>
            </div>
          </div>
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center">
              <p className="text-xl font-semibold mb-4">
                Contact us with your requirements today!
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Global Coverage */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">Global Coverage</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-video bg-card rounded-lg p-8 flex items-center justify-center">
              <svg viewBox="0 0 800 400" className="w-full h-full text-primary">
                <text
                  x="400"
                  y="200"
                  textAnchor="middle"
                  className="fill-current text-4xl font-bold opacity-20"
                >
                  World Map
                </text>
              </svg>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Business Research Company has a strong track record of
                handling projects from the global to the local. With bases in
                Europe, Asia and the Americas, we support a global network of
                trained researchers who can handle projects in any geography.
              </p>
              <p>
                We have offices in the UK, US and India, and our research
                consultants are placed in countries around the globe – Japan,
                China, Singapore, Sri Lanka, Pakistan, South Korea, Australia,
                Germany, France, Spain, Italy, Russia, Poland, Ireland, Kenya,
                Brazil, Mexico, Chile, Saudi Arabia and Iran.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients and Testimonials */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">Clients and Testimonials</h2>
          </div>
          <div className="mb-8">
            <div className="flex gap-4 border-b">
              <button className="px-6 py-3 font-semibold border-b-2 border-primary text-primary">
                Teqin
              </button>
              <button className="px-6 py-3 font-semibold text-muted-foreground hover:text-foreground">
                Toolkits
              </button>
              <button className="px-6 py-3 font-semibold text-muted-foreground hover:text-foreground">
                Total
              </button>
            </div>
          </div>
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h3 className="text-2xl font-bold mb-4">What our clients say</h3>
              <blockquote className="text-lg mb-4 italic">
                "The Business Research Company provides reliable and useful
                information for the technology sector"
              </blockquote>
              <p className="font-semibold">
                - Jonathan Hajan, Senior Consultant, Tech Mahindra (IT Services)
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Marketing and Research Partners */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-primary pl-6 mb-8">
            <h2 className="text-3xl font-bold">
              Marketing and Research Partners
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-card">
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                    <Building2 className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-sm">
                  Association of Internet Research Specialists
                </h3>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-sm">
                  Strategic and Competitive Intelligence Professionals
                </h3>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex items-center justify-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                    <BarChart3 className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <h3 className="font-bold text-sm">
                  Social Libraries Association
                </h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
