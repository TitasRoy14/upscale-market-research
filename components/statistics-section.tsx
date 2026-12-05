interface StatisticsSectionProps {
  visibleElements: Set<string>;
  counters: { reports: number; geographies: number; industries: number; datasets: number };
}

export function StatisticsSection({ counters }: StatisticsSectionProps) {
  const stats = [
    { number: counters.reports.toLocaleString(), suffix: '+', label: 'Research reports' },
    { number: counters.geographies.toString(), suffix: '', label: 'Geographies' },
    { number: counters.industries.toString(), suffix: '', label: 'Industries' },
    { number: counters.datasets.toLocaleString(), suffix: '+', label: 'Data points' },
    { number: '2,400', suffix: '+', label: 'Enterprise clients' },
    { number: '120', suffix: '', label: 'Research analysts' },
  ];

  return (
    <section id="stats-section" data-animate className="bg-foreground py-20 text-background md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 border-b border-background/20 pb-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-background/70">The bigger picture</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Intelligence at scale.</h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-background/75">The depth of data you need to make decisions with confidence.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{stat.number}{stat.suffix}</span>
              <span className="text-sm text-background/75">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
