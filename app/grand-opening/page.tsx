import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import WorkCarousel from '../WorkCarousel'
import ShopVideo from '../ShopVideo'
import { WORK_PHOTOS } from '../workPhotos'
import { HOUSTON } from '../locations'

export const metadata: Metadata = {
  title: 'Now Open in Houston — Pure Vision Tints Grand Opening Special',
  description:
    "Pure Vision Tints has moved from Hockley to 4108 Dawn Street, Houston, TX 77025, closer to the Inner Loop. Now booking appointments. Grand Opening Special: all side windows + rear $275, full front windshield $150.",
}

const BOOK_HREF = '/?offer=grand-opening'
const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/PureVision+Tint/@30.0112867,-95.8206073,17z/data=!3m1!4b1!4m6!3m5!1s0x8640bf5c19b5ade3:0xe489391c99bff018!8m2!3d30.0112867!4d-95.8206073!16s%2Fg%2F11x2x2lqzf'

function BookButton({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href={BOOK_HREF}
      className="btn-shine inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-[#0a0a0a] font-semibold text-[15px] hover:bg-white/90 transition-all duration-300 ease-smooth hover:translate-y-[-2px] hover:shadow-glow-white active:translate-y-0"
    >
      {children}
    </Link>
  )
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] text-white/80">
        {q}
        <span className="text-accent-light transition-transform duration-300 group-open:rotate-45">+</span>
      </summary>
      <div className="mt-3 text-sm leading-relaxed text-white/45">{children}</div>
    </details>
  )
}

export default function GrandOpening() {
  return (
    <main className="min-h-screen checkered-bg">
      <div className="ambient-glow">
        <div className="ambient-glow-orb w-[46vw] h-[46vw] max-w-[560px] max-h-[560px] -top-[12%] -left-[10%] bg-[radial-gradient(circle,rgba(201,163,95,0.9)_0%,transparent_70%)] opacity-[0.18] animate-blob" />
        <div className="ambient-glow-orb w-[46vw] h-[46vw] max-w-[560px] max-h-[560px] -bottom-[14%] -right-[8%] bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,transparent_70%)] opacity-[0.06] animate-blob-delay" />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 bg-[#0a0a0a]/85 backdrop-blur-xl border-b border-white/[0.06]">
        <Link href="/" aria-label="Pure Vision Tints">
          <Image src="/pvLogo.jpg" alt="Pure Vision Tints" width={480} height={480} priority className="h-10 w-10 md:h-11 md:w-11 rounded-lg object-cover" />
        </Link>
        <Link href={BOOK_HREF} className="text-sm font-medium text-[#0a0a0a] bg-white rounded-full px-4 py-2 hover:bg-white/90 transition-colors">
          Book now
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto px-5 pt-28 pb-20 relative z-10">
        {/* HERO */}
        <section className="text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-widest uppercase text-accent-light/80 border border-accent/20 bg-accent/[0.06] rounded-full px-4 py-1.5 mb-6">
            <span>🏁</span> Now open · Houston
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
            We&apos;ve Moved Closer<br className="sm:hidden" /> to the Inner Loop.<br />
            <span className="inline-block pr-2 pb-1 bg-gradient-to-r from-white/80 via-accent-light/70 to-white/30 bg-clip-text text-transparent italic">Grand Opening Special</span>
          </h1>
          <p className="text-white/45 text-base max-w-lg mx-auto leading-relaxed">
            Pure Vision Tints has left Hockley for a new shop closer to the Inner Loop of Houston. We&apos;re now open at{' '}
            <span className="text-white/80">{HOUSTON.address}</span>. Book today and lock in your Grand Opening price.
          </p>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-accent/30 hover:bg-white/[0.06] transition-all duration-300 ease-smooth"
          >
            <span className="text-accent text-sm tracking-tighter">★★★★★</span>
            <span className="text-white/15">·</span>
            <span className="text-sm text-white/55 group-hover:text-white/80 transition-colors duration-300">130+ five-star Google reviews</span>
          </a>
        </section>

        {/* OFFER */}
        <section className="mt-12 animate-fade-up animate-fade-up-delay-1">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 shadow-glow">
              <span className="absolute top-4 right-4 text-[10px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-accent/15 text-accent-light">Grand Opening</span>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-5xl tracking-tight">$275</span>
                <span className="text-sm line-through text-white/30">$395</span>
              </div>
              <div className="text-base font-medium mb-1">All side windows + rear</div>
              <div className="text-sm text-white/40">HITEK Ceramic Black · blocks 78% IR heat &amp; 99% UV · lifetime warranty</div>
              <div className="text-xs text-accent-light/70 mt-3">Takes about 1 hr 30 min</div>
            </div>
            <div className="rounded-2xl border border-white/[0.1] bg-white/[0.03] p-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-5xl tracking-tight">$150</span>
                <span className="text-sm line-through text-white/30">$185</span>
              </div>
              <div className="text-base font-medium mb-1">Full front windshield</div>
              <div className="text-sm text-white/40">Add it to your appointment when you book</div>
              <div className="text-xs text-accent-light/70 mt-3">Adds about 45 min</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <BookButton>Book my Grand Opening appointment →</BookButton>
            <p className="text-xs text-white/30 max-w-sm">
              A $20 deposit holds your spot and goes toward your total. Grand Opening pricing is for appointments January 1 and later.
            </p>
            <p className="text-sm text-white/45 max-w-sm">
              Need a spot this week? Our{' '}
              <Link href="/" className="text-accent-light underline underline-offset-4">$299 Fall Special</Link>{' '}
              is available through December 31.
            </p>
          </div>
        </section>

        {/* LOCATION + DROP-OFF */}
        <section className="mt-16 grid gap-3">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <div className="text-xs font-medium text-white/30 tracking-wide uppercase mb-3">Our new shop</div>
            <div className="font-display text-2xl">4108 Dawn Street</div>
            <div className="text-white/50">Houston, TX 77025</div>
            <div className="text-sm text-accent-light/80 mt-1 mb-4">Closer to the Inner Loop of Houston</div>
            <div className="text-sm text-white/40 mb-5">Open daily · appointments at 10AM, 12PM, 2PM, 4PM and 6PM</div>
            <a
              href={HOUSTON.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent-light underline underline-offset-4 decoration-accent/30 hover:decoration-accent transition-colors"
            >
              Get directions →
            </a>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <div className="text-xs font-medium text-white/30 tracking-wide uppercase mb-3">Drop-off available</div>
            <p className="text-sm leading-relaxed text-white/50">
              Can&apos;t wait around? Drop your car off and go. We&apos;ll text you a gate code to open the gate, you drop off
              your vehicle, and you enter the same code to close the gate when you leave. Simple.
            </p>
          </div>
        </section>

        {/* WHY */}
        <section className="mt-16">
          <h2 className="font-display text-2xl mb-5 text-center">Same shop. Same Jordy. New home.</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ['Lifetime warranty', 'On every install'],
              ['Machine-cut precision', 'Perfect fit, clean edges'],
              ['5+ years experience', 'Jordy does every install'],
              ['Free tint removal', 'Included with your special'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <div className="text-accent/60 mb-1">✓</div>
                <div className="text-white/75">{t}</div>
                <div className="text-xs text-white/35 mt-0.5">{d}</div>
              </div>
            ))}
          </div>
        </section>

        {/* NEW SHOP */}
        <section className="mt-16">
          <h2 className="font-display text-2xl mb-5 text-center">Take a look inside</h2>
          <ShopVideo caption="Our customer lounge · 4108 Dawn Street, Houston" />
        </section>

        {/* WORK */}
        <section className="mt-16">
          <h2 className="text-xs font-medium text-white/40 tracking-wide uppercase mb-4 text-center">Recent work from our shop</h2>
          <WorkCarousel photos={WORK_PHOTOS} />
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <h2 className="font-display text-2xl mb-5 text-center">Quick answers</h2>
          <div className="flex flex-col gap-2.5">
            <Faq q="How long does it take?">
              The Grand Opening Special takes about 1 hr 30 min, and the full front windshield adds about 45 min. Each
              appointment is a 2-hour window.
            </Faq>
            <Faq q="Do I need a deposit?">
              Yes — a $20 deposit holds your spot and goes toward your final price. The rest is paid after your service.
            </Faq>
            <Faq q="Can I book ahead?">
              Yes. Pick any open day on the booking page. The Grand Opening price applies to appointments January 1 and later;
              before that, our $299 Fall Special is available.
            </Faq>
            <Faq q="What happened to the Hockley shop?">
              We&apos;ve fully moved to {HOUSTON.address}, closer to the Inner Loop. Same Jordy, same film, same lifetime warranty.
            </Faq>
            <Faq q="What if I just want to drop the car off?">
              That&apos;s fine at the Houston shop. We text you a gate code to let yourself in, and you enter the same code to
              close the gate when you leave.
            </Faq>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="mt-16 text-center">
          <h2 className="font-display text-3xl mb-3">Be one of our first customers at the new shop.</h2>
          <p className="text-sm text-white/40 mb-6">Grand Opening pricing: $275 all sides + rear · $150 full front windshield</p>
          <BookButton>Book now →</BookButton>
        </section>

        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/30">
          <Link href="/" className="hover:text-white/60 transition-colors">Booking page</Link>
          <Link href="/terms" className="hover:text-white/60 transition-colors">Terms</Link>
          <Link href="/privacy-policy" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
          <span>© {new Date().getFullYear()} Pure Vision Tints</span>
        </div>
      </div>
    </main>
  )
}
