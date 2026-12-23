/* Hikâyelerdeki iddialar. Satır: bölüm|G ya da R|iddia|kaynak ve kısa not. G gerçek, R rivayet.
   Grubun kendisi ve konuşmaları her bölümde kurgudur; ekran bunu kendisi yazar. */
const ETIKET = {};
`mat-1|G|30 desibel artış, ses gücünde 1000 kattır|Desibel tanımı gereği her 10 desibel 10 kattır. Kulak bunu 1000 kat değil, çok daha az artmış gibi duyar.
mat-2|G|√9 ile 9 üssü 1/2 aynı sayıdır|Matematik tanımı.
mat-3|G|Köşeli parantez ucu içeri alır, yuvarlak dışarıda bırakır|Matematikte kullanılan ortak gösterim.
mat-4|G|√2 kesir olarak yazılamaz|Eski Yunan'dan beri bilinen, ispatı olan bir sonuç.
mat-4|R|Hippasos bunu bulduğu için denizde boğuldu|Olaydan yüzyıllar sonra yazan Iamblikhos birbirini tutmayan hikâyeler aktarır. Boğulmanın √2 ile ilgili olduğu da kesin değildir.
mat-5|G|99 · 101 = 100² − 1² = 9999|Özdeşlikten hesaplanır.
mat-6|G|Rampanın dikliğini eğim (a) belirler|Doğrusal fonksiyonun tanımı.
mat-7|G|Flying V, V biçiminde gövdesi olan gerçek bir gitardır|Gibson, 1958. Sapı yukarıdayken V ters durur; baş aşağı çevrilince mutlak değer grafiğine benzer. Bu benzetmeyi biz kurduk.
mat-8|G|İki tarifenin 3 saatte eşitlenmesi|200 · 3 = 300 + 100 · 3 = 600. Stüdyolar kurgu, hesap gerçek.
mat-9|G|30, 40 ve 80'lik üç borudan üçgen olmaz|30 + 40 = 70, 80'den küçük. Üçgen eşitsizliği.
mat-10|G|Paralel iki aynada iki yansıma, öteleme eder|Geometrik dönüşümlerin bilinen sonucu.
mat-11|G|1/18 modelde 126 cm'lik kapı 7 cm olur|126 / 18 = 7. Ölçek hesabı.
mat-11|R|Thales piramidin yüksekliğini gölgesinden buldu|Bunu Thales'ten yüzyıllar sonra yaşayan yazarlar anlatır (Plinius, Plutarkhos, Diogenes Laertios). Yöntem doğrudur, olayın yaşandığı kesin değildir.
fiz-1|G|Brian May astrofizik doktorasını yaklaşık 30 yıl sonra bitirdi|Imperial College London, 2007. Tezi, Güneş Sistemi'ndeki tozun hareketiyle ilgilidir.
fiz-2|G|Newton, Hooke ve Leibniz'le öncelik kavgası yaşadı|Mektuplar ve Royal Society'nin 1712 tarihli raporu durur. Bugün kalkülüsü ikisinin ayrı ayrı geliştirdiği kabul edilir.
fiz-2|R|Newton'un kafasına elma düştü|Newton, düşen bir elmayı görüp düşündüğünü arkadaşlarına anlatmıştır (Stukeley, 1752). Kafasına düştüğü sonradan eklenmiştir.
fiz-3|G|Mars Climate Orbiter birim uyuşmazlığı yüzünden kayboldu|NASA inceleme kurulu raporu, Kasım 1999: bir yazılım pound-kuvvet, diğeri newton kullandı. 327 milyon dolar, birlikte planlanan iki aracın toplam maliyetidir.
fiz-4|G|3 ve 4 birimlik dik kuvvetlerin bileşkesi 5'tir|Pisagor bağıntısı: 9 + 16 = 25.
fiz-5|G|Doğada dört temel kuvvet bilinir, en zayıfı kütle çekimidir|Bugünkü fiziğin kabulü.
fiz-6|G|Ortalama sürat ile anlık sürat farklıdır|Radar anlık sürati ölçer. Usta'nın cezası kurgu.
fiz-7|G|Öteleme, dönme ve titreşim ayrı hareket türleridir|Fizik tanımı.
fiz-8|G|Çok çivili yatak batmadan taşıyabilir|Fizik gösterilerinde yapılır: ağırlık çok sayıda uca yayılınca basınç düşer. Evde denenmez, düzeneği uzmanlar kurar.
kim-1|G|Su ve tuz da kimyasal maddedir|Kimyanın tanımı: her madde kimyasaldır.
kim-2|G|Çamaşır suyu ile tuz ruhu karışınca klor gazı çıkar|Zehirlidir. Türkiye'de zehirlenmede 114 (UZEM) ya da 112 aranır.
kim-3|G|Atom modeli Dalton'dan bugüne birkaç kez değişti|Dalton 1803-1808, Thomson 1904, Rutherford 1911, Bohr 1913, ardından modern atom teorisi.
kim-4|G|Elektronlar önce düşük enerjili orbitallere yerleşir|Aufbau ilkesi. Otel benzetmesi kurgu.
kim-5|G|Mendeleyev bulunmamış elementler için boş yer bıraktı|1871'de özelliklerini tahmin etti; galyum 1875'te, germanyum 1886'da bulundu ve tahminlere çok yakın çıktı.
kim-6|G|Flor, elektronegatifliği en yüksek elementtir|Pauling ölçeği. Fransiyum çok az bulunur ve en uzun ömürlü izotopunun yarı ömrü yaklaşık 22 dakikadır.
kim-7|G|Metal bükülür, tuz kristali kırılır|Metalik ve iyonik bağın farkı.
kim-8|G|Ametaller elektronlarını ortak kullanır|Kovalent bağın tanımı.
biy-1|G|Semmelweis el yıkatınca ölümler hızla azaldı|Viyana, 1847: klorlu suyla el yıkama. Karşı çıkışın nedenleri bugün de tartışılır; kimi tarihçiler karakterinin ve anlatma biçiminin de payı olduğunu söyler.
biy-1|G|Fleming penisilini küflenen bir kapta fark etti|Londra, 1928. İlaca dönüşmesini Florey, Chain ve ekipleri sağladı.
biy-2|G|Kontrollü deneyde bir seferde tek değişken değişir|Bilimsel yöntem. Paslı zincir kurgu.
biy-3|G|Hareket etmek ve enerji harcamak, canlı olmaya yetmez|Canlıların ortak özellikleri birlikte aranır.
biy-4|G|Bazı böcekler su yüzeyinde yürür, 100 metreyi geçen ağaçlar vardır|Yüzey gerilimi ve kohezyon. Bilinen en uzun ağaç, ABD'de 115 metreyi aşan bir sekoyadır.
biy-5|G|Nişasta da selüloz da glikozdan yapılır|İnsanda selülozu kesen enzim yoktur.
biy-6|G|Yumurta pişince proteini bozulur|Denatürasyon. Yüksek ateş tehlikelidir ve doktora gidilir; tek nedeni enzimler değildir.
biy-7|G|İyot nişastayla mavi-siyah renk verir|Laboratuvarda kullanılan ayıraç. İyot damlatılan yiyecek yenmez.
ede-1|G|Iron Maiden, Coleridge'in şiirini şarkı yaptı|"Rime of the Ancient Mariner", Powerslave albümü, 1984. Şiir ilk kez 1798'de basıldı.
ede-1|G|"Ağır ağır çıkacaksın bu merdivenlerden"|Ahmet Haşim, "Merdiven". Merdivenin ömrü sezdirdiği yaygın bir yorumdur; tek doğru yorum değildir.
ede-2|G|Redif ve uyak ayrı şeylerdir|Şiir bilgisi. Yağmurlu dizeler kurgu.
ede-3|G|Montaigne "Denemeler"i 1580'de yayımladı|Türe adını veren kitap. Yazıların çoğunu evinin kulesindeki kütüphanesinde yazdı.
ede-4|G|Mülakat hazırlık ister|Tür bilgisi. Volta'nın röportajı kurgu.
ede-5|G|"Kaşağı" Ömer Seyfettin'in bir hikâyesidir|İçindeki olay ve kişiler edebî bir kurmacadır.
ede-6|G|Yarışmaya 724 şiir geldi, Mehmet Âkif ödülü bağışladı|TDV İslâm Ansiklopedisi, "İstiklâl Marşı". 500 lirayı yoksul kadın ve çocuklara iş öğreten Dârülmesâi'ye verdi.
ede-6|R|O sırada giyecek paltosu bile yoktu|Çok anlatılır, ama anlatımlar sonradan aktarılmıştır.
ede-7|G|"Kitap" ek alınca "kitabı" olur, "saç" ise "saçı" kalır|Türkçenin ses kuralları ve istisnaları.
tar-1|G|Nanni'nin bakır tüccarı Ea-nasir'e şikâyet mektubu|Ur, yaklaşık MÖ 1750. Kil tablet British Museum'dadır. Konuşmadaki alıntı özettir.
tar-2|G|Stern dergisi sahte Hitler günlüklerini yayımladı|1983. Dergi 9,3 milyon mark ödedi. Alman Federal Arşivi incelemesinde kâğıdın savaş sonrasına ait olduğu ortaya çıktı.
tar-3|G|Kapalı bir Herculaneum tomarından ilk kelime okundu|Vesuvius Challenge, Ekim 2023. Kelime Yunanca "porphyras", yani mor. Okuyan öğrenci Luke Farritor; Youssef Nader da aynı kelimeyi ayrı olarak buldu.
tar-4|G|Çatalhöyük'te sokak yoktu, evlere damdan girilirdi|UNESCO Dünya Mirası kaydı. Ölülerin ev tabanına gömüldüğünü kazılar gösterdi.
tar-4|G|Göbeklitepe'yi avcı-toplayıcılar yaptı|UNESCO kaydı: MÖ 10. ve 9. binyıl.
tar-5|G|Kadeş'te iki taraf da kendini galip saydı|Mısır tapınak yazıtları ve Hitit belgeleri. Barış antlaşması yaklaşık MÖ 1259.
tar-5|R|Mete Han'ın ıslık çalan okla askerini eğitmesi|Olaydan yaklaşık yüz yıl sonra yazan Çinli tarihçi Sima Qian anlatır. Başka kaynakla doğrulanmamıştır.
tar-6|G|Hammurabi'de yapı ustasına ölüm cezası vardır|Kanunun 229. maddesi: ev çöker ve sahibi ölürse. Metin, Louvre'daki taşta durur.
tar-6|G|Plebler yazılı kanun istedi|On İki Levha Kanunları, yaklaşık MÖ 450. İlk dönem Roma tarihi sonradan yazıldığı için ayrıntıları tartışılır.
cog-1|G|Eratosthenes Dünya'nın çevresini gölgeden hesapladı|MÖ 3. yüzyıl. Kendi kitabı kayıp, yöntemi Kleomedes aktarır. Ne kadar yakın bulduğu, kullandığı ölçünün bugün bilinmeyen uzunluğuna bağlıdır.
cog-2|G|Afrika, Grönland'ın yaklaşık 14 katıdır|Yaklaşık 30,4 milyon km² ve 2,2 milyon km². Merkatör haritası kutuplara yakın yerleri büyütür.
cog-3|G|Türkiye'nin doğusu ile batısı arasında 76 dakika vardır|45 − 26 = 19 meridyen, 19 · 4 = 76.
cog-4|G|GPS konum için en az dört uydu kullanır|Üçü konum, biri saat hatası için.
cog-5|G|Kocakarı soğukları halk takviminde yer alır|Mart ortasındaki soğuk günlere verilen ad. Gözleme dayanır, tahmin yöntemi değildir. Dizin sızlaması da hava tahmini sayılmaz.
cog-6|G|İklim sisteminin beş bileşeni vardır|Atmosfer, hidrosfer, litosfer, kriyosfer, biyosfer.
cog-7|G|Metallica Antarktika'da kulaklıkla dinlenen bir konser verdi|8 Aralık 2013, Carlini Üssü. Guinness kaydı: yedi kıtada da çalan ilk grup.
cog-8|G|Tambora patlaması 1816'yı "yazsız yıl" yaptı|Patlama Nisan 1815'tedir. Frankenstein o yaz Cenevre Gölü kıyısındaki korku hikâyesi oyununda doğdu, 1818'de basıldı.
ing-1|G|Scorpions Almanya'dan, Sepultura Brezilya'dan, Iron Maiden İngiltere'den|Hannover, Belo Horizonte, Londra.
ing-2|G|he, she, it ile fiile -s gelir|Dil bilgisi kuralı.
ing-3|G|"look like" görünüşü, "be like" kişiliği sorar|Dil bilgisi. İki solist adayı da kurgu.
ing-4|G|"What do you do?" meslek sorar|Günlük kullanım.
din-1|G|Mükellef olmak için akıl ve ergenlik gerekir|Fıkıh tanımı.
din-2|G|"Önce onu bağla, sonra tevekkül et"|Hadis: Tirmizî, Sıfatü'l-kıyâme, 60.
din-3|G|İman, "kalp ile tasdik, dil ile ikrar" diye tanımlanır|Kelam kitaplarındaki yaygın tanım.
din-4|G|Asıl iyiliğin ne olduğunu sayan ayet|Kur'an, Bakara suresi, 177. ayet.
din-5|G|Yoldan zarar vereni kaldırmak sadakadır|Hadis: Müslim, Zekât, 56.`.split('\n').forEach(s => { const [b, t, i, n] = s.split('|'); (ETIKET[b] ||= []).push({ t, i, n }); });
