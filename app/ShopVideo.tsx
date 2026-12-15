'use client'

import { useEffect, useRef, useState } from 'react'

// A short silent loop of the new shop. Nothing is downloaded until it scrolls into view, it pauses
// when it leaves the screen, and visitors with reduced-motion or blocked autoplay get a tap-to-play poster.
const SRC = '/shop/lounge.mp4'
const POSTER = '/shop/lounge-poster.jpg'

export default function ShopVideo({ caption = 'Inside our new shop' }: { caption?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const loaded = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setManual(true); return }

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded.current) { loaded.current = true; v.src = SRC; v.load() }
        v.play().catch(() => setManual(true))
      } else {
        v.pause()
      }
    }, { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const tapToPlay = () => {
    const v = ref.current
    if (!v) return
    if (!loaded.current) { loaded.current = true; v.src = SRC; v.load() }
    v.play().then(() => setManual(false)).catch(() => {})
  }

  return (
    <figure className="mx-auto w-[66%] max-w-[280px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
        <video
          ref={ref}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="none"
          aria-label={caption}
          onPlaying={() => { setPlaying(true); setManual(false) }}
          className="h-full w-full object-cover"
        />
        {manual && !playing && (
          <button
            onClick={tapToPlay}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center bg-black/25"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/50 text-xl text-white backdrop-blur">▶</span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-center text-sm text-white/45">{caption}</figcaption>
    </figure>
  )
}
