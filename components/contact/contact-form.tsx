"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"

export function ContactForm() {
  const [activeTab, setActiveTab] = useState("contact")

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 grid w-full grid-cols-2">
            <TabsTrigger value="contact">Contact Us</TabsTrigger>
            <TabsTrigger value="proposal">Request for Proposal</TabsTrigger>
          </TabsList>

          <TabsContent value="contact" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="Full Name" className="bg-background" />
              <Input placeholder="Business Email" type="email" className="bg-background" />
            </div>
            <Input placeholder="Phone Number" type="tel" className="bg-background" />
            <Textarea placeholder="How can we research support you?" className="min-h-32 bg-background" />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Let&apos;s Talk</Button>
          </TabsContent>

          <TabsContent value="proposal" className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input placeholder="Full Name" className="bg-background" />
              <Input placeholder="Business Email" type="email" className="bg-background" />
            </div>
            <Input placeholder="Phone Number" type="tel" className="bg-background" />
            <Textarea placeholder="Describe your research requirements" className="min-h-32 bg-background" />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Submit Proposal</Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
