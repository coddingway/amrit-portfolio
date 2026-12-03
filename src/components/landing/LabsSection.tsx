import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Status = 'Live' | 'WIP' | 'Archived'

interface Lab {
  title:      string
  tagline:    string
  desc:       string
  highlights: string[]
  tags:       string[]
  status:     Status
  url?:       string
  video?:     string
  poster?:    string
  // Landscape screenshots — first is the cover, second crossfades in on hover
  images?:    [string, string?]
}

// Add internal projects here — each renders as one card, stacked.
const LABS: Lab[] = [
  {
    title:   'WC2026 Fantasy Hub',
    tagline: 'FIFA World Cup 2026 fantasy platform with an AI coach',
    desc:    'Started from a single raw players.json — shipped as a full product. Build a 15-player squad, track live scores, get AI captaincy advice and battle friends in private leagues. Solo build, end to end, in production during the tournament.',
    highlights: [
      'Live scoring engine — real match data, position-aware fantasy points',
      'Claude-powered AI coach that reads your actual squad',
      'Auto-squad builder over a 1,481-player pool',
      'UI re-skins to any of 48 nations with a normalised colour ramp',
      'Private leagues with full rival scouting',
      'Installable PWA — serverless, free, zero idle cost',
    ],
    tags:   ['Next.js 16', 'TypeScript', 'Claude API', 'Neon Postgres', 'Zustand', 'PWA', 'Claude Code'],
    status: 'Live',
    url:    'https://fantasy.amritpodder.dev',
    video:  '/labs/wc2026-fantasy.mp4',
    poster: '/labs/wc2026-fantasy-poster.jpg',
  },
  {
    title:   'Grove FPS',
    tagline: 'A Krunker-style multiplayer shooter that runs in the browser',
    desc:    'A fast-movement arena FPS built from scratch on Three.js and Rapier physics — classes, killstreaks, four game modes and a WebSocket server for up to 16 players. Plays offline against bots too.',
    highlights: [
      '11 classes, 15 weapons — scoped sniper, projectiles, burst fire, melee',
      '6 killstreaks: Slimer → Airdrop → War Machine → Bombardment → Nuke → Juggernaut',
      'FFA, Team Deathmatch, Capture the Flag & Hardpoint',
      'Wall jumps, slides, ladders, jump pads and booster fans',
      'Loot economy — KR coins, rarity tiers, spin wheel, weapon skins',
      'In-game map editor with shareable map codes',
    ],
    tags:   ['Three.js', 'Rapier Physics', 'WebSockets', 'Node.js', 'Vite', 'Game Dev'],
    status: 'WIP',
    images: ['/labs/grove-fps-cover.jpg', '/labs/grove-fps-classes.jpg'],
  },
]

const STATUS_COLOR: Record<Status, string> = {
  Live:     'oklch(0.72 0.20 148)',
  WIP:      'var(--accent)',
  Archived: 'oklch(0.52 0 0)',
}

function InViewVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    }, { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      controls
      preload="none"
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  )
}

export default function LabsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const itemsRef   = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(itemsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Labs — internal work"
      style={{ padding: 'clamp(5rem, 10vw, 9rem) 0', borderTop: '1px solid oklch(0.14 0 0)' }}
    >
      <div className="px-6 md:px-14 lg:px-24">
        <p
          ref={el => { itemsRef.current[0] = el }}
          style={{
            fontSize:      '0.65rem',
            fontWeight:    600,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color:         'var(--accent)',
            marginBottom:  '1.6rem',
            opacity:       0,
          }}
        >
          Labs
        </p>

        <h2
          ref={el => { itemsRef.current[1] = el }}
          style={{
            fontFamily:    "'Inter', sans-serif",
            fontWeight:    800,
            fontSize:      'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '-0.03em',
            lineHeight:    1.05,
            color:         'var(--color-text-primary)',
            marginBottom:  'clamp(2.5rem, 5vw, 4rem)',
            opacity:       0,
          }}
        >
          Built in-house.{' '}
          <span style={{ color: 'oklch(0.42 0 0)' }}>Shipped for curiosity.</span>
        </h2>

        <div className="flex flex-col gap-6">
          {LABS.map((lab, i) => (
            <article
              key={lab.title}
              ref={el => { itemsRef.current[2 + i] = el }}
              className="grid md:grid-cols-[auto_1fr] gap-8 lg:gap-14 items-center rounded-3xl border transition-colors duration-300 hover:border-[var(--color-stroke-high)]"
              style={{
                padding:     'clamp(1.25rem, 3vw, 2.5rem)',
                background:  'var(--color-surface)',
                borderColor: 'var(--color-stroke)',
                opacity:     0,
              }}
            >
              {lab.video && (
                <div
                  className="mx-auto"
                  style={{
                    width:        'clamp(200px, 24vw, 290px)',
                    aspectRatio:  '9 / 16',
                    borderRadius: '1.6rem',
                    overflow:     'hidden',
                    border:       '6px solid oklch(0.18 0 0)',
                    boxShadow:    '0 30px 60px oklch(0 0 0 / 0.45)',
                    background:   '#000',
                  }}
                >
                  <InViewVideo src={lab.video} poster={lab.poster} />
                </div>
              )}

              {lab.images && (
                <div
                  className="group/media relative w-full md:w-[clamp(320px,40vw,560px)]"
                  style={{
                    borderRadius: '0.9rem',
                    overflow:     'hidden',
                    border:       '1px solid oklch(0.22 0 0)',
                    boxShadow:    '0 30px 60px oklch(0 0 0 / 0.45)',
                    background:   '#000',
                  }}
                >
                  <div className="flex items-center gap-1.5" style={{ padding: '0.55rem 0.75rem', background: 'oklch(0.15 0 0)' }}>
                    {['#ff5f57', '#febc2e', '#28c840'].map(c => (
                      <span key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c, opacity: 0.8 }} />
                    ))}
                  </div>
                  <div className="relative" style={{ aspectRatio: '16 / 9' }}>
                    {lab.images.map((src, j) => src && (
                      <img
                        key={src}
                        src={src}
                        alt={`${lab.title} screenshot ${j + 1}`}
                        loading="lazy"
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                          j === 1 ? 'opacity-0 group-hover/media:opacity-100' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-3" style={{ marginBottom: '1.2rem' }}>
                  <span style={{ fontSize: '0.62rem', fontFamily: 'monospace', color: 'var(--color-faint)' }}>
                    LAB/{String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{
                    display:       'inline-flex',
                    alignItems:    'center',
                    gap:           '0.35rem',
                    fontSize:      '0.58rem',
                    fontWeight:    700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color:         STATUS_COLOR[lab.status],
                    border:        '1px solid currentColor',
                    borderRadius:  '999px',
                    padding:       '0.18rem 0.55rem',
                  }}>
                    {lab.status === 'Live' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}
                    {lab.status}
                  </span>
                </div>

                <h3 style={{
                  fontFamily:    "'Inter', sans-serif",
                  fontWeight:    800,
                  fontSize:      'clamp(1.5rem, 2.6vw, 2.2rem)',
                  letterSpacing: '-0.03em',
                  lineHeight:    1.05,
                  color:         'oklch(0.95 0 0)',
                  marginBottom:  '0.4rem',
                }}>
                  {lab.title}
                </h3>
                <p style={{
                  fontFamily:   "'Instrument Serif', serif",
                  fontStyle:    'italic',
                  fontSize:     'clamp(1.05rem, 1.6vw, 1.3rem)',
                  color:        'var(--accent)',
                  marginBottom: '1.2rem',
                }}>
                  {lab.tagline}
                </p>

                <p style={{ fontSize: '0.88rem', color: 'oklch(0.60 0 0)', lineHeight: 1.7, maxWidth: '60ch', marginBottom: '1.4rem' }}>
                  {lab.desc}
                </p>

                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2" style={{ listStyle: 'none', padding: 0, margin: '0 0 1.6rem' }}>
                  {lab.highlights.map(h => (
                    <li key={h} style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--accent)', fontSize: '0.6rem', marginTop: '0.4rem', flexShrink: 0 }}>▸</span>
                      <span style={{ fontSize: '0.8rem', color: 'oklch(0.55 0 0)', lineHeight: 1.55 }}>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5" style={{ marginBottom: lab.url ? '1.8rem' : 0 }}>
                  {lab.tags.map(t => (
                    <span key={t} style={{
                      fontSize:     '0.62rem',
                      fontWeight:   600,
                      color:        'oklch(0.50 0 0)',
                      background:   'oklch(0.14 0 0)',
                      border:       '1px solid oklch(0.20 0 0)',
                      borderRadius: '999px',
                      padding:      '0.2rem 0.6rem',
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {lab.url && (
                  <a
                    href={lab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium"
                    style={{ background: 'var(--accent)', color: '#fff', textDecoration: 'none' }}
                  >
                    Open live app
                    <span className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
