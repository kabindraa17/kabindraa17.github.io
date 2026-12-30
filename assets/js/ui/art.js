// Small animated drawings for project cards, and the icon beside each one.
import { esc, range } from '../utils.js';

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
  store: '<path d="M4 7h16l-1.5 12a2 2 0 0 1-2 1.8h-9a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="15.5" cy="11.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="13.5" r=".8" fill="currentColor"/>',
  shade: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8" fill="currentColor"/>',
  cipher: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/>',
  orbit: '<circle cx="12" cy="12" r="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/>',
  frost: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
  breaker: '<rect x="3" y="4" width="8" height="4" rx="1"/><rect x="13" y="4" width="8" height="4" rx="1"/><path d="M7 20h10"/><circle cx="13" cy="13" r="1.8" fill="currentColor"/>'
};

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
  },
  game: () => `<div class="mini m-game">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <g class="g-ring">
          <path d="M50 12 A38 38 0 0 1 88 50" stroke="#00E5FF"/>
          <path d="M88 50 A38 38 0 0 1 50 88" stroke="#FF007F"/>
          <path d="M50 88 A38 38 0 0 1 12 50" stroke="#FFC400"/>
          <path d="M12 50 A38 38 0 0 1 50 12" stroke="#9D4EDD"/>
        </g>
        <circle class="g-orb" cx="50" cy="54" r="9"/>
      </svg>
    </div>`,
  shade: () => `<div class="mini m-shade">
      <div class="sg">${range(9).map(i => `<i class="${i === 4 ? 'odd' : ''}"></i>`).join('')}</div>
    </div>`,
  cipher: () => `<div class="mini m-cipher">
      <div class="crow">
        <i class="c0" style="--i:0">S</i>
        <i class="c1" style="--i:1">H</i>
        <i class="c2" style="--i:2">I</i>
        <i class="c3" style="--i:3">F</i>
        <i class="c3" style="--i:4">T</i>
      </div>
    </div>`,
  orbit: () => `<div class="mini m-orbit">
      <svg viewBox="0 0 200 80" aria-hidden="true">
        <path class="o-path" d="M22 70C24 18 78 0 112 14s44 44 66 44" pathLength="100"/>
        <circle cx="98" cy="50" r="17" fill="#e0704f"/>
        <path d="M46 24l5 6-5 6-5-6zM134 20l5 6-5 6-5-6z" fill="#ffd65c"/>
        <circle cx="180" cy="58" r="11" fill="none" stroke="#7df0c8" stroke-width="3" stroke-dasharray="6 4"/>
      </svg>
    </div>`,
  frost: () => `<div class="mini m-frost">
      <svg viewBox="0 0 200 80" aria-hidden="true">
        <path d="M4 62h192" stroke="rgba(255,255,255,.55)" stroke-width="4" stroke-linecap="round"/>
        <g class="f-pen">
          <path d="M18 40H4M16 50H-2" stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="46" cy="46" rx="22" ry="13" fill="#16233f"/><ellipse cx="49" cy="51" rx="17" ry="8" fill="#fff"/>
          <circle cx="66" cy="39" r="11" fill="#16233f"/><circle cx="69" cy="37" r="4" fill="#fff"/><circle cx="70" cy="37" r="2" fill="#16233f"/>
          <path d="M76 38l11 4-11 4z" fill="#ff9a2e"/>
        </g>
        <g fill="#ff8a4c"><ellipse cx="172" cy="46" rx="10" ry="6"/><path d="M179 46l9-6v12z"/></g>
      </svg>
    </div>`,
  breaker: () => `<div class="mini m-breaker">
      <svg viewBox="0 0 200 80" aria-hidden="true">
        ${['#ff5d8f', '#ff8a5c', '#ffc94d'].map((c, r) => range(5).filter(i => r < 2 || i !== 2).map(i =>
          `<rect x="${31 + i * 28}" y="${2 + r * 12}" width="25" height="9" rx="3" fill="${c}"/>`).join('')).join('')}
        <circle class="b-ball" cx="100" cy="38" r="4.5" fill="#fff4d6"/>
        <rect x="78" y="71" width="44" height="7" rx="3.5" fill="#fff"/>
      </svg>
    </div>`
};

// The coloured top of a card. live: animate without hover (used in the dialog).
export const tile = (p, live = false) =>
  `<div class="tile${live ? ' live' : ''}" style="--c:${p.color}" aria-hidden="true">
    ${MINI[p.art]()}
    <svg class="ic" viewBox="0 0 24 24">${ICONS[p.art]}</svg>
    <span class="kind">${esc(p.label)}</span>
  </div>`;
