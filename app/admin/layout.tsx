import React from 'react'

export const metadata = {
  title: 'Admin — Ceylon Trails',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="flex">
          <aside className="w-64 bg-white border-r min-h-screen p-4">
            <h2 className="font-bold text-lg">Admin</h2>
            <nav className="mt-6 space-y-2 text-sm">
              <a href="/admin" className="block text-emerald-600">Dashboard</a>
              <a href="/admin/tours" className="block">Manage Tours</a>
              <a href="/admin/inquiries" className="block">Inquiries</a>
              <a href="/admin/testimonials" className="block">Testimonials</a>
            </nav>
          </aside>

          <div className="flex-1 p-6">
            <header className="mb-6">
              <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
            </header>
            <main>{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
