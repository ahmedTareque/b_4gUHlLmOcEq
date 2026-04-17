import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { firstName, lastName, contactNumber, email, date, time } = await request.json()

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Appointment Confirmation - Quick Urgent Care',
      html: `
        <h1>Appointment Confirmed</h1>
        <p>Dear ${firstName} ${lastName},</p>
        <p>Your appointment has been booked successfully.</p>
        <p><strong>Date:</strong> ${new Date(date).toDateString()}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Contact:</strong> ${contactNumber}</p>
        <p>If you need to reschedule or cancel, please contact us at 405-285-7222.</p>
        <p>Thank you for choosing Quick Urgent Care!</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error booking appointment:', error)
    return NextResponse.json({ error: 'Failed to book appointment' }, { status: 500 })
  }
}