"use client"

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, MessageCircle, Instagram, MapPin, Mail, Phone } from 'lucide-react'

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hello Boss of Social Media, my name is ${formData.name}.\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage: ${formData.message}`
    window.open(`https://wa.me/96178884505?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <section id="contact" className="relative py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#D4AF37]/5 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 border border-[#D4AF37]/30 text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-6">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6">
            <span className="text-white">Let&apos;s Create</span>{' '}
            <span className="gold-text">Together</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
            Ready to elevate your digital presence? Get in touch with our team 
            and let&apos;s discuss how we can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs text-[#D4AF37]/60 tracking-wider uppercase mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#D4AF37]/60 tracking-wider uppercase mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#D4AF37]/60 tracking-wider uppercase mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-[#D4AF37]/60 tracking-wider uppercase mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8962F] text-black font-semibold tracking-wider hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-500"
              >
                SEND MESSAGE
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Quick contact cards */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-serif text-[#D4AF37] mb-6">Quick Contact</h3>
              <div className="space-y-4">
                <a
                  href="https://wa.me/96178884505"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#1a1a1a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#25D366]/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-white group-hover:text-[#D4AF37] transition-colors">WhatsApp</p>
                    <p className="text-xs text-white/50">Chat with us instantly</p>
                  </div>
                </a>
                <a
                  href="https://instagram.com/ramitayar1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#1a1a1a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#E4405F]/10 flex items-center justify-center">
                    <Instagram className="w-5 h-5 text-[#E4405F]" />
                  </div>
                  <div>
                    <p className="text-white group-hover:text-[#D4AF37] transition-colors">Instagram</p>
                    <p className="text-xs text-white/50">@ramitayar1</p>
                  </div>
                </a>
                <a
                  href="https://tiktok.com/@ramitayar1_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-[#1a1a1a] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white group-hover:text-[#D4AF37] transition-colors">TikTok</p>
                    <p className="text-xs text-white/50">@ramitayar1_</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact details */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-serif text-[#D4AF37] mb-6">Contact Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-white/70">contact@bossofmedia.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-white/70">+961 78 884 505</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-white/70">Beirut, Lebanon</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
