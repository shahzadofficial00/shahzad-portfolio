import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

// 'light' | 'dark'. First visit follows the device setting; after that, the visitor's choice is remembered.
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  // Pass the click event to reveal the new theme as a circle growing from the button (where supported).
  const toggle = (e) => {
    const flip = () => flushSync(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')))
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduce) return flip()
    if (e?.clientX) {
      document.documentElement.style.setProperty('--vt-x', e.clientX + 'px')
      document.documentElement.style.setProperty('--vt-y', e.clientY + 'px')
    }
    document.startViewTransition(flip)
  }
  return { theme, toggle }
}
