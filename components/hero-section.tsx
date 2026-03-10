"use client"

import { Search, Trophy, ArrowRight, TrendingUp, BarChart3, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

interface HeroSectionProps {
  visibleElements: Set<string>
}

export function HeroSection({ visibleElements }: HeroSectionProps) {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Deep navy gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F]" />

      {/* Animated decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2C8EBF]/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#1BA5D0]/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2C8EBF]/5 rounded-full blur-3xl" />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle, #AAC8E0 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10 md:gap-14 items-center">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            <div
              id="hero-content"
              data-animate
              className={`space-y-6 transition-all duration-1000 ${
                visibleElements.has("hero-content") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Badge className="bg-[#2C8EBF]/15 text-[#AAC8E0] border border-[#2C8EBF]/30 px-4 py-2 rounded-full font-medium inline-flex items-center text-sm backdrop-blur-sm">
                <Trophy className="h-4 w-4 mr-2 text-[#1BA5D0]" />
                Trusted by Global Leaders
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                Quality & Trustworthy{" "}
                <span className="relative">
                  <span className="text-gradient-mi">
                    Market Intelligence
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 8C50 2 100 2 150 6C200 10 250 4 298 8" stroke="#2C8EBF" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
                  </svg>
                </span>{" "}
                <br className="hidden md:block" />
                You Can Trust!
              </h1>

              <p className="text-lg md:text-xl text-[#AAC8E0]/80 leading-relaxed max-w-2xl">
                Unlock actionable insights with our comprehensive research reports covering{" "}
                <span className="text-[#1BA5D0] font-semibold">15,000+</span> markets worldwide.
                Data-driven decisions start here.
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row max-w-2xl relative gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#AAC8E0]/50" />
                <Input
                  placeholder="Search for reports, industries, or companies..."
                  className="flex-1 h-13 md:h-14 text-base md:text-lg pl-12 pr-16 rounded-xl sm:rounded-l-2xl sm:rounded-r-none border-2 border-[#2C8EBF]/30 bg-white/10 backdrop-blur-md text-white placeholder:text-[#AAC8E0]/50 focus:border-[#2C8EBF] focus:bg-white/15 shadow-lg focus-visible:ring-0 focus-visible:ring-offset-0 transition-all duration-300"
                />
                <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-[#AAC8E0]/40 hidden sm:block">
                  <kbd className="px-2 py-1 text-xs bg-white/10 rounded border border-white/10">⌘K</kbd>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] h-13 md:h-14 px-8 rounded-xl sm:rounded-r-2xl sm:rounded-l-none shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl hover:shadow-[#2C8EBF]/35 transition-all duration-300 hover:scale-[1.02] text-white font-semibold">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Popular Tags */}
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <span className="text-[#AAC8E0]/60 font-medium">Popular:</span>
              {["AI Market", "Healthcare", "Fintech", "Sustainability", "EV Market"].map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-[#2C8EBF]/30 text-[#AAC8E0]/70 hover:bg-[#2C8EBF]/15 hover:text-white hover:border-[#2C8EBF]/50 cursor-pointer transition-all duration-300 text-xs md:text-sm backdrop-blur-sm"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right Banner Card */}
          <div className="relative mt-8 lg:mt-0">
            <Card
              id="hero-banner"
              data-animate
              className={`bg-white/[0.07] backdrop-blur-xl border border-white/10 text-white shadow-2xl shadow-black/20 relative overflow-hidden transition-all duration-1000 delay-300 rounded-2xl ${
                visibleElements.has("hero-banner") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
            >
              <CardContent className="p-7 md:p-8">
                {/* Decorative glow */}
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-[#2C8EBF]/20 to-[#1BA5D0]/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-tr from-[#FF6B35]/10 to-transparent rounded-full blur-2xl" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-[#FF6B35]/20 rounded-lg">
                      <TrendingUp className="h-4 w-4 text-[#FF6B35]" />
                    </div>
                    <Badge className="bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/30 text-xs font-semibold">
                      Trending
                    </Badge>
                  </div>

                  <h3 className="text-white font-bold text-lg md:text-xl leading-tight">
                    Navigating the Impact of Ongoing Trade Tariffs
                  </h3>

                  <p className="text-sm leading-relaxed">
                    <span className="text-[#AAC8E0]">
                      Learn how businesses can adapt with timely insights
                    </span>{" "}
                    <span className="text-[#1BA5D0] font-medium">and foresight from our CEO, Oliver Guirdham!</span>
                  </p>

                  <div className="pt-2">
                    <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl transition-all duration-300 hover:scale-[1.03] text-sm md:text-base group">
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating accent card */}
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white/[0.08] backdrop-blur-lg border border-white/10 rounded-xl p-3 shadow-xl animate-float hidden md:flex items-center gap-3" style={{ animationDelay: '0.8s' }}>
              <div className="p-2 bg-[#2C8EBF]/20 rounded-lg">
                <BarChart3 className="h-5 w-5 text-[#2C8EBF]" />
              </div>
              <div>
                <p className="text-xs text-[#AAC8E0]/60">Reports Published</p>
                <p className="text-white font-bold text-sm">7,800+</p>
              </div>
            </div>

            {/* Sparkle accent */}
            <div className="absolute -top-3 -right-3 p-2 bg-[#1BA5D0]/20 backdrop-blur-sm rounded-full border border-[#1BA5D0]/20 animate-float hidden md:block" style={{ animationDelay: '2s' }}>
              <Sparkles className="h-4 w-4 text-[#1BA5D0]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40L48 36C96 32 192 24 288 28C384 32 480 48 576 52C672 56 768 48 864 40C960 32 1056 24 1152 28C1248 32 1344 48 1392 56L1440 64V80H0V40Z" fill="#F4F7FB"/>
        </svg>
      </div>
    </section>
  )
}