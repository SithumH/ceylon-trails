import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Destinations | Ceylon Trails',
  description: 'Discover Sri Lanka’s top destinations — Kandy, Galle, Ella, Sigiriya, Yala, Mirissa, Jaffna and more with Ceylon Trails.',
  keywords: 'Sri Lanka destinations, Kandy, Galle, Ella, Sigiriya, Yala, Mirissa, Jaffna, Trincomalee, Nuwara Eliya',
  openGraph: {
    title: 'Destinations | Ceylon Trails',
    description: 'Discover Sri Lanka’s most iconic destinations.',
    images: [{ url: '/images/Sigiriya.jfif', alt: 'Sigiriya Sri Lanka' }],
  },
}

const destinations = [
  { name: 'Kandy', region: 'Central Province', img: '/images/Kandy.jfif', desc: 'The cultural capital of Sri Lanka, home to the sacred Temple of the Tooth Relic and lush highland scenery.', highlights: ['Temple of the Tooth', 'Kandy Lake', 'Royal Botanical Gardens'] },
  { name: 'Galle', region: 'Southern Province', img: '/images/Galle.jfif', desc: 'A UNESCO World Heritage city with a stunning Dutch colonial fort, boutique hotels, and turquoise beaches.', highlights: ['Galle Dutch Fort', 'Jungle Beach', 'Lighthouse'] },
  { name: 'Yala', region: 'Southern Province', img: '/images/yala.webp', desc: 'Sri Lanka\'s most famous national park, with the highest density of leopards in the world.', highlights: ['Leopard Safaris', 'Elephant Herds', 'Crocodile Lagoons'] },
  { name: 'Ella', region: 'Uva Province', img: '/images/Ella.jfif', desc: 'A charming hill town surrounded by tea estates, waterfalls, and the iconic Nine Arch Bridge.', highlights: ['Nine Arch Bridge', 'Ella Rock', 'Little Adam\'s Peak'] },
  { name: 'Sigiriya', region: 'North Central', img: '/images/Sigiriya.jfif', desc: 'An ancient rock fortress rising 200m above the jungle, with stunning frescoes and water gardens.', highlights: ['Sigiriya Rock', 'Ancient Frescoes', 'Water Gardens'] },
  { name: 'Mirissa', region: 'Southern Province', img: '/images/Mirissa.jfif', desc: 'A laid-back beach town famous for whale watching, surfing, and spectacular sunsets.', highlights: ['Whale Watching', 'Parrot Rock', 'Coconut Hill'] },
  { name: 'Nuwara Eliya', region: 'Central Province', img: '/images/Nuwara Eliya.jfif', desc: 'Known as "Little England", this cool highland town is the heart of Sri Lanka\'s tea country.', highlights: ['Tea Plantations', 'Gregory Lake', 'Horton Plains'] },
  { name: 'Jaffna', region: 'Northern Province', img: '/images/Jaffna.jfif', desc: 'The vibrant cultural capital of the north, with ancient temples, Dutch forts, and island escapes.', highlights: ['Jaffna Fort', 'Nainativu Island', 'Nallur Temple'] },
  { name: 'Trincomalee', region: 'Eastern Province', img: '/images/Trincomalee.jfif', desc: 'A stunning natural harbour with pristine beaches, whale sharks, and ancient Hindu temples.', highlights: ['Nilaveli Beach', 'Whale Shark Diving', 'Koneswaram Temple'] },
]

export default function DestinationsPage() {
  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 hero-overlay z-10" />
        <Image src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=80" alt="Destinations" fill className="object-cover opacity-30" />
        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <span className="text-emerald-300 text-sm font-semibold tracking-widest uppercase">Explore The Island</span>
          <h1 className="text-5xl font-bold text-white mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Destinations</h1>
          <p className="mt-4 text-slate-300 max-w-xl text-lg">From ancient kingdoms to pristine beaches — discover every corner of Sri Lanka.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {destinations.map(d => (
            <div key={d.name} className="group rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover bg-white">
              <div className="relative h-52 w-full overflow-hidden">
                <Image src={d.img} alt={d.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4">
                  <span className="text-xs text-white bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">{d.region}</span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="font-bold text-xl text-slate-800 group-hover:text-emerald-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{d.name}</h2>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">{d.desc}</p>
                <ul className="mt-4 space-y-1.5">
                  {d.highlights.map(h => (
                    <li key={h} className="text-sm text-slate-600 flex items-center gap-2.5">
                      <span className="w-4 h-4 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 relative rounded-3xl overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1600&q=80" alt="Plan your trip" fill className="object-cover" />
          <div className="absolute inset-0 bg-emerald-900/80" />
          <div className="relative z-10 p-12 text-center text-white">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Want a custom itinerary?</h2>
            <p className="text-emerald-100 mt-3 max-w-md mx-auto">Tell us which destinations excite you and we'll craft the perfect trip around them.</p>
            <Link href="/contact" className="mt-8 inline-block bg-white text-emerald-700 font-semibold px-8 py-3.5 rounded-full hover:bg-emerald-50 transition-colors">
              Plan My Trip
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
