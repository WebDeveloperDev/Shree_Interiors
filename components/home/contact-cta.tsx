import { Phone } from 'lucide-react'
import { WhatsAppMark } from '@/components/whatsapp-button'

const WHATSAPP_NUMBER = '917000956410'

export default function ContactCTA() {
  return (
    <section className="py-16 bg-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground text-balance mb-4">
          Ready to Transform Your Home?
        </h2>
        <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          Get a free consultation and customised quote for your project. Our experts are just
          a message away.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%2C%20I%20want%20a%20free%20consultation%20for%20my%20home%20interior.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#1ebe5d] transition-all hover:scale-105 shadow-md"
          >
            <WhatsAppMark size={18} />
            Chat on WhatsApp
          </a>
          <a
            href="tel:+917000956410"
            className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground px-6 py-3 rounded-full font-semibold text-sm hover:bg-primary-foreground/20 transition-all"
          >
            <Phone size={16} />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  )
}
