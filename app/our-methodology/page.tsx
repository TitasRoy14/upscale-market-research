import { TopHeader } from "@/components/top-header"
import { MainHeader } from "@/components/main-header"
import { SiteFooter } from "@/components/site-footer"
import {
  Database, FileSearch, Users, BookOpen, Landmark,
  BarChart3, Shield, CheckCircle2,
} from "lucide-react"

export default function MethodologyPage() {
  return (
    <main className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #AAC8E0 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="container mx-auto max-w-4xl px-4 text-center relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Our <span className="text-gradient-mi">Methodology</span>
          </h1>
          <p className="text-lg md:text-xl text-[#AAC8E0]/65 leading-relaxed max-w-3xl mx-auto">
            A snapshot of our well-established and proven approach to information collection, analysis, development, and validation.
          </p>
        </div>
      </section>

      {/* Methodology Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto max-w-4xl px-4">
          {/* Intro paragraph */}
          <div className="border-l-4 border-[#2C8EBF] pl-6 mb-12">
            <p className="text-[#28305F]/60 text-base md:text-lg leading-relaxed">
              At Gauge Market Research, the foundation of every insight we deliver rests on the integrity of the data behind it. Information procurement is the most critical phase of the research lifecycle — without high-quality, multi-source data, even sophisticated analysis risks producing misleading conclusions. Our methodology is built around a disciplined, multi-channel framework designed to ensure accuracy, timeliness, and analytical depth at every stage.
            </p>
          </div>

          {/* Process steps */}
          <div className="space-y-5">
            {[
              {
                icon: Database,
                title: "Premium Database Access",
                description: "We maintain subscriptions to leading commercial databases — including Hoover's, Factiva, and industry-specific repositories — to source verified company financials, market intelligence, white papers, and subject-matter expert journals. These form the quantitative backbone of every study.",
              },
              {
                icon: Shield,
                title: "Proprietary Internal Database",
                description: "Gauge Market Research operates a continuously updated proprietary database, built from years of ongoing monitoring, archived research, and internal benchmarking. This gives our analysts access to historical data points and trend lines unavailable through any third-party platform.",
              },
              {
                icon: Users,
                title: "Primary Research & Expert Interviews",
                description: "We conduct structured primary research through industry expert questionnaires and one-on-one interviews with senior decision-makers, technical specialists, and supply chain participants. These conversations validate secondary findings and surface forward-looking signals that quantitative data alone cannot capture.",
              },
              {
                icon: BookOpen,
                title: "Credible Secondary Sources",
                description: "Our secondary research draws from globally recognised institutions — WHO, the World Bank, NGOs, Key Opinion Leader (KoL) publications, regulatory filings, and government statistical agencies — ensuring every macro-level assumption is anchored to authoritative, peer-verifiable data.",
              },
              {
                icon: Landmark,
                title: "Third-Party & Institutional Analysis",
                description: "We integrate perspectives from investor analyst reports, broker research, academic publications, government policy statements, and wealth management publications. This triangulation adds a critical layer of cross-validation, reducing single-source dependency and strengthening forecast confidence.",
              },
              {
                icon: BarChart3,
                title: "Multi-Channel Triangulation",
                description: "Every data point passes through our multi-channel validation framework before it enters a deliverable. By cross-referencing primary interviews, premium databases, proprietary records, and institutional publications, we ensure that our clients receive intelligence they can act on with confidence — not estimates built on convenience.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex gap-5 p-6 rounded-2xl border border-[#D6E3EF]/50 bg-white hover:shadow-lg hover:border-[#2C8EBF]/20 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-xl flex items-center justify-center shadow-md shadow-[#2C8EBF]/15 group-hover:shadow-lg group-hover:shadow-[#2C8EBF]/25 transition-shadow duration-300">
                  <step.icon className="h-5 w-5 text-white" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-[#28305F] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#28305F]/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing CTA */}
          <div className="mt-14 bg-gradient-to-r from-[#28305F] to-[#1A2040] rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0]" />
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#2C8EBF]/10 rounded-full blur-3xl" />
            <div className="relative z-10 text-center space-y-4">
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <span className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/35 bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-1.5">
                  <CheckCircle2 className="h-3 w-3 text-[#2C8EBF]" /> ISO 27001
                </span>
                <span className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/35 bg-white/[0.04] border border-white/[0.06] rounded-lg px-3 py-1.5">
                  <Shield className="h-3 w-3 text-[#2C8EBF]" /> GDPR Compliant
                </span>
              </div>
              <p className="text-white text-lg font-semibold">
                Want to understand how our methodology applies to your market?
              </p>
              <p className="text-[#AAC8E0]/45 text-sm max-w-md mx-auto">
                Our research advisors can walk you through our process, data sources, and quality controls in a free consultation.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl transition-all duration-300 hover:scale-[1.03]"
              >
                Schedule a Methodology Walkthrough
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}