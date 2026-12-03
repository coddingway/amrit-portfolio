import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ponytail: no `src` → text wordmark (logo assets blocked by the client's CDN). Drop a file in /public/logos and add `src` to swap.
const CLIENTS: { name: string; src?: string }[] = [
  { name: 'Unilever',             src: '/logo-unilever.svg' },
  { name: 'Wipro',                src: '/logos/wipro.svg' },
  { name: 'Infosys Finacle',      src: '/logos/finacle.png' },
  { name: 'EdgeVerve' },
  { name: 'HAL',                  src: '/logo-hal.png' },
  { name: 'BEL',                  src: '/logo-bel.png' },
  { name: '7-Eleven',             src: '/logos/7eleven.png' },
  { name: 'iD Fresh Food',        src: '/logos/idfresh.png' },
  { name: 'NetBramha',            src: '/logos/netbramha.svg' },
  { name: 'LS Digital',           src: '/logos/lsdigital.png' },
  { name: 'Zimson',               src: '/logos/zimson.png' },
  { name: 'Juice Cosmetics',      src: '/logos/juice.svg' },
  { name: 'Celegence',            src: '/logos/celegence.svg' },
  { name: 'iCompaz' },
  { name: 'The Piano Works',      src: '/logos/pianoworks.svg' },
  { name: 'The Out Factory',      src: '/logos/outfactory.svg' },
  { name: 'Quantra',              src: '/logos/quantra.svg' },
  { name: 'MIROR',                src: '/logos/miror.png' },
  { name: 'Radiance Renewables',  src: '/logos/radiance.png' },
  { name: 'Plasma Waters',        src: '/logos/plasmawaters.png' },
  { name: 'Ganadeesha',           src: '/logos/ganadeesha.png' },
  { name: 'Mapping Malnad',       src: '/logos/mappingmalnad.png' },
  { name: 'Leader Life Sciences' },
  { name: 'Langoor',              src: '/logo-langoor.png' },
]

// Duplicate for seamless marquee loop
const TICKER = [...CLIENTS, ...CLIENTS, ...CLIENTS]

export default function ClientLogoStrip() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef   = useRef<HTMLParagraphElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)

  // Entrance animation
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.set([labelRef.current, trackRef.current], { opacity: 0, y: 16 })

    const st = ScrollTrigger.create({
      trigger: section,
      start:   'top 85%',
      once:    true,
      onEnter: () => {
        gsap.to(labelRef.current,  { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
        gsap.to(trackRef.current,  { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.15 })
      },
    })

    return () => st.kill()
  }, [])

  // Infinite marquee
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    track.style.willChange = 'transform'
    const totalWidth = track.scrollWidth / 3   // 3 copies
    const tween = gsap.to(track, {
      x:        -totalWidth,
      duration: CLIENTS.length * 4,
      ease:     'none',
      repeat:   -1,
    })

    // Pause on hover
    const pause  = () => tween.pause()
    const resume = () => tween.resume()
    track.addEventListener('mouseenter', pause)
    track.addEventListener('mouseleave', resume)

    return () => {
      tween.kill()
      track.style.willChange = 'auto'
      track.removeEventListener('mouseenter', pause)
      track.removeEventListener('mouseleave', resume)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Clients and brands"
      style={{
        padding:    'clamp(2.5rem, 5vw, 4rem) 0',
        position:   'relative',
        overflow:   'hidden',
        borderTop:  '1px solid oklch(0.14 0 0)',
        borderBottom: '1px solid oklch(0.14 0 0)',
        background: 'oklch(0.055 0.005 50)',
      }}
    >
      {/* Label */}
      <p
        ref={labelRef}
        style={{
          textAlign:     'center',
          fontSize:      '0.62rem',
          fontWeight:    700,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color:         'oklch(0.32 0 0)',
          marginBottom:  'clamp(1.5rem, 3vw, 2.2rem)',
        }}
      >
        Trusted by leading brands
      </p>

      {/* Fade edges */}
      <div style={{
        position:   'absolute',
        top:        0, bottom: 0, left: 0,
        width:      'clamp(3rem, 8vw, 6rem)',
        background: 'linear-gradient(to right, oklch(0.055 0.005 50), transparent)',
        zIndex:     2,
        pointerEvents: 'none',
      }} />
      <div style={{
        position:   'absolute',
        top:        0, bottom: 0, right: 0,
        width:      'clamp(3rem, 8vw, 6rem)',
        background: 'linear-gradient(to left, oklch(0.055 0.005 50), transparent)',
        zIndex:     2,
        pointerEvents: 'none',
      }} />

      {/* Marquee track */}
      <div style={{ overflow: 'hidden' }}>
        <div
          ref={trackRef}
          style={{
            display:    'flex',
            alignItems: 'center',
            gap:        'clamp(3rem, 6vw, 5rem)',
            width:      'max-content',
          }}
        >
          {TICKER.map((c, i) => (
            <div
              key={i}
              style={{
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                flexShrink:     0,
                height:         'clamp(28px, 3.5vw, 44px)',
                opacity:        0.35,
                transition:     'opacity 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.opacity = '0.85' }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.opacity = '0.35' }}
            >
              {c.src ? (
                <img
                  src={c.src}
                  alt={c.name}
                  style={{
                    height:   '100%',
                    width:    'auto',
                    maxWidth: 'clamp(80px, 10vw, 140px)',
                    objectFit: 'contain',
                    filter:   'brightness(0) invert(1)',
                    userSelect: 'none',
                    pointerEvents: 'none',
                  }}
                />
              ) : (
                <span style={{
                  fontFamily:    "'Inter', sans-serif",
                  fontWeight:    800,
                  fontSize:      'clamp(1rem, 1.6vw, 1.35rem)',
                  letterSpacing: '-0.02em',
                  color:         '#fff',
                  whiteSpace:    'nowrap',
                  userSelect:    'none',
                }}>
                  {c.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
