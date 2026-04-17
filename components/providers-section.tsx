"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, GraduationCap, Stethoscope } from "lucide-react"

const providers = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Medical Director",
    specialty: "Family Medicine",
    credentials: "MD, Board Certified",
    experience: "15+ years",
    image: "SM",
    bio: "Dedicated to providing compassionate, patient-centered care for the whole family.",
  },
  {
    name: "Dr. James Rodriguez",
    role: "Physician",
    specialty: "Emergency Medicine",
    credentials: "DO, Board Certified",
    experience: "12+ years",
    image: "JR",
    bio: "Specialized in rapid diagnosis and treatment of urgent medical conditions.",
  },
  {
    name: "Emily Chen",
    role: "Nurse Practitioner",
    specialty: "Family Practice",
    credentials: "FNP-C, APRN",
    experience: "10+ years",
    image: "EC",
    bio: "Passionate about preventive care and helping patients achieve optimal health.",
  },
  {
    name: "Michael Thompson",
    role: "Physician Assistant",
    specialty: "Urgent Care",
    credentials: "PA-C",
    experience: "8+ years",
    image: "MT",
    bio: "Expert in treating acute illnesses and injuries with efficiency and care.",
  },
]

export function ProvidersSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="providers" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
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
            Our Team
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Meet your{" "}
            <span className="text-gradient">care providers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experienced, board-certified healthcare professionals dedicated to your health and well-being.
          </p>
        </motion.div>

        {/* Providers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider, index) => (
            <motion.div
              key={provider.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative h-full rounded-3xl glass border border-border/50 overflow-hidden transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-xl">
                {/* Avatar */}
                <div className="relative p-6 pb-4">
                  <div className="relative mx-auto w-28 h-28 rounded-full bg-gradient-to-br from-primary/20 to-secondary/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                    <span className="text-3xl font-bold text-primary">{provider.image}</span>
                    {/* Status Indicator */}
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-background" />
                  </div>

                  {/* Name & Role */}
                  <div className="text-center">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {provider.name}
                    </h3>
                    <p className="text-sm text-accent font-medium">{provider.role}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="px-6 pb-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Stethoscope className="w-4 h-4 text-primary" />
                    <span>{provider.specialty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span>{provider.credentials}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Award className="w-4 h-4 text-primary" />
                    <span>{provider.experience}</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2 border-t border-border/50 leading-relaxed">
                    {provider.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
