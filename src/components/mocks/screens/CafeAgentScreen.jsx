import Phone, { In, Out } from '../frames/Phone.jsx'

export default function CafeAgentScreen() {
  return (
    <Phone name="DOT. Cafe" sub="AI agent · online" tint="#C27A3A">
      <Out><span className="voice">▶ Voice message · 0:04</span></Out>
      <In>Your usual? 1 Iced Spanish Latte, no nuts</In>
      <Out>Yes, and add a croissant</Out>
      <div className="chat-card receipt">
        <div className="receipt-title">Order #A-214 · Pickup</div>
        <div className="chat-card-row"><span>Iced Spanish Latte</span><span>850</span></div>
        <div className="chat-card-row"><span>Butter Croissant</span><span>550</span></div>
        <div className="chat-card-row total"><span>Total</span><span>Rs 1,400</span></div>
        <div className="status-pill">● Preparing</div>
      </div>
    </Phone>
  )
}
