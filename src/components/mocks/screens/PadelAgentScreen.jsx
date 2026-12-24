import Phone, { In, Out } from '../frames/Phone.jsx'

export default function PadelAgentScreen() {
  return (
    <Phone name="Smash Padel" sub="AI agent · online" tint="#0F8A6A">
      <Out>Kal raat 9 baje court mil jayega?</Out>
      <In>Ji, Court 1 is free. Shall I book it?</In>
      <div className="chat-card receipt">
        <div className="receipt-title">Booking · Court 1 (indoor)</div>
        <div className="chat-card-row"><span>Friday</span><span>9 – 10 PM</span></div>
        <div className="chat-card-row total"><span>Pay at the arena</span><span>Rs 5,000</span></div>
        <div className="chat-card-btns">
          <div className="chat-card-btn">Confirm</div>
          <div className="chat-card-btn ghost">Change</div>
        </div>
      </div>
    </Phone>
  )
}
