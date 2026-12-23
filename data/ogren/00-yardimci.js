/* Öğrenme motorunun içeriği. O(bölüm, düzeyler, yanlış nedenleri, ek sorular)
   düzeyler: bölüm testindeki 5 sorunun düzeyi, '11212' gibi (1 temel, 2 uygulama)
   yanlış nedenleri: her soru için bir satır; 1., 2. ve 3. yanlış şıkkın nedeni "~" ile ayrılır (test dizisindeki sırayla)
   ek sorular: ilki uygulama (2), ikincisi yazılı (3) düzeyindedir ve testte görünmez, tekrarda gelir
     şıklı:   [soru, DOĞRU, yanlış, yanlış, yanlış, açıklama, 'neden~neden~neden']
     sayısal: { s: soru, c: [[etiket, sayı]], x: açıklama, y: [[yanlış sayı, neden]] }
   Kayıtta ek sorular "mat-1:5", "mat-1:6" diye geçer: yeni ek soru hep SONA eklenir. */
const O = (id, duzey, neden, ...ek) => {
  const b = BOLUM.find(x => x.id === id);
  neden.trim().split('\n').forEach((s, j) => { b.test[j][6] = s.trim().split('~'); });
  b.duzey = [...duzey].map(Number); b.ek = ek.map(e => Array.isArray(e) ? [...e.slice(0, 6), e[6].split('~')] : e);
};
/* Birden çok bölümü olan yazılı konularında açık uçlu soru ya da işlem hangi bölüme ait (diğerleri konunun bölümüne gider) */
const ILGI = { us: 'mat-1', kok: 'mat-2', 'mat-y1': 'mat-1', 'mat-y2': 'mat-2', 'mat-y3': 'mat-1', tanecik: 'kim-3', 'biy-y8': 'biy-5', 'biy-y11': 'biy-5', 'biy-y10': 'biy-7', 'ede-y1': 'ede-2', 'ede-y2': 'ede-1' };
