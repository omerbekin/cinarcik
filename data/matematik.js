ders('mat', 'Matematik', '#e3262e', 'Sayılar, fonksiyonlar, üçgenler');

B('mat', 1, 'Amfiyi 11\'e getiren sayılar', 'Ses 10 desibel artınca güç neden 10 katına çıkıyor?', [
  sohbet('R: Usta amfiyi "azıcık" açtım, komşu polisi aradı', 'V: kaç desibel açtın', 'R: 30 daha. 30 az değil mi?', 'P: 30 desibel = 10 kat, sonra 10 kat, sonra 10 kat daha', 'V: yani 1000 kat güç 💀'),
  kart('Üs, tekrar eden çarpmanın kısa yolu', '<p class="f">10 · 10 · 10 = 10<sup>3</sup></p><p>Taban <b>neyi</b> çarptığını, üs <b>kaç kere</b> çarptığını söyler. Riff\'in amfisi 10<sup>3</sup> = 1000 kat güç verdi.</p>'),
  tahmin('2<sup>3</sup> · 2<sup>4</sup> kaç tane 2\'nin çarpımıdır?', '7', '12', '1', 'Üç tane 2 ile dört tane 2 yan yana geldi: toplam 7 tane. Taban aynıysa çarpmada üsler <b>toplanır</b>.'),
  kart('Dört kural, hepsi aynı mantık', '<p class="f">a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup></p><p class="f">a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup></p><p class="f">(a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup></p><p class="f">a<sup>−n</sup> = 1 / a<sup>n</sup></p><p>Bir de a<sup>0</sup> = 1 (a ≠ 0). Eksi üs sayıyı negatif yapmaz, <b>ters çevirir</b>.</p>'),
  oyun('zoom', 'Kâinatı kaydır', 'Üs her 1 arttığında boyut 10 katına çıkar. Bisikletini bul: 10<sup>0</sup> metre civarında.'),
  kart('Bilimsel gösterim', '<p>Çok büyük ve çok küçük sayıları şöyle yazarız:</p><p class="f">a · 10<sup>n</sup>, &nbsp;1 ≤ |a| &lt; 10</p><p>300 000 000 = 3 · 10<sup>8</sup><br>0,00042 = 4,2 · 10<sup>−4</sup></p><p>Virgül kaç basamak kaydıysa üs o. Sayı küçükse üs eksi.</p>'),
  ozet('Çarpmada üsleri topla, bölmede çıkar.', 'Eksi üs: ters çevir.', 'Bilimsel gösterimde baştaki sayı 1 ile 10 arasında.')
], [
  ['2<sup>3</sup> · 2<sup>5</sup> işleminin sonucu hangisidir?', '2<sup>8</sup>', '2<sup>15</sup>', '4<sup>8</sup>', '4<sup>15</sup>', 'Taban aynı, üsler toplanır: 3 + 5 = 8. Taban değişmez.'],
  ['5<sup>−2</sup> kaça eşittir?', '1/25', '−25', '−10', '1/10', 'Eksi üs ters çevirir: 1 / 5<sup>2</sup> = 1/25.'],
  ['0,00042 sayısının bilimsel gösterimi hangisidir?', '4,2 · 10<sup>−4</sup>', '42 · 10<sup>−5</sup>', '4,2 · 10<sup>4</sup>', '0,42 · 10<sup>−3</sup>', 'Baştaki sayı 1 ile 10 arasında olmalı: 4,2. Virgül 4 basamak sağa kaydı, üs −4.'],
  ['(3<sup>2</sup>)<sup>3</sup> hangisine eşittir?', '3<sup>6</sup>', '3<sup>5</sup>', '3<sup>8</sup>', '9<sup>6</sup>', 'Üssün üssü çarpılır: 2 · 3 = 6.'],
  ['Ses gücü her 10 desibelde 10 katına çıkıyorsa 40 desibel artış gücü kaç katına çıkarır?', '10 000', '40', '400', '1000', 'Dört kere 10 kat: 10<sup>4</sup> = 10 000.']
]);

B('mat', 2, 'Köklü sayıların gizli kimliği', 'Karekök aslında kılık değiştirmiş bir üs. Kim bilir neden saklıyor?', [
  sohbet('P: √9 var ya, sahte isim kullanıyor', 'V: nasıl yani', 'P: gerçek adı 9 üssü 1/2', 'R: vay be. çift hayat'),
  kart('Kök = kesirli üs', '<p class="f">√a = a<sup>1/2</sup></p><p class="f"><sup>n</sup>√a<sup>m</sup> = a<sup>m/n</sup></p><p>Örnek: 8<sup>2/3</sup> demek "8\'in küpkökünü al, sonra karesini al" demek. Küpkök 8 = 2, karesi <b>4</b>.</p>'),
  tahmin('√9 + √16 kaçtır?', '7', '5', '25', '3 + 4 = 7. √25 = 5 yapmak en meşhur tuzak: toplamada kökler <b>birleşmez</b>.'),
  kart('Neyi birleştirebilirsin?', '<p><b>Çarpma, bölme:</b> birleşir.</p><p class="f">√2 · √8 = √16 = 4</p><p><b>Toplama, çıkarma:</b> sadece kök içi aynıysa. 2√3 + 5√3 = 7√3. (2 vida + 5 vida = 7 vida.)</p><p>Aynı değilse önce dışarı çıkar: √50 = √(25·2) = 5√2.</p>'),
  kart('Eşlenik: paydadaki kökü kovma numarası', '<p>Paydada kök kalmasın istiyoruz. (√a − √b) ile (√a + √b) çarpılınca kökler yok olur:</p><p class="f">(√7 − 1)(√7 + 1) = 7 − 1 = 6</p><p>Bu ikiliye <b>eşlenik</b> denir. Biri diğerinin panzehiri.</p>'),
  ayir('√2\'nin katı olarak yazılabiliyor mu?', { 'a√2 olur': ['√8', '√50', '√18', '√32'], 'Olmaz': ['√12', '√27', '√20'] }),
  ozet('Kök, kesirli üstür.', 'Çarpmada birleştir, toplamada birleştirme.', 'Paydadan kökü eşlenikle at.')
], [
  ['8<sup>2/3</sup> kaçtır?', '4', '16/3', '2', '16', 'Küpkök 8 = 2, karesi 4.'],
  ['√50 − √8 işleminin sonucu nedir?', '3√2', '√42', '7√2', '2√3', '5√2 − 2√2 = 3√2.'],
  ['6 / (√7 − 1) ifadesinin sadeleşmiş hâli hangisidir?', '√7 + 1', '√7 − 1', '6√7 + 6', '(√7 + 1) / 6', 'Eşlenikle çarp: 6(√7 + 1) / 6 = √7 + 1.'],
  ['√3 · √12 kaçtır?', '6', '√15', '15', '36', '√36 = 6.'],
  ['Alanı 45 m² olan kare garajın bir kenarı kaç metredir?', '3√5', '5√3', '9√5', '22,5', 'Kenar √45 = √(9·5) = 3√5, yaklaşık 6,7 m.']
]);

B('mat', 3, 'Konser alanına kim girebilir?', 'Bir parantez işareti seni kapıda bırakabilir mi?', [
  sohbet('V: konser afişinde "14–18 yaş" yazıyor', 'R: ben 18 oldum dün. girebiliyor muyum', 'P: köşeli parantezse evet, yuvarlaksa hayır', 'R: hayatım bir parantezin şekline bağlı'),
  kart('Aralık: sayı doğrusunun bir parçası', '<p><b>[14, 18]</b> kapalı: uçlar dahil. 14 ≤ x ≤ 18</p><p><b>(14, 18)</b> açık: uçlar yok. 14 &lt; x &lt; 18</p><p><b>[14, 18)</b> yarı açık: 14 var, 18 yok.</p><p>Sonsuzun yanı her zaman yuvarlaktır: [14, ∞). Çünkü sonsuza varılmaz.</p>'),
  tahmin('(2, 5) aralığında kaç gerçek sayı var?', 'Sonsuz', '2', '4', '3 ve 4 sadece <b>tam sayılar</b>. 2,1 de içeride, 2,01 de, π de. Aralık gerçek sayılardan oluşur.'),
  oyun('aralik', 'İki aralığı çarpıştır', 'A ve B aralıklarının uçlarını kaydır. Hedef: kesişimi <b>boş</b> yap.'),
  kart('Dört işlem', '<p><b>A ∩ B</b> kesişim: ikisinde de olan (hem gitar hem davul çalanlar)</p><p><b>A ∪ B</b> birleşim: en az birinde olan</p><p><b>A \\ B</b> fark: A\'da olup B\'de olmayan</p><p><b>A′</b> tümleyen: A\'nın dışında kalan her şey</p><p>Hiç eleman yoksa <b>boş küme</b>: ∅</p>'),
  kart('Mutlak değerle aralık yazmak', '<p>|x − 3| &lt; 1 şunu söyler: "x\'in 3\'e uzaklığı 1\'den az."</p><p class="f">2 &lt; x &lt; 4</p><p>Merkez 3, yarıçap 1. Akort cihazı gibi: hedef notadan en fazla şu kadar sapabilirsin.</p>'),
  ozet('Köşeli: dahil. Yuvarlak: dahil değil.', '∩ ortak olan, ∪ hepsi.', '|x − m| < r : m\'ye r\'den yakın olanlar.')
], [
  ['[1, 5) ∩ (3, 8] hangisidir?', '(3, 5)', '[3, 5]', '[1, 8]', '(3, 8]', 'Ortak kısım 3 ile 5 arası. 3 B\'de yok, 5 A\'da yok: iki uç da açık.'],
  ['(−2, 4] ∪ [1, 7) hangisidir?', '(−2, 7)', '[1, 4]', '(−2, 7]', '[−2, 7)', 'En baştan en sona: −2 açık, 7 açık.'],
  ['|x − 5| < 2 hangi aralığı anlatır?', '(3, 7)', '(−2, 2)', '[3, 7]', '(5, 7)', '5\'e uzaklığı 2\'den az: 3 ile 7 arası. "Küçük" olduğu için uçlar yok.'],
  ['A = [0, 6] ve B = [4, 9] ise A \\ B hangisidir?', '[0, 4)', '[0, 4]', '(6, 9]', '[4, 6]', 'A\'da olup B\'de olmayan: 0\'dan 4\'e kadar. 4, B\'de olduğu için gider.'],
  ['Lastik basıncı 2,2 dahil 2,5 dahil arası güvenliyse aralık nasıl yazılır?', '[2,2 ; 2,5]', '(2,2 ; 2,5)', '[2,2 ; 2,5)', '(2,2 ; 2,5]', 'İki uç da dahil: iki köşeli parantez.']
]);

B('mat', 5, 'Sayı ailesinin sırrı: denize atılan adam', 'Bir sayıyı keşfettiği için cezalandırılan biri olabilir mi?', [
  sohbet('P: Pisagorcuları duydunuz mu. her şeyin temelinde sayı var diyen, kurallı ve kapalı bir topluluk', 'V: metal grubu ismi gibi', 'P: "her şey kesirle yazılır" diyorlardı. Hippasos çıkıp √2 yazılamaz demiş', 'R: ee?', 'P: efsaneye göre denizde boğulmuş 🌊', 'U: efsane kısmı kesin değil ama √2 kısmı kesin'),
  kart('Aile ağacı', '<p><b>ℕ</b> doğal: 0, 1, 2, 3…</p><p><b>ℤ</b> tam: …−2, −1, 0, 1, 2…</p><p><b>ℚ</b> rasyonel: a/b diye yazılanlar. 0,75 ve 0,333… de burada.</p><p><b>ℚ′</b> irrasyonel: kesir olamayanlar. √2, π</p><p><b>ℝ</b> gerçek: hepsi.</p><p class="f">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</p>'),
  ayir('Rasyonel mi, irrasyonel mi?', { 'Rasyonel': ['0,333…', '√16', '−7', '2/9'], 'İrrasyonel': ['√2', 'π', '√5'] }),
  kart('Kapalılık: işlem seni evden atıyor mu?', '<p>İki doğal sayıyı topla: yine doğal. ℕ toplamaya göre <b>kapalı</b>.</p><p>Ama 3 − 5 = −2 doğal değil. ℕ çıkarmaya göre kapalı <b>değil</b>.</p><p>Garajdan dışarı çıkıyorsan kapı açık demektir.</p>'),
  tahmin('İki irrasyonel sayının çarpımı her zaman irrasyonel midir?', 'Hayır', 'Evet', null, '√2 · √2 = 2. Tek bir <b>karşıt örnek</b> bir iddiayı çöpe atmaya yeter. İspatta en zevkli hamle budur.'),
  kart('Arada olma', '<p>İki rasyonel sayının arasında hep bir rasyonel daha vardır: ortalamasını al.</p><p class="f">a &lt; (a + b) / 2 &lt; b</p><p>Tam sayılarda bu yok: 3 ile 4 arasında tam sayı bulamazsın.</p>'),
  ozet('Kapalılık: sonuç aynı kümede kalıyorsa.', 'Tek karşıt örnek iddiayı çürütür.', 'Köklü görünen her sayı irrasyonel değil: √16 = 4.')
], [
  ['Doğal sayılar hangi işleme göre kapalıdır?', 'Çarpma', 'Çıkarma', 'Bölme', 'Hiçbiri', 'İki doğal sayının çarpımı hep doğaldır. 2 − 5 ve 1 : 2 ise dışarı çıkar.'],
  ['Hangisi irrasyoneldir?', '√8', '√49', '0,121212…', '−3/4', '√8 = 2√2 kesir olarak yazılamaz. Devirli ondalıklar rasyoneldir.'],
  ['"İki irrasyonel sayının toplamı irrasyoneldir." iddiasını hangisi çürütür?', '√3 + (−√3) = 0', '√2 + √3', '√2 + 1', 'π + π', 'İkisi de irrasyonel ama toplam 0, yani rasyonel. Bu bir karşıt örnek.'],
  ['Hangi kümede iki farklı elemanın arasında her zaman kümeden başka bir eleman bulunur?', 'ℚ', 'ℤ', 'ℕ', 'Çift tam sayılar', 'Rasyonellerde ortalama hep arada kalır ve yine rasyoneldir.'],
  ['Hangi sıralama doğrudur?', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ', 'ℤ ⊂ ℕ ⊂ ℚ ⊂ ℝ', 'ℚ ⊂ ℤ ⊂ ℕ ⊂ ℝ', 'ℕ ⊂ ℚ ⊂ ℤ ⊂ ℝ', 'Her doğal sayı tam sayıdır, her tam sayı rasyoneldir, hepsi gerçektir.']
]);

B('mat', 6, 'Kafadan 99 × 101', 'Hesap makinesinden hızlı olmanın numarası ne?', [
  sohbet('R: iddiaya girdim. 99 çarpı 101, 3 saniyede', 'V: 9999', 'R: ...sen davulcusun', 'V: iki kare farkı kardeşim. (100−1)(100+1)'),
  kart('Dağılma: çantayı herkese dağıt', '<p class="f">a(b + c) = ab + ac</p><p>3 kişiye birer pena ve birer kablo alacaksan 3 · (pena + kablo) = 3 pena + 3 kablo. Bütün özdeşlikler buradan doğar.</p>'),
  kart('Üç ünlü özdeşlik', '<p class="f">(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p><p class="f">(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></p><p class="f">a<sup>2</sup> − b<sup>2</sup> = (a − b)(a + b)</p><p><b>Özdeşlik:</b> harflere ne koyarsan koy doğru. Denklem ise sadece bazı değerlerde doğru.</p>'),
  tahmin('(x + 3)<sup>2</sup> açılımında ortadaki terim nedir?', '6x', '3x', '9x', '2 · x · 3 = 6x. Ortadaki terimi unutmak bu konunun bir numaralı hatası.'),
  esle('Eşini bul', [['x² − 25', '(x − 5)(x + 5)'], ['(x − 2)²', 'x² − 4x + 4'], ['3x + 12', '3(x + 4)'], ['x² + 10x + 25', '(x + 5)²']]),
  kart('Neden işe yarar?', '<p>51<sup>2</sup> = (50 + 1)<sup>2</sup> = 2500 + 100 + 1 = <b>2601</b></p><p>75<sup>2</sup> − 25<sup>2</sup> = 50 · 100 = <b>5000</b></p><p>Artık sen de iddiaya girebilirsin.</p>'),
  ozet('(a + b)² içinde 2ab hep var.', 'Kare farkı: biri eksi biri artı.', 'Özdeşlik her değerde doğrudur.')
], [
  ['99 · 101 işlemi hangi özdeşlikle kolay çözülür?', '(100 − 1)(100 + 1)', '(100 + 1)²', '(100 − 1)²', '100² + 1', '100² − 1² = 9999.'],
  ['(2x + 1)² açılımı hangisidir?', '4x² + 4x + 1', '4x² + 1', '2x² + 4x + 1', '4x² + 2x + 1', '(2x)² + 2·2x·1 + 1² = 4x² + 4x + 1.'],
  ['x² − 49 ifadesinin çarpanları hangisidir?', '(x − 7)(x + 7)', '(x − 7)²', '(x + 7)²', 'x(x − 49)', 'İki kare farkı: x² − 7².'],
  ['a + b = 7 ve ab = 10 ise a² + b² kaçtır?', '29', '49', '39', '69', '(a + b)² − 2ab = 49 − 20 = 29.'],
  ['Hangisi bir özdeşliktir?', '3(x + 2) = 3x + 6', '3x + 2 = 8', 'x² = 9', 'x + 1 = 2x', 'Sol tarafı açınca 3x + 6 çıkar; her x için doğru. Diğerleri yalnız belli değerlerde doğru.']
]);

B('mat', 8, 'Rampa tasarla: doğrusal fonksiyon', 'Bir bisiklet rampasını iki sayıyla anlatabilir misin?', [
  sohbet('V: bmx rampası yapıyoruz. dikliği ne olsun', 'P: a\'yı söyle yeter', 'V: a kim', 'P: eğim. bir de k var, yerden yüksekliği'),
  kart('Fonksiyon: makine', '<p>Bir sayı atarsın (x), tek bir sonuç çıkar (f(x)). x <b>bağımsız</b> değişken, sonuç <b>bağımlı</b>.</p><p>En sade makine: <b>f(x) = x</b>. Ne verirsen onu geri verir. Diğer doğrusal fonksiyonların hepsi bunun modifiye hâli.</p><p class="f">g(x) = ax + b</p>'),
  oyun('dogru', 'Rampayı ayarla', 'a eğimi, b yüksekliği değiştirir. Hedef: rampa <b>kırmızı bayraktan</b> geçsin ve <b>aşağı</b> insin (azalan olsun).', { ax: 2, ay: 1 }),
  kart('Rampayı okumak', '<p><b>a &gt; 0</b>: artan, yokuş yukarı. <b>a &lt; 0</b>: azalan, yokuş aşağı.</p><p><b>a = 0</b>: dümdüz. Sabit fonksiyon.</p><p><b>b</b>: y eksenini kestiği yer.</p><p><b>Sıfırı</b>: g(x) = 0 yapan x, yani rampanın yere değdiği nokta: x = −b/a</p><p>Sıfırın bir yanında fonksiyon pozitif, öbür yanında negatiftir. Buna <b>işaret</b> denir.</p>'),
  tahmin('f(x) = x grafiğini 3 birim yukarı taşırsan ne olur?', 'x + 3', '3x', 'x − 3', 'Yukarı taşımak sonuca 3 eklemektir. 3x ise dikleştirirdi.'),
  kart('Bire bir mi?', '<p>Farklı x\'ler hep farklı sonuç veriyorsa <b>bire bir</b>. Eğimi olan her doğru bire birdir: aynı yükseklikten bir kez geçer.</p><p>Sabit fonksiyon değildir: her x aynı sonucu verir.</p>'),
  ozet('a: diklik ve yön. b: yükseklik.', 'Sıfırı −b/a.', 'a > 0 artan, a < 0 azalan.')
], [
  ['g(x) = −2x + 6 fonksiyonu için hangisi doğrudur?', 'Azalandır', 'Artandır', 'Sabittir', 'Sıfırı −3\'tür', 'a = −2 negatif, demek ki azalan. Sıfırı −6/(−2) = 3.'],
  ['g(x) = 3x − 12 fonksiyonunun sıfırı kaçtır?', '4', '−12', '3', '−4', '3x − 12 = 0 ise x = 4.'],
  ['Taksi açılış 40 TL, km başı 25 TL alıyor. x km için ücret hangisidir?', '25x + 40', '40x + 25', '65x', '25x − 40', 'Km ile değişen kısım eğim (25), baştaki sabit kısım 40.'],
  ['f(x) = x grafiği 2 birim sağa kayarsa hangisi olur?', 'x − 2', 'x + 2', '2x', 'x/2', 'Sağa kaymada x yerine x − 2 yazılır. x = 2\'de sonuç 0 olur, gerçekten sağa kaymış.'],
  ['g(x) = 2x − 8 hangi aralıkta pozitiftir?', 'x > 4', 'x < 4', 'x > −8', 'Her yerde', 'Sıfırı 4. Fonksiyon artan olduğu için 4\'ün sağında pozitif.']
]);

B('mat', 10, 'Flying V gitarın matematiği', 'V şeklindeki o efsane gitar hangi fonksiyonun grafiği?', [
  sohbet('R: bakın yeni gitarım. Flying V', 'P: o mutlak değer fonksiyonu', 'R: hayır GİTAR', 'P: |x|. ters çevir bak'),
  kart('Mutlak değer: uzaklık', '<p>|−5| = 5, |5| = 5. Sıfıra uzaklık eksi olmaz.</p><p>f(x) = |x| grafiği iki doğrunun birleşimi:</p><p class="f">x ≥ 0 ise x<br>x &lt; 0 ise −x</p><p>Buna <b>parçalı gösterim</b> denir. Doğrunun yere giren yarısını yukarı katlamışsın gibi.</p>'),
  oyun('mutlak', 'V\'yi yerine oturt', 'Kesik çizgili V\'nin üstüne otur. r sağa-sola, k yukarı-aşağı, a açıklık ve yön.', { a: -1, r: 2, k: 3 }),
  kart('Tepe noktası', '<p class="f">m(x) = |x − 2| + 3</p><p>Köşe: (2, 3). İçerideki sayı <b>ters</b> yöne kaydırır, dışarıdaki olduğu gibi.</p><p>Önünde eksi yoksa V: köşe <b>minimum</b>. Eksi varsa Λ: köşe <b>maksimum</b>.</p>'),
  tahmin('|x| = −3 denkleminin kaç çözümü var?', 'Hiç', '1', '2', 'Uzaklık negatif olamaz. V hiçbir zaman yerin altına inmez.'),
  kart('Bire bir değil', '<p>|x| = 4 ise x = 4 veya x = −4. İki farklı x aynı sonucu verdi: mutlak değer fonksiyonu ℝ\'de <b>bire bir değildir</b>.</p><p>Köşenin bir yanında azalan, öbür yanında artandır.</p>'),
  ozet('Köşe: (r, k).', 'Önü artı: V, minimum. Önü eksi: Λ, maksimum.', 'Mutlak değer negatif olamaz.')
], [
  ['m(x) = |x − 4| + 1 fonksiyonunun minimum değeri kaçtır?', '1', '4', '−4', '0', 'x = 4\'te mutlak değer 0 olur, geriye 1 kalır.'],
  ['m(x) = |x + 3| fonksiyonunun köşe noktası hangisidir?', '(−3, 0)', '(3, 0)', '(0, 3)', '(0, −3)', 'İçi sıfır yapan x = −3.'],
  ['|x − 1| = 5 denkleminin çözümleri hangileridir?', '6 ve −4', '6 ve 4', '5 ve −5', 'Yalnız 6', '1\'e uzaklığı 5 olan sayılar: 1 + 5 ve 1 − 5.'],
  ['m(x) = −|x| + 2 için hangisi doğrudur?', 'Maksimumu 2\'dir', 'Minimumu 2\'dir', 'Maksimumu yoktur', 'Her yerde artandır', 'Önündeki eksi V\'yi ters çevirir, tepe 2 olur.'],
  ['x < 0 için |x| hangisine eşittir?', '−x', 'x', '0', '1/x', 'x = −7 dene: −(−7) = 7. Negatif sayının önüne eksi koyunca pozitif olur.']
]);

B('mat', 11, 'Hangi paket kazık?', 'İki tarifeden hangisi seni dolandırıyor?', [
  sohbet('V: stüdyo A: saati 200 TL', 'R: stüdyo B: 300 TL giriş + saati 100 TL', 'V: B pahalı işte', 'P: 3 saatten sonra B ucuz. grafik çizsenize'),
  kart('İki doğru, bir kesişim', '<p>x saat için:</p><p class="f">A(x) = 200x<br>B(x) = 100x + 300</p><p>Eşitle: 200x = 100x + 300 → <b>x = 3</b>.</p><p>3 saatte ikisi de 600 TL. Daha kısa çalacaksan A, daha uzun çalacaksan B.</p>'),
  tahmin('5 saatlik prova için hangisi ucuz?', 'B stüdyosu', 'A stüdyosu', 'Aynı', 'A: 1000 TL, B: 800 TL. Kesişimden sonra eğimi küçük olan kazanır.'),
  kart('Eşitsizlik: tek tuzak', '<p>Eşitsizliği denklem gibi çöz. Tek fark:</p><p><b>Negatif sayıyla çarpar ya da bölersen yön değişir.</b></p><p class="f">−2x &lt; 6 → x &gt; −3</p><p>Neden? 1 &lt; 2 doğru. İkisini −1 ile çarp: −1 &gt; −2.</p>'),
  sirala('Problem çözme sırası', ['Bilinmeyene x de', 'Cümleleri denkleme çevir', 'Denklemi çöz', 'Cevap mantıklı mı, kontrol et']),
  kart('Örnek: benzinli yarış', '<p>Depoda 50 L var, araba 100 km\'de 8 L yakıyor. En az 10 L kalsın istiyorsun.</p><p class="f">50 − 0,08x ≥ 10<br>0,08x ≤ 40<br>x ≤ 500</p><p>En fazla <b>500 km</b> gidersin.</p>'),
  ozet('Karşılaştırmada önce eşitle, kesişimi bul.', 'Negatifle çarpınca yön döner.', 'Sonucu hikâyeye geri koyup kontrol et.')
], [
  ['3x − 7 = 11 ise x kaçtır?', '6', '4/3', '18', '5', '3x = 18, x = 6.'],
  ['−3x ≥ 12 eşitsizliğinin çözümü hangisidir?', 'x ≤ −4', 'x ≥ −4', 'x ≥ 4', 'x ≤ 4', '−3\'e bölünce yön değişir: x ≤ −4.'],
  ['A tarifesi 50 + 10x, B tarifesi 20x. Hangi x değerinde eşitlenirler?', '5', '10', '2', '50', '50 + 10x = 20x, 10x = 50, x = 5.'],
  ['Bisiklet için 2400 TL biriktirdin, haftada 300 TL ekliyorsun. Fiyatı 6000 TL. En az kaç hafta lazım?', '12', '20', '8', '11', '2400 + 300x ≥ 6000, x ≥ 12.'],
  ['2 < 3x − 1 ≤ 8 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?', '5', '6', '3', '2', '3 < 3x ≤ 9, yani 1 < x ≤ 3. Tam sayılar 2 ve 3, toplam 5.']
]);

B('mat', 13, 'Kapanmayan üçgen', 'Üç çubuk verdiler ama üçgen yapamıyorsun. Neden?', [
  sohbet('U: bisiklet kadrosu için 3 boru kestim. 30, 40, 80', 'V: kaynatıyorum hemen', 'P: DUR. o kapanmaz', 'U: ...biliyordum. sınıyordum sizi'),
  oyun('ucgen', 'Kadroyu kaynat', 'Boru boylarını değiştir. Hedef: önce <b>kapanmayan</b> bir üçlü bul, sonra <b>90°</b>lik köşesi olan kadro yap.'),
  kart('Üçgen eşitsizliği', '<p>Bir kenar, diğer ikisinin toplamından kısa, farkından uzun olmalı:</p><p class="f">|b − c| &lt; a &lt; b + c</p><p>30 + 40 = 70 &lt; 80. Usta\'nın kısa boruları birbirine yetişemiyor.</p>'),
  kart('Açılar', '<p>İç açılar toplamı <b>180°</b>. Dış açılar toplamı <b>360°</b>.</p><p>Bir dış açı, kendine komşu olmayan <b>iki iç açının toplamı</b>dır.</p><p>İspat fikri: tepeden tabana paralel çiz. Alt köşelerdeki açılar yukarı taşınır ve üçü yan yana dümdüz bir çizgi yapar.</p>'),
  tahmin('Üçgenin açıları 50°, 60°, 70°. En uzun kenar hangisinin karşısında?', '70°', '50°', '60°', 'Büyük açının karşısında uzun kenar durur. Ağzını ne kadar açarsan dudaklar o kadar uzaklaşır.'),
  ayir('Üçgen olur mu?', { 'Kapanır': ['3, 4, 5', '6, 6, 6', '5, 7, 11'], 'Kapanmaz': ['1, 2, 3', '2, 5, 9', '4, 4, 10'] }),
  ozet('İki kısa kenarın toplamı uzundan büyük olmalı.', 'İç açılar 180°, dış açılar 360°.', 'Büyük açı karşısında uzun kenar.')
], [
  ['Kenarları 5 ve 9 olan üçgenin üçüncü kenarı hangisi olabilir?', '7', '4', '14', '15', '9 − 5 < x < 9 + 5, yani 4 < x < 14. 4 ve 14 sınırda, olmaz.'],
  ['İki iç açısı 40° ve 75° olan üçgenin üçüncü iç açısına ait dış açı kaç derecedir?', '115°', '65°', '105°', '140°', 'Dış açı, komşu olmayan iki iç açının toplamı: 40 + 75 = 115.'],
  ['Kenarları 5, 8 ve 11 olan üçgende en büyük açı hangi kenarın karşısındadır?', '11', '8', '5', 'Hepsi eşit', 'En uzun kenarın karşısında en büyük açı.'],
  ['Hangi üçlü üçgen oluşturmaz?', '3, 5, 8', '3, 5, 7', '6, 8, 10', '5, 5, 9', '3 + 5 = 8, eşit oldu. Üç nokta düz çizgiye dizilir, üçgen açılmaz.'],
  ['Üçgenin dış açılarından ikisi 120° ve 130° ise üçüncü dış açı kaçtır?', '110°', '70°', '50°', '100°', 'Dış açılar toplamı 360: 360 − 250 = 110.']
]);

B('mat', 15, 'Grup logosu: ötele, yansıt, döndür', 'Bir şimşekten kaç logo çıkar?', [
  sohbet('R: logo tek şimşek olsun', 'V: iki tane. biri ters', 'P: yansıma + dönme. afiş hazır', 'R: matematikle logo mu yaptık az önce'),
  kart('Üç hareket', '<p><b>Öteleme:</b> kaydır. Araba düz gidiyor.</p><p><b>Yansıma:</b> ayna. AMBULANS yazısı aynada düzelsin diye ters yazılır.</p><p><b>Dönme:</b> bir merkez etrafında, belli açıyla. Jant gibi.</p><p>Üçünde de boy ve açı <b>değişmez</b>: görüntü şekle <b>eştir</b>.</p>'),
  oyun('donusum', 'Şimşeği hedefe oturt', 'Düğmelerle kesik çizgili şimşeğin tam üstüne gel. Hamle sayın sayılıyor.'),
  tahmin('Paralel iki aynada art arda yansıtılan şekle ne olur?', 'Ötelenir', 'Büyür', 'Kaybolur', 'İki ters bir düz eder. Paralel iki doğruda iki yansıma = <b>öteleme</b>. Doğrular kesişiyorsa sonuç <b>dönme</b> olur.'),
  kart('Koordinatta yansıma', '<p>(x, y) noktası:</p><p>x eksenine göre → (x, −y)<br>y eksenine göre → (−x, y)<br>Orijin etrafında 180° → (−x, −y)</p><p>Öteleme: 3 sağa, 2 aşağı → (x + 3, y − 2)</p>'),
  esle('Hangi hareket?', [['Asansör', 'Öteleme'], ['Göldeki dağ görüntüsü', 'Yansıma'], ['Dönme dolap', 'Dönme']]),
  ozet('Üç dönüşümde de şekil eş kalır.', 'Paralel iki yansıma = öteleme.', 'Kesişen iki yansıma = dönme.')
], [
  ['(3, −2) noktasının x eksenine göre yansıması hangisidir?', '(3, 2)', '(−3, −2)', '(−3, 2)', '(−2, 3)', 'x aynı kalır, y işaret değiştirir.'],
  ['Hangi özellik dönme sonunda değişebilir?', 'Şeklin duruşu', 'Kenar uzunlukları', 'Açı ölçüleri', 'Alanı', 'Dönme şekli eş bırakır, yalnızca duruşu değişir.'],
  ['(1, 4) noktası 5 birim sola, 1 birim yukarı ötelenirse nereye gelir?', '(−4, 5)', '(6, 5)', '(−4, 3)', '(2, −1)', '1 − 5 = −4 ve 4 + 1 = 5.'],
  ['Kesişen iki doğruya göre art arda yansıma neye denktir?', 'Dönme', 'Öteleme', 'Büyütme', 'Tek yansıma', 'Dönmenin merkezi doğruların kesiştiği noktadır.'],
  ['(2, 5) noktası orijin etrafında 180° dönerse hangi noktaya gelir?', '(−2, −5)', '(5, 2)', '(−5, 2)', '(2, −5)', 'Yarım turda iki koordinat da işaret değiştirir.']
]);

B('mat', 17, 'Oyuncak araba gerçek mi? Benzerlik', '1/18 model arabanın her parçası gerçekten 18 kat küçük mü?', [
  sohbet('V: 1/18 Mustang aldım', 'R: gerçeğinin kapısı 1,26 m. seninki?', 'P: 126 : 18 = 7 cm', 'V: *cetvel çıkarır* ...7 cm. büyücü müsün'),
  kart('Eş mi, benzer mi?', '<p><b>Eş (≅):</b> tıpatıp aynı. Aynı kalıptan iki tuğla.</p><p><b>Benzer (~):</b> şekil aynı, boy farklı. Açılar eşit, kenarlar <b>orantılı</b>. Oran: k</p><p>Eş üçgenler, benzerlik oranı 1 olan benzer üçgenlerdir.</p>'),
  kart('En az kaç bilgi yeter?', '<p><b>Eşlik için:</b> KKK, KAK, AKA</p><p><b>Benzerlik için:</b> AA (iki açı yeter), KAK, KKK (oranlı)</p><p>K kenar, A açı. Üç açının eşit olması eşlik için <b>yetmez</b>: model araba ile gerçeği gibi.</p>'),
  tahmin('Üç açısı da eşit iki üçgen kesinlikle eş midir?', 'Hayır, benzerdir', 'Evet', null, 'Biri diğerinin büyütülmüşü olabilir. Açılar şekli belirler, boyu belirlemez.'),
  kart('Gölgeyle boy ölçmek', '<p>Rivayete göre Thales piramidin yüksekliğini gölgeyle bulmuş. 1 m sopanın gölgesi 2 m ise, gölgesi 30 m olan ağaç:</p><p class="f">1 / 2 = h / 30 → h = 15 m</p><p>Güneş aynı açıyla geldiği için iki üçgen AA\'dan benzer.</p>'),
  kart('Dikkat: çevre ve alan', '<p>Benzerlik oranı k ise çevre k katına, <b>alan k² katına</b> çıkar.</p><p>Kenarları 2 kat büyüyen afişe 4 kat kâğıt gider.</p>'),
  ozet('Benzerlik: açılar eşit, kenarlar orantılı.', 'AA benzerlik için yeter.', 'Alan oranı k².')
], [
  ['Kenarları 3, 4, 5 olan üçgene benzer üçgenin en uzun kenarı 15 ise çevresi kaçtır?', '36', '12', '22', '45', 'k = 3. Kenarlar 9, 12, 15; çevre 36.'],
  ['Hangisi iki üçgenin eş olduğunu garanti etmez?', 'Üç açının eşit olması', 'Üç kenarın eşit olması', 'İki kenar ve arasındaki açının eşit olması', 'İki açı ve arasındaki kenarın eşit olması', 'Üç açı yalnızca benzerliği garanti eder.'],
  ['1,5 m sopanın gölgesi 2 m iken direğin gölgesi 8 m. Direk kaç metredir?', '6', '4', '10,7', '12', '1,5/2 = h/8, h = 6.'],
  ['Benzerlik oranı 1/3 olan iki üçgenin alanları oranı kaçtır?', '1/9', '1/3', '1/6', '1/27', 'Alan oranı, benzerlik oranının karesidir.'],
  ['1/18 ölçekli modelde boy 25 cm ise gerçek araba kaç metredir?', '4,5', '1,39', '45', '3,5', '25 · 18 = 450 cm = 4,5 m.']
]);
