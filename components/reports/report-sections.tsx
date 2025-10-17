'use client';

type Section =
  | { type: 'bullets'; id: string; title: string; items: string[] }
  | {
      type: 'table';
      id: string;
      title: string;
      headers: string[];
      rows: string[][];
    }
  | { type: 'paragraphs'; id: string; title: string; paragraphs: string[] };

interface ReportSectionsProps {
  report: { sections: Section[] };
}

export function ReportSections({ report }: ReportSectionsProps) {
  const renderBulletsSection = (
    section: Extract<Section, { type: 'bullets' }>
  ) => (
    <section
      key={section.id}
      id={section.id}
      className="rounded-lg border border-border bg-card p-4"
    >
      <h2 className="text-lg font-semibold text-foreground mb-3">
        {section.title}
      </h2>
      <ul className="list-disc pl-5 text-sm leading-relaxed text-muted-foreground space-y-2">
        {section.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );

  const renderParagraphsSection = (
    section: Extract<Section, { type: 'paragraphs' }>
  ) => (
    <section
      key={section.id}
      id={section.id}
      className="rounded-lg border border-border bg-card p-4"
    >
      <h2 className="text-lg font-semibold text-foreground mb-3">
        {section.title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        {section.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );

  const renderTableSection = (section: Extract<Section, { type: 'table' }>) => (
    <section
      key={section.id}
      id={section.id}
      className="rounded-lg border border-border bg-card p-0 overflow-x-auto"
    >
      <h2 className="text-lg font-semibold text-foreground px-4 pt-4">
        {section.title}
      </h2>
      <table className="mt-3 w-full text-sm">
        <thead className="bg-accent/50 text-foreground">
          <tr>
            {section.headers.map((header, index) => (
              <th
                key={`${section.id}-header-${index}`}
                className="px-4 py-2 text-left font-medium"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row, rowIndex) => (
            <tr
              key={`${section.id}-row-${rowIndex}`}
              className="border-t border-border/60"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${section.id}-cell-${rowIndex}-${cellIndex}`}
                  className="px-4 py-2 text-muted-foreground"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );

  return (
    <div className="space-y-6">
      {report.sections.map((section) => {
        switch (section.type) {
          case 'bullets':
            return renderBulletsSection(section);
          case 'paragraphs':
            return renderParagraphsSection(section);
          case 'table':
            return renderTableSection(section);
          default:
            // This should never happen with proper typing, but provides a safeguard
            const exhaustiveCheck: never = section;
            console.warn('Unknown section type:', exhaustiveCheck);
            return null;
        }
      })}
    </div>
  );
}
