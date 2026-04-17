"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Stethoscope, 
  Syringe, 
  Bone, 
  TestTube, 
  Heart, 
  Baby,
  Pill,
  Scan,
  Thermometer,
  Activity,
  Eye,
  Wind
} from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Illness & Infections",
    description: "Cold, flu, strep throat, sinus infections, UTIs, and more",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Bone,
    title: "Injuries & Fractures",
    description: "Sprains, strains, minor fractures, cuts, and wound care",
    color: "from-secondary/40 to-secondary/10",
  },
  {
    icon: Scan,
    title: "X-Ray & Imaging",
    description: "On-site digital X-rays with rapid results and diagnosis",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: TestTube,
    title: "Lab Services",
    description: "Blood work, drug testing, COVID/flu tests, and STD screening",
    color: "from-primary/15 to-secondary/10",
  },
  {
    icon: Syringe,
    title: "Vaccinations",
    description: "Flu shots, tetanus, travel vaccines, and immunizations",
    color: "from-secondary/30 to-primary/10",
  },
  {
    icon: Heart,
    title: "Physicals",
    description: "Sports, school, employment, and DOT physicals",
    color: "from-accent/15 to-secondary/10",
  },
  {
    icon: Baby,
    title: "Pediatric Care",
    description: "Expert care for children of all ages",
    color: "from-primary/20 to-accent/10",
  },
  {
    icon: Activity,
    title: "Occupational Health",
    description: "Workers comp, drug screens, and workplace injury care",
    color: "from-secondary/35 to-primary/10",
  },
  {
    icon: Pill,
    title: "Prescription Services",
    description: "On-site prescriptions and medication management",
    color: "from-accent/20 to-primary/10",
  },
  {
    icon: Thermometer,
    title: "COVID-19 Care",
    description: "Testing, treatment, and vaccination services",
    color: "from-primary/25 to-secondary/15",
  },
  {
    icon: Eye,
    title: "Eye & Ear Care",
    description: "Pink eye, ear infections, and foreign body removal",
    color: "from-secondary/25 to-accent/10",
  },
  {
    icon: Wind,
    title: "Respiratory Care",
    description: "Asthma, bronchitis, pneumonia, and breathing treatments",
    color: "from-accent/15 to-primary/10",
  },
]

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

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
            Comprehensive Care
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Everything you need,{" "}
            <span className="text-gradient">under one roof</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From minor injuries to illness treatment, we provide comprehensive urgent care 
            services to get you back to feeling your best.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-default"
            >
              <div className={`relative h-full p-6 rounded-2xl bg-gradient-to-br ${service.color} border border-border/50 backdrop-blur-sm transition-all duration-300 group-hover:shadow-lg group-hover:border-primary/30`}>
                {/* Icon */}
                <div className="mb-4 inline-flex p-3 rounded-xl bg-background/80 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            {"Don't see what you need? "}
            <a href="#" className="text-primary hover:underline font-medium">
              Call us
            </a>
            {" — we treat most non-emergency conditions."}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
