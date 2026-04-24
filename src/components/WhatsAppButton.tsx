import { Phone } from 'lucide-react'

interface WhatsAppButtonProps {
  message?: string
}

export default function WhatsAppButton({ message = "Hi%20Fiore%2C%20I%27d%20like%20to%20enquire%20about%20your%20services" }: WhatsAppButtonProps) {
  return (
    <a
      href={`https://wa.me/919999999999?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#C8B89B] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <Phone size={22} />
    </a>
  )
}
