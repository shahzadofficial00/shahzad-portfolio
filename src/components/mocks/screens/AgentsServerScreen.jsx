export default function AgentsServerScreen() {
  return (
    <div className="arch">
      <div className="arch-row"><div className="node user">GitHub · main</div></div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node edge">Update check · every 2 min</div></div>
      <div className="arch-line" />
      <div className="arch-row">
        <div className="node ok">Pass → restart</div>
        <div className="node">Fail → roll back</div>
      </div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node db">10 agents · systemd</div></div>
      <div className="arch-badge">AWS EC2 · Ubuntu</div>
    </div>
  )
}
