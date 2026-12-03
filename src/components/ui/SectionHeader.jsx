import './SectionHeader.css'

export default function SectionHeader({ title, lead }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  )
}
