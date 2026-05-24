import { motion } from 'framer-motion'
import { RiWhatsappFill } from 'react-icons/ri'
import { contactInfo } from '../../data/content'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${contactInfo.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-8 left-8 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-glow"
      aria-label="Chat on WhatsApp"
      data-cursor="hover"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.12, y: -4 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-green-400/30"
        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <RiWhatsappFill size={24} className="relative z-10" />
    </motion.a>
  )
}
