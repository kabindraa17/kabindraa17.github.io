// Skills, grouped. Each item lists where it was used: project ids from
// projects.js, or experience ids from experience.js (shown as a coloured dot).

export const SKILLS = [
  {
    group: 'Flutter and Android',
    icon: '<path d="M14 3L5 12l3 3L20 3z"/><path d="M14 12l-6 6 3 3h6l-6-6"/>',
    items: [
      ['Flutter and Dart', ['zum', 'vocalume', 'orderup']],
      ['BLoC, Riverpod and get_it', ['zum', 'vocalume', 'orderup']],
      ['Google Maps and geofencing', ['zum']],
      ['Bluetooth (BLE) and QR scanning', ['zum']],
      ['Kotlin and platform channels', ['zum']],
      ['Android notifications and Wear OS', ['zum']],
      ['Background audio', ['vocalume']],
      ['Drift, Freezed and code generation', ['vocalume', 'orderup']]
    ]
  },
  {
    group: 'iOS and Apple',
    icon: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    items: [
      ['Swift and SwiftUI', ['ios', 'history', 'platzi', 'maccare', 'cache']],
      ['UIKit', ['ios']],
      ['Combine', ['ios', 'history']],
      ['Core Data and SwiftData', ['history', 'cache']],
      ['AVFoundation video', ['ios']],
      ['Clean Architecture and MVVM-C', ['history', 'platzi']]
    ]
  },
  {
    group: 'Payments and backend',
    icon: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
    items: [
      ['Payment gateways: eSewa, Fonepay, Stripe…', ['zum']],
      ['Realtime: WebSockets and push', ['zum', 'ios', 'orderup']],
      ['REST clients: Dio, Moya, OpenAPI', ['zum', 'ios', 'vocalume', 'orderup']],
      ['Firebase, Crashlytics and Sentry', ['zum', 'ios', 'orderup']],
      ['Supabase', ['vocalume']],
      ['Python, PostgreSQL and Alembic', ['nepse']]
    ]
  },
  {
    group: 'Web and AI',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    items: [
      ['Next.js and React', ['waypoint', 'rewriting', 'relaygrid']],
      ['TypeScript', ['waypoint', 'rewriting', 'relaygrid']],
      ['Tailwind CSS and Vitest', ['rewriting', 'relaygrid']],
      ['HTML5 Games and Web Audio', ['colorswitch', 'shadeodd', 'ciphershift', 'relaygrid']],
      ['AI APIs: OpenAI, Claude, Groq', ['ios', 'rewriting', 'vocalume']]
    ]
  }
];
