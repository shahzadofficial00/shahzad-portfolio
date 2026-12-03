const points = '0,70 20,62 40,66 60,40 80,48 100,30 120,36 140,18 160,26 180,10 200,16'
const classes = [['Good', '#03AC47'], ['Moderate', '#E6B800'], ['Unhealthy', '#FF8A3D'], ['Hazardous', '#FD5757']]

export default function ChartScreen() {
  return (
    <div className="mlchart">
      <div className="ml-head"><b>AQI classifier</b><span>300k rows · 4 classes</span></div>
      <svg viewBox="0 0 200 80" preserveAspectRatio="none"><polyline points={points} /></svg>
      <div className="ml-classes">
        {classes.map(([n, c]) => <span key={n}><i style={{ background: c }} />{n}</span>)}
      </div>
    </div>
  )
}
