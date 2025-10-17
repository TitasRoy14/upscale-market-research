import { ContactHero } from '@/components/contact/contact-hero';
import { ContactForm } from '@/components/contact/contact-form';
import { ContactEnquiries } from '@/components/contact/contact-enquiries';
import { ContactInfo } from '@/components/contact/contact-info';
import { ContactFaqs } from '@/components/contact/contact-faqs';
import { NewsletterSection } from '@/components/contact/newsletter-section';
import { TopHeader } from '@/components/top-header';
import { MainHeader } from '@/components/main-header';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Top Header */}
      <TopHeader />
      {/* Main Header */}
      <MainHeader />
      <ContactHero />
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <ContactForm />
          <ContactEnquiries />
        </div>
      </div>
      <ContactInfo />
      <ContactFaqs />
      <NewsletterSection />
    </main>
  );
}
