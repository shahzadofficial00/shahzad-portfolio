import Phone from '../frames/Phone.jsx'

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function BookingScreen() {
  return (
    <Phone>
      <div className="app-title">Book ad space</div>
      <div className="listing billboard"><span>Canal Rd · Digital screen</span></div>
      <div className="listing-info"><b>Rs 120,000</b><span> / week</span></div>
      <div className="dates">
        {days.map((d, i) => <span key={i} className={i > 1 && i < 5 ? 'on' : ''}>{d}</span>)}
      </div>
      <div className="chat-card-btn big">Pay & book</div>
    </Phone>
  )
}
