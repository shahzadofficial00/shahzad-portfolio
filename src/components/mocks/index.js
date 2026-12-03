// Demo pictures drawn in code — all data shown is made up.
// Projects pick one by key (see data/projects.js → `mock`).
import './mocks.css'
import SalesAgentScreen from './screens/SalesAgentScreen.jsx'
import CafeAgentScreen from './screens/CafeAgentScreen.jsx'
import JaenoAppScreen from './screens/JaenoAppScreen.jsx'
import AdminDashboardScreen from './screens/AdminDashboardScreen.jsx'
import OwnerDashboardScreen from './screens/OwnerDashboardScreen.jsx'
import TerminalScreen from './screens/TerminalScreen.jsx'
import CloudScreen from './screens/CloudScreen.jsx'
import BookingScreen from './screens/BookingScreen.jsx'
import EventsScreen from './screens/EventsScreen.jsx'
import ChartScreen from './screens/ChartScreen.jsx'

export const screens = {
  salesAgent: SalesAgentScreen,
  cafeAgent: CafeAgentScreen,
  jaenoApp: JaenoAppScreen,
  dashboard: AdminDashboardScreen,
  ownerDash: OwnerDashboardScreen,
  terminal: TerminalScreen,
  cloud: CloudScreen,
  booking: BookingScreen,
  events: EventsScreen,
  chart: ChartScreen,
}

export { SalesAgentScreen, TerminalScreen }
