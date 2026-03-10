"use client"

import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Search,
  Shield,
  Award,
  Quote,
  BarChart3,
  Users,
  Globe,
  CheckCircle2,
  Zap,
  Clock,
  FileText,
  Building2,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

interface FooterProps {
  visibleElements: Set<string>
}

const testimonials = [
  {
    name: "Sarah Chen",
    title: "VP of Strategy",
    company: "Fortune 500 Pharma",
    avatar: "SC",
    rating: 5,
    text: "The depth of analysis in their healthcare market reports directly influenced our $200M expansion into Southeast Asia. The ROI was immediate — we avoided two markets that would have underperformed and doubled down where the data pointed.",
    metric: "$200M",
    metricLabel: "Expansion guided",
  },
  {
    name: "Marcus Weber",
    title: "Chief Data Officer",
    company: "Global Automotive Group",
    avatar: "MW",
    rating: 5,
    text: "We evaluated six research providers before choosing Gauge. Their EV market intelligence was leagues ahead — granular, timely, and backed by primary research. Our board now treats their quarterly reports as essential reading.",
    metric: "6x",
    metricLabel: "More accurate forecasts",
  },
  {
    name: "Priya Kapoor",
    title: "Director, Corporate Development",
    company: "Leading Fintech Unicorn",
    avatar: "PK",
    rating: 5,
    text: "Their custom research on embedded finance helped us identify an underserved $8B segment before our competitors even noticed. The analyst team's responsiveness alone justified the investment many times over.",
    metric: "$8B",
    metricLabel: "Opportunity identified",
  },
]

const trustBadges = [
  { icon: Shield, label: "ISO 27001 Certified", sublabel: "Data Security" },
  { icon: Award, label: "Forrester Recognized", sublabel: "2024 Leader" },
  { icon: CheckCircle2, label: "GDPR Compliant", sublabel: "Privacy First" },
  { icon: Star, label: "4.9/5 on G2", sublabel: "Enterprise Reviews" },
]

const clientLogos = [
  { name: "TOTAL", weight: "font-black" },
  { name: "MITSUI & CO.", weight: "font-bold" },
  { name: "sanofi", weight: "font-bold italic" },
  { name: "TOSHIBA", weight: "font-black tracking-wider" },
  { name: "ARKRAY", weight: "font-bold" },
  { name: "WCA HEALTH", weight: "font-semibold" },
  { name: "DANAHER", weight: "font-black" },
  { name: "MERCK", weight: "font-bold tracking-wide" },
]

const impactStats = [
  { number: "98%", label: "Client Retention Rate", icon: Users, description: "Year-over-year renewal" },
  { number: "4.2x", label: "Average ROI", icon: TrendingUp, description: "Reported by enterprise clients" },
  { number: "<48h", label: "Analyst Response", icon: Clock, description: "For custom queries" },
  { number: "500+", label: "Fortune Companies", icon: Building2, description: "Active clients globally" },
]

export function Footer({ visibleElements }: FooterProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <>
      {/* === SOCIAL PROOF: Enterprise Client Wall === */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle, #28305F 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div
            id="client-content"
            data-animate
            className={`text-center mb-14 transition-all duration-1000 ${
              visibleElements.has("client-content") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="bg-[#28305F]/5 text-[#28305F] border border-[#28305F]/10 px-4 py-1.5 rounded-full font-medium text-sm mb-5 inline-flex items-center">
              <Shield className="h-3.5 w-3.5 mr-2 text-[#2C8EBF]" />
              Trusted Worldwide
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#28305F] tracking-tight mb-4">
              Powering Decisions for{" "}
              <span className="text-gradient-mi">Industry Leaders</span>
            </h2>
            <p className="text-[#28305F]/50 text-lg max-w-2xl mx-auto">
              Over 500 Fortune-listed companies and 2,000+ enterprises rely on our intelligence to navigate complex markets
            </p>
          </div>

          {/* Scrolling Client Logo Ribbon */}
          <div
            id="client-logos"
            data-animate
            className={`transition-all duration-1000 delay-200 ${
              visibleElements.has("client-logos") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative overflow-hidden py-8">
              {/* Fade edges */}
              <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="flex items-center gap-12 md:gap-16 animate-[scroll_25s_linear_infinite] whitespace-nowrap">
                {[...clientLogos, ...clientLogos].map((client, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 px-6 py-4 text-[#28305F]/25 hover:text-[#28305F]/60 transition-all duration-500 cursor-default"
                  >
                    <span className={`text-xl md:text-2xl ${client.weight}`}>{client.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badges Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#D6E3EF]/60 bg-[#F4F7FB]/50 hover:bg-[#F4F7FB] hover:border-[#2C8EBF]/20 transition-all duration-300 group"
                >
                  <div className="p-2 bg-[#2C8EBF]/8 rounded-lg group-hover:bg-[#2C8EBF]/15 transition-colors duration-300">
                    <badge.icon className="h-5 w-5 text-[#2C8EBF]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#28305F]">{badge.label}</div>
                    <div className="text-xs text-[#28305F]/40">{badge.sublabel}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === TESTIMONIALS: Enterprise Social Proof === */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] relative overflow-hidden">
        {/* Ambient lighting */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/20 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div
            id="testimonials-header"
            data-animate
            className={`text-center mb-14 transition-all duration-1000 ${
              visibleElements.has("testimonials-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="bg-white/[0.06] text-[#AAC8E0] border border-white/10 px-4 py-1.5 rounded-full font-medium text-sm mb-5 inline-flex items-center backdrop-blur-sm">
              <Quote className="h-3.5 w-3.5 mr-2 text-[#1BA5D0]" />
              What Our Clients Say
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
              Real Results from{" "}
              <span className="text-gradient-mi">Real Leaders</span>
            </h2>
            <p className="text-[#AAC8E0]/50 text-lg max-w-2xl mx-auto">
              Hear from executives who turned our intelligence into measurable business outcomes
            </p>
          </div>

          {/* Testimonial Cards */}
          <div
            id="testimonials-content"
            data-animate
            className={`transition-all duration-1000 delay-200 ${
              visibleElements.has("testimonials-content") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="grid lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className={`bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl hover:bg-white/[0.07] hover:border-white/[0.15] transition-all duration-500 group cursor-default ${
                    activeTestimonial === index ? "ring-1 ring-[#2C8EBF]/30 bg-white/[0.07]" : ""
                  }`}
                  onClick={() => setActiveTestimonial(index)}
                >
                  <CardContent className="p-6 md:p-8 flex flex-col h-full">
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#FFB800] text-[#FFB800]" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-[#AAC8E0]/70 text-sm md:text-base leading-relaxed flex-grow mb-6">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Impact Metric */}
                    <div className="bg-gradient-to-r from-[#2C8EBF]/10 to-[#1BA5D0]/10 border border-[#2C8EBF]/15 rounded-xl p-4 mb-6">
                      <div className="text-2xl font-bold text-[#1BA5D0]">{testimonial.metric}</div>
                      <div className="text-xs text-[#AAC8E0]/50">{testimonial.metricLabel}</div>
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                      <div className="w-11 h-11 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#2C8EBF]/20">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-[#AAC8E0]/40 text-xs">{testimonial.title}</div>
                        <div className="text-[#2C8EBF] text-xs font-medium">{testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Impact Numbers Bar */}
          <div
            id="impact-stats"
            data-animate
            className={`grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 transition-all duration-1000 delay-400 ${
              visibleElements.has("impact-stats") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-5 md:p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm hover:bg-white/[0.06] transition-all duration-300 group"
              >
                <div className="p-2.5 bg-[#2C8EBF]/10 rounded-xl w-fit mx-auto mb-3 group-hover:bg-[#2C8EBF]/20 transition-colors duration-300">
                  <stat.icon className="h-5 w-5 text-[#2C8EBF]" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm font-medium text-[#AAC8E0]/60">{stat.label}</div>
                <div className="text-xs text-[#AAC8E0]/30 mt-1">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === POINT OF VIEW: Thought Leadership === */}
      <section className="py-16 md:py-24 bg-[#F4F7FB] relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 bg-[#2C8EBF]/[0.03] rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div
            id="pov-header"
            data-animate
            className={`text-center mb-14 transition-all duration-1000 ${
              visibleElements.has("pov-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="bg-[#FF6B35]/10 text-[#FF6B35] border border-[#FF6B35]/20 px-4 py-1.5 rounded-full font-medium text-sm mb-5 inline-flex items-center">
              <Zap className="h-3.5 w-3.5 mr-2" />
              Thought Leadership
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#28305F] tracking-tight mb-4">
              Our <span className="text-gradient-mi">Point of View</span>
            </h2>
            <p className="text-[#28305F]/50 text-lg max-w-2xl mx-auto">
              Expert analysis on the trends reshaping global markets
            </p>
          </div>

          <Card
            id="pov-content"
            data-animate
            className={`bg-white shadow-lg border border-[#D6E3EF]/60 rounded-2xl hover:shadow-xl transition-all duration-1000 delay-300 overflow-hidden ${
              visibleElements.has("pov-content") ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="h-1 bg-gradient-to-r from-[#2C8EBF] via-[#1BA5D0] to-[#FF6B35]" />
            <CardContent className="p-6 md:p-10">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 space-y-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge className="bg-[#1BA5D0]/10 text-[#1BA5D0] border border-[#1BA5D0]/20 px-3 py-1 rounded-full font-medium text-sm">
                      Market Analysis
                    </Badge>
                    <Badge className="bg-[#FF6B35]/10 text-[#FF6B35] border border-[#FF6B35]/20 px-3 py-1 rounded-full font-medium text-sm">
                      Featured
                    </Badge>
                  </div>
                  <h3 className="text-xl md:text-3xl font-bold text-[#28305F] leading-tight tracking-tight">
                    NVIDIA Hits $4T — Is Your Business Ready for the AI Power Shift?
                  </h3>
                  <p className="text-[#28305F]/55 leading-relaxed text-base md:text-lg">
                    Discover what's fuelling NVIDIA's meteoric rise and how it's reshaping entire industries.
                    Our CEO breaks down the implications for your market strategy, backed by proprietary data
                    and primary research across 14 industry verticals.
                  </p>

                  {/* Author + Meta */}
                  <div className="flex items-center gap-4 pt-2 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#28305F] to-[#2C8EBF] rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-[#2C8EBF]/20">
                        OG
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#28305F]">Oliver Guirdham</div>
                        <div className="text-xs text-[#28305F]/40">CEO & Founder</div>
                      </div>
                    </div>
                    <Separator orientation="vertical" className="h-8 bg-[#D6E3EF] hidden sm:block" />
                    <div className="flex items-center gap-4 text-xs text-[#28305F]/40">
                      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />5 min read</span>
                      <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" />March 2026</span>
                    </div>
                  </div>

                  <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl transition-all duration-300 hover:scale-[1.03] text-sm md:text-base group mt-2">
                    Read Full Analysis
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Visual Widget */}
                <div className="space-y-4 hidden lg:block">
                  <div className="bg-gradient-to-br from-[#28305F] to-[#1A2040] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#2C8EBF]/10 rounded-full blur-2xl" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-[#AAC8E0]/50 font-medium uppercase tracking-wider">Market Cap</span>
                        <div className="flex items-center gap-1 text-[#4ADE80] text-xs font-semibold">
                          <TrendingUp className="h-3 w-3" /> +12.4%
                        </div>
                      </div>
                      <div className="text-4xl font-black tracking-tight mb-1">$4.0T</div>
                      <div className="text-sm text-[#AAC8E0]/60">NVIDIA Corporation</div>

                      {/* Mini chart visualization */}
                      <div className="mt-5 flex items-end gap-1 h-16">
                        {[30, 45, 38, 52, 48, 62, 58, 75, 70, 85, 80, 95].map((height, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-sm bg-gradient-to-t from-[#2C8EBF] to-[#1BA5D0] opacity-60 hover:opacity-100 transition-opacity"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-[#D6E3EF]/60 rounded-xl p-4 text-center">
                      <div className="text-xl font-bold text-[#28305F]">89%</div>
                      <div className="text-xs text-[#28305F]/40 mt-0.5">AI Market Share</div>
                    </div>
                    <div className="bg-white border border-[#D6E3EF]/60 rounded-xl p-4 text-center">
                      <div className="text-xl font-bold text-[#FF6B35]">$2.1T</div>
                      <div className="text-xs text-[#28305F]/40 mt-0.5">AI TAM by 2030</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* === SERVICES === */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#28305F]/[0.02] rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div
            id="services-header"
            data-animate
            className={`text-center mb-14 transition-all duration-1000 ${
              visibleElements.has("services-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="bg-[#2C8EBF]/10 text-[#2C8EBF] border border-[#2C8EBF]/20 px-4 py-1.5 rounded-full font-medium text-sm mb-5 inline-flex items-center">
              <BarChart3 className="h-3.5 w-3.5 mr-2" />
              What We Offer
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#28305F] tracking-tight mb-4">
              Intelligence Solutions <span className="text-gradient-mi">Built for Enterprise</span>
            </h2>
            <p className="text-[#28305F]/50 text-lg max-w-3xl mx-auto">
              From comprehensive market reports to fully custom research engagements —
              every solution is designed to deliver measurable business impact
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            {/* Market Research Reports */}
            <Card
              id="service-1"
              data-animate
              className={`group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 rounded-2xl ${
                visibleElements.has("service-1") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#28305F] to-[#1A2040]" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0]" />
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#2C8EBF]/10 rounded-full blur-3xl group-hover:bg-[#2C8EBF]/15 transition-colors duration-700" />

              <CardContent className="p-8 md:p-10 relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-[#2C8EBF]/15 rounded-xl group-hover:bg-[#2C8EBF]/25 transition-colors duration-300">
                        <TrendingUp className="h-6 w-6 text-[#2C8EBF]" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Market Research Reports</h3>
                    </div>
                    <Badge className="bg-[#2C8EBF]/15 text-[#2C8EBF] border-0 text-xs font-semibold hidden md:inline-flex">
                      Most Popular
                    </Badge>
                  </div>

                  <p className="text-[#AAC8E0]/60 text-base md:text-lg leading-relaxed">
                    Access comprehensive market intelligence across industries with detailed analysis,
                    forecasts, and strategic insights backed by rigorous primary & secondary research.
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "7,800+", label: "Reports" },
                      { value: "15,000+", label: "Markets" },
                      { value: "31+", label: "Regions" },
                    ].map((item, i) => (
                      <div key={i} className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-white">{item.value}</div>
                        <div className="text-xs text-[#AAC8E0]/40">{item.label}</div>
                      </div>
                    ))}
                  </div>

                  <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl transition-all duration-300 hover:scale-[1.03] group/btn w-full md:w-auto">
                    Explore Reports
                    <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Custom Research */}
            <Card
              id="service-2"
              data-animate
              className={`group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 rounded-2xl ${
                visibleElements.has("service-2") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "150ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1A2040] to-[#28305F]" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B35] to-[#FF8F5E]" />
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#FF6B35]/[0.06] rounded-full blur-3xl group-hover:bg-[#FF6B35]/10 transition-colors duration-700" />

              <CardContent className="p-8 md:p-10 relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-[#FF6B35]/15 rounded-xl group-hover:bg-[#FF6B35]/25 transition-colors duration-300">
                        <Search className="h-6 w-6 text-[#FF6B35]" />
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">Custom Research</h3>
                    </div>
                    <Badge className="bg-[#FF6B35]/15 text-[#FF6B35] border-0 text-xs font-semibold hidden md:inline-flex">
                      Enterprise
                    </Badge>
                  </div>

                  <p className="text-[#AAC8E0]/60 text-base md:text-lg leading-relaxed">
                    Fully tailored research solutions with dedicated analyst teams aligned to your
                    specific strategic objectives, competitive landscape, and timeline.
                  </p>

                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "100%", label: "Tailored" },
                      { value: "1:1", label: "Analyst Access" },
                      { value: "NDA", label: "Protected" },
                    ].map((item, i) => (
                      <div key={i} className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3 text-center">
                        <div className="text-lg font-bold text-white">{item.value}</div>
                        <div className="text-xs text-[#AAC8E0]/40">{item.label}</div>
                      </div>
                    ))}
                  </div>

                  <Button className="bg-gradient-to-r from-[#FF6B35] to-[#FF8F5E] hover:from-[#E55E2B] hover:to-[#FF6B35] text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-[#FF6B35]/25 hover:shadow-xl transition-all duration-300 hover:scale-[1.03] group/btn w-full md:w-auto">
                    Request Custom Research
                    <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* === CTA BAND === */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Ready to Make Data-Driven Decisions?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Speak with our research advisors to find the intelligence solution that fits your business goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-[#28305F] hover:bg-white/90 px-8 py-3.5 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] text-base">
              Schedule a Consultation
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 text-base bg-transparent">
              Download Sample Report
            </Button>
          </div>
        </div>
      </section>

      {/* === MAIN FOOTER === */}
      <section className="bg-[#141829] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/15 to-transparent" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#2C8EBF]/[0.03] rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
            {/* Brand Column */}
            <div className="space-y-6 lg:pr-8">
              <div className="space-y-3">
                <div className="text-xl md:text-2xl font-bold tracking-tight">
                  <span className="text-white">Gauge</span>{" "}
                  <span className="text-gradient-mi">Market Research</span>
                </div>
                <p className="text-[#AAC8E0]/40 leading-relaxed text-sm">
                  Empowering global enterprises with premium market intelligence,
                  custom research, and data-driven strategic insights since 2015.
                </p>
              </div>

              {/* Mini trust row */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-[#AAC8E0]/30 bg-white/[0.03] border border-white/[0.05] rounded-lg px-3 py-1.5">
                  <Shield className="h-3 w-3 text-[#2C8EBF]" /> ISO 27001
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#AAC8E0]/30 bg-white/[0.03] border border-white/[0.05] rounded-lg px-3 py-1.5">
                  <CheckCircle2 className="h-3 w-3 text-[#2C8EBF]" /> GDPR
                </div>
              </div>

              <div className="flex space-x-3">
                {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                  <Button
                    key={social}
                    variant="ghost"
                    size="icon"
                    className="hover:bg-[#2C8EBF]/15 border border-white/[0.06] hover:border-[#2C8EBF]/25 rounded-xl h-10 w-10 transition-all duration-300"
                  >
                    <div className="w-4 h-4 bg-[#AAC8E0]/30 rounded" />
                  </Button>
                ))}
              </div>
            </div>

            {/* Services Column */}
            <div className="space-y-5">
              <h4 className="font-semibold text-base text-white tracking-wide uppercase text-[13px]">Services</h4>
              <ul className="space-y-3">
                {["Market Research Reports", "Custom Research", "Consulting Services", "Data Analytics", "Competitive Intelligence"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[#AAC8E0]/40 hover:text-[#2C8EBF] transition-all duration-300 flex items-center group text-sm"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#2C8EBF]" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div className="space-y-5">
              <h4 className="font-semibold text-base text-white tracking-wide uppercase text-[13px]">Company</h4>
              <ul className="space-y-3">
                {["About Us", "Our Methodology", "Contact", "Careers", "Press & Media", "Partners"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[#AAC8E0]/40 hover:text-[#2C8EBF] transition-all duration-300 flex items-center group text-sm"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#2C8EBF]" />
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-5">
              <h4 className="font-semibold text-base text-white tracking-wide uppercase text-[13px]">Get in Touch</h4>
              <div className="space-y-4">
                {[
                  { icon: Mail, text: "info@gaugemarketresearch.org" },
                  { icon: Phone, text: "+1 (555) 123-4567" },
                  { icon: MapPin, text: "London, UK | New York, USA" },
                ].map((contact, i) => (
                  <div key={i} className="flex items-center text-sm group hover:text-[#AAC8E0]/70 text-[#AAC8E0]/40 transition-colors duration-300">
                    <div className="p-1.5 bg-[#2C8EBF]/8 rounded-lg mr-3 group-hover:bg-[#2C8EBF]/15 transition-colors duration-300">
                      <contact.icon className="h-3.5 w-3.5 text-[#2C8EBF]" />
                    </div>
                    <span className="break-all">{contact.text}</span>
                  </div>
                ))}
              </div>

              {/* Newsletter mini */}
              <div className="mt-6 p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl">
                <div className="text-xs font-semibold text-white mb-2">Stay Updated</div>
                <div className="text-xs text-[#AAC8E0]/30 mb-3">Get weekly market insights in your inbox</div>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#AAC8E0]/25 focus:outline-none focus:border-[#2C8EBF]/40"
                  />
                  <Button size="sm" className="bg-[#2C8EBF] hover:bg-[#2478A3] rounded-lg px-3 text-xs">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-10 md:my-12 bg-white/[0.04]" />

          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-[#AAC8E0]/25 text-xs text-center lg:text-left">
              &copy; 2026 Gauge Market Research. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-end gap-5 text-xs text-[#AAC8E0]/30">
              {["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"].map((link) => (
                <Link key={link} href="#" className="hover:text-[#2C8EBF] transition-colors duration-300">
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}