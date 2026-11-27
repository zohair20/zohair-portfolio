import { projects } from '../data/site'
import { Section, Reveal, card, Pill } from '../components/ui'

const Btn = ({ href, children }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white">{children}</a>
  : <button disabled title="Disponible une fois le projet publié" className="cursor-not-allowed rounded-lg border border-dashed border-slate-300 px-4 py-2 text-xs text-slate-400 dark:border-slate-700">{children}</button>

export default function Projects() {
  return (
    <Section id="projets" eyebrow="Projets" title="Projets" sub="Mon projet de stage, et les projets que je prévois de réaliser ensuite. Les liens GitHub et les démos seront ajoutés dès leur publication.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          const stage = p.k === 'stage'
          return (
            <Reveal key={p.n} delay={(i % 2) * 0.08} className={`lift flex flex-col overflow-hidden ${card} !p-0`}>
              <div className="dots flex h-28 items-center justify-center border-b border-slate-200 bg-accent/5 px-5 text-center dark:border-slate-700/70">
                <span className="text-xl font-extrabold text-accent/80">{p.n}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${stage ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border border-accent/40 text-accent'}`}>{stage ? 'Projet de stage · réalisé' : 'Projet prévu'}</span>
                  {p.lvl && <Pill>{p.lvl}</Pill>}
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-accent">{p.t}</p>
                <ul className="ml-4 mt-3 list-disc space-y-1 text-sm text-slate-600 dark:text-slate-300">{p.f.map((x) => <li key={x}>{x}</li>)}</ul>
                {stage ? (
                  <p className="mt-auto pt-5 text-xs text-slate-400">Projet interne à l’entreprise : le code n’est pas public.</p>
                ) : (
                  <>
                    <details className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                      <summary className="cursor-pointer font-medium text-accent">Feuille de route</summary>
                      <ol className="ml-5 mt-2 list-decimal">{p.r.map((x) => <li key={x}>{x}</li>)}</ol>
                    </details>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">{p.s.map((x) => <Pill key={x}>{x}</Pill>)}</div>
                    <div className="mt-4 flex gap-2"><Btn href={p.gh}>GitHub</Btn><Btn href={p.demo}>Démo en ligne</Btn></div>
                  </>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
