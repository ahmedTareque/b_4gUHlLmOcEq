"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, Phone, Calendar, Clock, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-white/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-6"
          >
            Ready to Feel Better?
          </motion.span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
            {"Don't wait in pain."}
            <br />
            Get the care you deserve today.
          </h2>

          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 text-pretty">
            Walk in any time or book online for a faster experience. 
            Our team is ready to help you feel better, faster.
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Button asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-xl shadow-lg group"
            >
              <Link href="/booking">
                <Calendar className="w-5 h-5 mr-2" />
                Book Your Visit
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild
              size="lg"
              className="bg-white hover:bg-white/90 text-primary text-lg px-8 py-6 rounded-xl shadow-lg group"
            >
              <Link href="/payment">
                <CreditCard className="w-5 h-5 mr-2" />
                Make a Payment
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-xl border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Link href="tel:4052857222">
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Link>
            </Button>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Clock className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">Open 7 Days</p>
              <p className="text-white/70 text-sm">8AM - 8PM Daily</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Calendar className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">No Appointment</p>
              <p className="text-white/70 text-sm">Walk-Ins Welcome</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <Phone className="w-6 h-6 text-white mx-auto mb-2" />
              <p className="text-white font-medium">(405) 555-CARE</p>
              <p className="text-white/70 text-sm">Call Anytime</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
