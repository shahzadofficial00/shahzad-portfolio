// Demo pictures drawn in code — all data shown is made up.
// Projects pick one by key (see data/projects.js → `mock`).
import './mocks.css'
import SalesAgentScreen from './screens/SalesAgentScreen.jsx'
import CafeAgentScreen from './screens/CafeAgentScreen.jsx'
import AgentsPlatformScreen from './screens/AgentsPlatformScreen.jsx'
import EventAgentScreen from './screens/EventAgentScreen.jsx'
import PadelAgentScreen from './screens/PadelAgentScreen.jsx'
import FurnitureAgentScreen from './screens/FurnitureAgentScreen.jsx'
import UdharScreen from './screens/UdharScreen.jsx'
import JaenoAppScreen from './screens/JaenoAppScreen.jsx'
import AdminDashboardScreen from './screens/AdminDashboardScreen.jsx'
import OwnerDashboardScreen from './screens/OwnerDashboardScreen.jsx'
import TerminalScreen from './screens/TerminalScreen.jsx'
import CloudScreen from './screens/CloudScreen.jsx'
import AgentsServerScreen from './screens/AgentsServerScreen.jsx'
import AmplifyScreen from './screens/AmplifyScreen.jsx'
import BookingScreen from './screens/BookingScreen.jsx'
import EventsScreen from './screens/EventsScreen.jsx'
import ChartScreen from './screens/ChartScreen.jsx'

export const screens = {
  salesAgent: SalesAgentScreen,
  cafeAgent: CafeAgentScreen,
  agentsPlatform: AgentsPlatformScreen,
  eventAgent: EventAgentScreen,
  padelAgent: PadelAgentScreen,
  furnitureAgent: FurnitureAgentScreen,
  udhar: UdharScreen,
  jaenoApp: JaenoAppScreen,
  dashboard: AdminDashboardScreen,
  ownerDash: OwnerDashboardScreen,
  terminal: TerminalScreen,
  cloud: CloudScreen,
  agentsServer: AgentsServerScreen,
  amplify: AmplifyScreen,
  booking: BookingScreen,
  events: EventsScreen,
  chart: ChartScreen,
}

export { SalesAgentScreen, TerminalScreen }
