import Phone, { In, Out } from '../frames/Phone.jsx'

export default function FurnitureAgentScreen() {
  return (
    <Phone name="Oak & Loom" sub="AI agent · online" tint="#8A5A33">
      <Out>Chhote lounge ke liye sofa dikhayein</Out>
      <In>Picked for you:</In>
      <div className="chat-card receipt">
        <div className="receipt-title">Sofas · small lounge</div>
        <div className="chat-card-row"><span>2-seater, sheesham</span><span>85,000</span></div>
        <div className="chat-card-row"><span>L-shape, velvet</span><span>140,000</span></div>
        <div className="chat-card-btn">View details</div>
      </div>
    </Phone>
  )
}
