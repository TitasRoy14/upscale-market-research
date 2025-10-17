import { TrendingUp, Globe, Building2, Database } from "lucide-react"

interface StatisticsSectionProps {
  visibleElements: Set<string>
  counters: {
    reports: number
    geographies: number
    industries: number
    datasets: number
  }
}

export function StatisticsSection({ visibleElements, counters }: StatisticsSectionProps) {
  const stats = [
    {
      icon: TrendingUp,
      number: counters.reports.toLocaleString(),
      suffix: "+",
      label: "Research Reports",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: Globe,
      number: counters.geographies.toString(),
      suffix: "+",
      label: "Geographies",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Building2,
      number: counters.industries.toString(),
      suffix: "",
      label: "Industries",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Database,
      number: counters.datasets.toLocaleString(),
      suffix: "",
      label: "Datasets",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ]

  return (
    <section
      id="stats-section"
      data-animate
      className="py-12 md:py-20 bg-gradient-to-br from-slate-50 to-white relative"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">Trusted by Industry Leaders Worldwide</h2>
          <p className="text-slate-600 text-base md:text-lg">Comprehensive data coverage across multiple dimensions</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center group hover:scale-105 transition-all duration-300 ${
                visibleElements.has("stats-section") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`${stat.bg} ${stat.color} w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-all duration-300`}
              >
                <stat.icon className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <div className="text-2xl md:text-4xl font-bold text-slate-800 mb-2">
                {stat.number}
                <span className={stat.color}>{stat.suffix}</span>
              </div>
              <div className="text-slate-600 font-medium text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
