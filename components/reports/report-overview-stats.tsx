"use client"

type Stat = { label: string; value: string }

export function ReportOverviewStats({ stats }: { stats: Stat[] }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h2 className="text-sm font-semibold mb-3 text-foreground">Market Overview</h2>
      <dl className="grid grid-cols-1 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-md border border-border/60 p-3">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="text-sm font-medium text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
