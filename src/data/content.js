const pexels = (id, width = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

export const brand = {
  name: 'Maa Ashapura Tiles',
  tagline: 'Premium Tiles For Modern Spaces',
  subheading:
    'Stylish, durable and elegant tiles for every home and commercial project.',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const heroContent = {
  background: pexels(1571463, 2000),
  floatingTiles: [
    {
      title: 'Calacatta Gold',
      finish: 'Polished marble',
      image: pexels(2724748, 800),
    },
    {
      title: 'Tuscan Beige',
      finish: 'Warm matte stone',
      image: pexels(1080721, 800),
    },
    {
      title: 'Graphite Noir',
      finish: 'Textured slate',
      image: pexels(1090638, 800),
    },
  ],
}

export const aboutContent = {
  images: [
    {
      src: pexels(1571461, 1600),
      alt: 'Luxury tile showroom interior',
    },
    {
      src: pexels(1571462, 1200),
      alt: 'Premium tile collection on display',
    },
    {
      src: pexels(276551, 1200),
      alt: 'Marble tile finishes in showroom',
    },
  ],
  title: 'Crafted for timeless interiors',
  description:
    'Maa Ashapura Tiles curates refined surfaces for luxury homes, boutique hospitality, and modern commercial spaces. Our collections balance performance, longevity, and sophisticated design with attentive service from selection to delivery.',
}

export const stats = [
  { label: 'Years Experience', value: 18, suffix: '+' },
  { label: 'Happy Customers', value: 3200, suffix: '+' },
  { label: 'Tile Collections', value: 140, suffix: '+' },
]

export const categories = [
  {
    title: 'Floor Tiles',
    description: 'Elegant finishes built for high-traffic luxury spaces.',
    image: pexels(1080721),
  },
  {
    title: 'Wall Tiles',
    description: 'Statement surfaces with sculpted textures and depth.',
    image: pexels(1090638),
  },
  {
    title: 'Bathroom Tiles',
    description: 'Spa-grade serenity with anti-slip finishes.',
    image: pexels(1910472),
  },
  {
    title: 'Kitchen Tiles',
    description: 'Heat-resistant surfaces with premium sheen.',
    image: pexels(1571460),
  },
  {
    title: 'Marble Finish Tiles',
    description: 'Classic marble aesthetics with durable performance.',
    image: pexels(2724748),
  },
  {
    title: 'Outdoor Tiles',
    description: 'Weather-ready textures for patios and facades.',
    image: pexels(323705),
  },
]

export const galleryFilters = [
  'All',
  'Floor',
  'Wall',
  'Bathroom',
  'Kitchen',
  'Marble',
  'Outdoor',
]

export const galleryItems = [
  {
    title: 'Ivory Vein Marble',
    category: 'Marble',
    image: pexels(2724748),
  },
  {
    title: 'Gold Veined Accent',
    category: 'Marble',
    image: pexels(1535169),
  },
  {
    title: 'Carrara White Marble',
    category: 'Marble',
    image: pexels(276724),
  },
  {
    title: 'Charcoal Mosaic Wall',
    category: 'Wall',
    image: pexels(1090638),
  },
  {
    title: 'Slate Feature Wall',
    category: 'Wall',
    image: pexels(1080696),
  },
  {
    title: 'Geometric Wall Pattern',
    category: 'Wall',
    image: pexels(259410),
  },
  {
    title: 'Warm Sandstone Floor',
    category: 'Floor',
    image: pexels(1080721),
  },
  {
    title: 'Soft Beige Living Room',
    category: 'Floor',
    image: pexels(1571463),
  },
  {
    title: 'Herringbone Wood Look',
    category: 'Floor',
    image: pexels(1571453),
  },
  {
    title: 'Modern White Kitchen',
    category: 'Kitchen',
    image: pexels(1571460),
  },
  {
    title: 'Grey Cabinet Kitchen',
    category: 'Kitchen',
    image: pexels(2089698),
  },
  {
    title: 'Open Plan Kitchen',
    category: 'Kitchen',
    image: pexels(2724749),
  },
  {
    title: 'White Tiled Bathroom',
    category: 'Bathroom',
    image: pexels(1457842),
  },
  {
    title: 'Luxury Spa Bathroom',
    category: 'Bathroom',
    image: pexels(1910472),
  },
  {
    title: 'Contemporary Bath Suite',
    category: 'Bathroom',
    image: pexels(1454804),
  },
  {
    title: 'Stone Patio Deck',
    category: 'Outdoor',
    image: pexels(323705),
  },
  {
    title: 'Outdoor Stone Path',
    category: 'Outdoor',
    image: pexels(259588),
  },
  {
    title: 'Garden Terrace Tiles',
    category: 'Outdoor',
    image: pexels(1571468),
  },
]

export const featuredStrip = [
  {
    title: 'Luxe Marble',
    image: pexels(2724748, 1000),
  },
  {
    title: 'Designer Wall',
    image: pexels(1080696, 1000),
  },
  {
    title: 'Spa Bathroom',
    image: pexels(1910472, 1000),
  },
  {
    title: 'Outdoor Stone',
    image: pexels(323705, 1000),
  },
]

export const whyChoose = [
  {
    title: 'Premium Quality',
    description: 'Carefully sourced tiles that withstand daily luxury use.',
    icon: 'RiAwardLine',
  },
  {
    title: 'Latest Designs',
    description: 'Global trends curated for refined interior narratives.',
    icon: 'RiSparkling2Line',
  },
  {
    title: 'Affordable Price',
    description: 'Premium finishes with transparent, honest pricing.',
    icon: 'RiPriceTag3Line',
  },
  {
    title: 'Fast Delivery',
    description: 'Reliable fulfillment with white-glove coordination.',
    icon: 'RiTruckLine',
  },
  {
    title: 'Expert Support',
    description: 'Design guidance and technical expertise at every step.',
    icon: 'RiCustomerService2Line',
  },
]

export const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Luxury Apartment Owner',
    quote:
      'The marble-finish tiles transformed our space. Every detail feels curated and premium.',
    rating: 5,
    image: pexels(2379004, 400),
  },
  {
    name: 'Neha Patel',
    role: 'Interior Designer',
    quote:
      'Unmatched selection and reliable delivery. The showroom experience is truly cinematic.',
    rating: 5,
    image: pexels(774909, 400),
  },
  {
    name: 'Rohan Sharma',
    role: 'Boutique Hotel Founder',
    quote:
      'Our lobby and suites now feel elevated. The team guided us with precision and care.',
    rating: 5,
    image: pexels(1222271, 400),
  },
]

export const contactInfo = {
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@maaashapuratiles.com',
  address: 'Maa Ashapura Tiles, Navrangpura, Ahmedabad, Gujarat 380009',
  mapUrl:
    'https://www.google.com/maps/place/Maa+Ashapura+Tiles/@23.0351497,72.5661185,17z/data=!4m6!3m5!1s0x3bbfeb670187dabd:0x28612bd2d61ffcbd!8m2!3d23.0351497!4d72.5661185!16s%2Fg%2F11lt59lffp',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14686.760232077908!2d72.5661185!3d23.0351497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfeb670187dabd%3A0x28612bd2d61ffcbd!2sMaa%20Ashapura%20Tiles!5e0!3m2!1sen!2sin!4v1748092800000!5m2!1sen!2sin',
}
