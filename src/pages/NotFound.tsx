import TransitionLink from '../components/TransitionLink'
import { useSeo } from '../lib/seo'

export default function NotFound() {
  useSeo({
    title: 'Page not found | Amrit Podder',
    description: 'This page does not exist. Head back to the homepage.',
    path: '/404',
    noindex: true,
  })
  return (
    <main
      className="flex flex-col items-center justify-center text-center px-6"
      style={{ minHeight: '100vh', background: 'oklch(0.06 0.005 50)' }}
    >
      <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>
        Error 404
      </p>
      <h1 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 800, fontSize: 'clamp(3rem, 10vw, 7rem)', letterSpacing: '-0.04em', lineHeight: 0.9, color: 'oklch(0.96 0 0)' }}>
        Page{' '}
        <span style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'italic', color: 'var(--accent)' }}>
          not found.
        </span>
      </h1>
      <p style={{ marginTop: '1.5rem', maxWidth: '36ch', color: 'oklch(0.58 0 0)', lineHeight: 1.7 }}>
        This page shipped to production in another universe. Let's get you back.
      </p>
      <TransitionLink
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium"
        style={{ background: 'var(--accent)', color: '#fff' }}
      >
        Back home ↗
      </TransitionLink>
    </main>
  )
}
