import { MainHeader } from '@/components/main-header';
import { TopHeader } from '@/components/top-header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { SiteFooter } from '@/components/site-footer';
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
      <TopHeader />
      <MainHeader />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance tracking-tight">
            Your Growth Insights Partner
          </h1>
          <p className="text-lg md:text-xl text-[#AAC8E0]/70">
            Develop job-tracking growth strategies with our acclaimed market
            intelligence
          </p>
        </div>
      </section>

      {/* Who are we */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6">
            <h2 className="text-3xl font-bold mb-6 text-[#28305F] tracking-tight">Who are we?</h2>
            <div className="space-y-4 text-[#28305F]/60 leading-relaxed">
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
      <section className="py-16 px-4 bg-[#F4F7FB]">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Our services include:</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Button size="lg" className="h-auto py-4 text-lg bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300" asChild>
              <Link href="/services/market-reports">Market Reports</Link>
            </Button>
            <Button size="lg" className="h-auto py-4 text-lg bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300" asChild>
              <Link href="/services/customized-studies">Customized Studies</Link>
            </Button>
            <Button size="lg" className="h-auto py-4 text-lg bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300" asChild>
              <Link href="/services/continuous-research">Continuous Research</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Market Intelligence Specialist */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">
              Our Market Intelligence Specialist:
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white border border-[#D6E3EF]/60 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[#2C8EBF]/[0.06] hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-gradient-to-r from-[#28305F] to-[#1A2040] text-white py-3 -mx-6 -mt-6 tracking-tight">
                  Senior Management
                </h3>
                <p className="text-sm text-[#28305F]/55 leading-relaxed mb-6 mt-6">
                  Our senior management panel includes former C-suite executives
                  from Fortune 500 companies including Thomson Reuters,
                  Datamonitor, and Morgan Stanley, and has over 25 years of
                  diverse business research experience.
                </p>
                <Button className="w-full bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 transition-all duration-300" asChild>
                  <Link href="/specialists/senior-management">Explore</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#D6E3EF]/60 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[#2C8EBF]/[0.06] hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-gradient-to-r from-[#28305F] to-[#1A2040] text-white py-3 -mx-6 -mt-6 tracking-tight">
                  Global Consultants
                </h3>
                <p className="text-sm text-[#28305F]/55 leading-relaxed mb-6 mt-6">
                  We have a panel of highly-qualified consultants. Includes
                  MBAs, MRICS, CPAs, and CAs who have obtained their master's
                  degrees from the world's top institutions.
                </p>
                <Button className="w-full bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 transition-all duration-300" asChild>
                  <Link href="/specialists/global-consultants">Explore</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="bg-white border border-[#D6E3EF]/60 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[#2C8EBF]/[0.06] hover:-translate-y-1 transition-all duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-center bg-gradient-to-r from-[#28305F] to-[#1A2040] text-white py-3 -mx-6 -mt-6 tracking-tight">
                  Experts Panel
                </h3>
                <p className="text-sm text-[#28305F]/55 leading-relaxed mb-6 mt-6">
                  Our expert panel has a proven track record of achieving
                  transformative results. Their years of experience serving
                  clients in a variety of industry verticals provide expertise
                  that enables us to deliver actionable insights.
                </p>
                <Button className="w-full bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 transition-all duration-300" asChild>
                  <Link href="/specialists/experts-panel">Explore</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 px-4 bg-[#F4F7FB]">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Additional Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { href: "/resources/press", icon: FileText, label: "In The Press" },
              { href: "/resources/market-insights", icon: BarChart3, label: "Market Insights" },
              { href: "/resources/infographics", icon: TrendingUp, label: "Infographics" },
              { href: "/resources/case-studies", icon: FileCheck, label: "Case Studies" },
              { href: "/resources/blogs", icon: FileSpreadsheet, label: "Blogs" },
              { href: "/resources/viewpoint", icon: Globe, label: "Our Viewpoint" },
            ].map((item) => (
              <Button
                key={item.label}
                variant="outline"
                size="lg"
                className="h-auto py-4 justify-start gap-3 bg-white border-[#D6E3EF]/60 text-[#28305F]/70 hover:text-[#2C8EBF] hover:border-[#2C8EBF]/30 hover:bg-[#2C8EBF]/5 rounded-xl transition-all duration-300"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5 text-[#2C8EBF]" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Why Choose Us</h2>
          </div>
          <div className="space-y-6 mb-8">
            {[
              { icon: Globe, text: "We have a global team of certified research consultants to ensure you receive accurate and reliable market insights." },
              { icon: Database, text: "Our team uses a range of advanced research methodologies and these data have been established sources." },
              { icon: FileText, text: "We provide flexible delivery formats - in person or by video conference with extensive opportunities for questions and discussions." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] text-white p-3 rounded-xl shrink-0 shadow-md shadow-[#2C8EBF]/20">
                  <item.icon className="h-6 w-6" />
                </div>
                <p className="text-[#28305F]/60 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <Card className="bg-gradient-to-r from-[#28305F] to-[#1A2040] text-white border-0 rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0]" />
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#2C8EBF]/10 rounded-full blur-3xl" />
            <CardContent className="p-8 text-center relative z-10">
              <p className="text-xl font-semibold mb-4">Contact us with your requirements today!</p>
              <Button size="lg" className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl transition-all duration-300 hover:scale-[1.03]" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Global Coverage */}
      <section className="py-16 px-4 bg-[#F4F7FB]">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Global Coverage</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-video bg-white border border-[#D6E3EF]/60 rounded-2xl p-8 flex items-center justify-center">
              <svg viewBox="0 0 800 400" className="w-full h-full text-[#2C8EBF]">
                <text x="400" y="200" textAnchor="middle" className="fill-current text-4xl font-bold opacity-20">World Map</text>
              </svg>
            </div>
            <div className="space-y-4 text-[#28305F]/60 leading-relaxed">
              <p>
                The Gauge Market Research has a strong track record of handling projects from the global to the local. With bases in Europe, Asia and the Americas, we support a global network of trained researchers.
              </p>
              <p>
                We have offices in the UK, US and India, and our research consultants are placed in countries around the globe – Japan, China, Singapore, Sri Lanka, Pakistan, South Korea, Australia, Germany, France, Spain, Italy, Russia, Poland, Ireland, Kenya, Brazil, Mexico, Chile, Saudi Arabia and Iran.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients and Testimonials */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Clients and Testimonials</h2>
          </div>
          <div className="mb-8">
            <div className="flex gap-4 border-b border-[#D6E3EF]/60">
              <button className="px-6 py-3 font-semibold border-b-2 border-[#2C8EBF] text-[#2C8EBF]">Teqin</button>
              <button className="px-6 py-3 font-semibold text-[#28305F]/40 hover:text-[#28305F]/70 transition-colors duration-200">Toolkits</button>
              <button className="px-6 py-3 font-semibold text-[#28305F]/40 hover:text-[#28305F]/70 transition-colors duration-200">Total</button>
            </div>
          </div>
          <Card className="bg-gradient-to-br from-[#28305F] to-[#1A2040] text-white border-0 rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0]" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#2C8EBF]/10 rounded-full blur-3xl" />
            <CardContent className="p-12 text-center relative z-10">
              <h3 className="text-2xl font-bold mb-4 tracking-tight">What our clients say</h3>
              <blockquote className="text-lg mb-4 italic text-[#AAC8E0]/80">
                "The Gauge market Research provides reliable and useful information for the technology sector"
              </blockquote>
              <p className="font-semibold text-[#AAC8E0]/60">
                - Jonathan Hajan, Senior Consultant, Tech Mahindra (IT Services)
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Marketing and Research Partners */}
      <section className="py-16 px-4 bg-[#F4F7FB]">
        <div className="container mx-auto max-w-6xl">
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-8">
            <h2 className="text-3xl font-bold text-[#28305F] tracking-tight">Marketing and Research Partners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, label: "Association of Internet Research Specialists" },
              { icon: Users, label: "Strategic and Competitive Intelligence Professionals" },
              { icon: BarChart3, label: "Social Libraries Association" },
            ].map((item, i) => (
              <Card key={i} className="bg-white border border-[#D6E3EF]/60 rounded-2xl hover:shadow-lg hover:shadow-[#2C8EBF]/[0.06] hover:-translate-y-1 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="w-24 h-24 bg-[#2C8EBF]/8 rounded-full flex items-center justify-center">
                      <item.icon className="h-12 w-12 text-[#2C8EBF]" />
                    </div>
                  </div>
                  <h3 className="font-bold text-sm text-[#28305F]">{item.label}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}