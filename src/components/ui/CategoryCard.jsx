import { motion } from 'framer-motion'

export default function CategoryCard({ title, description, image }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="stagger-item glow-border group relative min-h-[320px] overflow-hidden rounded-2xl bg-white/80 shadow-soft transition-shadow duration-500 hover:shadow-glow"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent transition-opacity duration-500 group-hover:from-charcoal/80" />
      </div>
      <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-end p-6 text-left text-white">
        <h3 className="text-xl font-semibold transition-transform duration-500 group-hover:translate-y-[-2px]">
          {title}
        </h3>
        <p className="mt-2 text-sm text-white/80 transition-opacity duration-500 group-hover:text-white/95">
          {description}
        </p>
      </div>
    </motion.div>
  )
}
