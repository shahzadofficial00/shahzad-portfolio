import { useInView } from '../../../hooks/useInView.js'

// Terminal output that types itself in, one line after another, once it scrolls into view.
// Pass one array item per line ('' for an empty line).
export default function TerminalLines({ lines }) {
  const [ref, inView] = useInView(0.35)
  return (
    <pre ref={ref} className={inView ? 'play' : undefined}>
      {lines.map((line, i) => (
        <span className="term-line" key={i} style={{ '--l': i }}>{line === '' ? ' ' : line}</span>
      ))}
    </pre>
  )
}
