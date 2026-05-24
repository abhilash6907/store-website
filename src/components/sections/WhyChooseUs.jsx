import {
  RiAwardLine,
  RiCustomerService2Line,
  RiPriceTag3Line,
  RiSparkling2Line,
  RiTruckLine,
} from 'react-icons/ri'
import SectionHeader from '../ui/SectionHeader'
import IconCard from '../ui/IconCard'
import { whyChoose } from '../../data/content'

const iconMap = {
  RiAwardLine,
  RiSparkling2Line,
  RiPriceTag3Line,
  RiTruckLine,
  RiCustomerService2Line,
}

export default function WhyChooseUs() {
  return (
    <section data-section className="relative overflow-hidden bg-charcoal py-20 md:py-28">
      <div className="absolute inset-0 bg-grain opacity-20" />
      <div className="section-padding relative z-10">
        <div className="max-w-3xl">
          <SectionHeader
            eyebrow="Why choose us"
            title="Luxury service with artisan precision"
            subtitle="From premium materials to expert guidance, we deliver a refined showroom experience."
            tone="dark"
          />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-stagger>
          {whyChoose.map((item) => (
            <IconCard
              key={item.title}
              icon={iconMap[item.icon]}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
