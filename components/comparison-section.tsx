"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check, X, Minus, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

type FeatureStatus = "yes" | "no" | "partial"

interface ClinicData {
  name: string
  isUs?: boolean
  features: Record<string, FeatureStatus>
}

const comparisonCategories = [
  {
    name: "Patient Experience",
    features: [
      { key: "waitTimeDisplay", label: "Real-Time Wait Display" },
      { key: "onlineBooking", label: "Online Booking" },
      { key: "mobileOptimized", label: "Mobile-Optimized UX" },
      { key: "walkInsWelcome", label: "Walk-Ins Welcome" },
      { key: "transparentPricing", label: "Transparent Pricing" },
    ],
  },
  {
    name: "Services",
    features: [
      { key: "onSiteXray", label: "On-Site X-Ray" },
      { key: "labServices", label: "Lab Services" },
      { key: "pediatricCare", label: "Pediatric Care" },
      { key: "occupationalHealth", label: "Occupational Health" },
      { key: "telehealth", label: "Telehealth Available" },
    ],
  },
  {
    name: "Trust & Quality",
    features: [
      { key: "boardCertified", label: "Board-Certified Providers" },
      { key: "googleReviews", label: "4.5+ Google Rating" },
      { key: "insuranceAccepted", label: "Most Insurance Accepted" },
      { key: "hipaaCompliant", label: "HIPAA Compliant" },
      { key: "multiLocation", label: "Multiple Locations" },
    ],
  },
]

const clinics: ClinicData[] = [
  {
    name: "Quick Urgent Care",
    isUs: true,
    features: {
      waitTimeDisplay: "yes",
      onlineBooking: "yes",
      mobileOptimized: "yes",
      walkInsWelcome: "yes",
      transparentPricing: "yes",
      onSiteXray: "yes",
      labServices: "yes",
      pediatricCare: "yes",
      occupationalHealth: "yes",
      telehealth: "yes",
      boardCertified: "yes",
      googleReviews: "yes",
      insuranceAccepted: "yes",
      hipaaCompliant: "yes",
      multiLocation: "yes",
    },
  },
  {
    name: "CityMD",
    features: {
      waitTimeDisplay: "yes",
      onlineBooking: "yes",
      mobileOptimized: "yes",
      walkInsWelcome: "yes",
      transparentPricing: "partial",
      onSiteXray: "yes",
      labServices: "yes",
      pediatricCare: "yes",
      occupationalHealth: "yes",
      telehealth: "yes",
      boardCertified: "yes",
      googleReviews: "yes",
      insuranceAccepted: "yes",
      hipaaCompliant: "yes",
      multiLocation: "yes",
    },
  },
  {
    name: "Carbon Health",
    features: {
      waitTimeDisplay: "yes",
      onlineBooking: "yes",
      mobileOptimized: "yes",
      walkInsWelcome: "yes",
      transparentPricing: "yes",
      onSiteXray: "yes",
      labServices: "yes",
      pediatricCare: "yes",
      occupationalHealth: "yes",
      telehealth: "yes",
      boardCertified: "yes",
      googleReviews: "yes",
      insuranceAccepted: "yes",
      hipaaCompliant: "yes",
      multiLocation: "yes",
    },
  },
  {
    name: "AFC Urgent Care",
    features: {
      waitTimeDisplay: "yes",
      onlineBooking: "yes",
      mobileOptimized: "partial",
      walkInsWelcome: "yes",
      transparentPricing: "partial",
      onSiteXray: "yes",
      labServices: "yes",
      pediatricCare: "yes",
      occupationalHealth: "yes",
      telehealth: "partial",
      boardCertified: "yes",
      googleReviews: "yes",
      insuranceAccepted: "yes",
      hipaaCompliant: "yes",
      multiLocation: "yes",
    },
  },
  {
    name: "Typical OK Clinic",
    features: {
      waitTimeDisplay: "no",
      onlineBooking: "partial",
      mobileOptimized: "partial",
      walkInsWelcome: "yes",
      transparentPricing: "no",
      onSiteXray: "partial",
      labServices: "partial",
      pediatricCare: "partial",
      occupationalHealth: "no",
      telehealth: "no",
      boardCertified: "yes",
      googleReviews: "partial",
      insuranceAccepted: "yes",
      hipaaCompliant: "yes",
      multiLocation: "no",
    },
  },
]

function StatusIcon({ status }: { status: FeatureStatus }) {
  switch (status) {
    case "yes":
      return (
        <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
          <Check className="w-4 h-4 text-green-600" />
        </div>
      )
    case "no":
      return (
        <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center">
          <X className="w-4 h-4 text-red-500" />
        </div>
      )
    case "partial":
      return (
        <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center">
          <Minus className="w-4 h-4 text-amber-600" />
        </div>
      )
  }
}

export function ComparisonSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [expandedCategory, setExpandedCategory] = useState<string | null>("Patient Experience")

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Compare
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            See how we{" "}
            <span className="text-gradient">stack up</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We have analyzed the top urgent care clinics to show you why Quick Urgent Care 
            delivers the best patient experience in Oklahoma.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl border border-border/50 overflow-hidden"
        >
          {/* Table Header - Clinic Names */}
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-6 gap-4 p-6 bg-muted/30 border-b border-border/50">
                <div className="col-span-1">
                  <span className="text-sm font-medium text-muted-foreground">Features</span>
                </div>
                {clinics.map((clinic) => (
                  <div key={clinic.name} className="col-span-1 text-center">
                    <span className={`text-sm font-semibold ${clinic.isUs ? "text-primary" : "text-foreground"}`}>
                      {clinic.name}
                      {clinic.isUs && (
                        <span className="block text-xs text-accent font-normal mt-1">Thats Us!</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Categories */}
              {comparisonCategories.map((category) => (
                <div key={category.name} className="border-b border-border/30 last:border-b-0">
                  {/* Category Header */}
                  <button
                    onClick={() => setExpandedCategory(expandedCategory === category.name ? null : category.name)}
                    className="w-full grid grid-cols-6 gap-4 p-4 hover:bg-muted/20 transition-colors"
                  >
                    <div className="col-span-1 flex items-center gap-2 text-left">
                      <span className="font-medium text-foreground">{category.name}</span>
                      {expandedCategory === category.name ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    {clinics.map((clinic) => {
                      const yesCount = category.features.filter(
                        (f) => clinic.features[f.key] === "yes"
                      ).length
                      return (
                        <div key={clinic.name} className="col-span-1 flex justify-center">
                          <span className={`text-sm font-medium ${
                            yesCount === category.features.length 
                              ? "text-green-600" 
                              : yesCount >= category.features.length / 2 
                                ? "text-amber-600" 
                                : "text-muted-foreground"
                          }`}>
                            {yesCount}/{category.features.length}
                          </span>
                        </div>
                      )
                    })}
                  </button>

                  {/* Expanded Features */}
                  {expandedCategory === category.name && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {category.features.map((feature) => (
                        <div
                          key={feature.key}
                          className="grid grid-cols-6 gap-4 px-4 py-3 bg-muted/10 border-t border-border/20"
                        >
                          <div className="col-span-1 pl-4">
                            <span className="text-sm text-muted-foreground">{feature.label}</span>
                          </div>
                          {clinics.map((clinic) => (
                            <div key={clinic.name} className="col-span-1 flex justify-center">
                              <StatusIcon status={clinic.features[feature.key]} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <StatusIcon status="yes" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusIcon status="partial" />
            <span>Partial/Limited</span>
          </div>
          <div className="flex items-center gap-2">
            <StatusIcon status="no" />
            <span>Not Available</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
