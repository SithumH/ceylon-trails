import React from 'react'

export default function AdminDashboardPage() {
  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border rounded p-4 shadow">Pending Inquiries<br /><span className="text-2xl font-bold">0</span></div>
        <div className="bg-white border rounded p-4 shadow">Featured Tours<br /><span className="text-2xl font-bold">0</span></div>
        <div className="bg-white border rounded p-4 shadow">Testimonials Awaiting Approval<br /><span className="text-2xl font-bold">0</span></div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Recent Activity</h2>
        <div className="mt-4 space-y-2">No activity yet.</div>
      </div>
    </section>
  )
}
