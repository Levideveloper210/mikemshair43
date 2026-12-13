import { ArrowRight, MessageCircle, Star, MapPin } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE, MAPS_URL } from '../utils/whatsapp'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero.png" alt="Mikems Hair shop in Owerri — mannequins with wigs under the gold Mikems Hair sign" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/90 via-chocolate/70 to-chocolate/25" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 lg:py-28 grid lg:grid-cols-12 gap-10 items-center min-h-[560px]">
        <div className="lg:col-span-7 text-white">
          <p className="text-[11px] sm:text-xs tracking-[0.28em] font-semibold text-gold-light">HAIR EXTENSIONS SUPPLIER • OWERRI, IMO STATE</p>
          <h1 className="font-serif text-[42px] leading-[1.05] sm:text-6xl lg:text-[68px] font-bold mt-4 text-balance">Your Hair.<br />Your Beauty.<br /><span className="text-gold-light">Your Confidence.</span></h1>
          <p className="mt-5 text-base sm:text-lg text-white/85 max-w-xl">Discover beautiful hair extensions that complement your style. Find your perfect look with Mikems Hair.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#collections" className="inline-flex items-center gap-2 bg-gold text-chocolate px-6 py-3.5 rounded-full font-semibold hover:bg-gold-light">Explore Collections <ArrowRight className="w-4 h-4" /></a>
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white text-chocolate px-6 py-3.5 rounded-full font-semibold hover:bg-cream"><MessageCircle className="w-4 h-4" /> Chat With Us</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-gold fill-gold" /> 5.0 ★ Google rating</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gold" /> Owerri location</span>
            <span>Enquire on WhatsApp</span>
          </div>
        </div>
        <div className="lg:col-span-5 hidden lg:block">
          <div className="bg-white/95 backdrop-blur rounded-2xl p-5 shadow-soft max-w-sm ml-auto">
            <p className="text-xs tracking-[0.2em] font-semibold text-gold-dark">VISIT US</p>
            <h2 className="font-serif text-2xl font-bold mt-1">Mikems Hair</h2>
            <p className="text-sm text-chocolate/70 mt-2">Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria</p>
            <p className="text-sm mt-2"><span className="font-semibold">Opens 9 AM</span> on Monday</p>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 bg-chocolate text-white px-4 py-2.5 rounded-full text-sm font-semibold">Get Directions <ArrowRight className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
