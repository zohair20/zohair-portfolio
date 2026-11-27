import { useEffect, useRef } from 'react'

export const card = 'rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#121c38]'

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add('in')
        setTimeout(() => { el.style.transitionDelay = '' }, 1000)
        io.disconnect()
      }
    }, { rootMargin: '0px 0px -50px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`rv ${className}`} style={{ transitionDelay: `${delay}s` }}>{children}</Tag>
}

export function Section({ id, eyebrow, title, sub, center, children }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-24 sm:px-8 ${center ? 'text-center' : ''}`}>
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
        {sub && <p className={`mt-4 max-w-2xl text-slate-600 dark:text-slate-300 ${center ? 'mx-auto' : ''}`}>{sub}</p>}
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  )
}

export const Pill = ({ children }) => (
  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-800/60">{children}</span>
)

export const ICONS = {
  GitHub: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  LinkedIn: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  'E-mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
}
export const Icon = ({ name }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
)
