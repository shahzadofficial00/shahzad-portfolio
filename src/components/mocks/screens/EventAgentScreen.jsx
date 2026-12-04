import Phone, { In, Out } from '../frames/Phone.jsx'

export default function EventAgentScreen() {
  return (
    <Phone name="Noor Events" sub="AI agent · online" tint="#2563EB">
      <Out>Gold package Saturday ke liye kitna hoga? 200 guests</Out>
      <In>Here’s your quote for Sat, 14 Feb:</In>
      <div className="chat-card receipt">
        <div className="receipt-title">Quote · Gold package</div>
        <div className="chat-card-row"><span>Gold package</span><span>600,000</span></div>
        <div className="chat-card-row"><span>Saturday (+15%)</span><span>90,000</span></div>
        <div className="chat-card-row total"><span>Total</span><span>Rs 690,000</span></div>
        <div className="chat-card-btns">
          <div className="chat-card-btn">Accept</div>
          <div className="chat-card-btn ghost">Decline</div>
        </div>
      </div>
    </Phone>
  )
}
