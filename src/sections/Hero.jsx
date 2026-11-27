import { P } from '../data/site'
import { useTyping } from '../hooks/useTyping'
import { Icon } from '../components/ui'

const WORDS = ['Développeur Full Stack', 'Développeur React.js', 'Développeur Laravel & Spring Boot']
const socials = [['GitHub', P.github], ['LinkedIn', P.linkedin], ['E-mail', P.email && 'mailto:' + P.email]]
const k = (t) => <span className="text-purple-500">{t}</span>
const v = (t) => <span className="text-green-600">{t}</span>

export default function Hero() {
  const text = useTyping(WORDS)
  const btn = 'rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:border-accent dark:border-slate-700'
  return (
    <section id="accueil" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="hs text-lg text-accent" style={{ '--d': '.05s' }}>Salut ! Je suis</p>
          <h1 className="hs mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl" style={{ '--d': '.15s' }}>Zohair <span className="shine">Belamaddeb</span></h1>
          <p className="hs mt-4 h-10 text-2xl font-bold sm:text-3xl" style={{ '--d': '.3s' }} aria-label="Développeur Full Stack">
            <span>{text}</span><span className="caret text-accent">|</span>
          </p>
          <h2 className="hs mt-2 text-lg text-slate-500 sm:text-xl dark:text-slate-300" style={{ '--d': '.45s' }}>Étudiant en Génie Informatique & Gouvernance Digitale</h2>
          <p className="hs mt-4 max-w-md text-slate-600 dark:text-slate-300" style={{ '--d': '.6s' }}>Je développe des applications web avec React.js, Laravel et Java Spring Boot.</p>
          <div className="hs mt-8 flex flex-wrap items-center gap-3" style={{ '--d': '.75s' }}>
            <a href="#contact" className="glow pulse rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5">Me contacter</a>
            <a href="#projets" className={btn}>Voir les projets</a>
            {P.cv && <a href={P.cv} download className={btn}>Télécharger mon CV</a>}
            <div className="ml-2 flex gap-4 text-slate-500">
              {socials.map(([n, h]) => h
                ? <a key={n} href={h} target="_blank" rel="noreferrer" aria-label={n} className="transition hover:text-accent"><Icon name={n} /></a>
                : <span key={n} title={`${n} : à ajouter`} className="opacity-40"><Icon name={n} /></span>)}
            </div>
          </div>
        </div>
        <div className="hs relative" style={{ '--d': '.5s' }}>
          <div className="float relative">
            <div className="absolute inset-0 rotate-3 rounded-2xl bg-accent/15" />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-[#121c38]">
              <div className="flex items-center gap-2"><i className="size-3 rounded-full bg-red-500" /><i className="size-3 rounded-full bg-yellow-500" /><i className="size-3 rounded-full bg-green-500" /><span className="ml-auto text-xs text-slate-400">developpeur.js</span></div>
              <pre className="mt-5 overflow-x-auto font-mono text-[13px] leading-7 text-slate-700 dark:text-slate-300"><code>
                <span className="text-slate-400">{'// Étudiant développeur'}</span>{'\n'}
                <span className="text-pink-500">const</span> <span className="text-blue-500">developpeur</span> = <span className="text-orange-500">{'{'}</span>{'\n  '}
                {k('nom')}: {v("'Zohair Belamaddeb'")},{'\n  '}
                {k('ecole')}: {v("'EST Kénitra'")},{'\n  '}
                {k('front')}: [{v("'HTML5'")}, {v("'CSS3'")}, {v("'JS'")}, {v("'React'")}],{'\n  '}
                {k('back')}: [{v("'Laravel'")}, {v("'Spring Boot'")}],{'\n  '}
                {k('bdd')}: [{v("'MySQL'")}, {v("'Oracle'")}],{'\n'}
                <span className="text-orange-500">{'}'}</span>;
              </code></pre>
            </div>
          </div>
        </div>
      </div>
      <a href="#apropos" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500">Défiler pour explorer<span className="h-8 w-px animate-bounce bg-accent" /></a>
    </section>
  )
}
