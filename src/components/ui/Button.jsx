import './Button.css'

// A link styled as a button. `external` opens in a new tab.
export default function Button({ href, variant = 'primary', size, external, download, children }) {
  const cls = ['btn', `btn-${variant}`, size && `btn-${size}`].filter(Boolean).join(' ')
  const ext = external ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a href={href} className={cls} download={download} {...ext}>
      {children}
    </a>
  )
}
