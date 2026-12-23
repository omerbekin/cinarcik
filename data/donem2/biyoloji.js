/* Biyoloji, 2. dönem: besin ve enzim deneyleri, hücre, zardan geçiş. Biçim: 00-yardimci.js */

B2('biy', { kod: '9.1.7 deney', konu: 'Besinlerde karbonhidrat, lipit ve protein deneyi', hafta: 19, ad: 'Yol yemeğinin içinde ne var?', merak: 'Bir damla ayraç, sütün içindekileri nasıl ele verir?',
  gorev: 'Dört ayraçla bir besinin içinde ne olduğunu kanıtla.',
  sahne: 'U: Tahminle değil kanıtla konuştunuz. Deneyde kullanılan yemek de yenmez, onu da unutmayın.',
  etiket: [['G', 'Biüret ayıracı protein varlığında mor renk verir.', 'Ayraç proteindeki peptit bağlarıyla etkileşir.'], ['G', 'Yağ, kâğıtta kurumayan yarı saydam bir leke bırakır.', 'Su lekesi ise kuruyunca kaybolur.']],
  adim: [
    sohbet('V: yolda aldığımız ayranda protein var mı', 'R: var tabii. süt o', 'P: "tabii" kanıt değil. okulun laboratuvarında ayraçla bakarız', 'V: ayraç ne', 'P: aradığın madde varsa rengi değişen sıvı'),
    kart('Dört ayraç', '<p><b>İyot:</b> nişasta varsa mavi-siyah<br><b>Benedict:</b> glikoz gibi şekerler varsa, ısıtınca yeşilden kiremit kırmızısına<br><b>Biüret:</b> protein varsa mor<br><b>Sudan III:</b> lipit varsa kırmızı-turuncu</p><p>Lipit için kâğıt testi de olur: yağ, kuruyunca kaybolmayan yarı saydam leke bırakır.</p>'),
    esle('Hangi ayraç neyi arar?', [['İyot', 'Nişasta'], ['Benedict', 'Glikoz'], ['Biüret', 'Protein'], ['Sudan III', 'Lipit']]),
    kart('Kontrol tüpü', '<p>Bir tüpe besin yerine <b>saf su</b> koyup aynı ayracı damlatırsın. Bu <b>kontrol</b>dür. Renk değişmemelidir.</p><p>Tüplerdeki örnek miktarı, damla sayısı ve bekleme süresi aynı tutulur. Değişen yalnız besindir.</p><p>Kontrolde de renk değişirse ayraç ya da tüp kirlenmiştir, sonuç kullanılmaz.</p>'),
    tahmin('Patatese iyot damlattın, mavi-siyah oldu. Ne kanıtladın?', 'Nişasta olduğunu', 'Protein olmadığını', 'Yalnız nişasta olduğunu', 'Ayraç yalnız aradığı madde hakkında konuşur. Protein için ayrıca biüret denemen gerekir.'),
    sirala('Deneyin sırası', ['Gözlük ve önlük giy', 'Tüpleri etiketle', 'Örnekleri eşit miktarda koy', 'Ayracı damlat', 'Rengi kaydet', 'Kontrol tüpüyle karşılaştır']),
    kart('Güvenlik', '<p>Bu deney <b>okulda, öğretmenle</b> yapılır. Ayraçlar cilde ve göze zarar verebilir: gözlük, önlük, eldiven.</p><p>Laboratuvardaki besinin tadına bakılmaz. Benedict tüpü sıcak su banyosunda ısıtılır, ağzı kimseye doğru tutulmaz. Atıklar öğretmenin gösterdiği kaba dökülür.</p>'),
    ozet('İyot nişasta, Benedict glikoz, biüret protein, Sudan III lipit.', 'Kontrol tüpü olmadan renk bir şey kanıtlamaz.', 'Bir ayraç yalnız bir soruya cevap verir.')
  ],
  test: [
    ['Biüret ayıracı bir besinde mor renk veriyor. Besinde hangisi vardır?', 'Protein', 'Nişasta', 'Glikoz', 'Yağ', 'Biüret proteinin ayıracıdır.', 'Nişasta için iyot kullanılır, renk mavi-siyah olur.~Glikoz için Benedict kullanılır.~Yağ için Sudan III ya da kâğıt testi kullanılır.', 'k', 1],
    ['Kontrol tüpüne besin yerine saf su konmasının amacı nedir?', 'Renk değişiminin besinden geldiğini görmek', 'Ayracın etkisini seyreltip güvenli hâle getirmek', 'Deneyde kullanılan besinden tasarruf etmek', 'Tüpün ısınmasını engelleyip süreyi uzatmak', 'Suda renk değişmiyor, besinde değişiyorsa neden besindir.', 'Kontrol seyreltme için değil, karşılaştırma içindir.~Kontrol tüpü olsa da besin tüpleri aynı kalır.~Kontrolün sıcaklıkla ilgisi yoktur.', 'r', 1],
    ['Bir besin iyotla renk değiştirmiyor, biüretle mor oluyor. Hangi sonuç doğrudur?', 'Nişasta yok, protein var', 'Nişasta var, protein yok', 'Karbonhidrat ve lipit yok', 'Protein var, yağ yok', 'İyot nişastayı, biüret proteini gösterir.', 'Sonuçları ters okudun.~Lipit test edilmedi. Glikoz da test edilmedi.~Yağ için bir test yapılmadı.', 'ryy', 2],
    ['Üç besinin protein bakımından karşılaştırıldığı deneyde bağımsız değişken hangisidir?', 'Besinin türü', 'Oluşan renk', 'Damla sayısı', 'Tüpün hacmi', 'Araştırmacının değiştirdiği şey besindir.', 'Renk ölçülen sonuçtur, bağımlı değişkendir.~Damla sayısı sabit tutulur, kontrol değişkenidir.~Tüp de sabit tutulur, kontrol değişkenidir.', 'r', 1],
    ['Glikoz arayan bir öğrenci Benedict damlatıyor ama renk değişmiyor. Besin üzüm suyu. En olası hata nedir?', 'Tüpü ısıtmamıştır', 'Kontrol tüpü koymuştur', 'Tüpü etiketlemiştir', 'Biüret eklememiştir', 'Benedict ayıracı ısıtılınca sonuç verir.', 'Kontrol tüpü öbür tüpteki rengi etkilemez.~Etiketlemek doğru bir adımdır.~Biüret glikozu değil proteini gösterir.', 'r', 2]
  ],
  ek: [
    ['Yolda alınan bir çöreğin kâğıdında kuruyunca da kaybolmayan yarı saydam bir leke var. Çörek için ne söylenebilir?', 'Lipit içerir', 'Protein içermez', 'Nişasta içermez', 'Yalnız su içerir', 'Yağ lekesi kurumaz, su lekesi kurur.', 'Protein için bir test yapılmadı.~Nişasta için iyot testi gerekir.~Su lekesi kuruyunca kaybolurdu.', 'y'],
    ['Örnek veriler tabloda. (+: renk değişti, −: değişmedi)' + CIZ.tablo(['Besin', 'İyot', 'Benedict', 'Biüret', 'Sudan III'], ['K', '+', '−', '+', '−'], ['L', '−', '+', '−', '−'], ['M', '−', '−', '+', '+'], ['Su', '−', '−', '−', '−']) + 'Hangi yorum doğrudur?', 'M, protein ve lipit içerir', 'K, lipit ve glikoz içerir', 'L, nişasta içerir', 'Su, ayraçları bozmuştur', 'M\'de biüret ve Sudan III sonuç vermiş.', 'K\'de Sudan III ve Benedict eksi, yani ikisi de görülmedi.~L\'de iyot eksi. Benedict artı, yani glikoz gibi bir şeker var.~Suyun hepsinde eksi vermesi beklenen kontrol sonucudur.', 'y']
  ],
  acik: [
    ['<p>Bir grup üç örneği inceliyor (örnek veri).</p>' + CIZ.tablo(['Tüp', 'İyot', 'Biüret', 'Sudan III'], ['1: ekmek', 'mavi-siyah', 'açık mor', 'değişmedi'], ['2: yumurta akı', 'değişmedi', 'mor', 'değişmedi'], ['3: saf su', 'değişmedi', 'değişmedi', 'değişmedi']) + '<p>a) 1. ve 2. tüpte hangi organik moleküller bulunmuştur?</p><p>b) 3. tüpün görevi nedir?</p><p>c) Grup "ekmekte glikoz yoktur" diyor. Bu sonuca bu deneyle ulaşılabilir mi? Nedenini yazınız.</p>',
      '<p>a) Ekmekte <b>nişasta</b> ve <b>protein</b>, yumurta akında <b>protein</b>.</p><p>b) <b>Kontrol</b>. Renk değişiminin ayraçtan ya da tüpten değil, besinden geldiğini gösterir.</p><p>c) <b>Ulaşılamaz</b>. Glikoz için <b>Benedict</b> testi yapılmamıştır. Test edilmeyen madde hakkında sonuç yazılmaz.</p>',
      [[3, 'Ekmek ve yumurta akındaki molekülleri doğru yazdım'], [3, 'Kontrol tüpünü ve amacını yazdım'], [4, 'Ulaşılamayacağını ve Benedict testinin eksik olduğunu yazdım']]]
  ]
});

B2('biy', { kod: '9.1.8 deney', konu: 'pH ve sıcaklığın enzime etkisi', hafta: 21, ad: 'Köpüğün boyunu ölçmek', merak: 'Bir patates dilimi köpüğü neden soğukta kısa, ılıkta uzun yapar?',
  gorev: 'Enzimin en iyi çalıştığı koşulu ölçerek bul.',
  sahne: 'U: Motorun da çalışma sıcaklığı var, enzimin de. Biri soğuktan ağırlaşır, öbürü de.',
  etiket: [['G', 'Midedeki pepsin asitli, ağızdaki amilaz nötre yakın ortamda en iyi çalışır.', 'Pepsin için yaklaşık pH 2, amilaz için yaklaşık pH 7.'], ['G', 'Patates ve karaciğer hücrelerinde katalaz enzimi bulunur.', 'Katalaz hidrojen peroksidi su ve oksijene ayırır.']],
  adim: [
    sohbet('R: sabah motor zor çalıştı. ayaz vardı', 'U: Soğukta her şey ağırlaşır. Yağ da, akü de.', 'P: enzimler de. okulda köpük deneyiyle ölçtük', 'V: köpükle ne ölçülür', 'P: katalaz, peroksidi parçalarken oksijen çıkarır. köpük ne kadar yüksekse enzim o kadar hızlı'),
    kart('Deney düzeneği', '<p class="f">hidrojen peroksit → su + oksijen</p><p>Eşit parçalar patates, eşit miktar peroksit, farklı sıcaklıkta su banyoları. Bir dakika sonra köpük yüksekliği ölçülür.</p><p><b>Bağımsız:</b> sıcaklık. <b>Bağımlı:</b> köpük yüksekliği.<br><b>Kontrol:</b> pH, patates miktarı, peroksit miktarı, süre.</p>'),
    oyun('enzim', 'Sıcaklığı ayarla', 'Sıcaklığı değiştir, hızı izle. 5 °C ile 60 °C\'de hız düşük. İkisinin nedeni aynı mı?'),
    tahmin('Donmuş enzimi 37 °C\'ye getirdin, kaynatılmış enzimi de. Hangisi çalışır?', 'Yalnız donmuş olan', 'İkisi de', 'Yalnız kaynatılmış olan', 'Soğuk enzimi yavaşlatır, yapısını bozmaz. Yüksek sıcaklık proteinin biçimini bozar ve bu genellikle geri dönmez.'),
    kart('pH de biçimi bozar', '<p>Her enzimin en hızlı çalıştığı bir pH vardır: <b>optimum pH</b>. Uzaklaştıkça hız düşer, çok uzaklaşınca enzimin biçimi bozulur.</p><p>pH deneyinde bu kez pH değiştirilir, <b>sıcaklık sabit</b> tutulur. İkisi birlikte değişirse sonuç yorumlanamaz.</p>'),
    ayir('Sıcaklık deneyinde ne yaparsın?', { 'Sabit tut': ['pH', 'Peroksit miktarı', 'Patates miktarı', 'Süre'], 'Değiştir': ['Su banyosunun sıcaklığı'], 'Ölç': ['Köpük yüksekliği'] }),
    kart('Güvenlik ve hata payı', '<p>Peroksit, asit ve baz cildi ve gözü yakabilir. Deney <b>okulda, öğretmenle</b>, gözlük ve eldivenle yapılır. Tüpün ağzı kapatılmaz: çıkan oksijen basınç yapar.</p><p>Her ölçüm en az üç kez tekrarlanır ve ortalaması alınır. Bir de kaynatılmış patatesle kontrol yapılır.</p>'),
    ozet('Soğuk yavaşlatır, sıcak bozar.', 'Her enzimin optimum sıcaklığı ve pH\'si var.', 'Sıcaklığı sınarken pH sabit, pH\'yi sınarken sıcaklık sabit.')
  ],
  test: [
    ['Sıcaklığın katalaza etkisi araştırılıyor. Hangisi sabit tutulmalıdır?', 'pH', 'Sıcaklık', 'Köpük yüksekliği', 'Çıkan oksijen miktarı', 'pH de değişirse farkın nedeni bilinemez.', 'Bu bağımsız değişken, onu sen değiştirirsin.~Bu ölçülen sonuç, bağımlı değişkendir.~Bu da ölçülen sonuçla birlikte değişir.', 'r', 1],
    ['5 °C\'de yavaş çalışan bir enzim 37 °C\'ye getirilince hızlanıyor. Neden?', 'Soğuk, yapısını bozmamıştır', 'Soğukta yeni enzim üretilmiştir', 'Soğuk, enzimi başka bir enzime çevirmiştir', 'Isınınca substrat miktarı artmıştır', 'Düşük sıcaklıkta tanecikler yavaştır, enzim sağlamdır.', 'Tüpte hücre üretimi yok, enzim miktarı aynıdır.~Enzim türü değişmez.~Substrat miktarı ısınınca artmaz.', 'k', 1],
    ['70 °C\'de bekletilen katalaz, 37 °C\'ye soğutulduğunda köpük oluşmuyor. En uygun açıklama hangisidir?', 'Enzimin biçimi bozulmuştur', 'Enzim hâlâ çok sıcaktır', 'Peroksit suya dönüşmemiştir çünkü soğuktur', 'Enzim uyku hâline geçmiştir', 'Protein yapısı bozulunca substrat artık yerine oturmaz.', 'Soru, enzimin 37 °C\'ye soğutulduğunu söylüyor.~37 °C bu enzim için uygun bir sıcaklıktır.~Uyku hâli diye bir durum yok. Yavaşlama soğukta olur.', 'oyk', 2],
    ['Pepsin midede çalışır, bağırsağa geçince etkisini kaybeder. En olası neden hangisidir?', 'Bağırsağın pH\'si farklıdır', 'Bağırsak çok daha soğuktur', 'Bağırsakta hiç su yoktur', 'Bağırsakta protein bulunmaz', 'Pepsinin optimum pH\'si asitlidir, bağırsak bazik ortamdır.', 'Vücut içinde sıcaklık hemen hemen aynıdır.~Bağırsakta su vardır.~Proteinlerin sindirimi bağırsakta da sürer.', 'k', 1],
    ['Kaynatılmış patatesle yapılan tüpte köpük oluşmuyor. Bu tüp neyi gösterir?', 'Köpüğü yapanın çalışan enzim olduğunu', 'Patateste hiç protein bulunmadığını', 'Peroksidin kendiliğinden bozulduğunu', 'Sıcaklığın enzime etkisinin bulunmadığını', 'Tek fark enzimin bozulmuş olmasıdır.', 'Protein vardır, yalnız biçimi bozulmuştur.~Kendiliğinden hızla bozulsaydı bu tüpte de köpük görülürdü.~Tam tersi, yüksek sıcaklığın etkisi görülüyor.', 'yyo', 2]
  ],
  ek: [
    { s: 'Aynı koşulda üç ölçümde köpük yüksekliği 38 mm, 42 mm ve 40 mm bulunuyor. Rapora yazılacak ortalama kaçtır?', c: [['ortalama (mm)', 40]], x: '(38 + 42 + 40) : 3 = 120 : 3 = 40 mm. Tekrar, tek ölçümdeki hatanın etkisini azaltır.', y: [[120, 'Toplamı ölçüm sayısına bölmedin.'], [42, 'En büyük ölçüm ortalama değildir.']] },
    ['Bir enzimin farklı pH değerlerindeki etkinliği (örnek veri):' + CIZ.sutun([['pH 3', 5], ['pH 5', 30], ['pH 7', 90], ['pH 9', 55], ['pH 11', 10]], '%', 'pH 3 yüzde 5, pH 5 yüzde 30, pH 7 yüzde 90, pH 9 yüzde 55, pH 11 yüzde 10') + 'Hangi yorum doğrudur?', 'Optimum pH, 7 dolayındadır', 'Etkinlik pH arttıkça hep artar', 'Enzim yalnız pH 7\'de çalışır', 'pH 3\'te sıcaklık düşüktür', 'En yüksek etkinlik pH 7\'de ölçülmüş.', 'pH 7\'den sonra etkinlik düşüyor.~Öbür pH değerlerinde de etkinlik var, yalnız daha az.~Grafikte sıcaklık yok. Sabit tutulmuş olmalı.', 'y']
  ],
  acik: [
    ['<p>Katalaz deneyinde bir dakikadaki köpük yüksekliği ölçülüyor (örnek veri, pH 7).</p>' + CIZ.sutun([['5 °C', 8], ['20 °C', 25], ['37 °C', 42], ['55 °C', 12], ['70 °C', 0]], 'mm', '5 derecede 8, 20 derecede 25, 37 derecede 42, 55 derecede 12, 70 derecede 0 milimetre') + '<p>a) Bağımsız ve bağımlı değişkeni yazınız.</p><p>b) 5 °C ve 70 °C\'deki düşük değerlerin nedenlerini ayrı ayrı açıklayınız.</p><p>c) Bu deneyden optimum pH hakkında sonuç çıkarılabilir mi? Neden?</p>',
      '<p>a) Bağımsız: <b>sıcaklık</b>. Bağımlı: <b>köpük yüksekliği</b> (enzim etkinliği).</p><p>b) 5 °C\'de tanecikler <b>yavaştır</b>, enzim sağlamdır. 70 °C\'de enzimin <b>yapısı bozulmuştur</b>.</p><p>c) <b>Çıkarılamaz</b>. Bütün ölçümler pH 7\'de yapılmış, pH değiştirilmemiştir.</p>',
      [[2, 'İki değişkeni doğru yazdım'], [2, 'Soğukta yavaşladığını, bozulmadığını yazdım'], [3, 'Yüksek sıcaklıkta yapının bozulduğunu yazdım'], [3, 'pH\'nin değiştirilmediğini yazdım']]]
  ]
});

B2('biy', { kod: '9.2.1', konu: 'Prokaryot ve ökaryot hücre, hücre zarı', hafta: 23, ad: 'Tek oda, çok oda', merak: 'Bir bakteri, bütün işlerini tek odada nasıl yürütür?',
  gorev: 'Bir hücreye bakıp prokaryot mu ökaryot mu olduğunu söyle, zarın görevini açıkla.',
  sahne: 'U: Kapısı olmayan araba güvenli değildir, her şeye kapalı araba da işe yaramaz. Zar ikisinin ortasıdır.',
  etiket: [['G', 'Bakterilerin çekirdeği yoktur ama DNA\'sı vardır.', 'DNA sitoplazmada, zarla çevrilmeden bulunur.'], ['G', 'Hücre zarının bugünkü modeli "akıcı mozaik zar" adıyla bilinir.', 'Singer ve Nicolson, 1972.']],
  adim: [
    sohbet('V: karavanda her şey tek odada. mutfak, yatak, depo', 'R: evde hepsinin odası ayrı', 'P: hücreler de iki türlü. bakterinin tek odası var. seninkinde bölmeler var', 'V: hangisi daha iyi', 'P: ikisi de yaşıyor. düzenleri farklı'),
    kart('İki hücre tipi', '<p><b>Prokaryot:</b> çekirdeği ve zarlı organeli yoktur. DNA sitoplazmadadır. Bakteriler ve arkeler.</p><p><b>Ökaryot:</b> DNA çekirdektedir, zarlı organelleri vardır. Protistler, mantarlar, bitkiler, hayvanlar.</p><p><b>Ortak:</b> hücre zarı, sitoplazma, ribozom ve DNA. Ökaryot hücre genellikle daha büyüktür.</p>'),
    tahmin('Ribozom hem bakteride hem sende var. Neden?', 'İkisi de protein üretir', 'İkisinin de çekirdeği var', 'İkisi de fotosentez yapar', 'Protein üretmeyen hücre yaşayamaz. Ribozom zarsızdır, bu yüzden prokaryotta da bulunur.'),
    ayir('Hangi hücre?', { 'Prokaryot': ['Bakteri', 'Arke'], 'Ökaryot': ['Maya mantarı', 'Yaprak hücresi', 'Kas hücresi', 'Amip'] }),
    kart('Zarın yapısı', '<p>Zar iki sıra <b>fosfolipitten</b> oluşur. Suyu seven başlar dışa, sevmeyen kuyruklar içe bakar.</p><p>Aralarında <b>proteinler</b> vardır: kapı ve taşıyıcı olurlar. Dış yüzdeki <b>karbonhidratlar</b> hücrelerin birbirini tanımasını sağlar. Hayvan hücresi zarında kolesterol de bulunur.</p><p>Parçalar yer değiştirebilir. Zar <b>akıcıdır</b>.</p>'),
    kart('Zar ne yapar?', '<p>Hücreyi dış ortamdan ayırır ve <b>seçici geçirgendir</b>: her maddeyi aynı kolaylıkla geçirmez.</p><p><b>Hücre duvarı</b> zardan farklıdır. Bitki, mantar ve çoğu bakteride zarın dışında bulunur, destek verir. Hayvan hücresinde duvar yoktur, zar her hücrede vardır.</p>'),
    esle('Zarın parçası, görevi', [['Fosfolipit', 'İki sıralı temel tabaka'], ['Protein', 'Madde geçişi'], ['Karbonhidrat', 'Hücrelerin birbirini tanıması'], ['Kolesterol', 'Hayvan hücresinde kararlılık']]),
    ozet('Prokaryot: çekirdek ve zarlı organel yok.', 'Ortak dört şey: zar, sitoplazma, ribozom, DNA.', 'Zar seçici geçirgen ve akıcıdır.')
  ],
  test: [
    ['Hangisi hem prokaryot hem ökaryot hücrede bulunur?', 'Ribozom', 'Mitokondri', 'Çekirdek', 'Golgi aygıtı', 'Ribozom zarsızdır ve bütün hücrelerde protein üretir.', 'Mitokondri zarlı bir organeldir, prokaryotta yoktur.~Çekirdek yalnız ökaryotta bulunur.~Golgi zarlı bir organeldir, prokaryotta yoktur.', 'k', 1],
    ['Bir hücrede DNA sitoplazmada, zarlı organel yok, hücre duvarı var. Bu hücre hangisi olabilir?', 'Bakteri', 'Yaprak hücresi', 'Kas hücresi', 'Maya mantarı', 'Çekirdek ve zarlı organel yoksa hücre prokaryottur.', 'Bitki hücresinin duvarı var ama çekirdeği de vardır.~Kas hücresinin duvarı yok, çekirdeği vardır.~Maya bir mantardır, ökaryottur.', 'k', 1],
    ['Hücre zarı için hangisi doğrudur?', 'Seçici geçirgendir', 'Her maddeyi serbestçe geçirir', 'Yalnız hayvan hücrelerinde bulunur', 'Hareketsiz ve serttir', 'Bazı maddeleri geçirir, bazılarını geçirmez ya da denetler.', 'Zar her maddeye açık değildir.~Zar bütün hücrelerde bulunur.~Zarın parçaları yer değiştirir, zar akıcıdır.', 'k', 1],
    ['Zar proteinleri görevini yapamazsa hangisi doğrudan etkilenir?', 'Bazı maddelerin zardan geçişi', 'Hücre duvarının kalınlığı', 'DNA\'daki bilginin yeri', 'Fosfolipitlerin iki sıralı dizilmesi', 'Proteinlerin bir bölümü taşıyıcı ve kanaldır.', 'Duvar zarın dışında ayrı bir yapıdır.~DNA\'nın yeri zar proteinlerine bağlı değildir.~İki sıralı tabakayı fosfolipitlerin suyla ilişkisi kurar.', 'k', 2],
    ['Hangi karşılaştırma <u>yanlıştır</u>?', 'Prokaryotların DNA\'sı yoktur', 'Ökaryotların zarlı organelleri vardır', 'İki tipte de sitoplazma bulunur', 'Ökaryot hücre genellikle daha büyüktür', 'Prokaryotlarda DNA vardır, yalnız çekirdek içinde değildir.', 'Doğru: ökaryotları ayıran özelliklerden biridir.~Doğru: sitoplazma ortaktır.~Doğru: genelde böyledir.', 'o', 1]
  ],
  ek: [
    ['Bir antibiyotik yalnız bakterilerin hücre duvarının yapımını engelliyor. Bu ilacın insan hücrelerine zarar verme olasılığı neden düşüktür?', 'İnsan hücresinde duvar yoktur', 'İnsan hücresinde zar yoktur', 'İnsan hücresi prokaryottur', 'İnsan hücresinde ribozom yoktur', 'Hedef alınan yapı insan hücresinde bulunmaz.', 'Zar bütün hücrelerde vardır.~İnsan hücresi ökaryottur.~Ribozom bütün hücrelerde vardır.', 'k'],
    ['Üç hücrenin özellikleri verilmiştir.' + CIZ.tablo(['Hücre', 'Çekirdek', 'Duvar', 'Ribozom'], ['1', 'yok', 'var', 'var'], ['2', 'var', 'var', 'var'], ['3', 'var', 'yok', 'var']) + 'Hangi sıralama uygundur?', 'bakteri, yaprak, kas', 'yaprak, bakteri, kas', 'bakteri, kas, yaprak', 'kas, yaprak, bakteri', '1 çekirdeksiz: bakteri. 2 çekirdekli ve duvarlı: yaprak. 3 duvarsız: kas.', 'Yaprak hücresinin çekirdeği vardır, 1 olamaz.~Kas hücresinde duvar yoktur, 2 olamaz.~Kas hücresinin çekirdeği vardır, 1 olamaz.', 'y']
  ],
  acik: [
    ['<p>Mikroskopta incelenen bir hücrede ribozom, sitoplazma ve hücre zarı görülüyor. Çekirdek ve mitokondri görülmüyor.</p><p>a) Hücrenin tipini gerekçesiyle yazınız.</p><p>b) Bu hücrede DNA nerede bulunur?</p><p>c) Hücre zarının yapısındaki iki molekülü ve görevlerini yazınız.</p>',
      '<p>a) <b>Prokaryot</b>. Çekirdeği ve zarlı organeli (mitokondri) yoktur.</p><p>b) <b>Sitoplazmada</b>, zarla çevrilmeden bulunur.</p><p>c) <b>Fosfolipit</b>: iki sıralı temel tabakayı kurar. <b>Protein</b>: madde geçişini sağlar. (Karbonhidrat: hücrelerin birbirini tanıması da yazılabilir.)</p>',
      [[3, 'Prokaryot olduğunu gerekçesiyle yazdım'], [2, 'DNA\'nın sitoplazmada olduğunu yazdım'], [5, 'İki molekülü görevleriyle yazdım']]]
  ]
});

B2('biy', { kod: '9.2.1 organel', konu: 'Organeller ve çekirdek', hafta: 24, ad: 'Hücrenin ekibi', merak: 'Tek bir protein, hücreden çıkana kadar kaç elden geçer?',
  gorev: 'Bir proteini üretildiği yerden hücre dışına kadar izle.',
  sahne: 'U: Bir kişi gelmezse konser aksar. Bir organel durursa hücre de.',
  etiket: [['G', 'Mitokondri ve kloroplastın kendi DNA\'sı vardır.', 'İkisi de çift zarlıdır.'], ['G', 'Sperm hücresinde mitokondriler kuyruğa yakın toplanır.', 'Hareket için gereken enerji orada kullanılır.']],
  adim: [
    sohbet('R: sahne kurulurken herkesin işi belli', 'V: biri kabloyu, biri ışığı, biri kapıyı tutuyor', 'P: hücrede de öyle. her organelin işi ayrı ama tek başına hiçbiri yetmiyor', 'V: şef kim', 'P: çekirdek. yapılacak işin tarifi onda'),
    kart('Üretim hattı', '<p><b>Çekirdek:</b> DNA\'yı taşır, hücreyi yönetir.<br><b>Ribozom:</b> protein üretir. Zarsızdır.<br><b>Endoplazmik retikulum:</b> taşıma ağı. Üzerinde ribozom varsa granüllü, yoksa granülsüz. Granülsüz olan lipit üretir.<br><b>Golgi:</b> proteini işler, paketler, gönderir.</p>'),
    sirala('Salgılanacak proteinin yolu', ['Çekirdekteki bilgi', 'Ribozomda üretim', 'Endoplazmik retikulumda taşıma', 'Golgide paketleme', 'Hücre zarından çıkış']),
    kart('Enerji ve temizlik', '<p><b>Mitokondri:</b> oksijenli solunumla ATP üretir.<br><b>Kloroplast:</b> fotosentez yapar, bitki ve alglerde bulunur.<br><b>Lizozom:</b> sindirim enzimleri taşır.<br><b>Koful:</b> depolar. Bitkide büyük ve az sayıda.<br><b>Sentrozom:</b> bölünmede görev alır, hayvan hücresinde bulunur.<br><b>Hücre iskeleti:</b> biçim ve hareket.</p>'),
    tahmin('Kalp kası hücresinde hangisi çok sayıdadır?', 'Mitokondri', 'Kloroplast', 'Golgi', 'Kalp hiç durmadan kasılır, çok ATP harcar. Enerjiyi çok kullanan hücrede mitokondri çoktur.'),
    ayir('Bitki mi, hayvan mı, ikisi de mi?', { 'Yalnız bitki': ['Kloroplast', 'Hücre duvarı'], 'Yalnız hayvan': ['Sentrozom'], 'İkisi de': ['Mitokondri', 'Ribozom', 'Golgi'] }),
    esle('Organel, görevi', [['Mitokondri', 'ATP üretimi'], ['Lizozom', 'Hücre içi sindirim'], ['Ribozom', 'Protein üretimi'], ['Golgi', 'Paketleme ve gönderme']]),
    ozet('Bilgi çekirdekte, üretim ribozomda, paketleme golgide.', 'Çok enerji harcayan hücrede çok mitokondri.', 'Bitkide kloroplast ve duvar var, sentrozom yok.')
  ],
  test: [
    ['Hücrede protein üretiminin yapıldığı yapı hangisidir?', 'Ribozom', 'Lizozom', 'Koful', 'Golgi', 'Ribozom amino asitleri birleştirir.', 'Lizozom parçalar, üretmez.~Koful depolar.~Golgi üretilmiş proteini işler ve paketler.', 'k', 1],
    ['Çok miktarda enzim salgılayan bir hücrede hangi ikisinin gelişmiş olması beklenir?', 'Granüllü ER ve golgi', 'Koful ve sentrozom', 'Kloroplast ve lizozom', 'Hücre duvarı ve koful', 'Enzim protein yapılıdır: üretilip taşınır, paketlenip gönderilir.', 'Bu ikisi depolama ve bölünmeyle ilgilidir.~Kloroplast fotosentez yapar, salgıyla ilgisi yoktur.~Duvar destek verir, salgı üretmez.', 'k', 2],
    ['Hangisi bitki hücresinde bulunur ama hayvan hücresinde bulunmaz?', 'Kloroplast', 'Mitokondri', 'Ribozom', 'Endoplazmik retikulum', 'Fotosentez kloroplastta yapılır.', 'Mitokondri iki hücrede de vardır.~Ribozom bütün hücrelerde vardır.~Endoplazmik retikulum iki hücrede de vardır.', 'k', 1],
    ['Lizozomun enzimleri çalışmazsa hücrede ne beklenir?', 'Yıpranan parçalar birikir', 'ATP üretimi iki katına çıkar', 'DNA çekirdekten çıkıp dağılır', 'Fotosentez hızlanır', 'Lizozom büyük molekülleri ve yıpranmış yapıları parçalar.', 'ATP üretimi mitokondrinin işidir ve bu durumda artmaz.~DNA\'nın yeri lizozoma bağlı değildir.~Fotosentez kloroplastta olur, lizozomla ilgisi yoktur.', 'k', 2],
    ['Aşağıdaki görev eşleştirmelerinden hangisi <u>yanlıştır</u>?', 'Golgi – ATP üretimi', 'Mitokondri – oksijenli solunum', 'Çekirdek – hücrenin yönetimi', 'Koful – depolama', 'ATP\'yi mitokondri üretir. Golgi paketler.', 'Doğru: mitokondri oksijenli solunum yapar.~Doğru: DNA çekirdektedir.~Doğru: koful su ve başka maddeleri depolar.', 'o', 1]
  ],
  ek: [
    ['Bir ilaç, ribozomların çalışmasını durduruyor. Hücrede ilk olarak ne azalır?', 'Yeni protein üretimi', 'Var olan DNA miktarı', 'Kofuldaki su', 'Hücre duvarı sayısı', 'Protein yalnız ribozomda üretilir. Enzim ve taşıyıcılar yenilenemez.', 'DNA çekirdekte kalır, ribozom onu yıkmaz.~Kofuldaki su doğrudan ribozoma bağlı değildir.~Duvar bir sayı değil, tek bir örtüdür.', 'k'],
    ['Üç hücredeki mitokondri sayısı (örnek veri):' + CIZ.sutun([['K', 40], ['L', 400], ['M', 1800]], 'adet', 'K hücresi 40, L hücresi 400, M hücresi 1800 mitokondri') + 'Hangi yorum en uygundur?', 'M daha çok enerji harcıyor olabilir', 'K fotosentez yapan bir hücredir', 'L\'nin hücre duvarı daha kalındır', 'M\'nin çekirdeği yoktur', 'Mitokondri sayısı enerji gereksinimiyle ilişkilidir.', 'Grafikte kloroplastla ilgili bilgi yok.~Mitokondri sayısı duvar hakkında bilgi vermez.~Mitokondrisi olan hücre ökaryottur, genellikle çekirdeği vardır.', 'y']
  ],
  acik: [
    ['<p>Pankreastaki bazı hücreler insülin adlı proteini üretip kana verir.</p><p>a) İnsülinin üretiminden hücre dışına çıkışına kadar geçtiği yapıları sırayla yazınız.</p><p>b) Bu iş için gereken ATP\'yi hangi organel üretir?</p><p>c) Golgi çalışmazsa kandaki insülin miktarı nasıl etkilenir? Nedenini yazınız.</p>',
      '<p>a) <b>Ribozom</b> → <b>endoplazmik retikulum</b> → <b>golgi</b> → <b>hücre zarı</b> (bilgi çekirdekteki DNA\'dan gelir)</p><p>b) <b>Mitokondri</b></p><p>c) <b>Azalır</b>. Protein üretilse bile işlenip paketlenemez ve hücre dışına gönderilemez.</p>',
      [[4, 'Dört yapıyı doğru sırada yazdım'], [2, 'Mitokondriyi yazdım'], [4, 'Azalacağını ve paketlemenin duracağını yazdım']]]
  ]
});

B2('biy', { kod: '9.2.2', konu: 'Hücre zarından madde geçişleri', hafta: 26, ad: 'Kapıda kim bekliyor?', merak: 'Tuzlanan salatalık neden suyunu bırakır?',
  gorev: 'Bir geçişe bakıp adını koy: enerji harcandı mı, taşıyıcı var mı, zar biçim değiştirdi mi?',
  sahne: 'U: Turşuyu da yolu da aceleye getirmeyeceksin. Su kendi yolunu bulur.',
  etiket: [['G', 'Deniz suyu içmek susuzluğu artırır.', 'Tuzu atmak için böbrekler içilenden daha çok su harcar.'], ['G', 'Akyuvarlar bakterileri endositozla içine alır.', 'Katı parçaların alınmasına fagositoz denir.']],
  adim: [
    sohbet('V: salatalığı tuzladım. beş dakikada kendi suyunda yüzüyor', 'R: tuz suyu mu çekti', 'P: tuz dışarıda çok. su, hücreden dışarı çıktı', 'V: kapıyı kim açtı', 'P: kimse. suyun geçişi için hücre enerji harcamaz'),
    kart('Üç soru sor', '<p>1. Madde <b>çoktan aza</b> mı gidiyor? O hâlde ATP harcanmaz: <b>pasif taşıma</b>.<br>2. <b>Azdan çoğa</b> mı? ATP gerekir: <b>aktif taşıma</b>.<br>3. Zardan geçemeyecek kadar <b>büyük</b> mü? Zar onu keseyle alır ya da atar: <b>endositoz, ekzositoz</b>. ATP harcanır.</p>'),
    kart('Pasif taşımanın üç türü', '<p><b>Basit difüzyon:</b> küçük ve apolar moleküller fosfolipitlerin arasından geçer. O₂, CO₂.</p><p><b>Kolaylaştırılmış difüzyon:</b> glikoz ve iyonlar gibi maddeler zar proteininden geçer. Yine çoktan aza, yine ATP yok.</p><p><b>Ozmoz:</b> suyun, su oranı yüksek taraftan düşük tarafa geçişi. Yani su, derişimi yüksek çözeltiye gider.</p>'),
    oyun('ozmoz', 'Suyun yönü', 'Hücrenin içindeki ve dışındaki derişimi değiştir. Su ne yöne gidiyor? Hücreyi önce şişir, sonra büzüştür.'),
    tahmin('Alyuvarı saf suya koydun. Ne olur?', 'Şişer, patlayabilir', 'Büzüşür', 'Değişmez', 'Hücrenin içi daha derişiktir, su içeri girer. Hayvan hücresinde duvar yoktur, zar dayanamazsa patlar. Bitki hücresini duvarı korur.'),
    ayir('ATP harcanır mı?', { 'Harcanır': ['Aktif taşıma', 'Endositoz', 'Ekzositoz'], 'Harcanmaz': ['Basit difüzyon', 'Kolaylaştırılmış difüzyon', 'Ozmoz'] }),
    esle('Olay, adı', [['Oksijenin hücreye girmesi', 'Basit difüzyon'], ['Bitki kökünün az bulunan minerali içeri alması', 'Aktif taşıma'], ['Akyuvarın bakteriyi yutması', 'Endositoz'], ['Sindirim enziminin salgılanması', 'Ekzositoz']]),
    ozet('Çoktan aza: ATP yok. Azdan çoğa: ATP var.', 'Ozmozda su, derişik tarafa gider.', 'Kolaylaştırılmış difüzyonda protein var, ATP yok.')
  ],
  test: [
    ['Hangisinde ATP harcanır?', 'Aktif taşıma', 'Ozmoz', 'Basit difüzyon', 'Kolaylaştırılmış difüzyon', 'Madde az olduğu yerden çok olduğu yere taşınır.', 'Ozmoz suyun pasif geçişidir.~Madde çoktan aza kendiliğinden geçer.~Protein kullanılır ama ATP harcanmaz.', 'k', 1],
    ['Glikoz, çok olduğu ortamdan az olduğu hücreye bir zar proteininden geçiyor. Bu olay hangisidir?', 'Kolaylaştırılmış difüzyon', 'Proteinle aktif taşıma', 'Basit difüzyon', 'Keseyle endositoz', 'Yön çoktan aza, geçiş proteinden.', 'Aktif taşımada yön azdan çoğadır ve ATP harcanır.~Basit difüzyonda protein kullanılmaz.~Endositozda zar kese oluşturur.', 'k', 1],
    ['Tuzlu suya konan bir hayvan hücresinde ne gözlenir? (Dış ortam daha derişik)', 'Su çıkar, hücre büzüşür', 'Su girer, hücre şişer', 'Tuz çıkar, hücre şişer', 'Su girer, hücre büzüşür', 'Su, derişimi yüksek olan dış ortama geçer.', 'Bu, hücre saf suya konduğunda olur.~Olayı belirleyen suyun çıkışıdır, hücre su kaybeder.~Su girseydi hücre büyürdü. İki yarı birbiriyle çelişiyor.', 'k', 1],
    ['Mitokondrilerin durduğu bir hücrede hangi geçiş ATP eksikliğinden doğrudan etkilenmez?', 'Suyun ozmozla geçişi', 'Minerallerin aktif taşınması', 'Bakterinin endositozla alınması', 'Enzimin ekzositozla atılması', 'Ozmoz pasif taşımadır, ATP gerekmez.', 'Aktif taşıma ATP ister, mitokondri durunca yavaşlar.~Endositozda ATP harcanır.~Ekzositozda ATP harcanır.', 'k', 2],
    ['Hangi ifade <u>yanlıştır</u>?', 'Kolaylaştırılmış difüzyonda ATP harcanır', 'Ozmozda geçen madde sudur', 'Ekzositozla büyük moleküller dışarı atılır', 'Aktif taşımada zar proteini görev yapar', '"Kolaylaştırılmış" sözcüğü proteinin yardımını anlatır, enerjiyi değil.', 'Doğru: ozmoz suyun geçişidir.~Doğru: hormon ve enzimler böyle salgılanır.~Doğru: taşıyıcı protein ATP kullanarak çalışır.', 'o', 2]
  ],
  ek: [
    ['Uzun yolda solan marul suya konunca yeniden dirileşiyor. Neden?', 'Su ozmozla hücrelere girer', 'Hücreler suyu aktif taşımayla alır', 'Marul su içinde yeni hücre üretir', 'Tuz hücrelere girip onları şişirir', 'Hücrelerin içi suya göre derişiktir. Giren su hücreyi duvara doğru iter.', 'Suyun zardan geçişi pasiftir.~Birkaç dakikada yeni hücre oluşmaz.~Suda belirgin bir tuz yok, şişiren sudur.', 'k'],
    ['Bir hücrede dört maddenin derişimi (örnek veri):' + CIZ.tablo(['Madde', 'Hücre içi', 'Hücre dışı', 'Yön'], ['K', '10', '50', 'içeri'], ['L', '80', '20', 'içeri'], ['M', '60', '15', 'dışarı'], ['N', '5', '30', 'içeri']) + 'Hangi madde aktif taşımayla geçmektedir?', 'L', 'K', 'M', 'N', 'L az olduğu dış ortamdan çok olduğu içeriye geçiyor.', 'K dışarıda çok, içeri geçişi pasiftir.~M içeride çok, dışarı geçişi pasiftir.~N dışarıda çok, içeri geçişi pasiftir.', 'y']
  ],
  acik: [
    ['<p>Eşit büyüklükte üç patates parçası farklı sıvılarda bir saat bekletiliyor (örnek veri).</p>' + CIZ.tablo(['Sıvı', 'İlk kütle', 'Son kütle'], ['I', '20 g', '23 g'], ['II', '20 g', '20 g'], ['III', '20 g', '16 g']) + '<p>a) Sıvılardan biri saf su, biri çok tuzlu su. Hangisi hangisidir?</p><p>b) III\'teki değişimi suyun yönüyle açıklayınız.</p><p>c) II\'deki sonuç ne anlama gelir?</p><p>ç) Bu geçişte ATP harcanır mı?</p>',
      '<p>a) I: <b>saf su</b>, III: <b>çok tuzlu su</b></p><p>b) Dış ortam hücrelerden daha derişiktir. Su <b>hücreden dışarı</b> çıkar, kütle azalır.</p><p>c) Sıvının derişimi hücreninkine <b>eşittir</b>. Giren ve çıkan su dengelidir.</p><p>ç) <b>Harcanmaz</b>, ozmoz pasif taşımadır.</p>',
      [[2, 'Saf suyu ve tuzlu suyu doğru buldum'], [3, 'Suyun dışarı çıktığını nedeniyle yazdım'], [3, 'Derişimlerin eşit olduğunu yazdım'], [2, 'ATP harcanmadığını yazdım']]],
    ['<p>Dört geçiş veriliyor: <b>I.</b> CO₂\'nin hücreden çıkması, <b>II.</b> suyun derişik tarafa geçmesi, <b>III.</b> iyonun azdan çoğa taşınması, <b>IV.</b> hormonun keseyle dışarı atılması</p><p>a) Her birinin adını yazınız.</p><p>b) ATP harcananları belirtiniz.</p>',
      '<p>a) I: <b>basit difüzyon</b>, II: <b>ozmoz</b>, III: <b>aktif taşıma</b>, IV: <b>ekzositoz</b></p><p>b) <b>III ve IV</b></p>',
      [[8, 'Dört adı doğru yazdım (her biri 2 puan)'], [2, 'ATP harcananları III ve IV olarak yazdım']]]
  ]
});
