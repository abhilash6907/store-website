import { useEffect, useState } from 'react'
import { RiCloseLine, RiMenu3Line } from 'react-icons/ri'
import { brand, navLinks } from '../../data/content'
import BrandHighlight from '../ui/BrandHighlight'
import Button from '../ui/Button'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 z-40 w-full transition-all duration-500 ease-out ${
        scrolled
          ? 'nav-glass border-b border-white/20 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <div className="section-padding flex h-20 items-center justify-between">
        <a href="#home" className="text-base font-semibold text-charcoal">
          <BrandHighlight text={brand.name} />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-underline text-sm uppercase tracking-[0.2em] text-charcoal/80 transition-colors duration-300 hover:text-charcoal"
              data-cursor="hover"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Button href="#contact" variant="primary" size="sm">
            Book Consultation
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <RiCloseLine size={24} /> : <RiMenu3Line size={24} />}
        </button>
      </div>

      {open && (
        <div className="nav-glass border-t border-white/10 md:hidden">
          <div className="section-padding flex flex-col gap-6 pb-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-underline text-sm uppercase tracking-[0.2em] text-charcoal/80"
                onClick={() => setOpen(false)}
                data-cursor="hover"
              >
                {link.label}
              </a>
            ))}
            <Button href="#contact" variant="primary" size="sm">
              Book Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
