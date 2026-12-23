/* Tuğla spor otomobil. n: takılan tuğla, boyali: boyanan, krom: kalıcı; k: hikâye kararları (motor, jant, lastik, logo, sponsor) */
const ARABA = (() => {
  const G = 24, H = 16, TABAN = 240, USTU = [[94, 170], [108, 154], [146, 147], [188, 118], [240, 98], [300, 89], [360, 86], [412, 94], [452, 112], [492, 143], [560, 148], [640, 157], [690, 170], [718, 194], [727, 214]];
  const GOVDE = 'M100 240L93 198Q90 168 108 154L130 144L146 147Q212 98 300 89Q372 82 412 94Q452 108 492 143L640 157Q704 165 719 196L727 214Q729 232 716 240L656 240A56 56 0 0 0 544 240L271 240A56 56 0 0 0 159 240Z';
  const ust = x => { for (let i = 1; i < USTU.length; i++) if (x <= USTU[i][0]) { const [a, b] = USTU[i - 1], [c, d] = USTU[i]; return b + (d - b) * (x - a) / (c - a); } return 240; };
  const bos = (x, y) => [215, 600].some(c => (x - c) ** 2 + (y - 240) ** 2 < 50 ** 2);
  const T = [];
  for (let r = 0; TABAN - r * H > 84; r++) for (let x = 90 - (r % 2) * G; x < 730; x += 2 * G) {
    const y = TABAN - (r + 1) * H, m = [x + 6, x + 24, x + 42].filter(p => p > 95 && p < 725);
    if (m.some(p => y + H > ust(p) + 2 && !bos(p, y + 3))) T.push([x, y]);
  }
  const renk = y => y >= 224 ? '#2a2e32' : y === 192 ? '#eceeec' : '#c9281d';
  const SIMSEK = 'M4 -15L-9 3H-1L-4 15L9 -3H1Z';
  const logo = i => i == null ? '' : `<g transform="translate(412 180)" fill="#ffc629" stroke="#15181a" stroke-width="1.500"><circle r="21" fill="#15181a"/>${[[`<path d="${SIMSEK}"/>`], [`<path d="${SIMSEK}" transform="translate(-8 0) scale(.72)"/>`, `<path d="${SIMSEK}" transform="translate(8 0) scale(-.72 .72)"/>`], [0, 120, 240].map(a => `<path d="${SIMSEK}" transform="rotate(${a}) translate(0 -11) scale(.5)"/>`)][i].join('')}</g>`;
  const teker = (cx, k) => {
    const dis = k.lastik === 1 ? Array.from({ length: 24 }, (_, i) => `<path d="M-4 -47h8v7h-8z" transform="rotate(${i * 15})"/>`).join('') : '';
    const jant = k.jant === 1 ? `<circle r="28" fill="#565e65"/><circle r="28" fill="none" stroke="#8b949b" stroke-width="3"/>${Array.from({ length: 8 }, (_, i) => `<circle cy="-18" r="4.500" fill="#15181a" transform="rotate(${i * 45})"/>`).join('')}`
      : `<circle r="28" fill="#15181a"/><circle r="28" fill="none" stroke="#c9d0d4" stroke-width="4"/>${k.jant === 0 ? Array.from({ length: 5 }, (_, i) => `<path d="M-3 0L-6 -27H6L3 0z" fill="#d5dbde" transform="rotate(${i * 72})"/>`).join('') : [0, 60, 120].map(a => `<path d="M-27 0H27" stroke="#7b848b" stroke-width="7" transform="rotate(${a})"/>`).join('')}`;
    return `<g transform="translate(${cx} 238)"><g fill="#0c0d0e">${dis}<circle r="43"/></g><circle r="36" fill="none" stroke="#33383c" stroke-width="2"/>${jant}<circle r="7" fill="#c9281d"/></g>`;
  };
  /* 2. sezon arka planı: rota kararına göre deniz ya da dağ */
  const YOL = r => `<path d="M0 0H800V256H0z" fill="var(--gok)"/>${r === 0 ? '<path d="M0 128H800V256H0z" fill="var(--deniz)"/><path d="M40 152h120M250 172h150M520 148h180M610 190h120" stroke="#fff" stroke-width="3" opacity=".3"/><circle cx="640" cy="84" r="30" fill="#ffc629"/>' : '<path d="M0 210L120 92L210 168L330 48L470 180L590 76L720 176L800 120V256H0z" fill="var(--dag)"/><path d="M330 48L292 88L322 80L344 96L368 88zM590 76L560 104L586 98L604 110L626 106z" fill="#eceeec"/>'}
<path d="M0 214Q200 190 420 212T800 206V256H0z" fill="var(--kir)"/><path d="M0 250H800V300H0z" fill="#26292c"/><path d="M0 252H800" stroke="#eceeec" stroke-width="3"/><path d="M0 293H800" stroke="#ffc629" stroke-width="4" stroke-dasharray="46 34"/>`;
  const ciz = ({ n, boyali, krom, k = {}, ad, yol }) => {
    const parca = T.map(([x, y], i) => {
      if (i >= n) return `<rect x="${x + 1}" y="${y + 1}" width="${2 * G - 3}" height="${H - 3}" fill="none" stroke="var(--hayalet)"/>`;
      const r = i < boyali ? renk(y) : 'var(--astar)';
      return `<path d="M${x} ${y}h${2 * G}v${H}h${-2 * G}z" fill="${r}"/><path d="M${x} ${y}h${2 * G}v${H}h${-2 * G}z" opacity=".42"/><g fill="${r}"><path d="M${x + 6} ${y - 3}h12v3h-12zM${x + 30} ${y - 3}h12v3h-12z"/><rect x="${x}" y="${y}" width="${2 * G - 1}" height="${H - 1}"/><path d="M${x} ${y}h${2 * G - 1}v2h${1 - 2 * G}z" fill="#fff" opacity="${i < krom ? .85 : .16}"/><path d="M${x} ${y + H - 3}h${2 * G - 1}v2h${1 - 2 * G}z" fill="#000" opacity=".25"/></g>`;
    }).join('');
    const tam = n >= T.length, var2 = f => n / T.length >= f, motor = k.motor, cam = var2(.86);
    return `<svg class="garaj" viewBox="0 0 800 300" role="img" aria-label="${ad}">
<defs><clipPath id="govde"><path d="${GOVDE}"/></clipPath></defs>
${yol ? YOL(k.rota) : `<path d="M0 0H800V256H0z" fill="var(--duvar)"/><path d="M0 48H800M0 104H800M0 160H800M0 216H800" stroke="var(--derz)" stroke-width="2"/>
<path d="M250 0h300l60 256H190z" fill="var(--isik)"/><path d="M296 12h208v8H296z" fill="var(--lamba)"/>
<path d="M0 256H800V300H0z" fill="var(--beton)"/>
<g transform="translate(72 50) rotate(5)"><path d="M-4 -26h8v84h-8z" fill="#6d4526"/><path d="M-9 -44h18l-3 20h-12z" fill="#0c0d0e"/><path d="M0 48L-34 124L-15 129L0 92L15 129L34 124z" fill="#c9281d" stroke="#0c0d0e" stroke-width="3"/><path d="M-1.500 -30v112M1.500 -30v112" stroke="#d5dbde" stroke-width=".8"/></g>
<g transform="translate(716 34)" fill="none" stroke="var(--alet)" stroke-width="5" stroke-linecap="round"><circle r="20" cy="40"/><circle r="20" cx="58" cy="40"/><path d="M0 40L18 12H46L26 40zM18 12L26 40M58 40L44 4h10M12 6h12"/></g>`}
${yol && k.yuk === 1 ? '<path d="M58 214h44" stroke="#0c0d0e" stroke-width="6"/><path d="M-14 142H74V232H-14z" fill="#5b646b" stroke="#0c0d0e" stroke-width="3"/><path d="M-14 166H74M-14 208H74" stroke="#0c0d0e" stroke-width="1.500" opacity=".6"/><circle cx="30" cy="246" r="28" fill="#0c0d0e"/><circle cx="30" cy="246" r="14" fill="#8b949b"/>' : ''}
${yol && k.yuk === 0 ? '<path d="M262 90V76M392 88V76M250 76H404" stroke="#0c0d0e" stroke-width="5" fill="none"/><path d="M256 44h62v30h-62z" fill="#6d4526" stroke="#0c0d0e" stroke-width="3"/><ellipse cx="358" cy="56" rx="36" ry="17" fill="#1c63c4" stroke="#0c0d0e" stroke-width="3"/><path d="M286 44v30M340 41v31M376 41v31" stroke="#ffc629" stroke-width="3"/>' : ''}
${yol && k.ruzgar === 0 ? '<path d="M410 95L432 101L416 68L404 66z" fill="#15181a" stroke="#8b949b" stroke-width="1.500"/>' : ''}
<ellipse cx="410" cy="284" rx="330" ry="9" fill="#000" opacity=".35"/>
<g clip-path="url(#govde)">${parca}</g>
<path d="${GOVDE}" fill="none" stroke="${tam ? '#0c0d0e' : 'var(--hayalet)'}" stroke-width="3" ${tam ? '' : 'stroke-dasharray="7 6"'}/>
${cam ? `<path d="M190 141Q240 107 306 102L334 100V143z" fill="#1d3440"/><path d="M344 100Q382 96 404 105Q434 119 462 144H344z" fill="#1d3440"/><path d="M300 103l34 -3v12L250 143h-22zM404 105l14 8l-44 31h-24z" fill="#9fd0e6" opacity=".28"/>` : ''}
${var2(.6) ? `<path d="M340 146V232M476 148Q486 190 470 232" fill="none" stroke="#0c0d0e" stroke-width="2" opacity=".65"/><path d="M350 166h20v4h-20z" fill="#0c0d0e"/>` : ''}
${var2(.5) ? '<path d="M690 178l26 14l4 12l-34 -8z" fill="#fff4c2" stroke="#0c0d0e" stroke-width="2"/><path d="M95 172h14v18h-15z" fill="#ff5436" stroke="#0c0d0e" stroke-width="2"/>' : ''}
${motor === 0 ? '<path d="M290 236h210v9H290z" fill="#aeb7bd"/><path d="M290 238h210v2H290z" fill="#fff" opacity=".6"/><path d="M548 147l12 -12h62l16 20z" fill="#c9281d" stroke="#0c0d0e" stroke-width="2"/>' : motor === 1 ? '<path d="M96 118h70l-6 8H92z" fill="#15181a"/><path d="M112 126v26M146 126v20" stroke="#15181a" stroke-width="5"/><path d="M700 212h24v14h-22z" fill="#0c0d0e"/><path d="M702 216h20M702 221h21" stroke="#8b949b" stroke-width="1.500"/>' : motor === 2 ? '<path d="M284 228H532v5H284z" fill="#4aa8ff"/><circle cx="650" cy="180" r="10" fill="#15181a" stroke="#4aa8ff" stroke-width="2.500"/><path d="M651 173l-5 8h4l-1 6l5 -8h-4z" fill="#4aa8ff"/>' : ''}
${var2(.5) ? logo(k.logo) : ''}
${!var2(.5) ? '' : k.sponsor === 0 ? '<path d="M224 156h104v26H224z" fill="#8fd400"/><text x="276" y="175" font-size="18" font-weight="800" text-anchor="middle" fill="#15181a" style="font-family:\'Barlow Condensed\',Impact,sans-serif">KIVILCIM</text>' : k.sponsor === 1 ? '<circle cx="300" cy="170" r="12" fill="#eceeec"/><g fill="none" stroke="#15181a" stroke-width="1.500"><circle cx="295" cy="173" r="4"/><circle cx="305" cy="173" r="4"/><path d="M295 173l4 -7h4l2 7"/></g>' : ''}
${teker(215, k)}${teker(600, k)}</svg>`;
  };
  return { ciz, N: T.length };
})();
