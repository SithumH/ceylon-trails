import React from 'react'

interface Props { params: Promise<{ slug: string }> }

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params
  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold">Tour: {slug}</h1>
      <p className="mt-4 text-slate-700">Detailed description for tour {slug} will go here.</p>
    </main>
  )
}
