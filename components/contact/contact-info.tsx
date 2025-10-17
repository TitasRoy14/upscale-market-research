import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone } from "lucide-react"

export function ContactInfo() {
  return (
    <section className="bg-muted/30 py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Feedback Form */}
          <Card className="border-border bg-card">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-card-foreground">Feedback Form</h2>
              </div>
              <p className="mb-6 text-muted-foreground">
                We&apos;d love to hear about your experience with us. Your feedback helps us improve and deliver the
                best possible service.
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Submit Feedback</Button>
            </CardContent>
          </Card>

          {/* Office Location */}
          <Card className="border-border bg-card">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-card-foreground">Office Location</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 font-semibold text-card-foreground">Hyderabad, India</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    8th Floor, Raghavendra Summit,
                    <br />
                    Nanakramguda, Financial District, Gachibowli,
                    <br />
                    Hyderabad, Telangana - 500032
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>Reach us at +1 617-765-2493</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
