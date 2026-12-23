konular('mat',
  ['9.1.1', 'Üslü ve köklü gösterimler', 1, ['mat-1', 'mat-2']],
  ['9.1.2', 'Gerçek sayı aralıkları', 3, ['mat-3']],
  ['9.1.3', 'Sayı kümeleri', 5, ['mat-4']],
  ['9.1.4', 'İşlem özellikleri ve özdeşlikler', 6, ['mat-5']],
  ['9.2.1', 'Doğrusal fonksiyonlar', 8, ['mat-6']],
  ['9.2.2', 'Mutlak değer fonksiyonu', 10, ['mat-7']],
  ['9.2.3', 'Denklem ve eşitsizlik problemleri', 11, ['mat-8']],
  ['9.3.1', 'Üçgende açı ve kenar', 13, ['mat-9']],
  ['9.4.1', 'Geometrik dönüşümler', 15, ['mat-10']]);

S('mat', '9.1.1', '<p>a) (8<sup>3</sup> · 4<sup>2</sup>) / 2<sup>5</sup> işleminin sonucunu 2\'nin kuvveti olarak yazınız.</p><p>b) 2<sup>20</sup> baytlık bir kayıt cihazında her ses örneği 2<sup>8</sup> bayt yer kaplıyor. Cihaza en fazla kaç örnek sığar?</p>',
  '<p>a) 8 = 2<sup>3</sup> ve 4 = 2<sup>2</sup>. O hâlde 8<sup>3</sup> = 2<sup>9</sup>, 4<sup>2</sup> = 2<sup>4</sup>.</p><p>(2<sup>9</sup> · 2<sup>4</sup>) / 2<sup>5</sup> = 2<sup>9+4−5</sup> = <b>2<sup>8</sup></b></p><p>b) 2<sup>20</sup> / 2<sup>8</sup> = 2<sup>12</sup> = <b>4096</b> örnek</p>',
  [[3, '8 ve 4\'ü 2 tabanında yazdım'], [3, 'Üsleri toplayıp çıkararak 2⁸ buldum', 0], [2, 'b\'de bölme yapmam gerektiğini gösterdim'], [2, '4096 sonucunu buldum', 1]], [['a) 2\'nin üssü', 8], ['b) örnek sayısı', 4096]]);
S('mat', '9.1.1', '<p>a) √50 + √18 − √8 işleminin sonucunu a√b biçiminde yazınız.</p><p>b) Bulduğunuz sayı hangi iki ardışık tam sayı arasındadır? Hesap makinesi kullanmadan gerekçelendiriniz.</p>',
  '<p>a) √50 = 5√2, √18 = 3√2, √8 = 2√2</p><p>5√2 + 3√2 − 2√2 = <b>6√2</b></p><p>b) (6√2)<sup>2</sup> = 72. 64 &lt; 72 &lt; 81 olduğundan 8 &lt; 6√2 &lt; 9. Sayı <b>8 ile 9</b> arasındadır.</p>',
  [[3, 'Üç köklü sayıyı da √2 cinsinden yazdım'], [2, '6√2 buldum', 0], [3, 'Sayının karesini 64 ve 81 ile karşılaştırdım'], [2, '8 ile 9 arasında olduğunu yazdım', 1]], [['a) √2\'nin katsayısı', 6], ['b) küçük olan tam sayı', 8]]);
S('mat', '9.1.1', '<p>Işığın hızı yaklaşık 3 · 10<sup>8</sup> m/s, Güneş\'in Dünya\'ya uzaklığı yaklaşık 150 000 000 000 m\'dir.</p><p>a) Uzaklığı bilimsel gösterimle yazınız.</p><p>b) Güneş ışığı Dünya\'ya kaç saniyede ulaşır? Sonucu dakika ve saniye olarak da belirtiniz.</p>',
  '<p>a) 150 000 000 000 = <b>1,5 · 10<sup>11</sup></b> m</p><p>b) (1,5 · 10<sup>11</sup>) / (3 · 10<sup>8</sup>) = 0,5 · 10<sup>3</sup> = <b>500 s</b></p><p>500 = 8 · 60 + 20, yani <b>8 dakika 20 saniye</b>.</p>',
  [[3, '1,5 · 10¹¹ yazdım (baştaki sayı 1 ile 10 arasında)'], [3, 'Uzaklığı hıza böldüm'], [2, '500 saniye buldum', 0], [2, '8 dakika 20 saniyeye çevirdim']], [['b) süre (saniye)', 500]]);
S('mat', '9.1.2', '<p>Bir lastik −10 °C (dâhil) ile 40 °C (hariç) arasında, bir fren hidroliği 5 °C (hariç) ile 90 °C (dâhil) arasında verimli çalışıyor. Bu aralıklar sırasıyla A ve B olsun.</p><p>a) A ve B\'yi aralık gösterimiyle yazınız.</p><p>b) A ∩ B, A ∪ B ve A \\ B kümelerini bulunuz.</p><p>c) İkisinin birlikte verimli çalıştığı kaç farklı tam sayı sıcaklık vardır?</p>',
  '<p>a) A = [−10, 40), B = (5, 90]</p><p>b) A ∩ B = <b>(5, 40)</b><br>A ∪ B = <b>[−10, 90]</b><br>A \\ B = <b>[−10, 5]</b> (5, B\'de olmadığı için A\'da kalır)</p><p>c) 6, 7, …, 39: 39 − 6 + 1 = <b>34</b></p>',
  [[2, 'A ve B\'yi doğru parantezlerle yazdım'], [2, 'Kesişimi buldum'], [2, 'Birleşimi buldum'], [2, 'Farkta 5\'i dâhil ettim'], [2, '34 tam sayı buldum', 0]], [['c) tam sayı adedi', 34]]);
S('mat', '9.1.2', '<p>Bir motorun suyu 85 °C\'de olmalıdır; en fazla 5 °C sapma kabul edilmektedir.</p><p>a) Kabul edilen sıcaklıkları (x) mutlak değerli bir eşitsizlikle yazınız.</p><p>b) Eşitsizliği çözüp aralık olarak gösteriniz.</p><p>c) Kabul <u>edilmeyen</u> sıcaklıkları küme gösterimiyle yazınız.</p>',
  '<p>a) x\'in 85\'e uzaklığı en fazla 5: <b>|x − 85| ≤ 5</b></p><p>b) −5 ≤ x − 85 ≤ 5, buradan 80 ≤ x ≤ 90. Aralık <b>[80, 90]</b>.</p><p>c) <b>(−∞, 80) ∪ (90, ∞)</b></p>',
  [[3, '|x − 85| ≤ 5 yazdım'], [2, 'Alt ucu 80 buldum', 0], [2, 'Üst ucu 90 buldum', 1], [3, 'Tümleyeni açık uçlarla ve birleşimle yazdım']], [['b) alt uç', 80], ['b) üst uç', 90]]);
S('mat', '9.1.3', '<p>Aşağıdaki iddiaların doğru mu yanlış mı olduğunu belirtiniz. Yanlış olanlar için bir karşıt örnek, doğru olan için bir gerekçe yazınız.</p><p>I. İki irrasyonel sayının toplamı her zaman irrasyoneldir.</p><p>II. Tam sayılar kümesi bölme işlemine göre kapalıdır.</p><p>III. Farklı iki rasyonel sayının arasında her zaman bir rasyonel sayı vardır.</p>',
  '<p>I. <b>Yanlış.</b> √2 ve −√2 irrasyoneldir, toplamları 0 rasyoneldir.</p><p>II. <b>Yanlış.</b> 1 ve 2 tam sayıdır, 1 : 2 = 0,5 tam sayı değildir. (0\'a bölme de tanımsızdır.)</p><p>III. <b>Doğru.</b> a &lt; b ise (a + b)/2 ikisinin arasındadır; rasyonel sayıların toplamı ve 2\'ye bölümü yine rasyoneldir.</p>',
  [[3, 'I için geçerli bir karşıt örnek verdim'], [3, 'II için geçerli bir karşıt örnek verdim'], [2, 'III\'ün doğru olduğunu söyledim'], [2, 'Ortalama fikriyle gerekçelendirdim']]);
S('mat', '9.1.4', '<p>Kenarı a cm olan kare biçimli bir metal levhanın köşesinden, kenarı b cm olan bir kare kesilip atılıyor (a &gt; b).</p><p>a) Kalan alanı a ve b cinsinden yazınız ve çarpanlarına ayırınız.</p><p>b) a = 53 ve b = 47 için kalan alanı, kare almadan hesaplayınız.</p><p>c) Bu eşitlik neden bir denklem değil de özdeşliktir?</p>',
  '<p>a) a<sup>2</sup> − b<sup>2</sup> = <b>(a − b)(a + b)</b></p><p>b) (53 − 47)(53 + 47) = 6 · 100 = <b>600 cm²</b></p><p>c) Eşitlik yalnızca bazı değerlerde değil, a ve b\'nin <b>her gerçek sayı değerinde</b> doğrudur.</p>',
  [[3, 'a² − b² yazıp çarpanlarına ayırdım'], [2, 'b\'de çarpanlı hâli kullandım'], [2, '600 buldum', 0], [3, '"Her değer için doğru" gerekçesini yazdım']], [['b) alan (cm²)', 600]]);
S('mat', '9.1.4', '<p>Toplamları 11, çarpımları 24 olan iki gerçek sayı x ve y olsun.</p><p>a) Sayıları bulmadan x<sup>2</sup> + y<sup>2</sup> değerini hesaplayınız.</p><p>b) (x − y)<sup>2</sup> değerini hesaplayınız.</p>',
  '<p>a) (x + y)<sup>2</sup> = x<sup>2</sup> + 2xy + y<sup>2</sup>, buradan x<sup>2</sup> + y<sup>2</sup> = 11<sup>2</sup> − 2 · 24 = 121 − 48 = <b>73</b></p><p>b) (x − y)<sup>2</sup> = x<sup>2</sup> + y<sup>2</sup> − 2xy = 73 − 48 = <b>25</b></p><p>Kontrol: sayılar 8 ve 3. 64 + 9 = 73, (8 − 3)<sup>2</sup> = 25.</p>',
  [[3, 'Toplamın karesi özdeşliğini yazdım'], [2, '73 buldum', 0], [3, 'Farkın karesi özdeşliğini kullandım'], [2, '25 buldum', 1]], [['a) x² + y²', 73], ['b) (x − y)²', 25]]);
S('mat', '9.2.1', '<p>Grafikte g doğrusal fonksiyonu verilmiştir.</p>' + CIZ.duzlem([[[0, 6], [5, -4]]], [[0, 6, '(0, 6)'], [3, 0, '(3, 0)']], '(0, 6) ve (3, 0) noktalarından geçen azalan doğru') + '<p>a) g(x)\'in kuralını yazınız.</p><p>b) Fonksiyonun sıfırını belirtip hangi x değerlerinde pozitif, hangilerinde negatif olduğunu yazınız.</p><p>c) Fonksiyon artan mı azalan mı? Kuraldaki hangi sayıdan anlaşılır?</p>',
  '<p>a) Eğim: (0 − 6) / (3 − 0) = −2. y eksenini 6\'da keser. <b>g(x) = −2x + 6</b></p><p>b) Sıfırı <b>x = 3</b>. x &lt; 3 iken pozitif, x &gt; 3 iken negatif.</p><p>c) <b>Azalan.</b> x\'in katsayısı (−2) negatiftir.</p>',
  [[2, 'Eğimi −2 buldum', 0], [2, 'Sabit terimi 6 aldım ve kuralı yazdım', 1], [2, 'Sıfırını 3 olarak belirttim', 2], [2, 'Pozitif ve negatif aralıkları yazdım'], [2, 'Azalan olduğunu katsayıyla açıkladım']], [['x\'in katsayısı', -2], ['sabit terim', 6], ['fonksiyonun sıfırı', 3]]);
S('mat', '9.2.1', '<p>Deposu dolu yola çıkan bir otomobilde kalan yakıt aşağıdaki tabloda verilmiştir. Tüketim sabittir.</p>' + CIZ.tablo(['Yol (km)', '0', '100', '200', '300'], ['Yakıt (L)', '48', '40', '32', '24']) + '<p>a) x km sonra kalan yakıtı veren fonksiyonu yazınız.</p><p>b) x\'in katsayısı bu durumda ne anlama gelir?</p><p>c) 350 km sonra kaç litre kalır? Yakıt kaçıncı kilometrede biter?</p>',
  '<p>a) Her 100 km\'de 8 L azalıyor: 1 km\'de 0,08 L. <b>y(x) = 48 − 0,08x</b></p><p>b) Katsayı −0,08: her kilometrede yakıt <b>0,08 L azalır</b>.</p><p>c) 48 − 0,08 · 350 = 48 − 28 = <b>20 L</b>. Bitmesi için 0,08x = 48, <b>x = 600 km</b>.</p>',
  [[3, 'Fonksiyonu doğru yazdım'], [2, 'Katsayıyı "km başına azalma" olarak yorumladım'], [2, '20 L buldum', 0], [3, '600 km buldum', 1]], [['c) kalan yakıt (L)', 20], ['c) biteceği km', 600]]);
S('mat', '9.2.1', '<p>f(x) = x referans fonksiyonundan g(x) = 2 · f(x − 3) + 4 fonksiyonu türetiliyor.</p><p>a) g(x)\'i en sade biçimde yazınız.</p><p>b) g\'nin sıfırını bulunuz.</p><p>c) x, [0, 4] aralığında değer alırken g\'nin en küçük ve en büyük değerini bulunuz. Neden uç noktalara bakmak yeterlidir?</p>',
  '<p>a) 2(x − 3) + 4 = <b>2x − 2</b></p><p>b) 2x − 2 = 0, <b>x = 1</b></p><p>c) g(0) = <b>−2</b>, g(4) = <b>6</b>. Katsayı pozitif olduğu için g artandır: en küçük değer sol uçta, en büyük değer sağ uçtadır.</p>',
  [[3, '2x − 2 olarak sadeleştirdim'], [2, 'Sıfırı 1 buldum', 0], [1, 'En küçük değeri −2 buldum', 1], [1, 'En büyük değeri 6 buldum', 2], [3, 'Uçların yetmesini "artan" oluşuyla açıkladım']], [['b) sıfırı', 1], ['c) en küçük', -2], ['c) en büyük', 6]]);
S('mat', '9.2.2', '<p>Grafikte m(x) = |x − 2| − 3 fonksiyonu verilmiştir.</p>' + CIZ.duzlem([[[-6, 5], [2, -3], [6, 1]]], [[2, -3, '']], 'Köşesi (2, −3) olan, kolları yukarı açılan V grafiği') + '<p>a) Grafiğin köşe noktasını ve fonksiyonun en küçük değerini yazınız.</p><p>b) Fonksiyonun sıfırlarını işlem yaparak bulunuz.</p><p>c) Fonksiyon hangi aralıkta azalan, hangi aralıkta artandır?</p>',
  '<p>a) Köşe <b>(2, −3)</b>, en küçük değer <b>−3</b>.</p><p>b) |x − 2| = 3 ise x − 2 = 3 veya x − 2 = −3. <b>x = 5</b> veya <b>x = −1</b>.</p><p>c) (−∞, 2] aralığında <b>azalan</b>, [2, ∞) aralığında <b>artan</b>.</p>',
  [[2, 'Köşeyi (2, −3) yazdım'], [1, 'En küçük değeri −3 yazdım', 0], [2, 'İki durumu ayrı ayrı yazdım'], [1, 'Küçük sıfırı −1 buldum', 1], [1, 'Büyük sıfırı 5 buldum', 2], [3, 'Azalan ve artan aralıkları yazdım']], [['a) en küçük değer', -3], ['b) küçük sıfır', -1], ['b) büyük sıfır', 5]]);
S('mat', '9.2.2', '<p>m(x) = −|x + 1| + 4 fonksiyonu için:</p><p>a) Köşe noktasını yazınız. Fonksiyonun en büyük değeri mi en küçük değeri mi vardır, kaçtır?</p><p>b) Sıfırlarını bulunuz.</p><p>c) Fonksiyon bire bir midir? Bir örnekle açıklayınız.</p>',
  '<p>a) İçi sıfır yapan x = −1. Köşe <b>(−1, 4)</b>. Öndeki eksi grafiği aşağı açar: <b>en büyük değeri 4</b>\'tür, en küçük değeri yoktur.</p><p>b) |x + 1| = 4 ise x + 1 = 4 veya x + 1 = −4. <b>x = 3</b> veya <b>x = −5</b>.</p><p>c) <b>Değildir.</b> m(3) = m(−5) = 0: farklı iki x aynı değeri veriyor.</p>',
  [[2, 'Köşeyi (−1, 4) yazdım'], [2, 'En büyük değerin 4 olduğunu söyledim', 0], [1, 'Küçük sıfırı −5 buldum', 1], [1, 'Büyük sıfırı 3 buldum', 2], [1, 'Bire bir olmadığını söyledim'], [3, 'Aynı değeri veren iki farklı x gösterdim']], [['a) en büyük değer', 4], ['b) küçük sıfır', -5], ['b) büyük sıfır', 3]]);
S('mat', '9.2.2', '<p>m(x) = |2x − 6| fonksiyonu veriliyor.</p><p>a) Fonksiyonu mutlak değer kullanmadan, parçalı olarak yazınız.</p><p>b) m(x) = 8 denklemini çözünüz.</p><p>c) m(x) = −1 denkleminin çözümü var mıdır? Neden?</p>',
  '<p>a) x ≥ 3 ise m(x) = <b>2x − 6</b>, x &lt; 3 ise m(x) = <b>−2x + 6</b></p><p>b) 2x − 6 = 8 ise <b>x = 7</b>. −2x + 6 = 8 ise <b>x = −1</b>.</p><p>c) <b>Yoktur.</b> Mutlak değer bir uzaklıktır, negatif olamaz.</p>',
  [[2, 'Ayrılma noktasının 3 olduğunu buldum'], [2, 'İki parçayı doğru yazdım'], [2, 'Büyük çözümü 7 buldum', 0], [2, 'Küçük çözümü −1 buldum', 1], [2, 'Mutlak değerin negatif olamayacağını yazdım']], [['b) büyük çözüm', 7], ['b) küçük çözüm', -1]]);
S('mat', '9.2.3', '<p>Bir bisiklet kiralama firması 150 TL açılış ve km başına 4 TL, diğeri 90 TL açılış ve km başına 6,5 TL alıyor.</p><p>a) x km için iki ücreti veren fonksiyonları yazınız.</p><p>b) Ücretler kaç kilometrede eşit olur?</p><p>c) 30 km yol yapacak biri hangi firmayı seçmeli, kaç TL kazanır?</p>',
  '<p>a) A(x) = <b>4x + 150</b>, B(x) = <b>6,5x + 90</b></p><p>b) 4x + 150 = 6,5x + 90 → 60 = 2,5x → <b>x = 24 km</b></p><p>c) A(30) = 270 TL, B(30) = 285 TL. <b>Birinci firma</b>, <b>15 TL</b> daha ucuzdur.</p>',
  [[3, 'İki fonksiyonu yazdım'], [2, 'Eşitledim'], [2, '24 km buldum', 0], [3, 'Birinci firmayı ve 15 TL farkı buldum', 1]], [['b) km', 24], ['c) fark (TL)', 15]]);
S('mat', '9.2.3', '<p>Bir grup 200 kişilik salonu 4500 TL\'ye kiralıyor. Bilet 80 TL, izleyici başına gider 20 TL\'dir. Grup en az 3000 TL kâr etmek istiyor.</p><p>a) İzleyici sayısı x olmak üzere durumu bir eşitsizlikle ifade ediniz.</p><p>b) En az kaç bilet satılmalıdır?</p><p>c) x\'in alabileceği değerleri salon kapasitesini de düşünerek yazınız.</p>',
  '<p>a) Kişi başına kalan 80 − 20 = 60 TL. <b>60x − 4500 ≥ 3000</b></p><p>b) 60x ≥ 7500, <b>x ≥ 125</b>. En az 125 bilet.</p><p>c) <b>125 ≤ x ≤ 200</b> ve x tam sayıdır, çünkü kişi sayısıdır.</p>',
  [[2, 'Kişi başına 60 TL kaldığını buldum'], [3, 'Eşitsizliği ≥ ile kurdum'], [2, '125 buldum', 0], [3, 'Üst sınırı 200 ve x\'in tam sayı olduğunu yazdım']], [['b) en az bilet', 125]]);
S('mat', '9.2.3', '<p>Bir öğrencinin çözümü aşağıdadır:</p><p class="f">−4x + 6 &gt; 18<br>−4x &gt; 12<br>x &gt; −3</p><p>a) Hata hangi adımdadır? Açıklayınız.</p><p>b) Doğru çözüm kümesini yazınız ve bir sayı deneyerek kontrol ediniz.</p><p>c) Eşitsizliği sağlayan en büyük tam sayı kaçtır?</p>',
  '<p>a) <b>Son adımda.</b> Eşitsizliğin iki yanı negatif bir sayıya (−4) bölündüğünde yön değişmelidir.</p><p>b) <b>x &lt; −3</b>. Kontrol: x = −5 için −4 · (−5) + 6 = 26 &gt; 18, doğru. x = 0 için 6 &gt; 18 yanlış.</p><p>c) −3 dâhil olmadığından <b>−4</b>.</p>',
  [[2, 'Hatanın son adımda olduğunu buldum'], [2, 'Negatif sayıya bölmenin yönü değiştirdiğini yazdım'], [2, 'x < −3 yazdım'], [2, 'Bir sayıyla kontrol ettim'], [2, 'En büyük tam sayıyı −4 buldum', 0]], [['c) en büyük tam sayı', -4]]);
S('mat', '9.2.3', '<p>−3 ≤ 5 − 2x &lt; 9 eşitsizliği veriliyor.</p><p>a) Çözüm kümesini aralık olarak yazınız.</p><p>b) Eşitsizliği sağlayan kaç tam sayı vardır?</p><p>c) Bu tam sayıların toplamı kaçtır?</p>',
  '<p>a) Her taraftan 5 çıkar: −8 ≤ −2x &lt; 4. −2\'ye böl, yönler değişir: 4 ≥ x &gt; −2. Çözüm <b>(−2, 4]</b>.</p><p>b) −1, 0, 1, 2, 3, 4: <b>6 tane</b></p><p>c) Toplam: <b>9</b></p>',
  [[2, 'Üç taraftan da 5 çıkardım'], [2, 'Bölerken iki yönü de değiştirdim'], [2, '(−2, 4] yazdım'], [2, '6 tam sayı buldum', 0], [2, 'Toplamı 9 buldum', 1]], [['b) adet', 6], ['c) toplam', 9]]);
S('mat', '9.3.1', '<p>Bir bisiklet kadrosunun üçgen bölümünde iki boru 7 dm ve 12 dm uzunluğundadır. Üçüncü borunun uzunluğu x bir tam sayıdır.</p><p>a) x hangi aralıkta olabilir? Kullandığınız kuralı yazınız.</p><p>b) Kaç farklı x değeri vardır?</p><p>c) En büyük açının x uzunluğundaki borunun karşısında olması için kaç farklı değer seçilebilir?</p>',
  '<p>a) Üçgen eşitsizliği: 12 − 7 &lt; x &lt; 12 + 7, yani <b>5 &lt; x &lt; 19</b></p><p>b) 6, 7, …, 18: <b>13</b> değer</p><p>c) En büyük açının karşısında en uzun kenar bulunur: x &gt; 12. 13, 14, 15, 16, 17, 18: <b>6</b> değer</p>',
  [[3, 'Üçgen eşitsizliğini yazıp aralığı buldum'], [2, '13 değer buldum', 0], [3, 'Büyük açı karşısında uzun kenar bilgisini kullandım'], [2, '6 değer buldum', 1]], [['b) değer sayısı', 13], ['c) değer sayısı', 6]]);
S('mat', '9.3.1', '<p>Bir üçgenin iç açılarının ölçüleri toplamının 180° olduğunu, tepe noktasından karşı kenara paralel bir doğru çizerek ispatlayınız.</p><div class="cizim sekil"><svg viewBox="0 0 320 190" role="img" aria-label="ABC üçgeni ve A noktasından BC kenarına paralel d doğrusu"><path class="eksen" d="M50 160H270L140 40z"/><path class="kesik" stroke-width="2.5" d="M20 40H300"/><text x="134" y="30">A</text><text x="36" y="176">B</text><text x="274" y="176">C</text><text x="292" y="32">d</text></svg></div>',
  '<p>A noktasından BC\'ye paralel d doğrusu çizilir.</p><p>d ile AB arasındaki açıya x, d ile AC arasındaki açıya y diyelim.</p><p><b>İç ters açılar</b> eşit olduğundan x = B ve y = C.</p><p>x, A ve y açıları d doğrusu üzerinde yan yana gelip bir <b>doğru açı</b> oluşturur: x + A + y = 180°. O hâlde A + B + C = <b>180°</b>.</p>',
  [[2, 'Paralel doğruyu çizdim, açıları adlandırdım'], [3, 'B açısını iç ters açı olarak taşıdım'], [2, 'C açısını iç ters açı olarak taşıdım'], [3, 'Üç açının doğru açı oluşturduğunu yazıp 180° sonucuna vardım']]);
S('mat', '9.3.1', '<p>ABC üçgeninde A açısı (3x + 10)°, B açısı (2x)° ve C köşesindeki dış açı 120°\'dir.</p><p>a) x\'i bulunuz.</p><p>b) Üç iç açıyı hesaplayınız.</p><p>c) Kenarları uzundan kısaya sıralayınız ve gerekçesini yazınız.</p>',
  '<p>a) Dış açı, komşu olmayan iki iç açının toplamıdır: 3x + 10 + 2x = 120, 5x = 110, <b>x = 22</b></p><p>b) A = <b>76°</b>, B = <b>44°</b>, C = 180 − 120 = <b>60°</b></p><p>c) Büyük açının karşısında uzun kenar vardır: A &gt; C &gt; B olduğundan <b>|BC| &gt; |AB| &gt; |AC|</b>.</p>',
  [[2, 'Dış açı özelliğini kullandım'], [2, 'x = 22 buldum', 0], [2, 'A açısını 76° buldum', 1], [1, 'B = 44° ve C = 60° buldum'], [3, 'Kenarları açılara göre doğru sıraladım']], [['a) x', 22], ['b) A açısı', 76]]);
S('mat', '9.4.1', '<p>Köşeleri A(2, 1), B(5, 1) ve C(2, 3) olan üçgen önce 4 birim sola ve 2 birim yukarı öteleniyor, sonra x eksenine göre yansıtılıyor.</p><p>a) Son durumdaki köşelerin koordinatlarını bulunuz.</p><p>b) Son üçgenin alanı kaç birimkaredir? Hesap yapmadan da söylenebilir mi, neden?</p>',
  '<p>a) Öteleme: A(−2, 3), B(1, 3), C(−2, 5). Yansıma: <b>A(−2, −3), B(1, −3), C(−2, −5)</b></p><p>b) Dik kenarlar 3 ve 2 birim: alan <b>3 birimkare</b>. Öteleme ve yansıma uzunlukları ve açıları korur; ilk üçgenin alanı da 3 olduğundan yeniden hesaplamaya gerek yoktur.</p>',
  [[3, 'Ötelemeyi doğru yaptım'], [3, 'Yansımada y\'nin işaretini değiştirdim'], [2, 'Alanı 3 buldum', 0], [2, 'Dönüşümlerin eşliği koruduğunu yazdım']], [['b) alan', 3]]);

{
  const ust = (t, u) => `${t}<sup>${u < 0 ? '−' + -u : u}</sup>`, par = n => n < 0 ? `(−${-n})` : n, art = n => n < 0 ? '− ' + -n : '+ ' + n, e = n => String(n).replace('-', '−');
  G('us', 'mat', '9.1.1', 'Üslü sayılarda çarpma ve bölme', r => {
    const t = r(2, 7), m = r(3, 9), n = r(2, 8), k = r(2, 6), c = m + n - k;
    return { s: `(${ust(t, m)} · ${ust(t, n)}) / ${ust(t, k)} işleminin sonucu ${['2\'nin', '3\'ün', '4\'ün', '5\'in', '6\'nın', '7\'nin'][t - 2]} kaçıncı kuvvetidir?`, c: [['üs', c]], coz: [`Tabanlar aynı (${t}). Çarpmada üsler toplanır: ${m} + ${n} = ${m + n}`, `Bölmede üsler çıkarılır: ${m + n} − ${k} = ${c}`, `Sonuç: ${ust(t, c)}`], y: [[m * n - k, 'Çarpmada üsleri çarptın. Tabanlar aynıysa üsler toplanır.'], [m + n + k, 'Bölmede payda üssünü çıkarman gerekiyordu, topladın.'], [m * n, 'Üsler çarpılmaz; ayrıca bölme adımını da unuttun.'], [m + n, 'Bölme adımını atladın: paydadaki üssü de çıkar.']] };
  });
  G('kok', 'mat', '9.1.1', 'Köklü sayıları toplama', r => {
    const b = [2, 3, 5, 7][r(0, 3)], p = r(2, 7), q = r(2, 7), c = p + q;
    if (p === q) return null;
    return { s: `√${p * p * b} + √${q * q * b} = a√${b} ise a kaçtır?`, c: [['a', c]], coz: [`√${p * p * b} = √(${p * p} · ${b}) = ${p}√${b}`, `√${q * q * b} = √(${q * q} · ${b}) = ${q}√${b}`, `Kök içleri aynı, katsayılar toplanır: ${p} + ${q} = ${c}`], y: [[p * p + q * q, 'Kökün dışına kare sayının kendisi değil, karekökü çıkar.'], [p * q, 'Toplamada katsayılar çarpılmaz, toplanır.'], [(p * p + q * q) * b, 'Kök içleri doğrudan toplanamaz. Önce kök dışına çıkar.']] };
  });
  G('aralik', 'mat', '9.1.2', 'Aralıkların kesişimi', r => {
    const a = r(-8, -1), d = r(2, 5), b = d + r(3, 8), z = b + r(2, 6), c = b - d;
    return { s: `A = [${e(a)}, ${b}] ve B = (${d}, ${z}) ise A ∩ B kümesinde kaç tam sayı vardır?`, c: [['tam sayı adedi', c]], coz: [`Kesişim, ikisine de ait olan bölümdür: (${d}, ${b}]`, `${d} dâhil değil, ${b} dâhil. Tam sayılar: ${Array.from({ length: c }, (_, i) => d + 1 + i).join(', ')}`, `${b} − ${d + 1} + 1 = ${c}`], y: [[c + 1, `${d} sayısını da saydın. Yuvarlak parantez ucu dışarıda bırakır.`], [c - 1, `${b} sayısını saymadın. Köşeli parantez ucu içeri alır.`], [z - a, 'Birleşimi saydın. ∩ ikisinde de olanları ister.']] };
  });
  G('ozdes', 'mat', '9.1.4', 'Özdeşlikle kareler toplamı', r => {
    const x = r(2, 9), y = r(1, 8), t = x + y, p = x * y, c = t * t - 2 * p;
    return { s: `x + y = ${t} ve x · y = ${p} ise x² + y² kaçtır?`, c: [['x² + y²', c]], coz: ['(x + y)² = x² + 2xy + y²', `x² + y² = (x + y)² − 2xy = ${t}² − 2 · ${p}`, `${t * t} − ${2 * p} = ${c}`], y: [[t * t, '(x + y)² ile x² + y² aynı şey değil: ortadaki 2xy\'yi çıkarmadın.'], [t * t - p, 'xy\'yi bir kez çıkardın. Özdeşlikte 2xy var.'], [t * t + 2 * p, '2xy\'yi eklemek yerine çıkarman gerekiyor.']] };
  });
  G('sifir', 'mat', '9.2.1', 'Doğrusal fonksiyonun sıfırı', r => {
    const a = [-5, -4, -3, -2, 2, 3, 4, 5][r(0, 7)], z = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6][r(0, 9)], b = -a * z;
    return { s: `g(x) = ${e(a)}x ${art(b)} fonksiyonunun sıfırı kaçtır?`, c: [['x', z]], coz: ['Sıfırı bulmak için g(x) = 0 yazılır.', `${e(a)}x ${art(b)} = 0, buradan ${e(a)}x = ${e(-b)}`, `x = ${e(-b)} / ${par(a)} = ${e(z)}`], y: [[-z, 'İşaret hatası: sabit terim karşıya geçerken işaret değiştirir.'], [b, 'Bu, grafiğin y eksenini kestiği değer. Sıfırı için g(x) = 0 yaz.']] };
  });
  G('mutlak', 'mat', '9.2.2', 'Mutlak değerli denklem', r => {
    const a = [-7, -5, -4, -3, -2, 2, 3, 4, 5, 7][r(0, 9)], b = r(1, 9);
    return { s: `|x ${art(-a)}| = ${b} denkleminin çözümlerini bulunuz.`, c: [['küçük çözüm', a - b], ['büyük çözüm', a + b]], coz: [`İçerisi ${b} ya da −${b} olabilir.`, `x ${art(-a)} = ${b} ise x = ${e(a + b)}`, `x ${art(-a)} = −${b} ise x = ${e(a - b)}`], y: [[-a - b, 'İşaret hatası: sabiti karşıya geçirirken işareti değişir.'], [-a + b, 'İşaret hatası: sabiti karşıya geçirirken işareti değişir.']] };
  });
  G('tarife', 'mat', '9.2.3', 'İki tarifenin eşitlendiği nokta', r => {
    const x = r(4, 20), k = r(3, 8), f = r(2, 6), a = r(2, 9) * 10, b = a + f * x;
    return { s: `Birinci tarife ${b} TL açılış ve km başına ${k} TL, ikinci tarife ${a} TL açılış ve km başına ${k + f} TL alıyor. Ücretler kaçıncı kilometrede eşit olur?`, c: [['km', x]], coz: [`Ücretler: ${k}x + ${b} ve ${k + f}x + ${a}`, `Eşitle: ${k}x + ${b} = ${k + f}x + ${a}, buradan ${b - a} = ${f}x`, `x = ${b - a} / ${f} = ${x}`], y: [[b - a, 'Açılış farkını buldun. Bunu km başına ücret farkına bölmelisin.']] };
  });
  G('esitsiz', 'mat', '9.2.3', 'Negatif katsayılı eşitsizlik', r => {
    const a = r(2, 6), z = r(-6, 6), b = r(1, 12), c = b - a * z;
    return { s: `−${a}x + ${b} ≥ ${e(c)} eşitsizliğini sağlayan en büyük tam sayı kaçtır?`, c: [['en büyük tam sayı', z]], coz: [`${b} karşıya geçer: −${a}x ≥ ${e(c - b)}`, `İki taraf −${a} ile bölünür, yön değişir: x ≤ ${e(z)}`, `En büyük tam sayı ${e(z)}`], y: [[-z, 'İşaret hatası yaptın. Negatif sayıya bölerken sonucun işaretini kontrol et.'], [z - 1, 'Eşitlik de dâhil (≥), sınırdaki sayı da çözümdür.']] };
  });
  G('kenar', 'mat', '9.3.1', 'Üçgenin üçüncü kenarı', r => {
    const a = r(3, 9), b = a + r(3, 8), c = 2 * a - 1;
    return { s: `İki kenarı ${a} cm ve ${b} cm olan üçgenin üçüncü kenarı kaç farklı tam sayı olabilir?`, c: [['değer sayısı', c]], coz: [`Üçgen eşitsizliği: ${b} − ${a} < x < ${b} + ${a}`, `${b - a} < x < ${a + b}, tam sayılar ${b - a + 1}, …, ${a + b - 1}`, `${a + b - 1} − ${b - a + 1} + 1 = ${c}`], y: [[c + 2, 'Sınırları da saydın. Eşitlik olursa üçgen kapanmaz.'], [c + 1, 'Sınırlardan birini fazla saydın. İkisi de hariç.'], [a + b - 1, 'Yalnız üst sınıra baktın. Kenar, farktan da büyük olmalı.']] };
  });
  G('disaci', 'mat', '9.3.1', 'Dış açı', r => {
    const x = r(12, 30), p = r(1, 3), q = r(1, 3), k = r(1, 4) * 5, D = (p + q) * x + k;
    if (D >= 175) return null;
    const kat = n => n === 1 ? 'x' : n + 'x';
    return { s: `Bir üçgenin iki iç açısı (${kat(p)} + ${k})° ve (${kat(q)})°, üçüncü köşedeki dış açı ${D}° ise x kaçtır?`, c: [['x', x]], coz: ['Dış açı, komşu olmayan iki iç açının toplamına eşittir.', `${kat(p)} + ${k} + ${kat(q)} = ${D}, buradan ${p + q}x = ${D - k}`, `x = ${x}`], y: [[(180 - D - k) / (p + q), 'Dış açıyı iç açı gibi kullandın. İki iç açının toplamı doğrudan dış açıya eşittir.'], [(D + k) / (p + q), `${k} sayısını karşıya geçirirken işaretini değiştirmedin.`]] };
  });
}
