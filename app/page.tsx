import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const tours = [
  {
    slug: 'cultural-triangle',
    title: 'Cultural Triangle',
    days: 5, price: '$450',
    desc: 'Sigiriya, Polonnaruwa & Anuradhapura — ancient kingdoms await.',
    tag: 'Most Popular', color: 'bg-amber-50 text-amber-700',
    img: '/images/Cultural Triangle.jfif',
  },
  {
    slug: 'southern-coast',
    title: 'Southern Coast Escape',
    days: 4, price: '$380',
    desc: 'Galle Fort, Mirissa beach & whale watching adventures.',
    tag: 'Beach & Sea', color: 'bg-blue-50 text-blue-700',
    img: '/images/Southern Coast Escape.jfif',
  },
  {
    slug: 'hill-country',
    title: 'Hill Country Journey',
    days: 6, price: '$520',
    desc: 'Tea plantations, Ella Rock & iconic scenic train rides.',
    tag: 'Nature', color: 'bg-emerald-50 text-emerald-700',
    img: '/images/Hill Country Journey.jfif',
  },
]

const destinations = [
  { name: 'Sigiriya', region: 'North Central', desc: 'Ancient rock fortress', img: '/images/Sigiriya.jfif' },
  { name: 'Galle', region: 'Southern', desc: 'Colonial fort & beaches', img: '/images/Galle.jfif' },
  { name: 'Ella', region: 'Uva', desc: 'Misty mountains & tea', img: '/images/Ella.jfif' },
  { name: 'Yala', region: 'Southern', desc: 'Leopards & wildlife', img: '/images/yala.webp' },
  { name: 'Kandy', region: 'Central', desc: 'Sacred temple & culture', img: '/images/Kandy.jfif' },
  { name: 'Mirissa', region: 'Southern', desc: 'Whale watching & surf', img: '/images/Mirissa.jfif' },
]

const stats = [
  { value: '500+', label: 'Happy Travellers' },
  { value: '50+', label: 'Tour Packages' },
  { value: '9+', label: 'Years Experience' },
  { value: '4.9★', label: 'Average Rating' },
]

const testimonials = [
  { name: 'Sarah M.', country: 'UK', text: 'Absolutely magical. Ceylon Trails made our honeymoon unforgettable. Every detail was perfect.', tour: 'Hill Country Journey', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { name: 'James K.', country: 'Australia', text: 'The wildlife safari exceeded all expectations. Our guide knew exactly where to find the leopards!', tour: 'Wildlife Safari', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { name: 'Priya R.', country: 'Singapore', text: 'From Sigiriya to Galle, every moment was curated beautifully. Will definitely return.', tour: 'Cultural Triangle', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
]

const features = [
  {
    title: 'Tailored Itineraries',
    desc: 'Every journey is crafted around your interests, pace, and budget — no two trips are the same.',
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=600&q=80',
  },
  {
    title: 'Expert Local Guides',
    desc: 'Our passionate guides bring Sri Lanka to life with stories, knowledge, and hidden gems.',
    img: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&q=80',
  },
  {
    title: 'Premium Experience',
    desc: 'Handpicked stays, seamless logistics, and 24/7 support — so you can focus on the magic.',
    img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
  },
]

export default function HomePage() {
  return (
    <main className="overflow-hidden">

      {/* Hero */}
      <section className="relative h-[60vh] sm:h-[75vh] md:min-h-[92vh] flex items-center justify-center bg-slate-900">
        <div className="absolute inset-0 hero-overlay z-10" />
        <Image
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920&q=85"
          alt="Sri Lanka landscape"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="relative z-20 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto">
          <span className="inline-block text-emerald-300 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4 sm:mb-6 border border-emerald-400/40 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-900/30">
            Premium Sri Lanka Travel
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 sm:mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Discover Sri Lanka,<br />
            <span className="text-emerald-400">Your Way.</span>
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-10">
            Handcrafted journeys through ancient temples, misty mountains, golden beaches, and wild jungles — tailored just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/tours" className="btn-primary text-white font-semibold px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base">
              Explore Our Tours
            </Link>
            <Link href="/contact" className="border border-white/40 text-white font-semibold px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-base hover:bg-white/10 transition-colors backdrop-blur-sm">
              Plan My Trip →
            </Link>
          </div>
        </div>
        <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 text-white/50 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-8 bg-white/30 animate-pulse"></div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-emerald-700 py-8">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{s.value}</div>
              <div className="text-emerald-200 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
            <h2 className="text-4xl font-bold mt-3 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>The Ceylon Trails Difference</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="group rounded-2xl overflow-hidden border border-slate-100 shadow-sm card-hover">
                <div className="relative h-48 w-full">
                  <Image src={f.img} alt={f.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-slate-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tours */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Handpicked For You</span>
              <h2 className="text-4xl font-bold mt-2 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Popular Tours</h2>
            </div>
            <Link href="/tours" className="hidden md:flex items-center gap-2 text-emerald-600 font-medium text-sm hover:gap-3 transition-all">
              View all tours <span>→</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {tours.map(t => (
              <div key={t.slug} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover group">
                <div className="relative h-52 w-full overflow-hidden">
                  <Image src={t.img} alt={t.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${t.color}`}>{t.tag}</span>
                  <h3 className="font-bold text-xl mt-3 text-slate-800 group-hover:text-emerald-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{t.title}</h3>
                  <p className="text-slate-500 text-sm mt-2 leading-relaxed">{t.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">{t.days} days</span>
                      <span className="font-bold text-emerald-600 text-lg">From {t.price}</span>
                    </div>
                    <Link href="/contact" className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-14">
            <div>
              <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Explore The Island</span>
              <h2 className="text-4xl font-bold mt-2 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Top Destinations</h2>
            </div>
            <Link href="/destinations" className="hidden md:flex items-center gap-2 text-emerald-600 font-medium text-sm hover:gap-3 transition-all">
              View all <span>→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {destinations.map((d, i) => (
              <div key={d.name} className={`relative rounded-2xl overflow-hidden card-hover cursor-pointer group ${i === 0 ? 'md:row-span-2' : ''}`}>
                <div className={`relative w-full ${i === 0 ? 'h-72 md:h-full min-h-[360px]' : 'h-44'}`}>
                  <Image src={d.img} alt={d.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="text-xs text-emerald-300 font-medium mb-1">{d.region}</div>
                  <h3 className="font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>{d.name}</h3>
                  <p className="text-white/70 text-xs mt-0.5">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">What Travellers Say</span>
            <h2 className="text-4xl font-bold mt-2 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Real Stories, Real Experiences</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm card-hover">
                <div className="text-emerald-500 text-3xl mb-4 font-serif">"</div>
                <p className="text-slate-600 text-sm leading-relaxed italic">{t.text}</p>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 text-sm">{t.name}</div>
                      <div className="text-xs text-slate-400">{t.country}</div>
                    </div>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">{t.tour}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 hero-overlay z-10" />
        <Image
          src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1920&q=80"
          alt="Sri Lanka"
          fill
          className="object-cover opacity-30"
        />
        <div className="relative z-20 text-center text-white px-6 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
            Your Dream Sri Lanka Trip Starts Here
          </h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Tell us your dream and we'll craft the perfect itinerary — completely tailored to you.
          </p>
          <Link href="/contact" className="btn-primary text-white font-semibold px-10 py-4 rounded-full text-base inline-block">
            Start Planning Today
          </Link>
        </div>
      </section>

    </main>
  )
}
