/* Kayıt: tek anahtar (garaj9). v1 alanları aynen durur, v2'de yalnız yeni alanlar eklenir.
   b: bölüm sonuçları · y: yanlış sorular · k: kalınan yer · sessiz
   v: sürüm · yz: yazılı hazırlığı (tarih ve konuda 'mat' 1. dönem, 'mat2' 2. dönem 1. yazılı, 'mat3' 2. dönem 2. yazılı) · yt: son yedek zamanı
   o: konu kayıtları (ayrıntı: motor.js) · gn: bugünün görevleri · tm: son tamirhane günü
   h: hikâye kararları (hikaye.js) · tema: koyu, acik, sistem
   ok: okul ayarı (okul.js) · gl: günlük kayıt, gb: başladığı gün (rapor.js)
   İlk açılışta eski kaydın kopyası garaj9_v1 anahtarına alınır ve bir daha değişmez. */
const KAYIT = {
  ANAHTAR: 'garaj9', ESKI: 'garaj9_v1', ONCEKI: 'garaj9_onceki', BOZUK: 'garaj9_bozuk',
  oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  yaz(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  bos: () => ({ v: 2, b: {}, y: [], k: null, sessiz: false, yt: 0, o: {}, gn: null, tm: { t: 0, n: 0, d: 0 }, ok: {}, gl: {}, gb: 0, h: { k: {}, g: 0, g2: 0 }, tema: 'koyu', yz: { tarih: {}, konu: {}, s: {}, g: {}, d: [], a: null } }),
  /* Dışarıdan gelen her veri buradan geçer: biçimi bozuk olan atılır, gerisi korunur */
  temizle(x) {
    const K = KAYIT.bos(), nes = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, sayi = (n, a, b) => Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : a;
    const kimlik = /^[a-z]{3}-\d+$/, soru = /^[a-z]{3}-y\d+$/, gun = /^\d{4}-\d\d-\d\d$/, COK = 1e15, metin = m => String(m ?? '').slice(0, 4000);
    x = nes(x);
    Object.entries(nes(x.b)).forEach(([id, r]) => { if (kimlik.test(id) && r && typeof r === 'object') K.b[id] = { i: sayi(r.i, 0, 5), p: sayi(r.p, 0, 5), n: sayi(r.n, 1, 9999), t: sayi(r.t, 0, COK) }; });
    if (Array.isArray(x.y)) K.y = [...new Set(x.y.filter(y => typeof y === 'string' && /^[a-z]{3}-\d+:\d$/.test(y)))];
    if (x.k && kimlik.test(x.k.id)) K.k = { id: x.k.id, i: Math.floor(sayi(x.k.i, 0, 99)), c: Array.isArray(x.k.c) ? x.k.c.slice(0, 9).map(Boolean) : [] };
    K.sessiz = x.sessiz === true; K.yt = sayi(x.yt, 0, COK);
    const GUN = 1e6, tam = (n, a, b) => Math.floor(sayi(n, a, b));
    Object.entries(nes(x.o)).forEach(([id, r]) => {
      if (!kimlik.test(id) || !r || typeof r !== 'object' || !(r.z > 0)) return;
      const g = {}; Object.entries(nes(r.g)).forEach(([a, n]) => { if (/^(\d{1,2}|[a-z]{2,12}|[a-z]{3}-y\d+)$/.test(a)) g[a] = tam(n, 0, GUN); });
      K.o[id] = { s: tam(r.s, 0, 4), z: tam(r.z, 1, GUN), t: tam(r.t, 0, GUN), d: tam(r.d, 1, 3), m: tam(r.m, 0, 3), r: tam(r.r, -2, 2), w: /^[01]{0,5}$/.test(r.w) ? r.w : '', u: r.u === 1 ? 1 : 0, og: tam(r.og, 0, GUN), ka: tam(r.ka, 0, GUN), l: metin(r.l).slice(0, 12), g };
    });
    const m = nes(x.tm); K.tm = { t: tam(m.t, 0, GUN), n: tam(m.n, 0, 999), d: tam(m.d, 0, 999) };
    if (x.gn && Array.isArray(x.gn.l)) K.gn = { t: tam(x.gn.t, 0, GUN), l: x.gn.l.filter(m => m && /^(tamir|bolum|zayif|konu|islem)$/.test(m.k) && typeof m.d === 'string').slice(0, 3).map(m => ({ k: m.k, d: m.d.slice(0, 3), x: metin(m.x).slice(0, 40) })) };
    const ders = /^[a-z]{3}$/, ikili = o => Object.fromEntries(Object.entries(nes(o)).filter(([d, l]) => ders.test(d) && Array.isArray(l) && l[0] > 0).map(([d, l]) => { const n = tam(l[0], 1, 9999); return [d, [n, sayi(l[1], 0, n * 10)]]; }));
    Object.entries(nes(x.ok)).forEach(([d, a]) => { if (!ders.test(d) || !a || typeof a !== 'object') return; const uyar = id => typeof id === 'string' && kimlik.test(id) && id.startsWith(d + '-'); K.ok[d] = { s: Array.isArray(a.s) ? [...new Set(a.s.filter(uyar))] : [], b: a.b === 'son' || uyar(a.b) ? a.b : '', t: tam(a.t, 0, GUN) }; });
    K.gb = tam(x.gb, 0, GUN);
    Object.entries(nes(nes(x.h).k)).forEach(([k, v]) => { if (/^[a-z]{3,10}$/.test(k) && [0, 1, 2].includes(v)) K.h.k[k] = v; });
    K.h.g = tam(nes(x.h).g, 0, 9); K.h.g2 = tam(nes(x.h).g2, 0, 9); if (/^(acik|sistem)$/.test(x.tema)) K.tema = x.tema;
    Object.entries(nes(x.gl)).forEach(([g, r]) => {
      if (!/^\d{5}$/.test(g) || !r || typeof r !== 'object') return; const y = {};
      Object.entries(nes(r.y)).forEach(([t, l]) => { if (/^[krioy]$/.test(t)) y[t] = Object.fromEntries(Object.entries(nes(l)).filter(([d, n]) => ders.test(d) && n > 0).map(([d, n]) => [d, tam(n, 1, 9999)])); });
      const o = ikili(r.o); Object.values(o).forEach(l => { l[1] = Math.min(l[0], Math.floor(l[1])); });
      K.gl[g] = { o, a: ikili(r.a), b: Array.isArray(r.b) ? r.b.filter(i => typeof i === 'string' && kimlik.test(i)).slice(0, 99) : [], y };
    });
    const z = nes(x.yz), Z = K.yz;
    Object.entries(nes(z.tarih)).forEach(([d, t]) => { if (/^[a-z]{3}[23]?$/.test(d) && (t === '' || gun.test(t))) Z.tarih[d] = t; });
    Object.entries(nes(z.konu)).forEach(([d, l]) => { if (/^[a-z]{3}[23]?$/.test(d) && Array.isArray(l)) Z.konu[d] = l.filter(k => typeof k === 'string' && k.length < 40); });
    Object.entries(nes(z.s)).forEach(([id, r]) => { if (soru.test(id) && r && typeof r === 'object') Z.s[id] = { p: sayi(r.p, 0, 10), n: sayi(r.n, 1, 9999), t: sayi(r.t, 0, COK) }; });
    Object.entries(nes(z.g)).forEach(([id, r]) => { if (/^[a-z]{2,12}$/.test(id) && r && typeof r === 'object') Z.g[id] = { d: sayi(r.d, 0, 99999), n: sayi(r.n, 0, 99999), t: sayi(r.t, 0, COK) }; });
    if (Array.isArray(z.d)) Z.d = z.d.filter(r => r && /^[a-z]{3}$/.test(r.d)).slice(-60).map(r => ({ d: r.d, p: sayi(r.p, 0, 100), s: sayi(r.s, 0, 99999), t: sayi(r.t, 0, COK) }));
    const a = z.a;
    if (a && /^[a-z]{3}$/.test(a.d) && Array.isArray(a.q) && a.q.length && a.q.every(q => soru.test(q))) {
      Z.a = { d: a.d, q: a.q.slice(0, 7), i: Math.floor(sayi(a.i, 0, 6)), s: sayi(a.s, 0, 99999), b: a.b === 'puan' ? 'puan' : 'coz', c: {}, r: {} };
      Z.a.q.forEach(q => { const c = nes(nes(a.c)[q]), r = nes(a.r)[q]; Z.a.c[q] = { m: metin(c.m), k: Array.isArray(c.k) ? c.k.slice(0, 6).map(v => metin(v).slice(0, 30)) : [] }; if (Array.isArray(r)) Z.a.r[q] = r.slice(0, 9).map(Boolean); });
    }
    return K;
  },
  ac() {
    const ham = KAYIT.oku(KAYIT.ANAHTAR); if (!ham) return KAYIT.bos();
    let x; try { x = JSON.parse(ham); } catch (e) { KAYIT.yaz(KAYIT.BOZUK, ham); return KAYIT.bos(); }
    if (!(x?.v >= 2) && !KAYIT.oku(KAYIT.ESKI)) KAYIT.yaz(KAYIT.ESKI, ham);
    return KAYIT.temizle(x);
  },
  /* Yedek kodu: G9-<sağlama>-<base64>. Sağlama, eksik kopyalanan kodu yakalar. */
  saglama(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); },
  kod(K) { let s = ''; new TextEncoder().encode(JSON.stringify(K)).forEach(b => { s += String.fromCharCode(b); }); s = btoa(s); return `G9-${KAYIT.saglama(s)}-${s}`; },
  coz(m) {
    const x = String(m).replace(/\s+/g, '').match(/^G9-([a-z0-9]+)-([A-Za-z0-9+/=]+)$/);
    if (!x) throw Error('Bu bir Garaj 9 yedek kodu değil. Kod "G9-" ile başlar.');
    if (KAYIT.saglama(x[2]) !== x[1]) throw Error('Kod eksik ya da değişmiş. Yedeği baştan sona yeniden kopyala.');
    return KAYIT.temizle(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(x[2]), c => c.charCodeAt(0)))));
  }
};
