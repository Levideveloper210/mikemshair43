import { useEffect, useState } from 'react'
import { MessageCircle, ArrowUp } from 'lucide-react'
import { waUrl, GENERAL_MESSAGE } from '../utils/whatsapp'

export default function FloatingWhatsApp() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-[90] w-[60px] h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-soft hover:scale-105 transition-transform">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle className="w-7 h-7 relative" />
      </a>
      {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-5 left-5 z-[90] w-11 h-11 rounded-full bg-chocolate text-white flex items-center justify-center shadow-soft"><ArrowUp className="w-5 h-5" /></button>}
    </>
  )
}
