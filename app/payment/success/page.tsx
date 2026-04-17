'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const event = searchParams?.get('event')

  useEffect(() => {
    if (event) {
      window.alert(`Stripe event received: ${event}`)
    } else {
      window.alert('Payment completed successfully!')
    }
  }, [event])

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-sm">
          <h1 className="text-3xl font-bold mb-4">Payment Successful</h1>
          <p className="text-slate-600 mb-6">Your payment has been completed. Thank you for choosing Quick Urgent Care.</p>
          {event ? (
            <p className="mb-6 text-sm text-slate-500">Received Stripe event: <strong>{event}</strong></p>
          ) : null}
          <Link href="/" className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
