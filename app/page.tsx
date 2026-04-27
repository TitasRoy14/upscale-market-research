'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';
import { HeroSection } from '@/components/hero-section';
import { ReportsCategories } from '@/components/reports-categories';
import { StatisticsSection } from '@/components/statistics-section';
import { Footer } from '@/components/footer';
import { reportsCategories } from '@/data/reports-categories';
import MainHeaderSkeleton from '@/components/main-header-skeleton';
import { Badge } from '@/components/ui/badge';
import {
  Globe, TrendingUp, Layers, Database, Users, Target,
  Shield, RefreshCw, CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  const [visibleElements, setVisibleElements] = useState<Set<string>>(
    new Set()
  );
  const [counters, setCounters] = useState({
    reports: 0,
    geographies: 0,
    industries: 0,
    datasets: 0,
    clients: 0,
    analysts: 0,
  });

  const observerRef = useRef<IntersectionObserver | null>(null);
  const countersStarted = useRef(false);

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

  // Counter animation with smooth easing — runs once
  useEffect(() => {
    if (visibleElements.has('stats-section') && !countersStarted.current) {
      countersStarted.current = true;

      const targets: Record<string, number> = {
        reports: 7800,
        geographies: 31,
        industries: 14,
        datasets: 770000,
        clients: 2400,
        analysts: 120,
      };

      Object.entries(targets).forEach(([key, target]) => {
        const duration = 2200;
        const steps = 120;
        const stepTime = duration / steps;
        let step = 0;

        const timer = setInterval(() => {
          step++;
          const progress = 1 - Math.pow(1 - step / steps, 4);
          const current = Math.floor(target * progress);
          if (step >= steps) {
            setCounters((prev) => ({ ...prev, [key]: target }));
            clearInterval(timer);
          } else {
            setCounters((prev) => ({ ...prev, [key]: current }));
          }
        }, stepTime);
      });
    }
  }, [visibleElements]);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Top accent line */}
      <div className="h-[3px] bg-gradient-to-r from-[#2C8EBF] via-[#1BA5D0] to-[#FF6B35]" />

      <TopHeader />
      <Suspense fallback={<MainHeaderSkeleton />}>
        <MainHeader />
      </Suspense>
      <HeroSection visibleElements={visibleElements} />
        <ReportsCategories
        visibleElements={visibleElements}
        reportsCategories={reportsCategories}
      />

      {/* ═══════════════════════════════════════════════════════
          INTELLIGENCE AT SCALE (replaces old trending card area)
      ═══════════════════════════════════════════════════════ */}
      <section className="relative bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-16 md:py-24 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/15 to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Header */}
          <div
            id="scale-header"
            data-animate
            className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
              visibleElements.has('scale-header')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
          >
            <Badge className="bg-white/[0.06] text-[#AAC8E0] border border-white/10 px-4 py-1.5 rounded-full font-medium text-sm mb-5 inline-flex items-center backdrop-blur-sm">
              <Globe className="h-3.5 w-3.5 mr-2 text-[#1BA5D0]" />
              Our Reach
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Intelligence at{' '}
              <span className="text-gradient-mi">Scale</span>
            </h2>
          </div>

          {/* 6 Stat Cards */}
          <div
            id="scale-stats"
            data-animate
            className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10 transition-all duration-1000 delay-200 ${
              visibleElements.has('scale-stats')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
          >
            {[
              { icon: TrendingUp, value: '7,800+', label: 'Research Reports', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
              { icon: Globe, value: '31', label: 'Geographies', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
              { icon: Layers, value: '14', label: 'Industries', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
              { icon: Database, value: '770,000+', label: 'Data Points', color: 'text-[#FF6B35]', bg: 'bg-[#FF6B35]/10' },
              { icon: Users, value: '2,400+', label: 'Enterprise Clients', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
              { icon: Target, value: '120', label: 'Research Analysts', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5 text-center hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-400 group"
              >
                <div
                  className={`${stat.bg} p-2 rounded-xl w-fit mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-0.5">
                  {stat.value}
                </div>
                <div className="text-xs text-[#AAC8E0]/45 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom pills */}
          <div
            id="scale-pills"
            data-animate
            className={`flex items-center justify-center gap-4 md:gap-8 flex-wrap transition-all duration-1000 delay-300 ${
              visibleElements.has('scale-pills')
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            }`}
          >
            {['Primary Research', 'Peer-Reviewed', 'Quarterly Updates', '98% Accuracy'].map(
              (pill) => (
                <span
                  key={pill}
                  className="flex items-center gap-1.5 text-xs text-[#AAC8E0]/40 font-medium"
                >
                  <span className="w-1.5 h-1.5 bg-[#2C8EBF] rounded-full" />
                  {pill}
                </span>
              )
            )}
          </div>
        </div>
      </section>

 

      {/* ═══ EXISTING COMPONENTS (unchanged) ═══ */}

    
      <StatisticsSection
        visibleElements={visibleElements}
        counters={counters}
      />
      <Footer visibleElements={visibleElements} />
    </div>
  );
}


// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import {
//   Search,
//   ArrowRight,
//   TrendingUp,
//   Globe,
//   Building2,
//   Database,
//   Users,
//   Microscope,
//   Shield,
//   Award,
//   CheckCircle2,
//   Star,
//   Quote,
//   ChevronRight,
//   Mail,
//   Phone,
//   MapPin,
//   BarChart3,
//   PieChart,
//   Cpu,
//   Heart,
//   Zap,
//   Leaf,
//   Landmark,
//   ShoppingCart,
//   Plane,
//   Factory,
//   GraduationCap,
//   Smartphone,
//   Clock,
//   FileText,
//   Play,
//   Target,
//   Sparkles,
//   ExternalLink,
//   Menu,
//   X,
// } from 'lucide-react';
// import Link from 'next/link';

// // ─── COUNTER HOOK ───
// function useCounterAnimation(target: number, isVisible: boolean, duration = 2000) {
//   const [value, setValue] = useState(0);
//   const started = useRef(false);

//   useEffect(() => {
//     if (!isVisible || started.current) return;
//     started.current = true;
//     const steps = 100;
//     const stepTime = duration / steps;
//     let step = 0;
//     const timer = setInterval(() => {
//       step++;
//       const progress = 1 - Math.pow(1 - step / steps, 4);
//       if (step >= steps) {
//         setValue(target);
//         clearInterval(timer);
//       } else {
//         setValue(Math.floor(target * progress));
//       }
//     }, stepTime);
//     return () => clearInterval(timer);
//   }, [isVisible, target, duration]);

//   return value;
// }

// // ─── DATA ───
// const industries = [
//   { name: 'Technology & IT', icon: Cpu, reports: 1240, growth: '+18%' },
//   { name: 'Healthcare & Pharma', icon: Heart, reports: 980, growth: '+22%' },
//   { name: 'Energy & Utilities', icon: Zap, reports: 720, growth: '+15%' },
//   { name: 'Financial Services', icon: Landmark, reports: 860, growth: '+12%' },
//   { name: 'Consumer Goods', icon: ShoppingCart, reports: 640, growth: '+9%' },
//   { name: 'Aerospace & Defense', icon: Plane, reports: 510, growth: '+14%' },
//   { name: 'Manufacturing', icon: Factory, reports: 890, growth: '+11%' },
//   { name: 'Sustainability', icon: Leaf, reports: 380, growth: '+32%' },
// ];

// const featuredReports = [
//   {
//     title: 'Global Artificial Intelligence Market',
//     category: 'Technology',
//     size: '$298.2B',
//     cagr: '36.8%',
//     period: '2024–2030',
//     hot: true,
//   },
//   {
//     title: 'Electric Vehicle Battery Market',
//     category: 'Automotive',
//     size: '$84.7B',
//     cagr: '24.5%',
//     period: '2024–2030',
//     hot: true,
//   },
//   {
//     title: 'Digital Health & Telemedicine',
//     category: 'Healthcare',
//     size: '$456.9B',
//     cagr: '18.2%',
//     period: '2024–2030',
//     hot: false,
//   },
//   {
//     title: 'Carbon Capture & Storage',
//     category: 'Energy',
//     size: '$7.1B',
//     cagr: '19.6%',
//     period: '2024–2030',
//     hot: false,
//   },
// ];

// const testimonials = [
//   {
//     name: 'Sarah Chen',
//     title: 'VP of Strategy',
//     company: 'Fortune 500 Pharma',
//     avatar: 'SC',
//     text: 'Their healthcare intelligence directly shaped our $200M APAC expansion. We avoided two underperforming markets and doubled down where the data pointed. Immediate ROI.',
//     metric: '$200M',
//     metricLabel: 'Expansion guided',
//   },
//   {
//     name: 'Marcus Weber',
//     title: 'Chief Data Officer',
//     company: 'Global Automotive Group',
//     avatar: 'MW',
//     text: 'We evaluated six research providers. Their EV market data was leagues ahead — granular, timely, backed by primary research. Our board now treats their quarterly reports as essential reading.',
//     metric: '6x',
//     metricLabel: 'More accurate forecasts',
//   },
//   {
//     name: 'Priya Kapoor',
//     title: 'Director, Corp Dev',
//     company: 'Leading Fintech Unicorn',
//     avatar: 'PK',
//     text: 'Their custom research on embedded finance helped us identify an $8B underserved segment before competitors noticed. The analyst team\'s responsiveness alone justified the investment.',
//     metric: '$8B',
//     metricLabel: 'Opportunity identified',
//   },
// ];

// const insights = [
//   {
//     title: 'NVIDIA Hits $4T — Is Your Business Ready for the AI Power Shift?',
//     author: 'Oliver Guirdham',
//     role: 'CEO',
//     readTime: '5 min',
//     date: 'Mar 2026',
//     tag: 'AI & Compute',
//   },
//   {
//     title: 'Trade Tariffs 2026: What Every Supply Chain Leader Needs to Know',
//     author: 'Elena Rodriguez',
//     role: 'Chief Economist',
//     readTime: '7 min',
//     date: 'Mar 2026',
//     tag: 'Macro Trends',
//   },
//   {
//     title: 'The $2.1T Opportunity in Sustainable Energy Markets',
//     author: 'James Okonkwo',
//     role: 'Research Director',
//     readTime: '6 min',
//     date: 'Feb 2026',
//     tag: 'Sustainability',
//   },
// ];

// // ─── MAIN PAGE ───
// export default function HomePage() {
//   const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [activeTestimonial, setActiveTestimonial] = useState(0);
//   const observerRef = useRef<IntersectionObserver | null>(null);

//   useEffect(() => {
//     observerRef.current = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisibleSections((prev) => new Set([...prev, entry.target.id]));
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );
//     document.querySelectorAll('[data-observe]').forEach((el) => observerRef.current?.observe(el));
//     return () => observerRef.current?.disconnect();
//   }, []);

//   // Auto-rotate testimonials
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 6000);
//     return () => clearInterval(timer);
//   }, []);

//   const isVisible = (id: string) => visibleSections.has(id);

//   // Counter values
//   const statsVisible = isVisible('stats');
//   const reportCount = useCounterAnimation(7800, statsVisible);
//   const geoCount = useCounterAnimation(31, statsVisible);
//   const industryCount = useCounterAnimation(14, statsVisible);
//   const clientCount = useCounterAnimation(2400, statsVisible);
//   const analystCount = useCounterAnimation(120, statsVisible);
//   const datasetCount = useCounterAnimation(770000, statsVisible);

//   return (
//     <div className="min-h-screen bg-white overflow-x-hidden">
//       {/* ════════ TOP ACCENT BAR ════════ */}
//       <div className="h-[3px] bg-gradient-to-r from-[#2C8EBF] via-[#1BA5D0] to-[#FF6B35]" />

//       {/* ════════ HEADER / NAV ════════ */}
//       <header className="bg-white border-b border-[#D6E3EF]/60 sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2.5">
//             <div className="w-9 h-9 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-xl flex items-center justify-center">
//               <BarChart3 className="h-5 w-5 text-white" />
//             </div>
//             <div>
//               <span className="text-lg font-bold text-[#28305F] tracking-tight">Gauge</span>
//               <span className="text-lg font-bold text-[#2C8EBF] tracking-tight ml-1">MR</span>
//             </div>
//           </Link>

//           <nav className="hidden lg:flex items-center gap-8">
//             {['Industries', 'Reports', 'Solutions', 'Insights', 'About'].map((item) => (
//               <Link
//                 key={item}
//                 href="#"
//                 className="text-sm font-medium text-[#28305F]/65 hover:text-[#2C8EBF] transition-colors duration-200"
//               >
//                 {item}
//               </Link>
//             ))}
//           </nav>

//           <div className="flex items-center gap-3">
//             <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm text-[#28305F]/50 bg-[#F4F7FB] rounded-xl border border-[#D6E3EF]/60 hover:border-[#2C8EBF]/30 transition-colors duration-200">
//               <Search className="h-3.5 w-3.5" />
//               <span>Search reports...</span>
//               <kbd className="ml-4 text-[10px] bg-white px-1.5 py-0.5 rounded border border-[#D6E3EF]/80">⌘K</kbd>
//             </button>
//             <Link
//               href="#"
//               className="hidden sm:inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] text-white text-sm font-semibold rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
//             >
//               Talk to Analyst
//             </Link>
//             <button
//               className="lg:hidden p-2 text-[#28305F]/60"
//               onClick={() => setMobileMenu(!mobileMenu)}
//             >
//               {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile nav */}
//         {mobileMenu && (
//           <div className="lg:hidden border-t border-[#D6E3EF]/40 bg-white px-4 py-4 space-y-3">
//             {['Industries', 'Reports', 'Solutions', 'Insights', 'About'].map((item) => (
//               <Link key={item} href="#" className="block text-sm font-medium text-[#28305F]/65 py-2">
//                 {item}
//               </Link>
//             ))}
//             <Link
//               href="#"
//               className="block text-center px-5 py-2.5 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] text-white text-sm font-semibold rounded-xl"
//             >
//               Talk to Analyst
//             </Link>
//           </div>
//         )}
//       </header>

//       {/* ════════ HERO ════════ */}
//       <section className="relative py-20 md:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F]" />
//         <div className="absolute top-16 left-16 w-[500px] h-[500px] bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
//         <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
//         <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #AAC8E0 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

//         <div className="max-w-7xl mx-auto px-4 relative z-10">
//           <div className="grid lg:grid-cols-5 gap-12 items-center">
//             {/* Left — 3 cols */}
//             <div className="lg:col-span-3 space-y-8">
//               <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.06] border border-white/10 rounded-full text-sm text-[#AAC8E0] backdrop-blur-sm">
//                 <Shield className="h-4 w-4 text-[#1BA5D0]" />
//                 Trusted by 2,400+ enterprises worldwide
//               </div>

//               <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.1] tracking-tight">
//                 Market Intelligence
//                 <br />
//                 That Moves{' '}
//                 <span className="relative">
//                   <span className="text-gradient-mi">Boardrooms</span>
//                   <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 280 8" fill="none">
//                     <path d="M2 6C60 1 140 1 278 6" stroke="#2C8EBF" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
//                   </svg>
//                 </span>
//               </h1>

//               <p className="text-lg text-[#AAC8E0]/60 leading-relaxed max-w-xl">
//                 7,800+ research reports. 14 industries. 31 geographies. One platform built
//                 for leaders who need answers — not guesses.
//               </p>

//               {/* Search */}
//               <div className="flex flex-col sm:flex-row max-w-lg gap-2">
//                 <div className="relative flex-1">
//                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-[#AAC8E0]/40" />
//                   <input
//                     placeholder="Search markets, industries, companies..."
//                     className="w-full h-13 pl-11 pr-4 rounded-xl sm:rounded-l-2xl sm:rounded-r-none bg-white/[0.08] border border-white/[0.12] text-white placeholder:text-[#AAC8E0]/35 focus:outline-none focus:border-[#2C8EBF]/50 backdrop-blur-sm transition-colors duration-300 text-sm"
//                   />
//                 </div>
//                 <button className="h-13 px-7 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] text-white font-semibold rounded-xl sm:rounded-r-2xl sm:rounded-l-none shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 text-sm flex items-center justify-center gap-2">
//                   <Search className="h-4 w-4" />
//                   Search
//                 </button>
//               </div>

//               {/* Quick tags */}
//               <div className="flex items-center gap-2.5 flex-wrap text-xs">
//                 <span className="text-[#AAC8E0]/35">Trending:</span>
//                 {['AI Market', 'EV Battery', 'Digital Health', 'Carbon Capture'].map((tag) => (
//                   <span
//                     key={tag}
//                     className="px-3 py-1.5 border border-white/[0.08] rounded-full text-[#AAC8E0]/50 hover:text-white hover:border-[#2C8EBF]/40 hover:bg-white/[0.04] cursor-pointer transition-all duration-300"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {/* Right — 2 cols: Featured report card */}
//             <div className="lg:col-span-2 hidden lg:block">
//               <div className="bg-white/[0.05] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-7 relative overflow-hidden">
//                 <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#2C8EBF]/10 rounded-full blur-3xl" />

//                 <div className="relative z-10 space-y-5">
//                   <div className="flex items-center gap-2">
//                     <span className="text-xs font-semibold text-[#FF6B35] bg-[#FF6B35]/10 px-2.5 py-1 rounded-full border border-[#FF6B35]/20">
//                       🔥 Most Viewed
//                     </span>
//                   </div>

//                   <div>
//                     <p className="text-xs text-[#AAC8E0]/40 uppercase tracking-wider font-medium mb-1">Featured Report</p>
//                     <h3 className="text-xl font-bold text-white leading-tight">
//                       Global Artificial Intelligence Market Forecast 2024–2030
//                     </h3>
//                   </div>

//                   {/* Mini data grid */}
//                   <div className="grid grid-cols-2 gap-3">
//                     <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3.5 text-center">
//                       <div className="text-xl font-bold text-white">$298B</div>
//                       <div className="text-[10px] text-[#AAC8E0]/40 mt-0.5">Market Size</div>
//                     </div>
//                     <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3.5 text-center">
//                       <div className="text-xl font-bold text-[#4ADE80]">36.8%</div>
//                       <div className="text-[10px] text-[#AAC8E0]/40 mt-0.5">CAGR</div>
//                     </div>
//                   </div>

//                   {/* Mini chart bars */}
//                   <div className="flex items-end gap-[3px] h-12">
//                     {[28, 38, 34, 48, 44, 58, 52, 68, 62, 78, 72, 90, 85, 100].map((h, i) => (
//                       <div
//                         key={i}
//                         className="flex-1 rounded-sm bg-gradient-to-t from-[#2C8EBF] to-[#1BA5D0] opacity-50 hover:opacity-90 transition-opacity duration-200"
//                         style={{ height: `${h}%` }}
//                       />
//                     ))}
//                   </div>

//                   <button className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
//                     View Full Report
//                     <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Wave */}
//         <div className="absolute bottom-0 left-0 right-0">
//           <svg viewBox="0 0 1440 60" fill="none" className="w-full">
//             <path d="M0 30L60 27C120 24 240 18 360 21C480 24 600 36 720 39C840 42 960 36 1080 30C1200 24 1320 18 1380 15L1440 12V60H0Z" fill="white" />
//           </svg>
//         </div>
//       </section>

//       {/* ════════ METHODOLOGY STRIP ════════ */}
//       <section className="bg-[#F4F7FB] border-b border-[#D6E3EF]/40 py-4">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap text-xs text-[#28305F]/40 font-medium">
//             {[
//               { icon: '🔬', label: 'Primary Research' },
//               { icon: '📊', label: 'Quantitative Modeling' },
//               { icon: '🎯', label: 'Expert Validation' },
//               { icon: '🌐', label: 'Global Coverage' },
//               { icon: '🔒', label: 'NDA Protected' },
//             ].map((item, i) => (
//               <span key={i} className="flex items-center gap-1.5 whitespace-nowrap">
//                 <span>{item.icon}</span> {item.label}
//               </span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ STATISTICS ════════ */}
//       <section id="stats" data-observe className="py-14 md:py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5 transition-all duration-1000 ${isVisible('stats') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             {[
//               { icon: TrendingUp, value: reportCount.toLocaleString(), suffix: '+', label: 'Reports', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
//               { icon: Globe, value: geoCount.toString(), suffix: '+', label: 'Geographies', color: 'text-[#28305F]', bg: 'bg-[#28305F]/10' },
//               { icon: Building2, value: industryCount.toString(), suffix: '', label: 'Industries', color: 'text-[#1BA5D0]', bg: 'bg-[#1BA5D0]/10' },
//               { icon: Database, value: datasetCount.toLocaleString(), suffix: '+', label: 'Data Points', color: 'text-[#FF6B35]', bg: 'bg-[#FF6B35]/10' },
//               { icon: Users, value: clientCount.toLocaleString(), suffix: '+', label: 'Clients', color: 'text-[#2C8EBF]', bg: 'bg-[#2C8EBF]/10' },
//               { icon: Microscope, value: analystCount.toString(), suffix: '+', label: 'Analysts', color: 'text-[#28305F]', bg: 'bg-[#28305F]/10' },
//             ].map((stat, i) => (
//               <div
//                 key={i}
//                 className="text-center p-4 md:p-5 rounded-2xl bg-[#F4F7FB]/70 border border-[#D6E3EF]/40 hover:border-[#2C8EBF]/20 hover:shadow-md transition-all duration-300 group"
//                 style={{ transitionDelay: `${i * 80}ms` }}
//               >
//                 <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
//                   <stat.icon className="h-4.5 w-4.5" />
//                 </div>
//                 <div className="text-xl md:text-2xl font-bold text-[#28305F] tracking-tight">
//                   {stat.value}<span className={`text-sm ${stat.color}`}>{stat.suffix}</span>
//                 </div>
//                 <div className="text-[11px] text-[#28305F]/35 font-medium mt-1">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ INDUSTRIES ════════ */}
//       <section id="industries" data-observe className="py-16 md:py-24 bg-[#F4F7FB]">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible('industries') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C8EBF] bg-[#2C8EBF]/8 px-3.5 py-1.5 rounded-full border border-[#2C8EBF]/15 mb-5">
//               <PieChart className="h-3.5 w-3.5" /> Industry Coverage
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold text-[#28305F] tracking-tight mb-4">
//               Research Across <span className="text-gradient-mi">Every Sector</span>
//             </h2>
//             <p className="text-[#28305F]/45 text-base md:text-lg max-w-2xl mx-auto">
//               Each vertical is powered by dedicated analysts with deep domain expertise and direct industry access
//             </p>
//           </div>

//           <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-1000 delay-200 ${isVisible('industries') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             {industries.map((industry, i) => (
//               <div
//                 key={i}
//                 className="group bg-white border border-[#D6E3EF]/50 rounded-2xl p-5 hover:shadow-lg hover:shadow-[#2C8EBF]/[0.06] hover:-translate-y-1 hover:border-[#2C8EBF]/25 transition-all duration-400 cursor-pointer relative overflow-hidden"
//                 style={{ transitionDelay: `${i * 60}ms` }}
//               >
//                 <div className="h-0.5 absolute top-0 left-0 right-0 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

//                 <div className="flex items-start justify-between mb-4">
//                   <div className="p-2.5 bg-[#F4F7FB] rounded-xl group-hover:bg-[#2C8EBF]/10 transition-colors duration-300">
//                     <industry.icon className="h-5 w-5 text-[#28305F]/40 group-hover:text-[#2C8EBF] transition-colors duration-300" />
//                   </div>
//                   <span className="text-[10px] font-bold text-[#4ADE80] bg-[#4ADE80]/8 px-2 py-1 rounded-full">
//                     {industry.growth}
//                   </span>
//                 </div>

//                 <h3 className="font-bold text-[#28305F] text-sm mb-1 group-hover:text-[#2C8EBF] transition-colors duration-300">
//                   {industry.name}
//                 </h3>
//                 <p className="text-xs text-[#28305F]/35">{industry.reports} reports available</p>

//                 <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-[#28305F]/30 group-hover:text-[#2C8EBF] transition-colors duration-300">
//                   Explore <ChevronRight className="h-3 w-3" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ FEATURED REPORTS ════════ */}
//       <section id="reports" data-observe className="py-16 md:py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4 transition-all duration-1000 ${isVisible('reports') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             <div>
//               <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B35] bg-[#FF6B35]/8 px-3.5 py-1.5 rounded-full border border-[#FF6B35]/15 mb-5">
//                 <Sparkles className="h-3.5 w-3.5" /> Latest Research
//               </span>
//               <h2 className="text-3xl md:text-4xl font-bold text-[#28305F] tracking-tight">
//                 Featured <span className="text-gradient-mi">Reports</span>
//               </h2>
//             </div>
//             <Link href="#" className="text-sm font-semibold text-[#2C8EBF] hover:text-[#2478A3] flex items-center gap-1.5 group transition-colors duration-200">
//               View all reports <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>

//           <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-1000 delay-200 ${isVisible('reports') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             {featuredReports.map((report, i) => (
//               <div
//                 key={i}
//                 className="group bg-[#F4F7FB]/50 border border-[#D6E3EF]/50 rounded-2xl p-5 hover:bg-white hover:shadow-lg hover:shadow-[#28305F]/[0.04] hover:-translate-y-1 hover:border-[#2C8EBF]/20 transition-all duration-400 cursor-pointer relative overflow-hidden"
//                 style={{ transitionDelay: `${i * 80}ms` }}
//               >
//                 {report.hot && (
//                   <div className="absolute top-3 right-3 text-[10px] font-bold text-[#FF6B35] bg-[#FF6B35]/8 px-2 py-0.5 rounded-full border border-[#FF6B35]/15">
//                     HOT
//                   </div>
//                 )}

//                 <span className="text-[10px] font-semibold text-[#2C8EBF] bg-[#2C8EBF]/8 px-2.5 py-1 rounded-full">
//                   {report.category}
//                 </span>

//                 <h3 className="font-bold text-[#28305F] text-sm leading-snug mt-3 mb-4 group-hover:text-[#2C8EBF] transition-colors duration-300 min-h-[2.5rem]">
//                   {report.title}
//                 </h3>

//                 <div className="grid grid-cols-2 gap-2 mb-4">
//                   <div className="bg-white border border-[#D6E3EF]/40 rounded-lg p-2.5 text-center">
//                     <div className="text-base font-bold text-[#28305F]">{report.size}</div>
//                     <div className="text-[9px] text-[#28305F]/30">Market Size</div>
//                   </div>
//                   <div className="bg-white border border-[#D6E3EF]/40 rounded-lg p-2.5 text-center">
//                     <div className="text-base font-bold text-[#4ADE80]">{report.cagr}</div>
//                     <div className="text-[9px] text-[#28305F]/30">CAGR</div>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <span className="text-[10px] text-[#28305F]/30">{report.period}</span>
//                   <span className="text-xs font-semibold text-[#28305F]/30 group-hover:text-[#2C8EBF] flex items-center gap-1 transition-colors duration-300">
//                     Details <ChevronRight className="h-3 w-3" />
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ TESTIMONIALS ════════ */}
//       <section id="testimonials" data-observe className="py-16 md:py-24 bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] relative overflow-hidden">
//         <div className="absolute top-16 left-16 w-80 h-80 bg-[#2C8EBF]/[0.05] rounded-full blur-3xl" />
//         <div className="absolute bottom-16 right-16 w-64 h-64 bg-[#1BA5D0]/[0.03] rounded-full blur-3xl" />

//         <div className="max-w-7xl mx-auto px-4 relative z-10">
//           <div className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${isVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#AAC8E0] bg-white/[0.06] px-3.5 py-1.5 rounded-full border border-white/10 mb-5 backdrop-blur-sm">
//               <Quote className="h-3.5 w-3.5 text-[#1BA5D0]" /> Client Stories
//             </span>
//             <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
//               Measured in <span className="text-gradient-mi">Real Outcomes</span>
//             </h2>
//             <p className="text-[#AAC8E0]/40 text-base max-w-xl mx-auto">
//               Leaders share how our intelligence translated into concrete business results
//             </p>
//           </div>

//           <div className={`grid md:grid-cols-3 gap-5 transition-all duration-1000 delay-200 ${isVisible('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             {testimonials.map((t, i) => (
//               <div
//                 key={i}
//                 className={`bg-white/[0.04] backdrop-blur-sm border rounded-2xl p-6 md:p-7 transition-all duration-500 cursor-pointer flex flex-col ${
//                   activeTestimonial === i
//                     ? 'border-[#2C8EBF]/30 bg-white/[0.07]'
//                     : 'border-white/[0.06] hover:bg-white/[0.06]'
//                 }`}
//                 onClick={() => setActiveTestimonial(i)}
//               >
//                 {/* Stars */}
//                 <div className="flex gap-0.5 mb-4">
//                   {[...Array(5)].map((_, j) => (
//                     <Star key={j} className="h-3.5 w-3.5 fill-[#FFB800] text-[#FFB800]" />
//                   ))}
//                 </div>

//                 {/* Quote */}
//                 <p className="text-sm text-[#AAC8E0]/60 leading-relaxed flex-grow mb-5">
//                   &ldquo;{t.text}&rdquo;
//                 </p>

//                 {/* Metric */}
//                 <div className="bg-[#2C8EBF]/8 border border-[#2C8EBF]/12 rounded-xl p-3.5 mb-5">
//                   <div className="text-2xl font-bold text-[#1BA5D0]">{t.metric}</div>
//                   <div className="text-[10px] text-[#AAC8E0]/40">{t.metricLabel}</div>
//                 </div>

//                 {/* Author */}
//                 <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
//                   <div className="w-10 h-10 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-[#2C8EBF]/20">
//                     {t.avatar}
//                   </div>
//                   <div>
//                     <div className="text-sm font-semibold text-white">{t.name}</div>
//                     <div className="text-[11px] text-[#AAC8E0]/35">{t.title}, {t.company}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ INSIGHTS ════════ */}
//       <section id="insights" data-observe className="py-16 md:py-24 bg-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4 transition-all duration-1000 ${isVisible('insights') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             <div>
//               <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28305F] bg-[#28305F]/5 px-3.5 py-1.5 rounded-full border border-[#28305F]/10 mb-5">
//                 <FileText className="h-3.5 w-3.5 text-[#2C8EBF]" /> Expert Analysis
//               </span>
//               <h2 className="text-3xl md:text-4xl font-bold text-[#28305F] tracking-tight">
//                 Latest <span className="text-gradient-mi">Insights</span>
//               </h2>
//             </div>
//             <Link href="#" className="text-sm font-semibold text-[#2C8EBF] hover:text-[#2478A3] flex items-center gap-1.5 group transition-colors duration-200">
//               All insights <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>

//           <div className={`grid md:grid-cols-3 gap-5 transition-all duration-1000 delay-200 ${isVisible('insights') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
//             {insights.map((post, i) => (
//               <article
//                 key={i}
//                 className="group border border-[#D6E3EF]/50 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-[#28305F]/[0.04] hover:-translate-y-1 hover:border-[#2C8EBF]/20 transition-all duration-400 cursor-pointer"
//                 style={{ transitionDelay: `${i * 80}ms` }}
//               >
//                 {/* Colored top bar */}
//                 <div className="h-32 bg-gradient-to-br from-[#28305F] to-[#1A2040] relative flex items-center justify-center">
//                   <div className="absolute inset-0 bg-[#2C8EBF]/5" />
//                   <span className="relative z-10 text-xs font-semibold text-[#AAC8E0]/60 bg-white/[0.08] px-3 py-1 rounded-full border border-white/10">
//                     {post.tag}
//                   </span>
//                 </div>

//                 <div className="p-5">
//                   <h3 className="font-bold text-[#28305F] text-base leading-snug mb-4 group-hover:text-[#2C8EBF] transition-colors duration-300">
//                     {post.title}
//                   </h3>

//                   <div className="flex items-center justify-between text-xs text-[#28305F]/35">
//                     <div className="flex items-center gap-2">
//                       <div className="w-6 h-6 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-full flex items-center justify-center text-white text-[9px] font-bold">
//                         {post.author.split(' ').map((n) => n[0]).join('')}
//                       </div>
//                       <span>{post.author}</span>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
//                       <span>{post.date}</span>
//                     </div>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ════════ CTA BAND ════════ */}
//       <section className="py-16 md:py-20 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] relative overflow-hidden">
//         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
//         <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
//           <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">
//             Ready to Make Data-Driven Decisions?
//           </h2>
//           <p className="text-white/60 text-base md:text-lg mb-8 max-w-xl mx-auto">
//             Speak with our research advisors to find the intelligence solution that fits your goals
//           </p>
//           <div className="flex flex-col sm:flex-row gap-3 justify-center">
//             <button className="px-8 py-3.5 bg-white text-[#28305F] font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 text-sm flex items-center justify-center gap-2">
//               Schedule a Consultation <ArrowRight className="h-4 w-4" />
//             </button>
//             <button className="px-8 py-3.5 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 text-sm">
//               Download Sample Report
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* ════════ FOOTER ════════ */}
//       <footer className="bg-[#141829] text-white py-16 md:py-20 relative overflow-hidden">
//         <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/15 to-transparent" />
//         <div className="absolute top-10 right-10 w-72 h-72 bg-[#2C8EBF]/[0.03] rounded-full blur-3xl" />

//         <div className="max-w-7xl mx-auto px-4 relative z-10">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12">
//             {/* Brand — 4 cols */}
//             <div className="lg:col-span-4 space-y-5">
//               <div className="flex items-center gap-2.5">
//                 <div className="w-9 h-9 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-xl flex items-center justify-center">
//                   <BarChart3 className="h-5 w-5 text-white" />
//                 </div>
//                 <div>
//                   <span className="text-lg font-bold text-white tracking-tight">Gauge</span>
//                   <span className="text-lg font-bold text-[#2C8EBF] tracking-tight ml-1">Market Research</span>
//                 </div>
//               </div>
//               <p className="text-sm text-[#AAC8E0]/35 leading-relaxed max-w-xs">
//                 Premium market intelligence powering strategic decisions for 2,400+ enterprises across 31 geographies.
//               </p>
//               <div className="flex items-center gap-2.5">
//                 <span className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/25 bg-white/[0.03] border border-white/[0.05] rounded-lg px-2.5 py-1.5">
//                   <Shield className="h-3 w-3 text-[#2C8EBF]" /> ISO 27001
//                 </span>
//                 <span className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/25 bg-white/[0.03] border border-white/[0.05] rounded-lg px-2.5 py-1.5">
//                   <CheckCircle2 className="h-3 w-3 text-[#2C8EBF]" /> GDPR
//                 </span>
//               </div>
//             </div>

//             {/* Links — 2 cols each */}
//             <div className="lg:col-span-2 space-y-4">
//               <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Services</h4>
//               <ul className="space-y-2.5">
//                 {['Market Reports', 'Custom Research', 'Consulting', 'Data Analytics'].map((item) => (
//                   <li key={item}>
//                     <Link href="#" className="text-sm text-[#AAC8E0]/35 hover:text-[#2C8EBF] transition-colors duration-200">
//                       {item}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="lg:col-span-2 space-y-4">
//               <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Company</h4>
//               <ul className="space-y-2.5">
//                 {['About Us', 'Methodology', 'Careers', 'Press', 'Partners'].map((item) => (
//                   <li key={item}>
//                     <Link href="#" className="text-sm text-[#AAC8E0]/35 hover:text-[#2C8EBF] transition-colors duration-200">
//                       {item}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Contact + Newsletter — 4 cols */}
//             <div className="lg:col-span-4 space-y-5">
//               <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Get in Touch</h4>
//               <div className="space-y-3">
//                 {[
//                   { icon: Mail, text: 'info@gaugemarketresearch.org' },
//                   { icon: Phone, text: '+1 (555) 123-4567' },
//                   { icon: MapPin, text: 'London, UK · New York, USA' },
//                 ].map((item, i) => (
//                   <div key={i} className="flex items-center gap-2.5 text-sm text-[#AAC8E0]/35 group hover:text-[#AAC8E0]/60 transition-colors duration-200">
//                     <div className="p-1.5 bg-[#2C8EBF]/8 rounded-lg group-hover:bg-[#2C8EBF]/15 transition-colors duration-200">
//                       <item.icon className="h-3.5 w-3.5 text-[#2C8EBF]" />
//                     </div>
//                     <span className="break-all">{item.text}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* Newsletter */}
//               <div className="p-4 bg-white/[0.03] border border-white/[0.05] rounded-xl mt-4">
//                 <p className="text-xs font-semibold text-white mb-1">Weekly Market Brief</p>
//                 <p className="text-[10px] text-[#AAC8E0]/25 mb-3">Curated insights from our research team, every Monday</p>
//                 <div className="flex gap-2">
//                   <input
//                     type="email"
//                     placeholder="Your email"
//                     className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#AAC8E0]/20 focus:outline-none focus:border-[#2C8EBF]/40 transition-colors duration-200"
//                   />
//                   <button className="px-3.5 py-2 bg-[#2C8EBF] hover:bg-[#2478A3] rounded-lg transition-colors duration-200">
//                     <ArrowRight className="h-3.5 w-3.5 text-white" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Bottom bar */}
//           <div className="border-t border-white/[0.04] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-[11px] text-[#AAC8E0]/20">
//               © 2026 Gauge Market Research. All rights reserved.
//             </p>
//             <div className="flex gap-5 text-[11px] text-[#AAC8E0]/25">
//               {['Privacy', 'Terms', 'Cookies', 'Sitemap'].map((link) => (
//                 <Link key={link} href="#" className="hover:text-[#2C8EBF] transition-colors duration-200">
//                   {link}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }