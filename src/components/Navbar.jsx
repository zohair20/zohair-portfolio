import { useEffect, useRef, useState } from 'react'
import { P } from '../data/site'

const links = [['Accueil', 'accueil'], ['À propos', 'apropos'], ['Compétences', 'competences'], ['Projets', 'projets'], ['Parcours', 'parcours'], ['Contact', 'contact']]

export default function Navbar({ dark, toggle }) {
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`
    }
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const cvCls = 'glow rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white'
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#f8fbff]/80 backdrop-blur dark:bg-[#0a1022]/80">
      <div ref={bar} className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent" />
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#accueil" className="text-lg font-extrabold text-accent">ZH.</a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} className="nl text-sm font-medium transition hover:text-accent">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label="Changer de thème" className="rounded-lg px-2 py-1 text-lg">{dark ? '☀️' : '🌙'}</button>
          {P.cv ? <a href={P.cv} download className={cvCls}>CV</a> : <span className={`${cvCls} opacity-60`} title="CV bientôt disponible">CV</span>}
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:hidden dark:border-slate-700">☰</button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-slate-200 px-5 py-3 md:hidden dark:border-slate-700/70">
          {links.map(([l, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sm hover:bg-slate-100 dark:hover:bg-slate-900">{l}</a></li>)}
        </ul>
      )}
    </header>
  )
}
