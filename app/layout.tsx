import type { Metadata } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { HOUSTON } from './locations'

const META_PIXEL_ID = '3090696731262136'

const sans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
})

const display = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  // Every page's canonical URL is its own path on the main domain, so the old vercel.app address isn't indexed as a duplicate
  metadataBase: new URL('https://www.purevisionhtx.com'),
  alternates: { canonical: './' },
  title: 'Pure Vision Tints — Book Your Appointment',
  description: 'Book your ceramic window tinting appointment at Pure Vision Tints in Houston, TX. Premium HITEK Ceramic Black film, machine-cut precision, lifetime warranty.',
  // Meta Business domain verification: rendered as a static <meta> tag in <head>
  other: { 'facebook-domain-verification': '59vqsoo380tu5vd8edq62hru9f4dd1' },
}

// Structured business data for search engines and AI assistants.
function businessJsonLd() {
  const loc = HOUSTON
  const [street, city, stateZip] = loc.address.split(', ')
  const [state, zip] = stateZip.split(' ')
  const [open, close] = ['10:00', '18:00']
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'Pure Vision Tints',
    description:
      'Premium ceramic window tint shop in the Houston area. Owner Jordy Chen personally installs, and the whole team has 5+ years of experience, with a lifetime warranty. HITEK Ceramic Black film, precision-edged installs, specializing in nicer cars.',
    url: 'https://www.purevisionhtx.com',
    telephone: '+18325123301',
    founder: { '@type': 'Person', name: 'Jordy Chen' },
    address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: state, postalCode: zip, addressCountry: 'US' },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: open,
      closes: close,
    }],
    hasMap: loc.mapsUrl,
    knowsAbout: ['Ceramic window tint', 'Automotive window tinting', 'Tesla window tint', 'Windshield tint'],
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }} />
        {children}
      </body>
    </html>
  )
}