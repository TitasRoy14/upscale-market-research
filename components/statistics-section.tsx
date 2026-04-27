"use client"

import {
  TrendingUp,
  Globe,
  Building2,
  Database,
  Users,
  Microscope,
  Target,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface StatisticsSectionProps {
  visibleElements: Set<string>
  counters: {
    reports: number
    geographies: number
    industries: number
    datasets: number
    clients?: number
    analysts?: number
  }
}

export function StatisticsSection({ visibleElements, counters }: StatisticsSectionProps) {
  // Intelligence at Scale is now in page.tsx — this component is removed
  // Returning null to keep imports working without breaking the app
  return null
}