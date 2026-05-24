import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import TestimonialCard from '../ui/TestimonialCard'
import { testimonials } from '../../data/content'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section data-section className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      <div className="absolute inset-0 bg-grain opacity-20" />
      <div className="section-padding relative z-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Testimonials"
          title="Clients who love the transformation"
          subtitle="Premium spaces crafted with care, precision, and luxurious finishes."
          tone="dark"
        />
        <div className="relative" data-reveal>
          <AnimatePresence mode="wait">
            <TestimonialCard
              key={testimonials[index].name}
              testimonial={testimonials[index]}
            />
          </AnimatePresence>
          <div className="mt-6 flex gap-2">
            {testimonials.map((testimonial, idx) => (
              <button
                key={testimonial.name}
                type="button"
                className={`h-2 w-8 rounded-full transition ${
                  idx === index ? 'bg-gold' : 'bg-white/20'
                }`}
                onClick={() => setIndex(idx)}
                aria-label={`Show testimonial from ${testimonial.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
