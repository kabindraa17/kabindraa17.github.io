{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Content. Edit these lists to change the site. ----------

  const PROJECTS = [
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

  const SKILLS = [
    { group: 'iOS and Apple', icon: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>', items: [
      ['Swift and SwiftUI', ['exp', 'history', 'platzi', 'maccare', 'cache']],
      ['UIKit', ['exp']],
      ['Combine', ['exp', 'history']],
      ['Core Data and SwiftData', ['history', 'cache']],
      ['AVFoundation video', ['exp']],
      ['Clean Architecture and MVVM-C', ['history', 'platzi']]
    ]},
    { group: 'Flutter', icon: '<path d="M14 3L5 12l3 3L20 3z"/><path d="M14 12l-6 6 3 3h6l-6-6"/>', items: [
      ['Flutter and Dart', ['vocalume', 'orderup']],
      ['Riverpod and go_router', ['vocalume', 'orderup']],
      ['Background audio', ['vocalume']],
      ['Drift and on-device storage', ['vocalume']],
      ['Freezed and code generation', ['orderup']]
    ]},
    { group: 'Web', icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>', items: [
      ['Next.js and React', ['waypoint', 'rewriting']],
      ['TypeScript', ['waypoint', 'rewriting']],
      ['Tailwind CSS', ['rewriting']],
      ['Vitest', ['rewriting']]
    ]},
    { group: 'Backend and AI', icon: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', items: [
      ['REST clients: Moya, Dio, OpenAPI', ['exp', 'vocalume', 'orderup']],
      ['Push, deep links and Sentry', ['exp', 'orderup']],
      ['Supabase', ['vocalume']],
      ['Python, PostgreSQL and Alembic', ['nepse']],
      ['AI APIs: OpenAI, Claude, Groq', ['exp', 'rewriting', 'vocalume']]
    ]}
  ];

  const TOOLS = ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'Core Data', 'Flutter', 'Dart', 'Riverpod', 'Supabase', 'Next.js', 'React', 'TypeScript', 'Python', 'PostgreSQL', 'Sentry', 'Claude API'];

  const ROLES = ['iPhone and iPad apps', 'Flutter apps', 'macOS utilities', 'Next.js web apps', 'Python data pipelines'];

  // ---------- Small drawings for each project card ----------

  const ICONS = {
    audio: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 15h3v6H5a1 1 0 0 1-1-1zM20 15h-3v6h2a1 1 0 0 0 1-1z"/>',
    tables: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    disk: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    map: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    text: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    chart: '<path d="M4 4v16h16"/><path d="M8 15l3-4 3 2 5-6"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
    day: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    store: '<path d="M4 7h16l-1.5 12a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'
  };

  const range = n => Array.from({ length: n }, (_, i) => i);

  const today = new Date();
  const MINI = {
    video: () => `<div class="mini m-vid">${range(3).map(i =>
      `<i class="${i === 1 ? 'main' : ''}">${i === 1 ? '<svg viewBox="0 0 24 24"><path d="M9 7v10l8-5z"/></svg><b></b>' : ''}</i>`).join('')}</div>`,
    day: () => `<div class="mini m-day"><i></i><i></i><div class="page"><small>${today.toLocaleString('en', { month: 'short' })}</small><b>${today.getDate()}</b><span></span><span></span></div></div>`,
    store: () => `<div class="mini m-shop">${range(4).map(i => `<i style="--i:${i}"><em></em><span></span><span></span></i>`).join('')}<b class="bag">1</b></div>`,
    clip: () => `<div class="mini m-clip"><div class="rows">${['', 'pin', '', 'img', '', '', 'pin', ''].map(c => `<i class="${c}"></i>`).join('')}</div></div>`,
    audio: () => `<div class="mini m-eq">${range(20).map(i =>
      `<i style="--i:${i};--h:${(0.3 + 0.6 * Math.abs(Math.sin(i * 0.9))).toFixed(2)}"></i>`).join('')}</div>`,
    tables: () => `<div class="mini m-tab">${range(10).map(i => `<i style="--i:${(i * 3) % 7}"></i>`).join('')}</div>`,
    disk: () => `<div class="mini m-disk">
        <div class="barx"><span class="a"></span><span class="b"></span><span class="c"></span><span class="j"></span></div>
        <div class="lbl"><span>Apps, documents, photos</span><span>Junk</span></div>
      </div>`,
    map: () => {
      const land = [[42, 32, 38, 24], [104, 40, 28, 30], [160, 30, 34, 22], [156, 66, 20, 12]];
      let dots = '';
      for (let x = 4; x < 200; x += 7) for (let y = 4; y < 80; y += 7) {
        if (land.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1)) dots += `<circle cx="${x}" cy="${y}" r="2.2"/>`;
      }
      const pins = [[40, 28], [100, 40], [158, 25], [150, 62]];
      return `<div class="mini m-map"><svg viewBox="0 0 200 80" preserveAspectRatio="xMidYMid meet"><g class="dots">${dots}</g>${pins.map(([x, y], i) =>
        `<circle class="ring" cx="${x}" cy="${y}" r="5" style="animation-delay:${i * -0.5}s"/><circle class="pin" cx="${x}" cy="${y}" r="3.2"/>`).join('')}</svg></div>`;
    },
    text: () => `<div class="mini m-txt"><i style="width:94%"></i><i class="old" style="width:72%"></i><i class="new" style="width:86%"></i><i style="width:64%"></i><i style="width:80%"></i></div>`,
    chart: () => {
      const v = [30, 36, 33, 41, 38, 46, 43, 52, 48, 57, 54, 63];
      const w = 200 / v.length;
      const y = n => 76 - (n - 24) * 1.7;
      let out = '';
      v.forEach((c, i) => {
        const o = i ? v[i - 1] : c - 4;
        const x = i * w + w / 2;
        const top = Math.max(o, c), bot = Math.min(o, c);
        out += `<line class="wick" x1="${x}" x2="${x}" y1="${y(top + 3)}" y2="${y(bot - 3)}"/>`;
        out += `<rect class="${c >= o ? 'cu' : 'cd'}" x="${x - w * 0.28}" y="${y(top)}" width="${w * 0.56}" height="${Math.max(3, (top - bot) * 1.7)}" rx="1.5"/>`;
      });
      const line = v.map((c, i) => `${i * w + w / 2},${y(c) - 10}`).join(' ');
      return `<div class="mini m-chart"><svg viewBox="0 0 200 80" preserveAspectRatio="none">${out}<polyline class="trend" points="${line}"/></svg></div>`;
    }
  };

  const tile = (p, live = false) =>
    `<div class="tile${live ? ' live' : ''}" style="--c:${p.color}" aria-hidden="true">
      ${MINI[p.art]()}
      <svg class="ic" viewBox="0 0 24 24">${ICONS[p.art]}</svg>
      <span class="kind">${esc(p.label)}</span>
    </div>`;

  // ---------- Project cards and filters ----------

  const grid = $('grid');
  grid.innerHTML = PROJECTS.map(p => `
    <article class="card rv" data-kind="${p.kind}" data-id="${p.id}">
      <div class="glare"></div>
      ${tile(p)}
      <div class="card-body">
        <h3><button type="button" data-id="${p.id}" aria-haspopup="dialog">${esc(p.name)}</button></h3>
        <p>${esc(p.line)}</p>
        <ul class="tags">${p.stack.slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <span class="more" aria-hidden="true">View details <i>→</i></span>
      </div>
    </article>`).join('');
  const cards = [...grid.querySelectorAll('.card')];
  cards.forEach((c, i) => c.style.setProperty('--i', i % 3));

  const count = $('count');
  const chips = [...document.querySelectorAll('.chip[data-f]')];
  const skillChip = $('skill-chip');
  let visible = PROJECTS.map(p => p.id);

  const show = ids => {
    visible = ids;
    let n = 0;
    cards.forEach(c => {
      const on = ids.includes(c.dataset.id);
      c.hidden = !on;
      c.classList.remove('enter');
      if (on) {
        c.classList.add('in');
        c.style.setProperty('--n', n++);
        void c.offsetWidth;
        if (!reduce) c.classList.add('enter');
      }
    });
    count.textContent = `${n} ${n === 1 ? 'project' : 'projects'}`;
  };

  const byKind = f => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === f)));
    skillChip.hidden = true;
    show(PROJECTS.filter(p => f === 'all' || p.kind === f).map(p => p.id));
  };

  const bySkill = (name, ids) => {
    chips.forEach(c => c.setAttribute('aria-pressed', 'false'));
    skillChip.hidden = false;
    skillChip.textContent = `${name} ×`;
    skillChip.setAttribute('aria-label', `Showing projects using ${name}. Clear filter`);
    show(ids);
  };

  chips.forEach(c => c.addEventListener('click', () => byKind(c.dataset.f)));
  skillChip.addEventListener('click', () => { byKind('all'); chips[0].focus(); });
  visible = PROJECTS.map(p => p.id);
  count.textContent = `${PROJECTS.length} projects`;

  // Card tilt and glare follow the pointer
  if (finePointer && !reduce) {
    cards.forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add('tilting');
        c.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
        c.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
        c.style.setProperty('--gx', `${x * 100}%`);
        c.style.setProperty('--gy', `${y * 100}%`);
      });
      c.addEventListener('pointerleave', () => {
        c.classList.remove('tilting');
        c.style.setProperty('--rx', '0deg');
        c.style.setProperty('--ry', '0deg');
      });
    });
  }

  // ---------- Project dialog with previous and next ----------

  const dlg = $('detail');
  const body = $('d-body');
  const pos = $('d-pos');
  let current = null, opener = null;

  const render = (id, dir = 0) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    current = id;
    body.innerHTML = `
      ${tile(p, true)}
      <div class="inner">
        <h3 id="d-name">${esc(p.name)}</h3>
        <p class="status">${esc(p.status)}</p>
        <p>${esc(p.line)}</p>
        <h4>Highlights</h4>
        <ul class="points">${p.points.map((t, i) => `<li style="--i:${i}">${esc(t)}</li>`).join('')}</ul>
        <h4>Built with</h4>
        <ul class="tags">${p.stack.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        ${p.links.length ? `<div class="links">${p.links.map(l => `<a class="btn solid" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.text)} <span class="arr" aria-hidden="true">↗</span></a>`).join('')}</div>` : ''}
      </div>`;
    const list = visible.length ? visible : PROJECTS.map(x => x.id);
    pos.textContent = `${list.indexOf(id) + 1} of ${list.length}`;
    body.style.setProperty('--dx', `${dir * 30}px`);
    body.classList.remove('swap');
    void body.offsetWidth;
    if (dir) body.classList.add('swap');
  };

  const step = d => {
    const list = visible.length ? visible : PROJECTS.map(x => x.id);
    const i = (list.indexOf(current) + d + list.length) % list.length;
    render(list[i], d);
  };

  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (!card) return;
    opener = card.querySelector('button[data-id]');
    render(card.dataset.id);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
  });
  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => opener?.focus());

  // ---------- Skills: click one to filter the projects ----------

  const ENTRIES = { exp: { name: 'iOS experience', dot: '#ff7a59' } };
  const nameOf = id => PROJECTS.find(p => p.id === id) || ENTRIES[id];
  $('skill-list').innerHTML = SKILLS.map((g, gi) => `
    <div class="group rv" style="--i:${gi}">
      <h3><svg viewBox="0 0 24 24" aria-hidden="true">${g.icon}</svg>${esc(g.group)}</h3>
      ${g.items.map(([n, ids], ii) => `
        <button class="sk" type="button" data-g="${gi}" data-k="${ii}">
          <b>${esc(n)}</b>
          <span class="uses">${ids.map(id => `<span style="--c:${nameOf(id).dot}">${esc(nameOf(id).name)}</span>`).join('')}</span>
        </button>`).join('')}
    </div>`).join('');

  $('skill-list').addEventListener('click', e => {
    const b = e.target.closest('.sk');
    if (!b) return;
    const [n, ids] = SKILLS[b.dataset.g].items[b.dataset.k];
    const projects = ids.filter(id => PROJECTS.some(p => p.id === id));
    if (!projects.length) {
      // Used only in client work: show the experience section instead.
      const exp = $('experience');
      exp.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      exp.classList.remove('flash');
      void exp.offsetWidth;
      exp.classList.add('flash');
      return;
    }
    bySkill(n, projects);
    $('work').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  // ---------- Tool ticker ----------

  const dots = ['#d1123a', '#2457c5', '#0e6f86', '#ff5a73'];
  const items = TOOLS.map((t, i) => `<li style="--c:${dots[i % dots.length]}">${esc(t)}</li>`).join('');
  $('track').innerHTML = items + (reduce ? '' : items.replace(/<li /g, '<li aria-hidden="true" '));

  // ---------- Stars ----------

  const sprinkle = (el, n, maxY) => {
    if (!el) return;
    el.innerHTML = range(n).map(() => {
      const s = (Math.random() * 2 + 1).toFixed(1);
      return `<i style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * maxY).toFixed(2)}%;--s:${s}px;--t:${(Math.random() * 3 + 2).toFixed(1)}s;--dl:${(Math.random() * -5).toFixed(1)}s"></i>`;
    }).join('');
  };
  sprinkle($('stars'), 70, 70);
  sprinkle($('stars2'), 40, 90);

  // ---------- Typing roles ----------

  const rot = $('rot');
  let ri = 0;
  if (reduce) {
    setInterval(() => { ri = (ri + 1) % ROLES.length; rot.textContent = ROLES[ri]; }, 2800);
  } else {
    const type = (word, i = 0) => {
      rot.textContent = word.slice(0, i);
      if (i < word.length) setTimeout(() => type(word, i + 1), 55);
      else setTimeout(() => erase(word, word.length), 1900);
    };
    const erase = (word, i) => {
      rot.textContent = word.slice(0, i);
      if (i > 0) setTimeout(() => erase(word, i - 1), 28);
      else { ri = (ri + 1) % ROLES.length; setTimeout(() => type(ROLES[ri]), 250); }
    };
    setTimeout(() => erase(ROLES[0], ROLES[0].length), 2600);
  }

  // ---------- Demo player in the hero phone ----------

  const phone = document.querySelector('.phone');
  const play = $('play');
  const seek = $('seek');
  const tNow = $('t-now'), tLeft = $('t-left');
  const total = 2572;
  let cur = 1122, playing = !reduce;
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const paint = () => {
    seek.style.setProperty('--p', `${(cur / total) * 100}%`);
    tNow.textContent = fmt(cur);
    tLeft.textContent = `-${fmt(total - cur)}`;
  };
  const setPlaying = on => {
    playing = on;
    phone.classList.toggle('paused', !on);
    play.setAttribute('aria-pressed', String(on));
    play.setAttribute('aria-label', on ? 'Pause the demo player' : 'Play the demo player');
  };
  play.addEventListener('click', () => setPlaying(!playing));
  setPlaying(playing);
  paint();
  setInterval(() => {
    if (!playing || document.hidden) return;
    cur = cur >= total ? 0 : cur + 1;
    paint();
  }, 1000);

  // ---------- Live tables on the hero tablet ----------

  const tables = [...$('tables').children];
  const cycle = ['', 's', 'o', 'r'];
  if (!reduce) {
    setInterval(() => {
      if (document.hidden) return;
      const t = tables[Math.floor(Math.random() * tables.length)];
      const now = cycle.find(c => c && t.classList.contains(c)) || '';
      const next = cycle[(cycle.indexOf(now) + 1) % cycle.length];
      t.className = next;
      t.classList.add('bump');
      setTimeout(() => t.classList.remove('bump'), 450);
    }, 1400);
  }

  // ---------- Hero parallax: pointer moves the devices, scroll moves the hills ----------

  const art = $('art');
  const hero = $('home');
  if (finePointer && !reduce) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      art.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2);
      art.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    hero.addEventListener('pointerleave', () => {
      art.style.setProperty('--mx', 0);
      art.style.setProperty('--my', 0);
    });
  }

  const hills = [...document.querySelectorAll('.hills svg[data-depth]')];
  const prog = $('prog');
  const totop = $('totop');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    totop.classList.toggle('show', y > 700);
    if (!reduce && y < innerHeight * 1.2) hills.forEach(h => { h.style.transform = `translateY(${y * h.dataset.depth}px)`; });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // ---------- Navigation: mobile menu, active section, sliding pill ----------

  const menu = $('menu');
  const nav = $('nav');
  const pill = $('pill');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  const links = [...nav.querySelectorAll('a')];
  const movePill = a => {
    if (!a || a.classList.contains('cta')) { pill.style.opacity = 0; return; }
    pill.style.left = `${a.offsetLeft}px`;
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.opacity = 1;
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      let active = null;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + en.target.id;
        a.classList.toggle('on', on);
        if (on) active = a;
      });
      movePill(active);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['home', 'experience', 'work', 'skills', 'about', 'contact'].forEach(id => { const el = $(id); if (el) spy.observe(el); });
  addEventListener('resize', () => movePill(nav.querySelector('a.on')));

  // ---------- Reveal on scroll ----------

  const rvs = [...document.querySelectorAll('.rv')];
  if (reduce || !('IntersectionObserver' in window)) {
    rvs.forEach(el => el.classList.add('in'));
  } else {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rvs.forEach(el => reveal.observe(el));
  }

  // ---------- Copy email ----------

  const toast = $('toast');
  let toastTimer;
  const say = msg => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  const copy = $('copy');
  copy.addEventListener('click', async () => {
    const addr = $('email').textContent.trim();
    try {
      await navigator.clipboard.writeText(addr);
      copy.classList.add('done');
      setTimeout(() => copy.classList.remove('done'), 2000);
      say('Email copied. Paste it into your mail app.');
    } catch {
      say(`Copy was blocked here. The address is ${addr}`);
    }
  });

  // ---------- Contact form: sends to my inbox through FormSubmit ----------

  const MAIL = 'kabindra.2k15@gmail.com';
  const ENDPOINT = `https://formsubmit.co/ajax/${MAIL}`;
  const form = $('cform');
  const fields = { name: $('f-name'), email: $('f-email'), message: $('f-msg') };
  const send = $('send');
  const fstat = $('fstat');
  const DRAFT = 'kk-contact-draft';

  // Keep an unsent draft in this browser so a reload doesn't lose it.
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT) || '{}');
    Object.keys(fields).forEach(k => { if (d[k]) fields[k].value = d[k]; });
  } catch {}
  form.addEventListener('input', e => {
    const f = e.target.closest('.field');
    if (f) f.classList.remove('bad');
    e.target.removeAttribute('aria-invalid');
    try { localStorage.setItem(DRAFT, JSON.stringify(Object.fromEntries(Object.entries(fields).map(([k, el]) => [k, el.value])))); } catch {}
  });

  const fail = (el, msg) => {
    const f = el.closest('.field');
    f.classList.add('bad');
    f.querySelector('.err').textContent = msg;
    el.setAttribute('aria-invalid', 'true');
    return false;
  };
  const check = () => {
    let ok = true;
    const v = k => fields[k].value.trim();
    if (!v('name')) ok = fail(fields.name, 'Please add your name.');
    if (!v('email')) ok = fail(fields.email, 'Please add your email so I can reply.');
    else if (!fields.email.checkValidity()) ok = fail(fields.email, 'That email address doesn’t look right.');
    if (v('message').length < 10) ok = fail(fields.message, 'A few more words, please (10 characters or more).');
    return ok;
  };

  const mailto = () => {
    const subject = `Portfolio message from ${fields.name.value.trim() || 'a visitor'}`;
    const body = `${fields.message.value.trim()}\n\n${fields.name.value.trim()}\n${fields.email.value.trim()}`;
    return `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const status = (kind, text, withLink, linkText = 'Open it in your mail app instead') => {
    fstat.className = `fstat ${kind}`;
    fstat.textContent = text;
    if (withLink) {
      const a = document.createElement('a');
      a.href = mailto();
      a.textContent = linkText;
      fstat.append(' ', a, ` or write to ${MAIL}.`);
    }
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    fstat.className = 'fstat';
    fstat.textContent = '';
    if (!check()) {
      form.querySelector('[aria-invalid=true]')?.focus();
      return;
    }
    if ($('f-hp').value) return; // a bot filled the hidden field
    send.classList.add('busy');
    send.disabled = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.value.trim(),
          email: fields.email.value.trim(),
          message: fields.message.value.trim(),
          _subject: `Portfolio message from ${fields.name.value.trim()}`,
          _template: 'table',
          _captcha: 'false'
        }),
        signal: ctrl.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${res.status}`);
      const who = fields.name.value.trim().split(' ')[0];
      form.reset();
      try { localStorage.removeItem(DRAFT); } catch {}
      send.classList.add('sent');
      setTimeout(() => send.classList.remove('sent'), 2600);
      status('ok', `Thanks, ${who}. Your message is on its way, and I’ll reply by email.`);
      say('Message sent');
    } catch (err) {
      if (err.name === 'AbortError') {
        // Slow replies from the mail service often still deliver, so don't call it a failure.
        status('no', 'Sending is taking longer than usual, so your message may still arrive. To be safe,', true, 'send it from your mail app');
      } else {
        status('no', 'The message couldn’t be sent from here.', true);
      }
    } finally {
      clearTimeout(timer);
      send.classList.remove('busy');
      send.disabled = false;
    }
  });

  $('year').textContent = new Date().getFullYear();

  // Markdown export hands over every project, whatever the filter.
  addEventListener('claude:export', e => e.detail.setRows('#grid', PROJECTS.map(p => ({
    Project: p.name, Platform: p.label, Summary: p.line, Status: p.status,
    Highlights: p.points.join('; '), Stack: p.stack.join(', '),
    Links: p.links.map(l => l.href).join(' ')
  }))));
}
