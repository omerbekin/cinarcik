/* 30-35. hafta: Hz. Muhammed'i tanımak. Ayet ve hadisler kısa anlam olarak aktarılır, kaynağı parantezde verilir;
   tam metin için Diyanet İşleri Başkanlığı mealine bakılmalıdır. Örnek olaylar site için yazılmıştır. */
{
const metin = t => `<div class="okuma">${t}</div>`;

B2('din', {
  kod: '9.5.1', konu: "Hz. Muhammed'in beşerî ve peygamberlik yönü", hafta: 30, ad: 'Çarşıda yürüyen peygamber',
  merak: 'Kur\'an, Hz. Muhammed\'in "sizin gibi bir insan" olduğunu neden özellikle belirtir?',
  gorev: 'Yedi örneği iki başlığa ayır: insan yönü mü, peygamberlik görevi mi?',
  sahne: 'U: Çarşıya çıkan, ayakkabısını onaran bir insan. Örnek alınabilmesi bundan.',
  etiket: [
    ['G', "Kehf suresi 110. ayette Hz. Muhammed'in insan olduğu, ona vahyedildiği bildirilir.", "Kur'an-ı Kerim, Kehf 18:110. Diyanet İşleri Başkanlığı meali."],
    ['G', "Hz. Muhammed'in son peygamber (hatemü'n-nebiyyin) olduğu Ahzab suresi 40. ayette geçer.", "Kur'an-ı Kerim, Ahzab 33:40. Diyanet İşleri Başkanlığı meali."]
  ],
  adim: [
    sohbet('V: Peygamber deyince aklıma hiç yorulmayan biri geliyor.', 'P: Kaynaklarda yorulduğu, üzüldüğü, çocuğunu kaybettiği yazıyor.', 'R: Yani bizim gibi.', 'U: İnsan olarak evet. Bir farkı var: ona vahiy geliyor.'),
    kart('Nasıl bir ortamda?', '<p>571\'de <b>Mekke\'de</b> doğdu. Mekke, Kâbe\'nin bulunduğu bir ticaret kentiydi. Toplum kabilelere dayanıyordu; puta tapma yaygındı, güçsüzler ve köleler korunmasızdı.</p><p>Yaygın kabule göre babası o doğmadan önce ölmüştü. Küçük yaşta annesini, ardından dedesini kaybetti; amcasının yanında büyüdü. Ticarette dürüstlüğüyle <b>"el-Emin"</b> (güvenilir) diye anıldı. Kırk yaşında peygamber oldu.</p>'),
    kart('İki yön', '<p><b>Beşerî yönü:</b> doğdu, büyüdü, evlendi, çalıştı, acıktı, hastalandı, sevindi, üzüldü, vefat etti.</p><p><b>Peygamberlik yönü:</b> Allah\'tan <b>vahiy</b> aldı, onu insanlara ulaştırdı, açıkladı ve yaşayarak gösterdi.</p><p>İnsan olmasaydı örnek alınamazdı; vahiy almasaydı peygamber olmazdı.</p>'),
    kart('Dört görev', '<p><b>Tebliğ:</b> vahyi eksiksiz ulaştırmak.<br><b>Tebyin:</b> vahyi açıklamak. <i>Namazın nasıl kılınacağını göstermek.</i></p><p><b>Teşri:</b> dinî hüküm koymak.<br><b>Temsil:</b> vahyi kendi yaşamında uygulayıp örnek olmak.</p><p><b>Hatemü\'l-enbiya:</b> peygamberlerin sonuncusu. İslam inancına göre ondan sonra peygamber gelmeyecektir.</p>'),
    esle('Görevi bul', [['Gelen ayetleri insanlara okuması', 'Tebliğ'], ['Zekâtın nasıl hesaplanacağını açıklaması', 'Tebyin'], ['Bir konuda dinî hüküm bildirmesi', 'Teşri'], ['Söylediğini önce kendisinin yapması', 'Temsil']]),
    ayir('Hangi yön?', { 'Beşerî': ['Oğlu İbrahim öldüğünde ağlaması', 'Ticaret yapması', 'Hendek kazarken yorulması', 'Arkadaşlarıyla şakalaşması'], 'Peygamberlik': ['Vahiy alması', 'Ayetleri açıklaması', 'İnsanları tevhide çağırması'] }),
    tahmin('Mekkeliler "Bu nasıl peygamber, çarşıda dolaşıyor!" dedi (Furkan 7). Beklentileri neydi?', 'Olağanüstü bir varlık', 'Kendileri gibi bir insan', 'Uzak kentten bir tüccar', 'İnsan olmasını eksiklik sandılar. Kur\'an ise bütün peygamberlerin yemek yiyen, çarşıda dolaşan insanlar olduğunu bildirir (Furkan 20).'),
    ozet('İnsan yönü örnek alınmasını mümkün kılar.', 'Tebliğ: ulaştırma. Tebyin: açıklama. Teşri: hüküm. Temsil: yaşama.', 'Hatemü\'l-enbiya: son peygamber.')
  ],
  test: [
    ['Hz. Muhammed\'in abdestin nasıl alınacağını uygulayarak öğretmesi hangi göreviyle ilgilidir?', 'Tebyin', 'Teşri', 'Hicret', 'Hilafet', 'Vahyin buyruğunu açıklıyor.', 'Teşri hüküm koymaktır; burada var olan buyruk açıklanıyor.~Hicret Mekke\'den Medine\'ye göçtür.~Hilafet, ondan sonraki yönetimle ilgilidir.', 'k', 1],
    ['Hangisi beşerî yönüne örnektir?', 'Yakınını kaybedince üzülmesi', 'Cebrail aracılığıyla vahiy alması', 'Kur\'an ayetlerini tebliğ etmesi', 'Son peygamber olması', 'Üzülmek bütün insanların yaşadığı bir duygudur.', 'Vahiy almak peygamberlere özgüdür.~Tebliğ peygamberlik görevidir.~Peygamberlik yönüyle ilgilidir.', 'k', 1],
    ['Peygamberin insan olması, ona uyanlar için neyi mümkün kılar?', 'Davranışlarının örnek alınabilmesini', 'Vahyin herkese ayrı ayrı gelmesini', 'Kendisine ibadet edilmesini', 'Buyrukların zamanla unutulmasını', 'Aynı koşullarda yaşayan birinin davranışı uygulanabilir.', 'Vahiy peygamberlere gelir.~İslam\'da ibadet yalnız Allah\'a yapılır.~Örneklik unutmayı değil yaşamayı sağlar.', 'k', 1],
    ['Peygamberlikten önce "el-Emin" diye anılması hangi özelliğini gösterir?', 'Güvenilir olmasını', 'Zengin olmasını', 'Çok konuşmasını', 'Yaşının büyüklüğünü', 'Mekkeliler emanetlerini ona bırakıyordu.', 'Sözcük varlıkla ilgili değil.~Konuşmayla ilgisi yok.~Gençliğinden beri böyle anılıyordu.', 'k', 1],
    [metin('Bir öğrenci: "Peygamber yanlış yapmaz, biz yaparız. O hâlde onu örnek almak boşuna."') + 'Bu görüşe en uygun yanıt hangisidir?', 'O da insandı; güçlükler yaşadı ve sabrıyla yol gösterdi', 'Örnek almak, onunla birebir aynı olmayı gerektirir', 'Örnek alınacak yönü yalnız vahiy almasıdır', 'Onu yalnız kendi döneminin insanları örnek alabilir', 'Örnek almak, davranışın özünü kendi yaşamına taşımaktır.', 'Amaç aynılaşmak değil, ilkeyi yaşamaktır.~Vahiy almak örnek alınabilecek bir davranış değildir.~Kur\'an onu bütün inananlara örnek gösterir.', 'y', 2]
  ],
  ek: [
    ['"Ben de sizin gibi bir insanım, bana vahyediliyor." (Kehf 110, kısa anlam) Bu ifade iki yönü nasıl gösterir?', '"İnsanım" beşerî, "vahyediliyor" peygamberlik yönüdür', '"İnsanım" peygamberlik, "vahyediliyor" beşerî yönüdür', 'İki sözcük de yalnız beşerî yönü gösterir', 'İki sözcük de yalnız peygamberlik yönünü gösterir', 'Aynı cümlede iki yön birlikte verilmiş.', 'İkisini ters eşledin.~Vahiy almak her insanda bulunan bir özellik değildir.~"Sizin gibi bir insanım" ortak insan yönünü bildirir.', 'k'],
    ['Aile bireylerine yardımcı olmayı öğütleyen Hz. Muhammed\'in ev işlerine kendisinin de yardım etmesi hangi görevle ilgilidir?', 'Temsil', 'Tebliğ', 'Teşri', 'Hicret', 'Söylediğini yaşayarak gösteriyor.', 'Tebliğ vahyi ulaştırmaktır.~Hüküm koymuyor, uyguluyor.~Hicret bir göç olayıdır.', 'y']
  ],
  acik: [[
    metin('"Hendek Savaşı öncesinde Medine çevresine hendek kazılırken Hz. Muhammed de arkadaşlarıyla toprak taşıdı, açlık çekti, onlarla birlikte şiirler söyledi." (Hadis ve siyer kaynaklarındaki anlatımın özeti)') + '<p>a) Bu olayda beşerî yönü gösteren iki ayrıntı yazınız.</p><p>b) Olay "temsil" göreviyle nasıl ilişkilendirilebilir?</p><p>c) Bu davranıştan bugün bir ekip çalışmasına taşınabilecek bir ilke yazınız.</p>',
    '<p>a) <b>Toprak taşıması</b>, <b>açlık çekmesi</b>, birlikte şiir söylemesi (ikisi).</p><p>b) Çalışmayı ve dayanışmayı yalnız istemiyor, <b>kendisi de yaparak örnek oluyor</b>.</p><p>c) Örnek: Sorumluluk sahibi kişi <b>işin zor kısmını başkasına bırakmaz</b>, birlikte çalışır.</p>',
    [[4, 'İki ayrıntı yazdım (her biri 2 puan)'], [3, 'Yaparak örnek olmayı açıkladım'], [3, 'Uygulanabilir bir ilke yazdım']]
  ]]
});

B2('din', {
  kod: '9.5.2', konu: "Üsve-i hasene: Hz. Muhammed'in örnekliği", hafta: 32, ad: 'Kuşu ölen çocuk',
  merak: 'Bir peygamber, kuşu ölen küçük bir çocuğun hâlini neden sorar?',
  gorev: 'Üç kısa olayı oku, her birinden bugün işe yarayan bir davranış ilkesi çıkar.',
  sahne: 'P: Köpek bir akşam gelmedi. Kimse gülmedi, hep birlikte aradık.',
  etiket: [
    ['G', "\"Üsve-i hasene\" (güzel örnek) sözü Ahzab suresi 21. ayette geçer.", "Kur'an-ı Kerim, Ahzab 33:21. Diyanet İşleri Başkanlığı meali."],
    ['G', "Kuşu ölen Ebu Umeyr'le ilgilenmesi hadis kaynaklarında anlatılır.", 'Ebû Dâvûd, Edeb, hadis no. 4969 (kuşun öldüğü burada açıkça geçer); Buhârî, Edeb 81 ve 112; Müslim, Âdâb 30. Ebu Umeyr, Enes b. Malik\'in küçük kardeşiydi.'],
    ['G', "Enes b. Malik, yanında geçirdiği yıllarda ondan \"öf\" sözü duymadığını aktarır.", 'Müslim, Fezâil 51.'],
    ['G', "Hz. Ali'nin emanetleri sahiplerine vermek için Mekke'de kaldığı siyer kaynaklarında anlatılır.", 'TDV İslâm Ansiklopedisi, "Ali" maddesi.']
  ],
  adim: [
    sohbet('R: Küçükken muhabbet kuşum ölmüştü. "Yenisini alırız" demişlerdi.', 'P: İşe yaradı mı?', 'R: Hayır. Biri yanıma otursa yeterdi.', 'U: Ebu Umeyr\'in kuşunu bilir misiniz? Anlatayım.'),
    kart('Üsve-i hasene', '<p><b>Üsve:</b> örnek. <b>Hasene:</b> güzel. Ahzab 21\'de Allah\'ın elçisinde inananlar için <b>güzel bir örnek</b> bulunduğu bildirilir.</p><p>Kalem 4\'te de <b>yüce bir ahlak üzere</b> olduğu belirtilir.</p><p>Örnek almak, dış görünüşü kopyalamak değil; <b>dürüstlük, merhamet, adalet, sabır</b> gibi ilkeleri kendi koşullarında yaşamaktır.</p>'),
    kart('Üç olay', '<p><b>Ebu Umeyr:</b> Kuşu ölen küçük çocuğun yanına gidip onunla ilgilendi, hatırını sordu.</p><p><b>Enes b. Malik:</b> Yıllarca yanında bulunan Enes, ondan bir kez bile "öf" sözü duymadığını anlatır.</p><p><b>Mekke\'nin fethi:</b> Kendisini yurdundan çıkaranlara karşı genel af yolunu seçti.</p>'),
    esle('Olaydan ilkeye', [['Kuşu ölen çocukla ilgilenmesi', 'Karşındakinin üzüntüsünü önemsemek'], ['Enes\'i azarlamaması', 'Hatada incitmeden konuşmak'], ['Fetihte affetmesi', 'Güçlüyken öç almamak'], ['Emanetleri sahiplerine verdirmesi', 'Güveni düşmanlıkta bile korumak']]),
    kart('Gençlerle', '<p>Gençlere güvenip <b>sorumluluk</b> verdi. Mus\'ab b. Umeyr\'i Medine\'ye öğretmen olarak gönderdi. Usame b. Zeyd\'i genç yaşta ordunun başına getirdi. Muaz b. Cebel\'i Yemen\'e görevlendirdi.</p><p>Yaşlarına değil, <b>yeteneklerine ve ehliyetlerine</b> baktı; Usame\'ye yaşı yüzünden itiraz edilince onu savundu.</p>'),
    tahmin('Genç Usame\'nin komutanlığına yaşı yüzünden itiraz edilince ne yaptı?', 'Onun bu işe layık olduğunu söyledi', 'Görevi yaşlı birine verdi', 'Seferi bütünüyle iptal etti', 'Kaynaklarda Usame\'yi savunduğu anlatılır (Buhârî, Müslim). Ölçü yaş değil, ehliyetti.'),
    ayir('Örnek almanın özü mü, dış görünüşü mü?', { 'Özü': ['Sözünde durmak', 'Selamı yaymak', 'Güçsüzü korumak'], 'Yalnız dış görünüş': ['İlkesini bilmeden bir davranışı taklit etmek', 'Bir sözü gösteriş için kullanmak'] }),
    ozet('Üsve-i hasene: güzel örnek (Ahzab 21).', 'Örnek almak ilkeyi kendi yaşamına taşımaktır.', 'Gençlere güvendi, sorumluluk verdi.')
  ],
  test: [
    ['"Üsve-i hasene" ne demektir?', 'Güzel örnek', 'Son peygamber', 'Güvenilir kişi', 'Büyük sabır', 'Ahzab 21\'de Hz. Muhammed için kullanılır.', 'Son peygamber "hatemü\'l-enbiya"dır.~Güvenilir kişi "el-Emin"dir.~Sabır örnekliğin bir parçasıdır, sözcüğün anlamı değildir.', 'k', 1],
    ['Kuşu ölen çocuğun hatırını sorması öncelikle hangi değeri gösterir?', 'Merhamet', 'Adalet', 'Tutumluluk', 'Çalışkanlık', 'Küçük görünen bir üzüntüyü önemsemiş.', 'İki taraf arasında hak dağıtımı yok.~Tutumlulukla ilgili değil.~İş yapmakla ilgili değil.', 'k', 1],
    ['Genç Usame\'ye komutanlık vermesinden hangi ilke çıkarılır?', 'Görevde yaşa değil ehliyete bakmak', 'Her işi mutlaka en gence vermek', 'Deneyimli kişilere danışmamak', 'İtirazı dinlemeden cezalandırmak', 'Onu layık gördüğü için görevlendirmiş.', 'Ölçü gençlik değil, yetenektir.~Danışmayı bırakmak gibi bir ilke çıkmaz.~Cezadan söz edilmiyor, savunma var.', 'k', 1],
    ['Volta, provada yanlış çalan yeni birine herkesin önünde "Bunu da mı yapamıyorsun?" diyor. Enes\'in anlattığı tutuma en uygun davranış hangisidir?', 'Molada yanına gidip yanlış yeri birlikte çalışmak', 'Hatayı hiç söylemeden konsere kadar beklemek', 'Aynı sözü bu kez daha yavaş sesle yinelemek', 'Onun yerine hemen başka birini bulmak', 'Hata düzeltiliyor ama kişi incitilmiyor.', 'Hata düzelmez, sorun büyür.~Sözün kendisi incitici.~Öğrenme fırsatı verilmiyor.', 'y', 2],
    ['Mekke\'nin fethinde affetmesi neden özellikle dikkat çekicidir?', 'Öç alacak güçte olduğu hâlde almaması', 'Mekke\'ye hiç girmeden geri dönmesi', 'Kendisine hiç kötülük yapılmamış olması', 'Affı yalnız akrabalarıyla sınırlaması', 'Güçlüyken affetmek, zorunluluktan değil seçimdendir.', 'Kente girildi.~Yurdundan çıkarılmış, eziyet görmüştü.~Af çok daha geniş tutuldu.', 'k', 1]
  ],
  ek: [
    ['Bir arkadaşın "Örnek almak, o dönemin yaşam biçimini aynen kopyalamaktır." diyor. En uygun düzeltme hangisidir?', 'Asıl olan ilkeyi bugünün koşullarında yaşamaktır', 'O dönemle ilgili hiçbir şey öğrenmemek gerekir', 'Yalnız savaşlardaki davranışlar örnek alınır', 'Örnek almak yalnız yetişkinler içindir', 'Dürüstlük o gün çarşıda, bugün internette de geçerlidir.', 'Dönemi bilmek ilkeyi anlamaya yarar.~Örneklik yaşamın bütününü kapsar.~Ahzab 21 inananların hepsine seslenir.', 'y'],
    ['Kendisine düşmanlık edenlerin emanetlerini bile sahiplerine ulaştırması için Hz. Ali\'yi Mekke\'de bırakması neyi gösterir?', 'Güvenilirliğin karşısındakine göre değişmediğini', 'Emanetin yalnız dostlara geri verildiğini', 'Hicretin önceden planlanmadığını', 'Emanet almanın yasak olduğunu', 'Düşmanlık bile emanete hıyanete gerekçe sayılmamış.', 'Tersine, düşmanlarına da verdirdi.~Hz. Ali\'yi görevlendirmesi bir plan olduğunu gösterir.~Yasak değil, korunması gereken bir sorumluluktur.', 'y']
  ],
  acik: [[
    '<p>Okulunuzda yeni gelen bir öğrenci teneffüslerde yalnız kalıyor; bazıları aksanıyla alay ediyor.</p><p>a) Bu durumla ilişkilendirebileceğiniz, bölümde geçen bir olayı yazınız.</p><p>b) O olaydan çıkan ilkeyi bir cümleyle belirtiniz.</p><p>c) Bu ilkeye uygun, bu hafta yapabileceğiniz iki somut davranış yazınız.</p>',
    '<p>a) Örnek: <b>Kuşu ölen Ebu Umeyr\'le ilgilenmesi</b> ya da Enes\'i hiç incitmemesi.</p><p>b) Başkasının <b>üzüntüsünü küçümsememek</b>, yanında olmak.</p><p>c) Örnek: Öğle arasında <b>yanına oturup adını sormak</b>, grup çalışmasına çağırmak; alay edene "bunu yapma" demek, sürerse <b>bir öğretmene bildirmek</b>.</p>',
    [[3, 'İlgili bir olay yazdım'], [3, 'İlkeyi açıkça belirttim'], [4, 'İki somut davranış yazdım']]
  ]]
});

B2('din', {
  kod: '9.5.3', konu: 'Kültürümüzde Hz. Muhammed ve Ehlibeyt sevgisi', hafta: 34, ad: 'Bir ismin yolculuğu',
  merak: 'Mahallende kaç Ali, Hasan, Fatma, Zeynep var? Bu isimler neden bu kadar yaygın?',
  gorev: 'Şiirden müziğe, isimden hat levhasına: sevginin kültürdeki beş izini tanı.',
  sahne: 'U: Rahmetli annemin duvarında bir hilye asılıydı. Çerçevesini ben onarmıştım.',
  etiket: [
    ['G', "Süleyman Çelebi'nin 1409'da yazdığı Vesîletü'n-necât, halk arasında \"Mevlit\" diye bilinir.", "TDV İslâm Ansiklopedisi, \"Süleyman Çelebi\" ve \"Mevlid\" maddeleri."],
    ['G', "Fuzûlî'nin \"Su Kasidesi\" Türk edebiyatının en tanınmış naatlarındandır.", '16. yüzyıl. Şiirin redifi "su"dur.'],
    ['G', 'Hilye-i şerifi levha biçiminde düzenleyen hattat olarak Hafız Osman anılır.', '17. yüzyıl. Hilye, Hz. Muhammed\'in dış görünüşünü ve ahlakını sözle anlatır.']
  ],
  adim: [
    sohbet('P: Türbedeki levhada resim yok, yazı var. Yazıyla birini tarif etmişler.', 'V: Fotoğraf yerine metin.', 'R: Söz yazmak gibi. Yüzünü değil, huyunu da anlatıyor.', 'U: Adı hilye. Bizde vardı.'),
    kart('Ehlibeyt kimdir?', '<p><b>Ehlibeyt:</b> "ev halkı". Hz. Muhammed\'in ailesi için kullanılır. Kültürümüzde özellikle <b>Hz. Fatma, Hz. Ali, Hz. Hasan ve Hz. Hüseyin</b> anılır; eşlerini de kapsayan geniş kullanımı vardır.</p><p>Hz. Hüseyin ve yanındakilerin 680\'de <b>Kerbela</b>\'da şehit edilmesi, bütün Müslümanların ortak acısıdır.</p>'),
    kart('Edebiyat ve sanatta', '<p><b>Naat:</b> Hz. Muhammed\'i öven şiir.<br><b>Mevlit:</b> doğumunu ve yaşamını anlatan eser; ezgiyle okunur.<br><b>Hilye:</b> görünüşünü ve ahlakını sözle anlatan metin, hat levhası.<br><b>Siyer:</b> yaşam öyküsü.</p><p><b>Mersiye:</b> ağıt; Kerbela için yazılanlar çoktur. Alevi-Bektaşi geleneğinde <b>deyiş</b> ve <b>nefeslerde</b> Ehlibeyt sevgisi işlenir.</p>'),
    esle('Tür ve açıklama', [['Naat', 'Hz. Muhammed\'i öven şiir'], ['Mevlit', 'Doğumunu anlatan, ezgiyle okunan eser'], ['Hilye', 'Görünüş ve ahlakını yazıyla anlatan levha'], ['Mersiye', 'Bir kaybın ardından yazılan ağıt'], ['Siyer', 'Hayatını anlatan eser']]),
    kart('Günlük yaşamda', '<p><b>İsimler:</b> Muhammed, Mehmet, Mustafa, Ahmet, Ali, Hasan, Hüseyin, Fatma, Zeynep.</p><p><b>Gelenek:</b> adı anılınca salavat getirmek; Mevlit Kandili; muharremde <b>aşure</b> pişirip komşuya dağıtmak; Alevi geleneğinde Kerbela yasıyla tutulan muharrem orucu; gül motifinin onu simgelemesi.</p><p>Uygulamalar yöreye ve topluluğa göre değişir. Ortak olan sevgi ve saygıdır.</p>'),
    tahmin('Hilyede neden resim yerine yazı kullanılmıştır?', 'Resminin yapılması uygun görülmediği için', 'O dönemde boya bulunmadığı için', 'Yazının okunması daha zor olduğu için', 'İslam geleneğinde onun resmedilmesinden genellikle kaçınıldı; az sayıdaki minyatürde de yüzü çoğunlukla örtülü gösterildi. Hat sanatı bu boşluğu sözle ve estetikle doldurdu.'),
    ayir('Sevginin izi nerede?', { 'Edebiyat': ['Su Kasidesi', 'Mevlit'], 'Görsel sanat': ['Hilye levhası', 'Gül motifli tezhip'], 'Gelenek': ['Aşure dağıtmak', 'Çocuğa Hasan adını vermek'] }),
    ozet('Naat övgü, mevlit doğum, hilye tasvir, mersiye ağıt.', 'Ehlibeyt sevgisi ortak bir değerdir.', 'Sevgi, davranışta da görünmelidir.')
  ],
  test: [
    ['Hz. Muhammed\'i övmek için yazılan şiirlere ne denir?', 'Naat', 'Mersiye', 'Siyer', 'Hilye', 'Su Kasidesi en tanınmış naatlardandır.', 'Mersiye ağıttır.~Siyer yaşam öyküsüdür.~Hilye onu tasvir eden metindir.', 'k', 1],
    ['Halk arasında "Mevlit" diye bilinen Vesîletü\'n-necât\'ın yazarı kimdir?', 'Süleyman Çelebi', 'Fuzûlî', 'Hafız Osman', 'Yunus Emre', '1409\'da Bursa\'da yazdı.', 'Fuzûlî Su Kasidesi\'nin şairidir.~Hafız Osman hattattır.~Yunus Emre ilahileriyle tanınır, bu eserin yazarı değildir.', 'k', 1],
    ['Kültürümüzde Ali, Hasan, Hüseyin, Fatma adlarının yaygın olması öncelikle neyi gösterir?', 'Ehlibeyt\'e duyulan sevgiyi', 'Bu adların kısa olmasını', 'Yasayla zorunlu tutulmasını', 'Adların Türkçe kökenli olmasını', 'Adlar Hz. Muhammed\'in ailesinden gelir.', 'Kısalık tek başına bu seçimi açıklamaz.~Böyle bir zorunluluk yoktur.~Bu adlar Arapça kökenlidir.', 'k', 1],
    ['Muharrem ayında aşure pişirip farklı inanç ve anlayıştan komşularla paylaşmak hangi değeri güçlendirir?', 'Birlik ve paylaşmayı', 'Üstünlük duygusunu', 'Tutumluluğu', 'Rekabeti', 'Ortak bir sofra ve hatırlama kurulur.', 'Paylaşma üstünlük kurmak için yapılmaz.~Amaç az harcamak değildir.~Yarışma yoktur.', 'y', 1],
    ['Bir öğrenci Hz. Muhammed\'i sevdiğini sık sık söylüyor, ama arkadaşının sırrını yayıyor. Bölümdeki anlayışa göre hangi değerlendirme uygundur?', 'Sevgi, onun ahlakını yaşamaya çalışmakla tamamlanır', 'Sözle söylemek yeterlidir, davranışın önemi yoktur', 'Sır saklamak yalnız aile içinde gereken bir davranıştır', 'Sevgi yalnız kandil gecelerinde gösterilmelidir', 'Örnek alınan kişi güvenilirliğiyle tanınır.', 'Söz ile davranış uyumlu olmalıdır.~Emanet ve sır herkes için geçerlidir.~Sevgi belirli gecelerle sınırlı değildir.', 'y', 2]
  ],
  ek: [
    ['Bir müzede "Orta boylu, güler yüzlü, yumuşak huyluydu" anlamında satırlar içeren süslü bir hat levhası görüyorsun. Bu nedir?', 'Hilye', 'Mersiye', 'Vakfiye', 'Kitabe', 'Görünüşü ve ahlakı yazıyla anlatılıyor.', 'Mersiye ağıttır.~Vakfiye bir vakfın kuruluş belgesidir.~Kitabe yapının yapılışını bildiren yazıttır.', 'y'],
    ['Farklı yörelerde mevlit okunması, cemlerde semah dönülmesi, aşure günü yapılması gibi değişik uygulamalar görülüyor. En uygun tutum hangisidir?', 'Farkları tanıyıp hepsine saygı göstermek', 'Kendi yöresininki dışındakileri yanlış saymak', 'Farklı uygulamalardan hiç söz etmemek', 'Bütün uygulamaları tek biçime zorlamak', 'Biçimler farklı, sevgi ve saygı ortaktır.', 'Bilmeden yargılamak saygıya aykırıdır.~Tanımadan saygı gelişmez.~Zorlama birliği değil kırgınlığı artırır.', 'y']
  ],
  acik: [[
    '<p>Çevrenizde Hz. Muhammed ve Ehlibeyt sevgisinin kültüre yansımasını araştıracaksınız.</p><p>a) Edebiyat, görsel sanat ve gelenekten birer örnek yazınız.</p><p>b) Seçtiğiniz bir örneğin sevgiyi nasıl dile getirdiğini iki cümleyle açıklayınız.</p><p>c) Büyüklerinize bu konuda soracağınız iki soru yazınız.</p>',
    '<p>a) Edebiyat: <b>Mevlit</b> ya da Su Kasidesi. Görsel sanat: <b>hilye levhası</b>. Gelenek: <b>aşure</b>, çocuklara Ehlibeyt adlarının verilmesi.</p><p>b) Örnek: Hilye onu resmetmez, sözle anlatır. Hattat özenli yazısıyla hem saygısını gösterir hem ahlakını hatırlatır.</p><p>c) Örnek: <b>Benim adım nereden geliyor? Çocukluğunuzda mevlit ya da aşure günleri nasıl geçerdi?</b></p>',
    [[3, 'Üç alandan birer örnek yazdım'], [4, 'Bir örneği iki cümleyle açıkladım'], [3, 'Konuyla ilgili iki soru yazdım']]
  ]]
});

B2('din', {
  kod: '9.5.4', konu: 'Ahzab 45-46 ve Nahl 43-44. ayetler', hafta: 35, ad: 'Bilmiyorsan sor',
  merak: 'Bir ayet peygamberi neden "aydınlatan bir kandil"e benzetir?',
  gorev: 'Dört ayetin kısa anlamını oku, mesajları konularına göre sınıflandır.',
  sahne: 'U: Bilmediğini sormak ustalıktan sayılır. Ben hâlâ sorarım.',
  etiket: [
    ['G', "Ahzab suresi Medine'de, Nahl suresi Mekke'de indirilen sureler arasında sayılır.", "Diyanet İşleri Başkanlığı, Kur'an Yolu tefsiri, sure girişleri. Nahl'in son ayetlerinin Medine'de indiği görüşü de vardır."],
    ['G', 'Bu bölümdeki ayet anlamları kısaltılmış özettir.', 'Tam metin için Diyanet İşleri Başkanlığının basılı ya da dijital mealine bakınız: Ahzab 33:45-46, Nahl 16:43-44.']
  ],
  adim: [
    sohbet('V: Şu sensörü yanlış takmışım. Sormaya utandım.', 'U: Utanılacak olan yanlış takıp susmak.', 'P: "Bilmiyorsanız bilenlere sorun" diye bir ayet vardı.', 'U: Nahl suresi. Tam yerinde hatırladın.'),
    kart('Ahzab 45-46', '<p>Kısa anlam: Hz. Muhammed\'in <b>şahit</b>, <b>müjdeleyici</b>, <b>uyarıcı</b>, Allah\'ın izniyle <b>O\'na çağıran</b> ve <b>aydınlatan bir kandil</b> olarak gönderildiği bildirilir.</p><p>Beş nitelik sayılır. Kandil, bulunduğu yeri aydınlatır ve yol gösterir; vahyin insanı bilgisizlikten bilgiye çıkarmasını anlatan bir <b>benzetmedir</b>.</p>'),
    kart('Nahl 43-44', '<p>Kısa anlam: Önceki peygamberler de <b>vahiy alan insanlardı</b>. Bilinmeyen konu <b>bilenlere sorulmalıdır</b>. Peygamberlere açık kanıtlar ve kitaplar verilmiştir. Hz. Muhammed\'e de Kur\'an, insanlara <b>açıklaması</b> ve onların <b>düşünmesi</b> için indirilmiştir.</p><p>"Peygamber insan olamaz" itirazına yanıttır.</p>'),
    esle('Kavram ve anlam', [['Şahit', 'Tanıklık eden'], ['Mübeşşir', 'Müjdeleyen'], ['Nezir', 'Uyaran'], ['Dâi', 'Çağıran'], ['Sirac-ı münir', 'Aydınlatan kandil']]),
    ayir('Hangi ayetlerin mesajı?', { 'Ahzab 45-46': ['Peygamberin müjdeleyici ve uyarıcı olması', 'Peygamberin kandile benzetilmesi'], 'Nahl 43-44': ['Bilmeyenin bilene sorması', 'Önceki peygamberlerin de insan olması', 'Kur\'an\'ın açıklanması ve üzerinde düşünülmesi'] }),
    tahmin('Nahl 44\'teki "insanlara açıklaman için" ifadesi peygamberin hangi görevine dayanaktır?', 'Tebyin', 'Teşri', 'Temsil', 'Tebyin açıklamak demektir. Teşri hüküm koymak, temsil ise yaşayarak örnek olmaktır.'),
    sirala('Bir ayeti anlamak', ['Suresini ve ayet numarasını bul', 'Diyanet mealinden anlamını oku', 'Geçen kişi ve kavramları belirle', 'Tefsirden iniş ortamını araştır', 'Mesajı kendi cümlenle yaz']),
    ozet('Ahzab 45-46: şahit, müjdeci, uyarıcı, davetçi, kandil.', 'Nahl 43: bilmiyorsanız bilenlere sorun.', 'Nahl 44: açıklama (tebyin) ve düşünme.')
  ],
  test: [
    ['Ahzab 45-46\'da Hz. Muhammed neye benzetilir?', 'Aydınlatan bir kandile', 'Akan bir ırmağa', 'Yüksek bir dağa', 'Meyveli bir ağaca', 'Yol gösterir, karanlığı giderir.', 'Ayette ırmak geçmez.~Dağ geçmez.~Ağaç geçmez.', 'k', 1],
    ['"Bilmiyorsanız bilenlere sorun." mesajı hangi ayette geçer?', 'Nahl 43', 'Ahzab 45', 'Ahzab 46', 'Nahl 44', 'Uzmanına danışma ilkesidir.', 'Bu ayet şahit, müjdeci ve uyarıcı niteliklerini bildirir.~Bu ayet davetçi ve kandil niteliklerini bildirir.~Bu ayet açıklama ve düşünmeden söz eder.', 'k', 1],
    ['Nahl 43, "Peygamber neden bir melek değil?" diyenlere ne yanıt verir?', 'Önceki peygamberlerin de insan olduğunu', 'Meleklerin peygamberden sonra geleceğini', 'Bu sorunun sorulmasının yasak olduğunu', 'Peygamberlerin insan görünümlü melek olduğunu', 'Vahiy alan insanlar önce de gönderilmiştir.', 'Böyle bir bilgi verilmez.~Tersine, bilenlere sorulması istenir.~Ayet onların insan olduğunu belirtir.', 'k', 1],
    ['"Müjdeleyici ve uyarıcı" niteliklerinin birlikte anılması neyi gösterir?', 'Hem umut hem sorumluluk verdiğini', 'Yalnız cezadan söz ettiğini', 'Yalnız ödülden söz ettiğini', 'İki ayrı peygamberin geldiğini', 'İyiliğin karşılığını bildirir, kötülükten sakındırır.', 'Müjde de vardır.~Uyarı da vardır.~Nitelikler aynı kişiye aittir.', 'k', 1],
    ['Sosyal medyada sağlıkla ilgili bir öneri görüyorsun. Nahl 43\'teki ilkeye en uygun davranış hangisidir?', 'Bir sağlık uzmanına danışmak', 'En çok beğenilen yorumu uygulamak', 'Öneriyi hemen arkadaşlarına iletmek', 'Kendi tahminine göre karar vermek', 'Bilen kişiye sormak uzmanlığa başvurmaktır.', 'Beğeni bilgi ölçüsü değildir.~Doğrulanmadan yaymak zarar verebilir.~Bilmediği konuda tahmin yanıltabilir.', 'y', 2]
  ],
  ek: [
    ['Nahl 44\'ün sonunda insanların "düşünmesi" istenir. Bu, Kur\'an okuma için hangi sonucu doğurur?', 'Anlamı üzerinde durarak okumak gerekir', 'Yalnız hızlı okumak yeterlidir', 'Anlamını sormaktan kaçınmak gerekir', 'Yalnız belirli günlerde okumak gerekir', 'Düşünme, anlamayı gerektirir.', 'Hız düşünmeyi sağlamaz.~Bir önceki ayet sormayı öğütler.~Böyle bir sınırlama yok.', 'y'],
    ['Aşağıdaki eşleştirmelerden hangisi <b>yanlıştır</b>?', 'Nezir: müjdeleyen', 'Şahit: tanıklık eden', 'Dâi: çağıran', 'Sirac: kandil', 'Nezir uyaran demektir; müjdeleyen "mübeşşir"dir.', 'Bu eşleştirme doğrudur.~Bu eşleştirme doğrudur.~Bu eşleştirme doğrudur.', 'k']
  ],
  acik: [[
    '<p>Ahzab 45-46 ve Nahl 43-44. ayetleri Diyanet mealinden okuyunuz.</p><p>a) Her iki bölümden ikişer mesaj yazınız.</p><p>b) "Aydınlatan kandil" benzetmesini açıklayınız.</p><p>c) "Bilenlere sorun" ilkesini kendi okul yaşamınızdan bir örnekle ilişkilendiriniz.</p>',
    '<p>a) Ahzab: peygamber <b>müjdeleyici ve uyarıcıdır</b>; <b>Allah\'a çağırır</b>. Nahl: önceki peygamberler de <b>insandı</b>; bilinmeyen <b>bilene sorulur</b> (Kur\'an\'ın açıklanması ve düşünülmesi de yazılabilir).</p><p>b) Kandil çevresini aydınlatır, yol gösterir. Peygamber de vahiyle insanlara <b>doğru yolu gösterir</b>.</p><p>c) Örnek: Anlamadığım fizik konusunu tahmin etmek yerine <b>öğretmenime sordum</b>.</p>',
    [[4, 'Dört mesajı doğru yazdım'], [3, 'Benzetmeyi açıkladım'], [3, 'Kendi yaşamımdan uygun bir örnek yazdım']]
  ]]
});
}
