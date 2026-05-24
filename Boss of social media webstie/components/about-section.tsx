"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Award, Users, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Strategic Vision',
    description: 'We craft tailored strategies that align with your unique brand identity and goals.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Our commitment to quality ensures premium results that exceed expectations.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We build lasting relationships, treating your success as our own.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Staying ahead of trends to keep you at the forefront of social media.',
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 border border-[#D4AF37]/30 text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-6">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
            <span className="text-white">The Art of</span>{' '}
            <span className="gold-text">Digital Excellence</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Boss of Social Media is a social media agency dedicated to transforming creators, 
            influencers, and brands into digital powerhouses. We combine creativity, 
            strategy, and practical support to deliver exceptional results.
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-[#D4AF37]/30" />
              <div className="absolute inset-8 border border-[#D4AF37]/20" />
              
              {/* Center content */}
              <div className="absolute inset-12 glass-card flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    <div className="w-32 h-32 mx-auto border-2 border-[#D4AF37] flex items-center justify-center mb-6 relative">
                      <span className="text-[#D4AF37] font-serif text-4xl font-bold">B</span>
                      <div className="absolute inset-0 bg-[#D4AF37]/10 animate-pulse" />
                    </div>
                    <h3 className="text-2xl font-serif text-[#D4AF37] mb-2">BOSS OF SOCIAL MEDIA</h3>
                    <p className="text-xs tracking-[0.3em] text-white/50 uppercase">TikTok • Marketing • Production</p>
                  </motion.div>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-[#D4AF37]" />
            </div>
          </motion.div>

          {/* Right side - Features */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="glass-card p-6 group hover:border-[#D4AF37]/50 transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37]/10 transition-colors">
                    <feature.icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
