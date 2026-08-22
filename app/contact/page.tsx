'use client'
import React, { useState } from 'react'

const contactInfo = [
  { icon: '📍', label: 'Address', value: 'Matara, Sri Lanka' },
  { icon: '📞', label: 'Phone', value: '+94 76 906 5760' },
  { icon: '✉️', label: 'Email', value: 'hello@ceylontrails.lk' },
  { icon: '🕐', label: 'Working Hours', value: 'Mon – Sat: 8:00 AM – 6:00 PM' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', tour: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const subject = form.tour ? `Trip inquiry: ${form.tour}` : 'New trip inquiry'
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Tour: ${form.tour || 'Custom itinerary'}`,
      '',
      'Message:',
      form.message,
    ].join('\n')

    window.location.href = `mailto:hello@ceylontrails.lk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen">
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 hero-overlay z-10" />
        <div className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80')" }} />
        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <span className="text-emerald-300 text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h1 className="text-5xl font-bold text-white mt-3" style={{ fontFamily: 'Playfair Display, serif' }}>Contact Us</h1>
          <p className="mt-4 text-slate-300 max-w-xl text-lg">Ready to plan your dream trip? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-14">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-800 mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>Let's Plan Together</h2>
            <div className="space-y-6">
              {contactInfo.map(c => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{c.icon}</div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{c.label}</div>
                    <div className="text-slate-700 mt-0.5 text-sm">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-emerald-50 rounded-2xl p-6">
              <div className="text-3xl mb-3">💬</div>
              <h3 className="font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Quick Response</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">We typically respond within 2–4 hours during business hours. For urgent inquiries, please call us directly.</p>
            </div>
          </div>

          <div className="md:col-span-3">
            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center py-16">
                  <div className="text-7xl mb-6">✅</div>
                  <h3 className="text-2xl font-bold text-slate-800" style={{ fontFamily: 'Playfair Display, serif' }}>Message Sent!</h3>
                  <p className="text-slate-500 mt-3 max-w-sm mx-auto">Thank you for reaching out. Your email app should open to send the inquiry, and our team will get back to you within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', tour: '', message: '' }) }}
                    className="mt-8 text-emerald-600 font-medium text-sm hover:underline">
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-8">
                <h3 className="text-xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                        placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email *</label>
                      <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                        placeholder="you@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                      placeholder="+94 77 000 0000" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Interested Tour</label>
                    <select value={form.tour} onChange={e => setForm({ ...form, tour: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all bg-white">
                      <option value="">Select a tour (optional)</option>
                      <option>Cultural Triangle</option>
                      <option>Southern Coast Escape</option>
                      <option>Hill Country Journey</option>
                      <option>Wildlife Safari</option>
                      <option>Northern Discovery</option>
                      <option>Wellness & Ayurveda</option>
                      <option>Custom Itinerary</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Message *</label>
                    <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all resize-none"
                      rows={5} placeholder="Tell us about your dream trip — dates, group size, interests..." />
                  </div>
                  <button type="submit" className="w-full btn-primary text-white font-semibold py-4 rounded-xl text-base">
                    Send Inquiry →
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
