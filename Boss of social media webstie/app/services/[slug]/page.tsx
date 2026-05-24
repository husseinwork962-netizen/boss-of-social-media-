import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { services } from '@/lib/services'

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return {}
  return {
    title: `${service.title} | Boss of Social Media`,
    description: service.short,
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden pt-10 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(36,112,255,0.20),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.18),transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#services" className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:text-white transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" /> Back to services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] text-xs tracking-[0.25em] uppercase mb-6">
                Boss of Social Media Service
              </span>
              <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
                {service.title}
              </h1>
              <p className="text-lg text-white/65 leading-relaxed mb-8 max-w-xl">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/#contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4E4A6] text-black font-semibold tracking-wider hover:shadow-[0_0_35px_rgba(212,175,55,0.45)] transition-all">
                  START NOW <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/#portfolio" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/15 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors">
                  See our style
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#D4AF37]/25 via-white/5 to-blue-500/20 blur-2xl" />
              <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 p-3 shadow-2xl">
                <Image src={service.image} alt={service.title} width={900} height={900} className="w-full rounded-[1.5rem] object-cover" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#080808] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">How we do it</h2>
            <p className="text-white/55 leading-relaxed">A clear process built to keep the work simple, professional, and focused on results.</p>
          </div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {service.steps.map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:border-[#D4AF37]/40 transition-colors">
                <span className="text-[#D4AF37] text-sm tracking-widest">0{index + 1}</span>
                <p className="mt-4 text-white/75 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-[2rem] border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-8">
            <h2 className="text-3xl font-serif text-[#D4AF37] mb-4">What you get</h2>
            <p className="text-white/70 leading-relaxed">{service.outcome}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span className="text-white/75">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
