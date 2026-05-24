import SectionHeader from '../ui/SectionHeader'
import StatCounter from '../ui/StatCounter'
import { aboutContent, stats } from '../../data/content'
import BrandHighlight from '../ui/BrandHighlight'

const highlights = [
  'Premium quality tiles with luxury finishes',
  'Trusted service from selection to delivery',
  'Modern designs curated for timeless interiors',
  'Affordable pricing with premium craftsmanship',
]

export default function About() {
  const [primaryImage, ...secondaryImages] = aboutContent.images

  return (
    <section id="about" data-section className="section-padding py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative" data-reveal="left">
          <div className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
            <div
              className="overflow-hidden rounded-3xl md:row-span-2"
              data-reveal="mask"
            >
              <img
                src={primaryImage.src}
                alt={primaryImage.alt}
                className="h-full min-h-[280px] w-full object-cover shadow-soft transition duration-700 hover:scale-105 md:min-h-[480px]"
                loading="lazy"
              />
            </div>
            {secondaryImages.map((image, index) => (
              <div
                key={image.alt}
                className="overflow-hidden rounded-3xl"
                data-reveal="zoom"
                data-reveal-delay={index * 0.1}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-44 w-full object-cover shadow-soft transition duration-700 hover:scale-105 md:h-full md:min-h-[232px]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div
            className="absolute -bottom-6 left-6 rounded-2xl bg-white/80 px-5 py-3 text-xs uppercase tracking-[0.3em] text-charcoal shadow-soft backdrop-blur-md"
            data-reveal="blur"
            data-reveal-delay="0.2"
          >
            Premium craftsmanship
          </div>
        </div>
        <div className="space-y-8" data-reveal="right">
          <SectionHeader
            eyebrow="About us"
            title={aboutContent.title}
            subtitle={
              <BrandHighlight text={aboutContent.description} className="font-semibold" />
            }
          />
          <ul className="grid gap-3 text-sm text-charcoal/70">
            {highlights.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-3"
                data-reveal
                data-reveal-delay={index * 0.08}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <div className="grid gap-6 md:grid-cols-3" data-stagger>
            {stats.map((stat) => (
              <div key={stat.label} className="stagger-item">
                <StatCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
