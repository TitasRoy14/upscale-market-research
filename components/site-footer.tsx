import { ArrowRight, Mail, Phone, MapPin, Shield, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export function SiteFooter() {
  return (
    <section className="bg-[#141829] text-white py-16 md:py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2C8EBF]/15 to-transparent" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#2C8EBF]/[0.03] rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12">
          {/* Brand — 4 cols */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-3">
              <div className="text-xl md:text-2xl font-bold tracking-tight">
                <span className="text-white">Gauge</span>{" "}
                <span className="text-gradient-mi">Market Research</span>
              </div>
              <p className="text-[#AAC8E0]/40 leading-relaxed text-sm">
                Empowering global enterprises with premium market intelligence,
                custom research, and data-driven strategic insights.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/30 bg-white/[0.03] border border-white/[0.05] rounded-lg px-3 py-1.5">
                <Shield className="h-3 w-3 text-[#2C8EBF]" /> ISO 27001
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-[#AAC8E0]/30 bg-white/[0.03] border border-white/[0.05] rounded-lg px-3 py-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#2C8EBF]" /> GDPR
              </div>
            </div>

            <div className="flex space-x-3">
              {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                <Button
                  key={social}
                  variant="ghost"
                  size="icon"
                  className="hover:bg-[#2C8EBF]/15 border border-white/[0.06] hover:border-[#2C8EBF]/25 rounded-xl h-10 w-10 transition-all duration-300"
                >
                  <div className="w-4 h-4 bg-[#AAC8E0]/30 rounded" />
                </Button>
              ))}
            </div>
          </div>

          {/* Services — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {["Market Research Reports", "Custom Research", "Consulting Services", "Data Analytics", "Competitive Intelligence"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[#AAC8E0]/40 hover:text-[#2C8EBF] transition-all duration-300 flex items-center group text-sm"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#2C8EBF]" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "/about-us" },
                { label: "Our Methodology", href: "/our-methodology" },
                { label: "Contact", href: "/contact" },
                { label: "Careers", href: "#" },
                { label: "Press & Media", href: "#" },
                { label: "Partners", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#AAC8E0]/40 hover:text-[#2C8EBF] transition-all duration-300 flex items-center group text-sm"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#2C8EBF]" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter — 4 cols */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider">Get in Touch</h4>
            <div className="space-y-3">
              {[
                { icon: Mail, text: "info@gaugemarketresearch.org" },
                { icon: Phone, text: "+91 70030 14596" },
                { icon: MapPin, text: "96 Topsia Road kolkata-700039, West Bengal, India" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-[#AAC8E0]/40 group hover:text-[#AAC8E0]/70 transition-colors duration-200">
                  <div className="p-1.5 bg-[#2C8EBF]/8 rounded-lg group-hover:bg-[#2C8EBF]/15 transition-colors duration-200">
                    <item.icon className="h-3.5 w-3.5 text-[#2C8EBF]" />
                  </div>
                  <span className="break-all">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white/[0.03] border border-white/[0.05] rounded-xl mt-4">
              <p className="text-xs font-semibold text-white mb-1">Weekly Market Brief</p>
              <p className="text-[10px] text-[#AAC8E0]/25 mb-3">Curated insights from our research team, every Monday</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#AAC8E0]/20 focus:outline-none focus:border-[#2C8EBF]/40 transition-colors duration-200"
                />
                <Button size="sm" className="bg-[#2C8EBF] hover:bg-[#2478A3] rounded-lg px-3 text-xs">
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-10 md:my-12 bg-white/[0.04]" />

        <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <p className="text-[#AAC8E0]/25 text-xs text-center lg:text-left">
            © 2026 Gauge Market Research. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-end gap-5 text-xs text-[#AAC8E0]/30">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"].map((link) => (
              <Link key={link} href="#" className="hover:text-[#2C8EBF] transition-colors duration-300">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}