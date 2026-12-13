import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle, Phone, Mail, Star } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE, PHONE_TEL, PHONE_DISPLAY, EMAIL } from '../utils/whatsapp'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Why Choose Us', href: '#why' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="sticky top-0 z-50">
      <div className="bg-chocolate text-cream text-[12px] sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-1.5">
          <p className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-gold fill-gold" /> 5.0 ★ (1 Google review) <span className="hidden md:inline text-beige">• Maris Junction, Owerri • Opens 9 AM Monday</span></p>
          <div className="flex items-center gap-4">
            <a href={PHONE_TEL} className="flex items-center gap-1 hover:text-gold"><Phone className="w-3.5 h-3.5" /> {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="hidden sm:flex items-center gap-1 hover:text-gold"><Mail className="w-3.5 h-3.5" /> {EMAIL}</a>
          </div>
        </div>
      </div>
      <nav className={`border-b border-beige bg-cream/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-soft' : ''}`} aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-baseline gap-1.5">
            <span className="font-serif text-[26px] sm:text-[30px] leading-none font-bold text-chocolate">Mikems</span>
            <span className="text-[11px] sm:text-xs tracking-[0.32em] font-semibold text-gold-dark">HAIR</span>
          </a>
          <div className="hidden lg:flex items-center gap-7">
            {links.map(l => <a key={l.href} href={l.href} className="text-[14px] font-medium text-chocolate/80 hover:text-chocolate">{l.label}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-2 bg-chocolate text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-chocolate-light">
              <MessageCircle className="w-4 h-4" /> Order on WhatsApp
            </a>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-full border border-beige" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>
        {open && (
          <div className="lg:hidden border-t border-beige bg-cream px-4 py-3 space-y-1">
            {links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2.5 px-2 rounded-lg hover:bg-beige-light font-medium">{l.label}</a>)}
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 bg-chocolate text-white px-4 py-3 rounded-full font-semibold"><MessageCircle className="w-4 h-4" /> Order on WhatsApp</a>
          </div>
        )}
      </nav>
    </header>
  )
}
