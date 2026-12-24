/* Sezon ekranları: bölüm görevi, bölüm sonu sahnesi, kararlar, perdeler, afiş ve gerçek/rivayet notları.
   K.h = { k: {karar: şık}, g ve g2: 1. ve 2. sezonda izlenen perde sayısı }. Hikâye hiçbir bölümü kapatmaz. */
const HIKAYE = app => {
  const { S, $, K, kaydet, bul } = app, HEPSI = [...KARAR, ...KARAR2], GRV = { ...GOREV, ...GOREV2 }, ETK = { ...ETIKET, ...ETIKET2 };
  const SEZON = { 1: { ad: '1. sezon: Garaj', P: PERDE, R: KARAR, g: 'g', yol: 'perde-', ev: 'hikaye', s: 'Paslı Vites bir şasiyi arabaya çeviriyor ve ilk konserine hazırlanıyor. Her bölüm bir görevdir; hangi dersten başlarsan başla hikâye ilerler.' },
    2: { ad: '2. sezon: Yol', P: PERDE2, R: KARAR2, g: 'g2', yol: 'yol-', ev: 'yol', s: 'Paslı Vites arabayla turnede. Her 2. dönem bölümü yolda bir görevdir; hangi dersten başlarsan başla yol ilerler.' } };
  const biten = z => Object.keys(K().b).filter(id => bul(id) && donemi(bul(id)) === z).length;
  /* Kayıtta karşılığı olmayan karar ya da şık varsa atılır */
  const hazirla = () => { const k = K().h.k; Object.keys(k).forEach(i => { if (!HEPSI.find(x => x.id === i)?.o[k[i]]) delete k[i]; }); };
  const acik = z => SEZON[z].P.filter(p => biten(z) >= p.n).length, bekleyen = z => SEZON[z].R.filter(k => K().b[k.b] && K().h.k[k.id] == null);
  const satirlar = l => l.map(m => { const [k, ...x] = m.split(':'); return app.konusma(k, x.join(':').trim(), k === 'S' ? SOLIST(K().h.k) : ''); }).join('');

  /* ---------- Bölümün içinde ---------- */
  const gorev = b => `<p class="gorev-notu"><b>Görev</b> ${GRV[b.id]}</p>`;
  const etiket = b => {
    const l = ETK[b.id] || [], r = l.some(x => x.t === 'R');
    return `<details class="kaynak"><summary>Ne kadarı gerçek? <span class="et G">Gerçek</span>${r ? '<span class="et R">Rivayet</span>' : ''}<span class="et K">Kurgu</span></summary><ul>${l.map(x => `<li><span class="et ${x.t}">${{ G: 'Gerçek', R: 'Rivayet', K: 'Kurgu' }[x.t]}</span><b>${x.i}</b><small>${x.n}</small></li>`).join('')}<li><span class="et K">Kurgu</span><b>Paslı Vites, garaj ve konuşmalar</b><small>Grup hayalidir, sözler bu site için yazıldı.</small></li></ul></details>`;
  };
  const kararHTML = k => {
    const v = K().h.k[k.id];
    return `<section class="karar" data-karar="${k.id}"><h3>Karar: ${k.ad}</h3>${satirlar(k.m)}${v == null ? `<p class="soru">${k.q}</p><div class="sik">${k.o.map(([a, alt], i) => `<button type="button" data-sec="${i}"><span><b>${a}</b><small>${alt}</small></span></button>`).join('')}</div><p class="giris">Doğru ya da yanlış yok. Seçimin sonraki sahneleri ve ${['motor', 'jant', 'lastik', 'logo', 'sponsor', 'yuk', 'ruzgar'].includes(k.id) ? 'arabayı' : k.id === 'rota' ? 'manzarayı' : SEZON[1].R.includes(k) ? 'konseri' : ['sure', 'dekor', 'plan', 'beste', 'gitar'].includes(k.id) ? 'festivali' : 'yolu'} değiştirir.</p>` : `<p><b>Seçimin:</b> ${k.o[v][0]}</p>${satirlar([k.o[v][2]])}`}</section>`;
  };
  /* Karar kutusunu dinler; seçilince yalnız kutuyu ve ekrandaki arabayı yeniler */
  const dinle = kok => kok.addEventListener('click', e => {
    const d = e.target.closest('[data-sec]'); if (!d) return; const kutu = d.closest('.karar'), k = HEPSI.find(x => x.id === kutu.dataset.karar);
    K().h.k[k.id] = +d.dataset.sec; kaydet(); const y = document.createElement('div'); y.innerHTML = kararHTML(k); kutu.replaceWith(y.firstChild);
    const g = $('.garaj'); if (g) { $('.harita')?.remove(); g.outerHTML = app.garaj(donemi(bul(k.b))); } const n = $(`[data-karar="${k.id}"]`); n.tabIndex = -1; n.focus({ preventScroll: true });
  });
  const sahne = id => { if (SAHNE[id]) return SAHNE[id](K().h.k); const [c, l] = degisir2[id] || []; return l?.[K().h.k[c]] ?? SAHNE2[id]; };
  const bolumSonu = b => {
    const k = HEPSI.find(x => x.b === b.id), v = k && K().h.k[k.id] == null;
    return `<section class="sahne">${satirlar([sahne(b.id)])}</section>${v ? kararHTML(k) : ''}`;
  };
  const yeniPerde = z => { const Z = SEZON[z], a = acik(z); return a > K().h[Z.g] ? { yol: Z.yol + a, ad: Z.P[a - 1].ad, son: Z.P[a - 1].son } : null; };

  /* ---------- Ana sayfa ---------- */
  const ana = () => {
    const z = app.sezon(), Z = SEZON[z], a = acik(z), p = Z.P[a - 1], s = Z.P[a], bk = bekleyen(z), y = yeniPerde(z), eski = z === 2 && biten(1) > 0 && (acik(1) < PERDE.length || yeniPerde(1) || bekleyen(1).length);
    return `<section class="bant sezon"><div class="ic"><h2>${Z.ad}</h2><p class="alt-yazi"><b>${a}. perde, ${p.ad}.</b> ${p.ozet} ${s ? `Sıradaki sahneye ${s.n - biten(z)} bölüm var.` : ''}</p><div class="sira">${y ? `<a class="dugme ana" href="#${y.yol}">${y.son ? (z === 1 ? 'İlk konseri izle' : 'Festivali izle') : `Yeni sahne: ${p.ad}`}</a>` : ''}${bk.length ? `<a class="dugme ${y ? '' : 'ana'}" href="#karar-${bk[0].id}">Karar bekliyor: ${bk[0].ad}</a>` : ''}<a class="dugme" href="#${Z.ev}">Sezonu aç</a>${eski ? '<a class="dugme" href="#hikaye">1. sezona dön</a>' : ''}</div></div></section>`;
  };

  /* ---------- Sezon sayfası ---------- */
  const sayfa = z => {
    const h = K().h, Z = SEZON[z], a = acik(z), bk = bekleyen(z), son = !!Z.P[a - 1].son;
    S.innerHTML = `<div class="metin yz"><p><button type="button" data-git="">Garaja dön</button></p><h2>${Z.ad}</h2><p class="alt-yazi">${Z.s}</p>${app.garaj(z)}
<h3>Sahneler</h3><ol class="perdeler">${Z.P.map((p, i) => i < a ? `<li><a class="bolum tek" href="#${Z.yol}${i + 1}"><span><strong>${i + 1}. ${p.ad}${i >= h[Z.g] ? ' · yeni' : ''}</strong><small>${p.ozet}</small></span></a></li>` : `<li class="bolum tek kapali"><span><strong>${i + 1}. ${p.ad}</strong><small>${p.n} bölüm bitince açılır, ${p.n - biten(z)} kaldı</small></span></li>`).join('')}</ol>
<h3>Kararlar</h3>${bk.length ? `<div class="liste">${bk.map(k => `<a class="bolum tek" href="#karar-${k.id}"><span><strong>${k.ad}</strong><small>Karar bekliyor: ${k.q}</small></span></a>`).join('')}</div>` : ''}
<ul class="izler">${Z.R.filter(k => h.k[k.id] != null).map(k => `<li><b>${k.ad}:</b> ${k.o[h.k[k.id]][3]}</li>`).join('')}</ul>${Z.R.some(k => !K().b[k.b]) ? `<p class="giris">${Z.R.filter(k => !K().b[k.b]).length} karar daha var; ilgili bölümler bitince gelir.</p>` : ''}
${son && Z.R.some(k => h.k[k.id] != null) ? '<p><button type="button" id="sifir">Kararları sıfırla, sezonu başka yoldan izle</button></p><p class="giris">Yalnız bu sezonun kararları sıfırlanır. Bölümler, puanlar ve boyalar yerinde kalır.</p>' : ''}<p style="margin-top:22px"><a class="dugme" href="#${SEZON[3 - z].ev}">${SEZON[3 - z].ad}</a></p></div>`;
    const s = $('#sifir'); if (s) s.onclick = () => { Z.R.forEach(k => { delete h.k[k.id]; }); kaydet(); sayfa(z); scrollTo(0, 0); };
  };
  const perde = (z, no) => {
    const Z = SEZON[z], p = Z.P[no - 1], h = K().h; if (!p || no > acik(z)) { location.hash = Z.ev; return; }
    const bk = p.son ? bekleyen(z) : []; h[Z.g] = Math.max(h[Z.g], no); kaydet();
    S.innerHTML = `<div class="metin"><p><button type="button" data-git="${Z.ev}">Sezon</button></p><p class="perde-no">${no}. perde</p><h2>${p.ad}</h2>${bk.length ? `<p class="acikla">Verilmemiş ${bk.length} kararın var. Sahne onlarsız da oynar; istersen önce <a href="#karar-${bk[0].id}">karar ver</a>.</p>` : ''}<div class="akis perde">${satirlar(p.s(h.k))}</div>${p.son ? (z === 1 ? afis() + '<h3>1. sezon bitti</h3><p>Araba yürüyor, grup çalıyor. 2. sezonda yola çıkılıyor; 2. dönem bölümleri orada. Bu arada tamirhane açık: öğrendiklerin orada kalıcı oluyor.</p>' : afis2() + '<h3>2. sezon bitti</h3><p>2. dönemin bütün bölümlerini geçtin. Festivali başka kararlarla yeniden izleyebilirsin. Tamirhane yazın da açık: ara sıra uğrarsan öğrendiklerin 10. sınıfa kalır.</p>') : ''}<div class="sira"><button type="button" class="ana" data-git="">Garaja dön</button>${p.son ? '<button type="button" data-git="${Z.ev}">Kararlarım</button>' : ''}</div></div>`;
  };
  const kararSayfa = id => {
    const k = HEPSI.find(x => x.id === id), z = k ? donemi(bul(k.b)) : 1; if (!k || !K().b[k.b]) { location.hash = SEZON[z].ev; return; }
    const kalan = bekleyen(z).filter(x => x !== k);
    S.innerHTML = `<div class="metin"><p><button type="button" data-git="${SEZON[z].ev}">Sezon</button></p>${app.garaj(z)}${kararHTML(k)}<div class="sira"><button type="button" data-git="">Garaja dön</button>${kalan.length ? `<a class="dugme" href="#karar-${kalan[0].id}">Sıradaki karar: ${kalan[0].ad}</a>` : ''}</div></div>`;
    dinle($('.metin'));
  };
  /* Sezon sonu afişi: kararların görünen özeti */
  const afis = () => {
    const k = K().h.k, y = kr(k.mekan, ['Tepe Açık Hava Sahnesi', 'Eski Tren Deposu'], 'Okul Bahçesi'), sim = 'M14 -70L-40 12H-6L-20 70L40 -14H6Z';
    const l = [[`<path d="${sim}"/>`], [`<path d="${sim}" transform="translate(-44 0)"/>`, `<path d="${sim}" transform="translate(44 0) scale(-1 1)"/>`], [0, 120, 240].map(a => `<path d="${sim}" transform="rotate(${a}) translate(0 -46) scale(.62)"/>`)][k.logo ?? 0].join('');
    const Y = (t, yy, b, r) => `<text x="180" y="${yy}" font-size="${b}" fill="${r}" text-anchor="middle" ${t.length * b * .47 > 320 ? 'textLength="320" lengthAdjust="spacingAndGlyphs"' : ''}>${t}</text>`;
    return `<svg class="afis" viewBox="0 0 360 500" role="img" aria-label="Konser afişi: Paslı Vites, ${SARKI(k)}, ${y}"><path d="M0 0H360V500H0z" fill="#15181a"/><path d="M0 128L360 78V318L0 368z" fill="#c9281d"/><g transform="translate(180 222)" fill="#ffc629">${l}</g>${Y('PASLI VİTES', 72, 66, '#eceeec')}${Y(SARKI(k).toLocaleUpperCase('tr'), 408, 40, '#ffc629')}${Y(k.solist == null ? 'Riff, Volta, Piksel, Usta' : `Solist: ${SOLIST(k)}`, 440, 24, '#eceeec')}${Y(y, 470, 24, '#a6adb2')}</svg>`;
  };
  /* 2. sezon afişi: ovaya giden yol, kararların özeti */
  const afis2 = () => {
    const k = K().h.k, s = k.beste == null ? 'Yeni şarkı' : ['Kalan Yol', 'Uzak Far'][k.beste], sabah = k.plan === 1, yer = kr(k.plan, ['Hangar, aynı gece', 'Açık sahne, gün doğarken'], 'Açık sahne'), kop = kr(k.kopek, ['Conta', 'Rölanti'], 'bir köpek');
    const Y = (t, yy, b, r) => `<text x="180" y="${yy}" font-size="${b}" fill="${r}" text-anchor="middle" ${t.length * b * .47 > 320 ? 'textLength="320" lengthAdjust="spacingAndGlyphs"' : ''}>${t}</text>`;
    return `<svg class="afis" viewBox="0 0 360 500" role="img" aria-label="Festival afişi: Ova Festivali, Paslı Vites, ${s}, ${yer}"><path d="M0 0H360V500H0z" fill="#15181a"/><path d="M0 150H360V262H0z" fill="${sabah ? '#c9281d' : '#23303a'}"/><circle cx="180" cy="262" r="64" fill="${sabah ? '#ffc629' : '#eceeec'}"/><path d="M0 262H360V376H0z" fill="#2b3135"/><path d="M168 262H192L300 376H60z" fill="#15181a"/><path d="M178 272h4l3 20h-10zM174 306h12l5 26h-22zM166 346h28l7 30h-42z" fill="#ffc629"/><path d="M14 -70L-40 12H-6L-20 70L40 -14H6Z" transform="translate(180 208) scale(.62)" fill="${sabah ? '#15181a' : '#c9281d'}"/>${Y('OVA FESTİVALİ', 66, 58, '#eceeec')}${Y('PASLI VİTES', 122, 50, '#ffc629')}${Y(s.toLocaleUpperCase('tr'), 420, 38, '#ffc629')}${Y(`Riff, Volta, Piksel, Usta ve ${kop}`, 450, 21, '#eceeec')}${Y(yer, 478, 21, '#a6adb2')}</svg>`;
  };
  return { hazirla, gorev, etiket, bolumSonu, dinle, yeniPerde, ana, sayfa, perde, kararSayfa };
};
