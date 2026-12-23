/* Yazılıya hazırlık içeriği.
   konular(ders, [kod, ad, ilk hafta, [tekrar bölümleri]], …)
   S(ders, konu, soru, örnek cevap, [[puan, ölçüt, kutu no?], …], [[etiket, sayı], …]?)
     Puanların toplamı 10'dur. Kutu no verilirse o kutu doğruysa ölçüt kendiliğinden işaretlenir.
     Soru kimliği sırayla oluşur (mat-y1, mat-y2…): yeni soru hep dersin SONUNA eklenir, sıra değişmez.
   G(kimlik, ders, konu, ad, üret) → üret(r) = { s: soru, c: [[etiket, sayı]], coz: [adımlar], y: [[yanlış sayı, neden]] } */
const KONU = {}, SORU = [], URET = [];
const konular = (d, ...l) => { KONU[d] = l.map(([k, ad, h, b]) => ({ k, ad, h, b })); };
const S = (d, k, s, c, o, kutu = []) => SORU.push({ id: d + '-y' + (SORU.filter(x => x.d === d).length + 1), d, k, s, c, o, kutu });
const G = (id, d, k, ad, uret) => URET.push({ id, d, k, ad, uret });

const CIZ = {
  /* Koordinat düzlemi x −6..6, y −4..6. yol: [[x,y],…] listeleri, nokta: [x,y,ad] */
  duzlem(yollar, noktalar = [], ad = 'Grafik') {
    const X = x => 160 + x * 25, Y = y => 156 - y * 25; let s = '';
    for (let i = -6; i <= 6; i++) s += `<path class="izgara" d="M${X(i)} 6V256"/>`;
    for (let i = -4; i <= 6; i++) s += `<path class="izgara" d="M10 ${Y(i)}H310"/>`;
    s += `<path class="eksen" d="M10 ${Y(0)}H310M${X(0)} 6V256"/><text x="300" y="${Y(0) - 6}">x</text><text x="${X(0) - 15}" y="18">y</text>`;
    [-4, -2, 2, 4].forEach(i => { s += `<text class="kucuk" x="${X(i) - 5}" y="${Y(0) + 14}">${i < 0 ? '−' + -i : i}</text>`; if (i > -4) s += `<text class="kucuk" x="${X(0) - 17}" y="${Y(i) + 4}">${i < 0 ? '−' + -i : i}</text>`; });
    yollar.forEach(y => { s += `<path class="cizgi" style="stroke-width:4" d="M${y.map(p => X(p[0]) + ' ' + Y(p[1])).join('L')}"/>`; });
    noktalar.forEach(([x, y, a]) => { s += `<circle class="kirmizi" cx="${X(x)}" cy="${Y(y)}" r="5"/>${a ? `<text x="${X(x) + (Y(y) < 24 ? 14 : 8)}" y="${Math.max(20, Y(y) - 8)}">${a}</text>` : ''}`; });
    return `<div class="cizim sekil"><svg viewBox="0 0 320 262" role="img" aria-label="${ad}">${s}</svg></div>`;
  },
  /* Oklar: [x1,y1,x2,y2,ad], kareli zemin */
  oklar(l, g, h, ad) {
    const B = 34, X = x => 14 + x * B, Y = y => 14 + (h - y) * B; let s = '';
    for (let i = 0; i <= g; i++) s += `<path class="izgara" d="M${X(i)} ${Y(0)}V${Y(h)}"/>`;
    for (let i = 0; i <= h; i++) s += `<path class="izgara" d="M${X(0)} ${Y(i)}H${X(g)}"/>`;
    l.forEach(([a, b, c, d, e]) => { const t = Math.atan2(Y(d) - Y(b), X(c) - X(a)), u = k => `${X(c) - 13 * Math.cos(t + k)} ${Y(d) - 13 * Math.sin(t + k)}`; s += `<path class="cizgi" style="stroke-width:4" d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}M${u(.45)}L${X(c)} ${Y(d)}L${u(-.45)}"/><text style="font-weight:700" x="${(X(a) + X(c)) / 2 + 8}" y="${(Y(b) + Y(d)) / 2 - 7}">${e}</text>`; });
    return `<div class="cizim sekil"><svg viewBox="0 0 ${g * B + 28} ${h * B + 28}" role="img" aria-label="${ad}">${s}</svg></div>`;
  },
  tablo(bas, ...sat) { return `<div class="tablo"><table><thead><tr>${bas.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${sat.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; },
  /* Sütun grafiği: [[ad, değer], …] */
  sutun(l, birim, ad) {
    const m = Math.max(...l.map(x => x[1])), w = 300 / l.length;
    return `<div class="cizim sekil"><svg viewBox="0 0 320 210" role="img" aria-label="${ad}"><path class="eksen" d="M10 180H310"/><text class="kucuk" x="10" y="14">${birim}</text>${l.map(([a, v], i) => { const h = v / m * 135; return `<rect fill="var(--mavi)" x="${10 + i * w + 6}" y="${180 - h}" width="${w - 12}" height="${h}"/><text class="kucuk" text-anchor="middle" x="${10 + i * w + w / 2}" y="${174 - h}">${String(v).replace('.', ',')}</text><text text-anchor="middle" x="${10 + i * w + w / 2}" y="199">${a}</text>`; }).join('')}</svg></div>`;
  },
  /* İklim grafiği: 12 yağış (mm), 12 sıcaklık (°C) */
  iklim(yagis, sic, ad) {
    const x = i => 40 + i * 21, ys = v => 180 - v * .5, ts = t => 180 - t * 3.6;
    return `<div class="cizim sekil"><svg viewBox="0 0 330 222" role="img" aria-label="${ad}"><text class="kucuk" x="4" y="12">mm</text><text class="kucuk" x="304" y="12">°C</text>${[0, 100, 200, 300].map(v => `<path class="izgara" d="M34 ${ys(v)}H292"/><text class="kucuk" x="4" y="${ys(v) + 4}">${v}</text>`).join('')}${[0, 10, 20, 30].map(t => `<text class="kucuk" x="300" y="${ts(t) + 4}">${t}</text>`).join('')}${yagis.map((v, i) => `<rect fill="var(--mavi)" x="${x(i)}" y="${ys(v)}" width="14" height="${v * .5}"/><text class="kucuk" text-anchor="middle" x="${x(i) + 7}" y="196">${'OŞMNMHTAEEKA'[i]}</text>`).join('')}<path d="M${sic.map((t, i) => (x(i) + 7) + ' ' + ts(t)).join('L')}" fill="none" stroke="var(--kirmizi)" stroke-width="3.500"/><text class="kucuk" x="40" y="216">Sütun: yağış · Çizgi: sıcaklık</text></svg></div>`;
  }
};
