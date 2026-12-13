import { MapPin, MessageCircle, Sparkles, Heart, Smartphone, ArrowRight } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE } from '../utils/whatsapp'

const items = [
  { icon: MapPin, title: 'Convenient Location in Owerri', text: 'Find us at Maris Junction, Ikenegbu Layout — easy to visit and easy to contact.' },
  { icon: MessageCircle, title: 'Direct Customer Communication', text: 'Talk to us directly on WhatsApp — no complicated checkout or forms.' },
  { icon: Sparkles, title: 'Beautiful Hair Options', text: 'Explore straight, wavy, curly and bundle styles to find your look.' },
  { icon: Heart, title: 'Personalised Product Enquiries', text: 'Ask about the style you have in mind and we will help you explore options.' },
  { icon: Smartphone, title: 'Easy Ordering Through WhatsApp', text: 'Browse, enquire and confirm your options all in one chat.' }
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-16 sm:py-24 bg-chocolate text-white">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-light">WHY CHOOSE MIKEMS HAIR?</p>
          <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-bold mt-3">Simple. Personal.<br />Made For You.</h2>
          <p className="mt-4 text-white/75">We keep it easy — browse styles, ask questions, and enquire on WhatsApp when you are ready.</p>
          <div className="mt-8 bg-white/10 rounded-2xl p-5">
            <h3 className="font-serif text-xl font-bold">How ordering works</h3>
            <ol className="mt-4 space-y-3 text-sm">
              <li><strong>1. Browse collections</strong> — find a style you love.</li>
              <li><strong>2. Tap Enquire on WhatsApp</strong> — your message is pre-filled.</li>
              <li><strong>3. Chat with Mikems Hair</strong> — confirm options in chat.</li>
            </ol>
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 bg-gold text-chocolate px-5 py-3 rounded-full font-semibold text-sm">Start Enquiry <ArrowRight className="w-4 h-4" /></a>
          </div>
        </div>
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          {items.map(item => (
            <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <span className="w-11 h-11 rounded-full bg-gold/20 flex items-center justify-center"><item.icon className="w-5 h-5 text-gold-light" /></span>
              <h3 className="font-serif text-xl font-bold mt-4">{item.title}</h3>
              <p className="text-sm text-white/70 mt-2 leading-relaxed">{item.text}</p>
            </div>
          ))}
          <div className="bg-gold text-chocolate rounded-2xl p-6 flex flex-col justify-center">
            <p className="font-serif text-2xl font-bold leading-snug">Ready to find your perfect look?</p>
            <p className="text-sm mt-2 text-chocolate/80">Send us a message — we reply on WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
