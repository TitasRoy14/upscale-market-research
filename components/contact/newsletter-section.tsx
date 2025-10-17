"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [industry, setIndustry] = useState("")

  return (
    <section className="bg-gradient-to-br from-blue-50 to-cyan-50 py-12 lg:py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-2 text-3xl font-bold text-foreground">Subscribe to Our Newsletter and Stay Updated</h2>
        <p className="mb-8 text-muted-foreground">
          Sign up for our newsletter to receive the latest market trends,
          <br className="hidden sm:block" />
          insights, report launches, and more.
        </p>
        <div className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row">
          <Input
            type="email"
            placeholder="name@yourcompany.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-background"
          />
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger className="w-full bg-background sm:w-48">
              <SelectValue placeholder="Industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="aerospace">Aerospace & Defense</SelectItem>
              <SelectItem value="automotive">Automotive</SelectItem>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="energy">Energy</SelectItem>
              <SelectItem value="consumer">Consumer Goods</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Subscribe</Button>
        </div>
      </div>
    </section>
  )
}
