export default function AmplifyScreen() {
  return (
    <div className="arch">
      <div className="arch-row"><div className="node user">GitHub · main</div></div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node edge">Amplify build · test → build</div></div>
      <div className="arch-line" />
      <div className="arch-row">
        <div className="node">CDN · SSL</div>
        <div className="node">Security headers</div>
      </div>
      <div className="arch-line" />
      <div className="arch-row"><div className="node ok">Live portal</div></div>
      <div className="arch-badge">AWS Amplify</div>
    </div>
  )
}
