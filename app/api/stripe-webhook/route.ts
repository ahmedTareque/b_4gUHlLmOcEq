import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2026-03-25.dahlia',
})

export async function POST(request: NextRequest) {
  const payload = await request.text()
  const signature = request.headers.get('stripe-signature')
  let event: Stripe.Event

  if (process.env.STRIPE_WEBHOOK_SECRET && signature) {
    try {
      event = stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET)
    } catch (err) {
      return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 })
    }
  } else {
    try {
      event = JSON.parse(payload)
    } catch (err) {
      return NextResponse.json({ error: 'Invalid webhook payload' }, { status: 400 })
    }
  }

  switch (event.type) {
    case 'payment_intent.succeeded':
      console.log('Stripe event: payment_intent.succeeded', event.data.object)
      break
    case 'invoice.payment_failed':
      console.log('Stripe event: invoice.payment_failed', event.data.object)
      break
    case 'customer.subscription.created':
      console.log('Stripe event: customer.subscription.created', event.data.object)
      break
    default:
      console.log('Unhandled Stripe event type:', event.type)
  }

  return NextResponse.json({ received: true })
}
