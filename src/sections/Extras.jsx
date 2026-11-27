import { mind, achievements } from '../data/site'
import { Section, Reveal, card } from '../components/ui'

export function Mindset() {
  return (
    <Section id="mindset" eyebrow="Au-delà du code" title="Mes qualités">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mind.map(([t, x], i) => (
          <Reveal key={t} delay={(i % 3) * 0.08} className={`lift ${card}`}>
            <span className="text-xs font-semibold text-accent">0{i + 1}</span>
            <h3 className="mt-2 font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{x}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Achievements() {
  return (
    <Section id="realisations" eyebrow="Réalisations" title="Certifications & étapes">
      {achievements.length === 0 ? (
        <Reveal className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">
          Rien à afficher pour l’instant, et c’est normal. Certifications, hackathons et résultats académiques apparaîtront ici au fil du temps.
        </Reveal>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <Reveal key={a.title} className={card}>
              <p className="text-xs text-accent">{a.date}</p><h3 className="mt-1 font-semibold">{a.title}</h3><p className="text-sm text-slate-500">{a.issuer}</p>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}
