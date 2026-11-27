import { S } from '../data/site'
import { Section, Reveal, card, Pill } from '../components/ui'
import Sphere from '../components/Sphere'

export default function Skills() {
  return (
    <Section id="competences" center eyebrow="Tech stack" title={<>Mes <span className="text-accent">compétences</span></>}
      sub="Glisse la sphère dans toutes les directions et survole une icône pour zoomer dessus. Toutes mes compétences sont aussi listées en clair ci-dessous.">
      <Reveal className="mx-auto w-full max-w-[540px] py-4"><Sphere /></Reveal>
      <div className="mx-auto mt-12 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
        {S.map(([title, items], i) => (
          <Reveal key={title} delay={(i % 3) * 0.08} className={`${card} !p-5`}>
            <h3 className="text-sm font-semibold text-accent">{title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">{items.map((x) => <Pill key={x}>{x}</Pill>)}</div>
          </Reveal>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-md text-xs text-slate-500">Langues : arabe (maternelle), français et anglais (intermédiaire).</p>
    </Section>
  )
}
