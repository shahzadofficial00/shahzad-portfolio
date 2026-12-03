import Phone from '../frames/Phone.jsx'

const chats = [
  { name: 'ADRYD', msg: 'Your hold on MM Alam Rd is confirmed', time: '2m', color: '#7150DB' },
  { name: 'DOT. Cafe', msg: 'Order #A-214 is ready for pickup', time: '9m', color: '#C27A3A' },
  { name: 'Glow Salon', msg: 'Booked: Sat 4:00 PM', time: '1h', color: '#E0568B' },
  { name: 'City Pharmacy', msg: 'Your prescription is packed', time: '3h', color: '#03AC47' },
  { name: 'Fresh Mart', msg: 'Delivery arriving in 20 min', time: '5h', color: '#2D8CFF' },
]

export default function JaenoAppScreen() {
  return (
    <Phone>
      <div className="app-title">Chats</div>
      <div className="search-pill">Search businesses</div>
      <div className="chat-list">
        {chats.map((c) => (
          <div className="chat-row" key={c.name}>
            <div className="phone-avatar" style={{ background: c.color }}>{c.name[0]}</div>
            <div className="chat-row-text"><b>{c.name}</b><span>{c.msg}</span></div>
            <small>{c.time}</small>
          </div>
        ))}
      </div>
    </Phone>
  )
}
