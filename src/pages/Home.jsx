import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import ProductCategories from '../components/sections/ProductCategories'
import Gallery from '../components/sections/Gallery'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Testimonials from '../components/sections/Testimonials'
import Contact from '../components/sections/Contact'
import Footer from '../components/common/Footer'

export default function Home({ ready = true }) {
  return (
    <>
      <Hero ready={ready} />
      <About />
      <ProductCategories />
      <Gallery />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
