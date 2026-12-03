import Browser from '../frames/Browser.jsx'

export default function TerminalScreen() {
  return (
    <Browser url="research_agent.py" className="terminal">
      <pre>
<span className="c">{'# plan → search → synthesize → reflect'}</span>{'\n'}
<span className="k">graph</span> = StateGraph(<span className="t">ResearchState</span>){'\n'}
graph.add_node(<span className="s">"plan"</span>, planner){'\n'}
graph.add_node(<span className="s">"search"</span>, tavily_search){'\n'}
graph.add_node(<span className="s">"write"</span>, synthesize){'\n'}
graph.add_conditional_edges({'\n'}
{'    '}<span className="s">"write"</span>, needs_more, {'{'}<span className="k">True</span>: <span className="s">"plan"</span>{'}'}){'\n'}
{'\n'}
<span className="p">$</span> python agent.py <span className="s">"EV market in Pakistan"</span>{'\n'}
<span className="ok">✓</span> planned 4 sub-questions{'\n'}
<span className="ok">✓</span> 18 sources searched{'\n'}
<span className="ok">✓</span> report saved to memory<span className="cursor">▍</span>
      </pre>
    </Browser>
  )
}
