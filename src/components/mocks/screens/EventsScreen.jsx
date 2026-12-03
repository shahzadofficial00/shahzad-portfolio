import Phone from '../frames/Phone.jsx'

const filters = ['All', 'Music', 'Tech', 'Food']
const events = [
  { title: 'Lahore Tech Meetup', where: 'Sat · Arfa Tower', color: '#7150DB' },
  { title: 'AI Builders Night', where: 'Sun · Gulberg', color: '#2D8CFF' },
]

export default function EventsScreen() {
  return (
    <Phone>
      <div className="app-title">Events near you</div>
      <div className="chips">
        {filters.map((c, i) => <span key={c} className={i === 2 ? 'on' : ''}>{c}</span>)}
      </div>
      {events.map((e) => (
        <div className="event" key={e.title}>
          <div className="event-img" style={{ background: `linear-gradient(135deg, ${e.color}, #0b0a18)` }} />
          <b>{e.title}</b><span>{e.where}</span>
        </div>
      ))}
    </Phone>
  )
}
