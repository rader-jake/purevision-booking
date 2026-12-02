// Pure Vision Tints is moving. Appointments through Dec 31, 2026 are in Hockley; the Houston
// location opens Jan 4, 2027. Jan 1–3 is closed (moving). Keep in sync with services/locations.js
// in the receptionistAI backend repo.
export interface ShopLocation {
  id: 'hockley' | 'houston'
  name: string
  address: string
  mapsUrl: string
  hours: string
  slots: string[]
  // Shown on the "wait or drop off" lines
  waitNote: string
  dropoffStep: string
}

export const OPENING_DATE = '2027-01-04'
export const LAST_HOCKLEY_DATE = '2026-12-31'

export const HOCKLEY: ShopLocation = {
  id: 'hockley',
  name: 'Hockley',
  address: '33619 Falcon Spring Street, Hockley, TX 77447',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=33619+Falcon+Spring+Street+Hockley+TX+77447',
  hours: '9AM–5PM',
  slots: ['9AM', '11AM', '1PM', '3PM', '5PM'],
  waitNote: 'relax in our WiFi waiting room, or drop your car and go — most jobs are done in 1–2 hours.',
  dropoffStep: 'Drop off or wait — WiFi in the waiting room, done in 1-2 hours',
}

export const HOUSTON: ShopLocation = {
  id: 'houston',
  name: 'Houston',
  address: '4108 Dawn Street, Houston, TX 77025',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4108+Dawn+Street+Houston+TX+77025',
  hours: '10AM–6PM',
  slots: ['10AM', '12PM', '2PM', '4PM', '6PM'],
  waitNote: "drop your car off — we'll text you a gate code to let yourself in, and you enter the same code to close the gate when you leave. Most jobs are done in 1–2 hours.",
  dropoffStep: "Drop off your car — we'll text you a gate code to open the gate, and you enter the same code to close it when you leave",
}

// Today's date in Central time, "YYYY-MM-DD"
export function centralToday(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
}

// dateStr = "YYYY-MM-DD". Returns null on closed days (Jan 1–3).
export function locationForDate(dateStr: string): ShopLocation | null {
  if (dateStr <= LAST_HOCKLEY_DATE) return HOCKLEY
  if (dateStr >= OPENING_DATE) return HOUSTON
  return null
}

// "10AM" -> "10:00", "12PM" -> "12:00", "2PM" -> "14:00"
export function slotToHHMM(label: string): string {
  const m = label.match(/^(\d{1,2})(AM|PM)$/i)
  if (!m) return '09:00'
  const h = (Number(m[1]) % 12) + (m[2].toUpperCase() === 'PM' ? 12 : 0)
  return `${String(h).padStart(2, '0')}:00`
}
