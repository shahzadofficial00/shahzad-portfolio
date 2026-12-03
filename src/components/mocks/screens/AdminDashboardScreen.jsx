import Browser from '../frames/Browser.jsx'

const nav = ['Overview', 'Businesses', 'Bots', 'Users', 'Billing', 'Team']
const bars = [38, 52, 44, 70, 58, 82, 76, 94, 68, 88, 72, 100]
const rows = [['Glow Salon', 'Approved'], ['Fresh Mart', 'Pending'], ['City Pharmacy', 'Approved']]

export default function AdminDashboardScreen() {
  return (
    <Browser url="admin.portal / overview">
      <div className="dash">
        <aside className="dash-side">
          <div className="dash-logo" />
          {nav.map((s, i) => <div key={s} className={'dash-nav' + (i === 0 ? ' on' : '')}>{s}</div>)}
        </aside>
        <main className="dash-main">
          <div className="dash-stats">
            <div><small>Businesses</small><b>128</b><em>+12%</em></div>
            <div><small>Bots online</small><b>41</b><em>+5</em></div>
            <div><small>Messages</small><b>86.4k</b><em>+23%</em></div>
          </div>
          <div className="dash-chart">
            {bars.map((h, i) => <span key={i} style={{ height: h + '%' }} />)}
          </div>
          <div className="dash-table">
            {rows.map(([n, s]) => (
              <div key={n}><span>{n}</span><i className={s === 'Pending' ? 'warn' : ''}>{s}</i></div>
            ))}
          </div>
        </main>
      </div>
    </Browser>
  )
}
