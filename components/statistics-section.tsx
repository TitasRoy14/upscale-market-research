"use client"

import {
  TrendingUp,
  Globe,
  Building2,
  Database,
  Users,
  Microscope,
  Target,
  Sparkles,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface StatisticsSectionProps {
  visibleElements: Set<string>
  counters: {
    reports: number
    geographies: number
    industries: number
    datasets: number
    clients?: number
    analysts?: number
  }
}

export function StatisticsSection({ visibleElements, counters }: StatisticsSectionProps) {
  const stats = [
    {
      icon: TrendingUp,
      number: counters.reports.toLocaleString(),
      suffix: "+",
      label: "Research Reports",
      color: "text-[#2C8EBF]",
      bg: "bg-[#2C8EBF]/10",
    },
    {
      icon: Globe,
      number: counters.geographies.toString(),
      suffix: "+",
      label: "Geographies",
      color: "text-[#28305F]",
      bg: "bg-[#28305F]/10",
    },
    {
      icon: Building2,
      number: counters.industries.toString(),
      suffix: "",
      label: "Industries",
      color: "text-[#1BA5D0]",
      bg: "bg-[#1BA5D0]/10",
    },
    {
      icon: Database,
      number: counters.datasets.toLocaleString(),
      suffix: "+",
      label: "Data Points",
      color: "text-[#FF6B35]",
      bg: "bg-[#FF6B35]/10",
    },
    {
      icon: Users,
      number: (counters.clients || 0).toLocaleString(),
      suffix: "+",
      label: "Enterprise Clients",
      color: "text-[#2C8EBF]",
      bg: "bg-[#2C8EBF]/10",
    },
    {
      icon: Microscope,
      number: (counters.analysts || 0).toString(),
      suffix: "+",
      label: "Research Analysts",
      color: "text-[#28305F]",
      bg: "bg-[#28305F]/10",
    },
  ]

  return (
    <section
      id="stats-section"
      data-animate
      className="py-14 md:py-20 bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-[#2C8EBF]/[0.05] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Compact header */}
        <div className={`text-center mb-10 md:mb-14 transition-all duration-1000 ${
          visibleElements.has("stats-section") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}>
          <Badge className="bg-white/[0.06] text-[#AAC8E0] border border-white/10 px-3.5 py-1 rounded-full font-medium text-xs mb-4 inline-flex items-center backdrop-blur-sm">
            <Target className="h-3 w-3 mr-1.5 text-[#1BA5D0]" />
            Our Reach
          </Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Intelligence at{" "}
            <span className="text-gradient-mi">Scale</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-4 md:p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-500 group ${
                visibleElements.has("stats-section") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100 + 150}ms` }}
            >
              <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-4.5 w-4.5" />
              </div>
              <div className="text-xl md:text-2xl font-bold text-white tracking-tight">
                {stat.number}
                <span className={`text-sm ${stat.color}`}>{stat.suffix}</span>
              </div>
              <div className="text-[11px] md:text-xs text-[#AAC8E0]/40 font-medium mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Subtle bottom trust line */}
        <div className={`flex items-center justify-center gap-5 md:gap-8 mt-8 md:mt-10 text-[11px] text-[#AAC8E0]/25 transition-all duration-1000 delay-700 ${
          visibleElements.has("stats-section") ? "opacity-100" : "opacity-0"
        }`}>
          {["Primary Research", "Peer-Reviewed", "Quarterly Updates", "98% Accuracy"].map((item, i) => (
            <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1 h-1 bg-[#2C8EBF]/40 rounded-full" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}