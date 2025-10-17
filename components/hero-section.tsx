"use client"

import { Search, Trophy, ArrowRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface HeroSectionProps {
  visibleElements: Set<string>
}

export function HeroSection({ visibleElements }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-teal-50 py-12 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle, #e2e8f0 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <div
              id="hero-content"
              data-animate
              className={`space-y-4 md:space-y-6 transition-all duration-1000 ${
                visibleElements.has("hero-content") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Badge className="bg-teal-100 text-teal-800 px-3 md:px-4 py-1 md:py-2 rounded-full font-medium inline-flex items-center text-sm">
                <Trophy className="h-3 w-3 md:h-4 md:w-4 mr-2" />
                Trusted by Global Leaders
              </Badge>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                Quality and Trustworthy{" "}
                <span className="bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent">
                  Market Intelligence
                </span>{" "}
                You Can Trust!
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl">
                Unlock actionable insights with our comprehensive research reports covering 15,000+ markets worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row max-w-2xl relative gap-2">
              <div className="relative flex-1">
                <Input
                  placeholder="Search for reports, industries, or companies..."
                  className="flex-1 h-12 md:h-14 text-base md:text-lg pl-4 md:pl-6 pr-12 md:pr-16 rounded-xl sm:rounded-l-2xl sm:rounded-r-none border-2 border-teal-200 focus:border-teal-500 shadow-lg focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-slate-400 hidden sm:block">
                  <kbd className="px-2 py-1 text-xs bg-slate-100 rounded">⌘K</kbd>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 h-12 md:h-14 px-6 md:px-8 rounded-xl sm:rounded-r-2xl sm:rounded-l-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <Search className="h-4 w-4 md:h-5 md:w-5 mr-2" />
                Search
              </Button>
            </div>

            <div className="flex items-center space-x-4 md:space-x-6 text-sm text-slate-600 flex-wrap">
              <span className="hidden sm:inline">Popular searches:</span>
              <span className="sm:hidden">Popular:</span>
              {["AI Market", "Healthcare", "Fintech", "Sustainability"].map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition-all text-xs md:text-sm"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right Banner */}
          <div className="relative mt-8 lg:mt-0">
            <Card
              id="hero-banner"
              data-animate
              className={`bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white border-0 shadow-2xl relative overflow-hidden transition-all duration-1000 delay-300 ${
                visibleElements.has("hero-banner") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <CardContent className="p-6 md:p-8">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-teal-500/10"></div>
                <div className="relative z-10 space-y-3 md:space-y-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-red-400" />
                    <Badge className="bg-red-500/20 text-red-300 border-red-400 text-xs">Trending</Badge>
                  </div>
                  <h3 className="text-red-400 font-bold text-lg md:text-xl leading-tight">
                    Navigating the Impact of Ongoing Trade Tariffs
                  </h3>
                  <p className="text-sm leading-relaxed">
                    <span className="text-teal-300 font-medium">
                      Learn how businesses can adapt with timely insights
                    </span>{" "}
                    <span className="text-yellow-300 font-medium">and foresight from our CEO, Oliver Guirdham!</span>
                  </p>
                  <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm md:text-base">
                    Learn More
                    <ArrowRight className="h-3 w-3 md:h-4 md:w-4 ml-2" />
                  </Button>
                </div>
                <div className="absolute top-4 right-4 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-teal-400/20 to-red-400/20 rounded-full blur-xl"></div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
