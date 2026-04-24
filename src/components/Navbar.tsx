import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Bespoke', href: '/bespoke' },
  { label: 'Corporate', href: '/corporate' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const isDarkHero = location.pathname === '/' || location.pathname === '/bespoke' || location.pathname === '/corporate'
  const isLightPage = !isDarkHero

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-[rgba(249,246,242,0.85)] backdrop-blur-xl shadow-sm'
            : isLightPage && location.pathname !== '/'
              ? 'bg-[rgba(249,246,242,0.85)] backdrop-blur-xl shadow-sm'
              : 'bg-transparent'
        }`}
      >
        <div className="container-main flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50">
            <img
              src="/images/logo.jpg"
              alt="Fiore"
              className="h-10 w-auto rounded-sm"
            />
            <span
              className={`font-display text-2xl font-light tracking-[0.15em] transition-colors duration-500 ${
                scrolled || isLightPage ? 'text-[#2C2C2A]' : 'text-[#F9F6F2]'
              }`}
            >
              FIORE
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`font-body text-sm tracking-[0.08em] uppercase transition-all duration-300 hover:text-[#C8B89B] ${
                  scrolled || isLightPage
                    ? 'text-[#2C2C2A]'
                    : 'text-[#F9F6F2]'
                } ${location.pathname === item.href ? 'text-[#C8B89B]' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* WhatsApp CTA Desktop */}
          <a
            href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex btn-gold text-sm items-center gap-2"
          >
            WhatsApp Us
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden z-50 p-2 transition-colors ${
              scrolled || mobileOpen ? 'text-[#2C2C2A]' : 'text-[#F9F6F2]'
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#F9F6F2] transition-transform duration-500 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl text-[#2C2C2A] hover:text-[#C8B89B] transition-colors"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-4"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </>
  )
}
