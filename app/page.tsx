import BookingFlow from './BookingFlow'

// The booking flow depends on today's date (specials end, the new location opens), so render per request
export const dynamic = 'force-dynamic'

export default function BookingPage() {
  return <BookingFlow />
}
