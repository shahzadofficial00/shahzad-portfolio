import Browser from '../frames/Browser.jsx'
import TerminalLines from '../frames/TerminalLines.jsx'

export default function AgentsPlatformScreen() {
  return (
    <Browser url="agents.yaml · run_agents.py" className="terminal">
      <TerminalLines lines={[
        <><span className="p">$</span> python run_agents.py</>,
        <><span className="ok">✓</span> loaded <span className="t">10</span> agents from agents.yaml</>,
        <>{'  '}glow-salon     <span className="ok">online</span></>,
        <>{'  '}karachi-grill  <span className="ok">online</span></>,
        <>{'  '}city-clinic    <span className="ok">online</span></>,
        <>{'  '}<span className="c">… 7 more</span></>,
        '',
        <><span className="k">karachi-grill</span> <span className="s">"2 zinger burger bhej dein"</span></>,
        <>{'  '}<span className="c">lang: roman-urdu</span></>,
        <>{'  '}<span className="ok">✓</span> order_card · schema valid · sent</>,
        <><span className="k">city-clinic</span>   <span className="t">⚠ prompt injection blocked</span><span className="cursor">▍</span></>,
      ]} />
    </Browser>
  )
}
