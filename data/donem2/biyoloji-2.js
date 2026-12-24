/* Biyoloji, 28-35. hafta: geçiş deneyleri, sınıflandırma, üç üst âlem, biyoçeşitlilik. Biçim: 00-yardimci.js */

B2('biy', { kod: '9.2.3', konu: 'Difüzyon ve ozmoz deneyi', hafta: 28, ad: 'Tuzlanan soğanın suyu', merak: 'Tuz, soğanın suyunu nasıl dışarı çıkarıyor?',
  gorev: 'Patates parçalarını tartarak suyun hangi yöne gittiğini ölç.',
  sahne: 'U: Soğanı tuzlayıp beklettin, tabak su doldu. Laboratuvara gerek yokmuş demeyin, orada tartı var.',
  etiket: [['G', 'Hemodiyaliz makinesinde kandaki üre gibi atıklar yarı geçirgen bir zardan diyaliz sıvısına difüzyonla geçer.', 'Kan hücreleri ve büyük proteinler zardan geçemez. Suyun fazlası ise basınç farkıyla uzaklaştırılır.']],
  adim: [
    sohbet('V: soğanı tuzladım. tabak su içinde kaldı', 'R: soğan ağlamış', 'P: ozmoz. su, tuzun çok olduğu tarafa geçti', 'U: Turşu da öyle suyunu bırakır.', 'P: ne kadar geçtiğini tartarak bulabiliriz'),
    kart('Hatırlatma', '<p><b>Difüzyon:</b> taneciklerin çok yoğun ortamdan az yoğun ortama yayılması.</p><p><b>Ozmoz:</b> suyun, yarı geçirgen zardan <b>çözünmüş maddesi çok</b> olan tarafa geçmesi.</p><p>İkisinde de hücre ATP harcamaz. Dışarısı daha tuzluysa hücre su kaybeder, dışarısı saf suysa su alır.</p>'),
    kart('Deneyi tasarla', '<p><b>Soru:</b> Tuz derişimi patatesin kütlesini nasıl değiştirir?</p><p>Aynı patatesten eşit boyda parçalar kes. Kurula ve tart. Farklı derişimde tuzlu suda 30 dakika beklet. Kurula, yeniden tart.</p><p><b>Bağımsız:</b> tuz derişimi. <b>Bağımlı:</b> kütle değişimi. <b>Sabit:</b> sıcaklık, süre, parça boyu, sıvı hacmi.</p>'),
    sirala('Ölçüm sırası', ['Aynı patatesten eşit parçalar kes', 'Parçaları kurulayıp ilk kütlelerini tart', 'Her parçayı farklı derişimdeki sıvıya koy', '30 dakika bekle', 'Parçaları çıkarıp yeniden kurula', 'Son kütleleri tart, farkı hesapla']),
    tahmin('Patates parçası saf suya kondu. Kütlesi ne olur?', 'Artar', 'Azalır', 'Değişmez', 'Hücrelerin içinde çözünmüş madde daha çoktur, su içeri girer. Parça sertleşir.'),
    kart('Örnek sonuç', CIZ.tablo(['Tuz (%)', 'İlk (g)', 'Son (g)', 'Fark'], ['0', '10,0', '11,2', '+1,2'], ['1', '10,0', '10,1', '+0,1'], ['3', '10,0', '9,0', '−1,0'], ['10', '10,0', '7,6', '−2,4']) + '<p>Fark %1 dolayında sıfıra yaklaşıyor. O derişimde giren ve çıkan su yaklaşık eşittir. <i>(Örnek veri.)</i></p>'),
    ayir('Hangisi difüzyon, hangisi ozmoz örneği?', { 'Difüzyon': ['Parfüm kokusunun odaya yayılması', 'Diyalizde ürenin kandan sıvıya geçmesi', 'Mürekkebin durgun suda dağılması'], 'Ozmoz': ['Tuzlanan soğanın su bırakması', 'Kuru üzümün suda şişmesi', 'Pörsüyen marulun suda dirilmesi'] }),
    ozet('Su, çözünmüş maddesi çok olan tarafa geçer.', 'Kütle artıyorsa su girmiş, azalıyorsa çıkmıştır.', 'Kurulamadan tartarsan yüzeydeki suyu da ölçersin.')
  ],
  test: [
    ['Kuru üzüm saf suda şişiyor. Neden?', 'Su, üzümün içine ozmozla girdiği için', 'Şeker, üzümün içine difüzyonla girdiği için', 'Üzüm suda yeni hücre ürettiği için', 'Su, üzümden dışarı ozmozla çıktığı için', 'Üzümün içinde çözünmüş madde çoktur.', 'Dışarıda saf su var, girecek şeker yok.~Kuru üzümde hücre çoğalması olmaz.~Su çıksaydı üzüm daha da büzülürdü.', 'k', 1],
    ['Patates deneyinde bağımlı değişken hangisidir?', 'Kütle değişimi', 'Tuz derişimi', 'Bekletme süresi', 'Parçaların boyu', 'Ölçülen sonuç odur.', 'Tuz derişimini araştırmacı değiştirir, bağımsızdır.~Süre sabit tutulur.~Parça boyu sabit tutulur.', 'r', 1],
    ['Kütlesi 8,0 g olan parça tuzlu suda 6,8 g oluyor. Hangisi doğrudur?', 'Parça 1,2 g su kaybetmiştir', 'Parça 1,2 g su almıştır', 'Parça 6,8 g su kaybetmiştir', 'Parçaya 1,2 g tuz girmiştir', '8,0 − 6,8 = 1,2 g azalma var, su dışarı çıkmış.', 'Kütle azalmış, artmamış.~6,8 g kalan kütledir.~Tuz girseydi kütle artardı; burada azalma var.', 'oiy', 1],
    ['Bir öğrenci parçaları kurulamadan tartıyor. Sonuç nasıl etkilenir?', 'Yüzeydeki su da ölçüme katılır', 'Ozmoz tamamen durur', 'Patatesin hücreleri çoğalır', 'Tuz derişimi iki katına çıkar', 'Kütle olduğundan büyük okunur.', 'Kurulamamak ozmozu durdurmaz.~Hücre çoğalması yarım saatte bu yolla olmaz.~Derişimi tartma işi değiştirmez.', 'r', 1],
    ['Çok gübrelenen bir saksı bitkisi, toprağı ıslak olduğu hâlde soluyor. En uygun açıklama hangisidir?', 'Toprak suyunda çözünmüş madde artmış, kökten su çıkmış', 'Gübre topraktaki bütün suyu buharlaştırmış', 'Kök hücreleri daha çok su alıp şişmiş ve patlamış', 'Yapraklar gübreyi görünce suyu geri çevirmiş', 'Dışarısı daha derişik olunca kök su alamaz, su kaybedebilir.', 'Soru toprağın ıslak olduğunu söylüyor.~Şişen hücre bitkiyi diri tutar, soldurmaz.~Bitki böyle bir karar vermez, geçiş derişime bağlıdır.', 'kok', 2]
  ],
  ek: [
    { s: 'İlk kütlesi 12,0 g olan patates parçası saf suda 13,8 g oluyor. Kütle yüzde kaç artmıştır?', c: [['artış (%)', 15]], x: 'Artış 1,8 g. 1,8 ÷ 12,0 = 0,15 = %15.', y: [[1.8, 'Bu artışın gram değeri. Yüzde için ilk kütleye böl.'], [115, 'Son kütlenin ilk kütleye oranını yazdın, artış soruluyor.'], [13, 'Son kütleye böldün. Yüzde değişimde ilk kütle esas alınır.']] },
    ['Diyalizde kan hücreleri zardan geçmez, üre geçer. Bunun nedeni hangisidir?', 'Zarın yalnız küçük tanecikleri geçirmesi', 'Kan hücrelerinin üreden daha küçük olması', 'Ürenin ATP harcayarak taşınması', 'Kan hücrelerinin suda çözünmesi', 'Zar yarı geçirgendir, üre küçük bir moleküldür.', 'Hücre, molekülden çok daha büyüktür.~Difüzyon enerji harcanmadan gerçekleşir.~Kan hücreleri suda çözünmez.', 'k']
  ],
  acik: [
    ['<p>Bir grup, aynı patatesten kesilmiş 10,0 g\'lık parçaları şekerli sularda 30 dakika bekletiyor (örnek veri).</p>' + CIZ.sutun([['%0', 11.5], ['%5', 10.4], ['%10', 9.4], ['%20', 8.1]], 'son kütle (g)', 'Yüzde 0: 11,5; yüzde 5: 10,4; yüzde 10: 9,4; yüzde 20: 8,1 gram') + '<p>a) Hangi derişimlerde parçaya su girmiştir?</p><p>b) Patates hücrelerinin içiyle dengede olan derişim hangi aralıktadır? Dayanağınızı yazınız.</p><p>c) Deneyin güvenilirliğini artıracak iki önlem yazınız.</p>',
      '<p>a) <b>%0 ve %5</b>: son kütle 10,0 g\'dan büyük.</p><p>b) <b>%5 ile %10 arasında.</b> %5\'te kütle artmış, %10\'da azalmış; değişimin sıfır olduğu yer ikisinin arasındadır.</p><p>c) Her derişimde <b>birden çok parça</b> kullanıp ortalama almak. Tartmadan önce <b>kurulamak</b>. (Sıcaklığı ve süreyi sabit tutmak da yazılabilir.)</p>',
      [[3, '%0 ve %5 yazdım'], [4, '%5 ile %10 arasını kütle değişimine dayandırdım'], [3, 'İki geçerli önlem yazdım']]]
  ]
});

B2('biy', { kod: '9.2.4', konu: 'Canlıların sınıflandırılması ve ikili adlandırma', hafta: 30, ad: 'Aynı kuş, dört ad', merak: 'Her köyde adı değişen bir çiçeği bilim insanları nasıl karıştırmıyor?',
  gorev: 'Yolda gördüğün dört canlıyı ölçüte göre grupla ve bilimsel adlarını doğru yaz.',
  sahne: 'P: Köpeğe bir ad koymadık ama bilimsel adı hazır: Canis familiaris. Çağırınca gelmiyor.',
  etiket: [['G', "İkili adlandırmayı bugünkü biçimiyle Carl Linnaeus 18. yüzyılda yerleştirdi.", "Bitkiler için 1753 tarihli Species Plantarum, hayvanlar için 1758 tarihli Systema Naturae'nin 10. baskısı başlangıç kabul edilir."]],
  adim: [
    sohbet('R: şu kuşa bizde "karga" derler, bakkal "kuzgun" dedi', 'V: ikisi aynı mı', 'P: değil. kuzgun, kargagillerden ayrı bir tür. ortak ad karıştırıyor', 'U: Bilimsel ada bak, tartışma biter.'),
    kart('Nitelik seç, sonra ayır', '<p>Sınıflandırma üç adımdır: niteliği <b>belirle</b>, canlıları <b>ayır</b>, gruba <b>ad ver</b>.</p><p>Yaşam alanı ya da renk tek başına iyi bir ölçüt olmayabilir. Yarasa uçar ama memelidir; yunus denizde yaşar ama memelidir.</p><p>Modern sınıflandırma akrabalığa bakar: vücut yapısı, gelişim, protein ve <b>DNA benzerliği</b> birlikte kullanılır.</p>'),
    sirala('Kategoriler, en genişten en dara', ['Üst âlem (domain)', 'Âlem', 'Şube', 'Sınıf', 'Takım', 'Familya', 'Cins', 'Tür']),
    kart('Aşağı indikçe', '<p>Âlemden türe doğru:</p><p>Birey sayısı ve çeşitlilik <b>azalır</b>.<br>Ortak özellik ve akrabalık <b>artar</b>.</p><p><b>Tür:</b> doğal ortamda çiftleşip <b>verimli</b> döller verebilen bireyler topluluğu. At ile eşeğin yavrusu katır genellikle kısırdır, bu yüzden at ile eşek ayrı türdür. (Bu tanım eşeysiz üreyen canlılara uygulanamaz.)</p>'),
    kart('İkili adlandırma', '<p class="f"><i>Panthera leo</i></p><p>İlk sözcük <b>cins</b> adıdır, büyük harfle başlar. İkinci sözcük <b>tanımlayıcı</b> addır, küçük harfle başlar. <b>Tür adı ikisinin birlikte yazılmış hâlidir.</b> Eğik yazılır, elle yazarken altı çizilir.</p><p><i>Panthera leo</i> (aslan) ile <i>Panthera tigris</i> (kaplan) aynı cinstendir. O hâlde familyaları da, takımları da aynıdır.</p>'),
    tahmin('<i>Mentha pulegium</i> ile <i>Mentha piperita</i>. Kesinlikle ortak olan hangisi?', 'Cinsleri', 'Türleri', 'Tanımlayıcı adları', 'İkisinin de cins adı Mentha (nane). Tanımlayıcı adları ve türleri farklı.'),
    ayir('Doğru yazılmış mı?', { 'Doğru': ['<i>Homo sapiens</i>', '<i>Felis catus</i>', '<i>Olea europaea</i>'], 'Yanlış': ['<i>homo Sapiens</i>', '<i>Felis Catus</i>', '<i>olea europaea</i>'] }),
    ozet('Cins adı büyük, tanımlayıcı ad küçük harfle.', 'Türe doğru birey sayısı azalır, benzerlik artar.', 'Aynı cinsteyseler daha üst kategorileri de aynıdır.')
  ],
  test: [
    ['Hangisi bilimsel ad yazım kuralına uygundur?', '<i>Canis lupus</i>', '<i>canis lupus</i>', '<i>Canis Lupus</i>', '<i>canis Lupus</i>', 'Cins büyük, tanımlayıcı ad küçük harfle başlar.', 'Cins adı büyük harfle başlamalı.~Tanımlayıcı ad küçük harfle başlar.~İkisi de ters yazılmış.', 'k', 1],
    ['Âlemden türe doğru gidildikçe hangisi artar?', 'Bireyler arasındaki ortak özellik', 'Gruptaki toplam birey sayısı', 'Gruptaki canlı çeşitliliği', 'Gruba giren tür sayısı', 'Grup daraldıkça benzerlik artar.', 'Birey sayısı azalır.~Çeşitlilik azalır.~Tür basamağında tek tür kalır.', 'k', 1],
    ['İki canlının takımı aynıysa hangisi de kesinlikle aynıdır?', 'Sınıfı', 'Familyası', 'Cinsi', 'Türü', 'Üst basamaklar da ortaktır: sınıf, şube, âlem.', 'Aynı takımda farklı familyalar olabilir.~Cins takımın altındadır, farklı olabilir.~Tür en dar basamaktır, farklı olabilir.', 'k', 1],
    ['Tür kavramı için hangisi doğrudur?', 'Bireyler verimli döl verebilir', 'Bireyler her zaman aynı renktedir', 'Bireyler hep aynı bölgede yaşar', 'Bireyler birbirine tıpatıp eştir', 'Verimli döl, kendisi de üreyebilen yavru demektir.', 'Aynı türde renk çeşitliliği olabilir.~Bir tür farklı bölgelerde yaşayabilir.~Aynı türün bireyleri arasında farklılık vardır.', 'k', 1],
    [CIZ.tablo(['Canlı', 'Bilimsel ad'], ['K', '<i>Salvia officinalis</i>'], ['L', '<i>Salvia tomentosa</i>'], ['M', '<i>Melissa officinalis</i>']) + 'Bu tabloya göre akrabalığı en yakın olması beklenen ikili hangisidir?', 'K ile L', 'K ile M', 'L ile M', 'Üçü eşit uzaklıkta', 'Cins adları aynı: Salvia.', 'Ortak olan yalnız tanımlayıcı ad; o akrabalık göstermez.~Ne cins ne tanımlayıcı adları ortak.~K ile L aynı cinste, M değil.', 'k', 2]
  ],
  ek: [
    ['Bir öğrenci dört canlıyı "uçanlar" ve "uçmayanlar" diye ayırıyor: serçe, yarasa, tavuk, kelebek. Bu ölçütün zayıf yanı hangisidir?', 'Akraba olmayanları aynı gruba koyması', 'Gözlenmesi olanaksız bir özellik olması', 'Hiçbir canlıyı ayıramıyor olması', 'Yalnız bitkilere uygulanabiliyor olması', 'Yarasa memeli, kelebek böcektir; serçe ile tavuk ise kuştur ama ayrı düşer.', 'Uçma kolayca gözlenir.~Canlıları iki gruba ayırıyor.~Örnekler hayvan.', 'r'],
    ['Yeni bulunan bir böceğin iki türden hangisine daha yakın olduğu araştırılıyor. En güçlü kanıt hangisidir?', 'DNA benzerliği', 'Aynı ağaçta yaşamaları', 'Renklerinin benzemesi', 'Aynı yılda bulunmaları', 'Genetik benzerlik akrabalığı doğrudan gösterir.', 'Farklı gruplardan canlılar aynı ağaçta yaşar.~Renk, akraba olmayanlarda da benzeyebilir.~Bulunma yılının akrabalıkla ilgisi yok.', 'k']
  ],
  acik: [
    ['<p>Dört canlının sınıflandırması verilmiştir.</p>' + CIZ.tablo(['', 'Takım', 'Familya', 'Bilimsel ad'], ['K', 'Carnivora', 'Felidae', '<i>Felis catus</i>'], ['L', 'Carnivora', 'Felidae', '<i>Panthera leo</i>'], ['M', 'Carnivora', 'Canidae', '<i>Canis lupus</i>'], ['N', 'Carnivora', 'Felidae', '<i>Panthera tigris</i>']) + '<p>a) Akrabalığı en yakın iki canlıyı yazıp nedenini belirtiniz.</p><p>b) K ile M\'nin ortak olduğu en dar kategori hangisidir?</p><p>c) Bilimsel ad kullanmanın iki yararını yazınız.</p>',
      '<p>a) <b>L ile N</b>. Cinsleri aynı: Panthera.</p><p>b) <b>Takım</b> (Carnivora). Familyaları farklıdır.</p><p>c) Dünyanın her yerinde <b>aynı ad</b> kullanılır, karışıklık olmaz. Ad, türün <b>cinsini</b> yani yakın akrabalarını da gösterir.</p>',
      [[4, 'L ile N yazıp ortak cinsi gösterdim'], [2, 'Takım yazdım'], [4, 'İki yarar yazdım (her biri 2 puan)']]]
  ]
});

B2('biy', { kod: '9.2.5', konu: 'Üç üst âlem: Bacteria, Archaea, Eukarya', hafta: 32, ad: 'Kaynar suda yaşayanlar', merak: 'İkisi de çekirdeksiz. O hâlde bakteri ile arkeyi neden ayırdılar?',
  gorev: 'Bilgi kartlarındaki ipuçlarına bakıp bir canlının hangi üst âleme ait olduğunu çıkar.',
  sahne: 'U: Kaplıca sıcakmış, içinde canlı varmış. Çayın içinde olmasın yeter.',
  etiket: [['G', "Üç üst âlem sistemini 1990'da Carl Woese ve arkadaşları önerdi.", 'Öneri, ribozom RNA dizilerinin karşılaştırılmasına dayanıyordu.'], ['G', 'Bütün arkeler aşırı koşullarda yaşamaz.', 'Denizde, toprakta ve insan bağırsağında yaşayan arkeler de vardır.']],
  adim: [
    sohbet('V: tabelada "bu renkleri mikroorganizmalar yapar" yazıyor. su 70 derece', 'R: 70 derecede canlı mı olur', 'P: bazı arkeler ve bakteriler için normal sıcaklık', 'U: Elinizi sokmayın. Size göre normal değil.'),
    kart('Üç dal', '<p><b>Bacteria:</b> prokaryot. Hücre duvarında <b>peptidoglikan</b> vardır.</p><p><b>Archaea:</b> prokaryot. Hücre duvarında peptidoglikan <b>yoktur</b>. Birçoğunda DNA, <b>histon</b> benzeri proteinlerle birliktedir.</p><p><b>Eukarya:</b> ökaryot. Çekirdeği ve zarlı organelleri vardır. DNA histonlarla paketlenir. Protistler, mantarlar, bitkiler ve hayvanlar buradadır.</p>'),
    kart('Ayırt eden tablo', CIZ.tablo(['', 'Bacteria', 'Archaea', 'Eukarya'], ['Çekirdek', 'yok', 'yok', 'var'], ['Zarlı organel', 'yok', 'yok', 'var'], ['Peptidoglikan', 'var', 'yok', 'yok'], ['Histon', 'yok', 'çoğunda var', 'var'], ['Ribozom', 'var', 'var', 'var'], ['Hücre sayısı', 'tek', 'tek', 'tek ya da çok'])),
    tahmin('Bir hücrede çekirdek yok, duvarında peptidoglikan da yok. Hangi üst âlem?', 'Archaea', 'Bacteria', 'Eukarya', 'Çekirdek olmaması Eukarya\'yı, peptidoglikan olmaması bakteriyi eler.'),
    kart('Akrabalık şaşırtıyor', '<p>Arkeler dışarıdan bakteriye benzer. Ama genetik bilgilerinin okunma biçimi birçok yönden <b>ökaryotlara daha yakındır</b>.</p><p>Bu yüzden "çekirdeksizler" diye tek gruba koymak akrabalığı doğru göstermez. Sınıflandırma yeni kanıtla değişebilir; bu onun zayıflığı değil, çalışma biçimidir.</p>'),
    ayir('Hangi üst âlem?', { 'Bacteria': ['Yoğurdu mayalayan mikroorganizmalar', 'Peptidoglikanlı duvarı olan hücre'], 'Archaea': ['Metan üreten çekirdeksiz canlılar', 'Çok tuzlu gölde yaşayan, duvarı peptidoglikansız prokaryot'], 'Eukarya': ['Şapkalı mantar', 'Amip', 'Kızılçam'] }),
    kart('İşimize yarar', '<p><b>Bakteri:</b> yoğurt, peynir, atıkların parçalanması; bazıları hastalık yapar.</p><p><b>Arke:</b> Metan üretenler biyogaz tesislerinde çalışır. Sıcağa dayanıklı enzimler laboratuvarda kullanılır.</p><p>Çoğu bakteri zararlı değildir. Bağırsağında yaşayanlar sindirime yardım eder.</p>'),
    ozet('Çekirdek varsa Eukarya.', 'Çekirdek yok, peptidoglikan var: Bacteria.', 'Çekirdek yok, peptidoglikan yok: Archaea.')
  ],
  test: [
    ['Üç üst âlemdeki canlıların hepsinde ortak olan hangisidir?', 'Ribozom', 'Çekirdek', 'Mitokondri', 'Peptidoglikan', 'Her canlı hücre protein üretir.', 'Bacteria ve Archaea çekirdeksizdir.~Zarlı organeller yalnız Eukarya\'dadır.~Yalnız Bacteria\'da bulunur.', 'k', 1],
    ['Bacteria ile Archaea\'yı ayıran özellik hangisidir?', 'Duvarda peptidoglikan bulunması', 'Hücrede çekirdek bulunması', 'Hücrede ribozom bulunması', 'Hücrede DNA bulunması', 'Bakterinin duvarında vardır, arkeninkinde yoktur.', 'İkisinde de çekirdek yok.~İkisinde de ribozom var.~İkisinde de DNA var.', 'k', 1],
    ['Hangisi Eukarya üst âlemine aittir?', 'Ekmek mayası', 'Metan üreten arke', 'Yoğurt bakterisi', 'Mavi-yeşil bakteri', 'Maya tek hücreli bir mantardır, çekirdeği vardır.', 'Arke çekirdeksizdir.~Yoğurt bakterisi çekirdeksizdir.~Bu canlı fotosentez yapar ama prokaryottur.', 'k', 1],
    ['"Bütün arkeler kaynar sularda yaşar." ifadesi için hangisi doğrudur?', 'Yanlış, ılıman ortamlarda yaşayanlar da vardır', 'Doğru, soğukta hiçbiri yaşayamaz', 'Doğru, bu onları bakteriden ayırır', 'Yanlış, arkeler yalnız insanda yaşar', 'Denizde, toprakta ve bağırsakta da arke bulunur.', 'Soğuk denizlerde yaşayan arkeler vardır.~Sıcak suda yaşayan bakteriler de vardır.~Pek çok farklı ortamda yaşarlar.', 'k', 1],
    [CIZ.tablo(['Hücre', 'Çekirdek', 'Peptidoglikan', 'Histon'], ['X', '−', '+', '−'], ['Y', '+', '−', '+'], ['Z', '−', '−', '+']) + 'X, Y ve Z sırasıyla hangi üst âlemlere aittir?', 'Bacteria, Eukarya, Archaea', 'Archaea, Eukarya, Bacteria', 'Bacteria, Archaea, Eukarya', 'Eukarya, Bacteria, Archaea', 'X: peptidoglikan var. Y: çekirdek var. Z: ikisi de yok, histon var.', 'X\'te peptidoglikan var, arke olamaz.~Y\'nin çekirdeği var, arke olamaz.~X çekirdeksiz, Eukarya olamaz.', 'y', 2]
  ],
  ek: [
    ['Bir araştırmacı 80 °C\'deki kaynaktan tek hücreli, çekirdeksiz bir canlı alıyor ve "Kesin arkedir" diyor. Bu çıkarım neden zayıftır?', 'Sıcakta yaşayan bakteriler de vardır', 'Sıcakta hiçbir canlı yaşayamaz', 'Arkelerin çekirdeği vardır', 'Tek hücreli canlılar sınıflandırılamaz', 'Yaşam alanı yetmez; hücre duvarı ya da genetik kanıt gerekir.', 'Bu sıcaklıkta yaşayan canlılar bilinir.~Arkeler çekirdeksizdir.~Tek hücreliler de sınıflandırılır.', 'k'],
    ['Peptidoglikan yapımını engelleyen bir antibiyotik insan hücresine neden bu yolla zarar vermez?', 'İnsan hücresinde peptidoglikan yoktur', 'İnsan hücresinde ribozom yoktur', 'İnsan hücresi bölünemez', 'İnsan hücresinin zarı yoktur', 'Hedef yalnız bakteride bulunur.', 'İnsan hücresinde ribozom vardır.~Birçok insan hücresi bölünür.~Her hücrenin zarı vardır.', 'k']
  ],
  acik: [
    ['<p>Üç hücrenin bilgi kartı:</p>' + CIZ.tablo(['', 'K', 'L', 'M'], ['Zarlı organel', 'yok', 'var', 'yok'], ['Peptidoglikan', 'yok', 'yok', 'var'], ['Yaşadığı yer', 'tuz gölü', 'orman toprağı', 'bağırsak']) + '<p>a) Her hücrenin üst âlemini yazınız.</p><p>b) K ile M\'yi ayırırken hangi bilgiyi kullandığınızı açıklayınız.</p><p>c) "Yaşadığı yer" satırı tek başına neden yeterli değildir?</p>',
      '<p>a) K: <b>Archaea</b>, L: <b>Eukarya</b>, M: <b>Bacteria</b></p><p>b) İkisi de prokaryottur. Ayıran bilgi <b>peptidoglikandır</b>: M\'de var, K\'de yok.</p><p>c) Farklı üst âlemlerden canlılar <b>aynı ortamda</b> yaşayabilir. Örneğin tuz gölünde bakteri de, arke de, ökaryot da bulunabilir.</p>',
      [[6, 'Üç hücreyi doğru yazdım (her biri 2 puan)'], [2, 'Peptidoglikan ölçütünü yazdım'], [2, 'Aynı ortamda farklı grupların yaşayabildiğini yazdım']]]
  ]
});

B2('biy', { kod: '9.2.5 âlemler', konu: 'Eukarya: protistler, mantarlar, bitkiler, hayvanlar', hafta: 33, ad: 'Mantar bitki değildir', merak: 'Yerinden kıpırdamıyor, topraktan çıkıyor. Mantar neden bitki sayılmıyor?',
  gorev: 'Ormanda bulunan dört canlıyı beslenme ve hücre yapısına bakarak doğru âleme yerleştir.',
  sahne: 'U: Tanımadığın mantarı toplamak yok. Bitki sanan da yanılır, zehirsiz sanan da.',
  etiket: [['G', 'Mantarların hücre duvarında bitkilerdeki gibi selüloz değil, kitin bulunur.', 'Kitin, böceklerin dış iskeletinde de bulunan bir polisakkarittir.']],
  adim: [
    sohbet('R: mantarı bitki diye yazdım, hoca çizdi', 'V: topraktan çıkıyor işte', 'P: fotosentez yapmıyor. besini hazır alıyor', 'V: hayvan mı yani', 'P: o da değil. kendi âlemi var'),
    kart('Dört âlem', CIZ.tablo(['', 'Protist', 'Mantar', 'Bitki', 'Hayvan'], ['Hücre', 'çoğu tek', 'çoğu çok', 'çok', 'çok'], ['Hücre duvarı', 'bazılarında', 'kitin', 'selüloz', 'yok'], ['Beslenme', 'ikisi de olur', 'heterotrof', 'ototrof', 'heterotrof']) + '<p><b>Ototrof:</b> besinini kendi üretir. <b>Heterotrof:</b> besinini hazır alır. Tabloda genel durum yazılıdır, istisnalar vardır.</p>'),
    kart('Protist ve mantar', '<p><b>Protistler:</b> amip, terliksi hayvan, öglena, algler. Öglena ışıkta fotosentez yapar, karanlıkta hazır besin alabilir.</p><p><b>Mantarlar:</b> maya, küf, şapkalı mantar. Enzimlerini dışarı salar, besini vücut <b>dışında</b> parçalayıp emerler. Birçoğu ölü maddeyi parçalar ve maddeleri toprağa geri kazandırır.</p>'),
    tahmin('Bir canlı çok hücreli, hücre duvarında kitin var, klorofili yok. Hangi âlem?', 'Mantarlar', 'Bitkiler', 'Hayvanlar', 'Klorofil yok: fotosentez yapmaz. Hücre duvarı var: hayvan değil. Kitin mantarın ipucudur.'),
    kart('Bitki ve hayvan', '<p><b>Bitkiler:</b> fotosentez yapar, oksijen ve besin üretir. Karasal besin zincirlerinin çoğu onlarla başlar.</p><p><b>Hayvanlar:</b> besini genellikle vücut <b>içinde</b> sindirir, hücre duvarı yoktur. Çoğu yer değiştirir. Omurgalılar beş sınıfta incelenir: balıklar, iki yaşamlılar, sürüngenler, kuşlar, memeliler.</p>'),
    esle('İpucundan âleme', [['Kitinli hücre duvarı, hazır besin', 'Mantarlar'], ['Selülozlu duvar, fotosentez', 'Bitkiler'], ['Hücre duvarı yok, çok hücreli', 'Hayvanlar'], ['Tek hücreli, çekirdekli, suda yaşar', 'Protistler']]),
    ayir('Omurgalı sınıfı', { 'Memeli': ['Yunus', 'Yarasa'], 'Sürüngen': ['Kaplumbağa', 'Kertenkele'], 'İki yaşamlı': ['Kurbağa', 'Semender'], 'Kuş': ['Penguen', 'Tavuk'] }),
    ozet('Mantar: kitinli duvar, heterotrof, dışarıda sindirim.', 'Bitki: selülozlu duvar, ototrof. Hayvan: duvarsız, heterotrof.', 'Yunus ve yarasa memelidir.')
  ],
  test: [
    ['Mantarları bitkilerden ayıran özellik hangisidir?', 'Besinlerini hazır almaları', 'Hücrelerinde çekirdek bulunması', 'Hücre duvarlarının olması', 'Ökaryot hücreli olmaları', 'Mantarlarda klorofil yoktur, fotosentez yapmazlar.', 'Bitki hücresinde de çekirdek var.~İkisinde de duvar var; mantarınki kitin, bitkininki selüloz.~İkisi de Eukarya\'dadır.', 'k', 1],
    ['Yarasanın memeli sayılmasının nedeni hangisidir?', 'Yavrusunu sütle beslemesi', 'Geceleri avlanması', 'Kanatlarıyla uçabilmesi', 'Mağarada yaşaması', 'Süt bezi memelilerin ayırt edici özelliğidir.', 'Baykuş da gece avlanır, kuştur.~Uçan kuşlar ve böcekler de vardır.~Yaşam alanı sınıfı belirlemez.', 'k', 1],
    ['Hangisi hem ototrof hem heterotrof beslenebilen bir canlıdır?', 'Öglena', 'Ekmek mayası', 'Kızılçam', 'Kertenkele', 'Işıkta fotosentez yapar, ışık yokken hazır besin alabilir.', 'Maya yalnız hazır besin alır.~Kızılçam fotosentez yapar.~Kertenkele yalnız hazır besinle beslenir.', 'k', 1],
    ['Bir ormandaki bütün mantarlar yok olsaydı ilk beklenen sonuçlardan biri hangisi olurdu?', 'Ölü yaprak ve dalların daha çok birikmesi', 'Ağaçların hemen fotosentezi bırakması', 'Topraktaki suyun tamamen yok olması', 'Hayvanların kendi besinini üretmesi', 'Mantarlar ölü maddenin başlıca ayrıştırıcılarındandır.', 'Fotosentez mantara bağlı bir olay değildir.~Suyun yok olması için bir neden yok.~Hayvanlar heterotroftur.', 'y', 2],
    ['Hangi eşleştirme yanlıştır?', 'Penguen: memeli', 'Yunus: memeli', 'Kurbağa: iki yaşamlı', 'Kaplumbağa: sürüngen', 'Penguen uçamaz ama tüylüdür ve yumurtlar, kuştur.', 'Yunus yavrusunu sütle besler, eşleştirme doğru.~Yaşamının bir bölümü suda geçer, eşleştirme doğru.~Kaplumbağa pullu ve kabuklu bir sürüngendir, doğru.', 'k', 1]
  ],
  ek: [
    ['Bir öğrencinin notu: "X yerinden oynamıyor, çok hücreli, ışıksız bodrumda büyüyor ve tahtayı çürütüyor." X hangi âlemdendir?', 'Mantarlar', 'Bitkiler', 'Protistler', 'Hayvanlar', 'Işıksız büyüyor ve ölü maddeyi parçalıyor.', 'Bitki uzun süre ışıksız büyüyemez.~Protistlerin çoğu tek hücreli ve suculdur.~Hayvanlar tahtayı çürüterek yerinde büyümez.', 'y'],
    ['Aynı gölden alınan dört örnekte ölçülenler: ' + CIZ.tablo(['Örnek', 'Hücre', 'Çekirdek', 'Fotosentez'], ['1', 'tek', 'var', 'var'], ['2', 'tek', 'yok', 'var'], ['3', 'çok', 'var', 'yok'], ['4', 'çok', 'var', 'var']) + 'Hangisi kesin olarak Eukarya dışındadır?', '2', '1', '3', '4', 'Çekirdeksizdir; fotosentez yapan bir bakteri olabilir.', '1 çekirdekli, bir alg olabilir.~3 çekirdekli ve çok hücreli.~4 çekirdekli, su bitkisi olabilir.', 'y']
  ],
  acik: [
    ['<p>Bir gruba dört kart veriliyor: <b>küf</b>, <b>eğrelti otu</b>, <b>amip</b>, <b>semender</b>.</p><p>a) Her canlının âlemini yazınız.</p><p>b) Küf ile eğrelti otunu ayıran iki özelliği yazınız.</p><p>c) Semenderin hangi omurgalı sınıfında olduğunu yazıp bir gerekçe veriniz.</p>',
      '<p>a) Küf: <b>mantarlar</b>, eğrelti otu: <b>bitkiler</b>, amip: <b>protistler</b>, semender: <b>hayvanlar</b></p><p>b) Küfün hücre duvarında <b>kitin</b>, eğreltininkinde <b>selüloz</b> vardır. Küf besini <b>hazır alır</b>, eğrelti <b>fotosentez</b> yapar.</p><p>c) <b>İki yaşamlı</b>. Derisi nemli ve pulsuzdur, larvası genellikle suda gelişir.</p>',
      [[4, 'Dört canlının âlemini doğru yazdım'], [4, 'İki ayırt edici özellik yazdım'], [2, 'İki yaşamlı yazıp gerekçe verdim']]]
  ]
});

B2('biy', { kod: '9.2.6', konu: "Biyoçeşitlilik ve Türkiye'nin canlıları", hafta: 35, ad: 'Yalnız burada yaşıyor', merak: 'Van Gölü\'nün suyu sodalı. İnci kefali orada yaşamayı nasıl başarmış?',
  gorev: 'Türkiye\'nin zengin biyoçeşitliliğini üç unsurla açıkla ve veriye dayalı bir yorum yaz.',
  sahne: 'P: Harita bitti, notlar kaldı: üç bölge, iki yüz fotoğraf, bir köpek.',
  etiket: [['G', "İnci kefali yalnız Van Gölü havzasında doğal olarak yaşar.", 'Bilimsel adı Alburnus tarichi. Üremek için ilkbaharda göle dökülen tatlı su akarsularına çıkar.'], ['G', "Türkiye'de doğal yetişen bitkilerin yaklaşık üçte biri endemiktir.", 'Bitki takson sayısı 11-12 bin, endemik takson sayısı 3500 dolayında verilir; sayım yöntemine göre değişir.']],
  adim: [
    sohbet('P: bu çiçek yalnız bu dağda varmış', 'R: dünyada başka yerde yok mu', 'P: yok. endemik deniyor', 'V: o zaman basmayalım', 'U: Sahne için çimene araba sokmak da yok.'),
    kart('Üç unsur', '<p><b>Genetik çeşitlilik:</b> Bir türün bireyleri arasındaki kalıtsal farklar. <i>Farklı buğday çeşitleri.</i></p><p><b>Tür çeşitliliği:</b> Bir bölgedeki tür sayısı ve bireylerin türlere dağılımı.</p><p><b>Ekosistem çeşitliliği:</b> Orman, bozkır, göl, kıyı, dağ gibi farklı yaşam ortamları.</p>'),
    kart('Türkiye neden zengin?', '<p>Üç kıtanın yakınlaştığı yerde bulunur. Kısa mesafede yükselti ve iklim değişir. Buzul çağlarında birçok türe <b>sığınak</b> olmuştur.</p><p>Üç bitki coğrafyası bölgesi burada buluşur: <b>Avrupa-Sibirya</b> (Karadeniz), <b>Akdeniz</b>, <b>İran-Turan</b> (İç ve Doğu Anadolu).</p><p>Dünyadaki 36 biyoçeşitlilik sıcak noktasından üçü ülkemize uzanır.</p>'),
    tahmin('İki tarlada da 1000 bitki var. Birincide tek buğday çeşidi, ikincide altı yerel çeşit. Yeni bir hastalıkta hangisi daha dayanıklı olabilir?', 'İkinci tarla', 'Birinci tarla', 'İkisi aynı', 'Genetik çeşitlilik artınca bazı bitkilerin dirençli olma olasılığı artar. Tek çeşitte hepsi aynı anda etkilenebilir.'),
    ayir('Hangi unsur?', { 'Genetik çeşitlilik': ['Aynı arı türünde soğuğa dayanıklı ve dayanıksız bireyler', 'Yerel elma çeşitleri'], 'Tür çeşitliliği': ['Bir gölde 210 kuş türü görülmesi', 'Bir çayırda 60 farklı bitki türü'], 'Ekosistem çeşitliliği': ['Aynı ilde kumul, orman ve göl bulunması', 'Bozkır ile dağ çayırının yan yana olması'] }),
    kart('Endemik olmak', '<p><b>Endemik tür:</b> doğal olarak yalnız belirli bir bölgede yaşayan tür. İnci kefali (Van Gölü havzası), Toros kurbağası (Bolkar Dağları), Ankara çiğdemi örnektir.</p><p>Yayılış alanı dar olduğundan yaşam alanı bozulursa <b>dünyada tamamen</b> yok olabilir. Endemik olmak ile sayısı az olmak aynı şey değildir.</p>'),
    kart('Tehdit ve koruma', '<p><b>Tehdit:</b> yaşam alanının bozulması, kirlilik, aşırı avlanma, istilacı türler, iklim değişikliği.</p><p><b>Yerinde koruma:</b> millî park, tabiatı koruma alanı.<br><b>Yeri dışında koruma:</b> gen bankası, botanik bahçesi.</p><p>Veri için güvenilir kaynak: Nuh\'un Gemisi Ulusal Biyolojik Çeşitlilik Veritabanı. Bir gözlem yazarken tarih, yer ve tür kaydedilir.</p>'),
    ozet('Genetik, tür ve ekosistem çeşitliliği.', 'Endemik: yalnız o bölgede yaşayan.', 'Üç bitki coğrafyası bölgesi Türkiye\'de buluşur.')
  ],
  test: [
    ['Bir ilde orman, sulak alan ve bozkırın bir arada bulunması hangi unsurdur?', 'Ekosistem çeşitliliği', 'Genetik çeşitlilik', 'Tür çeşitliliği', 'Endemizm', 'Farklı yaşam ortamlarından söz ediliyor.', 'Genetik çeşitlilik aynı türün bireyleri arasındadır.~Tür sayısından söz edilmiyor.~Endemizm bir türün yalnız bir bölgede yaşamasıdır.', 'k', 1],
    ['Endemik bir tür için hangisi kesinlikle doğrudur?', 'Doğal yayılışı bir bölgeyle sınırlıdır', 'Birey sayısı her zaman çok azdır', 'Yalnız yüksek dağlarda yaşar', 'Koruma altına alınması yasaktır', 'Tanım yayılış alanına dayanır.', 'Dar alanda çok sayıda birey olabilir.~Gölde ya da ovada da endemik tür vardır.~Tersine, korunması önceliklidir.', 'k', 1],
    ['Türkiye\'nin biyoçeşitliliğinin yüksek olmasında hangisinin payı <b>yoktur</b>?', 'Tek tip iklimin görülmesi', 'Yükseltinin kısa mesafede değişmesi', 'Üç bitki coğrafyası bölgesinin buluşması', 'Kıtalar arasında geçiş yeri olması', 'Türkiye\'de iklim çeşitlidir; tek tip iklim çeşitliliği azaltırdı.', 'Yükselti farkı farklı ortamlar oluşturur.~Avrupa-Sibirya, Akdeniz ve İran-Turan burada buluşur.~Geçiş yeri olması farklı türleri bir araya getirir.', 'k', 1],
    [CIZ.tablo(['Alan', 'Tür sayısı', 'Endemik tür'], ['K', '300', '15'], ['L', '120', '48'], ['M', '200', '20']) + 'Endemik türlerin oranı en yüksek olan alan hangisidir?', 'L, %40', 'K, %5', 'M, %10', 'K, %15', '48 ÷ 120 = 0,40.', 'K\'de tür sayısı çok ama endemik oranı düşük.~20 ÷ 200 = %10, L\'den küçük.~15 bir sayı, oran değil: 15 ÷ 300 = %5.', 'yoi', 2],
    ['Gen bankasında yerel buğday tohumu saklamak hangi unsuru doğrudan korur?', 'Genetik çeşitliliği', 'Ekosistem çeşitliliğini', 'Bölgenin iklimini', 'Sulak alanları', 'Aynı türün farklı çeşitlerinin kalıtsal bilgisi korunur.', 'Tohum saklamak yaşam ortamını korumaz.~İklim tohumla korunmaz.~Sulak alanla doğrudan ilgisi yok.', 'k', 1]
  ],
  ek: [
    ['İnci kefali nisan-temmuz arasında göle dökülen akarsulara çıkıp ürer. Bu dönemde avlanma yasağının temel amacı nedir?', 'Üremeden önce avlanmasını engellemek', 'Göldeki sodanın azalmasını sağlamak', 'Balığın başka göllere göçünü sağlamak', 'Akarsuların debisini artırmak', 'Üreme döneminde avlanan balık döl bırakamaz.', 'Avlanmanın suyun sodasıyla ilgisi yok.~Balık yalnız bu havzada yaşar.~Avlanma debiyi değiştirmez.', 'k'],
    ['Bir baraj yapılacak vadide yalnız o vadide yaşayan bir bitki türü bulunuyor. En önemli bilimsel uyarı hangisidir?', 'Tür dünyada tamamen yok olabilir', 'Türün rengi zamanla değişebilir', 'Vadideki bütün türler endemik olur', 'Barajda tuzlu su birikebilir', 'Başka yerde yaşamadığından kaybı geri alınamaz.', 'Renk değişmesi asıl tehlike değildir.~Bir türün endemik olması ötekileri endemik yapmaz.~Bu, bitkinin yok olma tehlikesini anlatmaz.', 'y']
  ],
  acik: [
    ['<p>İki çayırda yapılan sayım (örnek veri):</p>' + CIZ.tablo(['Tür', 'K çayırı', 'L çayırı'], ['Çiğdem', '96', '26'], ['Kekik', '2', '24'], ['Gelincik', '1', '25'], ['Papatya', '1', '25']) + '<p>a) Çayırlardaki tür ve birey sayılarını karşılaştırınız.</p><p>b) Hangi çayırın tür çeşitliliği daha yüksek sayılır? Nedenini yazınız.</p><p>c) Biyoçeşitliliği korumak için bir yerinde, bir de yeri dışında koruma örneği yazınız.</p>',
      '<p>a) İkisinde de <b>4 tür</b> ve <b>100 birey</b> vardır.</p><p>b) <b>L</b>. Bireyler türlere dengeli dağılmıştır. K\'de bireylerin neredeyse hepsi tek türdendir.</p><p>c) Yerinde: <b>millî park</b> ya da tabiatı koruma alanı. Yeri dışında: <b>gen bankası</b> ya da botanik bahçesi.</p>',
      [[2, 'Tür ve birey sayılarını eşit buldum'], [4, 'L yazıp dağılımla açıkladım'], [4, 'İki koruma örneğini doğru yazdım']]]
  ]
});
