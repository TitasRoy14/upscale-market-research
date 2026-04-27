"use client"

import { Search, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface HeroSectionProps {
  visibleElements: Set<string>
}

export function HeroSection({ visibleElements }: HeroSectionProps) {
  return (
    <section className="relative pb-0 pt-20 md:pt-28 lg:pt-36 overflow-hidden">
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

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center pb-24 md:pb-32">
        {/* Content */}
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
            Trusted Market Intelligence for{" "}
            <span className="relative inline-block">
              <span className="text-gradient-mi">
                Smarter Business Decisions
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 420 12" fill="none">
                <path d="M2 8C70 2 140 2 210 6C280 10 350 4 418 8" stroke="#2C8EBF" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#AAC8E0]/80 leading-relaxed max-w-2xl mx-auto">
            Gain actionable insights from in-depth research across{" "}
            <span className="text-[#1BA5D0] font-semibold">15,000+</span> global markets.
            Data-driven decisions start here.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row relative gap-2">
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
        </div>

        {/* Popular Tags */}
        <div className="mt-6 flex items-center justify-center gap-3 text-sm flex-wrap">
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

      {/* Bottom wave — fills with next section's color, no gap */}
      <div className="relative -mb-px">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block h-[60px] md:h-[80px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40L48 36C96 32 192 24 288 28C384 32 480 48 576 52C672 56 768 48 864 40C960 32 1056 24 1152 28C1248 32 1344 48 1392 56L1440 64V81H0V40Z"
            fill="#1A2040"
          />
        </svg>
      </div>
    </section>
  )
}