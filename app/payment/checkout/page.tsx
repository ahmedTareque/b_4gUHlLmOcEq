'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import CheckoutForm from '@/components/CheckoutForm'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

export default function PaymentCheckoutPage() {
  const searchParams = useSearchParams()
  const clientSecret = searchParams?.get('clientSecret') ?? ''
  const amount = searchParams?.get('amount') ?? ''
  const description = searchParams?.get('description') ?? ''

  const options = useMemo(
    () => ({
      clientSecret,
      appearance: { theme: 'stripe' as const },
    }),
    [clientSecret],
  )

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-xl mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold mb-6">Missing payment session</h1>
          <p className="text-sm text-slate-600 mb-6">
            We could not find a Stripe payment session. Please go back and start the payment flow again.
          </p>
          <Link href="/payment" className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-white">
            Back to Payment Form
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-8 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
          <h1 className="text-3xl font-bold mb-4">Confirm Your Payment</h1>
          <p className="text-slate-600 mb-2">Amount: <strong>${amount}</strong></p>
          <p className="text-slate-600 mb-4">Description: <strong>{description}</strong></p>
          <p className="text-sm text-slate-500">Enter your billing information and card details below.</p>
        </div>
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  )
}
