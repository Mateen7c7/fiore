import { Link } from 'react-router-dom'
import { Instagram, Phone, Mail, MapPin } from 'lucide-react'

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Bespoke', href: '/bespoke' },
  { label: 'Corporate', href: '/corporate' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1F3633] text-[#F9F6F2] relative overflow-hidden">
      {/* Petal Canvas Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <canvas
          id="footerPetalCanvas"
          className="w-full h-full"
        />
      </div>

      <div className="container-main section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/images/logo.jpg"
                alt="Fiore"
                className="h-12 w-auto rounded-sm"
              />
              <span className="font-display text-2xl tracking-[0.15em]">FIORE</span>
            </div>
            <p className="font-body text-sm text-[#C8B89B] leading-relaxed mb-6 max-w-xs">
              Where every petal is chosen with intention. Luxury flowers and bespoke gifting for life's most meaningful moments.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/fiore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#C8B89B] flex items-center justify-center text-[#C8B89B] hover:bg-[#C8B89B] hover:text-[#1F3633] transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#C8B89B] flex items-center justify-center text-[#C8B89B] hover:bg-[#C8B89B] hover:text-[#1F3633] transition-all duration-300"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-6 text-[#C8B89B]">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-[#F9F6F2] hover:text-[#C8B89B] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-6 text-[#C8B89B]">Services</h4>
            <ul className="space-y-3">
              <li className="font-body text-sm text-[#F9F6F2]">Fresh Bouquets</li>
              <li className="font-body text-sm text-[#F9F6F2]">Bespoke Gifting</li>
              <li className="font-body text-sm text-[#F9F6F2]">Corporate Orders</li>
              <li className="font-body text-sm text-[#F9F6F2]">Event Styling</li>
              <li className="font-body text-sm text-[#F9F6F2]">Same-Day Delivery</li>
              <li className="font-body text-sm text-[#F9F6F2]">Subscription Flowers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wide mb-6 text-[#C8B89B]">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[#C8B89B] mt-1 shrink-0" />
                <span className="font-body text-sm">+91 99999 99999</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[#C8B89B] mt-1 shrink-0" />
                <span className="font-body text-sm">hello@fioreflowers.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C8B89B] mt-1 shrink-0" />
                <span className="font-body text-sm">Hyderabad, India<br />Delivery across the city</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#2A4540] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-[#C8B89B]">
            &copy; {new Date().getFullYear()} Fiore. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="font-body text-xs text-[#C8B89B] hover:text-[#F9F6F2] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="font-body text-xs text-[#C8B89B] hover:text-[#F9F6F2] transition-colors cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
