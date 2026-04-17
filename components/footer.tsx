"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Twitter
} from "lucide-react"

const footerLinks = {
  services: [
    { label: "Illness Treatment", href: "#" },
    { label: "Injury Care", href: "#" },
    { label: "X-Ray & Lab", href: "#" },
    { label: "Vaccinations", href: "#" },
    { label: "Physicals", href: "#" },
    { label: "Pediatric Care", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Our Providers", href: "#providers" },
    { label: "Locations", href: "#locations" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  resources: [
    { label: "Patient Portal", href: "#" },
    { label: "Insurance", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Blog", href: "#" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-background">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-24"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            className="fill-foreground"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">Q</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-background text-lg leading-tight">Quick Urgent Care</span>
                <span className="text-xs text-background/60">Oklahoma</span>
              </div>
            </Link>
            <p className="text-background/70 mb-6 max-w-sm leading-relaxed">
              Providing quality, affordable urgent care to Oklahoma families since 2010. 
              Walk in any time — no appointment needed.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a href="tel:4055551234" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                <Phone className="w-4 h-4" />
                <span>(405) 555-CARE</span>
              </a>
              <a href="mailto:info@quickurgentcareok.com" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@quickurgentcareok.com</span>
              </a>
              <div className="flex items-center gap-3 text-background/70">
                <Clock className="w-4 h-4" />
                <span>Open 7 Days | 8AM - 8PM</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-background mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/60 hover:text-background transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-background mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/60 hover:text-background transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-background mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/60 hover:text-background transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <div className="p-4 rounded-xl bg-background/5 border border-background/10">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h5 className="font-medium text-background mb-1">Oklahoma City</h5>
                <p className="text-sm text-background/60">1234 N Western Avenue</p>
                <p className="text-sm text-background/60">Oklahoma City, OK 73118</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-background/5 border border-background/10">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <h5 className="font-medium text-background mb-1">Moore</h5>
                <p className="text-sm text-background/60">5678 S Santa Fe Avenue</p>
                <p className="text-sm text-background/60">Moore, OK 73160</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-background/60">
            <span>© 2024 Quick Urgent Care Oklahoma. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-background/60 hover:text-background transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-background/60 hover:text-background transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-sm text-background/60 hover:text-background transition-colors">
              HIPAA Notice
            </Link>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center text-background/60 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
