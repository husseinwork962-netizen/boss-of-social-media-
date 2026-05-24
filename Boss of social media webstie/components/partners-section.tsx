"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const partners = [
  { name: 'TikTok', id: 1 },
  { name: 'Instagram', id: 2 },
  { name: 'YouTube', id: 3 },
  { name: 'Snapchat', id: 4 },
  { name: 'Twitter', id: 5 },
  { name: 'Meta', id: 6 },
  { name: 'Google', id: 7 },
  { name: 'Shopify', id: 8 },
]

export function PartnersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] text-[#D4AF37]/60 uppercase">
            Trusted By Industry Leaders
          </span>
        </motion.div>

        {/* Scrolling logos */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex overflow-hidden"
          >
            <motion.div
              className="flex gap-16 items-center"
              animate={{ x: [0, -1920] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {[...partners, ...partners, ...partners].map((partner, index) => (
                <div
                  key={`${partner.id}-${index}`}
                  className="flex items-center justify-center shrink-0"
                >
                  <div className="px-8 py-4 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors duration-300">
                    <span className="text-xl font-serif text-white/40 hover:text-[#D4AF37] transition-colors duration-300 whitespace-nowrap">
                      {partner.name}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
