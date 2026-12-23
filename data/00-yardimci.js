/* İçerik dili. Her bölüm: B(ders, hafta, başlık, merak cümlesi, [adımlar], [sorular])
   Soru: [soru, DOĞRU, yanlış, yanlış, yanlış, açıklama] (şıklar ekranda karıştırılır)
   Sohbet: 'R' Riff (gitar), 'V' Volta (davul), 'P' Piksel (araştırmacı), 'U' Usta (garaj sahibi) */
const DERS = {}, BOLUM = [];
/* 19. hafta (8 Şubat 2027) ve sonrası 2. dönem ve 2. sezondur */
const donemi = b => b.hafta >= 19 ? 2 : 1;
const ders = (id, ad, renk, alt) => { DERS[id] = { id, ad, renk, alt, b: [] }; };
const B = (d, hafta, ad, merak, adim, test) => {
  const e = { id: d + '-' + (DERS[d].b.length + 1), d, hafta, ad, merak, adim, test };
  DERS[d].b.push(e); BOLUM.push(e);
};
const sohbet = (...m) => ({ t: 'sohbet', m });
const kart = (h, x) => ({ t: 'kart', h, x });
const tahmin = (q, dogru, y1, y2, acik) => ({ t: 'tahmin', q, o: [dogru, y1, y2].filter(Boolean), x: acik });
const oyun = (ad, h, x, a) => ({ t: 'oyun', ad, h, x, a });
const ayir = (h, k) => ({ t: 'ayir', h, k });
const sirala = (h, l) => ({ t: 'sirala', h, l });
const esle = (h, l) => ({ t: 'esle', h, l });
const ozet = (...l) => ({ t: 'ozet', l });
