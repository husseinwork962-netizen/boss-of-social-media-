"use client"

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Video, DollarSign, CreditCard, Camera, Megaphone, ArrowRight, ShieldCheck } from 'lucide-react'
import { services } from '@/lib/services'

const iconMap = { Video, DollarSign, CreditCard, Camera, Megaphone, ShieldCheck }

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="relative py-32 bg-[#090909] overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,rgba(36,112,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.16),transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)`, backgroundSize: '36px 36px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-6">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
            <span className="text-white">Built for</span>{' '}
            <span className="gold-text">Creator Growth</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Clear, practical services for creators, influencers, and brands who want stronger content, safer accounts, smoother payments, and real social media growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-[1.75rem] border border-white/10 bg-white/[0.045] hover:bg-white/[0.07] hover:border-[#D4AF37]/45 transition-all duration-500 relative overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                  <div className="absolute top-5 left-5 w-12 h-12 rounded-2xl border border-[#D4AF37]/40 bg-black/50 backdrop-blur flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-serif text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-6">
                    {service.short}
                  </p>
                  <ul className="space-y-2 mb-7">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs text-white/45">
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:text-white transition-colors duration-300">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Link href="#contact" className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E4A6] text-black font-semibold tracking-wider hover:shadow-[0_0_40px_rgba(212,175,55,0.45)] transition-all duration-500">
            START YOUR JOURNEY
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
