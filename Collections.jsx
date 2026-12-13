import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { products } from '../data/products'
import { productWaUrl } from '../utils/whatsapp'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'straight', label: 'Straight' },
  { id: 'wavy', label: 'Wavy' },
  { id: 'curly', label: 'Curly' }
]

export default function Collections() {
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? products : products.filter(p => p.category === filter)
  return (
    <section id="collections" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-dark">COLLECTIONS</p>
          <h2 className="font-serif text-3xl sm:text-[42px] font-bold mt-3">Explore Our Collections</h2>
          <p className="mt-3 text-chocolate/70">Browse styles and enquire about the look you love.</p>
          <p className="mt-4 inline-block bg-beige-light text-chocolate text-[13px] px-4 py-2 rounded-full">Styles shown are examples to enquire about — please message us for current availability and pricing.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter collections">
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={`px-5 py-2.5 rounded-full text-sm font-semibold border ${filter === f.id ? 'bg-chocolate text-white border-chocolate' : 'bg-cream border-beige hover:border-chocolate/30'}`}>{f.label}</button>
          ))}
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {shown.map(p => (
            <article key={p.id} className="group bg-cream rounded-[22px] overflow-hidden shadow-card hover:shadow-soft transition-shadow">
              <div className="overflow-hidden h-[260px]">
                <img src={p.image} alt={`${p.name} hair extensions`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-bold">{p.name}</h3>
                <p className="text-sm text-chocolate/70 mt-1.5 min-h-[40px]">{p.desc}</p>
                <a href={productWaUrl(p.name)} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 bg-chocolate text-white py-3 rounded-full text-sm font-semibold hover:bg-chocolate-light"><MessageCircle className="w-4 h-4" /> Enquire About This Hair</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
