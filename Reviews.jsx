import { Star, MessageCircle } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE } from '../utils/whatsapp'

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-dark">CUSTOMER REVIEWS</p>
          <h2 className="font-serif text-3xl sm:text-[42px] font-bold mt-3">Rated 5.0 on Google</h2>
        </div>
        <div className="mt-10 grid lg:grid-cols-3 gap-5 items-stretch">
          <div className="bg-cream rounded-[22px] p-8 text-center flex flex-col justify-center">
            <p className="font-serif text-6xl font-bold">5.0</p>
            <div className="flex justify-center gap-1 mt-3" aria-label="5 out of 5 stars">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-gold fill-gold" />)}
            </div>
            <p className="mt-3 font-semibold">5.0 / 5 based on 1 Google review</p>
            <p className="text-sm text-chocolate/70 mt-2">We are building our reviews here. Your honest feedback will appear in this space.</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Mikems+Hair+Owerri" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 bg-chocolate text-white px-5 py-3 rounded-full text-sm font-semibold"><MessageCircle className="w-4 h-4" /> Share Your Experience on Google</a>
          </div>
          {[1,2].map(n => (
            <div key={n} className="border-2 border-dashed border-beige rounded-[22px] p-8 flex flex-col items-center justify-center text-center">
              <div className="flex gap-1"><Star className="w-5 h-5 text-beige" /><Star className="w-5 h-5 text-beige" /><Star className="w-5 h-5 text-beige" /><Star className="w-5 h-5 text-beige" /><Star className="w-5 h-5 text-beige" /></div>
              <p className="font-serif text-xl font-bold mt-4">Your review could be here</p>
              <p className="text-sm text-chocolate/60 mt-2">Genuine customer reviews will be added here as they come in.</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-chocolate/50 mt-6">We do not publish fabricated testimonials. Only genuine reviews are shown.</p>
      </div>
    </section>
  )
}
