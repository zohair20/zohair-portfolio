import { useEffect, useState } from 'react'

const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches

// Effet machine à écrire : écrit, efface, passe au mot suivant
export function useTyping(words) {
  const [s, setS] = useState({ i: 0, n: 0, del: false })
  useEffect(() => {
    if (reduce) return
    const w = words[s.i]
    let d = s.del ? 35 : 75, next
    if (!s.del && s.n === w.length) { d = 1600; next = { ...s, del: true } }
    else if (s.del && s.n === 0) { d = 350; next = { i: (s.i + 1) % words.length, n: 0, del: false } }
    else next = { ...s, n: s.n + (s.del ? -1 : 1) }
    const t = setTimeout(() => setS(next), d)
    return () => clearTimeout(t)
  }, [s, words])
  return reduce ? words[0] : words[s.i].slice(0, s.n)
}
