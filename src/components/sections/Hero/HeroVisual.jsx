import { SalesAgentScreen, TerminalScreen } from '../../mocks/index.js'

export default function HeroVisual() {
  return (
    <div className="hero-visual reveal">
      <div className="hv-terminal"><TerminalScreen /></div>
      <div className="hv-phone"><SalesAgentScreen /></div>
      <div className="float-chip c1"><b>36s → 2s</b><span>agent response time</span></div>
      <div className="float-chip c2"><span className="pulse" /> <b>Live on Google Play</b></div>
    </div>
  )
}
