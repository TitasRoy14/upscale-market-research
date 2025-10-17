"use client"

import { useEffect, useState } from "react"

export function ContactHero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 py-16 lg:py-24">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="container relative mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Left content */}
          <div
            className={`space-y-4 transition-all duration-700 ${
              visible ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
          >
            <h1 className="font-sans text-4xl font-bold text-foreground lg:text-5xl">Let&apos;s Talk</h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Whether you&apos;re exploring a new market, validating a strategy, or seeking tailored research support,
              our team is here to assist. Connect with our experts; we&apos;re just a message away.
            </p>
          </div>

          {/* Right illustration */}
          <div
            className={`flex justify-center transition-all duration-700 delay-200 ${
              visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
            }`}
          >
            <svg
              viewBox="0 0 200 200"
              className="h-64 w-64 lg:h-80 lg:w-80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Phone receiver illustration */}
              <path
                d="M60 40C60 35.5817 63.5817 32 68 32H92C96.4183 32 100 35.5817 100 40V80C100 84.4183 96.4183 88 92 88H68C63.5817 88 60 84.4183 60 80V40Z"
                fill="url(#phone-gradient)"
                className="animate-float"
              />
              <path
                d="M100 120C100 115.582 103.582 112 108 112H132C136.418 112 140 115.582 140 120V160C140 164.418 136.418 168 132 168H108C103.582 168 100 164.418 100 160V120Z"
                fill="url(#phone-gradient)"
                className="animate-float"
                style={{ animationDelay: "0.2s" }}
              />
              {/* Connecting line */}
              <path
                d="M80 88C80 88 90 95 100 112"
                stroke="url(#line-gradient)"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-pulse"
              />
              <defs>
                <linearGradient id="phone-gradient" x1="60" y1="32" x2="140" y2="168">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
                <linearGradient id="line-gradient" x1="80" y1="88" x2="100" y2="112">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
