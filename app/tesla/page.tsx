import type { Metadata } from 'next'
import BookingFlow from '../BookingFlow'

// Landing page for the Tesla ad: Tesla is preselected, visitors choose their model
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tesla Ceramic Tint Special — Pure Vision Tints Houston',
  description:
    'Tesla ceramic window tint in Houston: all side windows + rear for a flat $299, out the door. HITEK ceramic film, installed by owner Jordy Chen, lifetime warranty. Model 3, Model Y, Model S, Model X and Cybertruck.',
}

export default function TeslaPage() {
  return <BookingFlow preset="tesla" />
}
