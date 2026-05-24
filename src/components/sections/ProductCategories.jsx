import SectionHeader from '../ui/SectionHeader'
import CategoryCard from '../ui/CategoryCard'
import { categories } from '../../data/content'

export default function ProductCategories() {
  return (
    <section id="products" data-section className="section-padding py-20 md:py-28">
      <div className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="Products"
          title="Curated tile categories"
          subtitle="Explore premium surfaces tailored for luxury homes, hospitality, and commercial spaces."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-stagger>
          {categories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  )
}
