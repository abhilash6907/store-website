import { motion } from 'framer-motion'

export default function IconCard({ icon: Icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="stagger-item glass-card group rounded-2xl p-6 text-left transition-shadow duration-500 hover:shadow-glow"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-gold transition-transform duration-500 group-hover:scale-110">
        <Icon size={22} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-white/70">{description}</p>
    </motion.div>
  )
}
