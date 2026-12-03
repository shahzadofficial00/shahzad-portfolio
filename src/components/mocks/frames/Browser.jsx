// Browser/editor window frame with traffic-light dots and a title.
export default function Browser({ url, className = 'browser', children }) {
  return (
    <div className={className}>
      <div className="browser-bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="url">{url}</span>
      </div>
      {children}
    </div>
  )
}
