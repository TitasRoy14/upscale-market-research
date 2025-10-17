export const digitalBattlefield = {
  slug: 'digital-battlefield-market',
  titleShort: 'Digital Battlefield Market',
  title:
    'DIGITAL BATTLEFIELD MARKET SIZE & SHARE ANALYSIS - GROWTH TRENDS AND FORECAST (2025 - 2030)',
  description:
    'The Digital Battlefield Market is segmented by Platform, Solution, and Service across key geographies. This page summarizes size estimates, trends, and expected growth over the forecast period.',
  ctas: {
    buyUrl: '#buy',
    freePdfUrl: '#download',
  },
  pdfUrl: '#download',
  chart: [
    { year: 2024, value: 18.2 },
    { year: 2030, value: 31.5 },
  ],
  overview: [
    { label: 'Study Period', value: '2019 - 2030' },
    { label: 'Market Size (2024)', value: 'USD 18.2B' },
    { label: 'CAGR (2025-2030)', value: '9.7%' },
    { label: 'Fastest Growing Region', value: 'Asia-Pacific' },
    { label: 'Largest Market', value: 'North America' },
  ],
  anchors: [
    { id: 'key-takeaways', label: 'Key Takeaways' },
    { id: 'market-analysis', label: 'Market Analysis' },
    { id: 'trends-insights', label: 'Trends & Insights' },
    { id: 'drivers-restraints', label: 'Drivers & Restraints' },
    { id: 'segment-analysis', label: 'Segment Analysis' },
  ],
  sections: [
    {
      type: 'bullets' as const,
      id: 'key-takeaways',
      title: 'Key Takeaways',
      items: [
        'Platform segment commanded the largest share in 2024.',
        'Asia-Pacific expected to register the fastest CAGR through 2030.',
        'Integration of AI/ML and C2 systems continues to shape procurement decisions.',
        'Cybersecurity and secure communications remain critical priorities across regions.',
      ],
    },
    {
      type: 'paragraphs' as const,
      id: 'market-analysis',
      title: 'Digital Battlefield Market Analysis',
      paragraphs: [
        'The market registered robust growth driven by modernization programs and multi-domain operations. Increased defense allocations and the adoption of secure networks propel demand for digital capabilities across platforms.',
        'Vendors continue to expand offerings in ISR, command-and-control, and secure communications with a focus on interoperability and resilience.',
      ],
    },
    {
      type: 'table' as const,
      id: 'trends-insights',
      title: 'Global Market Trends & Insights',
      headers: ['Driver/Trend', 'Geographies', 'Relevance', 'Impact Timeline'],
      rows: [
        ['Growing military digitization', 'Global', 'High', '1-3 years'],
        [
          'Advances in ISR and data fusion',
          'North America, Europe',
          'High',
          '1-3 years',
        ],
        [
          'Cybersecurity & zero-trust adoption',
          'Global',
          'Medium',
          '1-2 years',
        ],
        ['SATCOM & beyond-line-of-sight', 'MEA, APAC', 'Medium', '2-4 years'],
      ],
    },
    {
      type: 'paragraphs' as const,
      id: 'drivers-restraints',
      title: 'Drivers & Restraints',
      paragraphs: [
        'Drivers: persistent ISR, network-centric warfare, and secure communication needs boost adoption of digital solutions.',
        'Restraints: budget cycles, spectrum constraints, and integration complexity can delay deployments.',
      ],
    },
    {
      type: 'paragraphs' as const,
      id: 'segment-analysis',
      title: 'Segment Analysis',
      paragraphs: [
        'By Platform: land, air, naval, space, and cyber segments exhibit varied modernization priorities.',
        'By Geography: North America leads with extensive upgrades; Asia-Pacific sees the fastest growth from capability expansion.',
      ],
    },
  ],
};

export const reportsIndex: Record<string, typeof digitalBattlefield> = {
  [digitalBattlefield.slug]: digitalBattlefield,
};
