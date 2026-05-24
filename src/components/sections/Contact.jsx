import Button from '../ui/Button'
import SectionHeader from '../ui/SectionHeader'
import { contactInfo } from '../../data/content'
import BrandHighlight from '../ui/BrandHighlight'

export default function Contact() {
  return (
    <section id="contact" data-section className="section-padding py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8" data-reveal="right">
          <SectionHeader
            eyebrow="Contact"
            title="Start your luxury tile journey"
            subtitle="Share your project details and our experts will curate the perfect collection."
          />
          <form className="grid gap-6" data-reveal="blur">
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                className="peer w-full rounded-2xl border border-charcoal/20 bg-white/80 px-4 py-4 text-sm text-charcoal placeholder-transparent focus:border-charcoal focus:outline-none"
                placeholder="Full Name"
              />
              <label
                htmlFor="name"
                className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.2em] text-charcoal/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs"
              >
                Full Name
              </label>
            </div>
            <div className="relative">
              <input
                type="tel"
                id="phone"
                name="phone"
                className="peer w-full rounded-2xl border border-charcoal/20 bg-white/80 px-4 py-4 text-sm text-charcoal placeholder-transparent focus:border-charcoal focus:outline-none"
                placeholder="Phone Number"
              />
              <label
                htmlFor="phone"
                className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.2em] text-charcoal/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs"
              >
                Phone Number
              </label>
            </div>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                className="peer w-full rounded-2xl border border-charcoal/20 bg-white/80 px-4 py-4 text-sm text-charcoal placeholder-transparent focus:border-charcoal focus:outline-none"
                placeholder="Email Address"
              />
              <label
                htmlFor="email"
                className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.2em] text-charcoal/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs"
              >
                Email Address
              </label>
            </div>
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows="5"
                className="peer w-full rounded-2xl border border-charcoal/20 bg-white/80 px-4 py-4 text-sm text-charcoal placeholder-transparent focus:border-charcoal focus:outline-none"
                placeholder="Project Details"
              ></textarea>
              <label
                htmlFor="message"
                className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.2em] text-charcoal/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs"
              >
                Project Details
              </label>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button type="submit" size="lg">
                Send Inquiry
              </Button>
              <Button
                href={`https://wa.me/${contactInfo.whatsapp}`}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </Button>
            </div>
          </form>
        </div>

        <div className="space-y-8" data-reveal="left">
          <div className="rounded-3xl border border-charcoal/10 bg-white/80 p-6 shadow-soft transition-shadow duration-500 hover:shadow-glow" data-reveal="zoom">
            <h3 className="text-lg font-semibold text-charcoal">Showroom</h3>
            <p className="mt-3 text-sm text-charcoal/70">
              <a
                href={contactInfo.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-charcoal"
              >
                <BrandHighlight text={contactInfo.address} className="font-semibold" />
              </a>
            </p>
            <p className="mt-4 text-sm text-charcoal/70">{contactInfo.phone}</p>
            <p className="text-sm text-charcoal/70">{contactInfo.email}</p>
            <a
              href={contactInfo.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-charcoal underline-offset-4 transition hover:text-gold hover:underline"
            >
              View on Google Maps
            </a>
          </div>
          <div className="overflow-hidden rounded-3xl border border-charcoal/10" data-reveal="mask">
            <iframe
              title="Maa Ashapura Tiles map"
              src={contactInfo.mapEmbed}
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
