import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Tours | Ceylon Trails',
  description: 'Explore our handcrafted Sri Lanka tour packages — Cultural Triangle, Southern Coast, Hill Country, Wildlife Safari and more.',
  keywords: 'Sri Lanka tours, Cultural Triangle tour, Ella tour, Galle tour, wildlife safari Sri Lanka, Ceylon Trails tours',
  openGraph: {
    title: 'Our Tours | Ceylon Trails',
    description: 'Explore our handcrafted Sri Lanka tour packages.',
    images: [{ url: '/images/Cultural Triangle.jfif', alt: 'Sri Lanka Tours' }],
  },
}

const tours = [
  { slug: 'cultural-triangle', title: 'Cultural Triangle', days: 5, price: '$450', desc: 'Journey through Sri Lanka\'s ancient kingdoms — Sigiriya, Polonnaruwa & Anuradhapura.', tag: 'Most Popular', tagColor: 'bg-amber-50 text-amber-700', highlights: ['Sigiriya Rock Fortress', 'Polonnaruwa Ruins', 'Dambulla Cave Temple'], img: '/images/Cultural Triangle.jfif' },
  { slug: 'southern-coast', title: 'Southern Coast Escape', days: 4, price: '$380', desc: 'Galle Fort, Mirissa beach, whale watching & turtle nesting sites along the coast.', tag: 'Beach & Sea', tagColor: 'bg-blue-50 text-blue-700', highlights: ['Galle Dutch Fort', 'Whale Watching', 'Mirissa Beach'], img: '/images/Southern Coast Escape.jfif' },
  { slug: 'hill-country', title: 'Hill Country Journey', days: 6, price: '$520', desc: 'Tea plantations, Ella Rock hike, and the iconic Nine Arch Bridge in the misty highlands.', tag: 'Nature', tagColor: 'bg-emerald-50 text-emerald-700', highlights: ['Ella Rock Hike', 'Nine Arch Bridge', 'Tea Factory Visit'], img: '/images/Hill Country Journey.jfif' },
  { slug: 'wildlife-safari', title: 'Wildlife Safari', days: 3, price: '$320', desc: 'Yala & Udawalawe — leopards, elephants, and exotic birdlife in their natural habitat.', tag: 'Adventure', tagColor: 'bg-orange-50 text-orange-700', highlights: ['Yala National Park', 'Udawalawe Elephants', 'Bird Watching'], img: '/images/Wildlife Safari.jfif' },
  { slug: 'north-discovery', title: 'Northern Discovery', days: 5, price: '$410', desc: 'Jaffna peninsula, Nainativu island, and the untouched beauty of the north.', tag: 'Off the Beaten Path', tagColor: 'bg-purple-50 text-purple-700', highlights: ['Jaffna Fort', 'Nainativu Island', 'Casuarina Beach'], img: '/images/Northern Discovery.jfif' },
  { slug: 'wellness-retreat', title: 'Wellness & Ayurveda', days: 7, price: '$680', desc: 'Ayurvedic treatments, yoga retreats, and serene nature escapes for mind and body.', tag: 'Wellness', tagColor: 'bg-rose-50 text-rose-700', highlights: ['Ayurveda Treatments', 'Yoga Sessions', 'Herbal Gardens'], img: '/images/Wellness & Ayurveda.jfif' },
]

export default function ToursPage() {
  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 hero-overlay z-10" />
        <Image src="https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=1600&q=80" alt="Tours" fill className="object-cover opacity-30" />
        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <span className="text-emerald-300 text-sm font-semibold tracking-widest uppercase">Handcrafted Experiences</span>
          <h1 className="text-5xl font-bold text-white mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Our Tours</h1>
          <p className="mt-4 text-slate-300 max-w-xl text-lg">Every tour is thoughtfully designed to give you the most authentic Sri Lanka experience.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map(t => (
            <div key={t.slug} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover flex flex-col group">
              <div className="relative h-52 w-full overflow-hidden">
                <Image src={t.img} alt={t.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${t.tagColor}`}>{t.tag}</span>
                  <span className="text-xs text-slate-400 font-medium">{t.days} days</span>
                </div>
                <h2 className="font-bold text-xl text-slate-800 group-hover:text-emerald-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{t.title}</h2>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed flex-1">{t.desc}</p>
                <ul className="mt-5 space-y-2">
                  {t.highlights.map(h => (
                    <li key={h} className="text-sm text-slate-600 flex items-center gap-2.5">
                      <span className="w-4 h-4 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs flex-shrink-0">✓</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">Starting from</span>
                    <div className="font-bold text-emerald-600 text-xl">{t.price}</div>
                  </div>
                  <Link href="/contact" className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-emerald-700 py-16 text-center text-white px-6">
        <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Can't find what you're looking for?</h2>
        <p className="mt-3 text-emerald-100 max-w-md mx-auto">We specialise in fully custom itineraries. Tell us your dream trip and we'll make it happen.</p>
        <Link href="/contact" className="mt-8 inline-block bg-white text-emerald-700 font-semibold px-8 py-3.5 rounded-full hover:bg-emerald-50 transition-colors">
          Request Custom Tour
        </Link>
      </section>
    </main>
  )
}
