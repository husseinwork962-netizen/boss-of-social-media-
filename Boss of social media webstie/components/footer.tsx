"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Instagram, MessageCircle, ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-black py-16 overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 border-2 border-[#D4AF37] flex items-center justify-center">
                <span className="text-[#D4AF37] font-serif text-xl font-bold">B</span>
              </div>
              <div>
                <h3 className="text-lg font-serif tracking-widest text-[#D4AF37]">BOSS OF SOCIAL MEDIA</h3>
                <p className="text-[10px] tracking-[0.3em] text-[#D4AF37]/60 uppercase">TikTok & Creator Services</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-md mb-6">
              Social media agency dedicated to transforming creators, 
              influencers, and brands into digital powerhouses. Your vision, our expertise.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/ramitayar1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-300"
              >
                <Instagram className="w-4 h-4 text-[#D4AF37]" />
              </a>
              <a
                href="https://tiktok.com/@ramitayar1_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-300"
              >
                <svg className="w-4 h-4 text-[#D4AF37]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/96178884505"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#D4AF37] font-serif text-sm tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#D4AF37] font-serif text-sm tracking-wider uppercase mb-6">Services</h4>
            <ul className="space-y-3">
              {['TikTok Agency', 'Creator Monetization', 'SMM Panel', 'Video Production', 'Marketing', 'Account Protection'].map((service) => (
                <li key={service}>
                  <span className="text-white/50 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#D4AF37]/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Boss of Social Media. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="flex items-center gap-2 text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors text-xs"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
