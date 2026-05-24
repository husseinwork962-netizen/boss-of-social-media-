"use client"

import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { ParticleBackground } from './particle-background'

const heroImages = ['/brand-images/image-1.jpeg', '/brand-images/image-2.jpeg', '/brand-images/image-3.jpeg']

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#080b12] to-[#090909]" />
      <ParticleBackground />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(36,112,255,0.22),transparent_32%),radial-gradient(circle_at_80%_40%,rgba(212,175,55,0.18),transparent_35%),radial-gradient(circle_at_center,_transparent_0%,_black_78%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-6">
            <span className="inline-block px-6 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs tracking-[0.35em] uppercase">
              Boss of Social Media
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-8">
            <span className="text-white">Build Your</span>
            <br />
            <span className="gold-text">Digital Power</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="text-lg md:text-xl text-white/62 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            We help creators, influencers, and brands grow on TikTok and social media through strategy, protection, monetization, marketing, and professional content production.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link href="#services" className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E4A6] text-black font-semibold tracking-wider overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]">
              <span className="relative z-10">EXPLORE SERVICES</span>
            </Link>
            <Link href="#contact" className="px-10 py-4 rounded-full border border-white/15 text-white tracking-wider hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-300">
              CONTACT US
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '500+', label: 'Creators Supported' },
              { value: '24/7', label: 'Agency Support' },
              { value: '100K+', label: 'Coin Targets' },
              { value: '6+', label: 'Core Services' },
            ].map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }} className="text-center lg:text-left">
                <div className="text-3xl md:text-4xl font-serif text-[#D4AF37] mb-2">{stat.value}</div>
                <div className="text-xs text-white/50 tracking-wider uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5 }} className="relative hidden lg:block">
          <div className="absolute -inset-8 bg-gradient-to-br from-[#D4AF37]/20 via-blue-500/10 to-transparent blur-3xl rounded-full" />
          <div className="relative grid grid-cols-2 gap-5">
            {heroImages.map((src, index) => (
              <motion.div key={src} animate={{ y: index % 2 === 0 ? [0, -14, 0] : [0, 14, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }} className={`${index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'} rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 shadow-2xl`}>
                <Image src={src} alt="Boss of Social Media visual" width={900} height={900} className="w-full h-full object-cover" priority={index === 0} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <Link href="#about" className="flex flex-col items-center gap-2 text-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors">
          <span className="text-xs tracking-wider">SCROLL</span>
          <ArrowDown size={20} />
        </Link>
      </motion.div>
    </section>
  )
}
