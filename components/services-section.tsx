import { TrendingUp, Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface ServicesSectionProps {
  visibleElements: Set<string>
}

export function ServicesSection({ visibleElements }: ServicesSectionProps) {
  return (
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
              Discover comprehensive, data-backed insights to drive your business decisions across 15,000+ markets with
              our in-depth Global Market Reports.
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
                  Get tailored research solutions designed specifically for your business needs and strategic objectives
                  with dedicated analyst support.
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
  )
}
