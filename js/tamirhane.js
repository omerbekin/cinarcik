/* Tamirhane ekranları: günlük bakım, tek konu çalışması, konu durumları. Kararları motor.js verir. */
const TAMIRHANE = app => {
  const { S, $, K, kaydet, bul, motor } = app, DUZEY = ['Otomatik', 'Temel', 'Uygulama', 'Yazılı'];
  const DURUM = { tamam: 'Boya bekliyor', ogrenildi: 'Öğrenildi', kalici: 'Kalıcı' };
  const durumYaz = id => { const d = motor.durum(id); return d ? DURUM[d.ad] + (d.bakim ? ' · bakım zamanı' : '') : ''; };

  /* ---------- Soru oturumu: konular = bölüm kimlikleri, her biri bir soru ---------- */
  const oturum = (konular, bas, tekrarla) => {
    const N = konular.length, c = app.cerceve('#d9241c', N), sorulan = {}, sonuc = []; let i = 0, acikSoruldu = false;
    const ilerle = () => (++i < N ? sor() : bitir());
    const sor = () => {
      const id = konular[i], b = bul(id), ders = DERS[b.d].ad, q = motor.sec(id, { oto: acikSoruldu, haric: sorulan[id] || [] }); (sorulan[id] ||= []).push(q.a);
      const el = c.yeni(), ust = `${bas} ${i + 1} / ${N} · ${ders}, ${b.ad}`, sonAd = i === N - 1 ? 'Bitir' : 'Sonraki'; c.dolum(i); c.geri.hidden = true; c.ileri.hidden = true;
      /* tur: yanlışın türü (rapor); açık uçluda puan */
      const bitti = (ok, tur, puan) => {
        if (puan == null) app.rapor.cevap(b.d, ok, tur); else app.rapor.acik(b.d, puan);
        const once = motor.duzey(id), olay = motor.cevap(id, q, ok), simdi = motor.duzey(id); sonuc.push({ id, ok, olay }); kaydet();
        const not = [olay === 'boya' ? 'Parça boyandı: bu konu öğrenildi.' : olay === 'krom' ? 'Parça krom oldu: bu konu kalıcı.' : '', simdi !== once ? `Bu konuda düzey ${simdi > once ? 'yükseldi' : 'düştü'}: ${DUZEY[simdi]}.` : ''].filter(Boolean).join(' ');
        if (not) $('.ac', el)?.insertAdjacentHTML('beforeend', `<p class="not">${not}</p>`);
      };
      if (q.t === 'sik') {
        el.innerHTML = `<p class="giris">${ust}</p><div class="soru">${q.s[0]}</div><div class="yer"></div>`;
        app.secmeli($('.yer', el), q.s.slice(1, 5), q.s[1], q.s[5], (ok, y) => { bitti(ok, yanlisTuru(id, +q.a, y)); c.ileri.hidden = false; c.ileri.textContent = sonAd; c.ileri.onclick = ilerle; }, q.s[6]);
      } else if (q.t === 'acik') acik(el, q, ust, bitti);
      else app.arac.sayisal(el, q.t === 'uret' ? app.arac.uret(q.s) : q.s, c, ust, false, sonAd, (ok, ned) => bitti(ok, q.t === 'uret' ? islemTuru(ned?.[1]) : yanlisTuru(id, +q.a, q.s.y.indexOf(ned))), ilerle);
    };
    /* Açık uçlu: öğrenci kendini puanlar, 10 üzerinden 7 ve üstü doğru sayılır. Geçilebilir, geçmek kayda yazılmaz. */
    const acik = (el, q, ust, bitti) => {
      const A = app.arac, h = { m: '', k: [] }, r = []; acikSoruldu = true;
      el.innerHTML = A.soruHTML(q.s, h, ust + ' · açık uçlu, yaklaşık 5 dakika'); A.soruDinle(el, h);
      c.geri.hidden = false; c.geri.textContent = 'Şimdi geç'; c.geri.onclick = () => { c.geri.hidden = true; ilerle(); };
      c.ileri.hidden = false; c.ileri.textContent = 'Cevabı gör';
      c.ileri.onclick = () => {
        r.push(...A.ilkIsaret(q.s, h)); const e = c.yeni(); c.geri.hidden = true; e.innerHTML = A.puanHTML(q.s, h, r, 'Şimdi kendini değerlendir'); A.puanDinle(e, q.s, r); c.ileri.textContent = 'Puanı kaydet';
        c.ileri.onclick = () => { const p = A.puanla(q.s, r), z = K().yz.s, o = z[q.a]; z[q.a] = { p, n: (o?.n || 0) + 1, t: Date.now() }; bitti(p >= 7, '', p); ilerle(); };
      };
    };
    const bitir = () => {
      const d = sonuc.filter(x => x.ok).length, yan = [...new Set(sonuc.filter(x => !x.ok).map(x => x.id))], boya = sonuc.filter(x => x.olay === 'boya'), krom = sonuc.filter(x => x.olay === 'krom');
      if (!tekrarla && sonuc.length) { motor.tamirBitti(sonuc.length, d); kaydet(); }
      const ad = l => l.map(x => bul(x.id || x).ad).join(', '), kalan = !tekrarla && motor.kuyruk().length;
      S.innerHTML = `<div class="metin sonuc"><h2>${tekrarla ? 'Bu konu tamam' : 'Bakım bitti'}</h2><p class="puan">${d}/${sonuc.length}</p>${boya.length ? `<p><b>Boyandı:</b> ${ad(boya)}</p>` : ''}${krom.length ? `<p><b>Krom oldu:</b> ${ad(krom)}</p>` : ''}${boya.length || krom.length ? app.garaj() : ''}${yan.length ? `<p>Yarın farklı bir soruyla dönecek: ${ad(yan)}.</p>` : sonuc.length ? '<p>Doğru yaptığın konular birkaç gün sonra farklı bir soruyla yeniden gelecek.</p>' : '<p>Bugün bir şey çözmedin, sorun değil.</p>'}<div class="sira"><button type="button" class="ana" data-git="">Garaja dön</button>${tekrarla ? '<button type="button" id="dvm">Üç soru daha</button>' + yan.map(id => `<a class="dugme" href="#${id}">Konuya bak</a>`).join('') : kalan ? '<button type="button" id="dvm">İstersen biraz daha</button>' : ''}<button type="button" data-git="tamirhane">Konu durumları</button></div></div>`;
      scrollTo(0, 0); sonuc.length && d === sonuc.length ? Ses.riff() : Ses.dogru();
      const t = $('#dvm'); if (t) t.onclick = () => tekrarla ? tekrarla() : gunluk();
    };
    sor();
  };
  const gunluk = () => {
    const l = motor.kuyruk(); if (l.length) return oturum(l, 'Bakım');
    S.innerHTML = `<div class="metin"><h2>Bugün bakım yok</h2><p>Zamanı gelen konu yok. Bitirdiğin bölümler 1, 3, 7, 16 ve 35 gün sonra farklı bir soruyla buraya gelir; yanlış yaptığın ertesi gün döner.</p><div class="sira"><button type="button" class="ana" data-git="">Garaja dön</button><button type="button" data-git="tamirhane">Konu durumları</button></div></div>`;
  };
  /* Tek konu: boya için yalnız kontrol sorusu kaldıysa 1, değilse 3 soru */
  const konu = (id, n) => { if (!K().o[id]) { location.hash = bul(id) ? id : 'tamirhane'; return; } oturum(Array(n || (motor.durum(id)?.kontrol ? 1 : 3)).fill(id), 'Soru', () => konu(id, 3)); };

  /* ---------- Konu durumları ---------- */
  const sayfa = () => {
    const n = motor.kuyruk().length, D = Object.values(DERS).map(d => ({ d, l: d.b.filter(b => K().b[b.id] && K().o[b.id]) })).filter(x => x.l.length), acikD = new Set([...S.querySelectorAll('details[open]')].map(x => x.id));
    S.innerHTML = `<div class="metin yz"><p><button type="button" data-git="">Garaja dön</button></p><h2>Tamirhane</h2><p class="alt-yazi">Her gün birkaç dakika: yanlışların ve zamanı gelen konular, her seferinde farklı bir soruyla.</p>
<div class="sira">${n ? `<a class="dugme ana" href="#tamir">Bugünün bakımı: ${n} soru</a>` : '<p><b>Bugün zamanı gelen konu yok.</b></p>'}</div>
<h3>Konu durumları</h3><ul class="anahtar"><li><i class="tugla tamam"></i><span><b>Boya bekliyor:</b> bölüm bitti, parça yerinde.</span></li><li><i class="tugla"></i><span><b>Öğrenildi:</b> soruların en az %80'i ilk denemede doğru, ayrıca bir işlem ya da açık uçlu soru doğru.</span></li><li><i class="tugla kalici"></i><span><b>Kalıcı:</b> en az 7 gün sonra farklı bir soruda yine doğru.</span></li></ul><p>Parçalar hiç sökülmez. Unutulan konuda yalnız "bakım zamanı" yazar.</p>
${D.length ? D.map(({ d, l }) => `<details id="t-${d.id}" ${acikD.has('t-' + d.id) || D.length === 1 ? 'open' : ''}><summary style="--r:${d.renk}"><span class="tugla">${d.ad[0]}</span><h3>${d.ad}<small>${l.filter(b => motor.durum(b.id).ad !== 'tamam').length} öğrenildi, ${l.filter(b => motor.durum(b.id).ad === 'kalici').length} kalıcı</small></h3><span>${l.length}/${d.b.filter(b => app.kapsam().includes(b)).length}</span></summary>${l.map(b => `<div class="konu" style="--r:${d.renk}"><p class="durum"><i class="tugla ${motor.durum(b.id).ad}"></i><span><strong>${b.ad}</strong><small>${durumYaz(b.id)}</small></span></p><div class="sira"><label class="duzey">Zorluk <select data-id="${b.id}">${DUZEY.map((x, i) => `<option value="${i}" ${K().o[b.id].m === i ? 'selected' : ''}>${i ? x : `${x} (${DUZEY[K().o[b.id].d]})`}</option>`).join('')}</select></label><a class="dugme" href="#tamir-${b.id}">${motor.durum(b.id).kontrol ? 'Boya: 1 soru' : '3 soru çöz'}</a></div></div>`).join('')}</details>`).join('') : '<p>Henüz biten bölüm yok. İlk bölümü bitirince burada görünür.</p>'}
<p class="giris" style="margin-top:18px">Otomatikte art arda iki doğru zorluğu bir düzey artırır, art arda iki yanlış bir düzey azaltır.</p></div>`;
    $('.yz').onchange = e => { const id = e.target.dataset.id; if (id) { motor.duzeySec(id, +e.target.value); kaydet(); } };
  };
  return { sayfa, gunluk, konu, durumYaz };
};
