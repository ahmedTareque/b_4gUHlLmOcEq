"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Shield, Check } from "lucide-react"

const insuranceProviders = [
  "Blue Cross Blue Shield",
  "Aetna",
  "Cigna",
  "UnitedHealthcare",
  "Humana",
  "Medicare",
  "Medicaid",
  "TriCare",
]

export function InsuranceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 via-background to-secondary/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-12 border border-border/50"
        >
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Left Side */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Shield className="w-4 h-4" />
                <span>Insurance Accepted</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                We accept most major insurance plans
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg">
                No insurance? No problem. We offer affordable self-pay options with transparent pricing. 
                Our team will help you understand your costs upfront.
              </p>
              <a href="#" className="text-primary hover:underline font-medium">
                Check if your insurance is accepted
              </a>
            </div>

            {/* Right Side - Insurance Grid */}
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {insuranceProviders.map((provider, index) => (
                  <motion.div
                    key={provider}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-background/50 border border-border/30"
                  >
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-foreground truncate">{provider}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center lg:text-left">
                + Many more. Contact us to verify your specific plan.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
