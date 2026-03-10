"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, ArrowRight, MessageSquare, Shield, CheckCircle2 } from "lucide-react"
import { TopHeader } from "@/components/top-header"
import { MainHeader } from "@/components/main-header"
import { SiteFooter } from '@/components/site-footer';


// ─── DATA ───

const enquiries = [
  {
    icon: Phone,
    title: "Ask Us",
    description: "Get in touch with our research advisory team",
    email: "info@gaugemarketresearch.org",
  },
  {
    icon: Mail,
    title: "Media Relations",
    description: "Connect with our PR and communications team",
    email: "media@gaugemarketresearch.org",
  },
  {
    icon: Mail,
    title: "Work With Us",
    description: "Join our growing team of research experts",
    email: "careers@gaugemarketresearch.org",
  },
]

const faqs = [
  {
    question: "What services does Gauge Market Research offer?",
    answer:
      "We provide comprehensive market research reports, custom research solutions, and consulting services across 14+ industries including technology, healthcare, automotive, energy, and more.",
  },
  {
    question: "How can I request a custom research report?",
    answer:
      "You can request a custom research report by filling out the 'Request for Proposal' form on this page or by contacting our team directly at info@gaugemarketresearch.org.",
  },
  {
    question: "How long does it take to deliver a report?",
    answer:
      "Standard reports are delivered immediately upon purchase. Custom research projects typically take 4-6 weeks depending on the scope and complexity of the requirements.",
  },
  {
    question: "What industries does Gauge Market Research cover?",
    answer:
      "We cover 14+ industries including Aerospace & Defense, Automotive, Healthcare, Technology, Energy, Consumer Goods, Financial Services, Manufacturing, and many more sectors across 31+ geographies.",
  },
  {
    question: "Who should I contact for media-related and partnership queries?",
    answer:
      "For media inquiries, please contact our PR team at media@gaugemarketresearch.org. For partnership opportunities, reach out to info@gaugemarketresearch.org.",
  },
  {
    question: "Can I speak to someone directly about my requirements?",
    answer:
      "Yes, absolutely! You can call us at +1 (555) 123-4567 or fill out the contact form and our team will get back to you within 24 hours.",
  },
]

// ─── PAGE ───

export default function ContactPage() {
  const [heroVisible, setHeroVisible] = useState(false)
  const [activeTab, setActiveTab] = useState("contact")
  const [email, setEmail] = useState("")
  const [industry, setIndustry] = useState("")

  useEffect(() => {
    setHeroVisible(true)
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />

      {/* ════════ HERO ════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-16 lg:py-24">
        <div className="absolute top-10 left-10 w-80 h-80 bg-[#2C8EBF]/[0.06] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, #AAC8E0 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="container relative mx-auto px-4">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div
              className={`space-y-4 transition-all duration-700 ${
                heroVisible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
              }`}
            >
              <h1 className="text-4xl font-bold text-white lg:text-5xl tracking-tight">
                Let&apos;s <span className="text-gradient-mi">Talk</span>
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-[#AAC8E0]/65">
                Whether you&apos;re exploring a new market, validating a strategy, or seeking tailored research support,
                our team is here to assist. Connect with our experts — we&apos;re just a message away.
              </p>
              <div className="flex items-center gap-4 pt-2 flex-wrap">
                <div className="flex items-center gap-2 text-xs text-[#AAC8E0]/40">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2C8EBF]" />
                  <span>24h Response</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#AAC8E0]/40">
                  <Shield className="h-3.5 w-3.5 text-[#2C8EBF]" />
                  <span>NDA Protected</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#AAC8E0]/40">
                  <Phone className="h-3.5 w-3.5 text-[#2C8EBF]" />
                  <span>Direct Analyst Access</span>
                </div>
              </div>
            </div>

            <div
              className={`flex justify-center transition-all duration-700 delay-200 ${
                heroVisible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
              }`}
            >
              <svg viewBox="0 0 200 200" className="h-64 w-64 lg:h-80 lg:w-80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 40C60 35.5817 63.5817 32 68 32H92C96.4183 32 100 35.5817 100 40V80C100 84.4183 96.4183 88 92 88H68C63.5817 88 60 84.4183 60 80V40Z" fill="url(#phone-gradient)" className="animate-float" />
                <path d="M100 120C100 115.582 103.582 112 108 112H132C136.418 112 140 115.582 140 120V160C140 164.418 136.418 168 132 168H108C103.582 168 100 164.418 100 160V120Z" fill="url(#phone-gradient)" className="animate-float" style={{ animationDelay: "0.2s" }} />
                <path d="M80 88C80 88 90 95 100 112" stroke="url(#line-gradient)" strokeWidth="4" strokeLinecap="round" className="animate-pulse" />
                <defs>
                  <linearGradient id="phone-gradient" x1="60" y1="32" x2="140" y2="168">
                    <stop offset="0%" stopColor="#2C8EBF" />
                    <stop offset="100%" stopColor="#1BA5D0" />
                  </linearGradient>
                  <linearGradient id="line-gradient" x1="80" y1="88" x2="100" y2="112">
                    <stop offset="0%" stopColor="#2C8EBF" />
                    <stop offset="100%" stopColor="#1BA5D0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ FORM + ENQUIRIES ════════ */}
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Contact Form */}
          <Card className="border border-[#D6E3EF]/60 bg-white rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6 grid w-full grid-cols-2 bg-[#F4F7FB] rounded-xl p-1">
                  <TabsTrigger value="contact" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#2C8EBF] data-[state=active]:shadow-sm text-[#28305F]/50 font-medium transition-all duration-200">Contact Us</TabsTrigger>
                  <TabsTrigger value="proposal" className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-[#2C8EBF] data-[state=active]:shadow-sm text-[#28305F]/50 font-medium transition-all duration-200">Request for Proposal</TabsTrigger>
                </TabsList>

                <TabsContent value="contact" className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input placeholder="Full Name" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                    <Input placeholder="Business Email" type="email" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  </div>
                  <Input placeholder="Phone Number" type="tel" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  <Textarea placeholder="How can our research support you?" className="min-h-32 bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                    Let&apos;s Talk <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </TabsContent>

                <TabsContent value="proposal" className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input placeholder="Full Name" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                    <Input placeholder="Business Email" type="email" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  </div>
                  <Input placeholder="Phone Number" type="tel" className="bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  <Textarea placeholder="Describe your research requirements in detail" className="min-h-32 bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200" />
                  <Button className="bg-gradient-to-r from-[#FF6B35] to-[#FF8F5E] hover:from-[#E55E2B] hover:to-[#FF6B35] text-white rounded-xl shadow-md shadow-[#FF6B35]/20 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                    Submit Proposal <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Enquiries */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#28305F] tracking-tight">Enquiries</h2>
            {enquiries.map((item, index) => (
              <Card key={index} className="border border-[#D6E3EF]/60 bg-white rounded-2xl hover:shadow-md hover:border-[#2C8EBF]/20 transition-all duration-300">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="rounded-xl bg-[#2C8EBF]/8 p-3">
                    <item.icon className="h-6 w-6 text-[#2C8EBF]" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="font-semibold text-[#28305F]">{item.title}</h3>
                    <p className="text-sm text-[#28305F]/50">{item.description}</p>
                    <a href={`mailto:${item.email}`} className="text-sm text-[#2C8EBF] hover:text-[#2478A3] hover:underline transition-colors duration-200">
                      {item.email}
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* ════════ CONTACT INFO ════════ */}
      <section className="bg-[#F4F7FB] py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="border border-[#D6E3EF]/60 bg-white rounded-2xl hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-[#2C8EBF]/8 p-2.5">
                    <MessageSquare className="h-6 w-6 text-[#2C8EBF]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#28305F] tracking-tight">Feedback Form</h2>
                </div>
                <p className="mb-6 text-[#28305F]/50">
                  We&apos;d love to hear about your experience with us. Your feedback helps us improve and deliver the best possible service.
                </p>
                <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300">
                  Submit Feedback
                </Button>
              </CardContent>
            </Card>

            <Card className="border border-[#D6E3EF]/60 bg-white rounded-2xl hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-[#2C8EBF]/8 p-2.5">
                    <MapPin className="h-6 w-6 text-[#2C8EBF]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#28305F] tracking-tight">Office Location</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 font-semibold text-[#28305F]">Hyderabad, India</h3>
                    <p className="text-sm leading-relaxed text-[#28305F]/50">
                      8th Floor, Raghavendra Summit,<br />
                      Nanakramguda, Financial District, Gachibowli,<br />
                      Hyderabad, Telangana - 500032
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#28305F]/50">
                    <div className="p-1.5 bg-[#2C8EBF]/8 rounded-lg">
                      <Phone className="h-3.5 w-3.5 text-[#2C8EBF]" />
                    </div>
                    <span>Reach us at +1 (555) 123-4567</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ════════ FAQS ════════ */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold text-[#28305F] tracking-tight">
            Frequently Asked <span className="text-gradient-mi">Questions</span>
          </h2>
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="rounded-2xl border border-[#D6E3EF]/60 bg-white px-6 data-[state=open]:border-[#2C8EBF]/20 data-[state=open]:shadow-md data-[state=open]:shadow-[#2C8EBF]/[0.04] transition-all duration-300"
                >
                  <AccordionTrigger className="text-left font-medium text-[#28305F] hover:text-[#2C8EBF] hover:no-underline transition-colors duration-200 py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#28305F]/55 leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ════════ NEWSLETTER ════════ */}
      <section className="bg-gradient-to-br from-[#28305F] via-[#1A2040] to-[#28305F] py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-72 h-72 bg-[#2C8EBF]/[0.05] rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-60 h-60 bg-[#1BA5D0]/[0.04] rounded-full blur-3xl" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="mb-2 text-3xl font-bold text-white tracking-tight">
            Stay Ahead with <span className="text-gradient-mi">Market Intelligence</span>
          </h2>
          <p className="mb-8 text-[#AAC8E0]/50">
            Sign up for our newsletter to receive the latest market trends,
            <br className="hidden sm:block" />
            insights, report launches, and more.
          </p>
          <div className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="name@yourcompany.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/[0.06] border border-white/[0.1] text-white placeholder:text-[#AAC8E0]/30 rounded-xl focus:border-[#2C8EBF]/50 focus-visible:ring-0 focus-visible:ring-offset-0 backdrop-blur-sm transition-colors duration-200 h-12"
            />
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger className="w-full sm:w-48 bg-white/[0.06] border border-white/[0.1] text-[#AAC8E0]/50 rounded-xl focus:ring-0 focus:ring-offset-0 h-12">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#D6E3EF]/60 rounded-xl">
                <SelectItem value="aerospace" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Aerospace & Defense</SelectItem>
                <SelectItem value="automotive" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Automotive</SelectItem>
                <SelectItem value="healthcare" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Healthcare</SelectItem>
                <SelectItem value="technology" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Technology</SelectItem>
                <SelectItem value="energy" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Energy</SelectItem>
                <SelectItem value="consumer" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Consumer Goods</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-lg shadow-[#2C8EBF]/25 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-12 px-8 font-semibold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
        <SiteFooter />
    </main>
  )
}