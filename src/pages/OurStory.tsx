import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Leaf, Heart, Award, Globe } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    icon: <Leaf size={28} />,
    title: 'Sustainable Sourcing',
    desc: 'We partner with local and international growers who share our commitment to sustainable, ethical farming practices. Every bloom is traceable, every stem is responsibly sourced.',
  },
  {
    icon: <Heart size={28} />,
    title: 'Crafted with Intention',
    desc: 'We believe flowers are a language. Each arrangement is designed not just to be seen, but to be felt — a physical manifestation of your sentiments, carefully composed by hand.',
  },
  {
    icon: <Award size={28} />,
    title: 'Uncompromising Quality',
    desc: 'We source only the finest seasonal blooms, hand-selecting each stem at the peak of its beauty. If it doesn\'t meet our standards, it doesn\'t leave our studio.',
  },
  {
    icon: <Globe size={28} />,
    title: 'Local at Heart',
    desc: 'Founded in Hyderabad, we are deeply rooted in our community. We support local growers, employ local artisans, and contribute to the cultural richness of our city.',
  },
]

export default function OurStory() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.story-image').forEach((img) => {
        gsap.fromTo(
          img as Element,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img as Element,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.utils.toArray('.story-text').forEach((text) => {
        gsap.fromTo(
          text as Element,
          { opacity: 0, x: 60 },
          {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: {
              trigger: text as Element,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      gsap.utils.toArray('.value-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 50 },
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Hero */}
      <div className="relative bg-[#1F3633] section-padding overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/hero_floral.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main relative z-10 text-center max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#F9F6F2] mb-6">
            Rooted in Passion,<br />
            <span className="italic">Blooming with Purpose</span>
          </h1>
        </div>
      </div>

      {/* Story Sections */}
      <div className="container-main section-padding">
        {/* Origin */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="story-image aspect-[4/5] rounded-lg overflow-hidden">
            <img
              src="/images/gallery_5.jpg"
              alt="Fiore founder arranging flowers"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="story-text lg:pl-8">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">The Beginning</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A] mb-6">Why Fiore Was Born</h2>
            <p className="font-body text-base text-[#A89070] leading-relaxed mb-4">
              Fiore began with a simple belief: that flowers are not merely decorative objects, 
              but carriers of emotion, memory, and meaning. In a world of mass-produced everything, 
              we wanted to create something deeply personal.
            </p>
            <p className="font-body text-base text-[#A89070] leading-relaxed mb-4">
              Founded in Hyderabad by a team of passionate floral artists, Fiore was born from 
              the desire to bring European-style luxury floristry to our city — not as an 
              import, but as a local expression of global excellence.
            </p>
            <p className="font-body text-base text-[#A89070] leading-relaxed">
              Every arrangement that leaves our studio carries with it the intention of its 
              giver and the artistry of its maker. We don't just sell flowers. We craft 
              experiences, compose emotions, and deliver moments of beauty into the hands 
              of those who matter most.
            </p>
          </div>
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="story-text lg:order-1 lg:pr-8">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Our Philosophy</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A] mb-6">Where Every Petal is Chosen with Intention</h2>
            <p className="font-body text-base text-[#A89070] leading-relaxed mb-4">
              We believe that luxury is not about excess — it is about intention. A single, 
              perfectly chosen stem can speak louder than a hundred ordinary ones. This is 
              the philosophy that guides every decision we make.
            </p>
            <p className="font-body text-base text-[#A89070] leading-relaxed mb-4">
              From the growers we partner with to the ribbons we select, every element of 
              a Fiore creation is chosen with care. We work with seasonal blooms, respecting 
              nature's rhythms while pushing the boundaries of design.
            </p>
            <p className="font-body text-base text-[#A89070] leading-relaxed">
              Our studio is a space where tradition meets innovation. Where the timeless 
              elegance of classical floristry is reimagined through a contemporary, 
              design-forward lens. The result is arrangements that feel both familiar 
              and surprising — comfortingly beautiful, yet utterly unique.
            </p>
          </div>
          <div className="story-image aspect-[4/5] rounded-lg overflow-hidden lg:order-2">
            <img
              src="/images/single_stem.jpg"
              alt="A single perfect rose"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-[#EBDDD1] section-padding">
        <div className="container-main">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#A89070] mb-4">What We Stand For</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2C2C2A]">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((value) => (
              <div
                key={value.title}
                className="value-card bg-[#F9F6F2] rounded-lg p-8 hover:shadow-lg transition-shadow duration-500"
              >
                <div className="w-14 h-14 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="font-display text-xl text-[#2C2C2A] mb-3">{value.title}</h3>
                <p className="font-body text-sm text-[#A89070] leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="bg-[#1F3633] section-padding">
        <div className="container-main max-w-3xl mx-auto text-center">
          <p className="font-display text-2xl md:text-3xl text-[#F9F6F2] italic leading-relaxed mb-8">
            "We don't just arrange flowers. We compose emotions, 
            curate memories, and deliver beauty into the moments 
            that matter most."
          </p>
          <p className="font-body text-sm text-[#C8B89B] tracking-wide uppercase">
            — The Fiore Team
          </p>
        </div>
      </div>
    </div>
  )
}
