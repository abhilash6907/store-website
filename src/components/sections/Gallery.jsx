import { useMemo, useState } from 'react'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'
import SectionHeader from '../ui/SectionHeader'
import Button from '../ui/Button'
import { featuredStrip, galleryFilters, galleryItems } from '../../data/content'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return galleryItems
    return galleryItems.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="gallery" data-section className="section-padding py-20 md:py-28">
      <div className="flex flex-col gap-10">
        <SectionHeader
          eyebrow="Featured tiles"
          title="Signature finishes in focus"
          subtitle="A cinematic gallery of textures, colors, and surfaces designed to elevate every project."
        />

        <div className="flex flex-wrap gap-3" data-reveal="blur">
          {galleryFilters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </Button>
          ))}
        </div>

        <div
          className="rounded-3xl border border-charcoal/10 bg-soft-gradient p-6"
          data-reveal="zoom"
        >
          <div className="flex gap-4 overflow-x-auto pb-2" data-stagger>
            {featuredStrip.map((item) => (
              <div
                key={item.title}
                className="stagger-item group min-w-[220px] flex-1 overflow-hidden rounded-2xl bg-white/80 shadow-soft transition-shadow duration-500 hover:shadow-glow"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-44 w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-charcoal">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <PhotoProvider>
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
            {filteredItems.map((item, index) => (
              <PhotoView key={item.title} src={item.image}>
                <div className="group mb-6 break-inside-avoid overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-500 hover:shadow-glow">
                  <div
                    className="relative overflow-hidden"
                    data-reveal="mask"
                    data-reveal-delay={index % 3 * 0.05}
                    data-parallax={index % 2 === 0 ? '0.15' : '0.1'}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <div className="absolute bottom-4 left-4 translate-y-2 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="text-sm uppercase tracking-[0.3em] text-gold">
                        {item.category}
                      </p>
                      <p className="text-lg font-semibold">{item.title}</p>
                    </div>
                  </div>
                </div>
              </PhotoView>
            ))}
          </div>
        </PhotoProvider>
      </div>
    </section>
  )
}
