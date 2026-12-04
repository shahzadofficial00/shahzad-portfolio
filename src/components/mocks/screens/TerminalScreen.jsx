import Browser from '../frames/Browser.jsx'
import TerminalLines from '../frames/TerminalLines.jsx'

export default function TerminalScreen() {
  return (
    <Browser url="research_agent.py" className="terminal">
      <TerminalLines lines={[
        <span className="c">{'# plan → search → synthesize → reflect'}</span>,
        <><span className="k">graph</span> = StateGraph(<span className="t">ResearchState</span>)</>,
        <>graph.add_node(<span className="s">"plan"</span>, planner)</>,
        <>graph.add_node(<span className="s">"search"</span>, tavily_search)</>,
        <>graph.add_node(<span className="s">"write"</span>, synthesize)</>,
        <>graph.add_conditional_edges(</>,
        <>{'    '}<span className="s">"write"</span>, needs_more, {'{'}<span className="k">True</span>: <span className="s">"plan"</span>{'}'})</>,
        '',
        <><span className="p">$</span> python agent.py <span className="s">"EV market in Pakistan"</span></>,
        <><span className="ok">✓</span> planned 4 sub-questions</>,
        <><span className="ok">✓</span> 18 sources searched</>,
        <><span className="ok">✓</span> report saved to memory<span className="cursor">▍</span></>,
      ]} />
    </Browser>
  )
}
