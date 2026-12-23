/* Öğrenme motoru: hangi konu ne durumda, ne zaman tekrar gelir, bugün ne yapılır. Ekran çizmez.
   app: { K(): kayıt, kalan(ders): sınava gün ya da null, okul: okul.js (hafta, sıra, konum), sinavGorev(): sıralı yazılı görevleri }
   Konu kaydı K.o[bölüm]:
     s basamak (0-4) · z sıradaki tekrar günü · t son cevap günü · d düzey (1-3) · m elle seçilen düzey (0 otomatik)
     r art arda doğru (+) ya da yanlış (−) · w bölümden sonraki son 5 cevap ('1' / '0') · u işlem ya da açık uçlu doğru
     og öğrenildiği gün · ka kalıcı olduğu gün · l son sorulan soru · g {soru: görüldüğü gün}
   Gün, yerel takvime göre gün numarasıdır. */
const MOTOR = app => {
  const ARALIK = [1, 3, 7, 16, 35], OTURUM = 5, YENI = 21;
  const K = () => app.K(), bul = id => BOLUM.find(b => b.id === id), bugun = (n = new Date()) => Math.round(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5);
  const gunNo = ms => bugun(new Date(ms));

  /* ---------- Soru havuzu: bölümün bütün soruları tek biçimde ---------- */
  const HAVUZ = {};
  const havuz = b => HAVUZ[b.id] ||= (() => {
    const kon = (KONU[b.d] || []).filter(k => k.b.includes(b.id)).map(k => k.k), benim = x => x.d === b.d && (ILGI[x.id] ? ILGI[x.id] === b.id : kon.includes(x.k));
    const l = [...b.test.map((s, j) => ({ a: String(j), t: 'sik', d: b.duzey[j], s })), ...b.ek.map((s, j) => ({ a: String(j + 5), t: Array.isArray(s) ? 'sik' : 'sayi', d: j ? 3 : 2, s })),
      ...URET.filter(u => ILGI[u.id] ? ILGI[u.id] === b.id : benim(u)).map(u => ({ a: u.id, t: 'uret', d: 2, s: u })), ...SORU.filter(benim).map(q => ({ a: q.id, t: 'acik', d: 3, s: q }))];
    l.forEach(q => { q.u = q.t !== 'sik'; });
    /* İşlemi ve açık uçlusu olmayan bölümde yazılı düzeyindeki soru bu işi görür */
    if (!l.some(q => q.u)) l.find(q => q.a === '6').u = true;
    return l;
  })();

  /* ---------- Konu kaydı ---------- */
  const yeniKonu = z => ({ s: 0, z, t: 0, d: 1, m: 0, r: 0, w: '', u: 0, og: 0, ka: 0, l: '', g: {} });
  /* Eski kayıtta biten bölümlere konu kaydı açar: parça yerinde kalır, boya bekler */
  const hazirla = () => {
    const B = bugun();
    BOLUM.forEach(b => {
      const r = K().b[b.id]; if (!r || K().o[b.id]) return;
      const o = K().o[b.id] = yeniKonu(Math.min(B, gunNo(r.t) + 1)); o.d = r.i >= 4 ? 2 : 1; b.test.forEach((_, j) => { o.g[j] = gunNo(r.t); });
    });
    K().y.forEach(y => { const id = y.split(':')[0]; if (bul(id) && !K().o[id]) K().o[id] = yeniKonu(B); });
  };
  /* Konunun en son görüldüğü gün gelen sorular: araya başka soru girmeden yeniden sorulmaz */
  const sonGun = o => Math.max(1, ...Object.values(o.g));
  const ilkTamam = id => (K().b[id]?.i || 0) >= 4;
  const oran = (id, o) => ilkTamam(id) || (o.w.length >= 5 && o.w.split('1').length - 1 >= 4);
  /* Boya için sorulabilecek işlem ya da açık uçlu sorular; son 3 günde görülen aynı soru gelmez */
  const boyaSorulari = (id, o) => { const son = sonGun(o); return o.og || o.u || !oran(id, o) ? [] : havuz(bul(id)).filter(q => q.u && (q.t === 'uret' || !o.g[q.a] || (bugun() - o.g[q.a] >= 3 && o.g[q.a] !== son))); };
  const durum = id => {
    const o = K().o[id]; if (!K().b[id]) return null;
    return { ad: o?.ka ? 'kalici' : o?.og ? 'ogrenildi' : 'tamam', bakim: !!(o?.og && gecti(o)), kontrol: !!o && boyaSorulari(id, o).length > 0 };
  };
  const gecti = o => o.z <= bugun() || o.t > bugun();
  const duzey = id => { const o = K().o[id]; return o ? o.m || o.d : 1; };
  const duzeySec = (id, m) => { const o = K().o[id]; if (o) { o.m = m; o.r = 0; } };

  /* Sınav yaklaşınca aralık, sınavdan önce en az bir tekrar kalacak biçimde kısalır */
  const aralik = (d, s) => { const a = ARALIK[s], n = app.kalan(d); return n === null || n <= 1 || a < n ? a : Math.max(1, Math.ceil((n - 1) / 2)); };

  /* ---------- Soru seçimi ---------- */
  /* oto: yalnız kendiliğinden puanlanan; haric: bu oturumda sorulanlar */
  const sec = (id, { oto = false, haric = [] } = {}) => {
    const b = bul(id), o = K().o[id], B = bugun(), D = duzey(id), H = havuz(b).filter(q => !haric.includes(q.a) || q.t === 'uret'), sira = q => o.g[q.a] || 0, yanlis = q => K().y.includes(id + ':' + q.a);
    if (o.og && !o.ka && B - o.og >= 7) oto = true;
    const son = sonGun(o), otoH = H.filter(q => q.t !== 'acik');
    const taze = q => q.t === 'uret' ? !haric.includes(q.a) : !sira(q) || (B - sira(q) >= YENI && sira(q) !== son);
    const enIyi = l => { const k = Math.min(...l.map(sira)); const m = l.filter(q => sira(q) === k); return m[Math.floor(Math.random() * m.length)]; };
    /* 1) Boya için eksik olan işlem ya da açık uçlu soru */
    const u = boyaSorulari(id, o).filter(q => H.includes(q) && !(oto && q.t === 'acik')), uOto = u.filter(q => q.t !== 'acik'); if (u.length) return enIyi(uOto.length ? uOto : u);
    /* 2) Yanlış yapılan soru, en az 3 gün sonra ve araya başka soru girince */
    const y = otoH.filter(q => yanlis(q) && B - sira(q) >= 3 && sira(q) !== son); if (y.length && !haric.length) return enIyi(y);
    /* 3) Düzeyine uygun yeni soru; kalmadıysa komşu düzey; o da kalmadıysa en eskisi */
    const uygun = (q, d) => q.d === d || (q.t === 'uret' && d === 3);
    for (const d of [D, D === 3 ? 2 : D + 1, D === 1 ? 3 : D - 1]) { const l = otoH.filter(q => uygun(q, d) && taze(q)); if (l.length) return enIyi(l);
      if (d === 3 && D === 3 && !oto) { const a = H.filter(q => q.t === 'acik' && taze(q)); if (a.length) return enIyi(a); } }
    const l = otoH.filter(q => sira(q) !== son), m = otoH.filter(q => q.a !== o.l); return enIyi(l.length ? l : m.length ? m : otoH);
  };

  /* ---------- Cevap ---------- */
  /* Boya koşulu tamamlandıysa öğrenildi yapar; doğruysa 'boya' döner */
  const boya = (id, o) => { if (K().b[id] && !o.og && o.u && oran(id, o)) { o.og = bugun(); return 'boya'; } return ''; };
  const cevap = (id, q, ok) => {
    const o = K().o[id], B = bugun(), zamani = gecti(o), gorulen = o.g[q.a] || 0, y = id + ':' + q.a, sabit = q.t === 'sik' || q.t === 'sayi';
    o.g[q.a] = B; o.t = B; o.l = q.a;
    if (sabit && ok) K().y = K().y.filter(x => x !== y); else if (sabit && !K().y.includes(y)) K().y.push(y);
    if (q.t !== 'acik') o.w = (o.w + (ok ? 1 : 0)).slice(-5);
    if (ok && q.u) o.u = 1;
    o.r = ok ? Math.max(1, o.r + 1) : Math.min(-1, o.r - 1);
    if (o.r >= 2) { o.d = Math.min(3, o.d + 1); o.r = 0; } else if (o.r <= -2) { o.d = Math.max(1, o.d - 1); o.r = 0; }
    /* Tekrar zamanı geldiyse doğru cevap sonraki basamağa taşır; yanlış, konuyu yarına alır */
    if (!ok) { o.s = 0; o.z = B + 1; } else if (zamani) { o.s = Math.min(ARALIK.length - 1, o.s + 1); o.z = B + aralik(bul(id).d, o.s); }
    let olay = boya(id, o);
    if (ok && !olay && o.og && !o.ka && q.t !== 'acik' && B - o.og >= 7 && (q.t === 'uret' || !gorulen || B - gorulen >= 7)) { o.ka = B; olay = 'krom'; }
    return olay;
  };
  /* Bölüm testi bitti: K.b yazıldıktan sonra çağrılır */
  const bolumBitti = (id, ilk) => {
    const o = K().o[id] ||= yeniKonu(0), B = bugun(), b = bul(id); b.test.forEach((_, j) => { o.g[j] = B; });
    if (ilk) { o.d = K().b[id].i >= 4 ? 2 : 1; o.s = 0; o.z = B + 1; o.t = B; }
    return boya(id, o);
  };
  /* Yazılı bölümünde çözülen işlem ya da açık uçlu soru da boyaya sayılır */
  const disCevap = (a, ok) => {
    const l = []; BOLUM.forEach(b => { const o = K().o[b.id]; if (!o || !havuz(b).some(q => q.a === a)) return; o.g[a] = bugun(); if (ok) { o.u = 1; if (boya(b.id, o)) l.push(b); } }); return l;
  };

  /* ---------- Bugünün tekrarı ---------- */
  const yanlisSay = id => K().y.filter(y => y.startsWith(id + ':')).length;
  const oncelik = id => { const o = K().o[id], n = app.kalan(bul(id).d); return (n !== null && n > 0 && n <= 14 ? 30 - n : 0) + Math.min(6, yanlisSay(id) * 2) + (o.r < 0 ? 4 : 0) + Math.min(10, (bugun() - o.z) / 3); };
  const zamaniGelen = () => Object.keys(K().o).filter(id => bul(id) && K().k?.id !== id && gecti(K().o[id])).sort((a, b) => oncelik(b) - oncelik(a) || a.localeCompare(b));
  const kuyruk = () => zamaniGelen().slice(0, OTURUM);

  /* ---------- Bugünün görevleri: en fazla 3, toplam yaklaşık 15 dakika ---------- */
  const yapildi = m => {
    const B = bugun();
    if (m.k === 'tamir') return K().tm.t === B;
    if (m.k === 'bolum') return !!K().b[m.x] && gunNo(K().b[m.x].t) === B;
    if (m.k === 'zayif') return K().o[m.x]?.t === B;
    return app.sinavYapildi(m);
  };
  const okulKonusu = () => {
    const k = K().k && bul(K().k.id); if (k) return k;
    const h = app.okul.hafta(), dersSon = d => Math.max(0, ...DERS[d].b.map(b => K().b[b.id]?.t || 0)), sinav = d => { const n = app.kalan(d); return n > 0 && n <= 10 ? n : 99; };
    const bos = BOLUM.filter(b => !K().b[b.id]), gelen = bos.filter(app.okul.islendi), kalan = gelen.length || h !== null ? gelen : bos.filter(b => donemi(b) === donemi(bos[0])); if (!kalan.length) return null;
    const ders = [...new Set(kalan.map(b => b.d))].sort((a, b) => sinav(a) - sinav(b) || dersSon(a) - dersSon(b))[0], l = app.okul.sira(ders).filter(b => kalan.includes(b));
    /* Dönem içinde okulun işlediği konu, dönem dışında baştan */
    return h === null ? l[0] : l[l.length - 1];
  };
  const zayiflar = haric => {
    const puan = id => { const o = K().o[id]; return (o.og ? 0 : 3) + (K().b[id].i < 3 ? 3 : 0) + yanlisSay(id) + (o.r < 0 ? 2 : 0); };
    return Object.keys(K().o).filter(id => bul(id) && K().b[id] && K().k?.id !== id && !haric.includes(id) && puan(id) >= 3).sort((a, b) => puan(b) - puan(a) || (K().o[a].t - K().o[b].t));
  };
  /* Rapordaki tekrar önerileri: en çok ihtiyaç duyulan konular ve nedeni */
  const oneriler = n => Object.keys(K().o).filter(id => bul(id) && K().b[id] && K().k?.id !== id).map(id => {
    const o = K().o[id], y = yanlisSay(id), i = K().b[id].i, s = app.kalan(bul(id).d), l = [];
    let p = y * 2; if (y) l.push(`${y} yanlış soru bekliyor`);
    if (!o.og && i < 3) { p += 3; l.push(`ilk denemede ${i}/5`); }
    if (o.og && gecti(o)) { p += 1; l.push('bakım zamanı'); }
    if (p && s > 0 && s <= 14) { p += 2; l.push(`sınava ${s} gün`); }
    return { id, p, neden: l.join(', ') };
  }).filter(x => x.p > 0).sort((a, b) => b.p - a.p || K().o[a.id].t - K().o[b.id].t || a.id.localeCompare(b.id)).slice(0, n);
  const gorevUret = () => {
    const l = [], q = kuyruk(), ekle = m => { if (m && l.length < 3 && !l.some(x => x.k === m.k && x.x === m.x)) l.push(m); };
    if (q.length) ekle({ k: 'tamir', d: '', x: String(q.length) });
    const o = okulKonusu(); if (o) ekle({ k: 'bolum', d: o.d, x: o.id });
    const s = app.sinavGorev(), z = zayiflar(q).map(id => ({ k: 'zayif', d: bul(id).d, x: id })), B = bugun();
    /* Sınav yakınsa yazılı görevi (açık uçlu ile işlem gün aşırı), değilse zayıf konu; boş kalan yer de böyle dolar */
    if (s.length > 1 && B % 2) s.unshift(s.splice(1, 1)[0]);
    [...s, ...z.slice(0, 2)].forEach((m, i) => { if (i === 0 || l.length < 3) ekle(m); });
    /* Her şey güncelse sıradaki haftanın konusu */
    if (!l.length) { const b = Object.keys(DERS).map(d => app.okul.sira(d).find(b => !K().b[b.id])).filter(Boolean).sort((x, y) => x.hafta - y.hafta)[0]; if (b) ekle({ k: 'bolum', d: b.d, x: b.id }); }
    return l;
  };
  const gorevler = () => {
    const B = bugun(); if (K().gn?.t !== B) K().gn = { t: B, l: gorevUret() };
    return K().gn.l.filter(m => m.k === 'tamir' || (m.k === 'bolum' || m.k === 'zayif' ? bul(m.x) : app.sinavGecerli(m)));
  };
  const tamirBitti = (n, d) => { const B = bugun(), t = K().tm; K().tm = t.t === B ? { t: B, n: t.n + n, d: t.d + d } : { t: B, n, d }; };

  const say = (l0 = BOLUM) => { const l = l0.map(b => durum(b.id)).filter(Boolean); return { tamam: l.length, ogrenildi: l.filter(x => x.ad !== 'tamam').length, kalici: l.filter(x => x.ad === 'kalici').length }; };
  return { bugun, havuz, hazirla, durum, duzey, duzeySec, aralik, sec, cevap, bolumBitti, disCevap, zamaniGelen, kuyruk, gorevler, gorevUret, yapildi, okulKonusu, oneriler, tamirBitti, say, yenile: () => { K().gn = null; } };
};
