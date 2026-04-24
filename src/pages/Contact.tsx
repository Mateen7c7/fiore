import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, Send } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-info',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.fromTo(
        '.contact-form',
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="pt-24 bg-[#F9F6F2] min-h-screen" ref={sectionRef}>
      {/* Hero */}
      <div className="relative bg-[#1F3633] section-padding overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/images/gallery_5.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-main relative z-10 text-center max-w-3xl mx-auto">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#C8B89B] mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl text-[#F9F6F2] mb-6">Contact Us</h1>
          <p className="font-body text-base text-[#C8B89B] leading-relaxed max-w-xl mx-auto">
            We'd love to hear from you. Whether you're planning a special occasion, 
            need a bespoke creation, or simply want to say hello — reach out.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container-main section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="contact-info">
            <h2 className="font-display text-3xl md:text-4xl text-[#2C2C2A] mb-8">
              Let's Start a<br />
              <span className="italic text-[#C8B89B]">Conversation</span>
            </h2>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-[#2C2C2A] mb-1">Call Us</h3>
                  <p className="font-body text-sm text-[#A89070]">+91 99999 99999</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-[#2C2C2A] mb-1">Email Us</h3>
                  <p className="font-body text-sm text-[#A89070]">hello@fioreflowers.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-[#2C2C2A] mb-1">Visit Us</h3>
                  <p className="font-body text-sm text-[#A89070]">Hyderabad, India</p>
                  <p className="font-body text-xs text-[#A89070] mt-1">Delivery across the city</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-[#2C2C2A] mb-1">Studio Hours</h3>
                  <p className="font-body text-sm text-[#A89070]">Monday – Saturday: 9 AM – 7 PM</p>
                  <p className="font-body text-sm text-[#A89070]">Sunday: 10 AM – 4 PM</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-display text-lg text-[#2C2C2A] mb-4">Follow Our Journey</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/fiore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-[#C8B89B] flex items-center justify-center text-[#2C2C2A] hover:bg-[#1F3633] hover:text-[#C8B89B] hover:border-[#1F3633] transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-[#C8B89B] flex items-center justify-center text-[#2C2C2A] hover:bg-[#1F3633] hover:text-[#C8B89B] hover:border-[#1F3633] transition-all duration-300"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <div className="bg-[#F9F6F2] border border-[#EBDDD1] rounded-lg p-8">
              <h3 className="font-display text-2xl text-[#2C2C2A] mb-6">Send an Enquiry</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#1F3633] text-[#C8B89B] flex items-center justify-center mx-auto mb-4">
                    <Send size={24} />
                  </div>
                  <h4 className="font-display text-xl text-[#2C2C2A] mb-2">Thank You!</h4>
                  <p className="font-body text-sm text-[#A89070]">
                    We've received your message and will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-body text-xs tracking-[0.15em] uppercase text-[#A89070] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-0 py-3 bg-transparent border-b border-[#C8B89B] font-body text-[#2C2C2A] focus:outline-none focus:border-[#1F3633] transition-colors placeholder:text-[#A89070]/50"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-body text-xs tracking-[0.15em] uppercase text-[#A89070] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-0 py-3 bg-transparent border-b border-[#C8B89B] font-body text-[#2C2C2A] focus:outline-none focus:border-[#1F3633] transition-colors placeholder:text-[#A89070]/50"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-xs tracking-[0.15em] uppercase text-[#A89070] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-0 py-3 bg-transparent border-b border-[#C8B89B] font-body text-[#2C2C2A] focus:outline-none focus:border-[#1F3633] transition-colors placeholder:text-[#A89070]/50"
                        placeholder="+91 99999 99999"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-xs tracking-[0.15em] uppercase text-[#A89070] mb-2">
                      Occasion
                    </label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleChange}
                      className="w-full px-0 py-3 bg-transparent border-b border-[#C8B89B] font-body text-[#2C2C2A] focus:outline-none focus:border-[#1F3633] transition-colors"
                    >
                      <option value="">Select an occasion</option>
                      <option value="birthday">Birthday</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="wedding">Wedding</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="thank-you">Thank You</option>
                      <option value="just-because">Just Because</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-body text-xs tracking-[0.15em] uppercase text-[#A89070] mb-2">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-0 py-3 bg-transparent border-b border-[#C8B89B] font-body text-[#2C2C2A] focus:outline-none focus:border-[#1F3633] transition-colors placeholder:text-[#A89070]/50 resize-none"
                      placeholder="Tell us about your vision..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold w-full flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <div className="bg-[#1F3633] section-padding">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-[#F9F6F2] mb-4">
            Prefer to Chat on WhatsApp?
          </h2>
          <p className="font-body text-base text-[#C8B89B] mb-8">
            For quick enquiries and orders, WhatsApp is the fastest way to reach us. 
            We typically respond within minutes during business hours.
          </p>
          <a
            href="https://wa.me/919999999999?text=Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
