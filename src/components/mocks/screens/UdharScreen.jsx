import Phone, { In, Out } from '../frames/Phone.jsx'

export default function UdharScreen() {
  return (
    <Phone name="Udhar Khata" sub="AI assistant · online" tint="#03AC47">
      <Out>Ali ko 1200 ka kapra diya</Out>
      <In>Likh diya ✓ Ali ka total baqi ab Rs 3,700 hai.</In>
      <Out>30 din se overdue kaun hai?</Out>
      <In>Asif: Rs 4,500 (45 din)<br />Tariq: Rs 2,800 (32 din)</In>
      <div className="status-pill">● Reminders go out at 10:00 AM</div>
    </Phone>
  )
}
