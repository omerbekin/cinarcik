konular('fiz',
  ['9.1.2', 'Fiziğin alt dalları', 2, ['fiz-1']],
  ['9.2.1', 'Temel ve türetilmiş nicelikler', 5, ['fiz-3']],
  ['9.2.2', 'Skaler ve vektörel nicelikler', 6, ['fiz-3']],
  ['9.2.3', 'Aynı doğrultudaki vektörler', 7, ['fiz-4']],
  ['9.2.4', 'Vektörlerde toplama ve bileşenler', 8, ['fiz-4']],
  ['9.2.5', 'Temel kuvvetler', 11, ['fiz-5']],
  ['9.2.6', 'Hareketin temel kavramları', 12, ['fiz-6']],
  ['9.2.7', 'Hareket türleri', 15, ['fiz-7']],
  ['9.3.1', 'Basınç', 17, ['fiz-8']]);

S('fiz', '9.1.2', '<p>Aşağıdaki durumların her biri fiziğin hangi alt dalıyla en çok ilgilidir? Birer cümleyle gerekçelendiriniz.</p><p>I. Termosun sıcak içeceği uzun süre sıcak tutması</p><p>II. Gözlük camının görüntüyü netleştirmesi</p><p>III. Köprü ayaklarına etki eden kuvvetlerin hesaplanması</p><p>IV. Yıldızların enerjisini çekirdek birleşmesinden sağlaması</p>',
  '<p>I. <b>Termodinamik</b>: ısı alışverişi ve sıcaklıkla ilgilidir.</p><p>II. <b>Optik</b>: ışığın kırılmasıyla ilgilidir.</p><p>III. <b>Mekanik</b>: kuvvet ve denge inceler.</p><p>IV. <b>Nükleer fizik</b>: çekirdek tepkimelerini inceler.</p>',
  [[1, 'I: termodinamik'], [1, 'II: optik'], [1, 'III: mekanik'], [1, 'IV: nükleer fizik'], [3, 'I ve II için gerekçe yazdım'], [3, 'III ve IV için gerekçe yazdım']]);
S('fiz', '9.2.1', '<p>Kütle, hız, sıcaklık, kuvvet, akım şiddeti, hacim</p><p>a) Bu nicelikleri temel ve türetilmiş olarak sınıflandırınız.</p><p>b) Temel olanların SI birimlerini yazınız.</p><p>c) Hacmin neden türetilmiş bir nicelik olduğunu açıklayınız.</p>',
  '<p>a) Temel: <b>kütle, sıcaklık, akım şiddeti</b>. Türetilmiş: <b>hız, kuvvet, hacim</b>.</p><p>b) Kütle: <b>kilogram (kg)</b>, sıcaklık: <b>kelvin (K)</b>, akım şiddeti: <b>amper (A)</b>.</p><p>c) Hacim üç uzunluğun çarpımıyla elde edilir (birimi m<sup>3</sup>). Başka bir temel nicelikten, uzunluktan türetilir.</p>',
  [[4, 'Altı niceliği de doğru sınıflandırdım'], [3, 'Üç birimi de yazdım (sıcaklık için kelvin)'], [3, 'Hacmi uzunlukla ilişkilendirdim']]);
S('fiz', '9.2.2', '<p>Bir hava raporu: "Sıcaklık 12 °C, rüzgâr kuzeyden güneye 40 km/h hızla esiyor. Yolcu uçağı 1,5 saatte 600 km doğuya yer değiştirdi. Uçağın kütlesi 60 tondur."</p><p>a) Rapordaki skaler ve vektörel nicelikleri belirleyiniz.</p><p>b) Skaler ve vektörel nicelik arasındaki farkı açıklayınız.</p><p>c) Sürat ile hız arasındaki farkı bu rapordan bir örnekle gösteriniz.</p>',
  '<p>a) Skaler: <b>sıcaklık, zaman, kütle</b>. Vektörel: <b>rüzgârın hızı, uçağın yer değiştirmesi</b>.</p><p>b) Skaler nicelik sayı ve birimle tam olarak anlatılır. Vektörel nicelikte ayrıca <b>yön</b> gerekir.</p><p>c) "40 km/h" yalnızca sürattir. "Kuzeyden güneye 40 km/h" yön de içerdiği için hızdır.</p>',
  [[2, 'Sıcaklık, zaman ve kütleyi skaler dedim'], [2, 'Hız ve yer değiştirmeyi vektörel dedim'], [3, 'Farkın yön olduğunu yazdım'], [3, 'Sürat ve hızı örnekle ayırdım']]);
S('fiz', '9.2.3', '<p>K vektörü doğu yönünde 3 birim, M vektörü doğu yönünde 5 birimdir. L = −2K olarak veriliyor.</p><p>a) L vektörünün yönünü ve büyüklüğünü yazınız.</p><p>b) K + L + M vektörünün yönünü ve büyüklüğünü bulunuz.</p><p>c) K ile hangi vektör toplanırsa sonuç sıfır olur?</p>',
  '<p>a) Eksi işareti yönü çevirir, 2 büyüklüğü iki katına çıkarır: <b>batı yönünde 6 birim</b>.</p><p>b) Doğuyu artı alalım: 3 − 6 + 5 = +2. <b>Doğu yönünde 2 birim</b>.</p><p>c) Zıt vektörü olan <b>−K</b>: batı yönünde 3 birim.</p>',
  [[2, 'L\'nin büyüklüğünü 6 buldum', 0], [2, 'L\'nin yönünü batı yazdım'], [2, 'Yönleri artı ve eksiyle gösterip topladım'], [2, 'Bileşkeyi doğuya 2 birim buldum', 1], [2, 'Zıt vektörü yönüyle yazdım']], [['a) L\'nin büyüklüğü', 6], ['b) bileşkenin büyüklüğü', 2]]);
S('fiz', '9.2.3', '<p>Halat çekme yarışında sağ taraftaki iki öğrenci 420 N ve 380 N, sol taraftaki iki öğrenci 350 N ve 500 N büyüklüğünde yatay kuvvet uyguluyor.</p><p>a) Halata etki eden bileşke kuvvetin büyüklüğünü ve yönünü bulunuz.</p><p>b) Bileşkenin sıfır olması için hangi tarafa kaç newtonluk bir kuvvet eklenmelidir?</p>',
  '<p>a) Sağa: 420 + 380 = 800 N. Sola: 350 + 500 = 850 N. Bileşke 850 − 800 = <b>50 N, sola</b>.</p><p>b) Bileşkeyle aynı büyüklükte, zıt yönde: <b>sağa 50 N</b>.</p>',
  [[3, 'Aynı yöndeki kuvvetleri topladım'], [2, 'Zıt yönleri çıkardım, 50 N buldum', 0], [2, 'Yönün sola olduğunu yazdım'], [3, 'Dengeleyen kuvveti yönüyle birlikte yazdım']], [['a) bileşke (N)', 50]]);
S('fiz', '9.2.4', '<p>Birim kareler üzerinde aynı noktadan başlayan K ve L vektörleri verilmiştir. Her karenin kenarı 1 birimdir.</p>' + CIZ.oklar([[2, 0, 6, 1, 'K'], [2, 0, 1, 3, 'L']], 8, 5, 'K vektörü 4 sağa 1 yukarı, L vektörü 1 sola 3 yukarı') + '<p>a) K ve L\'nin yatay ve düşey bileşenlerini yazınız.</p><p>b) K + L vektörünü bileşenleriyle bulunuz.</p><p>c) Bileşkenin büyüklüğü kaç birimdir? Aynı sonuç uç uca ekleme yöntemiyle de bulunur mu?</p>',
  '<p>a) K: <b>4 sağa, 1 yukarı</b>. L: <b>1 sola, 3 yukarı</b>.</p><p>b) Yatay: 4 − 1 = <b>3 sağa</b>. Düşey: 1 + 3 = <b>4 yukarı</b>.</p><p>c) √(3<sup>2</sup> + 4<sup>2</sup>) = <b>5 birim</b>. Evet: K\'nin ucuna L eklenince başlangıçtan son uca çizilen ok aynı vektördür.</p>',
  [[3, 'Bileşenleri yönleriyle yazdım'], [1, 'Yatay bileşeni 3 buldum', 0], [1, 'Düşey bileşeni 4 buldum', 1], [3, 'Büyüklüğü Pisagor ile 5 buldum', 2], [2, 'İki yöntemin aynı sonucu verdiğini yazdım']], [['b) yatay', 3], ['b) düşey', 4], ['c) büyüklük', 5]]);
S('fiz', '9.2.4', '<p>Bir cisme 5 N ve 12 N büyüklüğünde iki kuvvet uygulanıyor. Kuvvetlerin arasındaki açı değiştirilebiliyor.</p><p>a) Bileşkenin alabileceği en büyük ve en küçük değeri bulunuz. Bu durumlarda kuvvetler nasıl yönelmiştir?</p><p>b) Kuvvetler birbirine dik iken bileşke kaç newtondur?</p><p>c) Bileşke 6 N olabilir mi? Neden?</p>',
  '<p>a) Aynı yönde: 12 + 5 = <b>17 N</b>. Zıt yönde: 12 − 5 = <b>7 N</b>.</p><p>b) √(5<sup>2</sup> + 12<sup>2</sup>) = √169 = <b>13 N</b></p><p>c) <b>Olamaz.</b> Bileşke 7 N ile 17 N arasındadır; 6 N bu aralığın dışındadır.</p>',
  [[2, 'En büyüğü 17 N buldum', 0], [2, 'En küçüğü 7 N buldum', 1], [1, 'Aynı yön ve zıt yön olarak açıkladım'], [2, 'Dik durumda 13 N buldum', 2], [3, '6 N\'un aralık dışında kaldığını yazdım']], [['a) en büyük (N)', 17], ['a) en küçük (N)', 7], ['b) dik iken (N)', 13]]);
S('fiz', '9.2.4', '<p>Bir yolcu tekerlekli bavulunu sapından 10 N\'luk eğik bir kuvvetle çekiyor. Kuvvetin yatay bileşeni 8 N\'dur.</p><p>a) Kuvveti ve bileşenlerini gösteren bir çizim yapınız.</p><p>b) Düşey bileşen kaç newtondur?</p><p>c) Yolcu sapı daha dik tutup aynı büyüklükte kuvvet uygularsa bavulu ileri çeken bileşen nasıl değişir?</p>',
  '<p>a) Eğik ok hipotenüs, yatay ve düşey bileşenler dik kenarlar olacak biçimde çizilir.</p><p>b) 10<sup>2</sup> = 8<sup>2</sup> + F<sup>2</sup>, F<sup>2</sup> = 36, <b>F = 6 N</b>. Yönü yukarıdır.</p><p>c) Ok düşeye yaklaşır, düşey bileşen büyür. Yatay bileşen <b>azalır</b>, bavulu ilerletmek zorlaşır.</p>',
  [[3, 'Bileşenleri dik üçgen ya da dikdörtgenle çizdim'], [4, 'Pisagor ile 6 N buldum', 0], [3, 'Yatay bileşenin azalacağını nedeniyle yazdım']], [['b) düşey bileşen (N)', 6]]);
S('fiz', '9.2.5', '<p>a) Doğadaki dört temel kuvveti şiddeti büyükten küçüğe doğru sıralayınız.</p><p>b) Menzili sonsuz olan iki kuvveti yazınız.</p><p>c) Aşağıdaki olaylarda hangi temel kuvvet etkilidir? I. Protonların çekirdekte bir arada kalması, II. Ay\'ın Dünya çevresinde dolanması, III. Mıknatısın çiviyi çekmesi</p>',
  '<p>a) <b>Güçlü nükleer &gt; elektromanyetik &gt; zayıf nükleer &gt; kütle çekimi</b></p><p>b) <b>Elektromanyetik</b> kuvvet ve <b>kütle çekim</b> kuvveti</p><p>c) I. <b>güçlü nükleer</b>, II. <b>kütle çekimi</b>, III. <b>elektromanyetik</b></p>',
  [[4, 'Dört kuvveti doğru sıraladım'], [3, 'Sonsuz menzilli iki kuvveti yazdım'], [3, 'Üç olayı da doğru eşleştirdim']]);
S('fiz', '9.2.5', '<p>Bir öğrenci şöyle diyor: "Kütle çekimi en zayıf temel kuvvetse gezegenlerin hareketini elektromanyetik kuvvet belirlemeliydi."</p><p>a) Küçük bir mıknatısın yerdeki ataşı kaldırabilmesi, iki kuvvetin şiddeti hakkında ne gösterir?</p><p>b) Öğrencinin çıkarımı neden yanlıştır? Elektrik yüklerini ve kütleyi düşünerek açıklayınız.</p>',
  '<p>a) Mıknatıs, koskoca Dünya\'nın uyguladığı kütle çekimini yeniyor. Elektromanyetik kuvvet kütle çekiminden <b>çok daha şiddetlidir</b>.</p><p>b) Elektromanyetik kuvvet hem çeker hem iter. Gezegenlerde artı ve eksi yükler neredeyse eşit olduğundan etkileri <b>birbirini götürür</b>. Kütle çekimi ise yalnızca <b>çekicidir</b> ve kütle büyüdükçe artar; gök cisimlerinde bu yüzden baskındır.</p>',
  [[3, 'Elektromanyetik kuvvetin daha şiddetli olduğunu yazdım'], [4, 'Gök cisimlerinin yaklaşık yüksüz olduğunu söyledim'], [3, 'Kütle çekiminin yalnız çekici olup kütleyle arttığını yazdım']]);
S('fiz', '9.2.6', '<p>Düz bir yolda hareket eden bisikletlinin, başlangıç noktasının doğusundaki konumu aşağıdaki tabloda verilmiştir. Bisikletli ölçümler arasında yön değiştirmemiştir.</p>' + CIZ.tablo(['Zaman (s)', '0', '5', '10', '15', '20'], ['Konum (m)', '0', '40', '80', '60', '20']) + '<p>a) 20 saniyede aldığı yolu bulunuz.</p><p>b) Yer değiştirmesini büyüklük ve yön belirterek bulunuz.</p><p>c) Ortalama sürat ve ortalama hızını hesaplayınız. İkisi neden farklı çıktı?</p>',
  '<p>a) 40 + 40 + 20 + 40 = <b>140 m</b></p><p>b) Son konum − ilk konum = 20 − 0 = <b>20 m, doğu</b></p><p>c) Ortalama sürat = 140 / 20 = <b>7 m/s</b>. Ortalama hız = 20 / 20 = <b>1 m/s, doğu</b>. Bisikletli geri döndüğü için aldığı yol yer değiştirmesinden büyüktür.</p>',
  [[2, 'Yolu 140 m buldum', 0], [2, 'Yer değiştirmeyi 20 m doğu buldum', 1], [2, 'Ortalama sürati 7 m/s buldum', 2], [2, 'Ortalama hızı 1 m/s buldum', 3], [2, 'Farkı geri dönmesiyle açıkladım']], [['a) yol (m)', 140], ['b) yer değiştirme (m)', 20], ['c) sürat (m/s)', 7], ['c) hız (m/s)', 1]]);
S('fiz', '9.2.6', '<p>Düz yolda sabit hızla ilerleyen otobüste oturan bir yolcu, otobüsün şoförü ve durakta bekleyen bir kişi düşünülüyor.</p><p>a) Yolcu, şoföre göre ve duraktaki kişiye göre hareketli midir?</p><p>b) "Yolcu hareket ediyor." cümlesi neden eksiktir?</p><p>c) Otobüsün ivmesi var mıdır? Otobüs sabit süratle bir viraja girerse cevabınız değişir mi?</p>',
  '<p>a) Şoföre göre <b>duruyor</b>, konumu değişmiyor. Duraktaki kişiye göre <b>hareketli</b>.</p><p>b) Hareket bir <b>referans noktasına</b> göre tanımlanır. Neye göre olduğu söylenmelidir.</p><p>c) Hız sabitken ivme <b>yoktur</b>. Virajda sürat aynı kalsa da hızın <b>yönü</b> değişir; bu yüzden ivme <b>vardır</b>.</p>',
  [[3, 'İki gözlemciye göre doğru yanıtladım'], [3, 'Referans noktasını açıkladım'], [2, 'Sabit hızda ivme olmadığını yazdım'], [2, 'Virajda yön değiştiği için ivme olduğunu yazdım']]);
S('fiz', '9.2.6', '<p>Uzunluğu 24 km olan bir yolda ortalama hız denetimi yapılmaktadır. Sınır 80 km/h\'tir. Bir otomobil yolu 15 dakikada geçiyor.</p><p>a) Otomobilin ortalama süratini km/h cinsinden bulunuz.</p><p>b) Sınırı aşmamak için yol en az kaç dakikada geçilmelidir?</p><p>c) Sürücü "Kameranın önünde 70 ile geçtim." diyor. Bu savunma neden geçersizdir?</p>',
  '<p>a) 15 dakika = 0,25 saat. 24 / 0,25 = <b>96 km/h</b></p><p>b) 24 / 80 = 0,3 saat = <b>18 dakika</b></p><p>c) 70 km/h kameranın önündeki <b>anlık</b> sürattir. Denetim bütün yolun <b>ortalama</b> süratine bakar.</p>',
  [[2, 'Dakikayı saate çevirdim'], [2, '96 km/h buldum', 0], [3, '18 dakika buldum', 1], [3, 'Anlık ve ortalama sürati ayırdım']], [['a) ortalama sürat (km/h)', 96], ['b) süre (dakika)', 18]]);
S('fiz', '9.2.7', '<p>a) Öteleme, dönme ve titreşim hareketlerini birer cümleyle tanımlayınız.</p><p>b) Aşağıdakilerin yaptığı hareket türlerini yazınız: I. düz yolda giden bisikletin kadrosu, II. aynı bisikletin tekerleği, III. çalınan gitar teli, IV. tavan vantilatörünün kanatları</p><p>c) Bir cismin birden fazla hareketi aynı anda yapabildiğine bir örnek veriniz.</p>',
  '<p>a) <b>Öteleme:</b> cismin bütün noktalarının aynı yönde aynı miktarda yer değiştirmesi. <b>Dönme:</b> cismin bir eksen etrafındaki hareketi. <b>Titreşim:</b> cismin denge konumunun iki yanında gidip gelmesi.</p><p>b) I. <b>öteleme</b>, II. <b>dönme ve öteleme</b>, III. <b>titreşim</b>, IV. <b>dönme</b></p><p>c) Darbeli matkabın ucu döner, ilerler ve titreşir (dönme, öteleme, titreşim). Dünya kendi ekseni etrafında <b>dönme</b> hareketi yaparken Güneş çevresinde dolanarak yer değiştirir.</p>',
  [[3, 'Üç tanımı da yazdım'], [4, 'Dört cismi doğru sınıflandırdım (tekerlekte iki tür)'], [3, 'Geçerli bir örnek verdim ve hareketleri adlandırdım']]);
S('fiz', '9.3.1', '<p>Ağırlığı 30 N, boyutları 20 cm × 10 cm × 5 cm olan bir tuğla yatay zemine konuyor.</p><p>a) Tuğla hangi yüzü üzerindeyken yere en büyük basıncı yapar? Bu basıncı pascal cinsinden hesaplayınız.</p><p>b) En küçük basıncı hesaplayınız.</p><p>c) Çamurlu yolda geniş lastik kullanılmasını bu sonuçla açıklayınız.</p>',
  '<p>a) En küçük yüz 10 cm × 5 cm = 0,1 · 0,05 = 0,005 m<sup>2</sup>. P = 30 / 0,005 = <b>6000 Pa</b></p><p>b) En büyük yüz 20 cm × 10 cm = 0,02 m<sup>2</sup>. P = 30 / 0,02 = <b>1500 Pa</b></p><p>c) Ağırlık aynıyken temas alanı büyürse basınç azalır. Geniş lastik zemine daha az batar.</p>',
  [[2, 'En küçük yüzü seçtim'], [1, 'Alanı metrekareye çevirdim'], [2, '6000 Pa buldum', 0], [2, '1500 Pa buldum', 1], [3, 'Alan ile basıncın ters ilişkisini lastiğe uyguladım']], [['a) en büyük basınç (Pa)', 6000], ['b) en küçük basınç (Pa)', 1500]]);

{
  const say = n => String(Math.round(n * 1000) / 1000).replace('.', ',');
  G('dogrultu', 'fiz', '9.2.3', 'Aynı doğrultuda bileşke', r => {
    const a = r(10, 60), b = r(10, 60), c = r(10, 90), R = a + b - c;
    if (R === 0) return null;
    return { s: `Bir cisme doğuya ${a} N ve ${b} N, batıya ${c} N büyüklüğünde kuvvet uygulanıyor. Bileşkenin büyüklüğü kaç newtondur?`, c: [['bileşke (N)', Math.abs(R)]], coz: [`Doğuya toplam: ${a} + ${b} = ${a + b} N`, `Batıya ${c} N. Zıt yönler çıkarılır: |${a + b} − ${c}| = ${Math.abs(R)} N`, `Yönü: ${R > 0 ? 'doğu' : 'batı'}`], y: [[a + b + c, 'Batıdaki kuvveti de topladın. Zıt yöndeki kuvvet çıkarılır.'], [Math.abs(Math.abs(a - b) - c), 'Aynı yöndeki kuvvetleri çıkardın, toplanmaları gerekir.'], [-Math.abs(R), 'Büyüklük negatif yazılmaz, yön ayrıca belirtilir.']] };
  });
  G('dik', 'fiz', '9.2.4', 'Dik vektörlerin bileşkesi', r => {
    const [x, y, z] = [[3, 4, 5], [5, 12, 13], [8, 15, 17]][r(0, 2)], k = r(1, 4), a = x * k, b = y * k, c = z * k;
    return { s: `Birbirine dik ${a} N ve ${b} N büyüklüğündeki iki kuvvetin bileşkesi kaç newtondur?`, c: [['bileşke (N)', c]], coz: ['Dik vektörlerde Pisagor bağıntısı kullanılır.', `R² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `R = ${c} N`], y: [[a + b, 'Yalnız aynı yöndeki kuvvetler doğrudan toplanır. Dik olanlarda Pisagor kullan.'], [b - a, 'Çıkarma zıt yönler içindir. Dik olanlarda Pisagor kullan.'], [c * c, 'Karekök almayı unuttun.']] };
  });
  G('surathiz', 'fiz', '9.2.6', 'Ortalama sürat ve ortalama hız', r => {
    const t = r(2, 10) * 5, v = r(2, 5), s = r(4, 9), top = s * t, net = v * t;
    if (net >= top || (top + net) % 2) return null;
    const a = (top + net) / 2, b = (top - net) / 2;
    return { s: `Bir koşucu ${a} m doğuya, ardından ${b} m batıya koşuyor. Toplam süre ${t} saniyedir. Ortalama sürati ve ortalama hızının büyüklüğü kaç m/s'dir?`, c: [['ortalama sürat', s], ['ortalama hız', v]], coz: [`Yol: ${a} + ${b} = ${top} m. Yer değiştirme: ${a} − ${b} = ${net} m, doğu`, `Ortalama sürat = ${top} / ${t} = ${s} m/s`, `Ortalama hız = ${net} / ${t} = ${v} m/s, doğu`], y: [[v, 'Yer değiştirmeyi kullandın. Ortalama sürat, alınan yolun süreye bölümüdür.'], [s, 'Alınan yolu kullandın. Ortalama hız, yer değiştirmenin süreye bölümüdür.']] };
  });
  G('cevir', 'fiz', '9.2.6', 'km/h ile m/s arasında çevirme', r => {
    const m = r(2, 12) * 5, k = m * 3.6;
    return { s: `${say(k)} km/h kaç m/s'dir?`, c: [['m/s', m]], coz: ['1 km = 1000 m, 1 saat = 3600 s', `${say(k)} km/h = ${say(k)} · 1000 / 3600 = ${say(k)} / 3,6`, `Sonuç: ${m} m/s`], y: [[k * 3.6, '3,6 ile çarptın. km/h değerini m/s yapmak için 3,6\'ya bölünür.']] };
  });
  G('sure', 'fiz', '9.2.6', 'Yolculuk süresi', r => {
    const v = [40, 50, 60, 80, 90, 100, 120][r(0, 6)], d = r(2, 15) * 6, y = v * d / 60;
    if (y % 1) return null;
    return { s: `Ortalama ${v} km/h süratle giden otomobil ${y} km yolu kaç dakikada alır?`, c: [['dakika', d]], coz: ['Zaman = yol / ortalama sürat', `${y} / ${v} = ${say(d / 60)} saat`.replace(/= (\d+,\d{3}) saat/, '≈ $1 saat'), `Dakikaya çevir: ${y} · 60 / ${v} = ${d} dakika`], y: [[y / v, 'Sonucu saat olarak bıraktın. Dakika için 60 ile çarp.'], [v / y, 'Sürati yola böldün. Zaman, yolun sürate bölümüdür.']] };
  });
  G('basinc', 'fiz', '9.3.1', 'Basınç hesaplama', r => {
    const cm = [20, 40, 50, 100, 200, 250][r(0, 5)], P = r(1, 12) * 1000, F = P * cm / 10000;
    return { s: `${say(F)} N ağırlığındaki bir kutu yere ${cm} cm² yüzeyle temas ediyor. Basınç kaç pascaldır?`, c: [['basınç (Pa)', P]], coz: [`1 m² = 10 000 cm², ${cm} cm² = ${String(cm / 10000).replace('.', ',')} m²`, `P = F / A = ${say(F)} / ${String(cm / 10000).replace('.', ',')}`, `P = ${P} Pa`], y: [[F / cm, 'Alanı metrekareye çevirmedin. 1 m² = 10 000 cm².'], [F * cm / 10000, 'Çarptın. Basınç, kuvvetin alana bölümüdür.'], [P / 100, '1 m² = 100 cm² değil, 10 000 cm²\'dir.']] };
  });
}
