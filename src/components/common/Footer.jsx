import { brand, navLinks, contactInfo } from '../../data/content'
import BrandHighlight from '../ui/BrandHighlight'
import { RiInstagramLine, RiFacebookCircleLine, RiPinterestLine } from 'react-icons/ri'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="section-padding grid gap-10 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">
            <BrandHighlight text={brand.name} />
          </p>
          <p className="text-sm text-white/70">
            Premium tiles curated for timeless interiors and modern architectural
            spaces.
          </p>
          <div className="flex gap-4 text-gold">
            <button type="button" aria-label="Instagram">
              <RiInstagramLine size={20} />
            </button>
            <button type="button" aria-label="Facebook">
              <RiFacebookCircleLine size={20} />
            </button>
            <button type="button" aria-label="Pinterest">
              <RiPinterestLine size={20} />
            </button>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Quick links</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>{contactInfo.phone}</li>
            <li>{contactInfo.email}</li>
            <li>
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                {contactInfo.address}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        Copyright {new Date().getFullYear()} <BrandHighlight text={brand.name} />.
        All rights reserved.
      </div>
    </footer>
  )
}
