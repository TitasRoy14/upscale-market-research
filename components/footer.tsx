import { ArrowRight, Mail, Phone, MapPin, Star, ChevronLeft, ChevronRight, TrendingUp, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

interface FooterProps {
  visibleElements: Set<string>
}

export function Footer({ visibleElements }: FooterProps) {
  return (
    <>
      {/* Client Logos Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div
              id="client-content"
              data-animate
              className={`space-y-4 md:space-y-6 transition-all duration-1000 ${
                visibleElements.has("client-content") ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <Badge className="bg-teal-100 text-teal-800 px-3 md:px-4 py-1 md:py-2 rounded-full font-medium inline-flex items-center text-sm">
                <Star className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                Client Success Stories
              </Badge>
              <h2 className="text-2xl md:text-4xl font-bold text-slate-800 leading-tight">
                Global leaders{" "}
                <span className="bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent">
                  rely on us for actionable insights, custom research, and data-driven strategies
                </span>{" "}
                that fuel their success
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Join thousands of companies that trust our research to make informed business decisions and stay ahead
                of market trends.
              </p>
            </div>

            <div
              id="client-logos"
              data-animate
              className={`relative transition-all duration-1000 delay-300 ${
                visibleElements.has("client-logos") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <Card className="p-6 md:p-8 shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-500">
                <CardContent className="p-0">
                  <div className="grid grid-cols-3 gap-4 md:gap-6 items-center">
                    {[
                      { name: "TOTAL", color: "text-slate-800" },
                      { name: "MITSUI & CO.", color: "text-slate-800" },
                      { name: "sanofi", color: "text-purple-600" },
                      { name: "WCA HEALTHCARE", color: "text-slate-600" },
                      { name: "TOSHIBA", color: "text-slate-800" },
                      { name: "ARKRAY", color: "text-slate-800" },
                    ].map((client, index) => (
                      <div
                        key={index}
                        className="text-center p-2 md:p-4 rounded-lg hover:bg-slate-50 transition-all duration-300 cursor-pointer group"
                      >
                        <div
                          className={`font-bold text-sm md:text-lg ${client.color} group-hover:scale-105 transition-transform`}
                        >
                          {client.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button
                variant="ghost"
                size="icon"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 bg-white shadow-lg hover:shadow-xl rounded-full w-10 h-10 md:w-12 md:h-12 hover:scale-110 transition-all duration-300 hidden sm:flex"
              >
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 bg-white shadow-lg hover:shadow-xl rounded-full w-10 h-10 md:w-12 md:h-12 hover:scale-110 transition-all duration-300 hidden sm:flex"
              >
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Point of View Section */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div
            id="pov-header"
            data-animate
            className={`border-l-4 border-teal-600 pl-6 md:pl-8 mb-8 md:mb-12 relative transition-all duration-1000 ${
              visibleElements.has("pov-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-600 rounded-full"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-teal-600 mb-4">
              The Business Research Company's Point of View
            </h2>
            <p className="text-slate-600 text-base md:text-lg">Expert insights and analysis on market-moving trends</p>
          </div>

          <Card
            id="pov-content"
            data-animate
            className={`bg-gradient-to-r from-white to-slate-50 shadow-lg border border-slate-100 transition-all duration-1000 delay-300 ${
              visibleElements.has("pov-content") ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <CardContent className="p-6 md:p-8">
              <div className="grid lg:grid-cols-3 gap-6 md:gap-8 items-center">
                <div className="lg:col-span-2 space-y-4">
                  <Badge className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium text-sm">
                    Market Analysis
                  </Badge>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight">
                    NVIDIA Hits $4T, Is Your Business Ready for the AI Power Shift?
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                    Discover what's fuelling NVIDIA's rise and how it's reshaping entire industries. Backed by The
                    Business Research Company insights, read now to stay ahead or risk falling behind.
                  </p>
                  <div className="flex items-center space-x-4 pt-4">
                    <div className="flex items-center text-sm text-slate-500">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-slate-200 rounded-full mr-2"></div>
                      <span className="text-xs md:text-sm">Oliver Guirdham, CEO</span>
                    </div>
                    <div className="text-xs md:text-sm text-slate-500">5 min read</div>
                  </div>
                </div>

                <div className="text-center space-y-4 md:space-y-6">
                  <div className="relative inline-block">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 md:p-6 rounded-2xl shadow-lg">
                      <div className="text-2xl md:text-3xl font-bold">NVIDIA</div>
                      <div className="text-xs md:text-sm opacity-90">Stock Analysis</div>
                    </div>
                    <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-5 h-5 md:w-6 md:h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-2 w-2 md:h-3 md:w-3 text-white" />
                    </div>
                  </div>
                  <Button className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base">
                    Stay Ahead in the Competition
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div
            id="services-header"
            data-animate
            className={`border-l-4 border-teal-600 pl-6 md:pl-8 mb-8 md:mb-12 relative transition-all duration-1000 ${
              visibleElements.has("services-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="absolute -left-2 top-0 w-4 h-4 bg-teal-600 rounded-full"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-teal-600 mb-4">Our Services</h2>
            <div className="space-y-4 max-w-4xl">
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Discover comprehensive, data-backed insights to drive your business decisions across 15,000+ markets
                with our in-depth Global Market Reports.
              </p>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Customize your market strategies with tailored research solutions that align with your specific business
                objectives and industry requirements.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* Market Research Reports */}
            <Card
              id="service-1"
              data-animate
              className={`group relative overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                visibleElements.has("service-1") ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <CardContent className="p-6 md:p-10">
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-full blur-2xl"></div>
                <div className="relative z-10 space-y-4 md:space-y-6">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-6 w-6 md:h-8 md:w-8 text-teal-400" />
                    <h3 className="text-xl md:text-2xl font-bold">Market Research Reports</h3>
                  </div>
                  <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                    Access comprehensive market intelligence across industries with detailed analysis, forecasts, and
                    strategic insights backed by rigorous research methodology.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm text-slate-400">
                    <span>✓ 7,800+ Reports</span>
                    <span>✓ Real-time Updates</span>
                    <span>✓ Expert Analysis</span>
                  </div>
                  <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group text-sm md:text-base">
                    Explore Reports
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Custom Research */}
            <Card
              id="service-2"
              data-animate
              className={`group relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                visibleElements.has("service-2") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="p-6 md:p-10">
                <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-purple-500/20 to-teal-500/20 rounded-full blur-2xl"></div>
                <div className="relative z-10 space-y-4 md:space-y-6">
                  <div className="flex items-center space-x-3">
                    <Search className="h-6 w-6 md:h-8 md:w-8 text-purple-400" />
                    <h3 className="text-xl md:text-2xl font-bold">Custom Research</h3>
                  </div>
                  <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                    Get tailored research solutions designed specifically for your business needs and strategic
                    objectives with dedicated analyst support.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs md:text-sm text-slate-400">
                    <span>✓ Tailored Solutions</span>
                    <span>✓ Dedicated Analysts</span>
                    <span>✓ Flexible Scope</span>
                  </div>
                  <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group text-sm md:text-base">
                    Request Custom Research
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="space-y-4 md:space-y-6">
              <div className="space-y-2">
                <div className="text-xl md:text-2xl font-bold">The Business Research Company</div>
                <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                  Leading provider of market research reports and business intelligence solutions trusted by global
                  enterprises.
                </p>
              </div>
              <div className="flex space-x-4">
                {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                  <Button
                    key={social}
                    variant="ghost"
                    size="icon"
                    className="hover:bg-slate-700 rounded-full h-10 w-10"
                  >
                    <div className="w-4 h-4 md:w-5 md:h-5 bg-slate-400 rounded"></div>
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-base md:text-lg text-white">Services</h4>
              <ul className="space-y-2 md:space-y-3">
                {["Market Research Reports", "Custom Research", "Consulting Services", "Data Analytics"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center group text-sm md:text-base"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 group-hover:translate-x-1 transition-transform" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-base md:text-lg text-white">Company</h4>
              <ul className="space-y-2 md:space-y-3">
                {["About Us", "Contact", "Careers", "Press", "Partners"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-slate-400 hover:text-white transition-colors duration-300 flex items-center group text-sm md:text-base"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 group-hover:translate-x-1 transition-transform" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-base md:text-lg text-white">Contact</h4>
              <div className="space-y-2 md:space-y-3 text-slate-400">
                <div className="flex items-center text-sm md:text-base">
                  <Mail className="h-3 w-3 md:h-4 md:w-4 mr-3 text-teal-500 flex-shrink-0" />
                  <span className="break-all">info@thebusinessresearchcompany.com</span>
                </div>
                <div className="flex items-center text-sm md:text-base">
                  <Phone className="h-3 w-3 md:h-4 md:w-4 mr-3 text-teal-500 flex-shrink-0" />
                  +1 (555) 123-4567
                </div>
                <div className="flex items-center text-sm md:text-base">
                  <MapPin className="h-3 w-3 md:h-4 md:w-4 mr-3 text-teal-500 flex-shrink-0" />
                  London, UK | New York, USA
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-8 md:my-12 bg-slate-700" />

          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-slate-400 text-xs md:text-sm text-center lg:text-left">
              &copy; 2024 The Business Research Company. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-end gap-4 md:gap-6 text-xs md:text-sm text-slate-400">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
