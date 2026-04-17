'use client'

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { formatCurrency } from '@/lib/utils/format-currency'
import client from '@/lib/api/client'
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js'

interface DonationCheckoutFormProps {
  onSuccess?: () => void
}

function CrescentBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#D2B07D] bg-[#F9E5B8] px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-[#C8973A]">
      <span className="text-base">⟨</span>
      <span>donation panel</span>
      <span className="text-base">⟩</span>
    </span>
  )
}

function LoaderDot() {
  return <span className="inline-block h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
}

function CompletionDot() {
  return <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-white">✓</span>
}

export function DonationCheckoutForm({ onSuccess }: DonationCheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    amount: 5000,
    donationType: 'one_time',
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    purpose: 'General',
    note: '',
    coverFee: false,
  })

  const purposes = ['General', 'Zakat', 'Building Fund', 'Education', 'Healthcare']

  const feeAmount = Math.max(30, Math.round(formData.amount * 0.029 + 30))
  const totalAmount = formData.coverFee ? formData.amount + feeAmount : formData.amount

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement
    const { name, value, type, checked } = target

    if (name === 'amount') {
      const amountInCents = Math.max(0, Math.round(Number(value) * 100) || 0)
      setFormData((prev) => ({ ...prev, amount: amountInCents }))
      setError(null)
      return
    }

    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }))
      setError(null)
      return
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!stripe || !elements) {
      setError('Stripe not loaded')
      return
    }

    if (!formData.donorName) {
      setError('Please enter your full name')
      toast.error('Name is required')
      return
    }

    if (!formData.donorEmail) {
      setError('Please enter your email address')
      toast.error('Email is required')
      return
    }

    if (formData.amount < 100) {
      setError('Minimum donation is $1.00')
      toast.error('Donation amount too small')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await client.post(`/api/mosques/:slug/donations/create-intent`, {
        amount: totalAmount,
        donation_type: formData.donationType,
        donor_name: formData.donorName,
        donor_email: formData.donorEmail,
        donor_phone: formData.donorPhone,
        purpose: formData.purpose.toLowerCase(),
        note: formData.note,
        cover_fee: formData.coverFee,
      })

      const { client_secret } = response.data.data
      // console.log('[Donation] Payment intent created, confirming payment...', response)
      const cardElement = elements.getElement(CardElement)
      if (!cardElement) {
        throw new Error('Card element not found')
      }

      const { error: stripeError } = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: formData.donorName,
            email: formData.donorEmail,
            phone: formData.donorPhone,
          },
        },
      })

      if (stripeError) {
        throw stripeError
      }

      console.log('[Donation] Payment confirmed')
      setSuccess(true)
      toast.success('Donation completed successfully!')

      setTimeout(() => {
        onSuccess?.()
      }, 1800)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to process donation'
      console.error('[Donation] Error:', err)
      setError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-[32px] border border-[#D9C29A] bg-[#FAF7F2] p-8 shadow-[0_32px_64px_rgba(200,145,58,0.12)]"
      style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(200,145,58,0.14), transparent 36%), radial-gradient(circle at bottom left, rgba(200,145,58,0.12), transparent 34%)' }}
    >
      <div className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-[#D29E40]/10 blur-3xl animate-[float_11s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -left-12 bottom-10 h-52 w-52 rounded-full bg-[#C8973A]/12 blur-3xl animate-[float_13s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute inset-0 rounded-[32px] border border-[#ECD2A5]/40" />
      <div className="relative z-10 space-y-6">
        <div className="mb-6 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <CrescentBadge />
            <span className="text-sm uppercase tracking-[0.36em] text-[#B18A2E]">Premium mosque giving</span>
          </div>
          <div className="overflow-hidden rounded-full border border-[#D9C29A]/50 bg-[#FEF3DF]/80 px-5 py-4 text-lg font-semibold text-[#111827] shadow-[0_8px_32px_rgba(200,145,58,0.08)]">
            Give with care, clarity, and modern mosque branding.
          </div>
          <p className="max-w-2xl text-sm leading-7 text-[#5B677C]">
            Choose one-time or recurring giving, personalize your donation, and cover Stripe processing fees so more support reaches the mosque.
          </p>
        </div>

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[28px] border border-[#D8E7D7] bg-[#EFF9F4] p-4 text-sm text-[#164029]"
          >
            Donation initiated successfully. A secure Stripe checkout flow will begin next.
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[28px] border border-[#F3D1C5] bg-[#FFF1EE] p-4 text-sm text-[#9C2A2A]"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="grid gap-4 lg:grid-cols-[1.3fr_0.95fr]">
            <div className="rounded-[28px] border border-[#E4D2B8] bg-[#F2EDE4] p-5">
              <p className="text-xs uppercase tracking-[0.34em] text-[#7A6A56]">Donation frequency</p>
              <div className="mt-4 flex gap-2">
                {[
                  { label: 'One-Time', value: 'one_time' },
                  { label: 'Monthly', value: 'monthly' },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, donationType: option.value }))}
                    className={`w-full rounded-[24px] border px-4 py-3 text-sm font-semibold transition ${
                      formData.donationType === option.value
                        ? 'border-[#C8973A] bg-[#C8973A] text-white shadow-[0_12px_24px_rgba(200,145,58,0.16)]'
                        : 'border-[#D9C29A] bg-white text-[#111827] hover:border-[#C8973A]/60'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#E4D2B8] bg-[#F2EDE4] p-5">
              <div className="flex items-center justify-between text-sm font-medium text-[#5B677C]">
                <span>Cover processing fee</span>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="coverFee"
                    checked={formData.coverFee}
                    onChange={handleInputChange}
                    disabled={isLoading || success}
                    className="h-4 w-4 rounded border-[#D9C29A] text-[#C8973A] focus:ring-[#C8973A]"
                  />
                  <span className="text-[#111827]">Yes</span>
                </label>
              </div>
              <p className="mt-3 text-xs text-[#7A6A56]">
                Covering fees means more of the gift reaches your mosque programs.
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#5B677C]">Donation amount</label>
              <div className="flex items-center gap-3 rounded-[28px] border border-[#D9C29A] bg-white px-4 py-3 shadow-sm">
                <span className="text-2xl font-semibold text-[#111827]">$</span>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount / 100}
                  onChange={handleInputChange}
                  placeholder="50.00"
                  step="0.01"
                  min="1"
                  className="w-full bg-transparent text-2xl font-semibold text-[#111827] outline-none"
                  disabled={isLoading || success}
                />
              </div>
              <p className="mt-2 text-xs text-[#7A6A56]">Enter any amount from $1.00. Popular gifts: $25, $50, $100.</p>
            </div>

            <div className="rounded-[28px] border border-[#E4D2B8] bg-[#F2EDE4] p-5">
              <p className="text-xs uppercase tracking-[0.34em] text-[#7A6A56]">Estimated total</p>
              <p className="mt-3 text-3xl font-semibold text-[#111827]">{formatCurrency(totalAmount)}</p>
              <p className="mt-2 text-sm text-[#5B677C]">{formData.coverFee ? 'Includes processing fee' : 'No extra cost added'}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-[#5B677C] mb-2">Full Name *</label>
              <input
                type="text"
                name="donorName"
                value={formData.donorName}
                onChange={handleInputChange}
                placeholder="Ahmed Hassan"
                className="w-full rounded-[24px] border border-[#D9C29A] bg-white px-4 py-3 text-sm text-[#111827] outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/20"
                disabled={isLoading || success}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5B677C] mb-2">Email Address *</label>
              <input
                type="email"
                name="donorEmail"
                value={formData.donorEmail}
                onChange={handleInputChange}
                placeholder="ahmed@example.com"
                className="w-full rounded-[24px] border border-[#D9C29A] bg-white px-4 py-3 text-sm text-[#111827] outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/20"
                disabled={isLoading || success}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-[#5B677C] mb-2">Phone number</label>
              <input
                type="tel"
                name="donorPhone"
                value={formData.donorPhone}
                onChange={handleInputChange}
                placeholder="+1 555 123 4567"
                className="w-full rounded-[24px] border border-[#D9C29A] bg-white px-4 py-3 text-sm text-[#111827] outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/20"
                disabled={isLoading || success}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5B677C] mb-2">Donation purpose</label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleInputChange}
                className="w-full rounded-[24px] border border-[#D9C29A] bg-white px-4 py-3 text-sm text-[#111827] outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/20"
                disabled={isLoading || success}
              >
                {purposes.map((purpose) => (
                  <option key={purpose} value={purpose}>
                    {purpose}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#5B677C] mb-2">Add a note</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleInputChange}
              placeholder="Use my donation for the Ramadan outreach fund"
              rows={4}
              className="w-full rounded-[24px] border border-[#D9C29A] bg-white px-4 py-3 text-sm text-[#111827] outline-none focus:border-[#C8973A] focus:ring-2 focus:ring-[#C8973A]/20"
              disabled={isLoading || success}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#5B677C] mb-2">Card details</label>
            <div className="rounded-[24px] border border-[#D9C29A] bg-white p-4 focus-within:border-[#C8973A] focus-within:ring-2 focus-within:ring-[#C8973A]/20">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#111827',
                      '::placeholder': {
                        color: '#9CA3AF',
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-[#E4D2B8] bg-[#F2EDE4] p-5">
              <p className="text-sm font-semibold text-[#111827]">Review your donation</p>
              <div className="mt-4 space-y-3 text-sm text-[#5B677C]">
                <div className="flex justify-between">
                  <span>Donation amount</span>
                  <span className="font-semibold text-[#111827]">{formatCurrency(formData.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frequency</span>
                  <span className="font-semibold text-[#111827]">{formData.donationType === 'monthly' ? 'Monthly' : 'One-time'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing fee</span>
                  <span className="font-semibold text-[#111827]">{formData.coverFee ? formatCurrency(feeAmount) : '$0.00'}</span>
                </div>
                <div className="border-t border-[#D9C29A] pt-4 flex justify-between text-base font-semibold text-[#111827]">
                  <span>Total</span>
                  <span>{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-[#E4D2B8] bg-white p-5 shadow-[0_10px_24px_rgba(200,145,58,0.08)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7A6A56]">Why give now?</p>
              <p className="mt-3 text-sm leading-6 text-[#111827]">
                Your donation creates stronger mosque programs, reliable outreach, and a better experience for every community member.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-[#5B677C]">
                <li>• Secure Stripe payment processing.</li>
                <li>• A digital receipt will be emailed to you.</li>
                <li>• Monthly gifts help sustain mosque operations year-round.</li>
              </ul>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || success}
            className="flex w-full items-center justify-center gap-2 rounded-[24px] bg-[#C8973A] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(200,145,58,0.24)] transition hover:bg-[#D29E40] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <LoaderDot />
            ) : success ? (
              <CompletionDot />
            ) : (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-white">✦</span>
            )}
            {isLoading ? 'Initiating checkout' : success ? 'Donation started' : `Give ${formatCurrency(totalAmount)}`}
          </button>

          <p className="text-center text-xs text-[#7A6A56]">
            🔒 Donations are processed securely with Stripe and protected by industry-standard encryption.
          </p>
        </form>
      </div>
    </motion.div>
  )
}
