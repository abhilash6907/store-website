import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { initScrollReveal } from './animations/scrollReveal'
import useLenis from './hooks/useLenis'
import Navbar from './components/common/Navbar'
import ScrollProgress from './components/common/ScrollProgress'
import LoadingScreen from './components/common/LoadingScreen'
import CursorFollower from './components/common/CursorFollower'
import BackToTop from './components/common/BackToTop'
import WhatsAppButton from './components/common/WhatsAppButton'
import Home from './pages/Home'

function App() {
  useLenis()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1300)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (loading) return undefined

    const timeout = setTimeout(() => {
      initScrollReveal()
    }, 150)

    return () => clearTimeout(timeout)
  }, [loading])

  return (
    <>
      <LoadingScreen isVisible={loading} />
      <CursorFollower />
      <ScrollProgress />
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Home ready={!loading} />
      </motion.main>
      <BackToTop />
      <WhatsAppButton />
    </>
  )
}

export default App
