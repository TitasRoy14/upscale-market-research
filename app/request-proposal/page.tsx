"use client"

import { useState } from "react"
import { TopHeader } from "@/components/top-header"
import { MainHeader } from "@/components/main-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  ArrowRight,
  Shield,
  Clock,
  Users,
  Target,
  CheckCircle2,
  BarChart3,
  Globe,
  Microscope,
  FileText,
  Phone,
  Star,
  Zap,
  TrendingUp,
  Building2,
  Award,
} from "lucide-react"
import Link from "next/link"

export default function RequestForProposalPage() {
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    try {
      await new Promise((r) => setTimeout(r, 600))
    } finally {
      setSubmitting(false)
    }
  }

  const inputClasses =
    "bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200 h-11"

  return (
    <main className="min-h-screen bg-[#F4F7FB]">
      <TopHeader />
      <MainHeader />

      {/* ════════ HERO ════════ */}
      <section className="relative bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-14 md:py-20 overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #AAC8E0 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-1 w-10 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] rounded-full" />
              <span className="text-xs font-semibold text-[#AAC8E0]/50 uppercase tracking-wider">
                Custom Research
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15] mb-4">
              Tell Us What You Need.{" "}
              <span className="text-gradient-mi">We'll Build It.</span>
            </h1>
            <p className="text-[#AAC8E0]/60 text-base md:text-lg leading-relaxed max-w-2xl">
              Share your research requirements and our analyst team will craft a
              tailored proposal within 48 hours — scoped to your markets,
              timelines, and budget.
            </p>

            {/* Trust row */}
            <div className="flex items-center gap-5 mt-8 flex-wrap">
              {[
                { icon: Clock, text: "48h Turnaround" },
                { icon: Shield, text: "NDA from Day One" },
                { icon: Users, text: "Dedicated Analyst" },
                { icon: Target, text: "Custom Scoping" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#AAC8E0]/40">
                  <item.icon className="h-3.5 w-3.5 text-[#2C8EBF]" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" className="w-full">
            <path d="M0 25L48 22C96 19 192 13 288 16C384 19 480 31 576 34C672 37 768 31 864 25C960 19 1056 13 1152 16C1248 19 1344 31 1392 37L1440 43V50H0Z" fill="#F4F7FB" />
          </svg>
        </div>
      </section>

      {/* ════════ FORM SECTION ════════ */}
      <section className="max-w-7xl mx-auto px-4 -mt-2 pb-16 md:pb-24">
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* ── LEFT: FORM (2 cols) ── */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-[#D6E3EF]/50 rounded-2xl shadow-sm p-6 md:p-8">
              {/* Form header */}
              <div className="flex items-center gap-3 mb-6 pb-5 border-b border-[#D6E3EF]/40">
                <div className="p-2.5 bg-[#2C8EBF]/8 rounded-xl">
                  <FileText className="h-5 w-5 text-[#2C8EBF]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#28305F] tracking-tight">
                    Request For Proposal
                  </h2>
                  <p className="text-xs text-[#28305F]/40">
                    All fields marked are required. We respond within 48 hours.
                  </p>
                </div>
              </div>

              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-[#28305F]/65 text-sm font-medium">
                      Full Name <span className="text-[#FF6B35]">*</span>
                    </Label>
                    <Input id="name" name="name" placeholder="Enter your full name" required className={inputClasses} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="company" className="text-[#28305F]/65 text-sm font-medium">
                      Company Name <span className="text-[#FF6B35]">*</span>
                    </Label>
                    <Input id="company" name="company" placeholder="Company Inc." required className={inputClasses} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-[#28305F]/65 text-sm font-medium">
                      Business Email <span className="text-[#FF6B35]">*</span>
                    </Label>
                    <Input id="email" name="email" type="email" placeholder="name@company.com" required className={inputClasses} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-[#28305F]/65 text-sm font-medium">
                      Phone Number
                    </Label>
                    <Input id="phone" name="phone" placeholder="+1 555 000 1234" className={inputClasses} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="industry" className="text-[#28305F]/65 text-sm font-medium">
                      Industry <span className="text-[#FF6B35]">*</span>
                    </Label>
                    <Select name="industry">
                      <SelectTrigger id="industry" className={inputClasses}>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-[#D6E3EF]/60 rounded-xl">
                        {["Healthcare", "Technology", "Manufacturing", "Consumer Goods", "Natural Resources", "Financial Services", "Automotive", "Energy"].map((item) => (
                          <SelectItem key={item} value={item.toLowerCase().replace(/ /g, "-")} className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="country" className="text-[#28305F]/65 text-sm font-medium">
                      Geography of Interest
                    </Label>
                    <Select name="country">
                      <SelectTrigger id="country" className={inputClasses}>
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-[#D6E3EF]/60 rounded-xl">
                        {["Global", "North America", "Europe", "Asia Pacific", "Middle East & Africa", "Latin America"].map((item) => (
                          <SelectItem key={item} value={item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")} className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <Label htmlFor="interest" className="text-[#28305F]/65 text-sm font-medium">
                      Research Topic
                    </Label>
                    <Input
                      id="interest"
                      name="interest"
                      placeholder="e.g., Market sizing for EV batteries in APAC"
                      className={inputClasses}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <Label htmlFor="requirements" className="text-[#28305F]/65 text-sm font-medium">
                      Project Details <span className="text-[#FF6B35]">*</span>
                    </Label>
                    <Textarea
                      id="requirements"
                      name="requirements"
                      rows={5}
                      required
                      placeholder="Describe your research scope, key questions, regions, segments, timeframe, and any specific deliverables..."
                      className={`${inputClasses} min-h-[130px] h-auto`}
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                  <div className="flex items-start gap-2">
                    <Checkbox id="agree" required className="border-[#D6E3EF] data-[state=checked]:bg-[#2C8EBF] data-[state=checked]:border-[#2C8EBF] mt-0.5" />
                    <Label htmlFor="agree" className="text-sm text-[#28305F]/45 leading-snug">
                      I agree to the{" "}
                      <Link href="#" className="text-[#2C8EBF] hover:text-[#2478A3] underline transition-colors duration-200">
                        Privacy Policy
                      </Link>{" "}
                      and consent to being contacted about this request.
                    </Label>
                  </div>
                  <div className="border border-[#D6E3EF]/50 rounded-xl px-4 py-3 text-xs text-[#28305F]/30 flex-shrink-0">
                    reCAPTCHA
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full md:w-auto bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] font-semibold px-10 h-12 text-base"
                >
                  {submitting ? "Submitting..." : "Submit Proposal"}
                  {!submitting && <ArrowRight className="h-4 w-4 ml-2" />}
                </Button>
              </form>
            </div>
          </div>

          {/* ── RIGHT: SIDEBAR ── */}
          <aside className="lg:col-span-1 space-y-5">
            {/* Process Steps */}
            <div className="bg-white border border-[#D6E3EF]/50 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-[#28305F] mb-5 flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#FF6B35]" />
                How It Works
              </h3>
              <div className="space-y-4">
                {[
                  { step: "01", title: "Submit Your Scope", desc: "Tell us your research needs using this form" },
                  { step: "02", title: "Analyst Consultation", desc: "We schedule a call to refine requirements" },
                  { step: "03", title: "Custom Proposal", desc: "Receive a tailored plan within 48 hours" },
                  { step: "04", title: "Research Begins", desc: "Dedicated team starts work upon approval" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex-shrink-0 w-9 h-9 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-[#2C8EBF]/20">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#28305F]">{item.title}</p>
                      <p className="text-xs text-[#28305F]/40 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-white border border-[#D6E3EF]/50 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-[#28305F] mb-4 flex items-center gap-2">
                <Award className="h-4 w-4 text-[#2C8EBF]" />
                Why Work With Us
              </h3>
              <div className="space-y-3">
                {[
                  { icon: Globe, text: "60+ geographies, 16,000+ markets covered" },
                  { icon: Microscope, text: "Primary + secondary research methodology" },
                  { icon: Users, text: "120+ dedicated research analysts" },
                  { icon: BarChart3, text: "Flexible scope and deliverable formats" },
                  { icon: Shield, text: "Full NDA and data confidentiality" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="p-1.5 bg-[#2C8EBF]/8 rounded-lg mt-0.5 flex-shrink-0">
                      <item.icon className="h-3.5 w-3.5 text-[#2C8EBF]" />
                    </div>
                    <p className="text-xs text-[#28305F]/55 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-[#28305F] to-[#1A2040] border border-[#28305F] rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#2C8EBF]/10 rounded-full blur-2xl" />
              <h3 className="text-sm font-bold text-white mb-4 relative z-10">Trusted by Enterprise</h3>
              <div className="grid grid-cols-2 gap-3 relative z-10">
                {[
                  { value: "2,400+", label: "Clients" },
                  { value: "98%", label: "Retention" },
                  { value: "7,800+", label: "Reports" },
                  { value: "4.9/5", label: "Rating" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white/[0.05] border border-white/[0.06] rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-white">{stat.value}</div>
                    <div className="text-[10px] text-[#AAC8E0]/40">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact */}
            <div className="bg-white border border-[#D6E3EF]/50 rounded-2xl p-6">
              <h3 className="text-sm font-bold text-[#28305F] mb-3 flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#2C8EBF]" />
                Prefer to Talk?
              </h3>
              <p className="text-xs text-[#28305F]/45 mb-3">
                Speak directly with a research advisor who can scope your project in real-time.
              </p>
              <Button
                variant="outline"
                className="w-full border-[#2C8EBF]/25 text-[#2C8EBF] hover:bg-[#2C8EBF]/5 hover:border-[#2C8EBF]/40 rounded-xl text-sm font-semibold transition-all duration-300"
                asChild
              >
                <Link href="/contact">
                  Schedule a Call <ArrowRight className="h-3.5 w-3.5 ml-2" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>

        {/* ════════ SOCIAL PROOF STRIP ════════ */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Building2, label: "Fortune 500 Clients", value: "500+", color: "text-[#2C8EBF]", bg: "bg-[#2C8EBF]/8" },
            { icon: TrendingUp, label: "Average ROI", value: "4.2x", color: "text-[#FF6B35]", bg: "bg-[#FF6B35]/8" },
            { icon: Clock, label: "Proposal Turnaround", value: "<48h", color: "text-[#1BA5D0]", bg: "bg-[#1BA5D0]/8" },
            { icon: Star, label: "Client Satisfaction", value: "4.9/5", color: "text-[#28305F]", bg: "bg-[#28305F]/8" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border border-[#D6E3EF]/50 rounded-2xl p-5 text-center hover:shadow-md hover:border-[#2C8EBF]/20 transition-all duration-300"
            >
              <div className={`${item.bg} ${item.color} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <item.icon className="h-4.5 w-4.5" />
              </div>
              <div className="text-xl font-bold text-[#28305F]">{item.value}</div>
              <div className="text-[11px] text-[#28305F]/35 mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>

        {/* ════════ FAQ ════════ */}
        <div className="mt-12 md:mt-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1 w-8 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] rounded-full" />
            <h2 className="text-xl md:text-2xl font-bold text-[#28305F] tracking-tight">
              Common Questions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                question: "What makes your research different from other firms?",
                answer: "We combine primary interviews with proprietary secondary data and multi-source triangulation. Every report includes methodology notes, clear assumptions, and analyst support — giving you decision-grade intelligence, not surface-level summaries.",
              },
              {
                question: "Do you provide custom segments and data cuts?",
                answer: "Yes. We tailor scope, segmentation, geographies, and deliverable formats. We can combine published data with custom primary research to address your exact questions.",
              },
              {
                question: "How accurate are your forecasts?",
                answer: "Forecasts are triangulated using historical data, primary interviews, and secondary sources with routine back-testing against actuals. Our 3-year projections have a 98% accuracy rate.",
              },
              {
                question: "What's included in a typical proposal?",
                answer: "A detailed research plan covering scope, methodology, timeline, deliverables, analyst team, pricing, and any assumptions. Proposals are fully customizable based on your feedback.",
              },
              {
                question: "Can I speak to an analyst before committing?",
                answer: "Absolutely. We offer a free scoping consultation where you can discuss requirements, ask methodology questions, and evaluate fit before any commitment.",
              },
              {
                question: "What industries and geographies do you cover?",
                answer: "We cover 14+ industries across 60+ geographies with 16,000+ market segments. Our analyst teams specialize by vertical for deep domain expertise.",
              },
            ].map((faq, i) => (
              <Accordion key={i} type="single" collapsible>
                <AccordionItem
                  value={`faq-${i}`}
                  className="rounded-2xl border border-[#D6E3EF]/50 bg-white px-5 data-[state=open]:border-[#2C8EBF]/20 data-[state=open]:shadow-md data-[state=open]:shadow-[#2C8EBF]/[0.04] transition-all duration-300"
                >
                  <AccordionTrigger className="text-left font-medium text-[#28305F] text-sm hover:text-[#2C8EBF] hover:no-underline transition-colors duration-200 py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-[#28305F]/50 leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </div>

        {/* ════════ BOTTOM CTA ════════ */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">
                Not sure where to start?
              </h3>
              <p className="text-white/60 text-sm max-w-md">
                Our research advisors can help you define scope, identify the right markets,
                and build a research plan that delivers real ROI.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Button className="bg-white text-[#28305F] hover:bg-white/90 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] font-semibold px-6 h-11" asChild>
                <Link href="/contact">Talk to an Advisor</Link>
              </Button>
              <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 rounded-xl font-semibold px-6 h-11 bg-transparent transition-all duration-300" asChild>
                <Link href="/our-offerings">Browse Reports</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}