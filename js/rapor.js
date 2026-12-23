/* Haftalık rapor. K.gl = { gün: { o: {ders: [cevap, doğru]}, a: {ders: [soru, puan toplamı]}, b: [ilk kez biten bölümler], y: {tür: {ders: adet}} } }
   K.gb: günlük kaydın başladığı gün (daha önce ilerlemesi olanlarda). Veri yalnız bu tarayıcıda durur. */
const RAPOR = app => {
  const { S, $, K } = app, SAKLA = 120, bugun = () => app.motor.bugun();
  const gun = () => { const G = K().gl, B = bugun(); if (!G[B]) { G[B] = { o: {}, a: {}, b: [], y: {} }; Object.keys(G).forEach(g => { if (B - g > SAKLA) delete G[g]; }); } return G[B]; };
  /* Otomatik puanlanan cevap; tur: yanlışın türü ya da '' */
  const cevap = (d, ok, tur) => { const g = gun(), o = g.o[d] ||= [0, 0]; o[0]++; if (ok) o[1]++; else if (tur) { const y = g.y[tur] ||= {}; y[d] = (y[d] || 0) + 1; } };
  const acik = (d, puan) => { const a = gun().a[d] ||= [0, 0]; a[0]++; a[1] += puan; };
  const bitti = id => { const b = gun().b; if (!b.includes(id)) b.push(id); };
  const hazirla = () => { if (!K().gb && !Object.keys(K().gl).length && Object.keys(K().b).length) K().gb = bugun(); };

  const pazartesi = g => g - (g + 3) % 7;
  const hesap = bas => {
    const son = bas + 6, icinde = g => g >= bas && g <= son, L = [...Array(7)].map((_, i) => K().gl[bas + i]), ders = {}, acikD = {}, tur = {};
    L.forEach(g => { if (!g) return;
      Object.entries(g.o).forEach(([d, [n, k]]) => { const x = ders[d] ||= { d, n: 0, k: 0 }; x.n += n; x.k += k; });
      Object.entries(g.a).forEach(([d, [n, p]]) => { const x = acikD[d] ||= { d, n: 0, p: 0 }; x.n += n; x.p += p; });
      Object.entries(g.y).forEach(([t, l]) => Object.entries(l).forEach(([d, n]) => { const x = tur[t] ||= { t, n: 0, d: {} }; x.n += n; x.d[d] = (x.d[d] || 0) + n; }));
    });
    const S = Object.keys(DERS), sirala = o => S.filter(d => o[d]).map(d => o[d]), top = sirala(ders), konu = k => BOLUM.filter(b => icinde(K().o[b.id]?.[k] || 0)).map(b => b.id);
    const T = Object.values(tur).sort((a, b) => b.n - a.n || a.t.localeCompare(b.t)), bir = T[0];
    return { bas, son, gunler: L.map(Boolean), n: top.reduce((t, x) => t + x.n, 0), k: top.reduce((t, x) => t + x.k, 0), ders: top.map(x => ({ ...x, y: Math.round(x.k / x.n * 100) })), acik: sirala(acikD).map(x => ({ ...x, y: Math.round(x.p / x.n * 10) })),
      bitti: [...new Set(L.flatMap(g => g?.b || []))].filter(id => app.bul(id)), ogrenildi: konu('og'), kalici: konu('ka'), deneme: K().yz.d.filter(r => icinde(bugunNo(r.t))),
      /* En az 3 kez ve tek başına önde olan tür yazılır; yoksa eğilim denmez */
      tur: bir && bir.n >= 3 && (!T[1] || T[1].n < bir.n) ? { t: bir.t, n: bir.n, d: S.filter(d => bir.d[d]).sort((a, b) => bir.d[b] - bir.d[a])[0] } : null };
  };
  const bugunNo = ms => app.motor.bugun(new Date(ms));

  const tarih = (g, o = { day: 'numeric', month: 'long' }) => new Date(g * 864e5).toLocaleDateString('tr-TR', { ...o, timeZone: 'UTC' }), ad = id => app.bul(id).konu;
  const oneriler = () => app.motor.oneriler(3), adet = n => n ? String(n) : 'yok';
  const toplamAd = () => app.kapsam().length === BOLUM.length ? 'Yıl toplamı' : 'Dönem toplamı';
  const metin = r => {
    const s = app.motor.say(), on = oneriler();
    return [`Garaj 9 haftalık rapor, ${tarih(r.bas)} - ${tarih(r.son)}`, '', `Çalışılan gün: ${r.gunler.filter(Boolean).length}`, `Biten bölüm: ${adet(r.bitti.length)}`,
      ...(r.n ? ['', `Otomatik puanlanan: ${r.n} soruda ${r.k} doğru`, ...r.ders.map(x => `${DERS[x.d].ad}: ${x.k}/${x.n} (%${x.y})`)] : []),
      ...(r.acik.length || r.deneme.length ? ['', 'Kendi puanladığı:', ...r.acik.map(x => `${DERS[x.d].ad}: ${x.n} açık uçlu, ortalama %${x.y}`), ...r.deneme.map(x => `${DERS[x.d].ad} denemesi: ${x.p}/100`)] : []),
      '', `Öğrenilen: ${r.ogrenildi.map(ad).join(', ') || 'yok'}`, `Kalıcı olan: ${r.kalici.map(ad).join(', ') || 'yok'}`,
      ...(r.tur ? ['', `En çok yapılan yanlış türü: ${TUR_AD[r.tur.t][0]} (${r.tur.n} kez, en çok ${DERS[r.tur.d].ad})`] : []),
      ...(on.length ? ['', 'Tekrar önerisi:', ...on.map((x, i) => `${i + 1}. ${DERS[app.bul(x.id).d].ad}: ${ad(x.id)} (${x.neden})`)] : []),
      '', `${toplamAd()}: ${s.tamam}/${app.kapsam().length} bölüm, ${s.ogrenildi} öğrenildi, ${s.kalici} kalıcı`].join('\n');
  };
  const sayfa = (gecen = false) => {
    const bu = pazartesi(bugun()), r = hesap(gecen ? bu - 7 : bu), m = metin(r), on = oneriler(), G = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], bt = BOLUM.filter(b => K().b[b.id]);
    const liste = l => l.length ? `<ul>${l.map(id => `<li>${DERS[app.bul(id).d].ad}: ${ad(id)}</li>`).join('')}</ul>` : '', ort = l => Math.round(l.reduce((t, b) => t + K().b[b.id].i, 0) / l.length * 20);
    const cubuk = (x, sag) => `<div class="satir" style="--r:${DERS[x.d].renk};--w:${x.y}%"><b>${DERS[x.d].ad}</b><span>${sag}</span><i></i></div>`, bos = !r.gunler.some(Boolean);
    S.innerHTML = `<div class="metin yz rapor"><p><button type="button" data-git="">Garaja dön</button></p><h2>Haftalık rapor</h2>
<div class="sira" style="margin:14px 0"><button type="button" id="bu" aria-pressed="${!gecen}">Bu hafta</button><button type="button" id="gecen" aria-pressed="${gecen}">Geçen hafta</button></div>
<p><b>${tarih(r.bas)} - ${tarih(r.son)}</b></p>${K().gb > r.bas && K().gb <= r.son ? `<p class="giris">Haftalık kayıt ${tarih(K().gb)} günü başladı; bu haftanın önceki günleri sayılmadı.</p>` : K().gb > r.son ? '<p class="giris">Haftalık kayıt bu haftadan sonra başladı.</p>' : ''}
<h3>Çalışılan günler: ${r.gunler.filter(Boolean).length}</h3><ol class="gunler">${G.map((g, i) => `<li class="${r.gunler[i] ? 'var' : ''}">${g}<span class="gizli">${r.gunler[i] ? ', çalışıldı' : ''}</span></li>`).join('')}</ol>
${bos ? '<p>Bu haftada kayıtlı çalışma yok.</p>' : ''}${r.bitti.length ? `<h3>Biten bölümler: ${r.bitti.length}</h3>${liste(r.bitti)}` : ''}
${r.n ? `<h3>Otomatik puanlanan sorular</h3><p>${r.n} soruda ${r.k} doğru. Bölüm testlerinin yalnız ilk denemesi, tamirhane ve işlem soruları sayılır.</p>${r.ders.map(x => cubuk(x, `${x.k}/${x.n} · %${x.y}`)).join('')}` : ''}
${r.acik.length || r.deneme.length ? `<h3>Kendi puanladığın sorular</h3><p>Bu puanları sen verdin; yukarıdaki sonuçlara karışmaz.</p>${r.acik.map(x => cubuk(x, `${x.n} açık uçlu · ortalama %${x.y}`)).join('')}${r.deneme.length ? `<ul>${r.deneme.map(x => `<li>${DERS[x.d].ad} denemesi: ${x.p}/100</li>`).join('')}</ul>` : ''}` : ''}
${r.ogrenildi.length ? `<h3>Öğrenilen konular: ${r.ogrenildi.length}</h3>${liste(r.ogrenildi)}` : ''}${r.kalici.length ? `<h3>Kalıcı olan konular: ${r.kalici.length}</h3>${liste(r.kalici)}` : ''}
${r.tur ? `<h3>En çok yapılan yanlış türü</h3><p><b>${TUR_AD[r.tur.t][0]}</b>: ${r.tur.n} kez, en çok ${DERS[r.tur.d].ad} dersinde. ${TUR_AD[r.tur.t][1]}</p>` : ''}
${on.length ? `<h3>Şimdi tekrar etmen iyi olur</h3><div class="liste">${on.map(x => `<a class="bolum tek" href="#tamir-${x.id}"><span><strong>${DERS[app.bul(x.id).d].ad}: ${ad(x.id)}</strong><small>${x.neden}</small></span></a>`).join('')}</div>` : ''}
<h3><label for="mtn">Gönderilecek mesaj</label></h3><textarea id="mtn" readonly></textarea><div class="sira" style="margin-top:12px"><a class="dugme ana" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(m)}">WhatsApp'ta aç</a><button type="button" id="kop">Mesajı kopyala</button></div><p class="giris" style="margin-top:12px">Rapor kendiliğinden bir yere gitmez ve içinde adın yazmaz. WhatsApp açılınca kişiyi sen seçersin.</p>
<h3>${toplamAd()}</h3><p>${bt.length}/${app.kapsam().length} bölüm bitti${bt.length ? `, testlerin ilk denemesinde ortalama %${ort(bt)}` : ''}. ${app.motor.say().ogrenildi} konu öğrenildi, ${app.motor.say().kalici} konu kalıcı.</p>${Object.values(DERS).map(d => { const l = d.b.filter(b => K().b[b.id]), n = d.b.filter(b => app.kapsam().includes(b)).length; return cubuk({ d: d.id, y: l.length / n * 100 }, `${l.length}/${n} bölüm${l.length ? ' · %' + ort(l) : ''}`); }).join('')}</div>`;
    $('#mtn').value = m; $('#bu').onclick = () => sayfa(false); $('#gecen').onclick = () => sayfa(true);
    $('#kop').onclick = async e => { try { await navigator.clipboard.writeText(m); e.target.textContent = 'Kopyalandı'; } catch (x) { $('#mtn').select(); e.target.textContent = 'Seçildi, elle kopyala'; } };
  };
  return { cevap, acik, bitti, hazirla, hesap, metin, pazartesi, sayfa };
};
