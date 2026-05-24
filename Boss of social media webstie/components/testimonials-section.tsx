"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Fashion Influencer',
    content: 'Boss of Social Media transformed my social media presence completely. Within 3 months, my engagement tripled and I landed my first major brand deal. Their expertise is unmatched.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Ahmed Hassan',
    role: 'TikTok Creator',
    content: 'The team at Boss of Social Media understands the TikTok algorithm like no one else. They helped me go from 50K to 500K followers with their strategic approach.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Brand Manager',
    content: 'Working with Boss of Social Media for our influencer campaigns was a game-changer. Professional, creative, and results-driven. Highly recommend for any brand.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Michael Chen',
    role: 'Content Creator',
    content: 'The production quality and creative direction from Boss of Social Media is world-class. Every video they produce for me outperforms expectations.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="testimonials" className="relative py-32 bg-[#111] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/20 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 border border-[#D4AF37]/30 text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
            <span className="text-white">What Our</span>{' '}
            <span className="gold-text">Clients Say</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Hear from the creators, influencers, and brands who have experienced 
            the Boss of Social Media difference.
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 relative group hover:border-[#D4AF37]/50 transition-all duration-500"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6">
                <Quote className="w-10 h-10 text-[#D4AF37]/20" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/70 leading-relaxed mb-8 italic">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center">
                  <span className="text-black font-serif font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-serif">{testimonial.name}</h4>
                  <p className="text-xs text-[#D4AF37]/60">{testimonial.role}</p>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
