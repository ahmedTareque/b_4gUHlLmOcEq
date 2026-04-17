'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function PaymentPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const createPaymentIntent = async (amount: number, description: string) => {
    setIsLoading(true)
    setError('')

    const response = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, description }),
    })

    const data = await response.json()

    if (!response.ok || !data?.clientSecret) {
      setError(data?.error || 'Unable to create payment session. Please try again.')
      setIsLoading(false)
      return
    }

    router.push(
      `/payment/checkout?clientSecret=${encodeURIComponent(data.clientSecret)}&amount=${encodeURIComponent(
        amount.toString(),
      )}&description=${encodeURIComponent(description)}`,
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-8">Make a Payment</h1>
        <PaymentForm onSubmit={createPaymentIntent} isLoading={isLoading} />
        {error ? <p className="mt-4 text-center text-red-600">{error}</p> : null}
      </div>
    </div>
  )
}

function PaymentForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (amount: number, description: string) => void
  isLoading: boolean
}) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(parseFloat(amount), description)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">Amount ($)</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-lg"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg"
          rows={3}
          required
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary text-primary-foreground p-3 rounded-lg"
      >
        {isLoading ? 'Creating payment...' : 'Pay Now'}
      </button>
    </form>
  )
}
