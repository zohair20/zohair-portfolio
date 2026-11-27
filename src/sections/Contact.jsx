import { useState } from 'react'
import { P } from '../data/site'
import { Reveal, Icon, ICONS } from '../components/ui'

const field = 'w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-sm outline-none focus:border-accent dark:border-slate-700'
const rules = {
  name: [(v) => v.trim().length >= 2, 'Merci d’indiquer ton nom.'],
  email: [(v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Merci d’entrer un e-mail valide.'],
  subject: [(v) => v.trim().length >= 3, 'Merci d’indiquer un objet.'],
  message: [(v) => v.trim().length >= 10, 'Le message doit contenir au moins 10 caractères.'],
}
const PIN = '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
const TEL = '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>'
const Svg = ({ d }) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '' })
  const [err, setErr] = useState({})
  const [state, setState] = useState({ busy: false, msg: '', ok: false })

  const submit = async (e) => {
    e.preventDefault()
    const x = {}
    for (const k in rules) if (!rules[k][0](v[k])) x[k] = rules[k][1]
    setErr(x)
    if (Object.keys(x).length) return
    setState({ busy: true, msg: '', ok: false })
    try {
      // Envoi direct vers ma boîte mail via FormSubmit (la 1re fois, un mail de confirmation est envoyé à P.email)
      const r = await fetch('https://formsubmit.co/ajax/' + P.email, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: v.name, email: v.email, _replyto: v.email, _subject: 'Portfolio — ' + v.subject, message: v.message, _template: 'table' }),
      })
      const j = await r.json()
      if (!r.ok || j.success === 'false') throw new Error('send')
      setState({ busy: false, ok: true, msg: '✅ Message envoyé ! Merci, je vous répondrai bientôt.' })
      setV({ name: '', email: '', subject: '', message: '' })
    } catch {
      setState({ busy: false, ok: false, msg: 'Envoi direct impossible : ta messagerie va s’ouvrir avec le message pré-rempli.' })
      location.href = `mailto:${P.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message + '\n\n' + v.name + ' — ' + v.email)}`
    }
  }

  const info = [['E-mail', P.email, ICONS['E-mail'], 'mailto:' + P.email], ['Téléphone', P.phone, TEL, 'tel:' + P.phone], ['Localisation', 'Kénitra, Maroc', PIN]]
  const socials = [['GitHub', P.github], ['LinkedIn', P.linkedin], ['E-mail', 'mailto:' + P.email]]
  const circle = 'flex size-11 items-center justify-center rounded-full bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
  const input = (k, label, ph, type = 'text') => (
    <div>
      <label htmlFor={k} className="mb-2 block text-sm font-medium">{label}</label>
      <input id={k} type={type} placeholder={ph} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} aria-invalid={!!err[k]} className={field} />
      {err[k] && <p role="alert" className="mt-1 text-xs text-red-500">{err[k]}</p>}
    </div>
  )

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <Reveal>
        <h2 className="text-3xl font-bold sm:text-4xl">Me contacter</h2>
        <div className="mt-2 h-1 w-20 rounded bg-accent" />
        <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">Une question ou l’envie de collaborer ? N’hésitez pas à m’écrire, j’aimerais beaucoup avoir de vos nouvelles !</p>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.7fr]">
        <Reveal>
          <h3 className="text-lg font-semibold">Informations de contact</h3>
          <p className="mt-3 text-slate-500">Remplissez le formulaire et je vous répondrai dès que possible.</p>
          <ul className="mt-6 space-y-5">
            {info.map(([k, val, d, href]) => (
              <li key={k} className="flex gap-4">
                <span className="mt-0.5 text-accent"><Svg d={d} /></span>
                <div><p className="font-medium">{k}</p>{href ? <a href={href} className="text-sm text-slate-500 hover:text-accent">{val}</a> : <p className="text-sm text-slate-500">{val}</p>}</div>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-lg font-semibold">Retrouvez-moi</h3>
          <div className="mt-4 flex gap-4">
            {socials.map(([k, h]) => h
              ? <a key={k} href={h} target="_blank" rel="noreferrer" aria-label={k} className={`${circle} transition hover:-translate-y-0.5 hover:bg-accent hover:text-white`}><Icon name={k} /></a>
              : <span key={k} title={`${k} : à ajouter`} className={`${circle} opacity-40`}><Icon name={k} /></span>)}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#121c38]">
            <div className="grid gap-5 sm:grid-cols-2">{input('name', 'Votre nom', 'Prénom Nom')}{input('email', 'Votre e-mail', 'nom@exemple.com', 'email')}</div>
            {input('subject', 'Objet', 'Comment puis-je vous aider ?')}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
              <textarea id="message" rows="5" placeholder="Votre message ici…" value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} aria-invalid={!!err.message} className={field} />
              {err.message && <p role="alert" className="mt-1 text-xs text-red-500">{err.message}</p>}
            </div>
            <button disabled={state.busy} className="glow w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60">{state.busy ? 'Envoi en cours…' : 'Envoyer le message'}</button>
            {state.msg && <p role="status" className={`text-sm ${state.ok ? 'text-emerald-600' : 'text-amber-600'}`}>{state.msg}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
