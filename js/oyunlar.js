/* Simülasyonlar. Çoğu "kaydırıcı → çizim" kalıbında: panel(el, kaydırıcılar, çiz)
   çiz(değerler, durum) → { svg, yazi, tamam } */
const OYUN = {};
{
  const svg = (w, h, ic, ad) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad || 'çizim'}">${ic}</svg>`;
  const yaz = (x, y, s, ek = '') => `<text x="${x}" y="${y}" ${ek}>${s}</text>`;
  const say = n => String(Math.round(n * 100) / 100).replace('.', ',').replace('-', '−');
  const bitti = (el, durum) => {
    if (durum.bitti) return; durum.bitti = true;
    const r = el.querySelector('.hedef'); r.textContent = 'Hedef tamam, eline sağlık!'; r.classList.add('ok'); Ses.dogru();
  };
  const panel = (el, ks, ciz) => {
    const durum = {}, v = {};
    el.innerHTML = `<div class="cizim"></div><p class="deger" aria-live="polite"></p><div class="kaydir">${ks.map(k =>
      `<label for="k-${k[0]}">${k[1]}<input type="range" id="k-${k[0]}" min="${k[2]}" max="${k[3]}" step="${k[4]}" value="${k[5]}"></label>`).join('')}</div><p class="hedef"></p>`;
    const guncelle = (ilk) => {
      ks.forEach(k => { const g = el.querySelector('#k-' + k[0]); v[k[0]] = +g.value; if (k[6]) g.setAttribute('aria-valuetext', k[6][v[k[0]]]); });
      const s = ciz(v, durum);
      el.querySelector('.cizim').innerHTML = s.svg; el.querySelector('.deger').innerHTML = s.yazi;
      if (s.tamam && ilk !== true) bitti(el, durum);
    };
    el.addEventListener('input', guncelle); guncelle(true);
  };
  /* koordinat düzlemi: x −6..6, y −4..6 */
  const X = x => 160 + x * 25, Y = y => 156 - y * 25;
  const duzlem = () => {
    let s = '';
    for (let i = -6; i <= 6; i++) s += `<path class="izgara" d="M${X(i)} 6V256"/>`;
    for (let i = -4; i <= 6; i++) s += `<path class="izgara" d="M10 ${Y(i)}H310"/>`;
    return s + `<path class="eksen" d="M10 ${Y(0)}H310M${X(0)} 6V256"/>` + yaz(302, Y(0) - 6, 'x') + yaz(X(0) + 7, 18, 'y') + yaz(X(1) - 3, Y(0) + 15, '1') + yaz(X(0) - 13, Y(1) + 5, '1');
  };
  const kirp = ic => `<defs><clipPath id="kp"><path d="M10 6H310V256H10z"/></clipPath></defs><g clip-path="url(#kp)">${ic}</g>`;

  OYUN.dogru = (el, h) => panel(el, [['a', 'Eğim a', -3, 3, .5, 1], ['b', 'Yükseklik b', -3, 5, 1, 0]], v => {
    const f = x => v.a * x + v.b, gec = Math.abs(f(h.ax) - h.ay) < .01;
    return {
      svg: svg(320, 262, duzlem() + kirp(`<path class="cizgi" d="M${X(-6)} ${Y(f(-6))}L${X(6)} ${Y(f(6))}"/>`) +
        `<path class="kirmizi" d="M${X(h.ax)} ${Y(h.ay)}v-26l17 7-17 7" /><circle class="kirmizi" cx="${X(h.ax)}" cy="${Y(h.ay)}" r="5"/>`, 'Doğru grafiği'),
      yazi: `g(x) = ${v.a === 0 ? '' : (v.a === 1 ? '' : v.a === -1 ? '−' : say(v.a)) + 'x'}${v.b || v.a === 0 ? (v.a === 0 ? say(v.b) : (v.b < 0 ? ' − ' : ' + ') + say(Math.abs(v.b))) : ''} · ${v.a > 0 ? 'artan' : v.a < 0 ? 'azalan' : 'sabit'}${v.a ? ' · sıfırı ' + say(-v.b / v.a) : ''}`,
      tamam: gec && v.a < 0
    };
  });
  OYUN.mutlak = (el, h) => panel(el, [['a', 'a: açıklık ve yön', -3, 3, 1, 1], ['r', 'r: sağa sola', -4, 4, 1, 0], ['k', 'k: yukarı aşağı', -3, 5, 1, 0]], v => {
    const yol = (a, r, k) => `M${X(-6)} ${Y(a * Math.abs(-6 - r) + k)}L${X(r)} ${Y(k)}L${X(6)} ${Y(a * Math.abs(6 - r) + k)}`;
    return {
      svg: svg(320, 262, duzlem() + kirp(`<path class="cizgi kesik" d="${yol(h.a, h.r, h.k)}"/><path class="cizgi" d="${yol(v.a, v.r, v.k)}"/><circle class="kirmizi" cx="${X(v.r)}" cy="${Y(v.k)}" r="5"/>`), 'Mutlak değer grafiği'),
      yazi: `m(x) = ${v.a === 1 ? '' : v.a === -1 ? '−' : say(v.a)}|x${v.r ? (v.r > 0 ? ' − ' : ' + ') + Math.abs(v.r) : ''}|${v.k ? (v.k > 0 ? ' + ' : ' − ') + Math.abs(v.k) : ''} · köşe (${say(v.r)}, ${say(v.k)})`,
      tamam: v.a === h.a && v.r === h.r && v.k === h.k
    };
  });
  OYUN.aralik = el => panel(el, [['a1', 'A başlangıç', 0, 10, 1, 1], ['a2', 'A bitiş', 0, 10, 1, 6], ['b1', 'B başlangıç', 0, 10, 1, 4], ['b2', 'B bitiş', 0, 10, 1, 9]], v => {
    const a = [Math.min(v.a1, v.a2), Math.max(v.a1, v.a2)], b = [Math.min(v.b1, v.b2), Math.max(v.b1, v.b2)];
    const P = x => 25 + x * 27, lo = Math.max(a[0], b[0]), hi = Math.min(a[1], b[1]), bosB = b[0] === b[1], bos = lo >= hi || bosB;
    let s = `<path class="eksen" d="M15 150H308"/>`;
    for (let i = 0; i <= 10; i++) s += `<path class="eksen" d="M${P(i)} 145v10"/>` + yaz(P(i), 172, i, 'text-anchor="middle"');
    const bar = (y, u, dolu, c, ad) => `<path d="M${P(u[0])} ${y}H${P(u[1])}" stroke="${c}" stroke-width="9"/>` + u.map(k => `<circle cx="${P(k)}" cy="${y}" r="8" stroke="${c}" stroke-width="4" fill="${dolu ? c : 'var(--kart)'}"/>`).join('') + yaz(4, y + 5, ad);
    s += bar(38, a, true, 'var(--mavi)', 'A') + bar(80, b, false, 'var(--kirmizi)', 'B');
    if (!bos) s += `<path d="M${P(lo)} 24V150H${P(hi)}V24z" fill="var(--sari)" opacity=".35"/>`;
    return {
      svg: svg(320, 180, s, 'Sayı doğrusunda iki aralık'),
      yazi: `A = [${a}] &nbsp; B = ${bosB ? '∅' : `(${b})`}<br>A ∩ B = ${bos ? '∅' : (b[0] >= a[0] ? '(' : '[') + lo + ', ' + hi + (b[1] <= a[1] ? ')' : ']')}`.replace(/(\d),(\d)/g, '$1, $2'),
      tamam: bos && !bosB
    };
  });
  OYUN.ucgen = el => panel(el, [['a', 'Boru a', 2, 12, 1, 6], ['b', 'Boru b', 2, 12, 1, 7], ['c', 'Boru c (taban)', 2, 12, 1, 9]], (v, d) => {
    const { a, b, c } = v, ol = a + b > c && a + c > b && b + c > a, k = 19, x0 = 160 - c * k / 2, y0 = 212;
    let s, yazi;
    if (ol) {
      const px = (b * b + c * c - a * a) / (2 * c), py = Math.sqrt(Math.max(0, b * b - px * px));
      const aci = (o, p, q) => Math.round(Math.acos((p * p + q * q - o * o) / (2 * p * q)) * 180 / Math.PI);
      const A = aci(a, b, c), B_ = aci(b, a, c), C = 180 - A - B_, f = Math.min(1, 185 / (py * k), 290 / (Math.max(c, px, c - px) * k));
      const q = (x, y) => [160 + (x - Math.max(c, px) / 2 - Math.min(0, px) / 2) * k * f, y0 - y * k * f].map(n => n.toFixed(1)).join(' ');
      s = `<path class="cizgi dolu" d="M${q(0, 0)}L${q(c, 0)}L${q(px, py)}z"/>`;
      yazi = `Kapandı. Açılar: ${A}°, ${B_}°, ${C}°`;
      if (a * a + b * b === c * c || a * a + c * c === b * b || b * b + c * c === a * a) { yazi += ' · dik üçgen!'; d.dik = true; }
    } else {
      s = c >= a + b ? `<path class="cizgi" d="M${x0} ${y0}h${c * k}M${x0} ${y0 - 5}l${b * k * .97} -22M${x0 + c * k} ${y0 - 5}l${-a * k * .97} -22"/>`
        : `<path class="cizgi" d="M40 ${y0}h${c * k}M40 ${y0 - 6}l${Math.min(a, b) * k * .7} -45M40 ${y0 - 80}h${Math.max(a, b) * k}"/>`;
      yazi = 'Kapanmıyor: iki kısa boru, uzun boruya yetişemedi.'; d.acik = true;
    }
    return { svg: svg(320, 230, s, 'Üç borudan üçgen'), yazi: yazi + `<br>${d.acik ? '✓' : '○'} kapanmayan &nbsp; ${d.dik ? '✓' : '○'} dik kadro`, tamam: d.acik && d.dik };
  });
  OYUN.vektor = el => panel(el, [['q', 'Aradaki açı', 0, 180, 5, 0]], v => {
    const t = v.q * Math.PI / 180, k = 27, o = [70, 190], a = [4 * k, 0], b = [3 * k * Math.cos(t), -3 * k * Math.sin(t)], R = Math.sqrt(Math.max(0, 25 + 24 * Math.cos(t)));
    const ok = (p, c, w) => { const u = Math.hypot(...p); if (u < 1) return ''; const i = Math.atan2(p[1], p[0]) * 180 / Math.PI; return `<g transform="translate(${o}) rotate(${i})" stroke="${c}" fill="${c}"><path d="M0 0H${Math.max(0, u - 10)}" stroke-width="${w}"/><path d="M${u} 0l-13 -7v14z" stroke="none"/></g>`; };
    const top = [a[0] + b[0], a[1] + b[1]];
    return {
      svg: svg(320, 230, `<path class="kesik ince" d="M${o[0] + a[0]} ${o[1]}l${b}M${o[0] + b[0]} ${o[1] + b[1]}l${a}"/>` + ok(a, 'var(--mavi)', 5) + ok(b, 'var(--yesil)', 5) + ok(top, 'var(--kirmizi)', 7) + yaz(o[0] + 62, 214, 'Riff: 4') + yaz(8, 20, 'Yeşil: Volta 3 · Kırmızı: bileşke'), 'İki kuvvet ve bileşkesi'),
      yazi: `Açı ${v.q}° → bileşke ${say(R)} birim`, tamam: v.q === 90
    };
  });
  OYUN.basinc = el => panel(el, [['F', 'Toplam ağırlık (N)', 500, 1100, 50, 800], ['A', 'Lastik temas alanı (cm²)', 20, 400, 10, 60]], v => {
    const P = v.F / v.A * 10, bat = Math.min(52, P / 5), w = 12 + v.A / 14;
    const teker = x => `<ellipse cx="${x}" cy="${128 + bat}" rx="42" ry="42" fill="none" stroke="var(--murekkep)" stroke-width="${w / 2.4}"/><circle cx="${x}" cy="${128 + bat}" r="5"/>`;
    return {
      svg: svg(320, 230, teker(95) + teker(225) + `<path d="M95 ${128 + bat}L130 ${70 + bat}H200L160 ${128 + bat}zM130 ${70 + bat}L160 ${128 + bat}M225 ${128 + bat}L196 ${54 + bat}h18M124 ${62 + bat}h-14h26" class="cizgi" fill="none"/><path d="M0 172H320V230H0z" fill="var(--sari)" opacity=".85"/>`, 'Kumda bisiklet'),
      yazi: `P = ${v.F} N : ${v.A} cm² = <b>${say(P)} kPa</b> · ${P < 25 ? 'kumun üstünde gidiyor' : P < 100 ? 'biraz batıyor' : 'saplandı'}`, tamam: P < 25
    };
  });
  const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
  const katman = z => { const k = []; for (const m of [2, 8, 8, 2]) { if (z <= 0) break; k.push(Math.min(m, z)); z -= m; } return k; };
  OYUN.kabuk = el => panel(el, [['Z', 'Atom numarası', 1, 20, 1, 3]], v => {
    let z = v.Z, d = []; for (const [o, m] of [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2]]) { if (z <= 0) break; d.push(`${o}<sup>${Math.min(m, z)}</sup>`); z -= m; }
    const k = katman(v.Z);
    const s = k.map((n, i) => { const r = 34 + i * 25; return `<circle cx="160" cy="115" r="${r}" class="izgara" fill="none"/>` + Array.from({ length: n }, (_, j) => { const t = j / n * 2 * Math.PI - Math.PI / 2; return `<circle cx="${(160 + r * Math.cos(t)).toFixed(1)}" cy="${(115 + r * Math.sin(t)).toFixed(1)}" r="6" fill="${i === k.length - 1 ? 'var(--kirmizi)' : 'var(--mavi)'}"/>`; }).join(''); }).join('');
    return { svg: svg(320, 232, s + `<circle cx="160" cy="115" r="20" fill="var(--sari)"/><text x="160" y="121" text-anchor="middle" class="koyu">${EL[v.Z - 1]}</text>`, 'Katmanlar'), yazi: `${EL[v.Z - 1]}: ${d.join(' ')}<br>Katmanlar: ${k.join(' - ')} · son katman ${k[k.length - 1]}`, tamam: v.Z === 10 || v.Z === 18 };
  });
  OYUN.enzim = el => panel(el, [['T', 'Sıcaklık (°C)', 0, 70, 1, 5]], v => {
    const f = T => T <= 37 ? Math.exp(-(((T - 37) / 16) ** 2)) : Math.exp(-(((T - 37) / 7) ** 2));
    const px = T => 30 + T * 4, py = a => 180 - a * 145; let d = '';
    for (let T = 0; T <= 70; T++) d += (T ? 'L' : 'M') + px(T) + ' ' + py(f(T)).toFixed(1);
    return {
      svg: svg(320, 215, `<path class="eksen" d="M30 20V180H312"/><path class="cizgi" fill="none" d="${d}"/><circle class="kirmizi" cx="${px(v.T)}" cy="${py(f(v.T))}" r="8"/>` + yaz(8, 14, 'Hız') + yaz(220, 203, 'Sıcaklık') + yaz(24, 197, '0') + yaz(px(37) - 8, 197, '37'), 'Enzim hızı grafiği'),
      yazi: `${v.T}°C · hız %${Math.round(f(v.T) * 100)} · ${v.T < 15 ? 'enzim uyuşuk ama sağlam' : v.T < 34 ? 'ısınıyor' : v.T <= 40 ? 'tam gaz' : v.T < 52 ? 'yapı bozulmaya başladı' : 'denatüre oldu, soğutsan da geri gelmez'}`, tamam: v.T === 37
    };
  });
  OYUN.olcek = el => panel(el, [['i', 'Ölçek', 0, 5, 1, 0]], v => {
    const p = [1e5, 2e5, 2.5e5, 5e5, 1e6, 2e6][v.i], ay = [9, 7, 6, 4, 2, 1][v.i], km = 4 * p / 1e5;
    let s = `<path d="M10 10H310V170H10z" fill="var(--yesil)" opacity=".22"/><path d="M10 120Q120 60 190 130T310 100" fill="none" stroke="var(--mavi)" stroke-width="7"/>`;
    for (let i = 0; i < ay; i++) s += `<path d="M${30 + (i * 83) % 260} ${32 + (i * 47) % 110}h16v14h-16zl8 -9 8 9" class="ev"/>`;
    return { svg: svg(320, 215, s + `<path class="cizgi" d="M80 192h160M80 184v16M240 184v16"/>` + yaz(136, 184, '4 cm'), 'Harita ve ölçek'), yazi: `1/${p.toLocaleString('tr-TR')} · 4 cm = <b>${say(km)} km</b> · ayrıntı ${v.i < 2 ? 'çok' : v.i < 4 ? 'orta' : 'az'}`, tamam: km === 20 };
  });
  OYUN.saat = el => panel(el, [['b', 'Birinci meridyen (° D)', 26, 45, 1, 30], ['d', 'İkinci meridyen (° D)', 26, 45, 1, 36]], v => {
    const f = Math.abs(v.d - v.b), dk = f * 4, saat = m => { const t = 720 + (m - v.b) * 4; return String(Math.floor(t / 60)).padStart(2, '0') + '.' + String(t % 60).padStart(2, '0'); };
    const yuz = (cx, m, ad) => { const t = 720 + (m - v.b) * 4, dkA = (t % 60) * 6, sa = (t % 720) / 2; return `<circle cx="${cx}" cy="92" r="58" fill="var(--kart)" stroke="var(--murekkep)" stroke-width="5"/><path d="M${cx} 92v-30" class="cizgi" transform="rotate(${sa} ${cx} 92)"/><path d="M${cx} 92v-46" stroke="var(--kirmizi)" stroke-width="4" transform="rotate(${dkA} ${cx} 92)"/>` + yaz(cx, 178, `${m}° D · ${saat(m)}`, 'text-anchor="middle"') + yaz(cx, 24, ad, 'text-anchor="middle"'); };
    return { svg: svg(320, 190, yuz(85, v.b, '') + yuz(235, v.d, ''), 'İki yerel saat'), yazi: `${f} meridyen · 4 dk = <b>${dk} dakika</b>${f ? ' · doğudaki ileri' : ''}`, tamam: f === 19 };
  });
  OYUN.zoom = el => {
    const N = { '-10': 'atom', '-9': 'DNA\'nın kalınlığı (2 nm)', '-7': 'virüs', '-6': 'bakteri', '-5': 'alyuvar', '-4': 'saç teli kalınlığı', '-3': 'gitar teli kalınlığı', '-2': 'pena', '-1': 'telefon', 0: 'gitar, bisiklet', 1: 'otobüs', 2: 'futbol sahası', 3: 'mahalle', 4: 'Everest\'in boyu', 5: 'iki şehir arası', 6: 'Türkiye\'nin boydan boya uzunluğu', 7: 'Dünya\'nın çapı', 8: 'Dünya–Ay arası (4 · 10⁸)', 9: 'Güneş\'in çapı', 11: 'Dünya–Güneş arası', 13: 'Güneş Sistemi', 16: 'bir ışık yılı', 21: 'Samanyolu' };
    panel(el, [['n', 'Üs', -10, 21, 1, 5]], v => {
      const ad = N[v.n] || 'arada bir yer', halka = Array.from({ length: 9 }, (_, i) => `<circle cx="160" cy="95" r="${12 + ((i * 18 + (v.n + 10) * 7) % 150)}" fill="none" stroke="${i % 2 ? 'var(--mavi)' : 'var(--kirmizi)'}" stroke-width="3" opacity=".45"/>`).join('');
      return { svg: svg(320, 190, halka + `<rect x="50" y="62" width="220" height="66" fill="var(--sari)"/><text x="160" y="106" text-anchor="middle" class="koyu dev">10${String(v.n).replace(/./g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻')} m</text>`, 'On üzeri n metre'), yazi: `Yaklaşık: <b>${ad}</b>`, tamam: v.n === 0 };
    });
  };

  const duzen = (el, dugme, cizim) => {
    el.innerHTML = `<div class="cizim"></div><p class="deger" aria-live="polite"></p><div class="dugmeler">${dugme.map(d => `<button type="button" data-k="${d[0]}">${d[1]}</button>`).join('')}</div><p class="hedef"></p>`;
    return cizim;
  };
  OYUN.donusum = el => {
    const h = { x: 2, y: -1, r: 1, f: -1 }, s = { x: -3, y: 1, r: 0, f: 1 }, d = {}; let n = 0;
    duzen(el, [['sol', '← Ötele'], ['sag', 'Ötele →'], ['yuk', '↑ Ötele'], ['asa', '↓ Ötele'], ['don', 'Döndür 90°'], ['yan', 'Yansıt'], ['bas', 'Baştan']]);
    const sekil = (p, c) => `<path class="${c}" transform="translate(${160 + p.x * 30} ${120 - p.y * 30}) rotate(${p.r * 90}) scale(${p.f} 1)" d="M6 -44L-22 6H-3L-10 40L24 -12H4L20 -44z"/>`;
    const ciz = () => {
      let g = ''; for (let i = 10; i <= 310; i += 30) g += `<path class="izgara" d="M${i} 0V240"/>`; for (let i = 0; i <= 240; i += 30) g += `<path class="izgara" d="M10 ${i}H310"/>`;
      el.querySelector('.cizim').innerHTML = svg(320, 240, g + sekil(h, 'golge') + sekil(s, 'simsek'), 'Şimşek ve hedefi'); el.querySelector('.deger').textContent = `Hamle: ${n}`;
      if (s.x === h.x && s.y === h.y && s.f === h.f && ((s.r - h.r) % 4 + 4) % 4 === 0) bitti(el, d);
    };
    el.addEventListener('click', e => {
      const k = e.target.dataset.k; if (!k) return; n++;
      if (k === 'sol') s.x = Math.max(-4, s.x - 1); if (k === 'sag') s.x = Math.min(4, s.x + 1); if (k === 'yuk') s.y = Math.min(3, s.y + 1); if (k === 'asa') s.y = Math.max(-3, s.y - 1);
      if (k === 'don') s.r = (s.r + 1) % 4; if (k === 'yan') { s.f *= -1; s.r = (4 - s.r) % 4; } if (k === 'bas') { Object.assign(s, { x: -3, y: 1, r: 0, f: 1 }); n = 0; } ciz();
    }); ciz();
  };
  OYUN.hareket = el => {
    let x = 0, yol = 0; const d = {}; duzen(el, [['-50', '← 50 m batı'], ['50', '50 m doğu →'], ['0', 'Sıfırla']]);
    const ciz = () => {
      const p = 160 + x * .65; let g = `<path class="eksen" d="M10 130H310"/>`; for (let i = -200; i <= 200; i += 100) g += `<path class="eksen" d="M${160 + i * .65} 125v10"/>` + yaz(160 + i * .65, 153, say(i), 'text-anchor="middle"');
      g += `<path d="M160 172H${p}" stroke="var(--kirmizi)" stroke-width="8"/>` + yaz(160, 198, 'kırmızı: yer değiştirme', 'text-anchor="middle"') + `<g transform="translate(${p} 108)" fill="none" stroke="var(--murekkep)" stroke-width="4"><circle cx="-20" cy="6" r="14"/><circle cx="20" cy="6" r="14"/><path stroke="var(--mavi)" d="M-20 6l10 -22h20l-10 22zM-10 -16l10 22M20 6l-10 -28h9M-15 -20h10"/></g>`;
      el.querySelector('.cizim').innerHTML = svg(320, 205, g, 'Bisiklet yolu'); el.querySelector('.deger').innerHTML = `Alınan yol: <b>${yol} m</b> · Yer değiştirme: <b>${x ? Math.abs(x) + ' m ' + (x > 0 ? 'doğu' : 'batı') : '0'}</b>`;
      if (yol >= 200 && x === 0) bitti(el, d);
    };
    el.addEventListener('click', e => { const k = e.target.dataset.k; if (!k) return; if (k === '0') x = yol = 0; else if (Math.abs(x + +k) <= 200) { x += +k; yol += 50; } ciz(); }); ciz();
  };
  OYUN.tel = el => {
    let p = 0; duzen(el, [['a', 'Teli çek'], ['-', '← Perde'], ['+', 'Perde →']]);
    const ciz = cal => {
      const f = 110 * 2 ** (p / 12), x0 = 20 + 280 * (1 - 2 ** (-p / 12)); let g = `<path d="M20 60H300V130H20z" fill="#6b3a1e"/>`;
      for (let i = 0; i <= 12; i++) g += `<path d="M${20 + 280 * (1 - 2 ** (-i / 12))} 60v70" stroke="#d9c9a8" stroke-width="3"/>`;
      g += `<path d="M20 95H${x0}" stroke="#fff" stroke-width="3"/><g class="${cal ? 'titre' : ''}" style="transform-origin:0 95px;animation-duration:${(9 / f).toFixed(3)}s"><path d="M${x0} 95Q${(x0 + 300) / 2} ${cal ? 60 : 95} 300 95" fill="none" stroke="#fff" stroke-width="3"/></g>` + (p ? `<circle cx="${x0 - 7}" cy="95" r="9" fill="var(--kirmizi)"/>` : '');
      el.querySelector('.cizim').innerHTML = svg(320, 170, g + yaz(20, 158, 'La teli'), 'Gitar teli'); el.querySelector('.deger').innerHTML = `${p}. perde · saniyede <b>${Math.round(f)}</b> titreşim (Hz)${p === 12 ? ' · boy yarıya indi, frekans 2 katı!' : ''}`;
      if (cal) Ses.tel(f);
    };
    el.addEventListener('click', e => { const k = e.target.dataset.k; if (!k) return; if (k === '+') p = Math.min(12, p + 1); if (k === '-') p = Math.max(0, p - 1); ciz(true); }); ciz(false);
  };
  OYUN.tablo = el => {
    const V = {
      r: ['Atom yarıçapı', 'pm', [31, 28, 128, 96, 84, 76, 71, 66, 57, 58, 166, 141, 121, 111, 107, 105, 102, 106, 203, 176]],
      i: ['İyonlaşma enerjisi', 'kJ/mol', [1312, 2372, 520, 900, 801, 1086, 1402, 1314, 1681, 2081, 496, 738, 578, 786, 1012, 1000, 1251, 1521, 419, 590]],
      e: ['Elektronegatiflik', '', [2.20, 0, .98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 0, .93, 1.31, 1.61, 1.90, 2.19, 2.58, 3.16, 0, .82, 1.00]]
    }; let o = 'r', sec = -1; const d = {};
    duzen(el, Object.entries(V).map(([k, x]) => [k, x[0]]));
    const yer = z => z === 0 ? [0, 0] : z === 1 ? [7, 0] : z < 10 ? [z - 2, 1] : z < 18 ? [z - 10, 2] : [z - 18, 3];
    const ciz = () => {
      const a = V[o][2], mx = Math.max(...a);
      el.querySelector('.cizim').innerHTML = `<div class="ptablo">${EL.map((s, z) => { const [x, y] = yer(z), oran = a[z] / mx; return `<button type="button" data-z="${z}" class="${z === sec ? 'sec' : ''}" style="grid-column:${x + 1};grid-row:${y + 1};background:color-mix(in srgb,#e3262e ${Math.round(oran * 90)}%,#fff3cf);color:${oran > .62 ? '#fff' : '#1b1413'}">${s}</button>`; }).join('')}</div>`;
      el.querySelector('.deger').innerHTML = sec < 0 ? `${V[o][0]}: koyu = büyük. Bir elemente dokun.` : `<b>${EL[sec]}</b> · ${V[o][0]}: ${a[sec] ? say(a[sec]) + ' ' + V[o][1] : 'bağ yapmaya yanaşmıyor, değer verilmez'}`;
      el.querySelectorAll('[data-k]').forEach(b => b.classList.toggle('acik', b.dataset.k === o));
      if (o === 'e' && sec === 8) bitti(el, d);
    };
    el.addEventListener('click', e => { const t = e.target.dataset; if (t.k) o = t.k; else if (t.z) sec = +t.z; else return; ciz(); }); ciz();
  };
  OYUN.iklim = el => {
    const S = [
      ['Antalya', [10, 10.6, 13, 16.4, 20.6, 25.4, 28.5, 28.4, 25.2, 20.5, 15.2, 11.5], [235, 150, 108, 60, 33, 9, 5, 4, 17, 83, 135, 255], 'Yaz kurak, kış çok yağışlı: Akdeniz.'],
      ['Erzurum', [-9, -8, -2, 5, 10, 15, 19, 20, 14.5, 8, .5, -6], [20, 24, 32, 55, 73, 45, 27, 17, 23, 44, 30, 21], 'Kışın −9°C, yağış mayısta: sert karasal.'],
      ['Rize', [6.8, 6.7, 8, 11.8, 16.2, 20.4, 23, 23.2, 20.2, 16.2, 11.7, 8.6], [230, 185, 155, 93, 98, 138, 150, 185, 250, 300, 250, 245], 'Her ay yağış, en çok sonbahar: Karadeniz.'],
      ['Konya', [0, 1.2, 5.7, 11, 15.8, 20.3, 23.6, 23.3, 18.7, 12.5, 6, 1.7], [37, 28, 28, 32, 43, 25, 7, 6, 14, 30, 33, 43], 'Yağış az, yaz kurak, bahar biraz: karasal bozkır.']
    ].sort(() => Math.random() - .5); let i = 0, cevap = ''; const d = {};
    duzen(el, ['Antalya', 'Erzurum', 'Konya', 'Rize'].map(s => [s, s]));
    const ciz = () => {
      const c = S[i], px = m => 30 + m * 23, py = t => 150 - t * 3.6; let g = `<path class="eksen" d="M22 14V190H308"/>`;
      c[2].forEach((y, m) => { g += `<path d="M${px(m)} 190v${-y * .55}h16V190z" fill="var(--mavi)"/>` + yaz(px(m) + 8, 206, 'OŞMNMHTAEEKA'[m], 'text-anchor="middle"'); });
      g += `<path d="${c[1].map((t, m) => (m ? 'L' : 'M') + (px(m) + 8) + ' ' + py(t)).join('')}" fill="none" stroke="var(--kirmizi)" stroke-width="5"/>` + yaz(28, 14, `En soğuk ay ${say(Math.min(...c[1]))}°C, en sıcak ${say(Math.max(...c[1]))}°C`);
      el.querySelector('.cizim').innerHTML = svg(320, 212, g, 'Sıcaklık ve yağış grafiği'); el.querySelector('.deger').innerHTML = cevap || `Grafik ${i + 1} / 4: neresi? (değerler yaklaşık)`;
    };
    el.addEventListener('click', e => {
      const k = e.target.dataset.k; if (!k || d.bitti) return;
      if (k === S[i][0]) { const a = S[i][3]; if (i === 3) { cevap = a; ciz(); bitti(el, d); } else { i++; cevap = `Doğru! ${a} <br>Sıradaki: grafik ${i + 1} / 4`; Ses.dogru(); ciz(); } }
      else { cevap = `${k} değil. Yaz çubuklarına ve en soğuk aya bak.`; Ses.yanlis(); ciz(); }
    }); ciz();
  };

  /* ---------- 2. dönem ---------- */
  OYUN.sivi = el => panel(el, [['h', 'Derinlik (m)', 0, 10, .5, 1], ['d', 'Sıvının yoğunluğu (kg/m³)', 800, 1200, 50, 1000]], v => {
    const P = v.h * v.d * 10 / 1000, y = 30 + v.h * 17;
    return { svg: svg(320, 225, `<path d="M40 30H190V212H40z" fill="var(--mavi)" opacity="${(.15 + (v.d - 800) / 1000).toFixed(2)}"/><path class="eksen" d="M40 14V212H190V14"/><path class="kesik ince" d="M115 30V${y}"/><circle class="kirmizi" cx="115" cy="${y}" r="7"/>` + yaz(126, Math.max(50, (30 + y) / 2), `h = ${say(v.h)} m`) + `<path d="M230 200H300V${200 - P * 1.5}H230z" fill="var(--kirmizi)"/><path class="eksen" d="M224 200H306"/><path class="kesik ince" d="M224 125H306"/>` + yaz(226, 116, '50 kPa') + yaz(226, 218, 'Basınç'), 'Sıvı basıncı'),
      yazi: `P = h · d · g = ${say(v.h)} · ${v.d} · 10 = <b>${say(P)} kPa</b><br>Kabın genişliği sonucu değiştirmez.`, tamam: P > 50 };
  });
  OYUN.kaldirma = el => panel(el, [['c', 'Cismin yoğunluğu (g/cm³)', .2, 2, .1, 1.6], ['s', 'Sıvının yoğunluğu (g/cm³)', .8, 1.4, .1, 1]], v => {
    const c = Math.round(v.c * 10), s = Math.round(v.s * 10), o = Math.min(1, c / s), y = c < s ? 70 - 50 * (1 - o) : c === s ? 110 : 162;
    return { svg: svg(320, 225, `<path d="M50 70H270V212H50z" fill="var(--mavi)" opacity=".3"/><path class="eksen" d="M50 24V212H270V24"/><path d="M135 ${y}h50v50h-50z" fill="var(--sari)" stroke="var(--murekkep)" stroke-width="2.5"/>` + yaz(200, 60, 'sıvı yüzeyi'), 'Yüzen ya da batan cisim'),
      yazi: `${c < s ? `Yüzer: hacminin <b>%${Math.round(o * 100)}</b>'i batıyor. Kaldırma kuvveti ağırlığa eşit.` : c === s ? 'Askıda kalır: yoğunluklar eşit, kaldırma kuvveti ağırlığa eşit.' : 'Batar: kaldırma kuvveti ağırlıktan küçük, tabandaki kaptan destek alır.'}`, tamam: c === s };
  });
  OYUN.boru = el => panel(el, [['A', 'Dar kısmın kesiti (cm²)', 2, 10, 1, 10]], v => {
    const hiz = 20 / v.A, y = v.A * 3.6, p = 110 - (hiz * hiz - 1) * .75 / 1.0, k = x => `<path class="eksen" d="M${x} ${x === 160 ? 150 - y : 114}V20M${x + 16} ${x === 160 ? 150 - y : 114}V20"/>`, su = (x, h) => `<path d="M${x} ${x === 160 ? 150 - y : 114}h16V${h}h-16z" fill="var(--mavi)" opacity=".6"/>`, a = 40, b = Math.max(a, 40 + (hiz * hiz - 4) * .65);
    return { svg: svg(320, 222, `<path d="M10 114H110L140 ${150 - y}H196L226 114H310V186H226L196 ${150 + y}H140L110 186H10z" fill="var(--mavi)" opacity=".35" stroke="var(--murekkep)" stroke-width="2.5"/>` + su(60, a) + su(160, Math.min(b, 146 - y)) + k(60) + k(160) + `<path class="cizgi ince" d="M30 150h${20}m-7 -6l7 6l-7 6M145 150h${Math.min(48, hiz * 5)}m-7 -6l7 6l-7 6"/>` + yaz(20, 210, 'geniş: 2 m/s') + yaz(146, 210, `dar: ${say(hiz)} m/s`), 'Daralan boru'),
      yazi: `Dar kısımda sürat <b>${say(hiz)} m/s</b>. ${v.A < 10 ? 'Tüpteki su alçaldı: hızlanan akışkanın çepere basıncı düştü.' : 'Kesitler eşit: iki tüpte su aynı yükseklikte.'}`, tamam: v.A <= 4 };
  });
  OYUN.dongu = el => panel(el, [['b', 'Başlangıç', 1, 10, 1, 1], ['s', 'Bitiş', 1, 20, 1, 5], ['a', 'Adım', 1, 5, 1, 1]], v => {
    const l = []; for (let i = v.b; i <= v.s; i += v.a) l.push(i); const t = l.reduce((x, y) => x + y, 0);
    return { svg: svg(320, 210, [`toplam = 0`, `i = ${v.b}`, `i ≤ ${v.s} olduğu sürece tekrarla:`, `    toplam = toplam + i`, `    i = i + ${v.a}`, `toplam değerini yaz`].map((s, i) => yaz(18 + (s.startsWith('  ') ? 28 : 0), 34 + i * 31, s.trim(), 'style="font:500 15.5px ui-monospace,monospace"')).join(''), 'Sözde kod'),
      yazi: `Döngü <b>${l.length}</b> kez döner. i: ${l.length ? l.join(', ') : 'koşul baştan yanlış, hiç girilmedi'}<br>Yazılan toplam: <b>${t}</b>`, tamam: l.length === 4 && t === 20 };
  });
  OYUN.piramit = el => panel(el, [['d', 'Doğum hızı (binde)', 8, 45, 1, 40], ['o', 'Ölüm hızı (binde)', 5, 35, 1, 30]], v => {
    let s = '', n = 100; const w = []; for (let i = 0; i < 8; i++) { w.push(n); n *= (1 - v.o * (.0045 + i * .0009)) * (1 - (v.d - 13) * .0045); } const m = Math.max(...w);
    w.forEach((x, i) => { const g = x / m * 120; s += `<path d="M${156 - g} ${168 - i * 19}h${g}v16h-${g}z" fill="var(--mavi)"/><path d="M164 ${168 - i * 19}h${g}v16h-${g}z" fill="var(--kirmizi)"/>`; });
    const f = v.d - v.o; return { svg: svg(320, 215, s + yaz(20, 24, 'Erkek') + yaz(262, 24, 'Kadın') + yaz(126, 206, 'genç yaşlar altta', 'class="kucuk"'), 'Nüfus piramidi'),
      yazi: `Doğal artış: ${v.d} − ${v.o} = <b>binde ${say(f)}</b> · ${v.d >= 30 ? 'geniş taban, genç nüfus' : v.d <= 13 ? 'dar taban, yaşlanan nüfus' : 'taban daralıyor'}${f < 0 ? ', göç yoksa nüfus azalır' : ''}<br><small>Basitleştirilmiş model</small>`, tamam: v.d <= 13 && v.o <= 12 };
  });
  OYUN.ozmoz = el => panel(el, [['i', 'Hücre içi tuz (%)', .5, 3, .1, .9], ['d', 'Dış ortam tuz (%)', 0, 3, .1, 2.5]], v => {
    const f = Math.round((v.i - v.d) * 10) / 10, r = 52 + f * 11, yon = f > 0 ? 1 : f < 0 ? -1 : 0;
    const ok = [0, 90, 180, 270].map(a => `<g transform="rotate(${a} 160 108)"><path class="cizgi ince" d="${yon > 0 ? `M160 ${108 - r - 26}V${108 - r + 8}m-6 -8l6 8l6 -8` : yon < 0 ? `M160 ${108 - r + 8}V${108 - r - 26}m-6 8l6 -8l6 8` : ''}"/></g>`).join('');
    const nokta = (n, ic) => Array.from({ length: Math.round(n) }, (_, k) => { const t = k * 2.4, q = ic ? r * .82 * Math.sqrt((k + .5) / n) : 0; return ic ? `<circle cx="${(160 + q * Math.cos(t)).toFixed(1)}" cy="${(108 + q * Math.sin(t)).toFixed(1)}" r="2.5"/>` : `<circle cx="${14 + (k * 67) % 292}" cy="${10 + (k * 41) % 20 + (k % 2 ? 178 : 0)}" r="2.500"/>`; }).join('');
    return { svg: svg(320, 216, `<path d="M0 0H320V216H0z" fill="var(--mavi)" opacity=".18"/><circle cx="160" cy="108" r="${r}" fill="var(--kart)" stroke="var(--murekkep)" stroke-width="3"/>` + nokta(v.i * 12, true) + nokta(v.d * 14, false) + ok, 'Hayvan hücresi ve çevresi'),
      yazi: yon > 0 ? `Dışarısı daha seyreltik: su <b>içeri</b> girer, hücre şişer${f >= 1.5 ? ', zar patlayabilir' : ''}.` : yon < 0 ? 'Dışarısı daha derişik: su <b>dışarı</b> çıkar, hücre büzülür.' : 'Derişimler eşit: giren ve çıkan su eşit, hücre biçimini korur.', tamam: yon === 0 };
  });
  /* Altı sabit değer, yedincisi sürgüde. Çeyrekler, ortanca dışarıda bırakılarak alt ve üst yarıdan bulunur */
  OYUN.kutu = el => panel(el, [['x', 'Yedinci değer', 10, 80, 1, 17]], v => {
    const l = [10, 12, 14, 15, 16, 18, v.x].sort((a, b) => a - b), o = l.reduce((a, b) => a + b) / 7, X = q => 20 + (q - 5) * 3.6;
    return { svg: svg(320, 200, `<path class="eksen" d="M16 150H308"/>` + [10, 30, 50, 70].map(q => `<path class="eksen" d="M${X(q)} 146v8"/>` + yaz(X(q), 172, q, 'text-anchor="middle"')).join('') + `<path d="M${X(l[0])} 96H${X(l[1])}M${X(l[5])} 96H${X(l[6])}M${X(l[0])} 82v28M${X(l[6])} 82v28" class="cizgi" fill="none" style="stroke-width:3"/><path d="M${X(l[1])} 70H${X(l[5])}V122H${X(l[1])}z" fill="var(--mavi)" opacity=".35"/><path d="M${X(l[1])} 70H${X(l[5])}V122H${X(l[1])}zM${X(l[3])} 70V122" class="cizgi" fill="none" style="stroke-width:3"/>` + l.map(q => `<circle cx="${X(q)}" cy="138" r="4" ${q === v.x ? 'fill="var(--kirmizi)"' : ''}/>`).join('') + `<path d="M${X(o)} 40V130" stroke="var(--kirmizi)" stroke-width="3" stroke-dasharray="6 5"/>` + yaz(Math.min(X(o) + 6, 220), 48, 'ortalama') + yaz(Math.max(2, X(l[3]) - 24), 26, 'ortanca: kutudaki çizgi', 'class="kucuk"'), 'Kutu grafiği ve ortalama çizgisi'),
      yazi: `${l.join(', ')}<br>Ortalama <b>${say(o)}</b> · Ortanca <b>${l[3]}</b> · Çeyrekler ${l[1]} ve ${l[5]}`, tamam: o - l[3] >= 5 };
  });
  OYUN.zar = el => {
    const N = [6, 12, 30, 60, 120, 300, 600, 1200, 3000, 6000];
    panel(el, [['n', 'Atış sayısı', 0, 9, 1, 1, N]], v => {
      const n = N[v.n], s = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) s[Math.floor(Math.random() * 6)]++;
      const Y = q => 160 - Math.min(q, .5) * 270, d = s[5] / n;
      return { svg: svg(320, 200, s.map((q, i) => `<path d="M${22 + i * 48} 160H${58 + i * 48}V${Y(q / n)}H${22 + i * 48}z" fill="var(--${i === 5 ? 'kirmizi' : 'mavi'})"/>` + yaz(40 + i * 48, 182, i + 1, 'text-anchor="middle"')).join('') + `<path class="eksen" d="M14 160H306"/><path class="kesik ince" d="M14 ${Y(1 / 6)}H306"/>` + yaz(306, Y(1 / 6) - 7, 'kuramsal: 1/6 ≈ 0,17', 'class="kucuk" text-anchor="end"'), 'Zar sonuçlarının oranları'),
        yazi: `<b>${n}</b> atışta <b>${s[5]}</b> kez 6 geldi. Oran: ${s[5]}/${n} ≈ <b>${say(d)}</b>`, tamam: n >= 1000 };
    });
    el.querySelector('.kaydir').insertAdjacentHTML('beforeend', '<button type="button">Yeniden at</button>');
    el.querySelector('.kaydir button').onclick = () => el.dispatchEvent(new Event('input'));
  };
  OYUN.isitma = el => {
    const M = [['su', 4200], ['zeytinyağı', 2000], ['alüminyum', 900], ['demir', 450]];
    panel(el, [['c', 'Madde: su, zeytinyağı, alüminyum, demir', 0, 3, 1, 0, M.map(x => x[0])], ['m', 'Kütle (kg)', .5, 2.5, .5, 1], ['q', 'Verilen ısı (kJ)', 0, 420, 3, 84]], v => {
      const [ad, c] = M[v.c], d = v.q * 1000 / (v.m * c), s = d > 80, h = Math.min(d, 80) * 1.4;
      return { svg: svg(320, 210, `<path d="M150 ${170 - (20 * 1.4 + h)}h20V170h-20z" fill="var(--kirmizi)"/><circle cx="160" cy="178" r="16" fill="var(--kirmizi)"/><path class="eksen" fill="none" d="M150 164V24a10 10 0 0 1 20 0V164"/>` + [20, 60, 100].map(q => `<path class="eksen" d="M172 ${170 - q * 1.4}h10"/>` + yaz(188, 175 - q * 1.4, q + ' °C')).join('') + `<path d="M${76 - v.m * 14} ${190 - v.m * 28}h${v.m * 28}v${v.m * 28}h-${v.m * 28}z" fill="var(--${['mavi', 'sari', 'duvar', 'murekkep'][v.c]})" stroke="var(--murekkep)" stroke-width="2.5"/>` + yaz(20, 24, ad) + yaz(20, 46, `${say(v.m)} kg`), 'Isıtılan madde ve termometre'),
        yazi: s ? `Bu ısı ${say(v.m)} kg ${ad} için fazla: sıcaklık 100 °C'yi geçer. Model burada durur.` : `ΔT = Q ÷ (m · c) = ${v.q * 1000} ÷ (${say(v.m)} · ${c}) = <b>${say(d)} °C</b><br>20 °C → <b>${say(20 + d)} °C</b>`, tamam: Math.abs(d - 40) < .01 };
    });
  };
  OYUN.denge = el => panel(el, [['a', 'Sıcak su, 80 °C (kg)', 1, 6, 1, 2], ['b', 'Soğuk su, 20 °C (kg)', 1, 6, 1, 2]], v => {
    const T = (80 * v.a + 20 * v.b) / (v.a + v.b), X = q => 20 + (q - 10) * 3.5, k = (x, m, r) => `<path d="M${x} ${112 - m * 14}h76V112h-76z" fill="var(--${r})" opacity=".75"/><path class="eksen" fill="none" d="M${x} 20V112h76V20"/>`;
    return { svg: svg(320, 206, k(34, v.a, 'kirmizi') + k(210, v.b, 'mavi') + yaz(72, 134, `${v.a} kg, 80 °C`, 'text-anchor="middle"') + yaz(248, 134, `${v.b} kg, 20 °C`, 'text-anchor="middle"') + `<path class="eksen" d="M20 172H300"/>` + [20, 40, 60, 80].map(q => `<path class="eksen" d="M${X(q)} 167v10"/>` + yaz(X(q), 196, q, 'class="kucuk" text-anchor="middle"')).join('') + `<path d="M${X(T)} 170l-9 -18h18z" fill="var(--kirmizi)"/>`, 'İki kap su ve denge sıcaklığı'),
      yazi: `Denge sıcaklığı: <b>${say(T)} °C</b><br>Sıcak su ${say(80 - T)} °C soğudu, soğuk su ${say(T - 20)} °C ısındı. Alınan ve verilen ısı eşit.`, tamam: Math.abs(T - 40) < .01 };
  });
  OYUN.iletim = el => {
    const M = [['çelik sac', 50], ['tuğla', .8], ['ahşap', .15], ['köpük', .035]];
    panel(el, [['k', 'Malzeme: çelik, tuğla, ahşap, köpük', 0, 3, 1, 1, M.map(x => x[0])], ['d', 'Kalınlık (cm)', 1, 20, 1, 5], ['t', 'Dış sıcaklık (°C)', -10, 15, 1, 0]], v => {
      const [ad, k] = M[v.k], P = k * 10 * (20 - v.t) / (v.d / 100), g = 14 + v.d * 5, n = Math.max(1, Math.min(5, Math.round(Math.log10(P)))), x0 = 160 - g / 2;
      return { svg: svg(320, 200, `<path d="M${x0} 20h${g}V180h-${g}z" fill="var(--${['murekkep', 'kirmizi', 'sari', 'duvar'][v.k]})" opacity=".8" stroke="var(--murekkep)" stroke-width="2.5"/>` + yaz(14, 40, 'içerisi') + yaz(14, 64, '20 °C') + yaz(306, 40, 'dışarısı', 'text-anchor="end"') + yaz(306, 64, `${say(v.t)} °C`, 'text-anchor="end"') + Array.from({ length: n }, (_, i) => `<path class="cizgi" fill="none" d="M${x0 + g + 8} ${92 + i * 20}h34m-9 -7l9 7l-9 7"/>`).join(''), 'Duvar ve ısı akışı'),
        yazi: `${ad}, ${v.d} cm: saniyede yaklaşık <b>${P >= 1000 ? Math.round(P / 100) * 100 : Math.round(P)} J</b> (W) ısı kaybı<br><small>10 m² duvar için basitleştirilmiş model; yalnız iletim hesaplandı.</small>`, tamam: P < 100 };
    });
  };
}
