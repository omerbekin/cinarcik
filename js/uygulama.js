{
  const S = document.getElementById('sahne'), $ = (q, k = S) => k.querySelector(q);
  /* kayıt: b = bölüm sonuçları {i: ilk puan, p: en iyi, n: deneme, t: tarih}, y = yanlış sorular, k = kalınan yer (ayrıntı: kayit.js) */
  let K = KAYIT.ac();
  const kaydet = () => KAYIT.yaz(KAYIT.ANAHTAR, JSON.stringify(K));
  Ses.kapat(K.sessiz);
  const bul = id => BOLUM.find(b => b.id === id);
  const karis = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bitenler = () => BOLUM.filter(b => K.b[b.id]);
  const hareketAz = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Okul haftası: 14 Eylül 2026 = 1. hafta, 16-20 Kasım ara tatil */
  const okulHaftasi = () => {
    const g = new Date(), h = Math.floor((new Date(g.getFullYear(), g.getMonth(), g.getDate()) - new Date(2026, 8, 14)) / 6048e5 + .01) + 1;
    return h < 1 || h > 19 ? null : h >= 10 ? h - 1 : h;
  };

  /* ---------- Çizimler ---------- */
  const YUZ = { R: ['Riff', '#d9241c', 'M8 20Q8 4 22 4T36 20V32H32V18Q22 14 12 18V32H8z'], V: ['Volta', '#1167d8', 'M8 18Q10 2 24 5Q38 4 36 18Q22 10 8 18z'], P: ['Piksel', '#178a34', 'M9 17Q12 5 22 6T35 17Q22 13 9 17z'], U: ['Usta', '#77675f', 'M7 17H40V13H35Q34 4 22 4T9 13z'] };
  const yuz = k => `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M4 44Q4 35 14 35H30Q40 35 40 44z" fill="${YUZ[k][1]}"/><rect x="10" y="10" width="24" height="27" rx="8" fill="#ffd23c"/><circle cx="17" cy="23" r="2.2" fill="#1b1413"/><circle cx="27" cy="23" r="2.2" fill="#1b1413"/><path d="M16 29Q22 ${k === 'V' ? 35 : 32} 28 29" stroke="#1b1413" stroke-width="2" fill="none"/>${k === 'P' ? '<path d="M12.500 23a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0M22.500 23a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0" fill="none" stroke="#1b1413" stroke-width="1.600"/>' : ''}${k === 'U' ? '<path d="M14 27Q22 23 30 27V31Q22 27 14 31z" fill="#e9e2dc"/>' : ''}<path d="${YUZ[k][2]}" fill="${{ R: '#3a1a10', V: '#7a3cc4', P: '#1b1413', U: '#d9241c' }[k]}"/></svg>`;

  /* Tuğla araba: satır = [y, ilk sütun, son sütun, renk]; alttan yukarı dolar */
  const TUGLA = [];
  [[6, 7, 17, '#8f1511'], [6, 0, 3, '#2b2220'], [6, 21, 24, '#2b2220'], [5, 7, 17, '#d9241c'], [5, 0, 3, '#d9241c'], [5, 21, 24, '#d9241c'], [4, 0, 24, '#f4f0ea'], [3, 1, 23, '#d9241c'], [2, 6, 18, 'c'], [1, 7, 17, 'c'], [0, 8, 16, '#d9241c']].forEach(([y, a, b, r]) => {
    for (let x = a; x < b; x += 2) { const w = Math.min(2, b - x), kenar = x === a || x + w >= b || x === 12; TUGLA.push([x, y, w, r === 'c' ? (kenar ? '#d9241c' : '#a7dcf5') : r]); }
  });
  const garaj = () => {
    const s = motor.say(), sira = x => 14 + Math.round((TUGLA.length - 14) * x / BOLUM.length), n = sira(s.tamam), boyali = sira(s.ogrenildi), krom = sira(s.kalici), G = 22, H = 19, x0 = 118, y0 = 92;
    const t = TUGLA.map(([x, y, w, r], i) => {
      const X = x0 + x * G, Y = y0 + y * H, W = w * G, d = i < n;
      return d ? `<g fill="${i < boyali ? r : 'var(--astar)'}"><rect x="${X}" y="${Y}" width="${W - 1}" height="${H - 1}"/>${Array.from({ length: w }, (_, j) => `<rect x="${X + j * G + 5}" y="${Y - 4}" width="12" height="4"/>`).join('')}<path d="M${X} ${Y + H - 5}h${W - 1}v4h${1 - W}z" fill="#0003"/>${i >= 14 && i < krom ? `<path d="M${X} ${Y}h${W - 1}v4h${1 - W}z" fill="#dbe3e8"/><path d="M${X} ${Y + 4}h${W - 1}v3h${1 - W}z" fill="#7d8e9b"/>` : ''}</g>` : `<rect x="${X + 1}" y="${Y + 1}" width="${W - 3}" height="${H - 3}" fill="#0000000f" stroke="var(--hayalet)" stroke-width="1.500" stroke-dasharray="4 4"/>`;
    }).join('');
    const teker = cx => `<circle cx="${cx}" cy="222" r="36" fill="#1b1413"/><circle cx="${cx}" cy="222" r="20" fill="#cfc6bf"/>${[0, 60, 120].map(a => `<path d="M${cx - 19} 222h38" stroke="#6b605a" stroke-width="5" transform="rotate(${a} ${cx} 222)"/>`).join('')}<circle cx="${cx}" cy="222" r="6" fill="#d9241c"/>`;
    return `<svg class="garaj" viewBox="0 0 780 262" style="--hayalet:light-dark(#8a6400,#c98a86);--astar:light-dark(#b3aaa3,#8b7f79)" role="img" aria-label="Tuğla araba: ${BOLUM.length} bölümün ${s.tamam} tanesi takıldı, ${s.ogrenildi} tanesi boyandı, ${s.kalici} tanesi krom">
<path d="M0 252H780V262H0z" fill="var(--beton)"/>
<g transform="translate(40 26) rotate(-8)"><path d="M14 0h9v78h-9z" fill="#7a4a24"/><path d="M10 -18h17v20h-17z" fill="#1b1413"/><path d="M18 60L-14 138L4 142L18 108L33 142L51 138z" fill="#1b1413"/><path d="M18 76L5 116L18 94L32 116z" fill="#f4f0ea"/><path d="M16 0v100M21 0v100" stroke="#e9e2dc" stroke-width="1"/></g>
<g transform="translate(668 156)"><path d="M0 0h96v96H0z" fill="#1b1413"/><path d="M6 24h84v66H6z" fill="#4a3d38"/><circle cx="48" cy="57" r="27" fill="#1b1413"/><circle cx="48" cy="57" r="9" fill="#77675f"/><path d="M6 6h50v11H6z" fill="#d9b04a"/><circle cx="68" cy="12" r="4.500" fill="#fff"/><circle cx="82" cy="12" r="4.500" fill="#fff"/></g>
<g transform="translate(662 34)" fill="none" stroke="#1b1413" stroke-width="5"><path d="M44 -14v-18M58 -14v-18"/><circle cx="14" cy="36" r="24"/><circle cx="86" cy="36" r="24"/><path stroke="#1167d8" d="M14 36L36 2H72L46 36zM36 2L46 36M86 36L70 -8h13M28 -4h16"/></g>
${t}${teker(x0 + 5 * G)}${teker(x0 + 19 * G)}${n < 52 ? '' : `<path d="M${x0 + 24 * G - 12} ${y0 + 3.200 * H}h13v14h-13z" fill="#fff3b0"/>`}</svg>`;
  };

  /* ---------- Ana sayfa ---------- */
  const satir = (b, ders) => {
    const s = K.b[b.id], d = motor.durum(b.id);
    return `<a class="bolum" href="#${b.id}" style="--r:${DERS[b.d].renk}"><span class="tugla ${d ? d.ad : 'yok'}">${s ? s.p + '/5' : b.id.split('-')[1]}</span><span><strong>${ders ? DERS[b.d].ad + ': ' : ''}${b.ad}</strong><small>${b.merak}</small>${d ? `<small class="dr">${tamirhane.durumYaz(b.id)}</small>` : ''}</span></a>`;
  };
  const gorevSatir = m => {
    if (m.k === 'konu' || m.k === 'islem') return yazili.gorevSatir(m);
    const ok = motor.yapildi(m), b = bul(m.x), [ad, alt, yol] = m.k === 'tamir' ? ['Tamirhane', `${m.x} soru, yaklaşık ${Math.max(2, m.x)} dakika`, 'tamir']
      : m.k === 'bolum' ? [`${DERS[b.d].ad}: ${b.ad}`, 'Okul konusu, yaklaşık 6 dakika', b.id] : [`${DERS[b.d].ad}: ${b.ad}`, motor.durum(b.id)?.kontrol ? 'Boyamak için bir kontrol sorusu' : 'Güçlendir: 3 soru, yaklaşık 3 dakika', 'tamir-' + b.id];
    return `<a class="bolum gorev ${ok ? 'tamam' : ''}" href="#${yol}" style="--r:${b ? DERS[b.d].renk : '#d9241c'}"><span class="kutucuk" aria-hidden="true">${ok ? '✓' : ''}</span><span><strong>${ad}</strong><small>${ok ? 'Bugün yapıldı' : alt}</small></span></a>`;
  };
  const bugunBolum = () => {
    const l = motor.gorevler(); kaydet(); if (!l.length) return '';
    return `<section class="bant bugun"><div class="ic"><h2>Bugün</h2><p class="alt-yazi">${l.every(motor.yapildi) ? 'Bugünlük bu kadar yeter. Yarın yenileri gelir.' : l.length > 1 ? 'Hepsi yaklaşık 15 dakika. Birini yapman da yeter.' : 'Bununla başlayabilirsin.'}</p><div class="liste">${l.map(gorevSatir).join('')}</div></div></section>`;
  };
  const anaSayfa = ac => {
    const h = okulHaftasi(), s = motor.say(), biten = bitenler().length, kalan = K.k && bul(K.k.id);
    const buHafta = h && Object.values(DERS).map(d => [...d.b].reverse().find(b => b.hafta <= h)).filter(Boolean);
    const sirada = kalan || (buHafta || []).find(b => !K.b[b.id]) || BOLUM.find(b => !K.b[b.id]) || BOLUM[0];
    S.innerHTML = `<header class="ust"><div class="ic"><div><h1>Garaj 9</h1>
<p>Paslı Vites grubunun garajına hoş geldin. Bir bölüm yaklaşık 5 dakika: biraz dedikodu, biraz oyun, 5 soru. Her bölüm arabaya parça takar, öğrendikçe parçalar boyanır.</p>
<div class="sira"><a class="dugme ana" href="#${sirada.id}">${kalan ? 'Kaldığın yerden: ' : biten ? 'Sıradaki: ' : 'Başla: '}${sirada.ad}</a><button type="button" id="rast">Rastgele dedikodu</button></div></div>${garaj()}</div></header>
<div class="zemin"><div class="ic"><span><b>${biten}/${BOLUM.length}</b>bölüm takıldı</span><span><b>${s.ogrenildi}</b>öğrenildi</span><span><b>${s.kalici}</b>kalıcı</span><span class="sira"><button type="button" data-git="tamirhane">Tamirhane</button><button type="button" data-git="karne">Karneyi gönder</button><button type="button" data-git="yazili">Yazılılar</button><button type="button" data-git="yedek">Yedek</button></span></div></div>
${bugunBolum()}
${yazili.anaBolum()}
${buHafta ? `<section class="bant hafta"><div class="ic"><h2>Bu hafta okulda bunlar var</h2><div class="liste">${buHafta.map(b => satir(b, true)).join('')}</div></div></section>` : ''}
<section class="bant"><div class="ic"><h2 style="margin-bottom:18px">Tüm dersler</h2>${Object.values(DERS).map(d => `<details id="ders-${d.id}" ${ac === d.id ? 'open' : ''}><summary style="--r:${d.renk}"><span class="tugla">${d.ad[0]}</span><h3>${d.ad}<small>${d.alt}</small></h3><span>${d.b.filter(b => K.b[b.id]).length}/${d.b.length}</span></summary><div class="liste">${d.b.map(b => satir(b)).join('')}</div></details>`).join('')}</div></section>
<footer class="bant" style="padding-top:0"><div class="ic"><p>1. dönem konuları, MEB'in 2026-2027 Anadolu Lisesi 9. sınıf taslak yıllık planlarına ve öğretim programlarına göre sıralandı. Öğretmenin sırası farklı olabilir. Paslı Vites grubu hayalidir; "efsane" ya da "rivayet" denmeyen tarih ve bilim olayları gerçektir.</p><p>İlerlemen bu telefonda, bu tarayıcıda saklanır. ${biten && Date.now() - K.yt > 7 * 864e5 ? (K.yt ? 'Son yedeğin üzerinden bir haftadan fazla geçti.' : 'Henüz yedek almadın.') + ' <a href="#yedek">Yedek al</a>' : ''}</p></div></footer>`;
    $('#rast').onclick = () => { const a = BOLUM.filter(b => !K.b[b.id]); location.hash = karis(a.length ? a : BOLUM)[0].id; };
    if (ac) $('#ders-' + ac)?.scrollIntoView();
  };

  /* ---------- Ortak: şıklı soru ---------- */
  /* neden: 2., 3. ve 4. şıkkın (yanlışların) arkasındaki hata, aynı sırayla */
  const secmeli = (el, siklar, dogru, acik, son, neden) => {
    el.innerHTML = `<div class="sik">${karis(siklar).map(s => `<button type="button">${s}</button>`).join('')}</div><div class="ac" aria-live="polite"></div>`;
    const duz = x => { const o = document.createElement('button'); o.innerHTML = x; return o.innerHTML; }, D = duz(dogru);
    el.onclick = e => {
      const b = e.target.closest('.sik button'); if (!b || b.disabled) return;
      const ok = b.innerHTML === D;
      el.querySelectorAll('.sik button').forEach(x => { x.disabled = true; if (x.innerHTML === D) x.classList.add('dogru'); });
      if (!ok) b.classList.add('yanlis');
      ok ? Ses.dogru() : Ses.yanlis();
      $('.ac', el).innerHTML = !ok && neden ? `<div class="acikla"><p><b>Bu sefer değil.</b> ${neden[siklar.slice(1).findIndex(x => duz(x) === b.innerHTML)] || ''}</p><p><b>Doğrusu:</b> ${acik}</p></div>` : `<div class="acikla"><p><b>${ok ? 'Doğru.' : 'Bu sefer değil.'}</b> ${acik}</p></div>`;
      $('.ac', el).scrollIntoView({ block: 'nearest', behavior: hareketAz ? 'auto' : 'smooth' });
      son(ok);
    };
  };

  /* ---------- Adım türleri: (el, adım, hazır()) ---------- */
  const ADIM = {
    sohbet(el, a, hazir, b) {
      el.innerHTML = `<h2>${b.ad}</h2><p class="giris">${b.merak}</p><div class="akis" aria-live="polite"></div>`;
      const akis = $('.akis', el); let i = 0, z;
      const ekle = () => {
        const [k, ...m] = a.m[i++].split(':'), d = document.createElement('div'); d.className = 'msj u';
        d.innerHTML = yuz(k) + `<div><small>${YUZ[k][0]}</small>${m.join(':').trim()}</div>`; akis.append(d);
        d.scrollIntoView({ block: 'nearest' });
        if (i < a.m.length) z = setTimeout(ekle, 1300); else hazir();
      };
      const hepsi = () => { clearTimeout(z); while (i < a.m.length) { ekle(); clearTimeout(z); } };
      hareketAz ? hepsi() : ekle();
      el.onclick = () => { if (i < a.m.length) { clearTimeout(z); ekle(); } };
      return { gec: () => i < a.m.length ? (hepsi(), true) : false, kapat: () => clearTimeout(z) };
    },
    kart(el, a, hazir) { el.innerHTML = `<h2>${a.h}</h2>${a.x}`; hazir(); },
    ozet(el, a, hazir) { el.innerHTML = `<h2>Cebine koy</h2><ul class="ozet">${a.l.map(x => `<li>${x}</li>`).join('')}</ul>`; hazir(); },
    tahmin(el, a, hazir) { el.innerHTML = `<h2>Tahmin et</h2><p class="soru">${a.q}</p><p class="giris">Puan yok, içinden geleni seç.</p><div class="yer"></div>`; secmeli($('.yer', el), a.o, a.o[0], a.x, hazir); },
    oyun(el, a, hazir) { el.innerHTML = `<h2>${a.h}</h2><p>${a.x}</p><div class="yer"></div>`; OYUN[a.ad]($('.yer', el), a.a); hazir(); },
    ayir(el, a, hazir) {
      const ks = Object.keys(a.k), l = karis(ks.flatMap(k => a.k[k].map(x => [x, k]))); let i = 0, d = 0;
      el.innerHTML = `<h2>${a.h}</h2><div class="parca"></div><div class="kova">${ks.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div><p class="deger" aria-live="polite" style="margin-top:14px"></p>`;
      const p = $('.parca', el), y = $('.deger', el), goster = () => { p.className = 'parca'; p.innerHTML = l[i][0]; };
      goster(); y.textContent = `${l.length} parça var. Hangisi nereye?`;
      $('.kova', el).onclick = e => {
        const k = e.target.dataset.k; if (!k || i >= l.length) return; const ok = k === l[i][1];
        if (ok) { d++; Ses.dogru(); } else Ses.yanlis();
        y.innerHTML = `${ok ? 'Tamam' : 'Yok'}: <b>${l[i][0]}</b> → ${l[i][1]}`; i++;
        if (i < l.length) { goster(); void p.offsetWidth; if (!ok) p.classList.add('salla'); } else { p.textContent = `${d} / ${l.length}`; el.querySelectorAll('.kova button').forEach(b => { b.disabled = true; }); hazir(); }
      };
    },
    sirala(el, a, hazir) {
      let i = 0; el.innerHTML = `<h2>${a.h}</h2><p class="giris">İlk sıradakinden başlayıp sırayla dokun.</p><div class="sik">${karis(a.l).map(x => `<button type="button">${x}</button>`).join('')}</div>`;
      el.onclick = e => {
        const b = e.target.closest('.sik button'); if (!b || b.disabled) return;
        if (b.textContent === a.l[i]) { b.classList.add('dogru'); b.disabled = true; b.textContent = `${++i}. ${b.textContent}`; Ses.dogru(); if (i === a.l.length) { const k = b.parentNode;[...k.children].sort((x, y) => parseInt(x.textContent) - parseInt(y.textContent)).forEach(x => k.append(x)); hazir(); } }
        else { b.classList.remove('salla'); void b.offsetWidth; b.classList.add('salla'); Ses.yanlis(); }
      };
    },
    esle(el, a, hazir) {
      let s = null, n = 0; const kol = j => karis(a.l.map((x, i) => [x[j], i])).map(([t, i]) => `<button type="button" data-j="${j}" data-i="${i}">${t}</button>`).join('');
      el.innerHTML = `<h2>${a.h}</h2><p class="giris">Soldan birine, sonra sağdaki eşine dokun.</p><div class="cift"><div>${kol(0)}</div><div>${kol(1)}</div></div>`;
      $('.cift', el).onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        if (!s || s.dataset.j === b.dataset.j) { s?.classList.remove('sec'); s = b; b.classList.add('sec'); return; }
        const es = a.l[+s.dataset.i][+b.dataset.j] === b.textContent || s.dataset.i === b.dataset.i;
        s.classList.remove('sec');
        if (es) { [s, b].forEach(x => { x.classList.add('dogru'); x.disabled = true; }); Ses.dogru(); if (++n === a.l.length) hazir(); }
        else { b.classList.remove('salla'); void b.offsetWidth; b.classList.add('salla'); Ses.yanlis(); }
        s = null;
      };
    }
  };

  /* ---------- Bölüm oynatıcı ---------- */
  let acik = null;
  const cerceve = (renk, n, cik = '', cikAd = 'Garaj') => {
    S.innerHTML = `<div class="oynat" style="--r:${renk}"><div class="cubuk"><button type="button" id="cik">${cikAd}</button><div class="dilim" aria-hidden="true">${'<i></i>'.repeat(n)}</div><button type="button" id="ses"></button></div><div class="adim"></div><div class="alt"><button type="button" id="geri">Geri</button><button type="button" class="ana" id="ileri">Devam</button></div></div>`;
    const ses = $('#ses'), y = () => { ses.textContent = K.sessiz ? 'Ses kapalı' : 'Ses açık'; }; y();
    ses.onclick = () => { K.sessiz = !K.sessiz; Ses.kapat(K.sessiz); kaydet(); y(); };
    $('#cik').onclick = () => { location.hash = cik; };
    return { dolum: i => S.querySelectorAll('.dilim i').forEach((x, j) => x.classList.toggle('d', j <= i)), geri: $('#geri'), ileri: $('#ileri'),
      yeni() { const e = document.createElement('div'); e.className = 'adim'; $('.adim').replaceWith(e); scrollTo(0, 0); return e; } };
  };
  const oynat = b => {
    const A = b.adim.length, N = A + b.test.length, c = cerceve(DERS[b.d].renk, N);
    let i = 0, cevap = [], kontrol = null;
    if (K.k?.id === b.id) { i = Math.min(K.k.i, N - 1); cevap = K.k.c || []; }
    const goster = () => {
      kontrol?.kapat?.(); kontrol = null; K.k = { id: b.id, i, c: cevap }; kaydet(); c.dolum(i);
      const el = c.yeni(); c.geri.hidden = i === 0 || i > A; c.ileri.hidden = false;
      if (i < A) {
        const a = b.adim[i], serbest = ['sohbet', 'kart', 'ozet', 'oyun'].includes(a.t);
        c.ileri.textContent = a.t === 'sohbet' ? 'Hepsini göster' : serbest ? (i === A - 1 ? 'Teste geç' : 'Devam') : 'Geç';
        kontrol = ADIM[a.t](el, a, () => { c.ileri.textContent = i === A - 1 ? 'Teste geç' : 'Devam'; }, b);
      } else {
        const j = i - A, s = b.test[j]; c.ileri.hidden = true;
        el.innerHTML = `<p class="giris">Soru ${j + 1} / ${b.test.length}</p><p class="soru">${s[0]}</p><div class="yer"></div>`;
        secmeli($('.yer', el), s.slice(1, 5), s[1], s[5], ok => {
          cevap[j] = ok; const y = b.id + ':' + j;
          if (!ok && !K.y.includes(y)) K.y.push(y); K.k = i + 1 < N ? { id: b.id, i: i + 1, c: cevap } : K.k; kaydet();
          c.ileri.hidden = false; c.ileri.textContent = i === N - 1 ? 'Parçayı tak' : 'Sonraki soru';
        }, s[6]);
      }
    };
    c.ileri.onclick = () => { if (kontrol?.gec?.()) { c.ileri.textContent = 'Devam'; return; } if (++i >= N) sonuc(b, cevap.filter(Boolean).length); else goster(); };
    c.geri.onclick = () => { if (i > 0) { i--; goster(); } };
    acik = () => kontrol?.kapat?.(); goster();
  };
  const sonuc = (b, p) => {
    const e = K.b[b.id], ilk = !e; K.b[b.id] = { i: e ? e.i : p, p: Math.max(p, e ? e.p : 0), n: (e ? e.n : 0) + 1, t: Date.now() }; K.k = null; const olay = motor.bolumBitti(b.id, ilk); kaydet();
    const d = DERS[b.d].b, s = d[d.indexOf(b) + 1] || BOLUM.find(x => !K.b[x.id]) || b, dr = motor.durum(b.id);
    S.innerHTML = `<div class="metin sonuc"><h2>${p === 5 ? 'Tam isabet!' : p >= 3 ? 'Parça takıldı' : 'Takıldı, ama vida gevşek'}</h2><p class="puan">${p}/5</p><p>${p === 5 ? 'Grup senin için çaldı.' : p >= 3 ? 'Yanlışların tamirhanede farklı sorularla geri gelecek.' : 'Bir kez daha oynarsan oturur. Kötü bir şey değil, prova böyle olur.'}</p>${garaj()}<p>${ilk ? 'Arabaya yeni parça eklendi.' : 'Bu parça zaten takılıydı, en iyi puanın ' + K.b[b.id].p + '/5.'} ${olay ? 'Yazılı bölümünde çözdüğün soru da sayıldı: parça boyandı.' : dr.ad !== 'tamam' ? '' : dr.kontrol ? 'Boyanması için bir kontrol sorusu kaldı.' : 'Yarın tamirhanede yeniden gelecek; doğru yaptıkça boyanır.'}</p><div class="sira">${dr.kontrol ? `<a class="dugme ana" href="#tamir-${b.id}">Boya: 1 soru</a>` : ''}<a class="dugme ${dr.kontrol ? '' : 'ana'}" href="#${s.id}">Sıradaki: ${s.ad}</a>${p < 5 ? '<button type="button" id="bir">Bir daha oyna</button>' : ''}<button type="button" data-git="karne">Karneyi gönder</button><button type="button" data-git="">Garaja dön</button></div></div>`;
    scrollTo(0, 0); if (p === 5) Ses.riff(); else Ses.dogru();
    const t = $('#bir'); if (t) t.onclick = () => oynat(b);
  };

  /* ---------- Karne ---------- */
  const karne = () => {
    const bt = bitenler(), son7 = bt.filter(b => Date.now() - K.b[b.id].t < 6048e5), ort = l => l.length ? Math.round(l.reduce((t, b) => t + K.b[b.id].i, 0) / l.length * 20) : null;
    const zayif = bt.filter(b => K.b[b.id].p < 3), D = Object.values(DERS).map(d => ({ d, l: d.b.filter(b => K.b[b.id]) }));
    const metin = ['Garaj 9 karnesi, ' + new Date().toLocaleDateString('tr-TR'), '', `Toplam: ${bt.length}/${BOLUM.length} bölüm`, `Öğrenildi: ${motor.say().ogrenildi}, kalıcı: ${motor.say().kalici}`, `Son 7 gün: ${son7.length} bölüm`, bt.length ? `İlk denemede ortalama: %${ort(bt)}` : 'Henüz test yok', '',
      ...D.filter(x => x.l.length).map(x => `${x.d.ad}: ${x.l.length}/${x.d.b.length} bölüm, %${ort(x.l)}`), ...(zayif.length ? ['', 'Tekrar gereken: ' + zayif.map(b => b.ad).join(', ')] : []), ...yazili.karne()].join('\n');
    S.innerHTML = `<div class="metin"><p><button type="button" data-git="">Garaja dön</button></p><h2>Karne</h2><p style="margin-top:12px">Son 7 günde <b>${son7.length}</b> bölüm bitti. Yüzdeler testlerin <b>ilk</b> denemesinden hesaplanır. <b>${motor.say().ogrenildi}</b> konu öğrenildi, <b>${motor.say().kalici}</b> konu kalıcı.</p>${D.map(x => `<div class="satir" style="--r:${x.d.renk};--w:${x.l.length / x.d.b.length * 100}%"><b>${x.d.ad}</b><span>${x.l.length}/${x.d.b.length} bölüm${x.l.length ? ' · %' + ort(x.l) : ''}</span><i></i></div>`).join('')}
<h3 style="margin:28px 0 10px"><label for="mtn">Gönderilecek mesaj</label></h3><textarea id="mtn" readonly></textarea><div class="sira" style="margin-top:12px"><a class="dugme ana" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(metin)}">WhatsApp'ta aç</a><button type="button" id="kop">Mesajı kopyala</button></div><p class="giris" style="margin-top:12px">WhatsApp açılınca kişiyi sen seçersin. Açılmazsa mesajı kopyalayıp yapıştır.</p></div>`;
    $('#mtn').value = metin;
    $('#kop').onclick = async e => { try { await navigator.clipboard.writeText(metin); e.target.textContent = 'Kopyalandı'; } catch (x) { $('#mtn').select(); e.target.textContent = 'Seçildi, elle kopyala'; } };
  };

  const yazili = YAZILI({ S, $, K: () => K, kaydet, karis, bul, cerceve, get motor() { return motor; }, degistir: y => { K = y; motor.hazirla(); Ses.kapat(K.sessiz); kaydet(); } });
  const motor = MOTOR({ K: () => K, kalan: yazili.kalan, hafta: okulHaftasi, sinavGorev: yazili.sinavGorev, sinavYapildi: yazili.sinavYapildi, sinavGecerli: yazili.sinavGecerli });
  const tamirhane = TAMIRHANE({ S, $, K: () => K, kaydet, bul, cerceve, secmeli, motor, arac: yazili.arac, garaj });
  motor.hazirla();

  /* ---------- Yönlendirme ---------- */
  const yonlen = () => {
    acik?.(); acik = null; yazili.durdur(); const h = location.hash.slice(1), b = bul(h); scrollTo(0, 0);
    if (b) oynat(b); else if (h === 'tamir' || h === 'tekrar') tamirhane.gunluk(); else if (h === 'tamirhane') tamirhane.sayfa(); else if (h.startsWith('tamir-')) tamirhane.konu(h.slice(6)); else if (h === 'karne') karne(); else if (h === 'yedek') yazili.yedek(); else if (h.split('-')[0] === 'yazili') yazili.ac(h); else anaSayfa(DERS[h] ? h : '');
  };
  S.addEventListener('click', e => { const g = e.target.closest('[data-git]'); if (!g) return; if (location.hash.slice(1) === g.dataset.git) yonlen(); else location.hash = g.dataset.git; });
  S.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); yonlen(); } });
  addEventListener('hashchange', yonlen); yonlen();
}
