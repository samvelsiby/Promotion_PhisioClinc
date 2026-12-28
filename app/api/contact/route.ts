import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, preferredTime, message, visitType, company, source, page, arrivedFrom } = body

    // Honeypot: real visitors never see this field. Accept quietly so bots learn nothing.
    if (typeof company === 'string' && company.trim()) {
      return NextResponse.json({ success: true, message: 'Your appointment request has been submitted successfully. We will contact you soon.' }, { status: 200 })
    }

    // Validate required fields
    if (typeof name !== 'string' || typeof phone !== 'string' || !name.trim() || phone.replace(/\D/g, '').length < 7 || name.length > 120 || phone.length > 40) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const trimmedEmail = typeof email === 'string' ? email.trim() : ''
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    // Email is optional; when given it must be valid so reception can reply to it.
    if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const trimmedName = typeof name === 'string' ? name.trim() : ''
    const replyTo = !trimmedEmail ? undefined : trimmedName ? `${trimmedName} <${trimmedEmail}>` : trimmedEmail

    // Email configuration
    const clinicEmail = process.env.RESEND_CLINIC_EMAIL || 'info@promotionphysiotherapy.ca'
    const toEmails = [clinicEmail]

    // Which form sent it, so reception can see where enquiries come from. Fixed labels only.
    const SOURCES: Record<string, string> = { 'booking-prompt': 'Book with us card', 'request-page': 'Request an appointment page', about: 'About page' }
    const sourceLabel = typeof source === 'string' && SOURCES[source] ? SOURCES[source] : 'Website form'
    const pagePath = typeof page === 'string' && /^\/[\w\-/]{0,120}$/.test(page) ? page : ''
    // How the visitor reached the site (lib/visitSource.ts): a short label, no click IDs.
    const arrival = typeof arrivedFrom === 'string' && /^[\w\s|.\-+()/·,]{1,140}$/.test(arrivedFrom) ? arrivedFrom : 'Unknown'
    const fromAd = /^(Google|Meta|Microsoft) Ads/.test(arrival)

    // Create email content
    const emailSubject = `${fromAd ? '[Ad] ' : ''}New Appointment Request from ${name}`
    const emailBody = `
New Appointment Request

Name: ${name}
Phone: ${phone}
Email: ${trimmedEmail || 'Not provided (call back by phone)'}
Coverage: ${visitType || 'Not specified'}
Preferred Day/Time: ${preferredTime || 'Not specified'}
Message: ${message || 'No message provided'}

---
Sent from: ${sourceLabel}${pagePath ? ` on ${pagePath}` : ''}
Arrived from: ${arrival}
This email was sent from the Pro-Motion Physiotherapy website.
    `.trim()

    // Send email using Resend
    // Note: Update 'from' address after verifying your domain in Resend
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Pro-Motion Physiotherapy <onboarding@resend.dev>'

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmails,
      ...(replyTo ? { replyTo } : {}),
      subject: emailSubject,
      text: emailBody,
    })

    if (error) {
      console.error('Resend error:', error)
      throw new Error('Failed to send email')
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Your appointment request has been submitted successfully. We will contact you soon.'
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing form submission:', error)
    return NextResponse.json(
      {
        error: 'Failed to submit your request. Please try again or call us directly.'
      },
      { status: 500 }
    )
  }
}

