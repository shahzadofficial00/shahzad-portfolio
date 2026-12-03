export default function CloudScreen() {
  return (
    <div className="arch">
      <div className="arch-row"><div className="node user">📱 Users</div></div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node edge">Nginx · SSL</div></div>
      <div className="arch-line" />
      <div className="arch-row">
        <div className="node">Matrix Synapse</div>
        <div className="node">OTP Auth</div>
        <div className="node">Push Gateway</div>
      </div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node db">PostgreSQL</div></div>
      <div className="arch-badge">AWS EC2 · Ubuntu</div>
    </div>
  )
}
