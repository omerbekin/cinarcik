O('mat-1', '11212', `
Üsleri çarptın. Çarpma, üssün üssü alınırken yapılır.~Tabanları çarptın. Taban değişmez, yalnız üsler toplanır.~Hem tabanı hem üssü çarptın. Taban 2 kalır, üsler toplanır.
Eksi üs sonucu negatif yapmaz, sayıyı ters çevirir.~Üssü tabanla çarptın. 5<sup>−2</sup>, 5'in −2 katı değildir.~Paydada 5 · 2 aldın, 5<sup>2</sup> = 25 olmalıydı.
Değeri doğru ama baştaki sayı 1 ile 10 arasında olmalı; 42 değil.~Üssün işareti ters: 10<sup>4</sup> sayıyı büyütür, oysa sayı 1'den küçük.~Değeri doğru ama 0,42 birden küçük; baştaki sayı en az 1 olmalı.
Üsleri topladın. Üssün üssünde çarpılır.~2<sup>3</sup> hesapladın. Üssün üssünde üsler çarpılır: 2 · 3 = 6.~Tabanın karesini aldın ama üssü de çarptın: kareyi iki kez saydın.
Desibeli kat sandın. Her 10 desibel ayrı bir 10 kat demektir.~4 · 10 · 10 aldın. 4 tane 10 çarpılmalı: 10<sup>4</sup>.~Üç kez 10 katı aldın. 40 desibelde dört tane 10 desibel var.`,
  { s: '4<sup>5</sup> = 2<sup>n</sup> ise n kaçtır?', c: [['n', 10]], x: '4 = 2<sup>2</sup>. (2<sup>2</sup>)<sup>5</sup> = 2<sup>10</sup>.', y: [[7, 'Üsleri topladın. Üssün üssünde çarpılır: 2 · 5.'], [5, '4\'ü 2\'nin kuvveti olarak yazmadan üssü aynen aldın.']] },
  ['Bir öğrencinin çözümü: "I. 2<sup>3</sup> · 4<sup>2</sup> = 2<sup>3</sup> · (2<sup>2</sup>)<sup>2</sup>. II. = 2<sup>3</sup> · 2<sup>4</sup>. III. = 2<sup>12</sup>. IV. = 4096." İlk hata hangi adımdadır?', 'III. adımda', 'I. adımda', 'II. adımda', 'IV. adımda', 'Çarpmada üsler toplanır: 2<sup>3+4</sup> = 2<sup>7</sup> = 128.', '4 = 2<sup>2</sup> yazmak doğrudur.~(2<sup>2</sup>)<sup>2</sup> = 2<sup>4</sup> doğrudur.~2<sup>12</sup> gerçekten 4096\'dır. Hata, 12\'nin bulunduğu adımda.']);
O('mat-2', '22212', `
8'i kesirle çarptın. Üst, çarpma değil kuvvet anlatır.~Yalnız küpkökü aldın, karesini almadın.~8 · 2 aldın. Önce küpkök, sonra kare gerekir.
Kök içlerini çıkardın. Çıkarmada kökler birleşmez, önce sadeleştir.~Katsayıları topladın: 5 + 2. İşlem çıkarma.~Kök içi ile katsayının yerini karıştırdın.
Eşlenikle çarpmak gerekir; eşleniğin işareti artıdır.~Paydadaki 6'yı bölmeyi unuttun.~Paydaki 6'yı kaybettin; 6 / 6 = 1 kalır.
Kök içlerini topladın. Çarpmada kök içleri çarpılır.~3 ile 12'yi toplayıp kökü unuttun.~Karekök almayı unuttun: √36 = 6.
Dışarı çıkanla içeride kalanı karıştırdın: 45 = 9 · 5, √9 dışarı çıkar.~9'u kökünü almadan dışarı çıkardın.~Alanı ikiye böldün. Karenin kenarı alanın kareköküdür.`,
  { s: '√72 = a√2 ise a kaçtır?', c: [['a', 6]], x: '72 = 36 · 2 ve √36 = 6.', y: [[36, '36\'yı kökünü almadan dışarı çıkardın.'], [3, 'Yalnız 9\'u çıkardın: √72 = 3√8. √8 de sadeleşir.']] },
  ['√30 için hangi yorum doğrudur?', '5 ile 6 arasındadır ve 5,5\'e çok yakındır', '15\'e eşittir, çünkü 30\'un yarısıdır', '6 ile 7 arasındadır ve 6\'ya çok yakındır', 'Tam olarak 5,5\'tir, çünkü 25 ile 36\'nın ortasıdır', '25 < 30 < 36 olduğundan 5 < √30 < 6. 5,5<sup>2</sup> = 30,25 olduğu için 5,5\'ten biraz küçüktür.', 'Karekök, yarısını almak değildir.~6<sup>2</sup> = 36, 30\'dan büyük. √30, 6\'dan küçük olmalı.~5,5<sup>2</sup> = 30,25 eder, tam 30 değil. Ayrıca 25 ile 36\'nın ortası 30,5\'tir.']);
O('mat-3', '21222', `
Uçları kapattın. 3, B'de yok; 5, A'da yok.~Birleşimi buldun. ∩ yalnız ortak kısımdır.~B kümesini aynen yazdın; A 5'te bitiyor.
Kesişimi buldun. ∪ ikisini birlikte alır.~7'yi içeri aldın. (…, 7) olduğundan 7 dışarıda.~−2'yi içeri aldın. Yuvarlak parantez dışarıda bırakır.
Merkezi 0 sandın. Uzaklık 5'ten ölçülür.~Uçları aldın. "<" uçları dışarıda bırakır.~Yalnız sağ tarafı aldın; 5'in solu da var.
4'ü bıraktın. 4, B'de olduğu için çıkarılır.~B \\ A'yı buldun. Soruda A \\ B var.~Kesişimi buldun. Fark, ortak kısmı atar.
"Dahil" uçları içeri alır; köşeli parantez gerekir.~2,5'i dışarıda bıraktın, o da dahil.~2,2'yi dışarıda bıraktın, o da dahil.`,
  { s: '|x − 2| ≤ 3 eşitsizliğini sağlayan kaç tam sayı vardır?', c: [['adet', 7]], x: '−1 ≤ x ≤ 5. Tam sayılar −1, 0, 1, 2, 3, 4, 5: 7 tane.', y: [[5, '"≤" uçları da alır: −1 ve 5 sayılmalı.'], [6, '5 − (−1) = 6 aldın. İki uç da dahil olunca bir eklenir.'], [3, 'Yalnız bir yönü saydın; 2\'nin iki yanına da bak.']] },
  ['Bir kursa 14 yaşını doldurmuş ama 18 yaşını doldurmamış olanlar katılabiliyor. Yarışma ekibi 16 yaşını doldurmuş ve 20 yaşını doldurmamış olanlardan kuruluyor. İki koşulu birden sağlayan yaşlar hangi aralıktadır?', '[16, 18)', '[14, 20)', '[16, 18]', '(16, 18)', '[14, 18) ∩ [16, 20) = [16, 18).', 'Birleşimi aldın. "İkisini birden" kesişim demektir.~18\'i doldurmamış olmalı, 18 dışarıda kalır.~16 yaşını dolduran katılabilir, 16 içeride olmalı.']);
O('mat-4', '11222', `
2 − 5 = −3, doğal sayı değil.~1 : 2 = 0,5, doğal sayı değil.~Doğal sayılar toplama ve çarpmaya göre kapalıdır.
√49 = 7, tam sayıdır.~Devirli ondalık kesir olarak yazılır: 12/99.~Zaten kesir, demek ki rasyonel.
Bu toplam irrasyonel. İddiayı destekler, çürütmez.~1 rasyonel. İddia iki irrasyonel sayı için.~2π irrasyoneldir, iddiayı çürütmez.
2 ile 3 arasında başka tam sayı yok.~4 ile 5 arasında başka doğal sayı yok.~2 ile 4 arasında başka çift sayı yok.
−1 tam sayıdır ama doğal değildir; ℤ, ℕ'nin içinde olamaz.~1/2 rasyoneldir ama tam sayı değildir.~1/2 rasyoneldir ama tam sayı değildir; ℚ, ℤ'nin içinde olamaz.`,
  ['Hangisi "Asal sayıların hepsi tektir." iddiasını çürütür?', '2', '9', '3', '1', '2 hem asal hem çifttir. Tek bir karşıt örnek iddiayı çürütmeye yeter.', '9 = 3 · 3, asal değil.~3 asal ve tek; iddiaya uyuyor.~1 asal sayı değildir.'],
  ['a rasyonel, b irrasyonel ve a ≠ 0 ise hangisi kesinlikle irrasyoneldir?', 'a · b', 'b · b', 'b + b · (−1)', 'a · a', 'a · b rasyonel olsaydı b = (a · b) / a da rasyonel olurdu; çelişki çıkar.', 'b = √2 dene: √2 · √2 = 2 rasyoneldir.~b − b = 0, rasyoneldir.~İki rasyonelin çarpımı rasyoneldir.']);
O('mat-5', '11122', `
İkisinin de artı olması 101 · 101 demektir.~Bu 99 · 99 olur.~100² − 1 olmalı; işaret ters.
Ortadaki 2 · 2x · 1 = 4x terimini unuttun.~2x'in karesinde 2'yi de kare al: 4x².~Ortadaki terimin 2 katını almadın.
Tam kare açılırsa ortada −14x çıkar.~Tam kare açılırsa ortada +14x çıkar ve 49 artı olur.~x ortak çarpan değil; 49'da x yok.
2ab'yi çıkarmadın: a² + b², (a + b)² değildir.~ab'yi bir kez çıkardın, iki kez çıkmalı.~2ab'yi eklemek yerine çıkarmalısın.
Yalnız x = 2 için doğru, her x için değil.~Yalnız x = 3 ve x = −3 için doğru.~Yalnız x = 1 için doğru.`,
  { s: '51² − 49² işleminin sonucu kaçtır?', c: [['sonuç', 200]], x: '(51 − 49)(51 + 49) = 2 · 100 = 200.', y: [[4, '(51 − 49)² hesapladın. İki kare farkı, farkın karesi değildir.'], [100, 'Yalnız toplamı yazdın; farkla (2) da çarpmalısın.'], [2, 'Yalnız farkı yazdın; toplamla (100) da çarpmalısın.']] },
  ['Kenarı (x + 3) m olan kare bahçenin içine kenarı x m olan kare havuz yapılıyor. Kalan alan hangisidir?', '6x + 9', '9', 'x² + 9', '3x + 9', '(x + 3)² − x² = x² + 6x + 9 − x² = 6x + 9.', 'Kenarların farkının karesini aldın. Alanların farkı gerekir.~Havuzun alanını çıkarmadın, üstelik 6x terimini unuttun.~Ortadaki terim 2 · x · 3 = 6x olmalı.']);
O('mat-6', '11222', `
Eğim −2, negatif. x arttıkça değer düşer.~Sabit fonksiyonda x'in katsayısı 0 olur.~İşaret hatası: −2x + 6 = 0 ise x = 3.
Bu, grafiğin y eksenini kestiği değer: g(0) = −12.~Bu eğim, sıfır değil.~İşaret hatası: 3x = 12, x pozitif.
Açılış ücreti ile km ücretinin yerini değiştirdin.~Açılış ücreti her km'de alınmaz, bir kez alınır.~Açılış ücreti eklenir, çıkarılmaz.
x + 2 grafiği sola (yukarı) kaydırır.~Bu, eğimi değiştirir; kaydırmaz.~Bu, eğimi yarıya indirir; kaydırmaz.
x = 0 dene: −8 çıkar, negatif.~x = 0 dene: 0 > −8 ama g(0) = −8 negatif.~x = 4'ün solunda değerler negatif.`,
  { s: '(0, 3) ve (2, 11) noktalarından geçen doğrusal fonksiyonun eğimi kaçtır?', c: [['eğim', 4]], x: '(11 − 3) / (2 − 0) = 8 / 2 = 4.', y: [[8, 'y\'deki değişimi x\'teki değişime (2) bölmedin.'], [0.25, 'Ters böldün: y değişimi, x değişimine bölünür.'], [7, 'y değerlerini toplayıp böldün; farkları almalısın.']] },
  ['Bir deponun suyu f(t) = 60 − 5t (litre, t dakika) ile değişiyor. Hangi yorum doğrudur?', 'Depo her dakika 5 litre boşalır ve 12. dakikada biter', 'Depo her dakika 5 litre dolar ve 12. dakikada taşar', 'Depo her dakika 60 litre boşalır ve 5. dakikada biter', 'Depoda başlangıçta 55 litre su vardır, sonra azalır', 'Eğim −5: her dakika 5 litre azalır. 60 − 5t = 0 ise t = 12.', 'Eğim negatif, su azalıyor.~60 başlangıçtaki miktar, dakikadaki değişim değil.~t = 0\'da 60 litre var; 55 bir dakika sonraki miktar.']);
O('mat-7', '21212', `
4, minimumun alındığı x değeri; soru fonksiyon değerini istiyor.~x = 4 yazınca içerisi 0 olur, −4 çıkmaz.~+1'i unuttun: mutlak değer 0 olsa da 1 eklenir.
İşaret hatası: x + 3 = 0 ise x = −3.~Bu, y eksenini kestiği nokta.~Mutlak değer negatif olamaz, köşe x ekseni üzerinde.
−5 durumunda x = 1 − 5 = −4 olur; işaret hatası.~Merkezi 0 sandın; uzaklık 1'den ölçülür.~Diğer yönü unuttun: x − 1 = −5 de olabilir.
Kollar aşağı açılıyor; 2 en büyük değer.~Tepe noktası var: x = 0'da 2.~x = 0'dan sonra azalır.
x negatif, |x| ise negatif olamaz.~Yalnız x = 0 için doğru.~Mutlak değer, sayının tersi değildir.`,
  { s: 'm(x) = |x − 6| − 2 fonksiyonunun sıfırları nedir?', c: [['küçük sıfır', 4], ['büyük sıfır', 8]], x: '|x − 6| = 2 ise x − 6 = 2 veya x − 6 = −2. x = 8 veya x = 4.', y: [[-8, 'İşaret hatası: x − 6 = −2 ise x = 6 − 2.'], [-4, 'İşaret hatası: −2 + 6 = 4.'], [6, 'Bu köşenin x değeri; orada fonksiyon −2 olur.']] },
  ['Bir makine 50 mm boyunda vida üretiyor, en çok 0,2 mm sapma kabul ediliyor. Kabul edilen boylar (x) hangisiyle anlatılır?', '|x − 50| ≤ 0,2', '|x − 0,2| ≤ 50', '|x + 50| ≤ 0,2', '|x − 50| ≥ 0,2', '50\'ye uzaklık en çok 0,2: 49,8 ile 50,2 arası.', 'Merkez 50, sapma 0,2; yerlerini değiştirdin.~Bu, −50\'ye uzaklığı ölçer.~Bu, kabul edilmeyen (çok sapan) vidaları anlatır.']);
O('mat-8', '11222', `
7'yi karşıya eksi geçirdin: 11 + 7 = 18 olmalı.~3'e bölmeyi unuttun: 3x = 18.~5 dene: 3 · 5 − 7 = 8, 11 değil.
Negatife bölünce yön değişir, değiştirmedin.~Hem işareti hem yönü kaçırdın: 12 / (−3) = −4.~İşaret hatası: 12 / (−3) = −4.
x = 10 dene: A 150, B 200; eşit değil.~x = 2 dene: A 70, B 40; eşit değil.~10x = 50'yi 10'a bölmeyi unuttun.
Elindeki 2400'ü saymadın.~2400 + 300 · 8 = 4800, yetmiyor.~2400 + 300 · 11 = 5700, 300 TL eksik.
1'i de saydın. 3 · 1 − 1 = 2, "2'den büyük" değil.~Yalnız 3'ü aldın; 2 de sağlar.~Kaç tane olduğunu buldun. Sayıların toplamı isteniyor: 2 + 3 = 5.`,
  { s: 'Üç ardışık tam sayının toplamı 72 ise en büyüğü kaçtır?', c: [['en büyük', 25]], x: 'x + (x + 1) + (x + 2) = 72, 3x = 69, x = 23. En büyüğü 25.', y: [[23, 'En küçüğü buldun; soru en büyüğü istiyor.'], [24, 'Ortancayı buldun; en büyüğü bir fazlası.']] },
  ['"3 − 2x > 9" eşitsizliğinin çözümü: "I. −2x > 6. II. x > −3. III. En küçük tam sayı −2\'dir." İlk hata nerededir?', 'II. adımda, yön değişmeliydi', 'I. adımda, 3 toplanmalıydı', 'III. adımda, en küçük −3 olmalıydı', 'Hata yoktur, çözüm doğrudur', '−2\'ye bölünce yön değişir: x < −3. En büyük tam sayı −4 olur.', '9 − 3 = 6, I. adım doğru.~III, II\'deki yanlışa dayanıyor; ilk hata daha önce.~x = 0 dene: 3 > 9 yanlış; oysa 0 > −3 sağlıyor.']);
O('mat-9', '12112', `
4 tam sınırda: 4 + 5 = 9, üçgen kapanmaz.~14 tam sınırda: 5 + 9 = 14, üçgen kapanmaz.~5 + 9 = 14, 15'e yetişmez.
Üçüncü iç açıyı buldun: 180 − 115. Soru dış açıyı istiyor.~40 ile 75'i toplarken hata var: 115.~40'ı 180'den çıkardın; bu başka köşenin dış açısı.
8, 11'den kısa; karşısındaki açı en büyük değil.~5 en kısa kenar, karşısında en küçük açı var.~Kenarlar farklıysa açılar da farklıdır.
3 + 5 = 8 > 7, kapanır.~6 + 8 = 14 > 10, kapanır.~5 + 5 = 10 > 9, kapanır.
Dış açıların toplamı 360°. 180 − 110 ile iç açıyı buldun.~Bu, dış açısı 130° olan köşenin iç açısı.~120 + 130 = 250; 360 − 250 = 110.`,
  { s: 'İkizkenar üçgenin tepe açısı 40° ise taban açılarından biri kaç derecedir?', c: [['derece', 70]], x: '(180 − 40) / 2 = 70.', y: [[140, 'İki taban açısının toplamını buldun; 2\'ye böl.'], [100, '40\'ı taban açısı sandın; 40° tepe açısı.'], [40, 'Eşit olan açılar taban açılarıdır, tepe açısı değil.']] },
  ['Bir üçgenin iki kenarı 6 cm ve 10 cm. Üçüncü kenar tam sayı ise çevresi en çok kaç cm olabilir?', '31', '32', '26', '21', 'Üçüncü kenar 16\'dan küçük, en çok 15. 6 + 10 + 15 = 31.', '16\'yı aldın; 6 + 10 = 16 olunca üçgen kapanmaz.~Üçüncü kenarı 10 aldın; daha büyük olabilir.~En küçük çevreyi buldun: üçüncü kenar 5.']);
O('mat-10', '11121', `
y eksenine göre yansıttın.~İki koordinatı da çevirdin; bu 180° dönmedir.~Koordinatların yerini değiştirdin; bu y = x'e göre yansımanın işidir.
Dönme uzunlukları korur.~Dönme açıları korur.~Şekil eş kaldığı için alan da aynıdır.
Sola gitmek x'i azaltır, artırmaz.~Yukarı gitmek y'yi artırır, azaltmaz.~1 ve 5'i karıştırdın: x'ten 5 çıkar, y'ye 1 ekle.
Öteleme, <b>paralel</b> iki doğruya göre art arda yansımada olur.~Yansıma boyutu değiştirmez.~Tek yansıma şekli ayna görüntüsüne çevirir; ikinci yansıma bunu geri alır. Sonuç tek yansıma olamaz.
Koordinatların yerini değiştirdin; bu y = x'e göre yansıma.~Bu, 90° dönmenin sonucu.~Yalnız y'yi çevirdin; bu x eksenine göre yansıma.`,
  { s: 'A(2, −1) noktası önce 3 birim sağa ötelenip sonra y eksenine göre yansıtılıyor. Yeni koordinatlar?', c: [['x', -5], ['y', -1]], x: 'Öteleme: (5, −1). y eksenine göre yansımada x işaret değiştirir: (−5, −1).', y: [[1, 'Sırayı ters uyguladın ya da x eksenine göre yansıttın. Önce öteleme, sonra y ekseni.'], [5, 'Yansımayı uygulamadın; x işaret değiştirmeli.']] },
  ['Bir logo x eksenine göre, sonra y eksenine göre yansıtılıyor. Aynı sonucu hangi tek hareket verir?', 'Orijin etrafında 180° dönme', 'Orijin etrafında 90° dönme', 'y = x doğrusuna göre yansıma', '2 birim sağa öteleme', '(x, y) → (x, −y) → (−x, −y). Bu, yarım turdur.', '90° dönmede x ile y yer değiştirir.~y = x\'e göre yansıma (y, x) verir.~Ötelemede uzaklık sabit kalırdı; burada noktaya göre değişiyor.']);
O('mat-11', '22222', `
Küçük üçgenin çevresini buldun; 3 ile çarp.~Yalnız en uzun kenarı büyüttün: 3 + 4 + 15. Bütün kenarlar 3 katına çıkar.~15'i 3 ile çarptın; kenarlar eşit değil: 9 + 12 + 15 = 36.
Üç kenar eşitse üçgenler eştir (KKK).~Bu eşliği garanti eder (KAK).~Bu eşliği garanti eder (AKA).
Yalnız 8 / 2 = 4 katını buldun; sopanın boyuyla çarpmadın: 1,5 · 4 = 6.~Oranı ters kurdun: 8 · 2 / 1,5. Doğrusu 8 · 1,5 / 2.~1,5 · 8 yaptın; 2'ye bölmedin.
Bu, uzunlukların oranı. Alanda karesi alınır.~2 ile çarptın; karesini almalısın.~Küpünü aldın; o hacim oranıdır.
25'i 18'e böldün; gerçek araba modelden büyük.~450 cm'yi metreye çevirirken bir sıfır eksik sildin.~25 · 18 = 450 cm = 4,5 m; çarpmayı kontrol et.`,
  { s: 'Bir fotoğraf 10 cm × 15 cm. Eni 24 cm olacak şekilde orantılı büyütülürse boyu kaç cm olur?', c: [['boy (cm)', 36]], x: 'Oran 24 / 10 = 2,4. 15 · 2,4 = 36.', y: [[29, '14 cm ekledin. Benzerlikte eklenmez, aynı sayıyla çarpılır.'], [16, 'Oranı ters aldın: 24 · 10 / 15.']] },
  ['Aynı pizzacıda 20 cm ve 40 cm çaplı iki pizza var; kalınlıkları aynı. Büyük pizza küçüğün kaç katı hamur içerir?', '4', '2', '8', '20', 'Benzerlik oranı 2, alan oranı 2² = 4. Kalınlık aynı olduğu için hamur alanla orantılı.', 'Bu, çapların oranı. Alan karesiyle büyür.~Küpünü aldın; kalınlık değişmediği için karesi yeter.~Çapların farkını aldın; oran gerekir.']);
