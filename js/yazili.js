/* Yazılıya hazırlık ekranları. app: uygulama.js'in verdiği ortak araçlar */
const YAZILI = app => {
  const { S, $, K, kaydet, karis, bul } = app, Z = () => K().yz, NOK = 'data-git';
  /* 1: MEB 22 Aralık 2026 duyurusu, 1. dönem 2. yazılı. 2: 2. dönem 1. yazılı; yalnız ülke geneli edebiyat sınavının günü belli. 3: 2. dönem 2. yazılı; tarihleri öğrenci girer */
  const TAKVIMLER = { 3: {}, 2: { ede: '2027-04-07' }, 1: { fiz: '2027-01-04', biy: '2027-01-05', tar: '2027-01-05', mat: '2027-01-06', kim: '2027-01-07', cog: '2027-01-07', din: '2027-01-08', ede: '2027-01-08', ing: '2027-01-11' } }, donem = () => app.okul.donem(), sinav = () => app.okul.sinav(), takvim = () => TAKVIMLER[sinav()];
  /* Tarih ve konu seçimi sınav dönemi başına ayrı saklanır */
  const anah = d => d + ['', '2', '3'][sinav() - 1];
  const SURE = 40 * 60, ADET = 7;
  const iki = n => String(n).padStart(2, '0'), gunKodu = (g = new Date()) => `${g.getFullYear()}-${iki(g.getMonth() + 1)}-${iki(g.getDate())}`;
  const gunBasi = () => { const g = new Date(); return new Date(g.getFullYear(), g.getMonth(), g.getDate()).getTime(); };
  const tarih = d => Z().tarih[anah(d)] ?? takvim()[d] ?? '';
  const kalan = d => { const t = tarih(d); if (!t) return null; const [y, a, g] = t.split('-').map(Number); return Math.round((Date.UTC(y, a - 1, g) - Date.UTC(...[new Date()].flatMap(n => [n.getFullYear(), n.getMonth(), n.getDate()]))) / 864e5); };
  const tarihYaz = t => { const [y, a, g] = t.split('-').map(Number); return new Date(y, a - 1, g).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }); };
  const kalanYaz = n => n === null ? 'Tarih girilmedi' : n < 0 ? 'Geçti' : n === 0 ? 'Bugün' : n === 1 ? 'Yarın' : n + ' gün kaldı';
  const sinavlar = () => Object.keys(KONU).map(d => ({ d, n: kalan(d) })).sort((a, b) => (a.n === null ? 1e4 : a.n < 0 ? 1e5 - a.n : a.n) - (b.n === null ? 1e4 : b.n < 0 ? 1e5 - b.n : b.n));
  /* 2. dönem 1. yazılı: 19-25. haftada, 2. yazılı: 26-34. haftada başlayan konular açık. 1. dönem: 16. haftadan sonra ya da son haftada başlayan konular kapalı gelir; öğrenci açabilir */
  const kapali = { mat: ['9.4.1'] };
  const secili = d => Z().konu[anah(d)] || KONU[d].filter(k => [k.h < 16, k.h >= 19 && k.h <= 25, k.h >= 26 && k.h <= 34][sinav() - 1] && !(kapali[d] || []).includes(k.k)).map(k => k.k);
  const sorular = (d, k) => SORU.filter(q => q.d === d && (!k || q.k === k));
  const soru = id => SORU.find(q => q.id === id);
  const durum = (d, k) => { const l = sorular(d, k).filter(q => Z().s[q.id]); return l.length ? Math.round(l.reduce((t, q) => t + Z().s[q.id].p, 0) / l.length * 10) : null; };
  const kacis = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* "0,5" "1/2" "−4" "12 cm" → sayı */
  const oku = s => {
    s = String(s).trim().replace(/[−–]/g, '-').replace(/\s*\/\s*/g, '/').replace(/^([^\d]*[1-9]\d{0,2})((?:[\s.]\d{3})+)(?!\d)/, (_, a, b) => a + b.replace(/[\s.]/g, '')).replace(',', '.');
    const m = s.match(/^[^\d\-.]*(-?\s*\d*\.?\d+)(?:\/(\d+))?(?:\D.*)?$/); if (!m) return NaN;
    return +m[1].replace(/\s/g, '') / (m[2] ? +m[2] : 1);
  };
  const esit = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
  /* 3,33 yazılan cevap 3,3333…'e sayılır: yazılan basamak kadar yuvarlanır (yalnız yanlış açıklaması seçerken) */
  const yuvar = (m, n, v) => { const b = (m.split(/[.,]/)[1] || '').length; return b > 0 && Math.abs(n - v) <= .5 * 10 ** -b; };
  const say = n => String(Math.round(n * 1e4) / 1e4).replace('.', ',').replace('-', '−');
  const renk = d => `style="--r:${DERS[d].renk}"`;
  const geri = (yol, ad) => `<p><button type="button" ${NOK}="${yol}">${ad}</button></p>`;
  const sayfa = h => { S.innerHTML = `<div class="metin yz">${h}</div>`; scrollTo(0, 0); };

  /* ---------- Görevler: günlük listeye motor.js koyar ---------- */
  const yapildi = m => { const b = gunBasi(); return m.k === 'islem' ? (Z().g[m.x]?.t || 0) >= b : sorular(m.d, m.x).some(q => (Z().s[q.id]?.t || 0) >= b); };
  const gecerli = m => !!KONU[m.d] && (m.k === 'islem' ? URET.some(u => u.id === m.x) : sorular(m.d, m.x).length > 0);
  /* Üç hafta içindeki sınavlar için sıralı öneriler: en yakın dersin zayıf konusu, işlem, sonraki ders */
  const gorevUret = () => {
    const yakin = sinavlar().filter(x => x.n !== null && x.n > 0 && x.n <= 21), l = [];
    const konuSec = d => secili(d).filter(k => sorular(d, k).length).map(k => ({ k, p: durum(d, k), h: KONU[d].find(x => x.k === k).h })).sort((a, b) => (a.p ?? -1) - (b.p ?? -1) || b.h - a.h)[0];
    const islemSec = d => URET.filter(u => u.d === d && secili(d).includes(u.k)).sort((a, b) => (Z().g[a.id]?.t || 0) - (Z().g[b.id]?.t || 0))[0];
    const ekle = m => { if (m && l.length < 3 && !l.some(x => x.k === m.k && x.d === m.d && x.x === m.x)) l.push(m); };
    if (!yakin.length) return l;
    const [bir, ...ote] = yakin, k1 = konuSec(bir.d); if (k1) ekle({ k: 'konu', d: bir.d, x: k1.k });
    const mat = (islemSec(bir.d) ? bir : null) || ote.find(x => x.d === 'mat') || yakin.find(x => islemSec(x.d));
    const i = mat && islemSec(mat.d); if (i) ekle({ k: 'islem', d: mat.d, x: i.id });
    const uc = ote.filter(x => x !== mat || ote.length === 1).sort((a, b) => a.n - b.n)[0] || bir, k = konuSec(uc.d);
    if (k) ekle({ k: 'konu', d: uc.d, x: k.k });
    return l;
  };
  const planYenile = () => app.motor.yenile();
  const gorevSatir = m => {
    const ok = yapildi(m), D = DERS[m.d].ad;
    const [ad, alt, yol] = m.k === 'islem' ? [`${D}: ${URET.find(u => u.id === m.x).ad}`, '5 işlem, yaklaşık 5 dakika', `yazili-${m.d}-islem-${m.x}`]
      : [`${D}: ${KONU[m.d].find(k => k.k === m.x).ad}`, '1 açık uçlu soru, yaklaşık 5 dakika', `yazili-${m.d}-konu-${KONU[m.d].findIndex(k => k.k === m.x)}`];
    return `<a class="bolum gorev ${ok ? 'tamam' : ''}" href="#${yol}" ${renk(m.d)}><span class="kutucuk" aria-hidden="true">${ok ? '✓' : ''}</span><span><strong>${ad}</strong><small>${ok ? 'Bugün yapıldı' : alt}</small></span></a>`;
  };
  const anaBolum = () => {
    const l = sinavlar().filter(x => x.n !== null && x.n >= 0); if (!l.length) return '';
    const a = Z().a, dn = l[0].n <= 4 && l[0].n > 0 && !a && secili(l[0].d).length && !Z().d.some(r => r.d === l[0].d);
    return `<section class="bant yazili"><div class="ic"><h2>Yazılıya hazırlık</h2><p class="alt-yazi">Sıradaki sınav: <b>${DERS[l[0].d].ad}</b>, ${tarihYaz(tarih(l[0].d))} (${kalanYaz(l[0].n).toLocaleLowerCase('tr')}).</p>${a ? `<p><a class="dugme ana" href="#yazili-${a.d}-deneme">Yarım kalan ${DERS[a.d].ad} denemesi</a></p>` : ''}${dn ? `<p><a class="dugme" href="#yazili-${l[0].d}-deneme">${DERS[l[0].d].ad} denemesi çöz (40 dakika)</a></p>` : ''}<div class="sira" style="margin-top:16px"><button type="button" ${NOK}="yazili">Bütün sınavlar ve denemeler</button></div></div></section>`;
  };

  /* ---------- Sınav listesi ---------- */
  const liste = () => {
    const l = sinavlar(), gelecek = l.filter(x => x.n === null || x.n >= 0), gecen = l.filter(x => x.n !== null && x.n < 0), b = gorevUret();
    const kart = x => { const son = Z().d.filter(r => r.d === x.d).pop(); return `<a class="bolum" href="#yazili-${x.d}" ${renk(x.d)}><span class="gun"><b>${x.n === null ? '?' : x.n < 0 ? '✓' : x.n}</b>${x.n === null || x.n < 0 ? '' : 'gün'}</span><span><strong>${DERS[x.d].ad}</strong><small>${tarih(x.d) ? tarihYaz(tarih(x.d)) : 'Tarih girilmedi'}${x.d === ['mat', 'ede'][sinav() - 1] && tarih(x.d) === takvim()[x.d] ? ' · ülke geneli' : ''}</small><small>${son ? `Son deneme: ${son.p}/100` : 'Henüz deneme çözülmedi'}</small></span></a>`; };
    sayfa(`${geri('', 'Garaja dön')}<h2>Yazılıya hazırlık</h2>
<p class="alt-yazi">Yazılılarda cevabı sen oluşturursun. Buradaki sorular da öyle: önce çöz, sonra örnek cevap ve puanlama anahtarıyla kendini değerlendir.</p>
${b.length ? `<h3>Sıradaki çalışmalar</h3><div class="liste">${b.map(gorevSatir).join('')}</div>` : ''}
<h3>Sınavlar</h3><div class="liste">${gelecek.map(kart).join('') || '<p>Bu dönemin sınavları bitti. Çalışmaya aşağıdan devam edebilirsin.</p>'}</div>
${gecen.length ? `<h3>Geçen sınavlar</h3><div class="liste">${gecen.map(kart).join('')}</div>` : ''}
<p class="giris" style="margin-top:22px">${sinav() === 3 ? 'Bunlar 2. dönemin 2. yazılıları. Günleri bu sürüm hazırlanırken açıklanmamıştı. Okulun duyurunca dersin sayfasından gir, günlük görevler ona göre ayarlanır.' : sinav() === 2 ? 'Bunlar 2. dönemin 1. yazılıları. Ülke geneli edebiyat sınavının günü MEB takviminden alındı; diğer günler bu sürüm hazırlanırken açıklanmamıştı. Okulun duyurunca dersin sayfasından gir, günlük görevler ona göre ayarlanır.' : 'Tarihler MEB\'in 22 Aralık 2026 duyurusundan alındı. Okulun farklı bir gün açıklarsa dersin sayfasından değiştir.'}</p>`);
  };

  /* ---------- Ders sayfası ---------- */
  /* Bu dönemin öğeleri önde, diğer dönem kapalı bir listede */
  const grupla = (l, h, yaz) => { const bu = l.filter(x => (h(x) >= 19 ? 2 : 1) === donem()), o = l.filter(x => !bu.includes(x)); return yaz(bu) + (o.length ? `<details class="diger"><summary>${donem() === 2 ? 1 : 2}. dönem: ${o.length} başlık</summary>${yaz(o)}</details>` : ''); };
  const dersSayfa = d => {
    const sec = secili(d), son = Z().d.filter(r => r.d === d).slice(-3).reverse(), n = kalan(d), U = URET.filter(u => u.d === d), havuz = sorular(d).filter(q => sec.includes(q.k)).length, a = Z().a?.d === d;
    sayfa(`${geri('yazili', 'Bütün sınavlar')}<h2>${DERS[d].ad} yazılısı</h2><p class="alt-yazi"><b>${kalanYaz(n)}</b>${tarih(d) ? ' · ' + tarihYaz(tarih(d)) : ''}</p>
<label class="alan">Sınav tarihi<input type="date" id="trh" value="${tarih(d)}"></label>
<h3>Deneme sınavı</h3><p>${Math.min(ADET, havuz)} açık uçlu soru, 40 dakika. Kâğıt kalem kullan; sonunda puanlama anahtarıyla kendini puanla.</p>
<div class="sira"><button type="button" class="ana" id="dnm" ${havuz ? '' : 'disabled'}>${a ? 'Denemeye devam et' : 'Denemeye başla'}</button></div>${havuz ? '' : '<p class="giris">Önce aşağıdan en az bir konu seç.</p>'}
${son.length ? `<p class="giris" style="margin-top:12px">Son denemeler: ${son.map(r => `<b>${r.p}/100</b> (${new Date(r.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}, ${Math.max(1, Math.round(r.s / 60))} dk)`).join(' · ')}</p>` : ''}
${U.length ? `<h3>İşlem antrenmanı</h3><p>Önce çözülmüş bir örnek, sonra değişen sayılarla beş soru.</p>${grupla(U, u => KONU[d].find(k => k.k === u.k).h, l => `<div class="liste">${l.map(u => { const g = Z().g[u.id]; return `<a class="bolum tek" href="#yazili-${d}-islem-${u.id}"><span><strong>${u.ad}</strong><small>${g?.n ? `${g.n} işlemde ${g.d} doğru` : 'Henüz çalışılmadı'}</small></span></a>`; }).join('')}</div>`)}` : ''}
<h3>Konular</h3><p>Öğretmeninin duyurduğu konular işaretli kalsın; deneme ve günlük görevler bunlardan seçilir.</p>
<div class="konular">${grupla(KONU[d], k => k.h, l => l.map(k => { const i = KONU[d].indexOf(k), p = durum(d, k.k); return `<div class="konu"><label><input type="checkbox" value="${k.k}" ${sec.includes(k.k) ? 'checked' : ''}><span><strong>${k.ad}</strong><small>${/^\d/.test(k.k) ? 'Öğrenme çıktısı ' : ''}${k.k}${p === null ? '' : ` · açık uçlu ortalaman %${p}`}</small></span></label><span class="sira"><a class="dugme" href="#yazili-${d}-konu-${i}">Soru çöz</a>${k.b.map((b, j) => `<a class="dugme" href="#${b}">Konuya bak${k.b.length > 1 ? ' ' + (j + 1) : ''}</a>`).join('')}</span></div>`; }).join(''))}</div>
<p class="giris">Açık uçlu puanlarını sen verirsin; bölüm testleri ve işlemler otomatik puanlanır.</p>`);
    $('#trh').onchange = e => { Z().tarih[anah(d)] = e.target.value; planYenile(); kaydet(); dersSayfa(d); };
    $('.konular').onchange = () => { Z().konu[anah(d)] = [...S.querySelectorAll('.konular input:checked')].map(x => x.value); planYenile(); kaydet(); const y = scrollY; dersSayfa(d); scrollTo(0, y); };
    $('#dnm').onclick = () => { location.hash = `yazili-${d}-deneme`; };
  };

  /* ---------- Ortak: soru ve puanlama ---------- */
  const soruHTML = (q, c, bas) => `<p class="giris">${bas}</p><div class="soru acik">${q.s}</div>${q.kutu.length ? `<div class="kutular">${q.kutu.map(([e], i) => `<label>${e}<input type="text" inputmode="text" autocomplete="off" data-i="${i}" value="${kacis(c.k[i] || '')}"></label>`).join('')}</div>` : ''}<label class="alan">Çözümün${q.kutu.length ? ' (deftere de yazabilirsin)' : ''}<textarea class="cevap" placeholder="Buraya ya da defterine yaz">${kacis(c.m)}</textarea></label>`;
  const soruDinle = (el, c, son = () => { }) => { el.oninput = e => { if (e.target.dataset.i != null) c.k[+e.target.dataset.i] = e.target.value; else if (e.target.classList.contains('cevap')) c.m = e.target.value.slice(0, 4000); son(); }; };
  const kutuDurum = (q, c) => q.kutu.map(([, v], i) => (c.k[i] || '').trim() ? esit(oku(c.k[i]), v) : null);
  const ilkIsaret = (q, c) => { const k = kutuDurum(q, c); return q.o.map(o => o[2] != null && k[o[2]] === true); };
  const puanla = (q, r) => q.o.reduce((t, o, i) => t + (r[i] ? o[0] : 0), 0);
  const puanHTML = (q, c, r, bas) => {
    const k = kutuDurum(q, c);
    return `<p class="giris">${bas}</p><details class="soruyu"><summary>Soruyu göster</summary><div class="soru acik">${q.s}</div></details>
${c.m.trim() || k.some(x => x !== null) ? `<h3>Senin cevabın</h3><div class="senin">${q.kutu.map(([e, v], i) => k[i] === null ? '' : `<p>${e}: <b>${kacis(c.k[i])}</b> <span class="${k[i] ? 'ok' : 'yok'}">${k[i] ? 'doğru' : `yanlış, doğrusu ${say(v)}`}</span></p>`).join('')}${c.m.trim() ? `<p class="yazi">${kacis(c.m)}</p>` : ''}</div>` : '<p>Bu soruya ekranda cevap yazmadın. Defterindeki çözümle karşılaştır.</p>'}
<h3>Örnek cevap</h3><div class="ornek">${q.c}</div>
<h3>Puanlama anahtarı</h3><p>Cevabında gerçekten bulunan maddeleri işaretle. Aynı sözcükler şart değil, aynı anlam yeter.</p>
<div class="olcut">${q.o.map((o, i) => `<label><input type="checkbox" data-o="${i}" ${r[i] ? 'checked' : ''}><span>${o[1]}</span><b>${o[0]} puan</b></label>`).join('')}</div><p class="toplam" aria-live="polite">Bu sorudan: <b>${puanla(q, r)}/10</b></p>`;
  };
  const puanDinle = (el, q, r, son = () => { }) => { el.onchange = e => { if (e.target.dataset.o == null) return; r[+e.target.dataset.o] = e.target.checked; $('.toplam', el).innerHTML = `Bu sorudan: <b>${puanla(q, r)}/10</b>`; son(); }; };
  const isle = (q, r) => { const e = Z().s[q.id]; Z().s[q.id] = { p: puanla(q, r), n: (e?.n || 0) + 1, t: Date.now() }; app.motor.disCevap(q.id, puanla(q, r) >= 7); app.rapor.acik(q.d, puanla(q, r)); };

  /* ---------- Konudan tek soru ---------- */
  const konuCoz = (d, i, onceki) => {
    const k = KONU[d][i]; if (!k) return dersSayfa(d);
    const l = sorular(d, k.k).filter(q => q.id !== onceki || sorular(d, k.k).length === 1).sort((a, b) => (Z().s[a.id]?.t || 0) - (Z().s[b.id]?.t || 0)), q = l[0], c = { m: '', k: [] }, r = [];
    const f = app.cerceve(DERS[d].renk, 2, `yazili-${d}`, 'Ders'); f.geri.hidden = true;
    let el = f.yeni(), asama = 0; f.dolum(0); el.innerHTML = soruHTML(q, c, `${DERS[d].ad} · ${k.ad}`); soruDinle(el, c); f.ileri.textContent = 'Cevabı gör';
    f.ileri.onclick = () => {
      if (asama === 0) { asama = 1; r.push(...ilkIsaret(q, c)); el = f.yeni(); f.dolum(1); el.innerHTML = puanHTML(q, c, r, 'Şimdi kendini değerlendir'); puanDinle(el, q, r); f.ileri.textContent = 'Puanı kaydet'; return; }
      isle(q, r); kaydet(); const p = puanla(q, r), eks = q.o.filter((_, j) => !r[j]).map(o => o[1]);
      sayfa(`<h2>${k.ad}</h2><p class="puan kucuk-puan">${p}/10</p>${eks.length ? `<p>Cevabında eksik kalanlar:</p><ul>${eks.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p>Puanlama anahtarındaki her madde cevabında var.</p>'}<div class="sira"><button type="button" class="ana" id="bsk">Başka soru</button>${k.b.map(b => `<a class="dugme" href="#${b}">Konuya bak: ${bul(b).ad}</a>`).join('')}<button type="button" ${NOK}="yazili-${d}">Derse dön</button><button type="button" ${NOK}="">Garaja dön</button></div>`);
      $('#bsk').onclick = () => konuCoz(d, i, q.id);
    };
  };

  /* ---------- İşlem antrenmanı ---------- */
  const rast = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const uret = u => { for (; ;) { const x = u.uret(rast); if (x) { if (x.c.length === 1) x.y = x.y.filter(y => !esit(y[0], x.c[0][1])); return x; } } };
  const adim = x => x.coz ? `<ol class="cozum">${x.coz.map(s => `<li>${s}</li>`).join('')}</ol>` : `<p>${x.x}</p>`;
  /* Sayı yazılan soru: kontrol eder, yanlışsa yazılan sayının hangi hatadan çıktığını söyler */
  const sayisal = (el, x, f, bas, ipucu, sonAd, son, ilerle) => {
    let bitti = false; f.ileri.hidden = false; f.ileri.textContent = 'Kontrol et';
    el.innerHTML = `<p class="giris">${bas}</p><div class="soru acik"><div>${x.s}</div></div><div class="kutular">${x.c.map(([e], j) => `<label>${e}<input type="text" autocomplete="off" data-i="${j}"></label>`).join('')}</div>${ipucu ? `<details class="soruyu"><summary>İlk adımı göster</summary><p>${x.coz[0]}</p></details>` : ''}<div class="ac" aria-live="polite"></div>`;
    const kontrol = () => {
      if (bitti) return ilerle();
      const g = [...el.querySelectorAll('input')], v = g.map(e => oku(e.value));
      if (v.some(Number.isNaN)) { $('.ac', el).innerHTML = '<div class="acikla"><p>Her kutuya bir sayı yaz. Kesir için 3/4, ondalık için 0,75 yazabilirsin.</p></div>'; return; }
      const ok = x.c.map(([, c], j) => esit(v[j], c)), hepsi = ok.every(Boolean); bitti = true;
      g.forEach((e, j) => { e.disabled = true; e.classList.add(ok[j] ? 'dogru' : 'yanlis'); });
      const ned = hepsi ? null : v.map((n, j) => ok[j] ? null : x.y.find(y => esit(n, y[0]) || yuvar(g[j].value, n, y[0]))).find(Boolean);
      hepsi ? Ses.dogru() : Ses.yanlis();
      $('.ac', el).innerHTML = `<div class="acikla"><p><b>${hepsi ? 'Doğru.' : `Doğru cevap: ${x.c.map(([e, c]) => (x.c.length > 1 ? e + ' ' : '') + say(c)).join(', ')}.`}</b>${ned ? ' ' + ned[1] : ''}</p>${hepsi && x.coz ? '' : adim(x)}</div>`;
      $('.ac', el).scrollIntoView({ block: 'nearest' }); f.ileri.textContent = sonAd; son(hepsi, ned || null);
    };
    el.onkeydown = e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); kontrol(); } };
    f.ileri.onclick = kontrol;
  };
  const islem = (d, id) => {
    const u = URET.find(x => x.id === id && x.d === d); if (!u) return dersSayfa(d);
    const N = 5, f = app.cerceve(DERS[d].renk, N + 1, `yazili-${d}`, 'Ders'), gorulen = []; f.geri.hidden = true; let i = 0, dogru = 0;
    const yeni = () => { let x, t = 0; do x = uret(u); while (gorulen.includes(x.s) && ++t < 40); gorulen.push(x.s); return x; };
    const ornek = yeni(); let el = f.yeni(); f.dolum(0);
    el.innerHTML = `<h2>${u.ad}</h2><p class="giris">Çözülmüş örnek</p><div class="soru acik"><div>${ornek.s}</div></div>${adim(ornek)}`; f.ileri.textContent = 'Şimdi sen';
    const sor = () => {
      const x = yeni(); el = f.yeni(); f.dolum(i);
      sayisal(el, x, f, `İşlem ${i} / ${N}`, i === 1, i === N ? 'Bitir' : 'Sonraki', (hepsi, ned) => { app.rapor.cevap(d, hepsi, islemTuru(ned?.[1])); if (hepsi) dogru++; const s = Z().g[u.id] || { d: 0, n: 0 }; Z().g[u.id] = { d: s.d + hepsi, n: s.n + 1, t: Date.now() }; app.motor.disCevap(u.id, hepsi); kaydet(); }, ilerle);
    };
    const ilerle = () => {
      if (++i <= N) return sor();
      sayfa(`<h2>${u.ad}</h2><p class="puan kucuk-puan">${dogru}/${N}</p><p>${dogru === N ? 'Bu işlem türü oturmuş görünüyor. Birkaç gün sonra yeniden dene.' : dogru >= 3 ? 'Yöntem doğru, hatalar işlem sırasında. Bir tur daha faydalı olur.' : 'Önce konuya kısa bir göz atıp sonra yeniden dene.'}</p><div class="sira"><button type="button" class="ana" id="bir">Beş işlem daha</button>${KONU[d].find(k => k.k === u.k).b.map(b => `<a class="dugme" href="#${b}">Konuya bak: ${bul(b).ad}</a>`).join('')}<button type="button" ${NOK}="yazili-${d}">Derse dön</button><button type="button" ${NOK}="">Garaja dön</button></div>`);
      $('#bir').onclick = () => islem(d, id);
    };
    f.ileri.onclick = ilerle;
  };

  /* ---------- Deneme sınavı ---------- */
  const denemeKur = d => {
    const sec = secili(d), once = q => Z().s[q.id]?.t || 0, l = [];
    /* Önce her konudan bir soru (en uzun süredir görülmeyen), sonra yeni konulardan tamamla */
    const kume = karis(sec).map(k => ({ h: KONU[d].find(x => x.k === k)?.h || 0, q: karis(sorular(d, k)).sort((a, b) => once(a) - once(b)) })).filter(x => x.q.length).sort((a, b) => b.h - a.h);
    while (l.length < ADET && kume.some(x => x.q.length)) kume.forEach(x => { if (l.length < ADET && x.q.length) l.push(x.q.shift()); });
    const sira = KONU[d].map(k => k.k); l.sort((a, b) => sira.indexOf(a.k) - sira.indexOf(b.k));
    return { d, q: l.map(q => q.id), i: 0, s: 0, b: 'coz', c: Object.fromEntries(l.map(q => [q.id, { m: '', k: [] }])), r: {} };
  };
  let saat = null; const durdur = () => { clearInterval(saat); saat = null; if (Z().a) kaydet(); };
  const deneme = d => {
    let a = Z().a; if (a) { a.q = a.q.filter(soru); if (!a.q.length) a = Z().a = null; else a.i = Math.min(a.i, a.q.length - 1); }
    if (a && a.d !== d) {
      sayfa(`<h2>Yarım bir denemen var</h2><p>${DERS[a.d].ad} denemesi bitmedi. Yeni denemeye başlarsan o denemenin cevapları silinir; önceki puanların kalır.</p><div class="sira"><a class="dugme ana" href="#yazili-${a.d}-deneme">${DERS[a.d].ad} denemesine dön</a><button type="button" id="sil">${DERS[d].ad} denemesine başla</button></div>`);
      $('#sil').onclick = () => { Z().a = null; kaydet(); deneme(d); }; return;
    }
    if (!a) { a = denemeKur(d); if (!a.q.length) return dersSayfa(d); Z().a = a; kaydet(); }
    const N = a.q.length, f = app.cerceve(DERS[d].renk, N, `yazili-${d}`, 'Ara ver'); f.geri.textContent = 'Önceki';
    const sayac = document.createElement('p'); sayac.className = 'sayac'; $('.cubuk').after(sayac);
    const saatYaz = () => { const k = SURE - Math.floor(a.s); sayac.textContent = a.b === 'puan' ? `Puanlama · ${Math.max(1, Math.round(a.s / 60))} dakikada çözdün` : k > 0 ? `Kalan süre ${iki(Math.floor(k / 60))}:${iki(k % 60)}` : 'Süre doldu. İstersen bitir, istersen devam et.'; };
    const goster = () => {
      const q = soru(a.q[a.i]), c = a.c[q.id] ||= { m: '', k: [] }, el = f.yeni(); f.dolum(a.i); f.geri.hidden = a.i === 0; saatYaz();
      if (a.b === 'coz') { el.innerHTML = soruHTML(q, c, `Soru ${a.i + 1} / ${N} · ${KONU[d].find(k => k.k === q.k).ad}`); soruDinle(el, c, kaydet); f.ileri.textContent = a.i === N - 1 ? 'Sınavı bitir' : 'Sonraki soru'; }
      else { const r = a.r[q.id] ||= ilkIsaret(q, c); el.innerHTML = puanHTML(q, c, r, `Puanlama ${a.i + 1} / ${N}`); puanDinle(el, q, r, kaydet); f.ileri.textContent = a.i === N - 1 ? 'Sonucu gör' : 'Sonraki soru'; }
      kaydet();
    };
    const bitir = () => {
      const top = a.q.reduce((t, id) => t + puanla(soru(id), a.r[id] || []), 0), p = Math.round(top / (N * 10) * 100), s = { d, p, s: Math.round(a.s), t: Date.now() };
      a.q.forEach(id => isle(soru(id), a.r[id] || [])); Z().d.push(s); Z().d = Z().d.slice(-60); Z().a = null; durdur(); kaydet();
      const zayif = [...new Set(a.q.filter(id => puanla(soru(id), a.r[id] || []) < 7).map(id => soru(id).k))].map(k => KONU[d].find(x => x.k === k));
      sayfa(`<h2>${DERS[d].ad} denemesi</h2><p class="puan kucuk-puan">${p}/100</p><p>${Math.max(1, Math.round(s.s / 60))} dakikada çözdün. Bu puanı kendin verdin; öğretmeninin puanı farklı olabilir.</p><div class="tablo"><table><thead><tr><th>Soru</th><th>Konu</th><th>Puan</th></tr></thead><tbody>${a.q.map((id, i) => `<tr><th>${i + 1}</th><td>${KONU[d].find(k => k.k === soru(id).k).ad}</td><td>${puanla(soru(id), a.r[id] || [])}/10</td></tr>`).join('')}</tbody></table></div>
${zayif.length ? `<h3>Önce bunlara dön</h3><div class="liste">${zayif.slice(0, 3).map(k => `<a class="bolum tek" href="#${k.b[0]}"><span><strong>${k.ad}</strong><small>Konu anlatımı: ${bul(k.b[0]).ad}</small></span></a>`).join('')}</div>` : '<p>Her sorudan 7 ve üzeri aldın.</p>'}<div class="sira" style="margin-top:18px"><button type="button" class="ana" ${NOK}="yazili-${d}">Derse dön</button><button type="button" ${NOK}="">Garaja dön</button></div>`);
    };
    const sor = bos => {
      f.geri.hidden = false; f.geri.textContent = 'Sorulara dön'; const el = f.yeni();
      el.innerHTML = `<h2>Sınavı bitiriyor musun?</h2><p>${bos ? `Ekranda boş görünen ${bos} soru var. Deftere çözdüysen sorun değil.` : 'Bütün sorulara cevap yazdın.'}</p><p>Bitirince örnek cevapları görür ve kendini puanlarsın.</p>`; f.ileri.textContent = 'Bitir ve puanla';
      f.geri.onclick = () => { baglan(); goster(); }; f.ileri.onclick = () => { a.b = 'puan'; a.i = 0; clearInterval(saat); saat = null; baglan(); goster(); };
    };
    const baglan = () => {
      f.geri.textContent = 'Önceki'; f.geri.onclick = () => { if (a.i > 0) { a.i--; goster(); } };
      f.ileri.onclick = () => { if (a.i < N - 1) { a.i++; goster(); } else if (a.b === 'coz') sor(a.q.filter(id => !a.c[id].m.trim() && !a.c[id].k.some(x => (x || '').trim())).length); else bitir(); };
    };
    baglan(); goster();
    if (a.b === 'coz') { let son = Date.now(); saat = setInterval(() => { const n = Date.now(); if (!document.hidden) a.s += Math.min(5, (n - son) / 1000); son = n; saatYaz(); if (Math.floor(a.s) % 10 === 0) kaydet(); }, 1000); }
  };

  /* ---------- Yedek ---------- */
  const yedek = mesaj => {
    /* Gömülü sayfada (iframe) tarayıcı indirmeyi engeller; orada yalnız kod kopyalanır */
    const cerceveli = self !== top, o = K(), kod = KAYIT.kod(o), ozet = x => `${Object.keys(x.b).length} bölüm, ${x.y.length} yanlış soru, ${Object.keys(x.yz.s).length} açık uçlu soru, ${x.yz.d.length} deneme`;
    sayfa(`${geri('', 'Garaja dön')}<h2>Yedekle ve geri yükle</h2>${mesaj ? `<div class="acikla" role="status"><p>${mesaj}</p></div>` : ''}
<p class="alt-yazi">İlerlemen yalnızca bu tarayıcıda durur. Telefon değiştirirsen ya da tarayıcı verisi silinirse yedekten geri yüklersin. Yedekte adın yoktur; yazılı denemesinin ortasındaysan yazdığın cevaplar da yedeğe girer.</p>
<h3>Yedek al</h3><p>Şu an: ${ozet(o)}.${o.yt ? ` Son yedek: ${new Date(o.yt).toLocaleDateString('tr-TR')}.` : ''}</p><div class="sira">${cerceveli ? '' : '<button type="button" class="ana" id="ind">Dosya olarak indir</button>'}<button type="button" id="kop">Kodu kopyala</button></div><label class="alan">Yedek kodu<textarea id="kod" readonly rows="3"></textarea></label>
<h3>Geri yükle</h3><label class="alan">Yedek dosyası<input type="file" id="dsy" accept=".txt,text/plain"></label><label class="alan">ya da yedek kodunu yapıştır<textarea id="gir" rows="3"></textarea></label><div class="sira"><button type="button" id="bak">Yedeği kontrol et</button></div><div id="son" aria-live="polite"></div>
${KAYIT.oku(KAYIT.ONCEKI) ? '<h3>Son geri yüklemeyi geri al</h3><p>Geri yüklemeden önceki ilerlemen saklandı.</p><button type="button" id="al">Önceki ilerlemeye dön</button>' : ''}`);
    $('#kod').value = kod;
    const alindi = b => { K().yt = Date.now(); kaydet(); b.textContent = b.id === 'ind' ? 'İndirildi' : 'Kopyalandı'; };
    if (!cerceveli) $('#ind').onclick = e => { const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([kod], { type: 'text/plain' })); l.download = `garaj9-yedek-${gunKodu()}.txt`; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 4000); alindi(e.target); };
    $('#kop').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(kod); alindi(b); } catch (x) { $('#kod').select(); b.textContent = 'Seçildi, elle kopyala'; } };
    const bak = m => {
      const el = $('#son'); let y; try { y = KAYIT.coz(m); } catch (e) { el.innerHTML = `<div class="acikla"><p><b>Yüklenemedi.</b> ${e instanceof SyntaxError ? 'Kod okunamadı.' : kacis(e.message)} İlerlemen değişmedi.</p></div>`; return; }
      el.innerHTML = `<div class="acikla"><p><b>Yedekte:</b> ${ozet(y)}.</p><p><b>Şu an:</b> ${ozet(K())}.</p><p>Geri yükleyince yedektekiler şu ankinin yerine geçer. Şu anki ilerlemen saklanır, istersen geri alırsın.</p><button type="button" class="ana" id="yuk">Yedeği geri yükle</button></div>`;
      $('#yuk').onclick = () => { if (!KAYIT.yaz(KAYIT.ONCEKI, JSON.stringify(K()))) { el.innerHTML = '<div class="acikla"><p>Şu anki ilerleme saklanamadı, bu yüzden geri yükleme yapılmadı. Tarayıcının depolama izni kapalı olabilir.</p></div>'; return; } app.degistir(y); yedek('Yedek geri yüklendi.'); };
    };
    $('#bak').onclick = () => bak($('#gir').value);
    $('#dsy').onchange = async e => { const d = e.target.files[0]; if (d) bak(d.size > 2e6 ? '' : await d.text()); };
    const al = $('#al'); if (al) al.onclick = () => { let x; try { x = KAYIT.temizle(JSON.parse(KAYIT.oku(KAYIT.ONCEKI))); } catch (e) { return; } KAYIT.yaz(KAYIT.ONCEKI, JSON.stringify(K())); app.degistir(x); yedek('Önceki ilerlemene döndün.'); };
  };

  return {
    anaBolum, durdur, yedek: () => yedek(), kalan, tarih, tarihYaz, anah, resmi: d => takvim()[d] || '', gorevSatir, sinavGorev: gorevUret, sinavYapildi: yapildi, sinavGecerli: gecerli,
    arac: { sayisal, uret, soruHTML, soruDinle, ilkIsaret, puanHTML, puanDinle, puanla },
    ac(h) { const [, d, t, x] = h.split('-'); if (!d || !KONU[d]) return liste(); if (t === 'deneme') return deneme(d); if (t === 'konu') return konuCoz(d, +x); if (t === 'islem') return islem(d, x); dersSayfa(d); }
  };
};
