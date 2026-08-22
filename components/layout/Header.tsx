'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/tours', label: 'Tours' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/images/Logo.png"
            alt="Ceylon Trails"
            width={100}
            height={36}
            className="object-contain h-9 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className={`text-sm font-medium transition-all duration-200 relative pb-0.5
                after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-emerald-500 after:transition-all after:duration-300
                ${pathname === l.href
                  ? 'text-emerald-600 after:w-full'
                  : 'text-slate-600 hover:text-emerald-600 after:w-0 hover:after:w-full'
                }`}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact"
            className="btn-primary text-white text-sm font-semibold px-5 py-2 rounded-full">
            Plan My Trip
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg hover:bg-slate-100 transition-colors gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border-t border-slate-100 px-4 py-4 space-y-1">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors
                ${pathname === l.href
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-emerald-600'
                }`}
              onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="pt-2">
            <Link href="/contact"
              className="flex items-center justify-center btn-primary text-white font-semibold px-5 py-3 rounded-xl text-sm"
              onClick={() => setOpen(false)}>
              Plan My Trip
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
