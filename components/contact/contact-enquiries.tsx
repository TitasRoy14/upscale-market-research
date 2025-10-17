import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone } from "lucide-react"

const enquiries = [
  {
    icon: Phone,
    title: "Ask Us",
    description: "Get in touch at info@mordorintelligence.com",
    email: "info@mordorintelligence.com",
  },
  {
    icon: Mail,
    title: "Media Relations",
    description: "Connect with our PR team at media@mordorintelligence.com",
    email: "media@mordorintelligence.com",
  },
  {
    icon: Mail,
    title: "Work With Us",
    description: "Join our team of experts at careers@mordorintelligence.com",
    email: "careers@mordorintelligence.com",
  },
]

export function ContactEnquiries() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">Enquiries</h2>
      {enquiries.map((item, index) => (
        <Card key={index} className="border-border bg-card transition-shadow hover:shadow-md">
          <CardContent className="flex items-start gap-4 p-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <item.icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="font-semibold text-card-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
              <a href={`mailto:${item.email}`} className="text-sm text-primary hover:underline">
                {item.email}
              </a>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
