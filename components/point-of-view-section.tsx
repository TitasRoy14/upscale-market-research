import { TrendingUp, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface PointOfViewSectionProps {
  visibleElements: Set<string>
}

export function PointOfViewSection({ visibleElements }: PointOfViewSectionProps) {
  return (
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
  )
}
