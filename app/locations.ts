// Pure Vision Tints operates from one location: 4108 Dawn Street, Houston (moved from Hockley in
// December 2026). Keep in sync with services/locations.js in the receptionistAI backend repo.
export interface ShopLocation {
  id: 'houston'
  name: string
  address: string
  mapsUrl: string
  hours: string
  slots: string[]
  // Shown on the "wait or drop off" lines
  waitNote: string
  dropoffStep: string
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

// "10AM" -> "10:00", "12PM" -> "12:00", "2PM" -> "14:00"
export function slotToHHMM(label: string): string {
  const m = label.match(/^(\d{1,2})(AM|PM)$/i)
  if (!m) return '09:00'
  const h = (Number(m[1]) % 12) + (m[2].toUpperCase() === 'PM' ? 12 : 0)
  return `${String(h).padStart(2, '0')}:00`
}
