// Projects shown in the Work grid.
// kind: ios | flutter | desktop | web | data (matches the filter chips)
// art: which small animated drawing the card uses (see ui/art.js)
// dot: colour used for this project in the Skills section

export const PROJECTS = [
  {
    id: 'vocalume', name: 'VocaLume', kind: 'flutter', label: 'iOS and Android', art: 'audio',
    color: 'linear-gradient(135deg,#ff5a73,#d1123a 45%,#6a0f3a)', dot: '#d1123a',
    line: 'A podcast app with an in-app player, background audio, offline downloads and AI episode summaries.',
    status: 'Flutter · in active development',
    points: [
      'Browse trending shows and search the Podcast Index catalogue',
      'Mini player, lock-screen controls and background playback with just_audio and audio_service',
      'Offline episode downloads and listening progress kept on device with Drift',
      'AI "For you" picks and episode TL;DRs from Groq, called through a Supabase proxy so the key never ships in the app',
      'Supabase auth with cloud sync, plus a guest mode with on-device listening stats'
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'go_router', 'Drift', 'Supabase', 'Groq'],
    links: [{ text: 'View on GitHub', href: 'https://github.com/kabindraa17/vocal_lume' }]
  },
  {
    id: 'orderup', name: 'Order Up', kind: 'flutter', label: 'Phone and tablet', art: 'tables',
    color: 'linear-gradient(135deg,#15181f,#3a4256)', dot: '#3a4256',
    line: 'A waiter app that runs the restaurant floor: tables, tickets and the kitchen pass, in one dark theme.',
    status: 'Flutter · build 1.0.0 on the Play Store internal test track',
    points: [
      'Live floor view by area, with table search and status',
      'Seat a table, build the order ticket and fire rounds to the kitchen, each sent with an Idempotency-Key',
      'Serve dishes one at a time or a whole round; the kitchen display shows the oldest ticket first',
      'API contract and order maths kept in separate packages so a future owner mode can reuse them',
      'Sentry crash reporting, a version gate with Play in-app updates, and CI that runs format, codegen, analyze and three test suites'
    ],
    stack: ['Flutter', 'Riverpod', 'Freezed', 'OpenAPI', 'Sentry', 'CI'],
    links: []
  },
  {
    id: 'maccare', name: 'MacCare', kind: 'desktop', label: 'macOS', art: 'disk',
    color: 'linear-gradient(135deg,#0b3a91,#2f6be0)', dot: '#2457c5',
    line: 'A native storage analyser that shows what is filling your Mac and helps you recover space safely.',
    status: 'Swift 6 and SwiftUI · all six planned phases done',
    points: [
      'Dashboard, folder scanner with progress and cancellation, and a file browser with Quick Look and Finder integration',
      'Large and old file finder and folder size visualisation',
      'Duplicate detection by SHA-256, junk cleaner and developer cache cleanup',
      'Cleanup only moves items to the Trash; the one permanent delete always asks first and names what it removes',
      'No account, no telemetry and no network access: all analysis stays on the Mac'
    ],
    stack: ['Swift 6', 'SwiftUI', 'macOS', 'XCTest'],
    links: []
  },
  {
    id: 'history', name: 'Daily History Digest', kind: 'ios', label: 'iPhone, Mac and Vision Pro', art: 'day',
    color: 'linear-gradient(135deg,#c8914f,#7a4a1c)', dot: '#a8692c',
    line: 'An "On this day" app that pulls historical events from Wikipedia into a parchment-themed archive.',
    status: 'SwiftUI · Clean Architecture',
    points: [
      'Fetches the day\'s events from the Wikipedia REST API through reactive Combine streams',
      'Caches events and favourites with Core Data',
      'Built layer by layer: the domain defines the contracts, the data layer implements them, and the UI only talks to use cases',
      'One SwiftUI codebase for iPhone, Mac and Apple Vision Pro'
    ],
    stack: ['SwiftUI', 'Combine', 'Core Data', 'Clean Architecture'],
    links: []
  },
  {
    id: 'cache', name: 'Cache', kind: 'desktop', label: 'macOS menu bar', art: 'clip',
    color: 'linear-gradient(135deg,#232733,#0b3a91)', dot: '#232733',
    line: 'A free menu bar clipboard manager that keeps your last 100 copies and pastes any of them with a hotkey.',
    status: 'SwiftUI and SwiftData · free, no paid tiers',
    points: [
      '⌘⇧V opens searchable history at the cursor; ⌘⌥V opens pinned items',
      'Handles text, images, HTML, RTF, files, URLs and code, with language detection for snippets',
      'Pinned items never expire; per-item hotkeys and number keys 1 to 9 paste instantly',
      'Drag and drop into other apps, launch at login and excluded apps',
      'Local-only SwiftData storage: no accounts, analytics or network calls'
    ],
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'macOS'],
    links: []
  },
  {
    id: 'platzi', name: 'Platzi Store', kind: 'ios', label: 'iPhone and Mac', art: 'store',
    color: 'linear-gradient(135deg,#123a5c,#0e6f86)', dot: '#0e6f86',
    line: 'A SwiftUI shop app I built to practise Clean Architecture with MVVM, coordinators and dependency injection.',
    status: 'SwiftUI · architecture practice',
    points: [
      'The domain layer says what the app needs through protocols; the data layer implements them against the Platzi Fake Store API',
      'MVVM-C: coordinators own navigation and an assembler wires up each screen',
      'Constructor injection for every view model and use case, so each one can be tested with a mock repository',
      'async/await networking with URLSession, and DTOs mapped to domain entities'
    ],
    stack: ['SwiftUI', 'async/await', 'MVVM-C', 'Clean Architecture'],
    links: []
  },
  {
    id: 'waypoint', name: 'Waypoint', kind: 'web', label: 'Web', art: 'map',
    color: 'linear-gradient(135deg,#0e6f86,#0b3a91)', dot: '#0e6f86',
    line: 'A job search site for iOS, Flutter, React Native, Android and Kotlin roles across a dozen regions and remote teams.',
    status: 'Next.js · runs locally',
    points: [
      'Covers the US, Canada, the UK, Europe, the Gulf, South and Southeast Asia, Australia, New Zealand, Korea, Japan and remote',
      'Pulls live listings from public feeds such as Himalayas, Jobicy and Remotive',
      'Results cached for 20 minutes to stay fast and polite to the sources'
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript'],
    links: []
  },
  {
    id: 'rewriting', name: 'Rewriting Studio', kind: 'web', label: 'Web', art: 'text',
    color: 'linear-gradient(135deg,#4a2177,#b0123f)', dot: '#7a1a6a',
    line: 'Rewrites text for clarity and flow while keeping its meaning, facts and numbers intact.',
    status: 'Next.js 16 · Claude API',
    points: [
      'Mini and Pro tiers; Pro adds a fact check and a repair pass',
      'Original and rewrite side by side, with a compare view that highlights changes word by word',
      'Warns when a rewrite drops a number, quotation, link, citation, list item or paragraph',
      'Model calls run only on the server behind a provider-neutral interface; keys never reach the browser'
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS 4', 'Claude API', 'Vitest'],
    links: []
  },
  {
    id: 'orbitsling', name: 'Orbit Sling', kind: 'web', label: 'Web game', art: 'orbit',
    color: 'linear-gradient(135deg,#0c122c,#1b2350 55%,#4a2a4a)', dot: '#c8503c',
    line: 'A gravity slingshot game with 20 levels: launch a probe, ride the planets, and burn limited fuel in slow motion to thread the mines.',
    status: 'HTML5 Canvas · 20 levels · zero external assets',
    points: [
      'Drag back to aim with a live preview, then steer in flight: thrusters slow time but fuel runs out fast',
      'New ideas arrive level by level: rock walls, repelling stars, black holes, moving planets, wormholes and mines that circle the gems',
      'Deterministic fixed-timestep physics, so the same aim always gives the same flight',
      'Every level was checked by simulating thousands of launches to confirm all three gems can be collected in one flight',
      'Plays with touch, mouse or keyboard, with stars and unlocked levels saved on the device'
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'Physics', 'Web Audio API'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/orbit-sling/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'frostglide', name: 'Frost Glide', kind: 'web', label: 'Web game', art: 'frost',
    color: 'linear-gradient(135deg,#17638a,#2b86b5 55%,#5fb4d3)', dot: '#2b86b5',
    line: 'An ice-sliding puzzle with 30 levels: a penguin that can\'t stop, blocks to shove into bridges, and cracked ice that only holds once.',
    status: 'HTML5 Canvas · 30 levels · zero external assets',
    points: [
      'Ice blocks slide when hit and fill water to make bridges; cracked ice melts behind you, so the order of moves matters',
      'Snow, currents and tunnels join in later sets of levels',
      'A breadth-first solver sets the par for every level and works out the hint from wherever you are',
      'Levels were generated and scored by the same solver, favouring boards that need their blocks to be finished',
      'Unlimited undo, swipe, tap and keyboard controls, and star ratings against par'
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'BFS solver', 'Web Audio API'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/frost-glide/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'neonbreaker', name: 'Neon Breaker', kind: 'web', label: 'Web game', art: 'breaker',
    color: 'linear-gradient(135deg,#170f2b,#3a2168 55%,#7a2a5e)', dot: '#ff5d8f',
    line: 'Breakout meets a survival roguelite: 20 levels of descending critters, upgrades that stack mid-fight, and four boss fights.',
    status: 'HTML5 Canvas · 20 levels · zero external assets',
    points: [
      'Collect shards to choose from 13 stacking upgrades, including chain lightning, turrets, orbiting sparks and extra balls',
      'Nine critter types with their own behaviour, from runners and healers to bombs that set off chains',
      'Kills charge Overdrive, which sends the balls straight through everything for a few seconds',
      'Rules live in a DOM-free engine, so a bot could play every level repeatedly to tune the difficulty',
      'A step-sequenced Web Audio soundtrack that adds layers as the combo grows'
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'Web Audio API', 'CSS'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/neon-breaker/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'colorswitch', name: 'Color Switch', kind: 'web', label: 'Web game', art: 'game',
    color: 'linear-gradient(135deg,#0f0f1a,#241748 52%,#0c3659)', dot: '#9d4edd',
    line: 'A neon single-screen arcade game: bounce through spinning rings, sliding bars and cross gates matching your orb\'s color.',
    status: 'HTML5 Canvas · vanilla ES modules · zero external assets',
    points: [
      'Four procedural obstacle patterns: rotating rings, opposite-spinning double concentric rings, sliding horizontal bars and off-center cross gates',
      'Angular, capsule and bounding-box collision detection with edge forgiveness so near-misses feel fair',
      'Color switcher pickups guaranteed to choose a color present on the upcoming gate, plus bonus center stars',
      'Smooth one-way vertical camera, particle shatter bursts, screen shake and procedural Web Audio sound effects with mute toggle',
      'Separate GitHub Pages project with localStorage high-score tracking and mobile-first portrait layout'
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'Web Audio API', 'CSS'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/color-switch/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'shadeodd', name: 'Shade Odd-One-Out', kind: 'web', label: 'Web game', art: 'shade',
    color: 'linear-gradient(135deg,#121218,#1d2e3a 55%,#143836)', dot: '#2ec4b6',
    line: 'A Kuku Kube-style HSL color-perception game: find the one subtly shifted tile as the grid scales from 2×2 to 8×8.',
    status: 'HTML5 · HSL color math · Web Audio · zero external assets',
    points: [
      'Classic 60-second mode with shrinking timer bar and −3s wrong-tap penalty, plus a Sudden Death one-mistake mode',
      'HSL shade generator with smooth lightness-delta decay from 18% down to 2.4% and safe clamping between 15% and 88%',
      'End-of-round reveal highlights the missed tile before showing Vision Rank (Mole to Robot Eye), accuracy and best streak',
      'Procedural marimba/sine Web Audio feedback with streak pitch scaling, final-5s ticks and a mute toggle',
      'Lives in the standalone Mini Arcade repo alongside Color Switch with localStorage best scores per mode'
    ],
    stack: ['JavaScript', 'CSS Grid', 'HSL Color', 'Web Audio API'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/shade-odd-one-out/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'ciphershift', name: 'Cipher Shift', kind: 'web', label: 'Web game', art: 'cipher',
    color: 'linear-gradient(135deg,#0b0f19,#14233d 55%,#0b3b34)', dot: '#10b981',
    line: 'A daily and Free Play 5-letter word puzzle across 18 categories where every tile shows alphabetical temperature (Cold to Exact) and ← / → shift clues.',
    status: 'HTML5 · 18 Categories · Daily seeded PRNG · Web Audio · zero external assets',
    points: [
      'Alphabetical distance grading (Cold 7+, Warm 3–6, Hot 1–2, Exact 0) paired with optional ← / → direction arrows and a live A–Z Column Radar',
      '18 searchable themed categories (Daily Mix, Animals, Food, Science, Tech, History and more) with independent per-category Daily puzzles and completion badges',
      'Unlimited Free Play mode with instant word dealing across any category, plus a 6-try Guided Tutorial walkthrough',
      'Built-in 2,300+ curated 5-letter English word bank with optional relaxed validation toggle',
      'Sequential 120ms staggered tile flips, procedural Web Audio feedback, local progress persistence and spoiler-free 🟦🟧🟥🟩 emoji sharing'
    ],
    stack: ['JavaScript', 'CSS', 'Seeded PRNG', 'Web Audio API'],
    links: [
      { text: 'Play game', href: 'https://kabindraa17.github.io/games/cipher-shift/' },
      { text: 'View on GitHub', href: 'https://github.com/kabindraa17/games' }
    ]
  },
  {
    id: 'nepse', name: 'nepse-data', kind: 'data', label: 'Data pipeline', art: 'chart',
    color: 'linear-gradient(135deg,#6a0f3a,#0b3a91)', dot: '#6a0f3a',
    line: 'Collects, validates and stores daily Nepal Stock Exchange prices and volume in PostgreSQL.',
    status: 'Python · PostgreSQL',
    points: [
      'Four clear stages: collectors fetch bytes, parsers type them, validators apply rules, the database upserts',
      'Sources evaluated before any collector was written',
      'Deliberately has no models or signals: analysis projects read the database as an upstream dependency',
      'Schema migrations with Alembic, local stack with Docker Compose, managed with uv'
    ],
    stack: ['Python', 'PostgreSQL', 'Alembic', 'Docker', 'uv'],
    links: []
  }
];
