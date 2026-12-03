export default function ServiceCard({ icon, title, text }) {
  return (
    <div className="service card reveal">
      <span className="service-icon">{icon}</span>
      <b>{title}</b>
      <p>{text}</p>
    </div>
  )
}
