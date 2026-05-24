import { motion } from 'framer-motion'
import { RiStarFill } from 'react-icons/ri'

export default function TestimonialCard({ testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="glass-card rounded-3xl p-8 text-left text-white"
    >
      <div className="flex items-center gap-3">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-12 w-12 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-base font-semibold">{testimonial.name}</p>
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">
            {testimonial.role}
          </p>
        </div>
      </div>
      <p className="mt-6 text-lg text-white/85">“{testimonial.quote}”</p>
      <div className="mt-6 flex gap-1 text-gold">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <RiStarFill key={index} />
        ))}
      </div>
    </motion.div>
  )
}
