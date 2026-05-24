import { useEffect, useRef } from 'react'
import { initHeroAnimations } from '../../animations/scrollReveal'
import Button from '../ui/Button'
import { brand, heroContent } from '../../data/content'
import BrandHighlight from '../ui/BrandHighlight'

export default function Hero({ ready = true }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const cleanup = initHeroAnimations(sectionRef, { ready })
    return cleanup
  }, [ready])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-charcoal"
    >
      <div
        className="hero-bg absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${heroContent.background})` }}
      />
      <div className="absolute inset-0 bg-dark-overlay" />
      <div className="absolute inset-0 bg-hero-radial" />

      <div className="hero-content relative z-10 w-full">
        <div className="section-padding grid gap-12 py-28 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl text-white">
            <p className="hero-line text-xs uppercase tracking-[0.4em] text-gold">
              <BrandHighlight text={brand.name} />
            </p>
            <h1 className="hero-line mt-6 text-4xl md:text-5xl lg:text-6xl font-semibold text-balance">
              {brand.tagline}
            </h1>
            <p className="hero-line mt-6 text-base md:text-lg text-white/80">
              {brand.subheading}
            </p>
            <div className="hero-line mt-10 flex flex-wrap gap-4">
              <Button href="#products" size="lg" className="hero-cta">
                Explore Collection
              </Button>
              <Button href="#contact" variant="outline" size="lg" className="hero-cta">
                Contact Us
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="hero-float absolute -top-10 right-6 w-56 floating-tile overflow-hidden flex flex-col will-change-transform">
              <img
                src={heroContent.floatingTiles[0].image}
                alt={heroContent.floatingTiles[0].title}
                className="h-36 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-charcoal">
                  {heroContent.floatingTiles[0].title}
                </p>
                <p className="text-xs text-charcoal/60">
                  {heroContent.floatingTiles[0].finish}
                </p>
              </div>
            </div>
            <div className="hero-float absolute top-40 -left-6 w-48 floating-tile overflow-hidden flex flex-col will-change-transform">
              <img
                src={heroContent.floatingTiles[1].image}
                alt={heroContent.floatingTiles[1].title}
                className="h-32 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-charcoal">
                  {heroContent.floatingTiles[1].title}
                </p>
                <p className="text-xs text-charcoal/60">
                  {heroContent.floatingTiles[1].finish}
                </p>
              </div>
            </div>
            <div className="hero-float absolute bottom-0 right-10 w-44 floating-tile overflow-hidden flex flex-col will-change-transform">
              <img
                src={heroContent.floatingTiles[2].image}
                alt={heroContent.floatingTiles[2].title}
                className="h-28 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-charcoal">
                  {heroContent.floatingTiles[2].title}
                </p>
                <p className="text-xs text-charcoal/60">
                  {heroContent.floatingTiles[2].finish}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll-hint section-padding pb-10">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
            <span className="h-px w-10 bg-white/40" />
            Scroll to explore
          </div>
        </div>
      </div>
    </section>
  )
}
