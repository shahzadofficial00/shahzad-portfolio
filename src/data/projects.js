export const categories = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI Agents' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'web', label: 'Web & Dashboards' },
  { id: 'cloud', label: 'Cloud & DevOps' },
]

// category: an id from `categories`   ·   mock: a key in components/mocks/index.js
export const projects = [
  {
    category: 'ai',
    title: 'ADRYD — AI Sales Agent',
    tagline: 'A multilingual agent that sells billboard space across Pakistan.',
    points: [
      'Speaks English, Urdu and Roman Urdu; finds boards, checks availability and prices, places holds.',
      'Routes leads to sales staff and escalates high-budget leads to seniors automatically.',
      'Lowered LLM cost with cost tracking, context compaction and prompt caching.',
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'Tool calling', 'Evals'],
    mock: 'salesAgent',
  },
  {
    category: 'ai',
    title: 'DOT. Cafe — AI Ordering Agent',
    tagline: 'Takes real café orders by text or voice, from menu to receipt.',
    points: [
      'Voice ordering in English and Urdu with Whisper.',
      'Remembers each customer’s usual order, preferences and allergies.',
      'Cut response time from about 36s to about 2s; 100+ automated tests.',
    ],
    tech: ['Python', 'Agno', 'Whisper', 'Docker', 'pytest'],
    mock: 'cafeAgent',
  },
  {
    category: 'mobile',
    title: 'Jaeno — Business Messaging App',
    tagline: 'Chat with businesses and their AI agents. Live on Google Play.',
    points: [
      'Phone OTP sign-up, push notifications that clear when read, deep links to agents.',
      'Interactive order, payment and review cards inside chat.',
      'Crash reporting and release builds for Android and iOS.',
    ],
    tech: ['Flutter', 'Matrix', 'Supabase', 'Firebase', 'Sentry'],
    mock: 'jaenoApp',
    link: { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=ai.jaeno.app' },
  },
  {
    category: 'web',
    title: 'Jaeno Admin Portal',
    tagline: 'The internal control room for businesses, bots, users and billing.',
    points: [
      'Approve or reject businesses, watch which bots are running, read live stats.',
      'Per-person View/Edit access for every section, enforced in the database with RLS.',
      'Every push to main deploys to its own server through GitHub Actions.',
    ],
    tech: ['React', 'TypeScript', 'Mantine', 'Supabase', 'GitHub Actions'],
    mock: 'dashboard',
  },
  {
    category: 'cloud',
    title: 'Messaging Platform on AWS',
    tagline: 'The servers behind Jaeno, built and run end to end.',
    points: [
      'Matrix Synapse homeserver with PostgreSQL, Nginx and SSL, plus a push gateway.',
      'OTP sign-up and usage-metering services running under systemd.',
      'Moved both servers to a new AWS account and region with AMI images and a DNS cutover.',
    ],
    tech: ['AWS EC2', 'Ubuntu', 'PostgreSQL', 'Nginx', 'Docker', 'systemd'],
    mock: 'cloud',
  },
  {
    category: 'mobile',
    title: 'Advertisement Booking App',
    tagline: 'Book ad space from your phone, with payments and live listings.',
    points: [
      'Firebase Auth, real-time Firestore listings and a payment gateway.',
      'Push notifications for booking confirmations and status updates.',
    ],
    tech: ['React Native', 'Firebase', 'Redux Toolkit'],
    mock: 'booking',
  },
  {
    category: 'web',
    title: 'Business Owner Dashboard',
    tagline: 'Where businesses manage their agents, usage and plan.',
    points: [
      'Shows each business its bots, message usage and billing in one place.',
      'Keeps every owner’s data separate from the others.',
    ],
    tech: ['Flutter Web', 'Supabase', 'PostgreSQL'],
    mock: 'ownerDash',
  },
  {
    category: 'ai',
    title: 'Autonomous Research Agent',
    tagline: 'Plans, searches the web, writes findings and iterates.',
    points: [
      'Web search with Tavily and memory across sessions in Supabase.',
      'Streamlit interface for asking questions and reading reports.',
    ],
    tech: ['Python', 'LangGraph', 'Tavily', 'Streamlit'],
    mock: 'terminal',
  },
  {
    category: 'mobile',
    title: 'MazoomApp — Event Planner',
    tagline: 'Create, find and join events with real-time sync.',
    points: [
      'Event search, category filters and push notifications.',
      'Stack and tab navigation with Firebase authentication.',
    ],
    tech: ['React Native', 'Firebase', 'React Navigation'],
    mock: 'events',
  },
  {
    category: 'ai',
    title: 'Air Quality Prediction',
    tagline: 'A 4-class AQI classifier trained on 300,000 rows.',
    points: [
      'Chronological split and forward-chaining CV to prevent leakage.',
      'Handled 35% missing PM10 values with training-only imputation.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas'],
    mock: 'chart',
  },
]
