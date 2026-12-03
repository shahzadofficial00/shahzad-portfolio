import Browser from '../frames/Browser.jsx'

const bots = [['Order Bot', 'Running'], ['Support Bot', 'Running'], ['Promo Bot', 'Paused']]

export default function OwnerDashboardScreen() {
  return (
    <Browser url="dashboard / my business">
      <div className="owner">
        <div className="owner-head"><b>Fresh Mart</b><span className="plan">Pro plan</span></div>
        <div className="owner-grid">
          <div className="ring">
            <svg viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" />
              <circle cx="18" cy="18" r="15" className="fg" pathLength="100" strokeDasharray="68 100" />
            </svg>
            <span>68%<small>of monthly usage</small></span>
          </div>
          <div className="owner-list">
            {bots.map(([n, s]) => (
              <div key={n}><span>{n}</span><i className={s === 'Paused' ? 'off' : ''}>{s}</i></div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}
