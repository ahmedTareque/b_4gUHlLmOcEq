"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { MapPin, Clock, Phone, Navigation, ExternalLink, Car } from "lucide-react"
import { Button } from "@/components/ui/button"

const locations = [
  {
    id: "okc",
    name: "Oklahoma City",
    address: "1234 N Western Avenue",
    city: "Oklahoma City, OK 73118",
    phone: "(405) 555-1234",
    hours: {
      weekday: "8:00 AM - 8:00 PM",
      weekend: "9:00 AM - 6:00 PM",
    },
    waitTime: "12 min",
    features: ["On-Site X-Ray", "Lab Services", "Pediatric Care", "DOT Physicals"],
    directions: "https://maps.google.com",
    mapEmbed: "35.4634,-97.5515",
  },
  {
    id: "moore",
    name: "Moore",
    address: "5678 S Santa Fe Avenue",
    city: "Moore, OK 73160",
    phone: "(405) 555-5678",
    hours: {
      weekday: "8:00 AM - 8:00 PM",
      weekend: "9:00 AM - 6:00 PM",
    },
    waitTime: "8 min",
    features: ["On-Site X-Ray", "Lab Services", "Occupational Health", "Walk-Ins Welcome"],
    directions: "https://maps.google.com",
    mapEmbed: "35.3395,-97.4867",
  },
]

export function LocationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeLocation, setActiveLocation] = useState(locations[0].id)

  const activeData = locations.find((loc) => loc.id === activeLocation)

  return (
    <section id="locations" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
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
            Find Us
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Two convenient{" "}
            <span className="text-gradient">locations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Serving Oklahoma City and Moore with the same excellent care. 
            Walk in anytime - no appointment needed.
          </p>
        </motion.div>

        {/* Location Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-10"
        >
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => setActiveLocation(location.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeLocation === location.id
                  ? "bg-primary text-primary-foreground shadow-lg glow-sm"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {location.name}
              </div>
            </button>
          ))}
        </motion.div>

        {/* Location Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden glass border border-border/50">
              {/* Map Placeholder with styled representation */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-primary/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                      <MapPin className="w-10 h-10 text-primary" />
                    </div>
                    <p className="text-foreground font-medium mb-2">{activeData?.name} Location</p>
                    <p className="text-sm text-muted-foreground">{activeData?.address}</p>
                    <p className="text-sm text-muted-foreground">{activeData?.city}</p>
                    <a
                      href={activeData?.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-primary hover:underline text-sm"
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-24 h-24 rounded-lg bg-primary/5" />
                <div className="absolute bottom-4 right-4 w-32 h-20 rounded-lg bg-secondary/20" />
                <div className="absolute top-1/4 right-1/4 w-16 h-16 rounded-full bg-accent/10" />
              </div>
            </div>
          </motion.div>

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Wait Time Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-green-500/10 to-green-500/5 border border-green-500/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-medium text-foreground">Current Wait Time</span>
                </div>
                <span className="text-2xl font-bold text-green-600">{activeData?.waitTime}</span>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-3xl glass border border-border/50">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {activeData?.name} Clinic
              </h3>

              {/* Address */}
              <div className="flex gap-4 mb-5 pb-5 border-b border-border/50">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{activeData?.address}</p>
                  <p className="text-sm text-muted-foreground">{activeData?.city}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 mb-5 pb-5 border-b border-border/50">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Hours of Operation</p>
                  <p className="text-sm text-muted-foreground">Mon-Fri: {activeData?.hours.weekday}</p>
                  <p className="text-sm text-muted-foreground">Sat-Sun: {activeData?.hours.weekend}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a href={`tel:${activeData?.phone}`} className="text-primary hover:underline">
                    {activeData?.phone}
                  </a>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {activeData?.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 text-xs rounded-full bg-secondary/50 text-secondary-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground glow-sm">
                  Book at This Location
                </Button>
                <Button variant="outline" className="flex-1 gap-2">
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </Button>
              </div>
            </div>

            {/* Insurance Note */}
            <p className="text-sm text-muted-foreground text-center">
              We accept most major insurance plans. Self-pay options available.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
