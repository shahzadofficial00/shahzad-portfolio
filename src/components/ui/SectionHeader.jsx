import './SectionHeader.css'

export default function SectionHeader({ eyebrow, title }) {
  return (
    <>
      <p className="eyebrow reveal">{eyebrow}</p>
      <h2 className="reveal">{title}</h2>
    </>
  )
}
