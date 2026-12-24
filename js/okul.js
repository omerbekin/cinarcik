/* Okul ayarı: sınıf hangi derste nerede? app: {S, $, K, kaydet, motor, yazili}
   K.ok[ders] = { s: öğretmenin sırası [bölüm…], b: seçilen konu ('' takvime göre, 'son' hepsi işlendi), t: seçildiği gün }
   Seçimden sonra konum takvimle birlikte ilerler: takvim iki konu ilerlediyse sınıf da iki konu ilerlemiş sayılır. */
const OKUL = app => {
  const { S, $, K, kaydet } = app, BAS = Date.UTC(2026, 8, 14) / 864e5;
  const bugun = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5; };
  /* 14 Eylül 2026 = 1. hafta. Tatiller sayılmaz: 16-20 Kasım, 25 Ocak - 5 Şubat, 8-12 Mart. 36. hafta 14-18 Haziran 2027 */
  const DONEM2 = BAS + 133, SON = BAS + 280;
  const hamHafta = g => { const h = Math.floor((g - BAS) / 7) + 1; return h >= 27 ? h - 4 : h === 26 ? 22 : h >= 22 ? h - 3 : h >= 20 ? 18 : h >= 10 ? h - 1 : h; };
  const hafta = () => { const g = bugun(); return g < BAS || g >= SON || (g >= DONEM2 && g < DONEM2 + 14) ? null : hamHafta(g); };
  const donem = (g = bugun()) => g >= DONEM2 ? 2 : 1;
  /* Hangi sınav dönemi? 1: 1. dönem 2. yazılı, 2: 2. dönem 1. yazılı, 3: 26 Nisan 2027'den sonra 2. dönem 2. yazılı */
  const sinav = () => donem() === 1 ? 1 : bugun() >= BAS + 224 ? 3 : 2;
  const sira = d => { const s = K().ok[d]?.s || [], b = DERS[d].b; return [...s.map(id => b.find(x => x.id === id)).filter(Boolean), ...b.filter(x => !s.includes(x.id))]; };
  const takvim = (d, g) => DERS[d].b.filter(b => b.hafta <= hamHafta(g)).length;
  /* Sınıfta kaç konuya gelindi (o an işlenen dahil) */
  const konum = d => {
    const l = sira(d), a = K().ok[d]; if (!a?.b) return Math.min(l.length, takvim(d, bugun()));
    const i = a.b === 'son' ? l.filter(b => donemi(b) <= donem(a.t)).length : l.findIndex(b => b.id === a.b) + 1;
    return Math.max(1, Math.min(l.length, i + Math.max(0, takvim(d, bugun()) - takvim(d, a.t))));
  };
  const simdi = d => sira(d)[konum(d) - 1] || null;

  const sayfa = acikD => {
    const D = Object.values(DERS), Y = app.yazili;
    S.innerHTML = `<div class="metin yz"><p><button type="button" data-git="">Garaja dön</button></p><h2>Okul ayarı</h2><p class="alt-yazi">Konular MEB'in yıllık planına göre geliyor. Öğretmenin geride, ileride ya da farklı sıradaysa buradan düzelt; günlük görevler buna göre seçilir.</p>
${D.map(d => { const l = sira(d.id), n = konum(d.id), s = simdi(d.id), a = K().ok[d.id], t = Y.tarih(d.id), secim = (a?.b === 'son' && donem(a.t) === donem()) || (a?.b && n >= l.length && takvim(d.id, bugun()) > takvim(d.id, a.t) && a.b !== s.id) ? 'son' : a?.b ? s.id : '';
      return `<details id="o-${d.id}" ${acikD === d.id ? 'open' : ''}><summary style="--r:${d.renk}"><span class="tugla">${d.ad[0]}</span><h3>${d.ad}<small>${s ? `${a?.b ? 'Sınıfta' : 'Takvime göre'}: ${s.konu}` : 'Dönem henüz başlamadı'}</small></h3><span>${n}/${l.length}</span></summary><div class="okul" data-d="${d.id}">
<label class="alan">Şu an sınıfta neredeyiz?<select data-i="yer"><option value="" ${secim === '' ? 'selected' : ''}>Bilmiyorum, takvime göre</option>${l.map((b, i) => `<option value="${b.id}" ${secim === b.id ? 'selected' : ''}>${i + 1}. ${b.konu}</option>`).join('')}<option value="son" ${secim === 'son' ? 'selected' : ''}>Bu dönemin konuları bitti</option></select></label>
<label class="alan">${['2. yazılı', '2. dönem 1. yazılı', '2. dönem 2. yazılı'][sinav() - 1]} tarihi<input type="date" data-i="tarih" value="${t}"></label>${Y.resmi(d.id) && Y.resmi(d.id) !== t ? `<p><button type="button" data-i="resmi">Resmî tarihe dön: ${Y.tarihYaz(Y.resmi(d.id))}</button></p>` : ''}
<p><a class="dugme" href="#yazili-${d.id}">Sınavda çıkacak konuları işaretle</a></p>
<h4>Öğretmenin sırası</h4><ol class="siralama">${l.map((b, i) => `<li class="${i < n ? 'islendi' : ''}"><span>${b.konu}${i === n - 1 ? ' <b>(şu an)</b>' : ''}<small>${b.ad}</small></span><button type="button" data-i="yukari" data-n="${i}" ${i ? '' : 'disabled'} aria-label="${b.konu}: yukarı al">↑</button><button type="button" data-i="asagi" data-n="${i}" ${i < l.length - 1 ? '' : 'disabled'} aria-label="${b.konu}: aşağı al">↓</button></li>`).join('')}</ol>${a?.s?.length ? '<p><button type="button" data-i="duz">Yıllık plan sırasına dön</button></p>' : ''}</div></details>`; }).join('')}
<p class="giris" style="margin-top:18px">Seçtiğin yer takvimle birlikte ilerler. Sınıf takılır ya da hızlanırsa yeniden seç. Sırası değişen konularda ilerlemen kaybolmaz.</p></div>`;
    const yenile = (d, odak) => { app.motor.yenile(); kaydet(); const y = scrollY; sayfa(d); scrollTo(0, y); if (odak) S.querySelector(`[data-d="${d}"] ${odak}`)?.focus({ preventScroll: true }); };
    const kay = d => K().ok[d] ||= { s: [], b: '', t: bugun() };
    $('.yz').onchange = e => {
      const k = e.target.dataset.i, d = e.target.closest('.okul')?.dataset.d; if (!d) return;
      if (k === 'yer') { const a = kay(d); a.b = e.target.value; a.t = bugun(); yenile(d, '[data-i=yer]'); }
      if (k === 'tarih') { K().yz.tarih[app.yazili.anah(d)] = e.target.value; yenile(d, '[data-i=tarih]'); }
    };
    $('.yz').onclick = e => {
      const b = e.target.closest('button[data-i]'), d = b?.closest('.okul').dataset.d; if (!b) return; const k = b.dataset.i;
      if (k === 'resmi') { delete K().yz.tarih[app.yazili.anah(d)]; yenile(d, '[data-i=tarih]'); }
      if (k === 'duz' || k === 'yukari' || k === 'asagi') {
        const a = kay(d), yer = a.b && a.b !== 'son' ? simdi(d).id : a.b;
        if (k === 'duz') a.s = []; else { const l = sira(d).map(x => x.id), i = +b.dataset.n, j = i + (k === 'asagi' ? 1 : -1); [l[i], l[j]] = [l[j], l[i]]; a.s = l; }
        /* Sıra değişince seçilen konu aynı kalır */
        if (a.b) { a.b = yer; a.t = bugun(); }
        const j = +b.dataset.n + (k === 'asagi' ? 1 : -1); yenile(d, k === 'duz' ? '[data-i=yer]' : `[data-i=${k}][data-n="${j}"]:not(:disabled), [data-d="${d}"] [data-n="${j}"]:not(:disabled)`);
      }
    };
  };
  return { hafta, donem, sinav, sira, konum, simdi, islendi: b => sira(b.d).indexOf(b) < konum(b.d), sayfa };
};
