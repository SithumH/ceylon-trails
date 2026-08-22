import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const tourData = {
  'cultural-triangle': {
    title: 'Cultural Triangle',
    days: 5,
    price: '$450',
    image: '/images/Cultural Triangle.jfif',
    summary: 'Trace Sri Lanka’s ancient heritage through Sigiriya, Polonnaruwa, and Anuradhapura with expert local guidance.',
    highlights: ['Sigiriya Rock Fortress', 'Ancient ruins of Polonnaruwa', 'Dambulla Cave Temple'],
    inclusions: ['Private transfers', 'Boutique accommodation', 'Breakfast and cultural entry tickets'],
    idealFor: 'History lovers, couples, and first-time visitors',
  },
  'southern-coast': {
    title: 'Southern Coast Escape',
    days: 4,
    price: '$380',
    image: '/images/Southern Coast Escape.jfif',
    summary: 'Soak up golden beaches, colonial charm, and unforgettable marine adventures along Sri Lanka’s southern coast.',
    highlights: ['Galle Dutch Fort', 'Mirissa whale watching', 'Beachside sunsets'],
    inclusions: ['Hotel transfers', 'Day tours', 'Sea adventure activity'],
    idealFor: 'Beach lovers and relaxing romantic escapes',
  },
  'hill-country': {
    title: 'Hill Country Journey',
    days: 6,
    price: '$520',
    image: '/images/Hill Country Journey.jfif',
    summary: 'Experience misty landscapes, scenic train rides, and tea estates in Sri Lanka’s breathtaking highlands.',
    highlights: ['Ella Rock hike', 'Nine Arch Bridge', 'Tea factory experience'],
    inclusions: ['Rail journey support', 'Guided hikes', 'Scenic stays'],
    idealFor: 'Nature travellers and adventure seekers',
  },
  'wildlife-safari': {
    title: 'Wildlife Safari',
    days: 3,
    price: '$320',
    image: '/images/Wildlife Safari.jfif',
    summary: 'Spot leopards, elephants, and exotic birds in the island’s most iconic national parks.',
    highlights: ['Yala National Park', 'Udawalawe safaris', 'Bird watching'],
    inclusions: ['Park jeep safari', 'Professional guide', 'Transport'],
    idealFor: 'Wildlife enthusiasts and photographers',
  },
  'north-discovery': {
    title: 'Northern Discovery',
    days: 5,
    price: '$410',
    image: '/images/Northern Discovery.jfif',
    summary: 'Explore the cultural heart of the north, from fortresses and temples to peaceful island escapes.',
    highlights: ['Jaffna Fort', 'Nainativu Island', 'Casuarina Beach'],
    inclusions: ['Northern route guidance', 'Local cultural experiences', 'Comfortable lodging'],
    idealFor: 'Culture-focused travellers and offbeat explorers',
  },
  'wellness-retreat': {
    title: 'Wellness & Ayurveda',
    days: 7,
    price: '$680',
    image: '/images/Wellness & Ayurveda.jfif',
    summary: 'Restore your mind and body with ayurvedic therapies, scenic stays, and mindful wellness experiences.',
    highlights: ['Ayurvedic treatment', 'Yoga sessions', 'Herbal gardens'],
    inclusions: ['Therapy sessions', 'Yoga classes', 'Wellness meals'],
    idealFor: 'Rejuvenation travellers and wellness seekers',
  },
} as const

interface Props { params: Promise<{ slug: string }> }

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params
  const tour = tourData[slug as keyof typeof tourData]

  if (!tour) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-lg text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Tour not found</p>
          <h1 className="mt-4 text-4xl font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>This itinerary is not available yet.</h1>
          <p className="mt-4 text-slate-600">Explore our other handcrafted experiences or request a custom trip.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tours" className="btn-primary text-white px-6 py-3 rounded-full font-semibold">Browse tours</Link>
            <Link href="/contact" className="border border-slate-300 text-slate-700 px-6 py-3 rounded-full font-semibold">Plan my trip</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          <div>
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Featured tour</span>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>{tour.title}</h1>
            <p className="mt-5 text-slate-600 text-lg leading-relaxed max-w-2xl">{tour.summary}</p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-700">
              <span className="bg-white border border-slate-200 rounded-full px-4 py-2">{tour.days} days</span>
              <span className="bg-white border border-slate-200 rounded-full px-4 py-2">From {tour.price}</span>
              <span className="bg-white border border-slate-200 rounded-full px-4 py-2">Ideal for: {tour.idealFor}</span>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary text-white font-semibold px-8 py-3.5 rounded-full inline-flex items-center justify-center">Book this tour</Link>
              <Link href="/tours" className="border border-slate-300 text-slate-700 font-semibold px-8 py-3.5 rounded-full inline-flex items-center justify-center">View all tours</Link>
            </div>
          </div>

          <div className="relative h-105 w-full overflow-hidden rounded-3xl shadow-xl">
            <Image src={tour.image} alt={tour.title} fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Highlights</h2>
            <ul className="mt-6 space-y-3">
              {tour.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-600">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Included</h2>
            <ul className="mt-6 space-y-3">
              {tour.inclusions.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-600">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 bg-emerald-700 rounded-3xl p-10 text-center text-white">
          <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>Want a custom version of this trip?</h2>
          <p className="mt-3 max-w-xl mx-auto text-emerald-100">We can tailor the itinerary, pacing, and experiences around your travel style and budget.</p>
          <Link href="/contact" className="mt-8 inline-block bg-white text-emerald-700 font-semibold px-8 py-3.5 rounded-full hover:bg-emerald-50 transition-all">Request custom itinerary</Link>
        </div>
      </section>
    </main>
  )
}
