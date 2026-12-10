import { useState } from 'react'

export function useSavedBusinesses() {
  const [saved, setSaved] = useState<string[]>(() => JSON.parse(localStorage.getItem('dhafra-saved') || '[]'))

  const toggle = (slug: string) => setSaved(previous => {
    const next = previous.includes(slug) ? previous.filter(item => item !== slug) : [...previous, slug]
    localStorage.setItem('dhafra-saved', JSON.stringify(next))
    return next
  })

  return { saved, toggle }
}
