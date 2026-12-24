/* 2. dönem içeriği: bir bölümün her şeyi tek nesnede. Dosyalar dersin 1. dönem dosyalarından sonra yüklenir.
   B2(ders, { kod, konu, hafta, ad, merak, gorev, sahne, etiket, adim, test, ek, acik, uret })
     kod     yazılı konusunun kodu (derste tek olmalı) · konu: ders kitabındaki ad · hafta: yıllık plandaki hafta (19 ve sonrası)
     gorev   bölüm başındaki görev cümlesi · sahne: bölüm sonundaki tek konuşma satırı ('U: …')
     etiket  [['G' | 'R' | 'K', iddia, kaynak notu], …]
     test    5 soru: [soru, DOĞRU, yanlış, yanlış, yanlış, açıklama, 'neden~neden~neden', tür, düzey]
             tür: tek harf ya da yanlış başına bir harf (k r i o y, bkz. ogren/turler.js) · düzey: 1 ya da 2
     ek      2 soru: şıklı [soru, DOĞRU, yanlış ×3, açıklama, nedenler, tür] ya da sayısal { s, c, x, y } (bkz. ogren/00-yardimci.js)
     acik    açık uçlular: [soru, örnek cevap, [[puan, ölçüt, kutu no?], …], [[etiket, sayı], …]?], puanlar toplamı 10
     uret    işlem türleri: [kimlik, ad, üret(r)] (bkz. yazili/00-yardimci.js)
   Bölüm, soru ve şık sırası kayıtta kullanılır: yenisi hep SONA eklenir. */
const GOREV2 = {}, SAHNE2 = {}, ETIKET2 = {};
const B2 = (d, x) => {
  B(d, x.hafta, x.ad, x.merak, x.adim, x.test.map(t => t.slice(0, 6)));
  const b = BOLUM[BOLUM.length - 1], tur = t => t[t.length - 1];
  b.test.forEach((s, i) => { s[6] = x.test[i][6].split('~'); });
  b.konu = x.konu; b.duzey = x.test.map(t => t[8]); b.ek = x.ek.map(e => Array.isArray(e) ? [...e.slice(0, 6), e[6].split('~')] : e);
  TUR[b.id] = [...x.test.map(t => t[7]), ...x.ek.map(e => Array.isArray(e) ? e[7] : 'r')];
  GOREV2[b.id] = x.gorev; SAHNE2[b.id] = x.sahne; ETIKET2[b.id] = x.etiket.map(([t, i, n]) => ({ t, i, n }));
  KONU[d].push({ k: x.kod, ad: x.konu, h: x.hafta, b: [b.id] });
  x.acik.forEach(a => S(d, x.kod, ...a)); (x.uret || []).forEach(([id, ad, f]) => G(id, d, x.kod, ad, f));
};
