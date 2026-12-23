ders('cog', 'Coğrafya', '#00897b', 'Haritalar, hava, iklim');

B('cog', 1, 'Sopayla dünyayı ölçen adam', 'Bir sopa, bir gölge ve dünyanın çevresi. Nasıl?', [
  sohbet('P: Eratosthenes, MÖ 3. yy. bir kuyuda gölge yok, başka şehirde var', 'V: ee', 'P: iki gölge farkından dünyanın çevresini hesaplamış. yöntemi doğru, sonucu da büyük olasılıkla yakın', 'R: uydusuz, telefonsuz. sopayla.', 'V: ben navigasyonla kayboluyorum'),
  kart('Coğrafya neyi sorar?', '<p><b>Nerede? Neden orada? Ne etkisi var?</b></p><p>Konusu: doğal ortam, insan ve <b>ikisinin karşılıklı etkileşimi</b>.</p>'),
  kart('İki ana kol', '<p><b>Fiziki:</b> jeomorfoloji (yer şekli), klimatoloji (iklim), hidrografya (sular), biyocoğrafya (canlılar), toprak.</p><p><b>Beşerî ve ekonomik:</b> nüfus, yerleşme, tarım, sanayi, ulaşım, turizm.</p>'),
  ayir('Fiziki mi beşerî mi?', { 'Fiziki': ['Dağ oluşumu', 'Akarsular', 'İklim'], 'Beşerî': ['Nüfus artışı', 'Kentler', 'Ticaret yolları'] }),
  esle('Kim ne yaptı?', [['Eratosthenes', 'Dünya\'nın çevresi'], ['Piri Reis', '1513 dünya haritası'], ['Kâşgarlı Mahmud', 'İlk Türk dünya haritası'], ['Evliya Çelebi', 'Seyahatname'], ['Humboldt', 'Modern coğrafyanın kurucularından']]),
  tahmin('Bisiklet yolu planlamak için coğrafya neden lazım?', 'Eğim, iklim ve nüfusu birlikte görmek için', 'Bisikleti boyamak için', 'Gerek yok', 'Buna <b>mekânsal düşünme</b> denir: aynı yere birden çok katmanla bakmak.'),
  ozet('Konusu: doğa–insan etkileşimi.', 'Fiziki ve beşerî diye ikiye ayrılır.', 'Piri Reis 1513, Eratosthenes çevre.')
], [
  ['Coğrafyanın temel konusu nedir?', 'Doğal ortam ile insan etkileşimi', 'Yalnız ülkeler ve onların başkentleri', 'Yalnız haritalar', 'Geçmiş olaylar', 'İkisinin karşılıklı etkisini inceler.'],
  ['İklimi inceleyen alt dal hangisidir?', 'Klimatoloji', 'Hidrografya', 'Jeomorfoloji', 'Demografi', 'Hidrografya suları, jeomorfoloji yer şekillerini inceler.'],
  ['Hangisi beşerî coğrafyanın konusudur?', 'Göçler', 'Depremler', 'Rüzgârlar', 'Göller', 'İnsanla ilgilidir.'],
  ['Dünya\'nın çevresini gölge boyuyla hesaplayan kimdir?', 'Eratosthenes', 'Strabon', 'Piri Reis', 'İbni Haldun', 'İskenderiye ve Syene arasındaki açı farkını kullandı.'],
  ['Bir selde hem şiddetli yağış hem dere yatağına yapılan evler zararı artırıyor. Bu durum neyi gösterir?', 'Doğa–insan etkileşimini', 'Yalnız doğanın yıkıcı gücünü', 'Haritanın yanlışlığını', 'İklim türünü', 'Doğal olay, beşerî tercihle afete dönüşür.']
]);

B('cog', 4, 'Grönland\'ın büyük yalanı', 'Haritada Afrika kadar görünen Grönland gerçekte kaç kat küçük?', [
  sohbet('V: Grönland dev gibi, Afrika kadar', 'P: hayır. Afrika yaklaşık 14 kat büyük', 'V: harita bana yalan mı söyledi', 'P: portakal kabuğunu düz ser bakalım, yırtılmadan oluyor mu'),
  kart('Projeksiyon: küreyi düzleştirmek', '<p>Yuvarlağı düze serince bir şey mutlaka bozulur: alan, açı ya da uzunluk.</p><p><b>Silindirik:</b> Ekvator çevresi en doğru<br><b>Konik:</b> orta enlemler (Türkiye)<br><b>Düzlem:</b> kutuplar</p>'),
  oyun('olcek', 'Ölçekle oyna', 'Ölçeği değiştir, haritadaki 4 cm gerçekte kaç km oluyor? Hedef: tam <b>20 km</b> yap.'),
  kart('Ölçek', '<p>1/500.000 → haritada 1 cm = gerçekte 500.000 cm = <b>5 km</b>. (5 sıfır sil, km bul.)</p><p><b>Büyük ölçek</b> = payda <b>küçük</b> = ayrıntı çok, alan dar. Mahalle planı.<br><b>Küçük ölçek</b> = payda büyük = ayrıntı az. Dünya haritası.</p>'),
  tahmin('Hangisi daha ayrıntılı?', '1/25.000', '1/1.000.000', 'Aynı', 'Payda küçük, ölçek büyük, ayrıntı çok. Bu konudaki klasik tuzak.'),
  kart('İzohips: dağın parmak izi', '<p>Aynı yükseklikteki noktaları birleştiren çizgi. Birbirini <b>kesmez</b>. Sıklaşırsa <b>dik</b>, seyrekleşirse yatık. Bisikletle çıkacaksan seyrek yerden çık.</p><p>İç içe kapalı halkaların ortası tepe. Vadide V\'nin sivri ucu yükseğe bakar.</p>'),
  esle('Harita türleri', [['Koroplet', 'Alanları yoğunluğa göre tonlar'], ['Noktalama', 'Her nokta belli bir sayı'], ['Akış', 'Göç ve ticaret okları'], ['İzoplet', 'Eşit değer eğrileri']]),
  ozet('Payda küçük = ölçek büyük = ayrıntı çok.', 'İzohips sık = dik.', 'Kutup düzlem, orta enlem konik, Ekvator silindirik.')
], [
  ['1/200.000 ölçekli haritada 6 cm ölçülen yol gerçekte kaç km\'dir?', '12', '3', '120', '30', '1 cm = 2 km, 6 · 2 = 12.'],
  ['Hangi haritada ayrıntı en fazladır?', '1/5.000', '1/50.000', '1/500.000', '1/5.000.000', 'Paydası en küçük olan.'],
  ['İzohipslerin çok sıklaştığı yer nasıldır?', 'Diktir', 'Düzdür', 'Denizdir', 'Çukurdur', 'Kısa mesafede yükseklik çok değişir.'],
  ['Türkiye gibi orta enlemler için uygun projeksiyon hangisidir?', 'Konik', 'Silindirik', 'Düzlem', 'Hiçbiri', 'Bozulma orta enlemlerde en aza iner.'],
  ['Gerçekte 30 km olan yol haritada 10 cm ise ölçek nedir?', '1/300.000', '1/30.000', '1/3.000.000', '1/3.000', '1 cm = 3 km = 300.000 cm.']
]);

B('cog', 7, 'Türkiye\'nin adresi', 'Iğdır\'da akşam ezanı okunurken Çanakkale\'de güneş neden hâlâ batmadı?', [
  sohbet('R: Iğdır\'daki kuzenim "hava karardı" dedi. burada güneş var', 'P: arada 76 dakika var. dünya batıdan doğuya dönüyor', 'V: ama saatimiz aynı', 'P: ulusal saat. yoksa her şehirde ayrı saat olurdu, kaos'),
  kart('Mutlak konum: GPS', '<p><b>36°–42° Kuzey</b> paralelleri<br><b>26°–45° Doğu</b> meridyenleri</p><p>Sonuç: orta kuşak, dört mevsim belirgin, güneye gidince genelde ısınır, güneş ışını hiçbir zaman dik (90°) gelmez.</p>'),
  oyun('saat', 'Yerel saat hesapla', 'İki meridyen seç. Hedef: Türkiye\'nin en batısı (26) ile en doğusu (45) arasını bul.'),
  kart('Kural: 1 meridyen = 4 dakika', '<p>Dünya 24 saatte 360° döner: 1° = 4 dk.</p><p>Doğudaysan saat <b>ileri</b>.</p><p class="f">45 − 26 = 19<br>19 · 4 = 76 dk</p>'),
  kart('Göreceli konum: mahallen nasıl?', '<p>Üç tarafı deniz, <b>boğazlara</b> sahip, Asya ile Avrupa arasında, enerji yollarının üstünde, çevresinde kıta sahanlığı ve <b>Mavi Vatan</b> meselesi.</p><p>Ortalama yükseltisi fazla, kısa mesafede iklim çeşitli.</p>'),
  ayir('Hangi konum?', { 'Mutlak': ['36°–42° K', 'Dört mevsimin yaşanması', '76 dk zaman farkı'], 'Göreceli': ['Boğazlar', 'Enerji yolları', 'Üç yanı deniz'] }),
  ozet('36–42 Kuzey, 26–45 Doğu.', '1° = 4 dk, doğu ileri.', 'Boğazlar ve komşular: göreceli konum.')
], [
  ['Türkiye\'nin en doğusu ile en batısı arasındaki yerel saat farkı kaç dakikadır?', '76', '19', '60', '45', '19 meridyen · 4 dk.'],
  ['30° D\'de yerel saat 12.00 iken 40° D\'de saat kaçtır?', '12.40', '11.20', '12.10', '13.00', '10 · 4 = 40 dk, doğuda ileri.'],
  ['Hangisi Türkiye\'nin göreceli konumuyla ilgilidir?', 'Boğazlara sahip olması', '42° K paralelinden geçmesi', 'Orta kuşakta olması', '26° D\'den başlaması', 'Çevresine göre önemi göreceli konumdur.'],
  ['Türkiye\'de güneş ışınlarının hiçbir zaman dik gelmemesi neyle ilgilidir?', 'Yengeç Dönencesi\'nin kuzeyinde olması', 'Denizlere kıyısı olması', 'Yükseltisi', 'Başlangıç meridyeninin doğusunda olması', 'Dik açı yalnız dönenceler arasında görülür (en fazla 23°27\').'],
  ['Türkiye tüm yurtta tek saat kullanır. Buna ne denir?', 'Ulusal saat', 'Yerel saat', 'Güneş saati', 'Biyolojik saat', 'Günlük hayat ve ulaşım için ortak saat.']
]);

B('cog', 8, 'Telefonun seni nasıl buluyor?', 'Uzaydaki uydular senin garajda olduğunu nereden biliyor?', [
  sohbet('V: telefon "garajdasınız" diyor. ürkütücü', 'P: uydudan sinyal geliyor, süresine bakıp mesafeyi buluyor', 'R: tek uyduyla mı', 'P: en az 4. akor basmak gibi, tek parmak yetmez'),
  kart('Üçlü takım', '<p><b>GPS / KKS:</b> uydularla <b>konum</b> bulur.</p><p><b>Uzaktan algılama (UA):</b> uydu, uçak, drone ile dokunmadan <b>görüntü</b> toplar.</p><p><b>Coğrafi bilgi sistemi (CBS):</b> verileri <b>katman katman</b> üst üste koyup analiz eder.</p>'),
  tahmin('Orman yangınının yayılmasını uydu görüntüsünden izlemek hangisi?', 'Uzaktan algılama', 'GPS', 'Pusula', 'Dokunmadan, uzaktan görüntü alınıyor.'),
  esle('Hangisi iş görür?', [['Bisiklet rotanı kaydetmek', 'GPS'], ['Drone ile tarla taramak', 'Uzaktan algılama'], ['Yeni okul için en uygun yeri bulmak', 'CBS']]),
  kart('CBS = lego katmanları', '<p>1. kat yollar, 2. kat okullar, 3. kat eğim, 4. kat nüfus. Üst üste koyunca "bisiklet yolu nereye?" sorusunun cevabı görünür.</p><p>Bileşenleri: <b>donanım, yazılım, veri, insan, yöntem</b>.</p>'),
  ayir('Konumsal veri mi, öznitelik mi?', { 'Konum': ['Koordinat', 'Yolun çizgisi'], 'Öznitelik': ['Okulun öğrenci sayısı', 'Yolun adı'] }),
  ozet('GPS konum, UA görüntü, CBS analiz.', 'CBS katmanlarla çalışır.', 'Bileşen: donanım, yazılım, veri, insan, yöntem.')
], [
  ['Farklı harita katmanlarını üst üste koyup analiz eden sistem hangisidir?', 'CBS', 'GPS', 'Uzaktan algılama', 'Pusula', 'Coğrafi bilgi sistemi.'],
  ['Kargo aracının anlık yerini bulmak için hangisi kullanılır?', 'GPS', 'CBS yazılımı tek başına', 'İzohips', 'Lejant', 'Konum uydularla belirlenir.'],
  ['Hangisi uzaktan algılamaya örnektir?', 'Uydudan buzul fotoğrafı çekmek', 'Anket yapmak', 'Topraktan elle örnek alıp incelemek', 'Termometreyi okumak', 'Temas olmadan veri toplanır.'],
  ['Hangisi CBS\'nin bileşenlerinden değildir?', 'Yer çekimi', 'Yazılım', 'Veri', 'İnsan', 'Diğerleri: donanım ve yöntem.'],
  ['Deprem sonrası hasarlı binaları hızla belirlemek için en uygun ikili hangisidir?', 'Uzaktan algılama ve CBS', 'Pusula ve cetvel', 'Atlas ve anket', 'Termometre ve barometre', 'Görüntü alınır, katmanlarla analiz edilir.']
]);

B('cog', 9, 'Konser iptal: fırtına', 'Meteoroloji "sağanak" dedi, güneş çıktı. Yalan mı söyledi?', [
  sohbet('V: açık hava konseri var, hava durumu fırtına diyor', 'R: dedem "bugün kocakarı soğukları" dedi', 'P: o halk takvimi. yüzyılların gözlemi', 'U: ben dizime bakarım. sızlıyorsa yağmur'),
  kart('Hava mı, iklim mi?', '<p><b>Hava durumu:</b> dar alanda, kısa sürede. Bugünkü ruh hâlin.<br><b>İklim:</b> geniş alanda, uzun yılların ortalaması. Kişiliğin.</p>'),
  kart('Beş oyuncu', '<p><b>Sıcaklık</b> termometre, °C<br><b>Basınç</b> barometre, milibar (hPa)<br><b>Rüzgâr</b> anemometre, <b>yüksek basınçtan alçağa</b> eser<br><b>Nem</b> higrometre, %<br><b>Yağış</b> plüviyometre, mm (kg/m²)</p>'),
  tahmin('Rüzgâr nereden nereye eser?', 'Yüksek basınçtan alçak basınca', 'Alçaktan yükseğe', 'Hep kuzeyden', 'Şişirilmiş lastiği delersen hava dışarı kaçar: basınç yüksekten alçağa.'),
  esle('Ölçü aletleri', [['Barometre', 'Basınç'], ['Anemometre', 'Rüzgâr hızı'], ['Higrometre', 'Nem'], ['Plüviyometre', 'Yağış']]),
  kart('Halk takvimi', '<p><b>Cemre:</b> şubat-mart: önce havaya, sonra suya, sonra toprağa.<br><b>Zemheri:</b> kışın en sert dönemi.<br><b>Kocakarı soğukları:</b> martta geri gelen soğuk.<br><b>Hıdırellez:</b> 5-6 Mayıs, yazın başlangıcı.</p>'),
  kart('Yıldırımda ne yap?', '<p>Ağacın altına girme, açık alanda en yüksek nokta olma, bisikletten in, metalden uzaklaş. Kapalı araba veya bina güvenli.</p>'),
  ozet('Hava kısa, iklim uzun süreli.', 'Rüzgâr: yüksekten alçağa.', 'Barometre basınç, higrometre nem.')
], [
  ['Hangisi iklimle ilgili bir cümledir?', 'Antalya\'da yazlar kurak geçer.', 'Yarın Antalya\'da sağanak yağmur bekleniyor.', 'Bu sabah sis vardı.', 'Dün fırtına çıktı.', 'Uzun yılların ortalamasını anlatır.'],
  ['Hava basıncını ölçen alet hangisidir?', 'Barometre', 'Termometre', 'Higrometre', 'Anemometre', 'Yükseğe çıkıldıkça gösterdiği değer düşer.'],
  ['Rüzgârın oluşmasının temel nedeni nedir?', 'Basınç farkı', 'Nem', 'Bulutlar', 'Ağaçlar', 'Yüksek basınçtan alçağa hava akar.'],
  ['Cemre hangi kavramla ilgilidir?', 'Halk takvimi', 'Projeksiyon', 'İzohips', 'CBS', 'Gözleme dayalı geleneksel takvim.'],
  ['Yıldırımlı havada hangisi en güvenlidir?', 'Kapalı bir arabanın içi', 'Tek başına duran ağacın altı', 'Açık tepede durmak', 'Göle girmek', 'Metal gövde akımı dışarıdan toprağa iletir.']
]);

B('cog', 11, 'İklimi kim yönetiyor?', 'Aynı enlemde Trabzon ve Ankara: biri ıslak, biri kuru. Suçlu kim?', [
  sohbet('P: iklim de grup işi. 5 üye: hava, su, taş, buz, canlı', 'V: solist hava', 'P: aynen. atmosfer önde ama buz solosunu keserse herkes bozulur'),
  esle('İklim sisteminin beş üyesi', [['Atmosfer', 'Hava'], ['Hidrosfer', 'Su'], ['Litosfer', 'Taş küre'], ['Kriyosfer', 'Buz'], ['Biyosfer', 'Canlılar']]),
  kart('Sıcaklığı kim belirler?', '<p><b>Enlem:</b> Ekvator\'dan uzaklaştıkça ışın eğik gelir, soğur.<br><b>Yükselti:</b> her 200 m\'de yaklaşık <b>1°C</b> düşer.<br><b>Denizellik:</b> su geç ısınır geç soğur, fark az. <b>Karasallık:</b> fark çok.<br><b>Akıntılar:</b> sıcak akıntı ısıtır (Kuzeybatı Avrupa).<br><b>Eksen eğikliği</b> (23°27\'): mevsimlerin sebebi.</p>'),
  tahmin('Mevsimler neden oluşur?', 'Eksen eğikliği ve dolanma', 'Dünya\'nın Güneş\'e yaklaşması', 'Bulutlar', 'Dünya, Güneş\'e en yakın olduğu dönemde (ocak) biz kışı yaşıyoruz. Yani mesafe değil, <b>eğiklik</b>.'),
  kart('Rüzgârlar', '<p><b>Sürekli:</b> alizeler, batı rüzgârları, kutup rüzgârları<br><b>Devirli:</b> muson (mevsimlik), meltem (günlük)<br><b>Bizde yerel:</b> kuzeyden <b>poyraz, yıldız, karayel</b> soğutur; güneyden <b>lodos, kıble, samyeli</b> ısıtır.</p>'),
  ayir('Türkiye\'de hangisi?', { 'Soğutur': ['Poyraz', 'Karayel', 'Yıldız'], 'Isıtır': ['Lodos', 'Kıble', 'Samyeli'] }),
  kart('Yağış türleri', '<p><b>Yamaç (orografik):</b> nemli hava dağa tırmanır. Rize.<br><b>Cephe:</b> sıcak ve soğuk hava çarpışır. Akdeniz\'de kışın.<br><b>Yükselim (konveksiyonel):</b> ısınan hava yükselir. Ekvator ve İç Anadolu\'nun kırkikindileri.</p>'),
  ozet('Beş bileşen: atmosfer, hidro, lito, kriyo, biyosfer.', '200 m = 1°C.', 'Mevsim = eksen eğikliği + dolanma.')
], [
  ['Deniz seviyesinde sıcaklık 20°C iken 1000 m\'de yaklaşık kaç °C olur?', '15', '10', '19', '25', '1000/200 = 5 derece düşer.'],
  ['Buzullar iklim sisteminin hangi bileşenidir?', 'Kriyosfer', 'Hidrosfer', 'Litosfer', 'Biyosfer', 'Buz küre.'],
  ['Rize\'nin çok yağış almasında etkili olan yağış türü hangisidir?', 'Yamaç yağışı', 'Yükselim yağışı', 'Cephe yağışı', 'Çöl yağışı', 'Nemli hava denize paralel dağlara çarpıp yükselir.'],
  ['Hangisi Türkiye\'de sıcaklığı düşüren rüzgârdır?', 'Poyraz', 'Lodos', 'Samyeli', 'Kıble', 'Kuzeydoğudan eser.'],
  ['Mevsim değişimine göre yön değiştiren rüzgâr hangisidir?', 'Muson', 'Alize', 'Batı rüzgârı', 'Poyraz', 'Yazın denizden karaya, kışın karadan denize.']
]);

B('cog', 15, 'Metallica Antarktika\'da', 'Buzun ortasında hoparlörsüz konser. Peki orada iklim nasıl?', [
  sohbet('R: Metallica 2013\'te Antarktika\'da çaldı!!', 'P: evet. dışarı ses veren hoparlör yok, seyirciler kulaklıkla dinledi. çevreyi rahatsız etmemek için', 'V: penguenler?', 'P: 1 yılda 7 kıtada çalan ilk grup oldular', 'V: soğukta tel kopmuyor mu'),
  kart('Dünya turu', '<p><b>Ekvatoral:</b> her gün sıcak ve yağmurlu. Amazon.<br><b>Savan:</b> yaz yağışlı, kış kurak. Zürafa.<br><b>Muson:</b> yaz sel, kış kurak. Hindistan.<br><b>Çöl:</b> yağış yok, gece-gündüz farkı dev.<br><b>Akdeniz:</b> yaz kurak, kış ılık yağışlı. Maki.<br><b>Okyanusal (ılıman):</b> her mevsim yağışlı. Londra.<br><b>Karasal:</b> kış sert, yaz sıcak.<br><b>Tundra, kutup:</b> soğuk.</p>'),
  oyun('iklim', 'Grafikten şehri tanı', 'Çubuk yağış, çizgi sıcaklık. Hangi şehir? Dört şehri de bil.'),
  kart('Türkiye\'de üç büyük', '<p><b>Akdeniz:</b> en çok yağış kışın. Maki.<br><b>Karadeniz:</b> her mevsim yağışlı, en çok sonbahar. Orman.<br><b>Karasal:</b> İç ve Doğu. Yağış ilkbaharda (Doğu\'nun yükseklerinde yaz başı). Bozkır.</p>'),
  tahmin('Grafikte yaz ayları bomboş, kış dolu. Hangi iklim?', 'Akdeniz', 'Muson', 'Karadeniz', 'Yaz kuraklığı Akdeniz ikliminin imzası.'),
  esle('Bitkisi', [['Akdeniz', 'Maki'], ['Karasal', 'Bozkır'], ['Ekvatoral', 'Yağmur ormanı'], ['Tundra', 'Yosun, liken']]),
  ozet('Yaz kurak + kış yağışlı = Akdeniz.', 'Her mevsim yağış = Karadeniz / okyanusal.', 'Sıcaklık farkı büyük = karasal.')
], [
  ['Yaz yağışlı, kış kurak; Güney Asya\'da görülen iklim hangisidir?', 'Muson', 'Akdeniz', 'Okyanusal', 'Tundra', 'Yazın denizden esen rüzgâr yağış getirir.'],
  ['Maki hangi iklimin bitki örtüsüdür?', 'Akdeniz', 'Karadeniz', 'Karasal', 'Çöl', 'Yaz kuraklığına dayanıklı bodur çalılar.'],
  ['En yağışlı mevsimi sonbahar olan ve her mevsim yağış alan şehir hangisidir?', 'Rize', 'Antalya', 'Konya', 'Erzurum', 'Karadeniz iklimi.'],
  ['Yıllık sıcaklık farkı en büyük olan şehir hangisidir?', 'Erzurum', 'Rize', 'Antalya', 'İzmir', 'Karasallık ve yükselti etkisi.'],
  ['Yıl boyunca sıcak ve yağışlı olan, mevsim farkı bilinmeyen iklim hangisidir?', 'Ekvatoral', 'Savan', 'Çöl', 'Karasal', 'Güneş ışınları yıl boyu dike yakın gelir.']
]);

B('cog', 17, 'Yazı olmayan yıl ve Frankenstein', 'Bir yanardağ nasıl korku romanı yazdırdı?', [
  sohbet('P: 1815, Tambora yanardağı patladı. kül güneşi kapattı', 'V: sonra', 'P: 1816\'da yaz gelmedi. Mary Shelley tatilde eve kapandı, sıkıntıdan korku hikâyesi yarışması yaptılar', 'R: ve Frankenstein doğdu', 'U: metal müziğin yarısını o yanardağa borçluyuz'),
  kart('İklim hep değişti', '<p>Doğal nedenler: <b>volkanlar</b>, Güneş\'teki değişim, Dünya\'nın yörünge hareketleri. Buzul çağları böyle geldi geçti, ama <b>binlerce yılda</b>.</p>'),
  kart('Bu sefer farkı ne?', '<p>Sanayi Devrimi\'nden beri kömür, petrol, gaz yakıyoruz. Havadaki CO₂ yaklaşık 280 ppm\'den 420 ppm\'in üstüne çıktı. Isınma <b>çok hızlı</b> ve ana nedeni <b>insan</b>.</p><p><b>Sera gazları:</b> CO₂, metan, diazot monoksit, su buharı. Arabanın camı kapalıyken güneşte ısınması gibi: ısı girer, zor çıkar.</p>'),
  tahmin('Sera etkisi tamamen kötü mü?', 'Hayır, hiç olmasa donardık', 'Evet', null, 'Doğal sera etkisi olmasa Dünya ortalama −18°C olurdu. Sorun, <b>fazlası</b>.'),
  ayir('Neden mi, sonuç mu?', { 'Neden': ['Fosil yakıt', 'Ormansızlaşma', 'Metan salımı'], 'Sonuç': ['Buzulların erimesi', 'Deniz seviyesinin yükselmesi', 'Aşırı hava olayları'] }),
  kart('Kentsel ısı adası', '<p>Beton ve asfalt ısıyı emer, araçlar ısı verir: şehir merkezi çevresinden birkaç derece sıcak olur. Çözüm: ağaç, yeşil çatı, açık renk yüzey, <b>bisiklet</b>. Yani senin bisiklet iklim ekipmanı.</p>'),
  ozet('Bugünkü ısınmanın ana nedeni insan.', 'Sera gazı: CO₂, metan…', 'Isı adasının çözümü yeşil alan.')
], [
  ['Günümüzdeki hızlı küresel ısınmanın temel nedeni nedir?', 'Fosil yakıt kullanımı', 'Ay\'ın hareketi', 'Depremler', 'Okyanusların tuzlu olması', 'Sera gazlarını artırır.'],
  ['Hangisi sera gazı değildir?', 'Azot (N₂)', 'Metan', 'Karbondioksit', 'Su buharı', 'Havanın %78\'i azottur ama sera gazı değildir.'],
  ['Büyük volkan patlamaları kısa vadede iklimi nasıl etkileyebilir?', 'Güneşi perdeleyip soğutabilir', 'Mevsimleri tersine çevirir', 'Etkilemez', 'Dünya\'nın dönüşünü durdurur', '1816 yazsız yıl olarak bilinir.'],
  ['Kentsel ısı adasını azaltmak için hangisi yapılmalıdır?', 'Yeşil alan artırmak', 'Asfaltı genişletmek', 'Ağaçları kesmek', 'Koyu renk çatı yapmak', 'Bitkiler gölge ve buharlaşmayla serinletir.'],
  ['Hangisi iklim değişikliğinin sonucudur?', 'Kuraklığın ve sellerin artması', 'Fosil yakıtların enerji için yakılması', 'Sanayileşme', 'Ormansızlaşma', 'Diğerleri nedenler arasındadır.']
]);
