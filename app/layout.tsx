import '../styles/globals.css'
import React from 'react'
import Header from '../components/layout/Header'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Ceylon Trails | Luxury Sri Lanka Travel',
  description: 'Handcrafted luxury travel experiences across Sri Lanka. Tours, destinations, and custom itineraries tailored just for you.',
  keywords: 'Sri Lanka travel, Ceylon Trails, Sri Lanka tours, Sigiriya, Ella, Kandy, Galle, luxury travel, travel agency Matara',
  openGraph: {
    title: 'Ceylon Trails | Luxury Sri Lanka Travel',
    description: 'Handcrafted luxury travel experiences across Sri Lanka.',
    url: 'https://ceylontrails.lk',
    siteName: 'Ceylon Trails',
    images: [{ url: '/images/Logo.png', width: 800, height: 600, alt: 'Ceylon Trails' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ceylon Trails | Luxury Sri Lanka Travel',
    description: 'Handcrafted luxury travel experiences across Sri Lanka.',
    images: ['/images/Logo.png'],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://ceylontrails.lk'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">
        <Header />
        {children}

        <footer className="bg-slate-900 text-white pt-14 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            {/* Top grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-slate-700">

              {/* Brand */}
              <div className="sm:col-span-2">
                <Image
                  src="/images/Logo.png"
                  alt="Ceylon Trails"
                  width={110}
                  height={40}
                  className="object-contain h-10 w-auto brightness-0 invert mb-4"
                />
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                  Crafting unforgettable journeys through the pearl of the Indian Ocean since 2015.
                </p>
                <div className="mt-5 flex gap-3">
                  {[
                    { label: 'Facebook', icon: 'f' },
                    { label: 'Instagram', icon: '✦' },
                    { label: 'Twitter', icon: '𝕏' },
                  ].map(s => (
                    <div key={s.label}
                      title={s.label}
                      className="w-9 h-9 bg-slate-800 rounded-full flex items-center justify-center text-xs font-bold text-slate-300 cursor-pointer hover:bg-emerald-600 hover:text-white transition-all">
                      {s.icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Explore links */}
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-widest text-slate-400 mb-4">Explore</h4>
                <ul className="space-y-3 text-sm text-slate-300">
                  {[['Tours', '/tours'], ['Destinations', '/destinations'], ['About Us', '/about'], ['Contact', '/contact']].map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="hover:text-emerald-400 transition-colors hover:translate-x-1 inline-block transition-transform">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact info */}
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-widest text-slate-400 mb-4">Contact</h4>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">📍</span> Matara, Sri Lanka</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">📞</span> +94 76 906 5760</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">✉️</span> hello@ceylontrails.lk</li>
                  <li className="flex items-start gap-2"><span className="text-emerald-500 mt-0.5">🕐</span> Mon–Sat: 8AM – 6PM</li>
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
              <span>© {new Date().getFullYear()} Ceylon Trails. All rights reserved.</span>
              <span>Designed with ❤️ for Sri Lanka</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
