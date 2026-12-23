/* 1. sezon: Garaj. Kararlar k = { karar kimliği: seçilen şık (0, 1, 2) }; verilmemiş kararda anahtar yoktur.
   Hiçbir sahne dersi kilitlemez, her cümlenin kararsız hâli de vardır.
   Konuşma: 'R' Riff, 'V' Volta, 'P' Piksel, 'U' Usta, 'S' solist (adı karara göre). */
const kr = (v, l, yok) => v == null ? yok : l[v];
const SARKI = k => kr(k.sarki, ['Pas ve Yağmur', 'Kırmızı Çizgi'], 'İlk Şarkı'), SOLIST = k => kr(k.solist, ['Derya', 'Ece'], 'Solist');

/* id, bölüm, başlık, durum, soru, [şık, ne getirir, cevap, iz] */
const KARAR = [
  { id: 'sarki', b: 'ede-2', ad: 'İlk şarkı', m: ['R: İki söz yazdım. İkisinin de uyağı tamam.', 'P: Konser açılışı için birini seçin, diğeri kenarda dursun.'], q: 'Konseri hangi şarkı açsın?', o: [
    ['Pas ve Yağmur', 'Ağır başlar, sonunda patlar.', 'V: Ağır başlıyoruz. Davul ikinci dakikada girsin, bekleyen duysun.', 'Konser "Pas ve Yağmur" ile açılacak.'],
    ['Kırmızı Çizgi', 'İlk saniyeden hızlı.', 'V: Sayıyorum: üç, dört. Isınma yok, doğrudan son vites.', 'Konser "Kırmızı Çizgi" ile açılacak.']] },
  { id: 'mekan', b: 'cog-5', ad: 'Konser yeri', m: ['P: İki yer boş: tepedeki açık hava sahnesi ve eski tren deposu.', 'U: Açık havada ses dağılır, depoda toplanır. Yağmuru da hesaba katın.'], q: 'İlk konser nerede olsun?', o: [
    ['Açık hava sahnesi', 'Daha çok seyirci, hava riski sizde.', 'P: Tuttum. Barometreyi de yanımıza alıyorum.', 'Konser tepedeki açık hava sahnesinde.'],
    ['Eski tren deposu', 'Az yer, güçlü ses, çatısı var.', 'U: Orada bir zamanlar lokomotif tamir ederlerdi. Sesi iyi taşır.', 'Konser eski tren deposunda.']] },
  { id: 'amfi', b: 'ede-5', ad: 'Bozuk amfi', m: ['V: Usta\'nın eski amfisini düşürdüm. Hoparlörü yırtıldı. Kimse görmedi.', 'P: Kaşağı\'yı yeni okuduk Volta.', 'V: Biliyorum. O yüzden size söylüyorum.'], q: 'Volta ne yapsın?', o: [
    ['Hemen söylesin', 'Zor konuşma şimdi olur.', 'U: Kızdım. Beş dakika. Sonra tornavidayı uzattım: gel, birlikte yapacağız.', 'Volta gerçeği hemen söyledi; amfiyi Usta\'yla birlikte onardı.'],
    ['Önce tamir etsin, sonra söylesin', 'Elinde çözümle gider, ama bekler.', 'U: Üç gün, bir şey saklayan biri gibi dolaştın. Tamir güzel olmuş. Bir dahaki sefere önce söyle.', 'Volta amfiyi tamir edip üç gün sonra söyledi.']] },
  { id: 'studyo', b: 'mat-8', ad: 'Prova stüdyosu', m: ['P: Grafik ortada: 3 saatten az çalacaksanız A, çok çalacaksanız B.', 'U: Para bir tane. Ya kısa prova ve iyi mikrofon ya uzun prova ve eldeki mikrofon.'], q: 'Hangi stüdyo?', o: [
    ['A: kısa prova, kalan paraya mikrofon', 'Ses temiz, hazırlık az.', 'R: Mikrofon geldi. Nefesim bile duyuluyor. Bu iyi mi emin değilim.', 'Kısa prova yaptınız, artan parayla iyi bir mikrofon aldınız.'],
    ['B: uzun prova', 'Şarkılar oturur, mikrofon eski.', 'V: Beşinci saatte Riff\'e bakmadan aynı anda durduk. İlk kez.', 'Uzun prova yaptınız, eski mikrofonla idare ettiniz.']] },
  { id: 'motor', b: 'fiz-6', ad: 'Motor', m: ['U: Üç aday var. Hepsi çalışıyor, hepsinin derdi ayrı.', 'P: Hız tek ölçü değil. Yol boyunca ne istediğimizi seçiyoruz.'], q: 'Arabaya hangi motor girsin?', o: [
    ['V8', 'Sesi büyük, yakıtı çok, ağır.', 'R: Çalıştırdık. Akort yaparken bile duyuluyor.', 'Arabada V8 var: yan egzozlar takıldı.'],
    ['Turbo dört silindir', 'Hafif ve çevik, devir ister.', 'V: Bir an bekliyor, sonra itiyor. Tam bir davul girişi gibi.', 'Arabada turbo motor var: arka kanat ve hava girişi eklendi.'],
    ['Elektrik motoru', 'Sessiz, menzili planlamak gerekir.', 'P: Ses yok. Üstelik bataryası sahnede amfiyi de besler.', 'Araba elektrikli: egzoz yok, şarj kapağı var.']] },
  { id: 'jant', b: 'kim-7', ad: 'Jant', m: ['U: Çelik jant eğilir, çekiçle düzelir. Alüminyum alaşım hafiftir, darbede çatlayabilir.', 'P: İkisi de metalik bağ. Fark alaşımda.'], q: 'Hangi jantı takalım?', o: [
    ['Alüminyum alaşım', 'Hafif, parlak, nazik.', 'V: Tek elle kaldırdım. Sonra çukur gördüm, içim gitti.', 'Jantlar alüminyum alaşım.'],
    ['Çelik', 'Ağır, sade, yolda onarılır.', 'U: Güzel seçim demem, sağlam seçim derim.', 'Jantlar çelik.']] },
  { id: 'iyilik', b: 'din-4', ad: 'İlk gelir', m: ['P: Bilet satışından az da olsa para kalacak. Bir de Riff\'in yedek gitarı var.', 'U: Birini verebilirsiniz. Hangisinin size daha zor geldiğine de bakın.'], q: 'Ne paylaşılsın?', o: [
    ['Yedek gitar, yeni başlayan bir çocuğa', 'Bir kişiye, elden.', 'R: Verirken elim biraz geç açıldı. Sonra çocuk ilk teli çekti. Tamam dedim.', 'Yedek gitar, yeni başlayan bir çocuğun oldu.'],
    ['Bilet gelirinin yarısı, mahalle kütüphanesine', 'Çok kişiye, adsız.', 'P: Zarfın üstüne isim yazmadık. Kütüphaneci sordu, "bir garajdan" dedik.', 'Bilet gelirinin yarısı kütüphaneye gitti.']] },
  { id: 'sponsor', b: 'biy-5', ad: 'Sponsor', m: ['V: Enerji içeceği firması bütün masrafı ödüyor. Karşılığında kaportada kocaman yazı.', 'P: Etiketi okudum: bir kutuda on küp kadar şeker, bir de kafein. Parasını alsak da içmeyelim.', 'U: Bisikletçi de aradı. Az para veriyor, ama tanıyoruz.'], q: 'Teklife ne diyelim?', o: [
    ['İçecek firmasını kabul edin', 'Para tamam, yazı büyük.', 'V: Işıkları kiraladık. Kaportanın yarısı da artık onların.', 'Sponsor bir içecek firması: kapının arkasında büyük yazısı var.'],
    ['Bisikletçiyle anlaşın', 'Az para, tanıdık yüz.', 'U: Parası az geldi, ama kendisi de geldi. Kablo çekiyor.', 'Sponsor mahalledeki bisikletçi: küçük bir çıkartması var.'],
    ['Sponsor istemeyin', 'Kaporta sizin, bütçe dar.', 'R: Kaporta bizim. Işık olarak da arabanın farlarını kullanacağız.', 'Sponsor yok: kaporta tamamen sizin.']] },
  { id: 'solist', b: 'ing-3', ad: 'Solist', m: ['P: Two singers. Derya is confident and loud. Ece is calm and always on time.', 'R: İkisi de iyi. Bu kötü haber.'], q: 'Mikrofona kim geçsin?', o: [
    ['Derya', 'Güçlü ses, dalgalı ruh hâli.', 'S: Geç kaldım. Ama şarkıyı yolda ezberledim. Dinleyin.', 'Solist Derya: güçlü sesli, biraz geç kalan.'],
    ['Ece', 'Sakin, dakik, söz de yazıyor.', 'S: On dakika erken geldim. İkinci dizede bir hece fazla, düzelttim.', 'Solist Ece: sakin, dakik, söz de yazıyor.']] },
  { id: 'logo', b: 'mat-10', ad: 'Logo', m: ['R: Tek şimşekten üç logo çıktı. Üçü de aynı şekil, yalnız hareketi farklı.', 'U: Kapıya hangisini boyayacağımı söyleyin, boya kuruyor.'], q: 'Kapıya hangi logo?', o: [
    ['Tek şimşek', 'Sade, uzaktan okunur.', 'U: Tek fırça, tek şimşek. Kapı bitti.', 'Kapıda tek şimşek var.'],
    ['Yansımış çift şimşek', 'Simetrik.', 'P: Tam ortadan katlasan üst üste gelir. Katlamayın, kapı o.', 'Kapıda yansımış çift şimşek var.'],
    ['Döndürülmüş üç şimşek', '120 derece aralıkla.', 'V: Kapı dönerken bakınca aynı görünüyor. Kapılar dönmüyor ama olsun.', 'Kapıda döndürülmüş üç şimşek var.']] },
  { id: 'kural', b: 'tar-6', ad: 'Grubun kuralları', m: ['P: Kim ne zaman gelecek, kim ne taşıyacak, her gün tartışılıyor.', 'U: Ya yazarsınız ya da herkesin bildiği bir töre olur. Tarihte ikisi de denenmiş.'], q: 'Kurallar nasıl olsun?', o: [
    ['Yazıp duvara asalım', 'Açık, herkese aynı.', 'V: Madde 1: Geç kalan davulu taşır. Bunu kim yazdırdı?', 'Grubun kuralları duvarda yazılı.'],
    ['Sözlü kalsın, birlikte karar verelim', 'Esnek, konuşmak gerekir.', 'R: Her provadan önce iki dakika konuşuyoruz. Bazen on iki.', 'Grubun kuralları sözlü; kararlar konuşarak alınıyor.']] },
  { id: 'lastik', b: 'fiz-8', ad: 'Lastik', m: ['U: Geniş yol lastiği asfalta iyi yapışır. Dişlisi çamurda ve karda tutunur, asfaltta uğuldar.', 'P: İkisinde de aynı ağırlık, farklı temas.'], q: 'Hangi lastikle gidelim?', o: [
    ['Geniş yol lastiği', 'Asfaltta sessiz ve dengeli.', 'V: Asfaltta neredeyse hiç ses yok. Toprağa çıkmayalım yeter.', 'Yol lastiği takılı.'],
    ['Dişli lastik', 'Toprakta güçlü, asfaltta gürültülü.', 'R: Uğultusu mi notasına yakın. Şarkıya koyarız.', 'Dişli lastik takılı.']] }
];

/* Bölümün görevi | sonundaki sahne. Karara bağlı sahneler aşağıda ayrıca verilir. */
const GOREV = {}, SAHNE = {};
`mat-1|Amfinin gücünü hesapla, komşu polisi bir daha aramasın.|U: Düğmeye kırmızı bant çektim. Bandı geçen, komşuya kendisi gider.
mat-2|Çapraz borunun boyu 5√2 cm. Usta'ya kesebileceği bir sayı ver.|U: Yaklaşık 7,1 dediler, kestim, oturdu. Kök bazen işe yarıyormuş.
mat-3|Konserin yaş sınırını afişe doğru parantezle yaz.|V: Afişe [14, ∞) yazdık. Matbaacı ne olduğunu sordu, anlattım. İlk kez.
mat-4|Parça kutularını ölçülerine göre etiketle.|P: Kutular ayrıldı. √2'lik parça kendi kutusunda, yalnız.
mat-5|Kaporta sacının alanını kafadan hesapla, hesap makinesi yağ içinde.|U: 102'ye 98'lik sac 9996 santimetrekare. Kâğıt bile kullanmadın.
mat-6|Arabayı garajdan çıkaracak rampanın eğimini belirle.|V: Rampa bitti. Önce bisikletle denedim. Sonra bir daha denedim, iş için.
mat-7|Riff'in gitar gövdesini kartona çiz.|R: Şablon tuttu. Köşesi tam (0, 0)'da. Bunu söylediğime inanamıyorum.
mat-8|Prova için stüdyo tut. İki tarife var, bütçe bir tane.|P: Kesişim noktasını deftere yazdım. Bir dahaki tarifede de lazım olur.
mat-9|Çamurluğu taşıyacak üçgeni üç çubukla kur.|U: 30, 40, 50. Bu sefer ölçtüm. Kapandı, hem de gönyesinde.
mat-10|Tek şimşekten grubun logosunu çıkar.|R: Üç taslak, tek şekil. Dönüşüm dedikleri bu.
mat-11|Model arabadan gerçek kapının şablonunu çıkar.|P: Modelde 7 santim, gerçekte 126. Kapı yerine oturdu.
fiz-1|Garajdaki işlerin fizikteki adını bul, dolap ona göre dizilecek.|U: Farlar optikte, vidalar mekanikte. Her şeyi on saniyede buluyorum. Biraz sıkıcı oldu.
fiz-2|İki kişi aynı melodiyi bulduğunu söylüyor. Newton'dan ders çıkar.|P: Karar: altına iki isim de yazılıyor. Newton'la Leibniz bunu yapamadı.
fiz-3|Eski parça listesinde birim yazmıyor. Hangisi santim, hangisi inç?|U: Birimleri yazdık. Bir cıvata az kalsın 2,54 kat büyük geliyordu.
fiz-4|Şasiyi iki iple çekip garajın ortasına al.|V: Aynı yöne çekince geldi. 5 değil 7 birim. Kayıp ikiyi bulduk.
fiz-5|Far kapağı vidasız dursun isteniyor. Mıknatıs yeter mi?|U: Tuttu. Koca Dünya çekiyor, küçük mıknatıs bırakmıyor.
fiz-6|Sürat ile hızı ayır, motor buna göre seçilecek.|U: Radara yakalanmam bir işe yaradı sonunda.
fiz-7|Motorda, tekerde ve telde hangi hareket var, ayır.|R: Teker dönüyor, araba gidiyor, tel titriyor. Üçünü birden duyunca şarkı gibi.
fiz-8|Ağırlığı yere doğru dağıt: lastik seçilecek.|V: Çivili yatağı garaja kurmuyoruz. Sordum, hayır dediler.
kim-1|Raftaki şişeleri ayır: temizlik, boya, yağ.|P: Her şişenin üstünde artık adı var. Volta'nın kolası dâhil.
kim-2|Garajı temizle, hiçbir şeyi karıştırma.|U: Şişeler ayrı raflarda. Duvara da yazdım: Karıştırma.
kim-3|Duvara bir atom çizilecek. Hangi model doğru?|R: Bulutlu olanı çizdim. Volta leke sandı. Modern atom böyle bir şey.
kim-4|Farın gazında elektronlar nerede duruyor, bul.|P: Far yandı. Elektron üst kattan aşağı inerken ışık veriyor.
kim-5|Alaşım listesindeki simgelerin yerini tabloda bul.|U: Al, Mg, Ti. İkisini hurdalıkta buldum. Titanyum dedikleri çakıymış.
kim-6|Akü bağlanacak. Kim elektron verir, kim alır?|V: Akü bağlı, radyo çalıyor. Elektron alışverişi faydalıymış.
kim-7|Metalin neden büküldüğünü öğren, jant seçilecek.|U: Bükülen düzelir. Kırılanı süpürürsün.
kim-8|Cilanın suyu neden ittiğini bul.|R: Kaportada su boncuk boncuk duruyor. Polar olanla olmayan anlaşamıyor.
biy-1|Usta elini kesti. Önce temizlik, sonra tamir.|U: Yıkadım, sardım. 1847'de olsam bana gülerlermiş.
biy-2|Zinciri paslandıran suçluyu deneyle bul.|V: Kavanozlar konuştu: tuzlu su. Kışın bisikleti yıkayacağım. Herhalde.
biy-3|Volta arabaya "yaşıyor" diyor. Kanıta bak.|V: Canlı değilmiş. Ben yine de günaydın diyeceğim.
biy-4|Radyatöre neden su konduğunu öğren.|U: Radyatör dolu. Su ısıyı alır, kendisi zor ısınır. İyi çırak gibi.
biy-5|Enerji içeceği firması aradı. Cevaptan önce etiketi oku.|P: Etiketin en küçük yazısı, en önemli yazısı.
biy-6|Riff ateşlendi. Ne zaman ciddiye alınır, öğren.|R: Doktora gittim, iki gün dinlendim. Prova bensiz yapılmış. Fark edilmemiş.
biy-7|Konser akşamı yemeğinde ne olduğunu ölçerek bul.|P: Ekmek mavi-siyah oldu. O dilimi attık, kalanını yiyoruz.
ede-1|İlk şarkı için şiirden öğren: söylemeden sezdir.|U: "Üzgünüm" yazmamışlar, "farlar söndü" yazmışlar. Olmuş.
ede-2|Şarkı sözünün uyağını kur.|P: Redifi çıkar, altında uyak var. Motor kapağını açmak gibi.
ede-3|Garajı anlatan kısa bir deneme yaz, kapıya asılacak.|P: Yazıyı astık. Postacı okuyup içeri bakmak istedi.
ede-4|Mahalle gazetesi röportaja geliyor. Sorabilecekleri soruları düşün, hazırlan.|P: "Neden garaj?" diye sordular. Usta yirmi dakika anlattı. Açık uçlu soru böyle bir şey.
ede-5|Volta bir şey saklıyor. Kaşağı'yı okumadan karar verme.|V: Hikâye kısa. İnsanda uzun kalıyor.
ede-6|Usta'nın eski grubundan bir fotoğraf var. Anısını dinle.|U: Fotoğraftaki basçı benim. Saçım vardı. Bunu da yazın.
ede-7|Afiş matbaaya gidiyor, yazım yanlışı kalmasın.|V: "Grupu" yazmışım, "grubu" oldu. Matbaaya gitmeden yakaladık.
tar-1|Parçacı bozuk pompa yolladı. Şikâyeti kanıtla yaz.|P: Tarih, fiş, fotoğraf. Yeni pompa yolda. Nanni bizi görse gurur duyardı.
tar-2|Şasinin ruhsatı gerçek mi, sorgula.|P: Kâğıt, mühür ve numara tutuyor. Ruhsat gerçek.
tar-3|Usta'nın ıslanmış defteri açılmıyor. Zarar vermeden oku.|P: Taradık, büyüttük. İlk okunan kelime "yağ". Şiir beklemiyorduk zaten.
tar-4|Garajı bölüştür: kim nerede çalışacak?|U: Herkesin tezgâhı var. Yerleştiler, hemen sınır tartışması başladı.
tar-5|Provayı kim yönetecek? Eskiler nasıl yapmış, bak.|R: Ben yöneteyim dedim. Kurultay topladılar. Kaybettim.
tar-6|Kuralsız garaj yürümüyor. Eski kanunlara bak.|U: Göze göz olmasın da ne olursa olsun.
cog-1|Bu garaj neden burada? Çevresini incele.|P: Ana yola yakın, komşusu az, yokuşun altında. Usta şans diyor, ben mekânsal düşünme.
cog-2|Konser yolunu haritadan oku, dik yerleri işaretle.|V: İzohiplerin sıklaştığı yere "burada itilir" yazdım.
cog-3|Iğdır'daki kuzen yayını izleyecek. Güneş farkını açıkla.|R: Onda karanlık, bizde aydınlık, saat ikimizde de aynı. Kuzen ikna oldu.
cog-4|Arabaya konum cihazı tak, nasıl çalıştığını öğren.|P: Dört uydu tamam. Araba şu anda garajda. Başka nerede olacaktı.
cog-5|Konser günü için havayı oku.|U: Dizim yağmur diyor. Barometre de düşüyor. Ben barometreye inanıyorum.
cog-6|Uzun yol için iki şehrin iklimini karşılaştır.|U: Trabzon'a yağmurluk, Ankara'ya eldiven. Davula yer kalmadı.
cog-7|Dünyada nerede çalınır? İklimleri karşılaştır.|V: Liste hazır: Akdeniz, karasal, Karadeniz. Penguenler sonraya kaldı.
cog-8|Konserin çevreye etkisini azaltacak bir yol bul.|P: Araba dolu gidiyor, afişe otobüs hattını yazdık. Küçük ama sayılır.
ing-1|Başka ülkelerdeki gruplara tanışma mesajı yaz.|R: Scorpions didn't answer. A band from Chile did. They speak Spanish.
ing-2|Prova çizelgesini İngilizce yaz.|V: The schedule says "She wakes up at 11." Hakkımda yazılan tek doğru bilgi.
ing-3|Solist adaylarını doğru kelimelerle tarif et.|P: "What is she like?" dedik, görünüşünü anlattılar. Soruyu yeniden sorduk.
ing-4|Kulis kartlarını hazırla: kim ne iş yapıyor?|U: My card says "mechanic". I added "bassist". In small letters.
din-1|Riff'in gece aklına takılan soruyu konuş.|R: Cevabın tamamını bulmadım. Soruyu deftere yazdım, uyudum.
din-2|Sahne heyecanı var. Hazırlık ile duanın yerini konuş.|V: Önce çalıştım, sonra dua ettim. Bu sıra insanı rahatlatıyor.
din-3|Volta bir söz verdi. Söylemek ile onaylamak arasındaki farkı konuş.|U: Sözünü tuttu, kimse hatırlatmadan.
din-4|Gelirin bir kısmı paylaşılacak. Önce iyiliğin ne olduğuna bak.|U: Ayeti bir daha okuyun. Liste uzun, hiçbiri gösteriş değil.
din-5|Konser alanını kimse istemeden temizle.|V: Camları eldivenle topladık. Kimse görmedi. Zaten öyle olsun istedik.`.split('\n').forEach(s => { const [b, g, m] = s.split('|'); GOREV[b] = g; SAHNE[b] = () => m; });
/* Önceki bir karara göre değişen bölüm sonu sahneleri */
const degisir = (b, karar, l) => { const eski = SAHNE[b]; SAHNE[b] = k => k[karar] == null ? eski(k) : l[k[karar]]; };
degisir('fiz-7', 'motor', ['R: Teker dönüyor, araba gidiyor, tel titriyor. V8 üçünü de bastırıyor.', 'R: Teker dönüyor, araba gidiyor, tel titriyor. Turbo hem dönüyor hem ıslık çalıyor.', 'R: Teker dönüyor, araba gidiyor. Motor sessiz, telin titreşimi ilk kez duyuluyor.']);
degisir('cog-8', 'motor', ['P: V8 çok yakıyor. Tek arabayla gidiyoruz, afişe otobüs hattını yazdık.', 'P: Turbo az yakıyor. Afişe otobüs hattını da yazdık. Küçük ama sayılır.', 'P: Jeneratör kiralamıyoruz, sahneyi arabanın bataryası besliyor.']);
degisir('cog-7', 'mekan', ['V: Dünya turu listesi hazır. Önce tepedeki sahneyi bir dolduralım.', 'V: Dünya turu listesi hazır. Önce depoyu bir dolduralım.']);
degisir('din-5', 'mekan', ['V: Tepedeki çimlerden iki torba cam çıktı, eldivenle topladık. Kimse görmedi. Zaten öyle olsun istedik.', 'V: Deponun önünden iki torba cam çıktı, eldivenle topladık. Kimse görmedi. Zaten öyle olsun istedik.']);
degisir('cog-2', 'mekan', ['V: Tepeye çıkan yolda izohipler sık. Oraya "burada itilir" yazdım.', 'V: Depoya giden yolda yokuş yok, haritada izohip bile geçmiyor. Biraz canım sıkıldı.']);
degisir('ing-4', 'solist', ['U: My card says "mechanic and bassist". Derya\'s card says "singer, usually late".', 'U: My card says "mechanic and bassist". Ece\'s card says "singer and songwriter".']);
degisir('biy-6', 'solist', ['R: Doktora gittim, iki gün dinlendim. Derya benim yerime gitar çalmış. İyiymiş. Bunu bana söylemeseydiniz.', 'R: Doktora gittim, iki gün dinlendim. Ece ilaç saatlerimi yazıp göndermiş.']);
degisir('ede-7', 'sponsor', ['V: "Grupu" yazmışım, "grubu" oldu. İçecek firmasının adını da bizimkinden küçük yazdırdık.', 'V: "Grupu" yazmışım, "grubu" oldu. Bisikletçinin adı da köşede duruyor.', 'V: "Grupu" yazmışım, "grubu" oldu. Afişte bizden başka isim yok.']);
degisir('kim-8', 'logo', ['R: Şimşeğin üstünde su boncuk boncuk duruyor. Cila tuttu.', 'R: İki şimşeğin üstünde de su aynı biçimde boncuklaşıyor. Simetri buraya kadar gelmiş.', 'R: Su, üç şimşeğin arasından akıp gidiyor. Cila tuttu.']);
degisir('din-3', 'amfi', ['U: Volta "Bir daha saklamayacağım," dedi. Amfide zaten saklamamıştı. Sözüne güveniyorum.', 'U: Volta "Bir dahaki sefere önce söyleyeceğim," dedi. Bu sabah kırdığı bardağı kendisi söyledi.']);
degisir('ing-2', 'kural', ['V: The schedule is on the wall. It says "She wakes up at 11." Artık yazılı kural.', 'V: The schedule says "She wakes up at 11." Konuştuk, kimse değiştirmek istemedi.']);

/* Perdeler: n bölüm bitince açılır. s(k) → konuşma satırları */
const PERDE = [
  { n: 0, ad: 'Kepenk', ozet: 'Branda kalkıyor, altından bir şasi çıkıyor.', s: () => ['U: Bu brandayı on yıldır kaldırmadım. Hazır mısınız?', 'V: Altında ne var?', 'U: Şasi. Dört teker, gerisi pas. Gençken bitiremedim.', 'R: Biz bitirsek?', 'U: Bitirin. Araba yürüsün, siz de çalmayı öğrenin. İlk konsere bununla gidersiniz.', 'P: Dokuz ders, bir araba, bir konser. Liste yapıyorum.'] },
  { n: 8, ad: 'Şasi', ozet: 'İlk parçalar tuttu. Grup ilk kez bir şeyi bitirdi.', s: k => ['V: Sallıyorum, sallanmıyor. Şasi tuttu.', 'U: Sevinmeyin, daha işimiz çok.', kr(k.sarki, ['R: Şarkımız da var. "Pas ve Yağmur". Adını arabadan aldı.', 'R: Şarkımız da var. "Kırmızı Çizgi". Arabanın ibresi bir gün oraya gelecek.'], 'R: Şarkı da yok aslında. Ama adımız var: Paslı Vites.'), 'P: Sekiz iş bitti. Önümüzde seçimler de var; bazılarının tek doğrusu yok.', 'U: Doğrusu olmayanda pişman olmayacağınızı seçin.'] },
  { n: 20, ad: 'Motor', ozet: 'Kaporta yükseliyor, prova takvimi doluyor.', s: k => [kr(k.motor, ['U: V8 yerine oturdu. Kaputu kapatmak için iki kişi bastık.', 'U: Turbo yerine oturdu. Kaputun altında hâlâ yer var. Sevmedim, alışırım.', 'U: Elektrik motorunu taktık. Ömrüm yağla geçti, elim temiz kaldı.'], 'U: Motor bölmesi hazır. İçine ne gireceğine siz karar vereceksiniz.'), 'V: Provaya komşu geldi.', 'R: Şikâyete mi?', kr(k.studyo, ['V: Mikrofonu sormaya. Kısık sesle bile temiz duyuluyormuş.', 'V: "Aynı yeri kırk kez çaldınız, sonunda oldu" demeye.'], 'V: Dinlemeye. Şaşırdım, sordum, gerçekten dinlemeye.'), 'P: Konsere kalan iş, biten işten hâlâ fazla. Ama fark kapanıyor.'] },
  { n: 34, ad: 'Prova', ozet: 'Yarıyı geçtiniz. İlk ciddi kavga da burada çıkıyor.', s: k => ['R: Şarkının sonu uzun olsun.', 'V: Kısa olsun.', kr(k.kural, ['P: Duvardaki 4. madde: anlaşmazlıkta ikisi de çalınır, kayda bakılır.', 'P: Kural yazmadık. O zaman oturup konuşuyoruz. Çay koyun.'], 'P: Kuralımız da yok. Yazı tura atmayın lütfen.'), 'R: İkisini de çaldık. Kısa olan iyiydi. Bunu yüksek sesle söylemem.', kr(k.solist, ['S: Söyledin işte. Hadi baştan, bu sefer ben giriyorum.', 'S: Kaydettim. On sekizinci saniyede ikiniz de haklısınız.'], 'V: Bir de şunu söyleyecek biri lazım. Solistimiz yok hâlâ.'), kr(k.amfi, ['U: Volta\'nın onardığı amfi hepinizden temiz çalıyor.', 'U: Volta o amfiyi bozduğunu üç gün saklamıştı. Şimdi yanından ayrılmıyor.'], 'U: Kavga ettiniz, dağılmadınız. Grup dediğin bu.')] },
  { n: 48, ad: 'Son hafta', ozet: 'Afişler asıldı, araba ilk kez garajdan çıkıyor.', s: k => ['U: Kepengi sonuna kadar açın.', kr(k.motor, ['V: V8 ilk seferde çalıştı. Üç sokak ötedeki alarm da.', 'V: Turbo önce sustu, sonra itti. Direksiyonda Usta vardı, kaldırıma çıkmadık.', 'V: Çalıştı mı? ...Çalışmış. Gidiyoruz.'], 'V: Motoru daha seçmedik. İterek çıkardık, sayılır.'), kr(k.lastik, ['P: Asfaltta iyi tutuyor. Toprağa girmeyelim.', 'P: Lastiklerin uğultusu mi notasında. Riff akordu ona göre yaptı.'], 'P: Üstündeki lastikler eski. Yavaş gidin.'), kr(k.mekan, ['P: Tepedeki sahne için hava raporu: yüzde kırk yağmur.', 'P: Depo hazır. Kapısı araba sığacak kadar geniş, ölçtüm.'], 'P: Konser yeri hâlâ açık soru. Afişe "yakında" yazdık.'), kr(k.sponsor, ['R: Işıklar kiralandı. Parayı veren, kaportada adını saydı: üç kez.', 'R: Bisikletçi kabloları çekti. Karşılığında bir bilet istedi, bir tane.', 'R: Işık kiralayamadık. Farları sahneye çevireceğiz.'], 'R: Bütçe son kuruşuna kadar yazıldı. Son kuruş da vidaya gitti.'), 'U: On altı iş kaldı. Eskiden olsa çok derdim.'] },
  { n: 64, ad: 'İlk konser', ozet: 'Sezon sonu.', son: true, s: k => [
    kr(k.motor, ['V: V8\'in sesini iki sokak öteden duymuşlar. Kapıda bekliyorlardı.', 'V: Virajlı yoldan geldik, turbo hiç zorlanmadı. Davul da yerinde duruyor.', 'V: O kadar sessiz geldik ki kimse fark etmedi. Kapıyı kendimiz açtık.'], 'V: Arabayı son iki sokak ittik. Yine de onunla geldik.'),
    k.mekan === 0 ? kr(k.lastik, ['P: Yağmur ikindide başladı, akşama dindi. Çimde biraz kaydık, yere yapışan lastik toprağı sevmiyor.', 'P: Yağmur yolu çamur yaptı. Dişli lastik takılı olmasa hâlâ aşağıdaydık.'], 'P: Yağmur ikindide başladı, akşama dindi. Tepede hava tertemiz.') : k.mekan === 1 ? 'P: Dışarıda yağmur var, içeride duyulmuyor. Depo ağzına kadar dolu.' : 'P: Son gün boş bir okul bahçesi bulduk. Müdür "bir saat" dedi.',
    kr(k.sponsor, ['R: Işıklar kocaman. Sponsorun adı da öyle. Yine de ilk alkış bizim adımıza geldi.', 'R: Bisikletçi en önde. Kabloyu kendi çektiği için gözü hâlâ prizde.', 'R: Işık yok. Arabayı sahnenin karşısına çektik, farlar yandı. Kiralık ışık böyle görünmezdi.'], 'R: Işıkları komşular getirdi. Balkon lambası, el feneri, ne varsa.'),
    kr(k.solist, ['S: Geldim. Evet, dört dakika geç. Mikrofonu ver.', 'S: On dakika önce hazırdım. Nefes alın, dörde kadar sayıyorum.'], 'U: Solist bulamadık, sözleri dördünüz birden söylüyorsunuz. Kötü değil.'),
    kr(k.sarki, ['V: "Pas ve Yağmur". İlk iki dakika kimse kıpırdamadı. Davul girince herkes ayağa kalktı.', 'V: "Kırmızı Çizgi". İlk vuruşta öndekiler bir adım geri gitti, sonra iki adım ileri.'], 'V: Adını koyamadığımız ilk şarkı. Seyirci nakaratı ikinci seferde söyledi.'),
    kr(k.studyo, ['P: Bir yerde girişi kaçırdık. Mikrofon iyi olunca o da net duyuldu. Güldük, devam ettik.', 'P: Mikrofon bir an kesildi. Kimse durmadı; o kadar çalışınca eller biliyor.'], 'P: Bir yerde hepimiz sustuk, sonra aynı anda girdik. Prova değildi, şanstı.'),
    kr(k.amfi, ['U: Volta\'yla onardığımız amfi son şarkıya kadar dayandı. O akşam söylemeseydi tek başıma yapardım.', 'U: Amfi dayandı. Volta her şarkı arasında bana baktı. Ben de başımı salladım.'], 'U: Benim eski amfi bir tamir daha gördü. Şimdi benden iyi durumda.'),
    kr(k.iyilik, ['R: Yedek gitarı verdiğimiz çocuk kapıda beklemiş. Üç akor öğrenmiş, üçünü de çaldı.', 'R: Kütüphaneci geldi. Yeni rafın adı yokmuş, "garaj rafı" diyorlarmış.'], 'R: Kalan bilet parasını kavanoza koyduk. Üstünde "yol" yazıyor.'),
    kr(k.kural, ['V: Çıkışta davulu ben taşıdım. Madde 1. Geç kalmadım bile, alışkanlık.', 'V: Kim neyi taşıyacak diye konuşmadık. Herkes bir ucundan tuttu.'], 'V: Kimse gitmedi, eşyaları birlikte topladık.'),
    kr(k.jant, ['U: Dönüşte çukura girdik, jant çatladı. Alüminyumun huyu bu. Yedeği var.', 'U: Dönüşte çukura girdik, jant eğildi. Çıkarıp düzelttim, on dakika.'], 'U: Dönüşte her çukuru saydım. On bir.'),
    kr(k.logo, ['P: Çocuğun biri kapıdaki şimşeği defterine çizmiş. Tek çizgide.', 'P: Çocuğun biri kapıdaki iki şimşeği defterine çizmiş. Ortasından katlayıp göstermiş.', 'P: Çocuğun biri kapıdaki üç şimşeği defterine çizmiş. Defteri çevire çevire.'], 'P: Kapıda logo yok. Birisi tozuna "Paslı Vites" yazmış. Silmedik.'),
    'U: On yıl brandanın altında durdu. Bu gece yürüdü. Yarın dinlenin, sonra yola bakarız.'] }
];
