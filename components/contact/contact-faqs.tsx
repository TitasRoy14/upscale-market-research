import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What services does Mordor Intelligence offer?",
    answer:
      "Mordor Intelligence provides comprehensive market research reports, custom research solutions, and consulting services across various industries including technology, healthcare, automotive, and more.",
  },
  {
    question: "How can I request a custom research report?",
    answer:
      "You can request a custom research report by filling out the 'Request for Proposal' form on this page or by contacting our team directly at info@mordorintelligence.com.",
  },
  {
    question: "How long does it take to deliver a report?",
    answer:
      "Standard reports are delivered immediately upon purchase. Custom research projects typically take 4-6 weeks depending on the scope and complexity of the requirements.",
  },
  {
    question: "What industries does Mordor Intelligence cover?",
    answer:
      "We cover a wide range of industries including Aerospace & Defense, Automotive, Healthcare, Technology, Energy, Consumer Goods, and many more sectors.",
  },
  {
    question: "Who should I contact for media-related and partnership queries?",
    answer:
      "For media inquiries, please contact our PR team at media@mordorintelligence.com. For partnership opportunities, reach out to info@mordorintelligence.com.",
  },
  {
    question: "Can I speak to someone directly about my requirements?",
    answer:
      "Yes, absolutely! You can call us at +1 617-765-2493 or fill out the contact form and our team will get back to you within 24 hours.",
  },
]

export function ContactFaqs() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-center text-3xl font-bold text-foreground">FAQs</h2>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-lg border border-border bg-card px-6"
              >
                <AccordionTrigger className="text-left font-medium text-card-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
