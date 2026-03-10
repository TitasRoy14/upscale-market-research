'use client';

import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight } from 'lucide-react';

export default function RfpForm() {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
    } finally {
      setSubmitting(false);
    }
  }

  const inputClasses =
    'bg-[#F4F7FB]/50 border-[#D6E3EF]/60 rounded-xl focus:border-[#2C8EBF] focus-visible:ring-0 focus-visible:ring-offset-0 transition-colors duration-200';

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-[#28305F]/70 text-sm">Your name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Enter your full name"
            required
            className={inputClasses}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company" className="text-[#28305F]/70 text-sm">Your company name</Label>
          <Input
            id="company"
            name="company"
            placeholder="Company Inc."
            required
            className={inputClasses}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-[#28305F]/70 text-sm">Your phone no.</Label>
          <Input
            id="phone"
            name="phone"
            placeholder="+1 555 000 1234"
            className={inputClasses}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-[#28305F]/70 text-sm">Your company email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="name@company.com"
            required
            className={inputClasses}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="industry" className="text-[#28305F]/70 text-sm">Select industry</Label>
          <Select name="industry">
            <SelectTrigger id="industry" className={inputClasses}>
              <SelectValue placeholder="Choose industry" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#D6E3EF]/60 rounded-xl">
              <SelectItem value="healthcare" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Healthcare</SelectItem>
              <SelectItem value="technology" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Technology</SelectItem>
              <SelectItem value="manufacturing" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Manufacturing</SelectItem>
              <SelectItem value="consumer" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Consumer Goods</SelectItem>
              <SelectItem value="natural-resources" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Natural Resources</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country" className="text-[#28305F]/70 text-sm">Select country</Label>
          <Select name="country">
            <SelectTrigger id="country" className={inputClasses}>
              <SelectValue placeholder="Choose country" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#D6E3EF]/60 rounded-xl">
              <SelectItem value="us" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">United States</SelectItem>
              <SelectItem value="uk" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">United Kingdom</SelectItem>
              <SelectItem value="eu" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">European Union</SelectItem>
              <SelectItem value="in" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">India</SelectItem>
              <SelectItem value="sg" className="text-[#28305F] focus:text-[#2C8EBF] focus:bg-[#F4F7FB]">Singapore</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <Label htmlFor="interest" className="text-[#28305F]/70 text-sm">I am interested in</Label>
          <Input
            id="interest"
            name="interest"
            placeholder="e.g., Market sizing for EV batteries in APAC"
            className={inputClasses}
          />
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <Label htmlFor="requirements" className="text-[#28305F]/70 text-sm">Tell us about your requirements</Label>
          <Textarea
            id="requirements"
            name="requirements"
            rows={5}
            placeholder="Project scope, regions, timeframe..."
            className={`${inputClasses} min-h-[120px]`}
          />
        </div>
      </div>

      {/* Policy + captcha row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-2">
          <Checkbox id="agree" required className="border-[#D6E3EF] data-[state=checked]:bg-[#2C8EBF] data-[state=checked]:border-[#2C8EBF]" />
          <Label htmlFor="agree" className="text-sm text-[#28305F]/50">
            I have read and agree to your{' '}
            <span className="underline text-[#2C8EBF] hover:text-[#2478A3] cursor-pointer transition-colors duration-200">Privacy Policy</span>.
          </Label>
        </div>
        <div className="border border-[#D6E3EF]/60 rounded-xl px-4 py-3 text-xs text-[#28305F]/35">
          reCAPTCHA placeholder
        </div>
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full md:w-auto bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white rounded-xl shadow-md shadow-[#2C8EBF]/20 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] font-semibold px-8"
      >
        {submitting ? 'Submitting...' : 'Submit Your Proposal'}
        {!submitting && <ArrowRight className="h-4 w-4 ml-2" />}
      </Button>
    </form>
  );
}