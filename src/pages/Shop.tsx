import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Filter } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Birthday', 'Wedding', 'Corporate', 'Thank You', 'Seasonal']

const products = [
  {
    id: 1,
    name: 'Blush Garden Bouquet',
    price: '₹2,499',
    category: 'Birthday',
    image: '/images/shop_birthday.jpg',
    description: 'Soft pink peonies with white roses and gold-dusted eucalyptus',
  },
  {
    id: 2,
    name: 'Eternal White Collection',
    price: '₹3,999',
    category: 'Wedding',
    image: '/images/gallery_1.jpg',
    description: 'Pure white garden roses with trailing silk ribbon',
  },
  {
    id: 3,
    name: 'The Executive Hamper',
    price: '₹5,499',
    category: 'Corporate',
    image: '/images/corporate_gift.jpg',
    description: 'Branded luxury box with orchids and gourmet selection',
  },
  {
    id: 4,
    name: 'Autumn Harvest Arrangement',
    price: '₹3,299',
    category: 'Seasonal',
    image: '/images/collection_seasonal.jpg',
    description: 'Deep burgundy dahlias with burnt orange roses and pampas',
  },
  {
    id: 5,
    name: 'Gratitude Garden',
    price: '₹1,999',
    category: 'Thank You',
    image: '/images/collection_fresh.jpg',
    description: 'Pastel pink and cream roses with fresh eucalyptus',
  },
  {
    id: 6,
    name: 'Champagne & Roses Box',
    price: '₹6,999',
    category: 'Birthday',
    image: '/images/collection_giftbox.jpg',
    description: 'Luxury gift box with roses, macarons, and champagne',
  },
  {
    id: 7,
    name: 'Ceremony Arch Flowers',
    price: '₹15,999',
    category: 'Wedding',
    image: '/images/collection_events.jpg',
    description: 'Full floral arch with cascading white roses and peonies',
  },
  {
    id: 8,
    name: 'Midnight Rose',
    price: '₹1,799',
    category: 'Thank You',
    image: '/images/single_stem.jpg',
    description: 'Dramatic dark red rose arrangement for intimate moments',
  },
]

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef<HTMLDivElement>(null)

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.product-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card as Element,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory])

  const whatsappLink = (productName: string) => {
    const encoded = encodeURIComponent(`Hi Fiore, I'd like to enquire about ${productName}`)
    return `https://wa.me/919999999999?text=${encoded}`
  }

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Header */}
      <div className="container-main section-padding pb-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Curated Selection</p>
          <h1 className="font-display text-5xl md:text-6xl text-[#2C2C2A] mb-6">Shop</h1>
          <p className="font-body text-base text-[#A89070] leading-relaxed">
            Browse our collection of fresh bouquets, bespoke gift boxes, and seasonal arrangements. 
            Each piece is handcrafted with intention and delivered with care.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="container-main pb-12">
        <div className="flex items-center gap-3 mb-4">
          <Filter size={16} className="text-[#A89070]" />
          <span className="font-body text-xs tracking-[0.2em] uppercase text-[#A89070]">Filter by Occasion</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-body text-sm tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#1F3633] text-[#F9F6F2]'
                  : 'bg-transparent border border-[#C8B89B] text-[#2C2C2A] hover:bg-[#C8B89B] hover:text-[#F9F6F2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-main pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card group"
            >
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-4 bg-[#EBDDD1]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3633]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <a
                    href={whatsappLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full text-center text-sm py-3 flex items-center justify-center gap-2"
                  >
                    Order via WhatsApp <ArrowRight size={14} />
                  </a>
                </div>
              </div>
              <div className="px-1">
                <span className="font-body text-xs tracking-[0.15em] uppercase text-[#C8B89B]">
                  {product.category}
                </span>
                <h3 className="font-display text-xl text-[#2C2C2A] mt-1 mb-1">{product.name}</h3>
                <p className="font-body text-sm text-[#A89070] mb-2">{product.description}</p>
                <p className="font-display text-lg text-[#1F3633]">{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="font-display text-2xl text-[#A89070]">No products found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="btn-gold mt-4"
            >
              View All Products
            </button>
          </div>
        )}
      </div>

      {/* Bespoke CTA */}
      <div className="bg-[#1F3633] section-padding">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-[#F9F6F2] mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="font-body text-base text-[#C8B89B] mb-8">
            Let us create something uniquely yours. Our bespoke service allows you 
            to customise every detail of your floral gift.
          </p>
          <Link to="/bespoke" className="btn-gold inline-flex items-center gap-2">
            Explore Bespoke Gifting <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
