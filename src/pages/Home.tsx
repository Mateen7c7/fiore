import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Star, Heart, Truck, Sparkles, ChevronRight } from 'lucide-react'
import PetalCanvas from '../components/PetalCanvas'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const statementRef = useRef<HTMLDivElement>(null)
  const collectionsRef = useRef<HTMLDivElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const bespokeRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const corporateRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        '.hero-title',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.8, ease: 'power3.out', delay: 0.3 }
      )
      gsap.fromTo(
        '.hero-subtitle',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.8 }
      )
      gsap.fromTo(
        '.hero-buttons',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 1.2 }
      )
      gsap.fromTo(
        '.scroll-indicator',
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 2 }
      )

      // Statement section
      gsap.fromTo(
        '.statement-text',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 80%',
            end: 'top 40%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Collections section
      gsap.utils.toArray('.collection-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: collectionsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Experience pills
      gsap.utils.toArray('.experience-pill').forEach((pill, i) => {
        gsap.fromTo(
          pill as Element,
          { opacity: 0, y: 60, rotation: (i - 1) * 3 },
          {
            opacity: 1,
            y: 0,
            rotation: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.6)',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: experienceRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Bespoke section
      gsap.fromTo(
        '.bespoke-image',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bespokeRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )
      gsap.fromTo(
        '.bespoke-text',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: bespokeRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Gallery images
      gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.fromTo(
          item as Element,
          { opacity: 0, scale: 1.1 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power2.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Testimonials
      gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Corporate section
      gsap.fromTo(
        '.corporate-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: corporateRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative">
      {/* Floating Petal Background */}
      <PetalCanvas />

      {/* ===== HERO SECTION ===== */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, rgba(31,54,51,0.3), rgba(31,54,51,0.9))' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero_floral.jpg)', zIndex: -2 }}
        />
        <div className="absolute inset-0 bg-[#1F3633] opacity-60" style={{ zIndex: -1 }} />

        <div className="container-main text-center relative z-10 pt-20">
          <p className="hero-subtitle font-body text-sm tracking-[0.3em] uppercase text-[#C8B89B] mb-6">
            Fresh Flowers & Bespoke Luxury Gifting
          </p>
          <h1 className="hero-title font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F9F6F2] leading-tight mb-8">
            Where every petal is<br />
            <span className="italic">chosen with intention</span>
          </h1>
          <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
            <Link to="/shop" className="btn-gold flex items-center gap-2">
              Explore Collections <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-gentle">
          <span className="font-body text-xs tracking-[0.2em] uppercase text-[#C8B89B]">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C8B89B] to-transparent" />
        </div>
      </section>

      {/* ===== SIGNATURE STATEMENT ===== */}
      <section
        ref={statementRef}
        className="relative bg-[#F9F6F2] section-padding"
      >
        <div className="container-main max-w-4xl mx-auto text-center">
          <div className="line-divider mx-auto mb-10" />
          <h2 className="statement-text font-display text-3xl sm:text-4xl md:text-5xl text-[#2C2C2A] leading-snug">
            "Crafted for moments that deserve<br />
            <span className="italic text-[#C8B89B]">more than ordinary.</span>"
          </h2>
          <p className="statement-text font-body text-sm text-[#A89070] tracking-[0.2em] uppercase mt-8">
            — The Fiore Philosophy
          </p>
        </div>
      </section>

      {/* ===== FEATURED COLLECTIONS ===== */}
      <section
        ref={collectionsRef}
        className="relative bg-[#F9F6F2] section-padding pt-0"
      >
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Discover</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">Featured Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                image: '/images/collection_fresh.jpg',
                title: 'Fresh Bouquets',
                desc: 'Hand-tied seasonal arrangements',
                link: '/shop',
              },
              {
                image: '/images/collection_giftbox.jpg',
                title: 'Bespoke Gift Boxes',
                desc: 'Curated luxury gifting experiences',
                link: '/bespoke',
              },
              {
                image: '/images/collection_seasonal.jpg',
                title: 'Seasonal Edits',
                desc: 'Limited edition floral stories',
                link: '/shop',
              },
              {
                image: '/images/collection_events.jpg',
                title: 'Events & Weddings',
                desc: 'Bespoke celebration styling',
                link: '/corporate',
              },
            ].map((collection) => (
              <Link
                key={collection.title}
                to={collection.link}
                className="collection-card group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3633] via-transparent to-transparent opacity-70" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl text-[#F9F6F2] mb-1">{collection.title}</h3>
                  <p className="font-body text-sm text-[#C8B89B]">{collection.desc}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F9F6F2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <ChevronRight size={18} className="text-[#1F3633]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== THE FIORE EXPERIENCE ===== */}
      <section
        ref={experienceRef}
        className="relative bg-[#EBDDD1] section-padding overflow-hidden"
      >
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#A89070] mb-4">Why Choose Us</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">The Fiore Experience</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: <Heart size={28} />,
                title: 'Freshness Guaranteed',
                desc: 'Every stem is hand-selected at peak bloom, sourced from trusted growers who share our passion for excellence.',
              },
              {
                icon: <Sparkles size={28} />,
                title: 'Bespoke Arrangements',
                desc: 'No two creations are alike. Each arrangement is designed exclusively for your moment, your person, your story.',
              },
              {
                icon: <Truck size={28} />,
                title: 'Same-Day Delivery',
                desc: 'Need it today? We offer same-day delivery across Hyderabad, ensuring your gift arrives as fresh as when it left our studio.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="experience-pill glass-pill p-8 text-center hover:shadow-xl transition-shadow duration-500"
              >
                <div className="w-14 h-14 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl text-[#2C2C2A] mb-4">{item.title}</h3>
                <p className="font-body text-sm text-[#A89070] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BESPOKE GIFTING SPOTLIGHT ===== */}
      <section
        ref={bespokeRef}
        className="relative bg-[#F9F6F2] section-padding"
      >
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bespoke-image relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="/images/bespoke_hamper.jpg"
                  alt="Bespoke gifting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#EBDDD1] rounded-full flex items-center justify-center">
                <span className="font-display text-lg text-[#2C2C2A] text-center leading-tight">
                  Custom<br />Curated
                </span>
              </div>
            </div>

            <div className="bespoke-text lg:pl-8">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Personalised Gifting</p>
              <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A] mb-6">
                Bespoke Gifting<br />
                <span className="italic text-[#C8B89B]">made for them</span>
              </h2>
              <p className="font-body text-base text-[#A89070] leading-relaxed mb-8 max-w-md">
                From handwritten notes to curated selections of their favourites, 
                our bespoke gifting service transforms a simple gesture into an 
                unforgettable experience. Tell us their story, and we'll craft the 
                perfect expression of your sentiment.
              </p>
              <Link to="/bespoke" className="btn-gold inline-flex items-center gap-2">
                Start Your Bespoke Order <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY TEASER ===== */}
      <section
        ref={galleryRef}
        className="relative bg-[#1F3633] section-padding"
      >
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Visual Stories</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F9F6F2]">The Gallery</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              '/images/gallery_1.jpg',
              '/images/gallery_2.jpg',
              '/images/gallery_3.jpg',
              '/images/gallery_4.jpg',
              '/images/gallery_5.jpg',
              '/images/hero_floral.jpg',
              '/images/celebration_table.jpg',
              '/images/single_stem.jpg',
            ].map((src, i) => (
              <div
                key={i}
                className={`gallery-item overflow-hidden rounded-lg ${
                  i === 0 || i === 5 ? 'aspect-[3/4]' : 'aspect-square'
                }`}
              >
                <img
                  src={src}
                  alt={`Gallery image ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/gallery" className="btn-outline border-[#C8B89B] text-[#C8B89B] inline-flex items-center gap-2 hover:bg-[#C8B89B] hover:text-[#1F3633]">
              View Full Gallery <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section
        ref={testimonialsRef}
        className="relative bg-[#EBDDD1] section-padding"
      >
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#A89070] mb-4">Words of Love</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                quote: 'Fiore transformed our wedding into something out of a dream. The floral arch was breathtaking, and every table arrangement felt like art.',
                author: 'Priya & Arjun',
                role: 'Wedding Client',
                rating: 5,
              },
              {
                quote: 'I ordered a bespoke gift box for my mother\'s birthday. The attention to detail was extraordinary — she cried when she opened it.',
                author: 'Sarah M.',
                role: 'Bespoke Customer',
                rating: 5,
              },
              {
                quote: 'As an event planner, I need florists who understand luxury. Fiore exceeds every expectation. Their corporate installations are unmatched in Hyderabad.',
                author: 'Vikram R.',
                role: 'Event Planner',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="testimonial-card bg-[#F9F6F2] rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow duration-500"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-[#C8B89B] fill-[#C8B89B]" />
                  ))}
                </div>
                <p className="font-body text-sm text-[#2C2C2A] leading-relaxed italic mb-6">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-display text-lg text-[#2C2C2A]">{testimonial.author}</p>
                  <p className="font-body text-xs text-[#A89070] tracking-wide uppercase">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CORPORATE GIFTING BANNER ===== */}
      <section
        ref={corporateRef}
        className="relative section-padding overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1F3633 0%, #2A4540 100%)' }}
      >
        <div className="container-main">
          <div className="corporate-content max-w-3xl mx-auto text-center">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">For Businesses</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#F9F6F2] mb-6">
              Thoughtful Gifting for<br />
              <span className="italic">Companies & Events</span>
            </h2>
            <p className="font-body text-base text-[#C8B89B] leading-relaxed mb-10 max-w-xl mx-auto">
              From boardroom bouquets to branded gifting programs, we partner with 
              businesses to create floral experiences that reflect your brand's 
              commitment to excellence.
            </p>
            <Link to="/corporate" className="btn-gold inline-flex items-center gap-2">
              Enquire for Corporate Orders <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-[#C8B89B] opacity-5 animate-drift" />
        <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-[#C8B89B] opacity-5 animate-drift" style={{ animationDelay: '-10s' }} />
      </section>
    </div>
  )
}
