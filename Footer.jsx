import { MessageCircle, Phone, Mail, MapPin } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE, PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS } from '../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-chocolate text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-serif text-3xl font-bold">Mikems <span className="text-gold-light text-sm tracking-[0.3em] align-middle">HAIR</span></p>
          <p className="text-sm text-white/70 mt-3 leading-relaxed">Hair extensions supplier in Owerri, Imo State. Browse styles and enquire on WhatsApp.</p>
        </div>
        <div>
          <h3 className="font-semibold tracking-wide">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><a href="#home" className="hover:text-gold-light">Home</a></li>
            <li><a href="#about" className="hover:text-gold-light">About</a></li>
            <li><a href="#collections" className="hover:text-gold-light">Collections</a></li>
            <li><a href="#why" className="hover:text-gold-light">Why Choose Us</a></li>
            <li><a href="#contact" className="hover:text-gold-light">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold tracking-wide">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin className="w-4 h-4 shrink-0 text-gold-light" /> {ADDRESS}</li>
            <li><a href={PHONE_TEL} className="flex gap-2 hover:text-gold-light"><Phone className="w-4 h-4 shrink-0 text-gold-light" /> {PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="flex gap-2 hover:text-gold-light"><Mail className="w-4 h-4 shrink-0 text-gold-light" /> {EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold tracking-wide">Order On WhatsApp</h3>
          <p className="text-sm text-white/70 mt-4">Ready to explore? Send us a message.</p>
          <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 bg-gold text-chocolate px-5 py-3 rounded-full text-sm font-semibold"><MessageCircle className="w-4 h-4" /> Chat Now</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/60">
          <p>© 2026 Mikems Hair. All rights reserved.</p>
          <p>Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria</p>
        </div>
      </div>
    </footer>
  )
}
