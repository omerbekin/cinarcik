/* 1. sezon ekranları: bölüm görevi, bölüm sonu sahnesi, kararlar, perdeler, afiş ve gerçek/rivayet notları.
   K.h = { k: {karar: şık}, g: izlenen perde sayısı }. Hikâye hiçbir bölümü kapatmaz. */
const HIKAYE = app => {
  const { S, $, K, kaydet, bul } = app, biten = () => Object.keys(K().b).filter(bul).length;
  /* Kayıtta karşılığı olmayan karar ya da şık varsa atılır */
  const hazirla = () => { const k = K().h.k; Object.keys(k).forEach(i => { if (!KARAR.find(x => x.id === i)?.o[k[i]]) delete k[i]; }); };
  const acik = () => PERDE.filter(p => biten() >= p.n).length, bekleyen = () => KARAR.filter(k => K().b[k.b] && K().h.k[k.id] == null);
  const satirlar = l => l.map(m => { const [k, ...x] = m.split(':'); return app.konusma(k, x.join(':').trim(), k === 'S' ? SOLIST(K().h.k) : ''); }).join('');

  /* ---------- Bölümün içinde ---------- */
  const gorev = b => `<p class="gorev-notu"><b>Görev</b> ${GOREV[b.id]}</p>`;
  const etiket = b => {
    const l = ETIKET[b.id] || [], r = l.some(x => x.t === 'R');
    return `<details class="kaynak"><summary>Ne kadarı gerçek? <span class="et G">Gerçek</span>${r ? '<span class="et R">Rivayet</span>' : ''}<span class="et K">Kurgu</span></summary><ul>${l.map(x => `<li><span class="et ${x.t}">${x.t === 'G' ? 'Gerçek' : 'Rivayet'}</span><b>${x.i}</b><small>${x.n}</small></li>`).join('')}<li><span class="et K">Kurgu</span><b>Paslı Vites, garaj ve konuşmalar</b><small>Grup hayalidir, sözler bu site için yazıldı.</small></li></ul></details>`;
  };
  const kararHTML = k => {
    const v = K().h.k[k.id];
    return `<section class="karar" data-karar="${k.id}"><h3>Karar: ${k.ad}</h3>${satirlar(k.m)}${v == null ? `<p class="soru">${k.q}</p><div class="sik">${k.o.map(([a, alt], i) => `<button type="button" data-sec="${i}"><span><b>${a}</b><small>${alt}</small></span></button>`).join('')}</div><p class="giris">Doğru ya da yanlış yok. Seçimin sonraki sahneleri ve ${['motor', 'jant', 'lastik', 'logo', 'sponsor'].includes(k.id) ? 'arabayı' : 'konseri'} değiştirir.</p>` : `<p><b>Seçimin:</b> ${k.o[v][0]}</p>${satirlar([k.o[v][2]])}`}</section>`;
  };
  /* Karar kutusunu dinler; seçilince yalnız kutuyu ve ekrandaki arabayı yeniler */
  const dinle = kok => kok.addEventListener('click', e => {
    const d = e.target.closest('[data-sec]'); if (!d) return; const kutu = d.closest('.karar'), k = KARAR.find(x => x.id === kutu.dataset.karar);
    K().h.k[k.id] = +d.dataset.sec; kaydet(); const y = document.createElement('div'); y.innerHTML = kararHTML(k); kutu.replaceWith(y.firstChild);
    const g = $('.garaj'); if (g) g.outerHTML = app.garaj(); const n = $(`[data-karar="${k.id}"]`); n.tabIndex = -1; n.focus({ preventScroll: true });
  });
  const bolumSonu = b => {
    const k = KARAR.find(x => x.b === b.id), v = k && K().h.k[k.id] == null;
    return `<section class="sahne">${satirlar([SAHNE[b.id](K().h.k)])}</section>${v ? kararHTML(k) : ''}`;
  };
  const yeniPerde = () => acik() > K().h.g ? acik() : 0;

  /* ---------- Ana sayfa ---------- */
  const ana = () => {
    const a = acik(), p = PERDE[a - 1], s = PERDE[a], bk = bekleyen(), y = yeniPerde();
    return `<section class="bant sezon"><div class="ic"><h2>1. sezon: Garaj</h2><p class="alt-yazi"><b>${a}. perde, ${p.ad}.</b> ${p.ozet} ${s ? `Sıradaki sahneye ${s.n - biten()} bölüm var.` : ''}</p><div class="sira">${y ? `<a class="dugme ana" href="#perde-${y}">${a === PERDE.length ? 'İlk konseri izle' : `Yeni sahne: ${p.ad}`}</a>` : ''}${bk.length ? `<a class="dugme ${y ? '' : 'ana'}" href="#karar-${bk[0].id}">Karar bekliyor: ${bk[0].ad}</a>` : ''}<a class="dugme" href="#hikaye">Sezonu aç</a></div></div></section>`;
  };

  /* ---------- Sezon sayfası ---------- */
  const sayfa = () => {
    const h = K().h, a = acik(), bk = bekleyen(), son = a === PERDE.length;
    S.innerHTML = `<div class="metin yz"><p><button type="button" data-git="">Garaja dön</button></p><h2>1. sezon: Garaj</h2><p class="alt-yazi">Paslı Vites bir şasiyi arabaya çeviriyor ve ilk konserine hazırlanıyor. Her bölüm bir görevdir; hangi dersten başlarsan başla hikâye ilerler.</p>${app.garaj()}
<h3>Sahneler</h3><ol class="perdeler">${PERDE.map((p, i) => i < a ? `<li><a class="bolum tek" href="#perde-${i + 1}"><span><strong>${i + 1}. ${p.ad}${i >= h.g ? ' · yeni' : ''}</strong><small>${p.ozet}</small></span></a></li>` : `<li class="bolum tek kapali"><span><strong>${i + 1}. ${p.ad}</strong><small>${p.n} bölüm bitince açılır, ${p.n - biten()} kaldı</small></span></li>`).join('')}</ol>
<h3>Kararlar</h3>${bk.length ? `<div class="liste">${bk.map(k => `<a class="bolum tek" href="#karar-${k.id}"><span><strong>${k.ad}</strong><small>Karar bekliyor: ${k.q}</small></span></a>`).join('')}</div>` : ''}
<ul class="izler">${KARAR.filter(k => h.k[k.id] != null).map(k => `<li><b>${k.ad}:</b> ${k.o[h.k[k.id]][3]}</li>`).join('')}</ul>${KARAR.some(k => !K().b[k.b]) ? `<p class="giris">${KARAR.filter(k => !K().b[k.b]).length} karar daha var; ilgili bölümler bitince gelir.</p>` : ''}
${son && Object.keys(h.k).length ? '<p><button type="button" id="sifir">Kararları sıfırla, sezonu başka yoldan izle</button></p><p class="giris">Yalnız hikâye kararları sıfırlanır. Bölümler, puanlar ve boyalar yerinde kalır.</p>' : ''}</div>`;
    const z = $('#sifir'); if (z) z.onclick = () => { h.k = {}; kaydet(); sayfa(); scrollTo(0, 0); };
  };
  const perde = no => {
    const p = PERDE[no - 1], h = K().h; if (!p || no > acik()) { location.hash = 'hikaye'; return; }
    const bk = p.son ? bekleyen() : []; h.g = Math.max(h.g, no); kaydet();
    S.innerHTML = `<div class="metin"><p><button type="button" data-git="hikaye">Sezon</button></p><p class="perde-no">${no}. perde</p><h2>${p.ad}</h2>${bk.length ? `<p class="acikla">Verilmemiş ${bk.length} kararın var. Sahne onlarsız da oynar; istersen önce <a href="#karar-${bk[0].id}">karar ver</a>.</p>` : ''}<div class="akis perde">${satirlar(p.s(h.k))}</div>${p.son ? afis() + '<h3>1. sezon bitti</h3><p>Araba yürüyor, grup çalıyor. 2. sezonda yola çıkılacak. O zamana kadar tamirhane açık: öğrendiklerin orada kalıcı oluyor.</p>' : ''}<div class="sira"><button type="button" class="ana" data-git="">Garaja dön</button>${p.son ? '<button type="button" data-git="hikaye">Kararlarım</button>' : ''}</div></div>`;
  };
  const kararSayfa = id => {
    const k = KARAR.find(x => x.id === id); if (!k || !K().b[k.b]) { location.hash = 'hikaye'; return; }
    const kalan = bekleyen().filter(x => x !== k);
    S.innerHTML = `<div class="metin"><p><button type="button" data-git="hikaye">Sezon</button></p>${app.garaj()}${kararHTML(k)}<div class="sira"><button type="button" data-git="">Garaja dön</button>${kalan.length ? `<a class="dugme" href="#karar-${kalan[0].id}">Sıradaki karar: ${kalan[0].ad}</a>` : ''}</div></div>`;
    dinle($('.metin'));
  };
  /* Sezon sonu afişi: kararların görünen özeti */
  const afis = () => {
    const k = K().h.k, y = kr(k.mekan, ['Tepe Açık Hava Sahnesi', 'Eski Tren Deposu'], 'Okul Bahçesi'), sim = 'M14 -70L-40 12H-6L-20 70L40 -14H6Z';
    const l = [[`<path d="${sim}"/>`], [`<path d="${sim}" transform="translate(-44 0)"/>`, `<path d="${sim}" transform="translate(44 0) scale(-1 1)"/>`], [0, 120, 240].map(a => `<path d="${sim}" transform="rotate(${a}) translate(0 -46) scale(.62)"/>`)][k.logo ?? 0].join('');
    const Y = (t, yy, b, r) => `<text x="180" y="${yy}" font-size="${b}" fill="${r}" text-anchor="middle" ${t.length * b * .47 > 320 ? 'textLength="320" lengthAdjust="spacingAndGlyphs"' : ''}>${t}</text>`;
    return `<svg class="afis" viewBox="0 0 360 500" role="img" aria-label="Konser afişi: Paslı Vites, ${SARKI(k)}, ${y}"><path d="M0 0H360V500H0z" fill="#15181a"/><path d="M0 128L360 78V318L0 368z" fill="#c9281d"/><g transform="translate(180 222)" fill="#ffc629">${l}</g>${Y('PASLI VİTES', 72, 66, '#eceeec')}${Y(SARKI(k).toLocaleUpperCase('tr'), 408, 40, '#ffc629')}${Y(k.solist == null ? 'Riff, Volta, Piksel, Usta' : `Solist: ${SOLIST(k)}`, 440, 24, '#eceeec')}${Y(y, 470, 24, '#a6adb2')}</svg>`;
  };
  return { hazirla, gorev, etiket, bolumSonu, dinle, yeniPerde, ana, sayfa, perde, kararSayfa };
};
