import { useState } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Clock, Navigation } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE, PHONE_TEL, PHONE_DISPLAY, EMAIL, ADDRESS, MAPS_URL } from '../utils/whatsapp'
import { products } from '../data/products'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', style: 'General Enquiry', message: '' })
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const onSubmit = (e) => {
    e.preventDefault()
    const msg = `Hello Mikems Hair! My name is ${form.name || 'a customer'}. I'm interested in: ${form.style}.${form.phone ? ` My phone is ${form.phone}.` : ''} ${form.message ? `Message: ${form.message}` : ' Please send me your available collections and prices.'}`
    window.open(waUrl(msg), '_blank')
  }
  return (
    <section id="contact" className="py-16 sm:py-24 bg-beige-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.28em] font-semibold text-gold-dark">CONTACT</p>
          <h2 className="font-serif text-3xl sm:text-[42px] font-bold mt-3">Talk To Us</h2>
          <p className="mt-3 text-chocolate/70">Call, email, or chat on WhatsApp — we are happy to help you explore styles.</p>
        </div>
        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[22px] p-6 sm:p-8 shadow-card">
            <h3 className="font-serif text-2xl font-bold">Mikems Hair</h3>
            <div className="mt-5 space-y-4 text-[15px]">
              <p className="flex gap-3"><MapPin className="w-5 h-5 shrink-0 text-gold-dark" /><span>{ADDRESS}</span></p>
              <p className="flex gap-3"><Phone className="w-5 h-5 shrink-0 text-gold-dark" /><a href={PHONE_TEL} className="font-semibold hover:underline">{PHONE_DISPLAY}</a></p>
              <p className="flex gap-3"><Mail className="w-5 h-5 shrink-0 text-gold-dark" /><a href={`mailto:${EMAIL}`} className="font-semibold hover:underline">{EMAIL}</a></p>
              <p className="flex gap-3"><Clock className="w-5 h-5 shrink-0 text-gold-dark" /><span><strong>Opens 9 AM</strong> on Monday</span></p>
              <p className="flex gap-3"><Navigation className="w-5 h-5 shrink-0 text-gold-dark" /><span>Plus Code: <strong>G22R+PP Owerri</strong></span></p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a href={PHONE_TEL} className="flex items-center justify-center gap-2 bg-chocolate text-white py-3 rounded-full text-sm font-semibold"><Phone className="w-4 h-4" /> Call Now</a>
              <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-full text-sm font-semibold"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
              <a href={`mailto:${EMAIL}`} className="flex items-center justify-center gap-2 border border-chocolate/20 bg-cream py-3 rounded-full text-sm font-semibold"><Mail className="w-4 h-4" /> Email</a>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 border border-chocolate/20 bg-cream py-3 rounded-full text-sm font-semibold"><Navigation className="w-4 h-4" /> Directions</a>
            </div>
          </div>
          <form onSubmit={onSubmit} className="bg-chocolate text-white rounded-[22px] p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-bold">Send An Enquiry</h3>
            <p className="text-sm text-white/70 mt-1">This opens WhatsApp — no payment is taken on this site.</p>
            <label className="block mt-5 text-sm font-medium">Your Name<input required value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your full name" className="mt-1.5 w-full rounded-xl px-4 py-3 text-chocolate bg-white outline-none focus:ring-2 ring-gold" /></label>
            <label className="block mt-4 text-sm font-medium">Phone (optional)<input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="e.g. 0813 000 0000" className="mt-1.5 w-full rounded-xl px-4 py-3 text-chocolate bg-white outline-none focus:ring-2 ring-gold" /></label>
            <label className="block mt-4 text-sm font-medium">Interested Style
              <select value={form.style} onChange={e => update('style', e.target.value)} className="mt-1.5 w-full rounded-xl px-4 py-3 text-chocolate bg-white outline-none focus:ring-2 ring-gold">
                <option>General Enquiry</option>
                {products.map(p => <option key={p.id}>{p.name}</option>)}
              </select>
            </label>
            <label className="block mt-4 text-sm font-medium">Message<textarea value={form.message} onChange={e => update('message', e.target.value)} rows={3} placeholder="Tell us what look you have in mind..." className="mt-1.5 w-full rounded-xl px-4 py-3 text-chocolate bg-white outline-none focus:ring-2 ring-gold" /></label>
            <button type="submit" className="mt-5 w-full flex items-center justify-center gap-2 bg-gold text-chocolate py-3.5 rounded-full font-semibold hover:bg-gold-light"><MessageCircle className="w-4 h-4" /> Send Enquiry on WhatsApp</button>
          </form>
        </div>
      </div>
    </section>
  )
}
