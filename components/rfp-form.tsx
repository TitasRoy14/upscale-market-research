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

export default function RfpForm() {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Simulate submission
      await new Promise((r) => setTimeout(r, 600));
      // In a real app, send to your API route. Kept minimal per request.
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Enter your full name"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company">Your company name</Label>
          <Input
            id="company"
            name="company"
            placeholder="Company Inc."
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Your phone no.</Label>
          <Input id="phone" name="phone" placeholder="+1 555 000 1234" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Your company email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="name@company.com"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="industry">Select industry</Label>
          <Select name="industry">
            <SelectTrigger id="industry">
              <SelectValue placeholder="Choose industry" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="healthcare">Healthcare</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
              <SelectItem value="consumer">Consumer Goods</SelectItem>
              <SelectItem value="natural-resources">
                Natural Resources
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country">Select country</Label>
          <Select name="country">
            <SelectTrigger id="country">
              <SelectValue placeholder="Choose country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="eu">European Union</SelectItem>
              <SelectItem value="in">India</SelectItem>
              <SelectItem value="sg">Singapore</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <Label htmlFor="interest">I am interested in</Label>
          <Input
            id="interest"
            name="interest"
            placeholder="e.g., Market sizing for EV batteries in APAC"
          />
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <Label htmlFor="requirements">Tell us about your requirements</Label>
          <Textarea
            id="requirements"
            name="requirements"
            rows={5}
            placeholder="Project scope, regions, timeframe..."
          />
        </div>
      </div>

      {/* Policy + pseudo captcha row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-2">
          <Checkbox id="agree" required />
          <Label htmlFor="agree" className="text-sm text-muted-foreground">
            I have read and agree to your{' '}
            <span className="underline">Privacy Policy</span>.
          </Label>
        </div>
        {/* Placeholder captcha box to mirror reference layout */}
        <div className="border rounded-md px-4 py-3 text-xs text-muted-foreground">
          reCAPTCHA placeholder
        </div>
      </div>

      <Button type="submit" disabled={submitting} className="w-full md:w-auto">
        {submitting ? 'Submitting...' : 'Submit Your Proposal'}
      </Button>
    </form>
  );
}
