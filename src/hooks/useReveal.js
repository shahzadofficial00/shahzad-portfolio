import { useEffect } from 'react'

// Fades elements marked with `data-reveal` into view the first time they scroll on screen.
// Elements added later (e.g. when the Work filter changes) are picked up automatically.
// Children of a `data-reveal-group` element are staggered via the --i custom property.
export function useReveal() {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const show = (el) => el.classList.add('is-visible')

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target) }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const scan = () => {
      document.querySelectorAll('[data-reveal-group]').forEach((group) => {
        Array.from(group.children).forEach((child, i) => child.style.setProperty('--i', i))
      })
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => (reduce ? show(el) : io.observe(el)))
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

// Highlights the nav link of the section currently in view, and tracks page scroll progress.
export function useActiveSection(ids) {
  useEffect(() => {
    const links = new Map(ids.map((id) => [id, document.querySelector(`.nav-links a[href="#${id}"]`)]))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        links.forEach((a) => a?.classList.remove('active'))
        links.get(e.target.id)?.classList.add('active')
      }),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      document.documentElement.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(4) : 0)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
  }, [ids])
}
