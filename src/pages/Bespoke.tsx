import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Eye, Palette, Truck, MessageCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    icon: <Eye size={32} />,
    number: '01',
    title: 'Share Your Vision',
    desc: 'Tell us about the occasion, their favourite colours, flowers, and fragrances. Share a memory, a story, or simply a feeling you want to evoke. Every detail helps us craft something truly personal.',
  },
  {
    icon: <Palette size={32} />,
    number: '02',
    title: 'We Design It',
    desc: 'Our florists curate a bespoke arrangement or gift box tailored to your vision. We source the freshest seasonal blooms and pair them with luxury touches — from hand-written notes to artisanal chocolates.',
  },
  {
    icon: <Truck size={32} />,
    number: '03',
    title: 'We Deliver',
    desc: 'Your creation is hand-delivered with care, ensuring it arrives as fresh and beautiful as when it left our studio. Same-day delivery available across Hyderabad for orders placed before 2 PM.',
  },
]

const pastWork = [
  { image: '/images/bespoke_hamper.jpg', title: 'Anniversary Gift Box' },
  { image: '/images/celebration_table.jpg', title: 'Dinner Party Styling' },
  { image: '/images/collection_giftbox.jpg', title: 'Birthday Luxury Hamper' },
  { image: '/images/gallery_5.jpg', title: 'Hand-tied Bridal Bouquet' },
]

export default function Bespoke() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.step-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 80, rotation: -3 },
          {
            opacity: 1,
            y: 0,
            rotation: 0,
            duration: 1,
            ease: 'power3.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: card as Element,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.utils.toArray('.work-item').forEach((item, i) => {
        gsap.fromTo(
          item as Element,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: item as Element,
              start: 'top 85%',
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
            src="/images/bespoke_hamper.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main relative z-10 text-center max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Personalised Experiences</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#F9F6F2] mb-6">
            Bespoke Gifting
          </h1>
          <p className="font-body text-base text-[#C8B89B] leading-relaxed max-w-xl mx-auto">
            Every meaningful relationship deserves a gift that speaks its own language. 
            Our bespoke service transforms your sentiments into unforgettable floral experiences.
          </p>
        </div>
      </div>

      {/* 3-Step Process */}
      <div className="container-main section-padding">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">How It Works</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">The Process</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.number}
              className="step-card relative bg-[#F9F6F2] border border-[#EBDDD1] rounded-lg p-8 hover:shadow-xl transition-shadow duration-500"
            >
              <div className="absolute -top-4 left-8 font-display text-6xl text-[#EBDDD1] opacity-50">
                {step.number}
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="font-display text-2xl text-[#2C2C2A] mb-4">{step.title}</h3>
                <p className="font-body text-sm text-[#A89070] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-[#EBDDD1] section-padding">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-[#2C2C2A] mb-4">
            Ready to create something unforgettable?
          </h2>
          <p className="font-body text-base text-[#A89070] mb-8">
            Start a conversation with us on WhatsApp and let our florists bring your vision to life.
          </p>
          <a
            href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20start%20a%20bespoke%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2"
          >
            <MessageCircle size={18} />
            Start Your Bespoke Order
          </a>
        </div>
      </div>

      {/* Past Work Gallery */}
      <div className="container-main section-padding">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Portfolio</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">Past Bespoke Creations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {pastWork.map((work, i) => (
            <div
              key={i}
              className="work-item group relative aspect-[4/3] rounded-lg overflow-hidden cursor-pointer"
            >
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F3633]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <h3 className="font-display text-xl text-[#F9F6F2]">{work.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="bg-[#1F3633] section-padding">
        <div className="container-main max-w-3xl mx-auto text-center">
          <p className="font-display text-2xl md:text-3xl text-[#F9F6F2] italic leading-relaxed mb-8">
            "I described my wife's favourite colours and Fiore created something that 
            made her cry tears of joy. It wasn't just flowers — it was a love letter."
          </p>
          <p className="font-body text-sm text-[#C8B89B] tracking-wide uppercase">
            — Rahul K., Bespoke Customer
          </p>
        </div>
      </div>
    </div>
  )
}
