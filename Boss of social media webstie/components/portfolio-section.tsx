"use client"

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

const portfolioItems = [
  { id: 1, title: 'TikTok Agency Announcement', category: 'TikTok Agency', views: 'Creator Growth', description: 'Clear social creative for agency recruitment and creator onboarding.', image: '/brand-images/image-1.jpeg' },
  { id: 2, title: 'Cashback Campaign', category: 'Monetization', views: '100K Coin Target', description: 'Campaign visual explaining creator rewards in a simple way.', image: '/brand-images/image-2.jpeg' },
  { id: 3, title: 'Money Withdrawal Visual', category: 'Payments', views: 'Lebanon Rates', description: 'Trust-focused design for TikTok withdrawal services.', image: '/brand-images/image-3.jpeg' },
  { id: 4, title: 'Account Protection', category: 'Security', views: 'Ban Prevention', description: 'Visual direction for protecting accounts from bans and restrictions.', image: '/brand-images/image-4.jpeg' },
  { id: 5, title: 'Marketing Services', category: 'Marketing', views: 'Brand Growth', description: 'Campaign-ready design for social media marketing services.', image: '/brand-images/image-5.jpeg' },
  { id: 6, title: 'Shooting Sessions & Ads', category: 'Production', views: 'Creative Assets', description: 'Content production visuals for reels, ads, and brand shoots.', image: '/brand-images/image-6.jpeg' },
]

const categories = ['All', 'TikTok Agency', 'Monetization', 'Payments', 'Security', 'Marketing', 'Production']

export function PortfolioSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredItems = activeCategory === 'All' ? portfolioItems : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section id="portfolio" className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-6">Portfolio</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6"><span className="text-white">Visuals That</span>{' '}<span className="gold-text">Fit Your Brand</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">A cleaner showcase built around your uploaded campaign style, with bold social-first visuals and clear service messaging.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)} className={`px-4 py-2 rounded-full text-xs tracking-wider transition-all duration-300 ${activeCategory === category ? 'bg-[#D4AF37] text-black' : 'border border-white/10 text-white/60 hover:border-[#D4AF37] hover:text-[#D4AF37]'}`}>{category.toUpperCase()}</button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, scale: 0.94 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: index * 0.08 }} className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/[0.04] hover:border-[#D4AF37]/50 transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute top-5 left-5 px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur text-xs text-[#D4AF37]">{item.category}</div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[#D4AF37] text-sm mb-2">{item.views}</p>
                  <h3 className="text-xl font-serif text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed mb-4">{item.description}</p>
                  <Link href="#contact" className="inline-flex items-center gap-2 text-sm text-white hover:text-[#D4AF37] transition-colors">Start similar project <ExternalLink className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
