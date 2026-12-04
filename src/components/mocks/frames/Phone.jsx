import { Children, useEffect, useState } from 'react'
import { useInView, prefersReducedMotion } from '../../../hooks/useInView.js'

// Phone frame. With `name`, renders a chat header + message input around the children,
// and plays the chat once it scrolls into view.
export default function Phone({ name, sub, tint = '#7150DB', children }) {
  return (
    <div className="phone">
      <div className="phone-notch" />
      {name ? (
        <>
          <div className="phone-head">
            <div className="phone-avatar" style={{ background: tint }}>{name[0]}</div>
            <div>
              <div className="phone-name">{name}</div>
              <div className="phone-sub"><span className="dot" /> {sub}</div>
            </div>
          </div>
          <ChatPlayback>{children}</ChatPlayback>
          <div className="phone-input">Type a message…<span className="send">➤</span></div>
        </>
      ) : children}
    </div>
  )
}

export const In = ({ children }) => <div className="bubble in">{children}</div>
export const Out = ({ children }) => <div className="bubble out">{children}</div>

// Shows the messages one at a time. Agent replies (`In`) get a short "typing…" bubble first;
// cards and status pills follow the reply they belong to.
function ChatPlayback({ children }) {
  const items = Children.toArray(children)
  const [ref, inView] = useInView(0.35)
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? items.length : 0))
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!inView || shown >= items.length) return
    const next = items[shown].type
    const pause = shown === 0 ? 300 : next === Out ? 700 : 400
    let done
    const start = setTimeout(() => {
      if (next !== In) return setShown((s) => s + 1)
      setTyping(true)
      done = setTimeout(() => { setTyping(false); setShown((s) => s + 1) }, 900)
    }, pause)
    return () => { clearTimeout(start); clearTimeout(done) }
    // `items` is rebuilt every render; only its length matters here, and depending on the
    // array itself would restart (and cancel) the typing timer on every re-render
  }, [inView, shown, items.length])

  return (
    <div className="phone-body" ref={ref}>
      {items.slice(0, shown)}
      {typing && <div className="bubble in typing" aria-hidden="true"><i /><i /><i /></div>}
    </div>
  )
}
