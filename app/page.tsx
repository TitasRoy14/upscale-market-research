'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { HeroSection } from '@/components/hero-section';
import { ReportsCategories } from '@/components/reports-categories';
import { StatisticsSection } from '@/components/statistics-section';
import { Footer } from '@/components/footer';
import { ClientLogosSection } from '@/components/client-logos-section';
import { reportsCategories } from '@/data/reports-categories';
import MainHeaderSkeleton from '@/components/main-header-skeleton';

export default function HomePage() {
  const [visibleElements, setVisibleElements] = useState<Set<string>>(
    new Set()
  );
  const [counters, setCounters] = useState({
    reports: 0,
    geographies: 0,
    industries: 0,
    datasets: 0,
  });

  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for animations
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    if (visibleElements.has('stats-section')) {
      const targets = {
        reports: 7800,
        geographies: 31,
        industries: 14,
        datasets: 770000,
      };

      Object.entries(targets).forEach(([key, target]) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
        }, 20);
      });
    }
  }, [visibleElements]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <TopHeader />
      <Suspense fallback={<MainHeaderSkeleton />}>
        <MainHeader />
      </Suspense>
      <HeroSection visibleElements={visibleElements} />
      <ReportsCategories
        visibleElements={visibleElements}
        reportsCategories={reportsCategories}
      />
      <StatisticsSection
        visibleElements={visibleElements}
        counters={counters}
      />
      <ClientLogosSection visibleElements={visibleElements} />
      <Footer visibleElements={visibleElements} />
    </div>
  );
}
