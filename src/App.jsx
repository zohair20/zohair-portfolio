import { useEffect, useState } from 'react'
import DotsBackground from './components/DotsBackground'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import { Mindset, Achievements } from './sections/Extras'
import Contact from './sections/Contact'

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* ignore */ }
  }, [dark])
  return (
    <>
      <DotsBackground />
      <Navbar dark={dark} toggle={() => setDark(!dark)} />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><Mindset /><Achievements /><Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-700/70">
        © {new Date().getFullYear()} Zohair Belamaddeb — Conçu avec React, Vite & Tailwind CSS
      </footer>
    </>
  )
}
