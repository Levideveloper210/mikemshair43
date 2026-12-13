import { MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE, MAPS_URL } from '../utils/whatsapp'

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="relative">
          <div className="rounded-[28px] overflow-hidden shadow-soft border-4 border-white">
            <img src="/images/hero.png" alt="Inside Mikems Hair shop in Owerri" className="w-full h-[380px] sm:h-[460px] object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-5 -right-2 sm:right-6 w-36 sm:w-48 rounded-2xl overflow-hidden border-4 border-cream shadow-soft">
            <img src="/images/premium-bundles.png" alt="Premium hair bundles" className="w-full h-28 sm:h-36 object-cover" loading="lazy" />
          </div>
          <div className="absolute -top-3 left-4 bg-chocolate text-white px-4 py-2 rounded-full text-xs font-semibold shadow-soft">Owerri • Imo State</div>
        </div>
        <div>
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-dark">ABOUT MIKEMS HAIR</p>
          <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-bold mt-3">Hair That Speaks Confidence</h2>
          <p className="mt-5 text-chocolate/75 leading-relaxed">At Mikems Hair, we believe that great hair is more than just a look — it&apos;s a statement of confidence and personal style. We are dedicated to helping customers discover hair extensions that complement their beauty and individuality.</p>
          <ul className="mt-6 space-y-3">
            {[
              { icon: MapPin, title: 'Located in Owerri', text: 'Easy to find at Maris Junction, Ikenegbu Layout.' },
              { icon: MessageCircle, title: 'Enquire directly on WhatsApp', text: 'Chat with us to explore styles and options.' },
              { icon: Sparkles, title: 'Explore styles before you decide', text: 'Browse collections and ask about the look you love.' }
            ].map(item => (
              <li key={item.title} className="flex gap-3 bg-white rounded-2xl p-4 shadow-card">
                <span className="shrink-0 w-10 h-10 rounded-full bg-beige-light flex items-center justify-center"><item.icon className="w-5 h-5 text-chocolate" /></span>
                <span><strong className="block">{item.title}</strong><span className="text-sm text-chocolate/70">{item.text}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-chocolate text-white px-5 py-3 rounded-full font-semibold">Visit Us in Owerri</a>
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-chocolate/20 bg-white px-5 py-3 rounded-full font-semibold">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  )
}
