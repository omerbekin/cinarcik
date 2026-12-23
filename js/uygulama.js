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

  /* ---------- Çizimler ---------- */
  /* Ad, renk, simge: pena, baget, büyüteç, anahtar, mikrofon */
  const YUZ = { R: ['Riff', '#c9281d', 'M12 14Q22 8 32 14Q33 26 22 36Q11 26 12 14z'], V: ['Volta', '#1c63c4', 'M10 12L30 34M34 12L14 34M8 10l5 5M36 10l-5 5'], P: ['Piksel', '#1b7a38', 'M19 10a9 9 0 1 0 .1 0M26 26l9 9'], U: ['Usta', '#5b646b', 'M13 33L27 19M25 9a8 8 0 1 0 10 10l-5 1l-4 -4z'], S: ['Solist', '#8a2f8f', 'M22 8a6 6 0 0 1 6 6v7a6 6 0 0 1-12 0v-7a6 6 0 0 1 6-6M12 21a10 10 0 0 0 20 0M22 31v6'] };
  const yuz = k => `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M5 0H44V39L39 44H0V5z" fill="${YUZ[k][1]}"/><path d="${YUZ[k][2]}" fill="${k === 'R' ? '#fff' : 'none'}" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const konusma = (k, m, ad) => `<div class="msj">${yuz(k)}<div><small>${ad || YUZ[k][0]}</small>${m}</div></div>`;

  /* Sezon: 2. dönem başlayınca ya da ilk 2. dönem bölümü bitince yol sezonu açılır */
  const S1 = BOLUM.filter(b => donemi(b) === 1), S2 = BOLUM.filter(b => donemi(b) === 2), sezon = () => okul.donem() === 2 || S2.some(b => K.b[b.id]) ? 2 : 1, kapsam = () => sezon() === 2 ? BOLUM : S1;
  const garaj = (z = sezon()) => {
    const s = motor.say(S1), N = ARABA.N, sira = x => Math.round(N * (.14 + .86 * x / S1.length));
    return ARABA.ciz({ yol: z === 2, n: z === 2 ? N : sira(s.tamam), boyali: s.ogrenildi ? sira(s.ogrenildi) : 0, krom: s.kalici ? sira(s.kalici) : 0, k: K.h.k, ad: `Tuğla spor otomobil: ${S1.length} bölümün ${s.tamam} tanesi takıldı, ${s.ogrenildi} tanesi boyandı, ${s.kalici} tanesi krom` }) + (z === 2 ? harita() : '');
  };
  /* Yol haritası: her 2. dönem bölümü yolda bir taş. Bitince dolar, öğrenilince sarı, kalıcı olunca beyaz olur */
  const harita = () => {
    const N = S2.length, d = S2.map(b => motor.durum(b.id)).filter(Boolean).map(x => ['tamam', 'ogrenildi', 'kalici'].indexOf(x.ad)).sort((a, b) => b - a), n = d.length;
    const yer = i => { const t = i / N; return [24 + t * 752, 58 + 26 * Math.sin(t * 13)]; }, D = PERDE2.map(p => p.n);
    return `<svg class="harita" viewBox="0 0 800 130" role="img" aria-label="Yol haritası: ${N} bölümün ${n} tanesi geçildi, ${d.filter(x => x > 0).length} tanesi öğrenildi"><path d="M0 0H800V130H0z" fill="var(--duvar)"/>${S2.map((_, i) => { const [x, y] = yer(i + 1); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.500" fill="${i < n ? ['var(--mavi)', 'var(--sari)', 'var(--murekkep)'][d[i]] : 'none'}" stroke="var(--${i < n && d[i] ? 'murekkep' : 'soluk'})" stroke-width="1.500"/>`; }).join('')}${D.map((v, i) => { const [x, y] = yer(v); return `<path d="M${x.toFixed(1)} ${(y - 8).toFixed(1)}v-22h16l-5 6l5 6h-16" fill="${n >= v ? 'var(--kirmizi)' : 'none'}" stroke="var(--murekkep)" stroke-width="2"/><text x="${Math.min(738, x + 2).toFixed(0)}" y="122" text-anchor="${i ? 'middle' : 'start'}" font-size="30" fill="var(--murekkep)">${PERDE2[i].ad}</text>`; }).join('')}${(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="#eceeec" stroke="var(--kirmizi)" stroke-width="4"/><text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" text-anchor="middle" font-size="20" fill="#15181a">9</text>`)(yer(n))}</svg>`;
  };
  /* Gösterge: biten bölüm sayısı devir saatinde */
  const gosterge = l => {
    const N = l.length, n = l.filter(b => K.b[b.id]).length, ac = v => -210 + 240 * v / N, nokta = (a, r) => [60 + r * Math.cos(a * Math.PI / 180), 60 + r * Math.sin(a * Math.PI / 180)].map(x => x.toFixed(1)).join(' ');
    return `<svg class="ibre" viewBox="0 0 120 96" role="img" aria-label="${N} bölümün ${n} tanesi bitti"><path d="M${nokta(-210, 52)}A52 52 0 1 1 ${nokta(30, 52)}" fill="none" stroke="#565e65" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${nokta(ac(i * N / 8), 52)}L${nokta(ac(i * N / 8), i % 2 ? 46 : 42)}" stroke="${i > 6 ? '#ff5436' : '#eceeec'}" stroke-width="2.500"/>`).join('')}<path d="M${nokta(ac(n) + 180, 8)}L${nokta(ac(n), 40)}" stroke="#ff5436" stroke-width="3.500" stroke-linecap="round"/><circle cx="60" cy="60" r="5" fill="#eceeec"/><text x="60" y="91" text-anchor="middle" font-size="20" font-weight="800" fill="#eceeec">${n}/${N}</text></svg>`;
  };
  const temaUygula = () => { const r = document.documentElement; if (K.tema === 'sistem') r.removeAttribute('data-theme'); else r.dataset.theme = K.tema === 'acik' ? 'light' : 'dark'; }; temaUygula();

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
    const h = okul.hafta(), z = sezon(), s = motor.say(kapsam()), biten = bitenler().length, kalan = K.k && bul(K.k.id);
    const buHafta = h && Object.keys(DERS).map(okul.simdi).filter(Boolean);
    const sirada = kalan || (buHafta || []).find(b => !K.b[b.id]) || BOLUM.find(b => !K.b[b.id]) || BOLUM[0];
    S.innerHTML = `<header class="ust"><div class="ic"><div><h1>Garaj <span>9</span></h1>
<p>${z === 2 ? 'Araba yolda, grup turnede. Her bölüm yaklaşık 5 dakika sürer ve haritada bir adım ilerletir; öğrendikçe yol sarıya döner.' : 'Bir şasi, bir grup, ilk konser. Her bölüm yaklaşık 5 dakika sürer ve arabaya bir parça takar; öğrendikçe parçalar boyanır.'}</p>
<div class="sira"><a class="dugme ana" href="#${sirada.id}">${kalan ? 'Kaldığın yerden: ' : biten ? 'Sıradaki: ' : 'Başla: '}${sirada.ad}</a><button type="button" id="rast">Rastgele dedikodu</button></div></div>${garaj()}</div></header>
<div class="zemin"><div class="ic">${gosterge(z === 2 ? S2 : S1)}<span><b>${s.ogrenildi}</b>öğrenildi</span><span><b>${s.kalici}</b>kalıcı</span><span class="sira"><button type="button" data-git="tamirhane">Tamirhane</button><button type="button" data-git="karne">Haftalık rapor</button><button type="button" data-git="yazili">Yazılılar</button><button type="button" data-git="okul">Okul ayarı</button><button type="button" id="tema">${K.tema === 'acik' ? 'Koyu tema' : 'Açık tema'}</button><button type="button" data-git="yedek">Yedek</button></span></div></div>
${bugunBolum()}
${hikaye.ana()}
${yazili.anaBolum()}
${buHafta ? `<section class="bant hafta"><div class="ic"><h2>Bu hafta okulda bunlar var</h2><div class="liste">${buHafta.map(b => satir(b, true)).join('')}</div><p style="margin:16px 0 0"><a class="dugme" href="#okul">Sınıfın başka konuda mı? Okul ayarı</a></p></div></section>` : ''}
<section class="bant"><div class="ic"><h2 style="margin-bottom:18px">Tüm dersler</h2>${Object.values(DERS).map(d => `<details id="ders-${d.id}" ${ac === d.id ? 'open' : ''}><summary style="--r:${d.renk}"><span class="tugla">${d.ad[0]}</span><h3>${d.ad}<small>${d.alt}</small></h3><span>${d.b.filter(b => K.b[b.id]).length}/${d.b.filter(b => kapsam().includes(b)).length}</span></summary>${(z === 2 ? [2, 1] : [1, 2]).map(x => [x, okul.sira(d.id).filter(b => donemi(b) === x)]).filter(x => x[1].length).map(([x, l]) => `<h4>${x}. dönem</h4><div class="liste">${l.map(b => satir(b)).join('')}</div>`).join('')}</details>`).join('')}</div></section>
<footer class="bant" style="padding-top:0"><div class="ic"><p>1. dönemin tamamı ve 2. dönemin nisan ortasına kadarki konuları, MEB'in 2026-2027 Anadolu Lisesi 9. sınıf taslak yıllık planlarına ve öğretim programlarına göre sıralandı. Öğretmenin sırası farklıysa <a href="#okul">okul ayarından</a> değiştir. Paslı Vites grubu hayalidir. Her bölümün başındaki "Ne kadarı gerçek?" notu, gerçek olayı rivayetten ve kurgudan ayırır.</p><p>İlerlemen bu telefonda, bu tarayıcıda saklanır. ${biten && Date.now() - K.yt > 7 * 864e5 ? (K.yt ? 'Son yedeğin üzerinden bir haftadan fazla geçti.' : 'Henüz yedek almadın.') + ' <a href="#yedek">Yedek al</a>' : ''}</p></div></footer>`;
    $('#tema').onclick = e => { K.tema = K.tema === 'acik' ? 'koyu' : 'acik'; kaydet(); temaUygula(); e.target.textContent = K.tema === 'acik' ? 'Koyu tema' : 'Açık tema'; };
    $('#rast').onclick = () => { const a = kapsam().filter(b => !K.b[b.id]); location.hash = karis(a.length ? a : kapsam())[0].id; };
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
      son(ok, ok ? -1 : siklar.slice(1).findIndex(x => duz(x) === b.innerHTML));
    };
  };

  /* ---------- Adım türleri: (el, adım, hazır()) ---------- */
  const ADIM = {
    sohbet(el, a, hazir, b) {
      el.innerHTML = `<h2>${b.ad}</h2><p class="giris">${b.merak}</p>${hikaye.gorev(b)}<div class="akis" aria-live="polite"></div>${hikaye.etiket(b)}`;
      const akis = $('.akis', el); let i = 0, z;
      const ekle = () => {
        const [k, ...m] = a.m[i++].split(':'), d = document.createElement('div'); d.innerHTML = konusma(k, m.join(':').trim()); d.firstChild.classList.add('u'); akis.append(d);
        d.scrollIntoView({ block: 'nearest' });
        if (i < a.m.length) z = setTimeout(ekle, 1300); else hazir();
      };
      const hepsi = () => { clearTimeout(z); while (i < a.m.length) { ekle(); clearTimeout(z); } };
      hareketAz ? hepsi() : ekle();
      el.onclick = e => { if (!e.target.closest('.kaynak') && i < a.m.length) { clearTimeout(z); ekle(); } };
      return { gec: () => i < a.m.length ? (hepsi(), true) : false, kapat: () => clearTimeout(z) };
    },
    kart(el, a, hazir) { el.innerHTML = `<h2>${a.h}</h2>${a.x}`; hazir(); },
    ozet(el, a, hazir) { el.innerHTML = `<h2>Cebine koy</h2><ul class="ozet">${a.l.map(x => `<li>${x}</li>`).join('')}</ul>`; hazir(); },
    tahmin(el, a, hazir) { el.innerHTML = `<h2>Tahmin et</h2><div class="soru">${a.q}</div><p class="giris">Puan yok, içinden geleni seç.</p><div class="yer"></div>`; secmeli($('.yer', el), a.o, a.o[0], a.x, hazir); },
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
        el.innerHTML = `<p class="giris">Soru ${j + 1} / ${b.test.length}</p><div class="soru">${s[0]}</div><div class="yer"></div>`;
        secmeli($('.yer', el), s.slice(1, 5), s[1], s[5], (ok, yn) => {
          if (!K.b[b.id]) rapor.cevap(b.d, ok, yanlisTuru(b.id, j, yn));
          cevap[j] = ok; const y = b.id + ':' + j;
          if (!ok && !K.y.includes(y)) K.y.push(y); K.k = i + 1 < N ? { id: b.id, i: i + 1, c: cevap } : K.k; kaydet();
          c.ileri.hidden = false; c.ileri.textContent = i === N - 1 ? (donemi(b) === 2 ? 'Yola devam' : 'Parçayı tak') : 'Sonraki soru';
        }, s[6]);
      }
    };
    c.ileri.onclick = () => { if (kontrol?.gec?.()) { c.ileri.textContent = 'Devam'; return; } if (++i >= N) sonuc(b, cevap.filter(Boolean).length); else goster(); };
    c.geri.onclick = () => { if (i > 0) { i--; goster(); } };
    acik = () => kontrol?.kapat?.(); goster();
  };
  const sonuc = (b, p) => {
    const e = K.b[b.id], ilk = !e; K.b[b.id] = { i: e ? e.i : p, p: Math.max(p, e ? e.p : 0), n: (e ? e.n : 0) + 1, t: Date.now() }; K.k = null; const olay = motor.bolumBitti(b.id, ilk); if (ilk) rapor.bitti(b.id); kaydet();
    const d = okul.sira(b.d), dz = donemi(b), s = d.slice(d.indexOf(b) + 1).find(x => kapsam().includes(x)) || kapsam().find(x => !K.b[x.id]) || b, dr = motor.durum(b.id), yeni = hikaye.yeniPerde(dz);
    S.innerHTML = `<div class="metin sonuc"><h2>${p === 5 ? 'Tam isabet!' : p >= 3 ? dz === 2 ? 'Durak geçildi' : 'Parça takıldı' : dz === 2 ? 'Geçildi, ama yol sallantılı' : 'Takıldı, ama vida gevşek'}</h2><p class="puan">${p}/5</p>${p === 5 ? '' : `<p>${p >= 3 ? 'Yanlışların tamirhanede farklı sorularla geri gelecek.' : 'Bir kez daha oynarsan oturur. Prova böyle olur.'}</p>`}${garaj(dz)}<p>${ilk ? (dz === 2 ? 'Haritada bir adım ilerlediniz.' : 'Arabaya yeni parça eklendi.') : 'Bu bölüm zaten bitmişti, en iyi puanın ' + K.b[b.id].p + '/5.'} ${olay ? 'Yazılı bölümünde çözdüğün soru da sayıldı: konu öğrenildi.' : dr.ad !== 'tamam' ? '' : dr.kontrol ? 'Boyanması için bir kontrol sorusu kaldı.' : 'Yarın tamirhanede yeniden gelecek; doğru yaptıkça boyanır.'}</p>${hikaye.bolumSonu(b)}<div class="sira">${yeni ? `<a class="dugme ${dr.kontrol ? '' : 'ana'}" href="#${yeni.yol}">Yeni sahne: ${yeni.ad}</a>` : ''}${dr.kontrol ? `<a class="dugme ana" href="#tamir-${b.id}">Boya: 1 soru</a>` : ''}<a class="dugme ${dr.kontrol || yeni ? '' : 'ana'}" href="#${s.id}">Sıradaki: ${s.ad}</a>${p < 5 ? '<button type="button" id="bir">Bir daha oyna</button>' : ''}<button type="button" data-git="karne">Haftalık rapor</button><button type="button" data-git="">Garaja dön</button></div></div>`;
    scrollTo(0, 0); if (p === 5) Ses.riff(); else Ses.dogru();
    hikaye.dinle($('.sonuc')); const t = $('#bir'); if (t) t.onclick = () => oynat(b);
  };

  const yazili = YAZILI({ S, $, K: () => K, kaydet, karis, bul, cerceve, get motor() { return motor; }, get rapor() { return rapor; }, get okul() { return okul; }, degistir: y => { K = y; hikaye.hazirla(); rapor.hazirla(); motor.hazirla(); Ses.kapat(K.sessiz); temaUygula(); kaydet(); } });
  const okul = OKUL({ S, $, K: () => K, kaydet, yazili, get motor() { return motor; } });
  const motor = MOTOR({ K: () => K, kalan: yazili.kalan, okul, sinavGorev: yazili.sinavGorev, sinavYapildi: yazili.sinavYapildi, sinavGecerli: yazili.sinavGecerli });
  const rapor = RAPOR({ S, $, K: () => K, bul, motor, kapsam });
  const tamirhane = TAMIRHANE({ S, $, K: () => K, kaydet, bul, cerceve, secmeli, motor, rapor, arac: yazili.arac, garaj, kapsam });
  const hikaye = HIKAYE({ S, $, K: () => K, kaydet, bul, konusma, garaj, sezon });
  hikaye.hazirla(); rapor.hazirla(); motor.hazirla();

  /* ---------- Yönlendirme ---------- */
  const yonlen = () => {
    acik?.(); acik = null; yazili.durdur(); const h = location.hash.slice(1), b = bul(h); scrollTo(0, 0);
    if (b) oynat(b); else if (h === 'tamir' || h === 'tekrar') tamirhane.gunluk(); else if (h === 'tamirhane') tamirhane.sayfa(); else if (h.startsWith('tamir-')) tamirhane.konu(h.slice(6)); else if (h === 'karne' || h === 'rapor') rapor.sayfa(); else if (h === 'okul') okul.sayfa(); else if (h === 'hikaye') hikaye.sayfa(1); else if (h === 'yol') hikaye.sayfa(2); else if (h.startsWith('perde-')) hikaye.perde(1, +h.slice(6)); else if (h.startsWith('yol-')) hikaye.perde(2, +h.slice(4)); else if (h.startsWith('karar-')) hikaye.kararSayfa(h.slice(6)); else if (h === 'yedek') yazili.yedek(); else if (h.split('-')[0] === 'yazili') yazili.ac(h); else anaSayfa(DERS[h] ? h : '');
  };
  S.addEventListener('click', e => { const g = e.target.closest('[data-git]'); if (!g) return; if (location.hash.slice(1) === g.dataset.git) yonlen(); else location.hash = g.dataset.git; });
  S.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); yonlen(); } });
  addEventListener('hashchange', yonlen); yonlen();
}
