// Work experience. The job cards themselves are in index.html (each has its
// own drawing); these lists fill the parts below them.

// Used by the Skills section to label and link experience.
export const EXPERIENCE = {
  zum: { name: 'ZumRides', dot: '#4caf50', card: 'job-zum' },
  ios: { name: 'iOS experience', dot: '#ff7a59', card: 'job-ios' }
};

export const CAPABILITIES = [
  {
    title: 'Payments',
    text: 'Wallet SDKs, QR and deep-link flows to bank apps, web checkouts and direct-debit mandates.',
    icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>'
  },
  {
    title: 'Ride and fleet apps',
    text: 'QR and Bluetooth unlock, live ride tracking inside geofences, SOS and lock-screen ride status.',
    icon: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l-1-3H7M15 9l1-3h2"/>'
  },
  {
    title: 'Admin and staff apps',
    text: 'Job sheets, support chat, fleet controls and dashboards for the people who run the service.',
    icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 14v-3M11 14V8M15 14v-5M8 21h8"/>'
  },
  {
    title: 'Native Android in Kotlin',
    text: 'Lock-screen ride controls that work without opening the app, Wear OS and smartwatch updates, and Play Store releases.',
    icon: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 3l-1-2M15 3l1-2M9 8h.01M15 8h.01"/>'
  },
  {
    title: 'Video apps',
    text: 'Recording, in-feed playback and in-app editing with AVFoundation and a video editor SDK.',
    icon: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>'
  },
  {
    title: 'Messaging and notifications',
    text: 'In-app chat over WebSockets, push notifications and deep links that open the right screen.',
    icon: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'
  },
  {
    title: 'AI features',
    text: 'Profile reviews, résumé drafts, script coaching and episode summaries on OpenAI and Groq.',
    icon: '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'
  },
  {
    title: 'Jobs, search and events',
    text: 'Filtered search, event sign-up and an Add to calendar handoff to Google Calendar or Teams.',
    icon: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/>'
  },
  {
    title: 'Shipping and staying up',
    text: 'Dev, staging and production flavours, code push with Shorebird, and crash reporting.',
    icon: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'
  }
];

// Payment gateways I've integrated, with how each one works in the app.
export const GATEWAYS = [
  { name: 'eSewa', how: 'Wallet SDK' },
  { name: 'Fonepay', how: 'QR and bank-app deep links' },
  { name: 'Khalti', how: 'Wallet' },
  { name: 'connectIPS', how: 'Bank payments and mandates' },
  { name: 'CityPay', how: 'Checkout' },
  { name: 'NPS', how: 'Checkout' },
  { name: 'Stripe', how: 'Cards' }
];
