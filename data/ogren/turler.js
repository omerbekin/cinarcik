/* Yanlış türleri: haftalık raporda sayılır.
   Her bölüm için 7 grup: testteki 5 soru, sonra 2 ek soru. Gruptaki harfler yanlış şıkların türüdür (veri sırasıyla).
   Tek harf, sorunun bütün yanlışları aynı türden demektir. Şık değişirse harfi de değiştirilir. */
const TUR_AD = {
  k: ['Kavram karıştırma', 'Benzer iki kavramın farkını bir cümleyle yazmak iyi gelir.'],
  r: ['Kural ya da yöntem hatası', 'Çözülmüş bir örneği adım adım kapatıp yeniden yazmak iyi gelir.'],
  i: ['İşlem, işaret ya da birim hatası', 'Yöntem doğru. Son adımda sonucu yerine koyup kontrol etmek yeter.'],
  o: ['Soruyu eksik okuma', 'Ne istendiğinin altını çizip cevaptan önce bir kez daha okumak iyi gelir.'],
  y: ['Yorum ve çıkarım hatası', 'Cevabın dayanağını metinde, grafikte ya da veride göstermek iyi gelir.']
};
const TUR = Object.fromEntries(`
mat-1 r r rir r r|ro y
mat-2 ror rir i rro r|ro ryy
mat-3 rko krr rro rkk r|rio krr
mat-4 k k y k k|yyk y
mat-5 rri r r rri k|roo ror
mat-6 kki kki kri r y|orr y
mat-7 ori ikr iro k k|iik rrk
mat-8 ioi rii iio oii roo|oo y
mat-9 r oio r i koi|okk roo
mat-10 k k i k k|ro k
mat-11 oor k oro r rii|rr r
fiz-1 k k k k k|k k
fiz-2 k k k y k|y y
fiz-3 k k k k y|ii k
fiz-4 r r rii r r|r y
fiz-5 k k k k k|k y
fiz-6 kik koo rri k k|iri k
fiz-7 k k k k k|k y
fiz-8 r rii y y y|ri y
kim-1 k k k k k|k y
kim-2 k k k y y|y y
kim-3 k k oro kik k|rk y
kim-4 k r r r k|or y
kim-5 rrk kir k k y|ror k
kim-6 k k r k k|y k
kim-7 k r k k k|y r
kim-8 k kok okk r k|kik k
biy-1 k k k k k|y y
biy-2 k k k y y|y o
biy-3 k k k k k|k y
biy-4 k k k k y|y k
biy-5 k k k r k|r y
biy-6 k k k k y|r y
biy-7 k k k o k|o y
ede-1 y k k y k|y y
ede-2 k k k k k|k k
ede-3 k k k k k|k y
ede-4 k k y k k|y k
ede-5 k k k k k|k y
ede-6 k k k k k|y y
ede-7 k k k k k|k k
tar-1 k k k k k|k y
tar-2 k k k k k|y y
tar-3 k k k y k|y y
tar-4 k y k y k|y y
tar-5 k k k k k|o y
tar-6 k k k k y|k y
cog-1 k k k k y|k y
cog-2 rii k k k ioi|ro y
cog-3 orr rri k k k|o k
cog-4 k k k k y|y k
cog-5 k k k k y|y y
cog-6 ror k k k k|io y
cog-7 k k k k k|y y
cog-8 k k y y k|y y
ing-1 k k r r r|r y
ing-2 r r r r k|k y
ing-3 k k r r r|k y
ing-4 k r k r k|k y
din-1 k k k k k|y y
din-2 k k k y k|y y
din-3 k k k k k|k k
din-4 k k y k k|y y
din-5 k k k k k|y y`.trim().split('\n').map(s => { const [id, ...l] = s.split(/[ |]/); return [id, l]; }));
/* (bölüm, soru no, kaçıncı yanlış) → tür harfi */
const yanlisTuru = (id, j, i) => { const t = TUR[id]?.[j]; return !t || !(i >= 0) ? '' : t.length === 1 ? t : t[i] || ''; };
/* İşlem üreteçlerinde tür, gösterilen nedenden çıkar */
const islemTuru = n => !n ? '' : /işaret|bir sıfır|karekökü|metrekareye|fazla saydın/i.test(n) ? 'i' : /unuttun|atladın|bıraktın|buldun|düşüş miktarı|kestiği değer|Yalnız üst/i.test(n) ? 'o' : 'r';
