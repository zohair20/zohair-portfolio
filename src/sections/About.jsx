import { P } from '../data/site'
import { Section, Reveal, card } from '../components/ui'

const facts = [['Formation', 'Bachelor — EST Kénitra'], ['Langues', 'Arabe · Français · Anglais'], ['Lieu', 'Kénitra, Maroc']]
const b = 'text-slate-900 dark:text-white'

export default function About() {
  return (
    <Section id="apropos" eyebrow="À propos" title="Un étudiant avec un esprit de bâtisseur">
      <div className="grid items-start gap-10 md:grid-cols-[260px_1fr]">
        <Reveal className="aspect-square overflow-hidden rounded-2xl border border-dashed border-accent/50 bg-accent/5">
          {P.photo
            ? <img src={P.photo} alt="Zohair Belamaddeb" loading="lazy" className="size-full object-cover" />
            : <div className="flex size-full items-center justify-center text-6xl font-extrabold text-accent/40" title="Ajoute ta photo dans data/site.js">Z</div>}
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-slate-600 dark:text-slate-300">
          <p>Étudiant en <b className={b}>Bachelor Génie Informatique et Gouvernance Digitale</b> à l’EST Kénitra, titulaire d’un <b className={b}>DTS en Développement Digital, option Full Stack</b>.</p>
          <p>Mon cursus couvre la modélisation orientée objet, la conception avancée de bases de données, le test et la qualité logicielle, la cybersécurité et le DevOps. Je développe des applications web avec React.js et Laravel, et je maîtrise Java Spring Boot, Oracle et PL/SQL.</p>
          <p>J’aime concevoir des applications complètes, du frontend au backend, avec rigueur et autonomie.</p>
          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            {facts.map(([k, v]) => <div key={k} className={`${card} lift !p-4`}><p className="text-xs font-semibold text-accent">{k}</p><p className={`mt-1 font-semibold ${b}`}>{v}</p></div>)}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
