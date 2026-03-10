"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

interface ReportsCategoriesProps {
  visibleElements: Set<string>
  reportsCategories: any[]
}

export function ReportsCategories({ visibleElements, reportsCategories }: ReportsCategoriesProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div
          id="reports-header"
          data-animate
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
            visibleElements.has("reports-header") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#28305F] mb-4">
            Explore Our Research Categories
          </h2>
          <p className="text-base sm:text-lg text-[#28305F]/55 max-w-3xl mx-auto px-4">
            Comprehensive market intelligence across diverse industries. Hover over each category to discover specific
            market segments and research areas.
          </p>
        </div>

        <div
          id="reports-grid"
          data-animate
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 transition-all duration-1000 delay-300 ${
            visibleElements.has("reports-grid") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {reportsCategories.map((category, index) => (
            <div
              key={category.title}
              className="relative group"
              onMouseEnter={() => setHoveredCategory(category.title)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <Card
                className={`${category.bgColor} border-2 ${category.borderColor} ${category.hoverColor} hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 relative overflow-hidden h-full`}
              >
                <CardContent className="p-4 sm:p-6 h-full">
                  <div className="flex items-start sm:items-center space-x-3 sm:space-x-4 mb-4">
                    <div className="p-2 sm:p-3 bg-white/20 rounded-lg flex-shrink-0">
                      <category.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${category.color}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-bold text-base sm:text-lg leading-tight ${category.color} truncate`}>
                        {category.title}
                      </h3>
                      <p className="text-xs sm:text-sm opacity-80 mt-1 text-[#28305F]/55">
                        {category.subcategories.length} Market Segments
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs sm:text-sm font-medium opacity-90 ${category.color}`}>View Reports</span>
                    <ArrowRight
                      className={`h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform ${category.color} flex-shrink-0`}
                    />
                  </div>
                </CardContent>

                {/* Hover Overlay with Subcategories */}
                <div
                  className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-80 sm:w-96 max-w-[90vw] bg-white/95 backdrop-blur-sm border border-[#D6E3EF] rounded-xl shadow-2xl shadow-[#28305F]/[0.08] p-4 sm:p-6 transition-all duration-300 z-50 ${
                    hoveredCategory === category.title ? "opacity-100 visible" : "opacity-0 invisible"
                  } 
                  ${index % 4 >= 2 ? "md:left-auto md:right-0 md:translate-x-0" : ""}`}
                >
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-4">
                      <div className={`p-2 sm:p-3 ${category.bgColor} rounded-lg mr-3 flex-shrink-0`}>
                        <category.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${category.color}`} />
                      </div>
                      <h4 className={`font-bold text-lg sm:text-xl ${category.color} truncate`}>{category.title}</h4>
                    </div>
                    <div className="space-y-1 sm:space-y-2 max-h-48 sm:max-h-64 overflow-y-auto">
                      {category.subcategories.map((subcategory: string, subIndex: number) => (
                        <Link
                          key={subcategory}
                          href="#"
                          className="block text-xs sm:text-sm text-[#28305F]/60 hover:text-[#2C8EBF] hover:bg-[#F4F7FB] px-2 sm:px-4 py-1 sm:py-2 rounded-lg transition-all duration-200 group/sub"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-left">{subcategory}</span>
                            <ArrowRight className="h-3 w-3 opacity-0 group-hover/sub:opacity-100 group-hover/sub:translate-x-1 transition-all duration-200 flex-shrink-0 text-[#2C8EBF]" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* View All Reports Button */}
        <div className="text-center mt-8 sm:mt-12">
          <Button className="bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] hover:from-[#2478A3] hover:to-[#1590B8] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold shadow-lg shadow-[#2C8EBF]/20 hover:shadow-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base">
            View All Reports
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}