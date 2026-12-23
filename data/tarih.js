ders('tar', 'Tarih', '#8a4b1f', 'Kanıt, ilk şehirler, ilk kanunlar');

B('tar', 1, '3700 yıllık kötü yorum', 'Dünyanın en eski müşteri şikâyeti neyle ilgiliydi?', [
  sohbet('P: Ea-nasir diye bir bakır tüccarı var. MÖ 1750 civarı', 'V: ee', 'P: müşterisi Nanni kil tablete yazmış: "bana kötü bakır yolladın, elçimi de aşağıladın"', 'R: 1 yıldız', 'P: tablet şu an British Museum\'da. 3700 yıl sonra hâlâ şikâyeti okuyoruz'),
  kart('Tarih ne işe yarar?', '<p>Tarih, geçmişteki insan topluluklarının yaşadıklarını <b>yer ve zaman</b> göstererek, <b>neden-sonuç</b> ilişkisiyle, <b>kanıta</b> dayanarak inceler.</p><p><b>Bireye:</b> kimlik, eleştirel düşünme, empati.<br><b>Topluma:</b> ortak hafıza, birlikte yaşama bilinci, hatalardan ders.</p>'),
  kart('Olay ve olgu', '<p><b>Olay:</b> belli yerde, belli zamanda, bir kez. <i>İstanbul\'un fethi, 1453.</i></p><p><b>Olgu:</b> uzun sürede oluşan genel durum. <i>İstanbul\'un Türkleşmesi.</i></p><p>Konser olaydır, metal müziğin yayılması olgudur.</p>'),
  ayir('Olay mı olgu mu?', { 'Olay': ['Malazgirt Savaşı', 'Kavimler Göçü\'nün başlaması', 'TBMM\'nin açılışı'], 'Olgu': ['Anadolu\'nun Türkleşmesi', 'Şehirleşme', 'Yazının yaygınlaşması'] }),
  tahmin('Tarihte deney yapılabilir mi?', 'Hayır, olaylar tekrarlanamaz', 'Evet, savaş yeniden yapılır', null, 'Bu yüzden tarihçi kaynaklara dedektif gibi yaklaşır.'),
  kart('Değişim ve süreklilik', '<p>Ea-nasir\'in müşterisi tablete yazdı, sen uygulamaya yorum yazıyorsun: <b>araç değişti</b>. Kazıklanınca sinirlenmek: <b>süreklilik</b>.</p><p>Geçmişi bugünün değil, <b>kendi döneminin şartlarıyla</b> değerlendir.</p>'),
  ozet('Tarih: yer, zaman, kanıt, neden-sonuç.', 'Olay tek seferlik, olgu süreç.', 'Dönemin şartlarıyla düşün.')
], [
  ['Hangisi tarihsel bir olgudur?', 'Anadolu\'nun Türkleşmesi', 'Kadeş Savaşı', 'Cumhuriyet\'in ilanı', 'İstanbul\'un fethi', 'Uzun süreye yayılan bir süreçtir.'],
  ['Tarihî bir olay değerlendirilirken ne yapılmalıdır?', 'Dönemin koşulları dikkate alınmalı', 'Bugünün kurallarına göre yargılanmalı', 'Yalnız tek kaynağa bakılmalı', 'Kişisel duygu esas alınmalı', 'Aksi hâlde yanlış yorum çıkar.'],
  ['Tarih biliminin deney yapamamasının nedeni nedir?', 'Olayların tekrarlanamaması', 'Kaynak bulunmaması', 'Laboratuvarın pahalı olması', 'Konusunun insan olmaması', 'Her olay bir kez yaşanır.'],
  ['Tarih öğrenmenin topluma katkısı hangisidir?', 'Ortak hafıza ve birlik bilinci', 'Geleceği kesin biçimde bilebilmek', 'Geçmişi değiştirmek', 'Doğa olaylarını önlemek', 'Tarih kehanet değildir, bilinç kazandırır.'],
  ['Olayların zamana göre sıralanmasına ne denir?', 'Kronoloji', 'Arkeoloji', 'Paleografya', 'Coğrafya', 'Zaman bilimidir.']
]);

B('tar', 5, 'Sahte Hitler günlükleri', 'Bir dergi milyonlar ödedi, sonra kâğıda bakıldı…', [
  sohbet('P: 1983, Almanya. Stern dergisi Hitler\'in günlüklerini buldu!', 'V: vay', 'P: milyonlarca mark ödediler. sonra laboratuvar kâğıda baktı', 'R: ??', 'P: savaştan SONRA üretilmiş kâğıt. komple sahte', 'U: kaynağı kontrol etmeden paylaşmayın diye boşuna demiyorum'),
  kart('Tarihçinin yolu', '<p>MEB\'in sıraladığı adımlar:</p>'),
  sirala('Tarihsel bilgi nasıl üretilir?', ['Konu veya sorun belirleme', 'Kaynaklardan bilgi toplama', 'Kaynağı inceleme', 'Kaynağı sorgulama', 'Kaynağı yorumlama', 'Kanıta dayalı ürün oluşturma']),
  kart('Birinci elden mi?', '<p><b>Birinci el:</b> olayın döneminden kalan. Tablet, para, mektup, yazıt, ferman, fotoğraf.</p><p><b>İkinci el:</b> sonradan yazılan. Ders kitabı, belgesel, araştırma.</p><p>İkinci el kötü değildir ama dayandığı kanıta bakılır.</p>'),
  ayir('Hangi kaynak?', { 'Birinci el': ['Orhun Yazıtları', 'Hitit tableti', 'Dönemin sikkesi'], 'İkinci el': ['Tarih ders kitabı', '2020 yapımı belgesel', 'Ansiklopedi maddesi'] }),
  esle('Yardımcı bilimler', [['Kazı yapar', 'Arkeoloji'], ['Eski yazıları okur', 'Paleografya'], ['Paraları inceler', 'Nümizmatik'], ['Yazıtları inceler', 'Epigrafi'], ['Kültürleri inceler', 'Etnografya']]),
  tahmin('Yaşı 3000 yıl olan bir ahşabı nasıl tarihlendirirsin?', 'Karbon-14 yöntemiyle', 'Koklayarak', 'Paleografyayla', 'Canlı kalıntılarındaki karbon-14 zamanla azalır. Kalanı ölçersin.'),
  kart('Tarihin kötüye kullanımı', '<p><b>Çarpıtma, uydurma, görmezden gelme, algı oluşturma.</b> Bir belgenin yalnız işine gelen satırını paylaşmak da buna girer.</p>'),
  ozet('Önce sorun, sonra kaynak, sonra sorgu.', 'Dönemden kalan: birinci el.', 'Para nümizmatik, yazıt epigrafi.')
], [
  ['Hangisi birinci el kaynaktır?', 'Kadeş Antlaşması tableti', 'Tarih atlası', 'Tarihî dizi', 'Günümüz araştırma makalesi', 'Olayın döneminden kalmıştır.'],
  ['Eski paraları inceleyen bilim hangisidir?', 'Nümizmatik', 'Epigrafi', 'Paleografya', 'Kronoloji', 'Sikkeler hükümdar, ekonomi ve ticaret hakkında bilgi verir.'],
  ['Bir belgenin sahte olup olmadığı hangi aşamada anlaşılır?', 'Kaynağı sorgulama', 'Konu belirleme', 'Ürün oluşturma', 'Sunum', 'Kâğıt, mürekkep, dil ve içerik sorgulanır.'],
  ['Tarihçinin kendi tezine uymayan belgeyi saklaması nedir?', 'Tarihsel bilginin kötüye kullanımı', 'Yorumlama', 'Kronoloji', 'Kaynakların bir amaca göre toplanması', 'Görmezden gelme etik dışıdır.'],
  ['Taş üzerine yazılmış yazıtları inceleyen bilim hangisidir?', 'Epigrafi', 'Nümizmatik', 'Antropoloji', 'Coğrafya', 'Kitabe bilimi de denir.']
]);

B('tar', 8, 'Yapay zekâ yanmış kitabı okudu', '2000 yıldır açılamayan papirüs tomarında ne yazıyordu?', [
  sohbet('P: Vezüv patlayınca bir kütüphane kömür olmuş. açsan toz oluyor', 'V: o zaman bitti', 'P: 2023\'te bir öğrenci yapay zekâyla AÇMADAN okudu', 'R: ne yazıyormuş', 'P: ilk kelime: "mor"', 'R: Deep Purple'),
  kart('Dijital tarihin sözlüğü', '<p><b>Sayısallaştırma:</b> eski belgeyi tarayıp dijitale çevirmek.<br><b>Doğuştan dijital veri:</b> baştan dijital olan. Tweet, e-posta.<br><b>Büyük veri:</b> elle okunamayacak kadar çok veri.<br><b>Veri madenciliği:</b> o yığında örüntü aramak.</p>'),
  kart('Yakın okuma, uzak okuma', '<p><b>Yakın:</b> bir metni satır satır, derinlemesine.<br><b>Uzak:</b> binlerce metni bilgisayarla tarayıp genel eğilimi görmek.</p><p>Yakın okuma tek şarkıyı kulaklıkla dinlemek, uzak okuma dinleme istatistiğine bakmaktır.</p>'),
  ayir('Doğuştan dijital mi?', { 'Doğuştan dijital': ['E-posta', 'Sosyal medya paylaşımı', 'Dijital fotoğraf'], 'Sayısallaştırılmış': ['Taranmış ferman', 'Telefonla çekilmiş eski gazete', 'Arşivde taranan harita'] }),
  sirala('Dijital tarih araştırması', ['Amacı belirle', 'Veriyi topla', 'Veriyi temizle', 'Model oluştur', 'Veriyi analiz et', 'Görselleştir ve paylaş']),
  tahmin('Yapay zekâ bir tarih sorusuna kaynaksız cevap verdi. Ne yaparsın?', 'Kaynağını başka yerden doğrularım', 'Aynen yazarım', 'Paylaşırım', 'Yapay zekâ çok emin bir sesle yanlış söyleyebilir. Kanıt yoksa tarih de yok.'),
  kart('Artısı, eksisi', '<p><b>Artı:</b> hız, uzaktan erişim, iş birliği, belge yıpranmaz.<br><b>Eksi:</b> sahte görsel, telif ve gizlilik sorunları, veri kaybı, bağlamın kopması.</p>'),
  ozet('Taranmış belge ≠ doğuştan dijital.', 'Uzak okuma: çok metin, genel eğilim.', 'Dijital bilgi de doğrulanır.')
], [
  ['Binlerce gazeteyi yazılımla tarayıp kelime sıklığına bakmak nedir?', 'Uzak okuma', 'Yakın okuma', 'Sayısallaştırma', 'Arşivleme', 'Çok sayıda metnin genel eğilimi inceleniyor.'],
  ['Hangisi doğuştan dijital veridir?', 'E-posta', 'Taranmış mektup', 'Dijitale aktarılmış ferman', 'Fotoğrafı çekilmiş tablet', 'Baştan dijital üretilmiştir.'],
  ['Kâğıt belgenin taranıp bilgisayara aktarılmasına ne denir?', 'Sayısallaştırma', 'Veri madenciliği', 'Modelleme', 'Uzak okuma', 'Analog veri dijitale döner.'],
  ['Dijitalleşmenin tarihçiye olumsuz etkisi hangisi olabilir?', 'Sahte içeriğin kolay yayılması', 'Arşivlere uzaktan hızlı erişilmesi', 'İş birliği imkânı', 'Belgelerin korunması', 'Bu yüzden doğrulama daha önemli.'],
  ['Toplanan verideki tekrar ve hataları ayıklamak hangi aşamadır?', 'Veriyi temizleme', 'Görselleştirme', 'Amaç belirleme', 'Paylaşma', 'Kirli veriyle analiz yanlış çıkar.']
]);

B('tar', 11, 'Kapısı çatıda olan şehir', 'Komşuya gitmek için neden damdan iniyorlardı?', [
  sohbet('P: Çatalhöyük\'te sokak yok. evler dip dibe, giriş çatıdan merdivenle', 'V: kargo nasıl geliyor', 'R: parkur şehri', 'P: 9000 yıl önce, Konya. ölülerini de evin tabanına gömüyorlardı', 'V: tamam o kısım metal'),
  kart('Avcıdan çiftçiye', '<p>İnsan yüz binlerce yıl avladı, topladı, göçtü. Sonra yaklaşık 10-12 bin yıl önce tohum ekmeye başladı: <b>Tarım Devrimi</b>.</p><p>Tek yerde değil, farklı zamanlarda: <b>Mezopotamya</b> buğday, arpa · <b>Güneydoğu Asya</b> pirinç · <b>Orta Amerika</b> mısır.</p>'),
  sirala('Domino taşları', ['Tarım başlar', 'Yerleşik hayat', 'Artı ürün', 'İş bölümü ve ticaret', 'Şehirler', 'Yazı']),
  kart('Artı ürün her şeyi değiştirdi', '<p>İhtiyaçtan fazla buğday = <b>artı ürün</b>. Artık herkes çiftçi olmak zorunda değil: çömlekçi, asker, rahip, yönetici çıkar. Depo gerekir, depoyu koruyan gerekir, sayan gerekir…</p><p>Sayan kişi yazıyı doğurdu: <b>Sümerler</b>, MÖ 3200 civarı, çivi yazısı. İlk yazılar şiir değil, <b>depo listesi</b>.</p>'),
  tahmin('Göbeklitepe\'yi yapanlar kimdi?', 'Avcı-toplayıcılar', 'Sümerler', 'Romalılar', 'Tarım yerleşmeden önce ya da tam o eşikte, dev taşları diktiler. "Önce tarım, sonra tapınak" ezberini bozdu.'),
  ayir('Hangi hayat?', { 'Avcı-toplayıcı': ['Sürekli göç', 'Az eşya', 'Doğadakini tüketmek'], 'Üretici': ['Köy ve depo', 'Artı ürün', 'Mülkiyet'] }),
  ozet('Mezopotamya buğday, G.D. Asya pirinç, O. Amerika mısır.', 'Artı ürün → iş bölümü → şehir → yazı.', 'Tarih öncesi, yazıyla biter.')
], [
  ['Tarım Devrimi\'nin Orta Amerika\'daki temel ürünü hangisidir?', 'Mısır', 'Pirinç', 'Buğday', 'Arpa', 'Güneydoğu Asya\'da pirinç, Mezopotamya\'da buğday.'],
  ['Artı ürünün doğrudan sonucu hangisidir?', 'İş bölümü ve ticaretin gelişmesi', 'Toplulukların yeniden göçebe olması', 'Avcılığın başlaması', 'Ateşin bulunması', 'Herkesin tarımla uğraşmasına gerek kalmadı.'],
  ['Tarih öncesi dönem ile tarihî çağları ayıran gelişme nedir?', 'Yazının icadı', 'Tekerlek', 'Ateş', 'Tarım', 'Yazıyı Sümerler kullandı.'],
  ['İlk tarım toplumlarının nehir kıyılarına yerleşmesinin nedeni nedir?', 'Su ve verimli toprak', 'Yalnız balıkçılıkla geçinmek', 'Savunma duvarı yapmak', 'Altın bulmak', 'Fırat, Dicle, Nil, Ganj…'],
  ['Çatalhöyük hangi ilimizdedir?', 'Konya', 'Şanlıurfa', 'Çorum', 'Van', 'Göbeklitepe ise Şanlıurfa\'dadır.']
]);

B('tar', 13, 'İki taraf da "ben kazandım" dedi', 'Kadeş Savaşı\'nı kim kazandı? Kime sorduğuna bağlı.', [
  sohbet('P: Kadeş. Mısır ve Hitit. Ramses tapınak duvarlarına "EZDİM GEÇTİM" yazdırmış', 'V: kazanmış yani', 'P: Hitit kayıtları tam tersini söylüyor', 'R: maç sonu iki takım taraftarı', 'P: sonunda barış yaptılar. bilinen en eski yazılı antlaşmalardan'),
  kart('Kim nasıl yönetiyordu?', '<p><b>Sümer:</b> şehir devletleri (site). Kral aynı zamanda din işlerinin başı.<br><b>Akad:</b> Sargon şehirleri birleştirdi: ilk imparatorluk, düzenli ordu.<br><b>Mısır:</b> firavun, tanrı-kral sayılır.<br><b>Hitit:</b> kralın yanında soylular meclisi <b>Pankuş</b> ve söz sahibi kraliçe <b>Tavananna</b>.</p>'),
  kart('Roma ve Asya Hunları', '<p><b>Roma:</b> krallık → cumhuriyet → imparatorluk. <b>Senato</b> etkili. Ordunun çekirdeği <b>lejyon</b>.</p><p><b>Asya Hun:</b> hükümdar yetkisini Tanrı\'dan alır (<b>kut</b>), devlet işleri <b>kurultay</b>da görüşülür. Ordu <b>onlu sistem</b>: 10, 100, 1000, 10 000.</p>'),
  tahmin('Mete Han askerlerini ıslık çalan okla nasıl eğitti?', 'Oku nereye giderse hepsi oraya atacaktı', 'Müzik dersi verdi', 'Okları saklattı', 'Çin kaynaklarının anlattığına göre okunu önce kendi atına çevirdi, atmayanı affetmedi. Sonunda ok babası Teoman\'a döndü ve kimse tereddüt etmedi.'),
  esle('Kim, ne?', [['Pankuş', 'Hitit'], ['Firavun', 'Mısır'], ['Senato', 'Roma'], ['Kurultay', 'Asya Hun'], ['Ziggurat', 'Sümer']]),
  kart('Meşruiyet: neden sana itaat edeyim?', '<p>Hepsinde ortak: hükümdar gücünü <b>kutsal bir kaynağa</b> dayandırır. Mısır\'da kral tanrıdır. Hunlarda ise tanrı <b>değildir</b>, sadece yetkili kılınmıştır: başarısız olursa kutu gidebilir.</p>'),
  ozet('Akad: ilk imparatorluk.', 'Hitit: Pankuş ve Tavananna.', 'Hun: kut, kurultay, onlu sistem.')
], [
  ['Kralın yanında Pankuş meclisinin bulunduğu devlet hangisidir?', 'Hititler', 'Mısır', 'Akadlar', 'Asya Hunları', 'Soylular meclisidir, kralın gücünü sınırlayabilmiştir.'],
  ['Onlu sistemi kurarak orduyu düzenleyen hükümdar kimdir?', 'Mete Han', 'Sargon', 'Hammurabi', 'II. Ramses', 'Bugünkü orduların teşkilatına da ilham vermiştir.'],
  ['Tarihte bilinen ilk imparatorluğu kuran topluluk hangisidir?', 'Akadlar', 'Sümerler', 'Frigler', 'Lidyalılar', 'Kral Sargon döneminde.'],
  ['Eski Türklerde yönetme yetkisinin Tanrı tarafından verildiği inancına ne denir?', 'Kut', 'Töre', 'Kurultay', 'Ülüş', 'Hükümdar tanrı değildir, yetki verilmiştir.'],
  ['Mısır firavunlarını Hun hükümdarlarından ayıran özellik nedir?', 'Tanrı sayılmaları', 'Ordularının olması', 'Vergi toplamaları', 'Elçi göndermeleri', 'Hunlarda hükümdar insandır.']
]);

B('tar', 16, 'Göze göz: ilk kanunlar', 'Yaptığın ev çökerse ne olurdu? Hammurabi\'nin cevabı ürkütücü.', [
  sohbet('P: Hammurabi: yaptığın ev çöker, sahibi ölürse, ustayı öldürürler', 'V: müteahhitlere duyurulur', 'R: Hititler?', 'P: onlar daha çok "öde kurtul" kafasında. tazminat', 'U: ben Hititçiyim'),
  kart('Zaman çizgisi', '<p><b>Urkagina</b> (Sümer, MÖ 24. yy): bilinen en eski hukuk düzenlemelerinden, halkı memura karşı korur.<br><b>Hammurabi</b> (Babil, MÖ 18. yy): 282 madde, <b>kısas</b> yani göze göz.<br><b>Hitit</b>: çoğunlukla <b>tazminat</b>, daha insancıl.<br><b>12 Levha</b> (Roma, MÖ 450 civarı): pleblerin baskısıyla yazıldı.</p>'),
  sirala('Eskiden yeniye', ['Urkagina', 'Hammurabi', '12 Levha']),
  tahmin('Romalı plebler neden "kanunlar YAZILSIN" diye tutturdu?', 'Yazılı olunca hâkim keyfine göre yorumlayamaz', 'Okumayı sevdikleri için', 'Süs olsun diye', 'Yazılmayan kuralı sadece soylular (patriciler) biliyordu. Yazı, güçsüzün kalkanı oldu.'),
  kart('Herkese aynı mı?', '<p>Hammurabi\'de ceza <b>sınıfa göre</b> değişirdi. Soylunun gözünü çıkaran gözünü kaybeder, kölenin gözünü çıkaran para öderdi. "Kanun önünde eşitlik" fikri çok sonra gelecek.</p>'),
  kart('Töre: yazısız anayasa', '<p>Türklerde <b>töre</b>: gelenekten, kurultay kararlarından ve hükümdarın buyruklarından oluşan sözlü hukuk. <b>Hükümdar dâhil herkesi</b> bağlar. Aile önemli, kadın toplumda söz sahibidir: hatun, devlet işlerinde yer alabilir.</p>'),
  esle('Kanun ve özelliği', [['Hammurabi', 'Kısas (göze göz)'], ['Hitit', 'Tazminat ağırlıklı'], ['12 Levha', 'Pleblerin baskısı'], ['Töre', 'Sözlü hukuk']]),
  ozet('Hammurabi: kısas, sınıf farkı.', 'Hitit: tazminat.', '12 Levha: Roma. Töre: sözlü, herkesi bağlar.')
], [
  ['"Göze göz, dişe diş" anlayışı hangi kanunlarla özdeşleşmiştir?', 'Hammurabi', 'Hitit', '12 Levha', 'Urkagina', 'Kısas ilkesine dayanır.'],
  ['12 Levha Kanunları hangi sınıf mücadelesinin sonucudur?', 'Patrici – pleb', 'Köle – firavun', 'Rahip – kral', 'Asker – tüccar', 'Plebler yazılı kural istedi.'],
  ['Hitit kanunlarını Hammurabi kanunlarından ayıran özellik nedir?', 'Tazminata ağırlık vermesi', 'Yazılı olmaması', 'Yalnız askere uygulanması', 'Daha sert olması', 'Hitit hukuku görece insancıldır.'],
  ['Türk töresi için hangisi yanlıştır?', 'Hükümdarı bağlamaz', 'Sözlüdür', 'Gelenekten beslenir', 'Toplumsal düzeni sağlar', 'Hükümdar da töreye uymak zorundadır.'],
  ['Kanunların yazılı hâle gelmesi toplumda neyi güçlendirir?', 'Hukuki güvenliği', 'Keyfî yönetimi', 'Göçebeliği', 'Sınıf farkını', 'Kural belli olunca keyfîlik azalır.']
]);
