import { edu, LG } from '../data/site'
import { Section, Reveal, card } from '../components/ui'

export default function Education() {
  return (
    <Section id="parcours" eyebrow="Parcours" title="Formation & expérience">
      <ol className="relative ml-3 border-l border-accent/30">
        {edu.map(([date, title, place, text], i) => (
          <li key={title} className="relative mb-8 ml-8">
            <span className="absolute -left-[39px] top-7 size-3.5 rounded-full border-2 border-accent bg-[#f8fbff] dark:bg-[#0a1022]" />
            <Reveal delay={i * 0.08} className={`${card} flex gap-4`}>
              {LG[i]?.[1]
                ? <img src={LG[i][1]} alt="" className="size-12 shrink-0 rounded-xl object-contain" />
                : <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xs font-extrabold text-accent">{LG[i]?.[0]}</div>}
              <div>
                <p className="text-xs font-semibold text-accent">{date}</p>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                {place && <p className="text-sm text-slate-500">{place}</p>}
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
