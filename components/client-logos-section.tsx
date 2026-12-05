interface ClientLogosSectionProps {
  visibleElements: Set<string>;
}

export function ClientLogosSection(_props: ClientLogosSectionProps) {
  const clients = ['TOTAL', 'MITSUI & CO.', 'sanofi', 'TOSHIBA', 'ARKRAY', 'WCA HEALTH', 'DANAHER', 'MERCK'];

  return (
    <section className="bg-background py-20 text-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Trusted worldwide</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Helping global leaders succeed.</h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">Actionable insights and tailored research powering decisions for enterprises worldwide.</p>
        </div>
        <div aria-label="Clients" className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {clients.map((client) => <div key={client} className="flex min-h-24 items-center justify-center bg-card px-4 text-center text-sm font-semibold tracking-wide text-foreground/75 md:text-base">{client}</div>)}
        </div>
      </div>
    </section>
  );
}
