import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface ClientLogosSectionProps {
  visibleElements: Set<string>
}

export function ClientLogosSection({ visibleElements }: ClientLogosSectionProps) {
  return (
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
              Join thousands of companies that trust our research to make informed business decisions and stay ahead of
              market trends.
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
  )
}
