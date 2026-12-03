import Phone, { In, Out } from '../frames/Phone.jsx'

export default function SalesAgentScreen() {
  return (
    <Phone name="ADRYD Assistant" sub="AI agent · online">
      <Out>Mujhe Lahore mein Gulberg ke paas billboard chahiye</Out>
      <In>Found 3 boards near Gulberg. Here’s the best match:</In>
      <div className="chat-card">
        <div className="chat-card-img billboard"><span>MM Alam Rd · 40×20 ft</span></div>
        <div className="chat-card-row"><b>Rs 450,000</b><span>/ month</span></div>
        <div className="chat-card-row muted">Available from 15 Jan · ★ 4.8</div>
        <div className="chat-card-btn">Place hold</div>
      </div>
    </Phone>
  )
}
