import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Clock, Calendar } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const articles = [
  {
    image: '/images/collection_fresh.jpg',
    category: 'Flower Care',
    date: 'April 15, 2026',
    readTime: '4 min read',
    title: 'How to Make Your Fresh Flowers Last Longer',
    excerpt: 'Discover the secrets professional florists use to keep blooms vibrant for days. From stem cutting techniques to the perfect water temperature.',
    slug: '#',
  },
  {
    image: '/images/bespoke_hamper.jpg',
    category: 'Gifting Guide',
    date: 'April 8, 2026',
    readTime: '6 min read',
    title: 'The Art of Bespoke Gifting: A Complete Guide',
    excerpt: 'Learn how to create personalised gift experiences that leave lasting impressions. From choosing the right blooms to writing the perfect note.',
    slug: '#',
  },
  {
    image: '/images/collection_seasonal.jpg',
    category: 'Seasonal',
    date: 'March 28, 2026',
    readTime: '5 min read',
    title: 'Spring 2026: The Flowers in Season Right Now',
    excerpt: 'Our curated guide to the most beautiful blooms available this season. Peonies, ranunculus, and the return of the beloved garden rose.',
    slug: '#',
  },
  {
    image: '/images/corporate_gift.jpg',
    category: 'Corporate',
    date: 'March 15, 2026',
    readTime: '7 min read',
    title: 'Why Corporate Floristry Matters More Than Ever',
    excerpt: 'In the age of remote work, the physical office experience has become precious. Learn how flowers can transform workplace culture.',
    slug: '#',
  },
  {
    image: '/images/collection_events.jpg',
    category: 'Weddings',
    date: 'March 1, 2026',
    readTime: '8 min read',
    title: 'Wedding Flower Trends for 2026',
    excerpt: 'From dramatic hanging installations to intimate bud vases, discover the floral trends that are defining this year\'s wedding season.',
    slug: '#',
  },
  {
    image: '/images/single_stem.jpg',
    category: 'Flower Care',
    date: 'February 20, 2026',
    readTime: '3 min read',
    title: 'The Language of Roses: What Each Colour Means',
    excerpt: 'Red for passion, white for purity, pink for gratitude — decode the secret language of roses and send exactly the right message.',
    slug: '#',
  },
]

export default function Journal() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.article-card').forEach((card, i) => {
        gsap.fromTo(
          card as Element,
          { opacity: 0, y: 50 },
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
  }, [])

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Header */}
      <div className="relative bg-[#1F3633] section-padding overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/gallery_3.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main relative z-10 text-center max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Journal</p>
          <h1 className="font-display text-5xl md:text-6xl text-[#F9F6F2] mb-6">Stories & Guides</h1>
          <p className="font-body text-base text-[#C8B89B] leading-relaxed max-w-xl mx-auto">
            Gifting guides, flower care tips, seasonal edits, and stories from our studio. 
            Everything you need to know about the world of luxury floristry.
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="container-main section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <Link
              key={i}
              to={article.slug}
              className="article-card group"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-5 bg-[#EBDDD1]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#1F3633] text-[#F9F6F2] rounded-full font-body text-xs tracking-wide">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="flex items-center gap-1 font-body text-xs text-[#A89070]">
                  <Calendar size={12} />
                  {article.date}
                </span>
                <span className="flex items-center gap-1 font-body text-xs text-[#A89070]">
                  <Clock size={12} />
                  {article.readTime}
                </span>
              </div>
              <h3 className="font-display text-xl text-[#2C2C2A] mb-2 group-hover:text-[#C8B89B] transition-colors duration-300">
                {article.title}
              </h3>
              <p className="font-body text-sm text-[#A89070] leading-relaxed mb-4">
                {article.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 font-body text-sm text-[#C8B89B] group-hover:gap-3 transition-all duration-300">
                Read More <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="bg-[#EBDDD1] section-padding">
        <div className="container-main max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-[#2C2C2A] mb-4">
            Join Our Floral Circle
          </h2>
          <p className="font-body text-base text-[#A89070] mb-8">
            Subscribe to receive seasonal updates, exclusive offers, and insider 
            tips from our florists. No spam — just beautiful content.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full bg-[#F9F6F2] border border-[#C8B89B] font-body text-sm text-[#2C2C2A] placeholder:text-[#A89070] focus:outline-none focus:border-[#1F3633]"
            />
            <button className="btn-gold whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
