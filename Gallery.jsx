import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { galleryImages } from '../data/products'
import { waUrl, GENERAL_MESSAGE } from '../utils/whatsapp'

export default function Gallery() {
  const [selected, setSelected] = useState(null)
  const close = () => setSelected(null)
  const prev = () => setSelected(s => (s === null ? null : (s - 1 + galleryImages.length) % galleryImages.length))
  const next = () => setSelected(s => (s === null ? null : (s + 1) % galleryImages.length))
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-dark">GALLERY</p>
          <h2 className="font-serif text-3xl sm:text-[42px] font-bold mt-3">Styles &amp; Textures</h2>
          <p className="mt-3 text-chocolate/70">Tap any image to view it larger, then enquire on WhatsApp.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {galleryImages.map((g, i) => (
            <button key={g.src + i} onClick={() => setSelected(i)} className="group relative rounded-2xl overflow-hidden h-[200px] sm:h-[260px] text-left" aria-label={`View ${g.label}`}>
              <img src={g.src} alt={g.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/80 to-transparent p-3 pt-8 text-white text-sm font-semibold">{g.label}</span>
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className="fixed inset-0 z-[100] bg-chocolate/90 flex items-center justify-center p-4" onClick={close} role="dialog" aria-modal="true" aria-label="Gallery lightbox">
            <div className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
              <img src={galleryImages[selected].src} alt={galleryImages[selected].label} className="w-full max-h-[70vh] object-cover" />
              <div className="p-4 flex items-center justify-between gap-3">
                <p className="font-semibold">{galleryImages[selected].label}</p>
                <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-chocolate text-white px-4 py-2.5 rounded-full text-sm font-semibold"><MessageCircle className="w-4 h-4" /> Enquire</a>
              </div>
              <button onClick={close} className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-soft" aria-label="Close gallery"><X className="w-5 h-5" /></button>
              <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-soft" aria-label="Previous image"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-soft" aria-label="Next image"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
