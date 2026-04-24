import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/hero_floral.jpg', title: 'The Signature Collection', category: 'Bouquets' },
  { src: '/images/collection_fresh.jpg', title: 'Pastel Dreams', category: 'Bouquets' },
  { src: '/images/collection_giftbox.jpg', title: 'Champagne & Roses', category: 'Gift Boxes' },
  { src: '/images/collection_seasonal.jpg', title: 'Autumn Harvest', category: 'Seasonal' },
  { src: '/images/collection_events.jpg', title: 'Garden Wedding Arch', category: 'Events' },
  { src: '/images/bespoke_hamper.jpg', title: 'Luxury Hamper', category: 'Bespoke' },
  { src: '/images/celebration_table.jpg', title: 'Table Styling', category: 'Events' },
  { src: '/images/single_stem.jpg', title: 'The Midnight Rose', category: 'Bouquets' },
  { src: '/images/corporate_gift.jpg', title: 'Executive Gifting', category: 'Corporate' },
  { src: '/images/gallery_1.jpg', title: 'Bridal Bouquet', category: 'Weddings' },
  { src: '/images/gallery_2.jpg', title: 'Lavender & Roses', category: 'Bouquets' },
  { src: '/images/gallery_3.jpg', title: 'Peony Perfection', category: 'Bouquets' },
  { src: '/images/gallery_4.jpg', title: 'Orchid Installation', category: 'Installations' },
  { src: '/images/gallery_5.jpg', title: 'The Art of Tying', category: 'Behind the Scenes' },
  { src: '/images/shop_birthday.jpg', title: 'Birthday Box', category: 'Gift Boxes' },
]

const categories = ['All', 'Bouquets', 'Gift Boxes', 'Events', 'Weddings', 'Bespoke', 'Corporate', 'Seasonal', 'Installations']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gallery-masonry-item').forEach((item, i) => {
        gsap.fromTo(
          item as Element,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.05,
            scrollTrigger: {
              trigger: item as Element,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory])

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxIndex(null)
    document.body.style.overflow = 'auto'
  }

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (lightboxIndex === null) return
    if (direction === 'prev') {
      setLightboxIndex(lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1)
    } else {
      setLightboxIndex(lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1)
    }
  }

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Header */}
      <div className="container-main section-padding pb-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Visual Stories</p>
          <h1 className="font-display text-5xl md:text-6xl text-[#2C2C2A] mb-6">Gallery</h1>
          <p className="font-body text-base text-[#A89070] leading-relaxed">
            A curated collection of our finest creations. Each image tells the story 
            of a moment we were honoured to be part of.
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="container-main pb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-body text-sm tracking-wide transition-all duration-300 ${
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

      {/* Masonry Grid */}
      <div className="container-main pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredImages.map((image, i) => (
            <div
              key={i}
              className="gallery-masonry-item break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer"
              onClick={() => openLightbox(i)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F3633]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="font-body text-xs tracking-[0.15em] uppercase text-[#C8B89B]">
                  {image.category}
                </span>
                <h3 className="font-display text-lg text-[#F9F6F2]">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1F3633]/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-[#F9F6F2] hover:text-[#C8B89B] transition-colors z-10"
            onClick={closeLightbox}
          >
            <X size={32} />
          </button>

          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 text-[#F9F6F2] hover:text-[#C8B89B] transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox('prev')
            }}
          >
            <ChevronLeft size={40} />
          </button>

          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#F9F6F2] hover:text-[#C8B89B] transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox('next')
            }}
          >
            <ChevronRight size={40} />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <span className="font-body text-xs tracking-[0.15em] uppercase text-[#C8B89B]">
                {filteredImages[lightboxIndex].category}
              </span>
              <h3 className="font-display text-xl text-[#F9F6F2] mt-1">
                {filteredImages[lightboxIndex].title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
