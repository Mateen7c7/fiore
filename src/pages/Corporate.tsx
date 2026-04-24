import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, Users, PartyPopper, Gift, ArrowRight, MessageCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: <Building2 size={28} />,
    title: 'Boardroom & Office',
    desc: 'Weekly floral subscriptions for reception areas, boardrooms, and executive offices. Elevate your workspace with nature\'s elegance.',
  },
  {
    icon: <PartyPopper size={28} />,
    title: 'Events & Celebrations',
    desc: 'From product launches to annual galas, we create immersive floral installations that reflect your brand identity and wow your guests.',
  },
  {
    icon: <Gift size={28} />,
    title: 'Branded Gifting',
    desc: 'Custom gift boxes with your company branding, curated for clients, partners, and employees. Bulk orders with personalised messaging.',
  },
  {
    icon: <Users size={28} />,
    title: 'Workshops & Team Building',
    desc: 'Floral arrangement workshops for team events. A creative, calming experience that brings colleagues together through artistry.',
  },
]

const clients = [
  'Luxury Hotels',
  'Tech Companies',
  'Fashion Brands',
  'Financial Institutions',
  'Wedding Planners',
  'Event Agencies',
]

export default function Corporate() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: card as Element,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.utils.toArray('.client-tag').forEach((tag, i) => {
        gsap.fromTo(
          tag as Element,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.5)',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: '.clients-section',
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Hero */}
      <div className="relative bg-[#1F3633] section-padding overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/corporate_gift.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">For Businesses</p>
              <h1 className="font-display text-5xl md:text-6xl text-[#F9F6F2] mb-6">
                Corporate Gifting<br />& Events
              </h1>
              <p className="font-body text-base text-[#C8B89B] leading-relaxed max-w-lg">
                Thoughtful floral experiences for companies that value excellence. 
                From boardroom bouquets to large-scale event installations, 
                we partner with brands to create lasting impressions.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-square rounded-lg overflow-hidden">
                <img
                  src="/images/corporate_gift.jpg"
                  alt="Corporate gifting"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="container-main section-padding">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">Corporate Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card bg-[#F9F6F2] border border-[#EBDDD1] rounded-lg p-8 hover:shadow-lg transition-shadow duration-500 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center mb-6 group-hover:bg-[#C8B89B] group-hover:text-[#1F3633] transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-display text-xl text-[#2C2C2A] mb-3">{service.title}</h3>
              <p className="font-body text-sm text-[#A89070] leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Clients */}
      <div className="clients-section bg-[#EBDDD1] section-padding">
        <div className="container-main text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#A89070] mb-4">Trusted By</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A] mb-12">Industries We Serve</h2>

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {clients.map((client) => (
              <div
                key={client}
                className="client-tag px-6 py-3 bg-[#F9F6F2] rounded-full font-body text-sm text-[#2C2C2A] border border-[#C8B89B]"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1F3633] section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl text-[#F9F6F2] mb-6">
                Let's Create Something<br />
                <span className="italic text-[#C8B89B]">Extraordinary Together</span>
              </h2>
              <p className="font-body text-base text-[#C8B89B] leading-relaxed mb-8 max-w-lg">
                Whether you're planning an annual gala, launching a product, or simply 
                want to elevate your office environment, we're here to make it exceptional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20corporate%20gifting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold inline-flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  Enquire on WhatsApp
                </a>
                <Link to="/contact" className="btn-outline border-[#C8B89B] text-[#C8B89B] inline-flex items-center gap-2">
                  Contact Form <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src="/images/celebration_table.jpg"
                alt="Corporate event styling"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
