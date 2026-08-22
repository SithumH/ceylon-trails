import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Ceylon Trails',
  description: 'Learn about Ceylon Trails — a premium Sri Lanka travel agency based in Matara, crafting unforgettable journeys since 2015.',
  keywords: 'Ceylon Trails about, Sri Lanka travel agency, Matara travel agency, local guides Sri Lanka',
  openGraph: {
    title: 'About Us | Ceylon Trails',
    description: 'Premium Sri Lanka travel agency based in Matara.',
    images: [{ url: '/images/Kandy.jfif', alt: 'Ceylon Trails Team' }],
  },
}

const stats = [
  { value: '500+', label: 'Happy Travellers' },
  { value: '50+', label: 'Tour Packages' },
  { value: '9+', label: 'Years Experience' },
  { value: '25+', label: 'Destinations' },
]

const values = [
  { title: 'Sustainable Travel', desc: 'We partner with eco-friendly accommodations and actively support local communities.', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80' },
  { title: 'Authentic Experiences', desc: 'No cookie-cutter tours — every itinerary is thoughtfully personalised to you.', img: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&q=80' },
  { title: 'Your Safety First', desc: 'Fully licensed, insured, and committed to your wellbeing every step of the way.', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80' },
]

const team = [
  { name: 'Rohan Perera', role: 'Founder & Lead Guide', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
  { name: 'Amali Silva', role: 'Travel Experience Designer', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
  { name: 'Kasun Fernando', role: 'Wildlife & Nature Expert', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 hero-overlay z-10" />
        <Image src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1600&q=80" alt="About" fill className="object-cover opacity-30" />
        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <span className="text-emerald-300 text-sm font-semibold tracking-widest uppercase">Our Story</span>
          <h1 className="text-5xl font-bold text-white mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>About Ceylon Trails</h1>
          <p className="mt-4 text-slate-300 max-w-xl text-lg">Passionate about sharing the real Sri Lanka with the world.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Who We Are</span>
            <h2 className="text-4xl font-bold mt-3 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Born From a Love of Sri Lanka</h2>
            <p className="mt-6 text-slate-600 leading-relaxed">
              Ceylon Trails was born from a deep love for Sri Lanka — its ancient temples, misty mountains, golden beaches, and warm-hearted people. We believe every traveller deserves more than a tourist checklist.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Founded in 2015 by a team of local travel enthusiasts, we combine insider knowledge with world-class service to deliver experiences that stay with you long after you return home.
            </p>
            <Link href="/contact" className="mt-8 inline-block btn-primary text-white font-semibold px-7 py-3.5 rounded-full">
              Start Your Journey
            </Link>
          </div>
          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=900&q=80"
              alt="Sri Lanka beauty"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-5">
              <blockquote className="text-slate-700 text-base italic" style={{ fontFamily: 'Playfair Display, serif' }}>
                "Sri Lanka is not just a destination — it's a feeling."
              </blockquote>
              <div className="mt-2 text-sm text-slate-500">— Rohan Perera, Founder</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-emerald-700 py-16">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>{s.value}</div>
              <div className="text-emerald-200 text-sm mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">Our Principles</span>
            <h2 className="text-4xl font-bold mt-3 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>What We Stand For</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(v => (
              <div key={v.title} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover group">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={v.img} alt={v.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>{v.title}</h3>
                  <p className="text-slate-500 text-sm mt-3 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-emerald-600 text-sm font-semibold tracking-widest uppercase">The People Behind It</span>
          <h2 className="text-4xl font-bold mt-3 text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Meet Our Team</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {team.map(m => (
            <div key={m.name} className="text-center card-hover group">
              <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden shadow-md mb-4">
                <Image src={m.img} alt={m.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>{m.name}</h3>
              <p className="text-emerald-600 text-sm mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
