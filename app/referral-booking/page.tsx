import type { Metadata } from 'next'
import BookingFlow from '../BookingFlow'

export const dynamic = 'force-dynamic'

// Private page for referred friends: never indexed, never linked from the public site, not in a sitemap.
export const metadata: Metadata = {
  title: 'Book Your Appointment — Pure Vision Tints',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
}

export default function ReferralBookingPage() {
  return <BookingFlow referral />
}
