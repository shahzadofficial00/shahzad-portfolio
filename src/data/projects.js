export const categories = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI agents' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
  { id: 'cloud', label: 'Cloud' },
]

// category: an id from `categories`   ·   mock: a key in components/mocks/index.js
export const projects = [
  {
    category: 'ai',
    title: 'ADRYD Sales Agent',
    tagline: 'A chat agent that helps customers find and book billboard space across Pakistan.',
    points: [
      'Answers in English, Urdu and Roman Urdu; searches boards, checks availability and prices, and places holds.',
      'Sends leads to the sales team, and passes high-budget leads to senior staff.',
      'Covered by automated tests and real-model evaluations; costs reduced with prompt caching and context compaction.',
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'Tool calling'],
    mock: 'salesAgent',
  },
  {
    category: 'ai',
    title: 'DOT. Cafe Ordering Agent',
    tagline: 'Takes orders for a café in Lahore, by text or voice, from menu to receipt.',
    points: [
      'Voice orders in English and Urdu, transcribed with Whisper.',
      'Remembers each customer’s usual order, preferences and allergies.',
      'Response time brought down from about 36 seconds to about 2; over 100 automated tests.',
    ],
    tech: ['Python', 'Agno', 'Whisper', 'Docker', 'pytest'],
    mock: 'cafeAgent',
  },
  {
    category: 'mobile',
    title: 'Jaeno',
    tagline: 'A messaging app where customers chat with businesses and their AI agents.',
    points: [
      'Phone OTP sign-up, push notifications that clear once read, and links that open a chat with a specific agent.',
      'Order, payment and review cards inside the chat.',
      'Crash reporting and release builds for Android and iOS.',
    ],
    tech: ['Flutter', 'Matrix', 'Supabase', 'Firebase', 'Sentry'],
    mock: 'jaenoApp',
    link: { label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=ai.jaeno.app' },
  },
  {
    category: 'web',
    title: 'Jaeno Admin Portal',
    tagline: 'The internal tool the Jaeno team uses to manage businesses, bots, users and billing.',
    points: [
      'Approve or reject businesses, see which bots are running, and view usage stats.',
      'View or Edit access per person and per section, enforced in the database with row-level security.',
      'Deploys to its own server on every push through GitHub Actions.',
    ],
    tech: ['React', 'TypeScript', 'Mantine', 'Supabase', 'GitHub Actions'],
    mock: 'dashboard',
  },
  {
    category: 'cloud',
    title: 'Jaeno Infrastructure on AWS',
    tagline: 'The servers the Jaeno app runs on, set up and maintained by me.',
    points: [
      'Matrix Synapse homeserver with PostgreSQL, Nginx and SSL, and a push notification gateway.',
      'OTP sign-up and usage-metering services running under systemd.',
      'Moved both servers to a new AWS account and region using AMI images and a DNS cutover.',
    ],
    tech: ['AWS EC2', 'Ubuntu', 'PostgreSQL', 'Nginx', 'Docker', 'systemd'],
    mock: 'cloud',
  },
  {
    category: 'mobile',
    title: 'Advertisement Booking App',
    tagline: 'Book advertising space from a phone, with live listings and payments.',
    points: [
      'Firebase Auth, real-time Firestore listings and a payment gateway.',
      'Push notifications for booking confirmations and status changes.',
    ],
    tech: ['React Native', 'Firebase', 'Redux Toolkit'],
    mock: 'booking',
  },
  {
    category: 'web',
    title: 'Business Owner Dashboard',
    tagline: 'Where each business manages its bots, usage and plan.',
    points: [
      'Shows a business its bots, message usage and billing in one place.',
      'Each owner sees only their own business data.',
    ],
    tech: ['Flutter Web', 'Supabase', 'PostgreSQL'],
    mock: 'ownerDash',
  },
  {
    category: 'ai',
    title: 'Research Agent',
    tagline: 'An agent that plans a research question, searches the web and writes up what it finds.',
    points: [
      'Web search with Tavily, and memory across sessions stored in Supabase.',
      'Streamlit interface for asking questions and reading reports. In progress.',
    ],
    tech: ['Python', 'LangGraph', 'Tavily', 'Streamlit'],
    mock: 'terminal',
  },
  {
    category: 'mobile',
    title: 'MazoomApp',
    tagline: 'An event planner for creating, finding and joining events.',
    points: [
      'Real-time Firestore sync, event search and category filters.',
      'Stack and tab navigation, authentication and push notifications.',
    ],
    tech: ['React Native', 'Firebase', 'React Navigation'],
    mock: 'events',
  },
  {
    category: 'ai',
    title: 'Air Quality Prediction',
    tagline: 'A classifier that predicts air quality level from 300,000 rows of sensor data.',
    points: [
      'Chronological split and forward-chaining cross-validation to avoid data leakage.',
      'Handled 35% missing PM10 values with an indicator flag and training-only imputation.',
    ],
    tech: ['Python', 'scikit-learn', 'pandas'],
    mock: 'chart',
  },
]
