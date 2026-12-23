ders('biy', 'Biyoloji', '#1f9d3a', 'Yaşam, moleküller, enzimler');

B('biy', 1, 'Ellerini yıka dedi, deli dediler', 'Hayat kurtaran bir doktor neden alay konusu oldu?', [
  sohbet('P: 1847, Viyana. Doktor Semmelweis "ellerinizi yıkayın" diyor', 'V: normal?', 'P: o zaman değil. mikrop bilinmiyor. meslektaşları hakaret sayıyor', 'R: haklı mıymış', 'P: ölümler çakılmış. ama o hayattayken kabul edilmedi 😔'),
  kart('Dönüm noktaları', '<p><b>Akşemseddin</b> (15. yy): hastalıkların gözle görülmeyen "tohumlarla" bulaştığını yazdı.<br><b>Jenner</b> (1796): çiçek aşısı.<br><b>Mendel</b>: bezelyelerle kalıtım.<br><b>Fleming</b> (1928): penisilin.<br><b>1953</b>: DNA\'nın çift sarmal yapısı.<br><b>2003</b>: İnsan Genom Projesi.<br><b>CRISPR</b>: gen makası.</p>'),
  tahmin('Fleming penisilini nasıl buldu?', 'Kirlenmiş bir kaba bakarken', 'Rüyasında görerek', 'Hastasından isteyerek', 'Tatilden döndüğünde bir kapta küf vardı ve küfün çevresinde bakteri yaşamıyordu. Çöpe atmak yerine "neden?" dedi.'),
  sirala('Zaman sırası', ['Akşemseddin', 'Jenner: çiçek aşısı', 'Fleming: penisilin', 'DNA\'nın yapısı', 'İnsan Genom Projesi']),
  kart('DNA dedikodusu', '<p>DNA\'nın şekli için Watson, Crick ve Wilkins Nobel aldı. Ama ipucu niteliğindeki X-ışını fotoğrafı <b>Rosalind Franklin</b>\'in laboratuvarındandı ve ondan habersiz gösterilmişti. Nobel\'den önce hayatını kaybetti, adı uzun süre anılmadı.</p>'),
  kart('Bilimin doğası', '<p>Bilimsel bilgi <b>kanıta dayanır</b>, <b>değişebilir</b>, yaratıcılık ister ve toplumdan etkilenir.</p><p><b>Teori</b> açıklar ("neden"), <b>yasa</b> ilişkiyi tarif eder ("nasıl"). Teori büyüyünce yasa olmaz, ikisi farklı şeydir.</p>'),
  ozet('Akşemseddin: görünmeyen tohumlar.', 'Fleming: penisilin. Jenner: aşı.', 'Bilimsel bilgi kanıtla değişebilir.')
], [
  ['Hastalıkların gözle görülmeyen canlılarla bulaştığını Pasteur\'den yüzyıllar önce yazan kimdir?', 'Akşemseddin', 'Mendel', 'Fleming', 'Jenner', 'Maddetü\'l-Hayat adlı eserinde.'],
  ['Hangisi bilimsel bilgi için doğrudur?', 'Yeni kanıtla değişebilir', 'Asla değişmez', 'Kişisel görüştür', 'Kanıt gerektirmez', 'Değişebilirlik zayıflık değil, gücüdür.'],
  ['Teori ile yasa için hangisi doğrudur?', 'Teori açıklar, yasa ilişkiyi tanımlar', 'Teori yeterince kanıtlanınca yasa olur', 'Yasa tahmindir', 'İkisi aynı şeydir', 'Biri diğerinin üst basamağı değildir.'],
  ['CRISPR ne işe yarar?', 'DNA\'yı belirli yerden kesip düzenlemeye', 'Mikropları besiyerinde hızla çoğaltmaya', 'Kan grubunu ölçmeye', 'Hücreyi boyamaya', 'Gen düzenleme aracıdır.'],
  ['Penisilin hangi canlıdan elde edildi?', 'Küf mantarı', 'Bakteri', 'Virüs', 'Yosun', 'Penicillium küfünden.']
]);

B('biy', 3, 'Garajda deney: pas mı, tuz mu?', 'Bisikletin zinciri neden paslandı? Suçluyu bilimsel yöntemle yakala.', [
  sohbet('V: zincirim paslandı. kesin yağmurdan', 'R: bence tuzlu yoldan', 'P: tartışmayın. test edin', 'V: nasıl', 'P: tek şeyi değiştir, gerisini sabit tut'),
  sirala('Bilimsel araştırma adımları', ['Gözlem ve problem', 'Araştırılabilir soru', 'Hipotez', 'Kontrollü deney', 'Veriyi yorumlama', 'Sonucu paylaşma']),
  kart('Deneyin üç değişkeni', '<p>Soru: Tuz paslanmayı hızlandırır mı?</p><p><b>Bağımsız:</b> senin değiştirdiğin. Tuz miktarı.<br><b>Bağımlı:</b> ölçtüğün sonuç. Pas miktarı.<br><b>Kontrol edilen:</b> sabit tuttukların. Zincir, su, sıcaklık, süre.</p><p>Tuzsuz bırakılan zincir <b>kontrol grubu</b>dur.</p>'),
  tahmin('Tuzu, sıcaklığı ve suyu aynı anda değiştirirsen ne olur?', 'Hangisi suçlu bilemezsin', 'Daha hızlı öğrenirsin', 'Sonuç kesinleşir', 'Kontrollü deneyde bir seferde <b>tek</b> bağımsız değişken değişir.'),
  kart('Bilim etiği', '<p>Suçlar listesi: <b>uydurma</b> veri, veriyi <b>çarpıtma</b>, <b>intihal</b> (başkasının işini kendi işin gibi göstermek), <b>izinsiz</b> insan deneyi.</p><p>1998\'de Wakefield "aşı otizm yapıyor" dedi. Verileri çarpıtılmıştı. Makale geri çekildi, doktorluk yetkisi alındı.</p>'),
  ayir('Etik mi?', { 'Etik': ['Kaynak göstermek', 'Gönüllüden onay almak', 'Olumsuz sonucu da yazmak'], 'Etik değil': ['Uymayan veriyi silmek', 'Ödevi kopyalamak', 'Veri uydurmak'] }),
  ozet('Bağımsız: değiştirdiğin. Bağımlı: ölçtüğün.', 'Bir seferde tek değişken.', 'Uydurma, çarpıtma, intihal yok.')
], [
  ['Gübre miktarının bitki boyuna etkisi araştırılıyor. Bağımlı değişken nedir?', 'Bitki boyu', 'Gübre miktarı', 'Işık', 'Su', 'Ölçülen sonuç bağımlı değişkendir.'],
  ['Gübrenin bitki boyuna etkisi araştırılırken gübre verilmeyen saksı ne olarak adlandırılır?', 'Kontrol grubu', 'Deney grubu', 'Hipotez', 'Bağımsız değişken', 'Karşılaştırma için kullanılır.'],
  ['Başkasının çalışmasını kaynak göstermeden kullanmak nedir?', 'İntihal', 'Hipotez', 'Gözlem', 'Çıkarım', 'Bilim etiği ihlalidir.'],
  ['Hangisi araştırılabilir bir sorudur?', 'Işık süresi fasulyenin boyunu etkiler mi?', 'En güzel çiçek hangisidir ve neden güzeldir?', 'Bitkiler mutlu mu?', 'Mavi neden iyidir?', 'Ölçülebilir ve sınanabilir.'],
  ['Hipotezi desteklemeyen veri çıkınca ne yapılır?', 'Hipotez gözden geçirilir', 'Uymayan ölçümler rapordan silinir', 'Veri değiştirilir', 'Deney gizlenir', 'Yanlışlanan hipotez de bilgidir.']
]);

B('biy', 8, 'Araba canlı mı?', 'Yakıt yer, gaz atar, hareket eder. O zaman araba neden canlı değil?', [
  sohbet('V: araba beslenir: benzin. boşaltır: egzoz. hareket eder', 'R: korna = uyarıya tepki', 'P: yavruluyor mu', 'V: ...', 'R: iki Tofaş\'tan bir Tofaş olsa keşke'),
  kart('Canlılık kontrol listesi', '<p>Hücresel yapı · organizasyon · beslenme · enerji üretimi (solunum) · metabolizma · boşaltım · uyarılara tepki · <b>homeostazi</b> · büyüme ve gelişme · üreme · varyasyon ve adaptasyon</p><p>Araba birkaçını taklit eder, <b>hepsini birden</b> yapamaz. Hücresi yok.</p>'),
  kart('Kulağa zor gelenler', '<p><b>Homeostazi:</b> iç dengeyi koruma. Isınınca terlemek.<br><b>Metabolizma:</b> hücredeki yapım (anabolizma) ve yıkım (katabolizma) tepkimelerinin tümü.<br><b>Adaptasyon:</b> yaşama şansını artıran kalıtsal özellik.<br><b>Prokaryot:</b> zarla çevrili çekirdeği yok (bakteri). <b>Ökaryot:</b> var (bitki, hayvan, mantar).</p>'),
  esle('Hangi özellik?', [['Terleyerek serinlemek', 'Homeostazi'], ['Kaktüsün diken yaprağı', 'Adaptasyon'], ['Ayçiçeğinin ışığa dönmesi', 'Uyarıya tepki'], ['Tırtılın kelebek olması', 'Büyüme ve gelişme']]),
  tahmin('Üreme bir bireyin yaşaması için şart mı?', 'Hayır, türün devamı için şart', 'Evet', null, 'Katır üreyemez ama canlıdır. Üreme bireyin değil <b>türün</b> sigortasıdır.'),
  kart('Virüs: kapıdaki zombi', '<p>Hücresi yok, metabolizması yok, tek başına çoğalamaz. Ama bir hücreye girince fabrikayı ele geçirip kopyalarını yaptırır. DNA <b>ya da</b> RNA taşır.</p><p>Bu yüzden ne tam canlı ne tam cansız. Antibiyotik virüse <b>işe yaramaz</b>.</p>'),
  ozet('Canlılar bütün özellikleri birlikte taşır.', 'Homeostazi: iç denge.', 'Virüs hücresizdir, konaksız çoğalamaz.')
], [
  ['Hava ısınınca terleyerek vücut sıcaklığını korumak hangi özelliktir?', 'Homeostazi', 'Üreme', 'Organizasyon', 'Varyasyon', 'İç dengenin korunmasıdır.'],
  ['Virüslerin canlı sayılmamasının nedeni hangisidir?', 'Hücresel yapılarının olmaması', 'Işık mikroskobuyla görülememeleri', 'Hastalık yapmaları', 'Genetik madde taşımamaları', 'Genetik maddeleri vardır ama hücre ve metabolizmaları yoktur.'],
  ['Hangisi prokaryottur?', 'Bakteri', 'Maya mantarı', 'Amip', 'Papatya', 'Bakterilerin zarla çevrili çekirdeği yoktur.'],
  ['Hücredeki yapım ve yıkım tepkimelerinin tümüne ne denir?', 'Metabolizma', 'Homeostazi', 'Adaptasyon', 'Boşaltım', 'Anabolizma ve katabolizmayı kapsar.'],
  ['Tüm canlılarda ortak olan hangisidir?', 'Hücresel yapı', 'Çekirdek zarı', 'Çok hücrelilik', 'Fotosentez', 'Tek ya da çok hücreli, hepsi hücreden oluşur.']
]);

B('biy', 11, 'Suyun süper güçleri', 'Bir böcek suyun üstünde nasıl yürüyor?', [
  sohbet('R: su sıkıcı ya', 'P: su üstünde yürüyen böcek var', 'V: ağaç 100 metre yukarı su çekiyor, motorsuz', 'U: arabanın radyatörü bile suyla soğuyor. saygı duyun suya'),
  kart('Yapışkan molekül', '<p>H₂O polardır: bir ucu biraz eksi, bir ucu biraz artı. Su molekülleri birbirine tutunur.</p><p><b>Kohezyon:</b> su–su tutunması → <b>yüzey gerilimi</b>, böcek yürür.<br><b>Adezyon:</b> su–başka yüzey tutunması.<br>İkisi birlikte suyu ağacın tepesine taşır.</p>'),
  kart('Diğer güçler', '<p><b>Çözücü:</b> kan, minerali bununla taşır.<br><b>Öz ısısı yüksek:</b> geç ısınır, geç soğur. Vücut ısısı ani oynamaz.<br><b>Buz yüzer:</b> suyun yoğunluğu +4°C\'de en büyük. Göl üstten donar, balıklar altta yaşar.</p>'),
  tahmin('Göl alttan donsaydı ne olurdu?', 'Balıklar ölürdü', 'Hiçbir şey', 'Su tuzlanırdı', 'Buz üstte yorgan gibi durur, altı sıvı kalır. Bu garip özellik göldeki yaşamı kurtarır.'),
  kart('Mineraller', '<p>Sindirilmez, <b>enerji vermez</b>, düzenler ve yapıya katılır. Vücutta üretilmez.</p>'),
  esle('Eksikliğinde ne olur?', [['Demir (Fe)', 'Kansızlık'], ['İyot (I)', 'Guatr'], ['Kalsiyum (Ca)', 'Kemik zayıflığı'], ['Flor (F)', 'Diş çürüğü']]),
  kart('Ekstra bilgiler', '<p><b>Fe:</b> hemoglobinde, oksijen taşır. <b>I:</b> tiroit hormonu. <b>Ca:</b> kemik, kas kasılması, pıhtılaşma. <b>Mg:</b> bitkide klorofil. <b>P:</b> DNA, ATP, kemik. <b>Na, K:</b> sinir iletimi, su dengesi.</p>'),
  ozet('Kohezyon: suyun suya tutunması.', 'Mineral enerji vermez, düzenler.', 'Fe kansızlık, I guatr, Ca kemik.')
], [
  ['Böceğin su üstünde yürüyebilmesi hangi özellikle ilgilidir?', 'Yüzey gerilimi', 'Çözücülük', 'Yoğunluk', 'Buharlaşma', 'Su moleküllerinin kohezyonu yüzeyde gergin bir tabaka oluşturur.'],
  ['Hemoglobinin yapısında bulunan mineral hangisidir?', 'Demir', 'İyot', 'Kalsiyum', 'Flor', 'Demir eksikliği kansızlığa yol açar.'],
  ['Hangisi mineraller için yanlıştır?', 'Enerji verirler', 'İnorganiktirler', 'Sindirilmeden emilirler', 'Düzenleyicidirler', 'İnorganik maddeler enerji vermez.'],
  ['Suyun cam bardağın kenarına tırmanması hangi kuvvetle ilgilidir?', 'Adezyon', 'Kohezyon', 'Kütle çekimi', 'Basınç', 'Farklı moleküller arasındaki çekim adezyondur.'],
  ['Göllerin yüzeyden donmasının canlılar için önemi nedir?', 'Alttaki suyun sıvı kalması', 'Suyun tuzlanması', 'Alttaki oksijenin bütünüyle bitmesi', 'Suyun ısınması', 'Buz yalıtım yapar, dipte yaşam sürer.']
]);

B('biy', 13, 'Şekerin ve yağın iç yüzü', 'Nişasta da odun da glikozdan yapılmış. O hâlde neden odun yiyemiyoruz?', [
  sohbet('V: patates = glikoz zinciri. tahta = glikoz zinciri', 'R: bu gitarı yesem doyar mıyım', 'P: bağ şekli farklı. senin enzimin kesemez', 'U: gitarımı yeme'),
  kart('Karbonhidrat: tuğla sistemi', '<p><b>Monosakkarit</b> tek tuğla: glikoz, fruktoz, galaktoz (6C); riboz, deoksiriboz (5C).</p><p><b>Disakkarit</b> iki tuğla:<br>glikoz + glikoz = maltoz<br>glikoz + fruktoz = sükroz (çay şekeri)<br>glikoz + galaktoz = laktoz (süt)</p><p>Birleşirken su çıkar: <b>dehidrasyon</b>. Suyla parçalanır: <b>hidroliz</b>.</p>'),
  kart('Polisakkarit: yüzlerce tuğla', '<p><b>Nişasta:</b> bitkinin deposu<br><b>Glikojen:</b> hayvanın deposu (karaciğer, kas)<br><b>Selüloz:</b> bitki hücre duvarı<br><b>Kitin:</b> böcek kabuğu, mantar duvarı (azot içerir)</p>'),
  ayir('Depo mu, yapı mı?', { 'Depo': ['Nişasta', 'Glikojen'], 'Yapı': ['Selüloz', 'Kitin'] }),
  kart('Lipitler', '<p><b>Trigliserit:</b> 1 gliserol + 3 yağ asidi. Yedek enerji, ısı yalıtımı.<br><b>Fosfolipit:</b> hücre zarı. Başı suyu sever, kuyruğu sevmez.<br><b>Steroit:</b> kolesterol, bazı hormonlar.</p><p><b>Doymuş</b> yağ oda sıcaklığında genelde katı (tereyağı), <b>doymamış</b> sıvı (zeytinyağı).</p>'),
  tahmin('1 gram hangisi daha çok enerji verir?', 'Yağ', 'Karbonhidrat', 'Protein', 'Yağ yaklaşık 9 kcal, diğer ikisi 4 kcal. Ama vücut önce karbonhidratı kullanır: motorun ilk deposu o.'),
  sirala('Enerji için kullanım sırası', ['Karbonhidrat', 'Yağ', 'Protein']),
  ozet('Sükroz = glikoz + fruktoz.', 'Depo: nişasta, glikojen. Yapı: selüloz, kitin.', 'Hücre zarı: fosfolipit.')
], [
  ['Laktoz hangi iki monosakkaritten oluşur?', 'Glikoz + galaktoz', 'Glikoz + fruktoz', 'Glikoz + glikoz', 'Riboz + glikoz', 'Süt şekeridir.'],
  ['Hayvanlarda glikozun depo şekli hangisidir?', 'Glikojen', 'Nişasta', 'Selüloz', 'Kitin', 'Karaciğer ve kasta depolanır.'],
  ['Hücre zarının temel lipiti hangisidir?', 'Fosfolipit', 'Trigliserit', 'Steroit', 'Yağ asidi', 'Çift tabaka oluşturur.'],
  ['10 glikozdan tek zincir oluşurken kaç su molekülü açığa çıkar?', '9', '10', '11', '1', 'Zincirde bağ sayısı n − 1, her bağda bir su çıkar.'],
  ['Hangisi insan tarafından sindirilemez?', 'Selüloz', 'Nişasta', 'Sükroz', 'Glikojen', 'İnsanda selülozu parçalayan enzim yoktur.']
]);

B('biy', 15, 'Enzim: kilidi bilen usta', 'Ateşin 42\'yi geçerse neden tehlikeli?', [
  sohbet('V: yumurta pişince neden geri sıvı olmuyor', 'P: proteini bozuldu. denatürasyon. geri dönüşü yok', 'R: benim ateşim 41 olunca beynim de mi', 'U: doktora git Riff'),
  kart('Protein: aminoasit zinciri', '<p>20 çeşit <b>aminoasit</b>, <b>peptit bağıyla</b> dizilir. Sıra değişirse protein değişir. 29 harfle sonsuz kelime yazmak gibi.</p><p>Görevleri: kas, saç, antikor, hemoglobin, <b>enzim</b>…</p>'),
  kart('Enzim ne yapar?', '<p>Tepkimenin başlaması için gereken enerjiyi, yani <b>aktivasyon enerjisini düşürür</b>. Tepkime hızlanır. Enzim <b>harcanmaz</b>, tekrar kullanılır.</p><p><b>Basit enzim:</b> yalnız protein.<br><b>Bileşik enzim:</b> protein + yardımcı kısım (mineral = kofaktör, vitamin = koenzim).</p>'),
  kart('İndüklenmiş uyum', '<p>Enzimin çalıştığı madde <b>substrat</b>, bağlandığı yer <b>aktif bölge</b>. Substrat gelince aktif bölge şeklini biraz ayarlar. Eldivenin ele oturması gibi.</p>'),
  oyun('enzim', 'Sıcaklığı ayarla', 'Hedef: enzimi <b>en hızlı</b> çalıştığı sıcaklığa getir. Sonra 60°C\'ye çıkar, ne oluyor gör.'),
  tahmin('Buzdolabındaki enzim ölür mü?', 'Hayır, yavaşlar', 'Evet, bozulur', null, 'Soğuk enzimi bozmaz, uyutur. Isınınca döner. Yüksek sıcaklık ise yapıyı <b>kalıcı</b> bozar.'),
  kart('Hızı etkileyenler', '<p>Sıcaklık, pH, substrat miktarı, enzim miktarı, su, temas yüzeyi (kıyma parça etten hızlı sindirilir), inhibitör (yavaşlatır), aktivatör (hızlandırır).</p>'),
  ozet('Enzim aktivasyon enerjisini düşürür, harcanmaz.', 'Yüksek ısı bozar, düşük ısı yavaşlatır.', 'Vitamin yardımcı: koenzim.')
], [
  ['Enzimler tepkimeyi nasıl hızlandırır?', 'Aktivasyon enerjisini düşürerek', 'Ortamın sıcaklığını kendisi artırarak', 'Harcanıp enerji vererek', 'Ürünü yok ederek', 'Eşiği alçaltır.'],
  ['Aminoasitler arasındaki bağın adı nedir?', 'Peptit', 'Glikozit', 'Ester', 'Hidrojen', 'Proteinlerde peptit bağı bulunur.'],
  ['Bileşik enzimin vitamin olan yardımcı kısmına ne denir?', 'Koenzim', 'Kofaktör', 'Substrat', 'İnhibitör', 'Mineral ise kofaktördür.'],
  ['0°C\'de duran enzim 37°C\'ye alınırsa ne olur?', 'Yeniden çalışmaya başlar', 'Yapısı kalıcı olarak bozulur', 'Substrata dönüşür', 'Hiç çalışmaz', 'Düşük sıcaklık yapıyı bozmaz.'],
  ['Eti kıyma yapmak sindirimi neden hızlandırır?', 'Temas yüzeyi artar', 'Enzim sayısı artar', 'pH düşer', 'Et ısınır', 'Enzim daha çok yüzeye ulaşır.']
]);

B('biy', 16, 'DNA, vitamin ve mutfak dedektifi', 'Ekmeğe iyot damlatınca neden simsiyah oluyor?', [
  sohbet('P: annenizin yemeğinde nişasta var mı, 5 saniyede bulurum', 'V: tadına bakarak?', 'P: iyot damlatarak. mavi-siyah olursa suçlu bulundu', 'R: CSI: Mutfak'),
  kart('Nükleik asit: tarif defteri', '<p>Yapı taşı <b>nükleotit</b>: baz + 5C şeker + fosfat.</p><p><b>DNA:</b> çift zincir, deoksiriboz, bazlar A–T, G–C.<br><b>RNA:</b> tek zincir, riboz, T yerine <b>U</b>.</p><p>DNA bilgiyi saklar, RNA protein yapımında çalışır.</p>'),
  tahmin('DNA\'nın bir ipliği A-G-C-T ise karşısı nedir?', 'T-C-G-A', 'A-G-C-T', 'U-C-G-A', 'A hep T ile, G hep C ile eşleşir. U yalnız RNA\'da.'),
  ayir('DNA mı RNA mı?', { 'DNA': ['Timin', 'Deoksiriboz', 'Çift zincir'], 'RNA': ['Urasil', 'Riboz', 'Tek zincir'] }),
  kart('Vitaminler', '<p>Enerji vermez, düzenler.</p><p><b>Yağda çözünen: A, D, E, K.</b> Depolanır, fazlası zararlı olabilir.<br><b>Suda çözünen: B grubu, C.</b> Fazlası idrarla atılır, sık alınmalı.</p><p>A: gece körlüğü · B₁: beriberi · C: skorbüt · D: raşitizm · K: kan pıhtılaşmaz</p>'),
  esle('Besin dedektifi: ayıraçlar', [['İyot (lügol)', 'Nişasta: mavi-siyah'], ['Benedict (ısıtılır)', 'Glikoz: kiremit kırmızısı'], ['Biüret', 'Protein: mor'], ['Sudan III', 'Yağ: kırmızı-turuncu']]),
  kart('Skorbüt dedikodusu', '<p>Eskiden uzun seferlerde denizciler skorbütten ölürdü. 1747\'de James Lind, hastalara farklı şeyler verip karşılaştırdı: portakal ve limon yiyenler toparladı. C vitamininden kimsenin haberi yoktu.</p>'),
  ozet('A–T, G–C. RNA\'da U.', 'Yağda: A, D, E, K. Suda: B, C.', 'İyot nişastayı, biüret proteini yakalar.')
], [
  ['Hangisi yalnızca RNA\'da bulunur?', 'Urasil', 'Timin', 'Adenin', 'Fosfat', 'DNA\'da urasil yerine timin vardır.'],
  ['Besine biüret damlatılınca mor renk oluşması neyi gösterir?', 'Protein', 'Nişasta', 'Yağ', 'Glikoz', 'Biüret proteinin ayıracıdır.'],
  ['Hangi vitamin suda çözünür?', 'C', 'A', 'D', 'K', 'B grubu ve C suda çözünür.'],
  ['DNA\'da adenin oranı %30 ise sitozin oranı yüzde kaçtır?', '20', '30', '40', '70', 'A = T = 30, toplam 60. Kalan 40, G ve C\'ye eşit bölünür: 20.'],
  ['D vitamini eksikliğinde çocuklarda hangi hastalık görülür?', 'Raşitizm', 'Skorbüt', 'Gece körlüğü', 'Beriberi', 'Kemikler yeterince sertleşemez.']
]);
