/* Coğrafya, 2. dönem: nüfus. Veriler TÜİK (ADNKS 2025, iç göç 2025, doğum 2025) ve BM (WPP 2024) kaynaklıdır, yılı yanında yazar. Biçim: 00-yardimci.js */

B2('cog', { kod: '9.4.1', konu: 'Nüfusun tarihsel değişimi', hafta: 20, ad: 'Milyarların tarihi', merak: 'İnsanlık ilk milyara binlerce yılda, son milyara 11 yılda ulaştı. Ne değişti?',
  gorev: 'Bir nüfus grafiğini oku, artışın nerede ve neden hızlandığını söyle.',
  sahne: 'U: Yol aynı yol, yolcusu çoğaldı. Sayıyı bilmeyen yolu da köprüyü de yanlış yapar.',
  etiket: [['G', 'Birleşmiş Milletler dünya nüfusunun 15 Kasım 2022\'de 8 milyara ulaştığını duyurdu.', 'Gün simgeseldir, tahmine dayanır.'], ['G', 'Dünya nüfusunun 1804 dolayında 1 milyara ulaştığı kabul edilir.', 'O dönemde dünya sayımı yoktu. Bu yıl bir tahmindir.']],
  adim: [
    sohbet('V: şu köprü yetmiyor. yarım saattir sıradayız', 'U: Yapıldığında yeterdi. O zaman bu kadar insan yoktu.', 'P: 1927 sayımında Türkiye 13,6 milyondu. 2025 sonunda 86 milyon', 'R: altı kat', 'P: altıyı biraz geçiyor'),
    kart('Üç büyük sıçrama', '<p><b>Tarıma geçiş:</b> düzenli besin, yerleşik yaşam.<br><b>Sanayi Devrimi:</b> üretim, ulaşım ve temizlik koşulları gelişti, ölümler azaldı.<br><b>1950 sonrası:</b> aşı, antibiyotik, temiz su ve daha verimli tarım yaygınlaştı.</p><p>Son sıçramada nüfusu artıran, doğumların birden artması değil, <b>ölümlerin hızla azalmasıdır</b>.</p>'),
    kart('Milyar milyar', '<p>Milyarın eklenmesi için geçen süre (BM tahminleri):</p><p>1 → 2 milyar: 123 yıl (1804-1927)<br>2 → 3 milyar: 33 yıl (1960)<br>3 → 4 milyar: 14 yıl (1974)<br>7 → 8 milyar: 11 yıl (2011-2022)</p>'),
    tahmin('BM\'ye göre dünya nüfusu bu yüzyılda ne yapacak?', 'Zirve yapıp hafif azalacak', 'Hep aynı hızla artacak', 'Hemen azalmaya başlayacak', 'BM\'nin 2024 tahmini: 2080\'lerin ortasında yaklaşık 10,3 milyar, sonra yavaş bir düşüş. Bu bir tahmindir, varsayımlar değişirse sonuç da değişir.'),
    sirala('Türkiye nüfusu: küçükten büyüğe', ['1927: 13,6 milyon', '1950: 20,9 milyon', '1960: 27,8 milyon', '2025: 86,1 milyon']),
    kart('Grafik nasıl okunur?', '<p>1. Eksenlere ve birime bak: kişi mi, milyon mu, binde mi?<br>2. Zaman aralıkları eşit mi?<br>3. Çizginin <b>dikliği</b> hızı gösterir.</p><p>Hız azalırken nüfus yine <b>artabilir</b>. Araba yavaşlasa da ilerler.</p>'),
    ayir('Nüfusu nasıl etkiler?', { 'Artışı hızlandırır': ['Aşının yaygınlaşması', 'Temiz suya erişim', 'Tarımda verimin artması'], 'Artışı yavaşlatır': ['Salgın', 'Uzun savaş', 'Doğurganlığın düşmesi'] }),
    kart('İki ülkeyi karşılaştır', '<p>Örnek veri: K ülkesinin nüfusu 1990\'da 10, 2020\'de 25 milyon. L ülkesinin nüfusu 1990\'da 50, 2020\'de 55 milyon.</p><p>K 15 milyon, L 5 milyon arttı. K 2,5 katına çıktı, L yalnız 1,1 katına.</p><p>Ülkeleri karşılaştırırken yalnız son nüfusa değil, <b>aynı süredeki değişime</b> bak.</p>'),
    ozet('En hızlı artış 1950 sonrasında.', 'Neden: ölümler hızla azaldı.', 'Artış hızının düşmesi, nüfusun azalması demek değildir.')
  ],
  test: [
    ['1950 sonrasında dünya nüfusunun hızla artmasında en etkili olan hangisidir?', 'Ölüm oranlarının hızla azalması', 'Doğum oranlarının birden iki katına çıkması', 'Kıtalar arası göçlerin artması', 'Kentlerin yüzölçümünün büyümesi', 'Sağlık, beslenme ve temiz su koşulları iyileşti.', 'Doğum oranları birden ikiye katlanmadı, zamanla azaldı.~Göç dünya toplamını değiştirmez, yalnız yer değiştirtir.~Kentin genişlemesi nüfus artışının nedeni değil, sonucudur.', 'yky', 1],
    ['Dünya nüfusu 1960\'ta 3, 1974\'te 4 milyara ulaştı. Bu artış kaç yılda olmuştur?', '14', '34', '24', '4', '1974 − 1960 = 14.', 'Çıkarma işleminde onlukları yanlış aldın.~1974\'ten 1960\'ı çıkar, 1950\'yi değil.~4, milyar sayısıdır. Yıl farkı soruluyor.', 'iio', 1],
    ['Bir ülkede yıllık nüfus artış hızı binde 12\'den binde 5\'e düşüyor. Bu ülkenin nüfusu için ne söylenir?', 'Daha yavaş artmaktadır', 'Azalmaya başlamıştır', 'Hiç değişmemektedir', 'Daha hızlı artmaktadır', 'Hız hâlâ artı, yani nüfus artıyor.', 'Azalması için hızın sıfırın altına inmesi gerekir.~Değişmemesi için hızın sıfır olması gerekir.~Hız düştü, artış yavaşladı.', 'k', 2],
    ['Tarıma geçişin nüfus üzerindeki etkisi hangisidir?', 'Düzenli besin nüfusu artırdı', 'Göçebelik yaygınlaştı', 'Antibiyotik kullanımı başladı', 'Nüfus kentlerden kırlara taşındı', 'Yerleşik yaşam ve depolanan ürün daha çok insanı besledi.', 'Tersine, yerleşik yaşam yaygınlaştı.~Antibiyotikler 20. yüzyılda kullanılmaya başlandı.~O dönemde henüz kentler yoktu.', 'kyy', 1],
    ['BM\'nin 2100 yılı nüfus değerleri için hangisi doğrudur?', 'Varsayımlara dayalı tahmindir', 'Kesinleşmiş sayım sonucudur', 'Yalnız göç verisiyle hesaplanmıştır', 'Bir daha değiştirilemeyecek sonuçtur', 'Doğum, ölüm ve göç hakkındaki varsayımlar değişirse tahmin de değişir.', 'Gelecek sayılamaz, yalnız tahmin edilir.~Doğum ve ölüm varsayımları da kullanılır.~BM tahminlerini yeni verilerle günceller.', 'y', 2]
  ],
  ek: [
    { s: 'Bir ilçenin nüfusu 40 000. Bir yılda 600 doğum, 280 ölüm oluyor. Göç yok. Yıl sonunda nüfus kaç olur?', c: [['nüfus', 40320]], x: 'Doğal artış: 600 − 280 = 320. Nüfus: 40 000 + 320 = 40 320.', y: [[40600, 'Ölümleri çıkarmadın.'], [40880, 'Ölümleri toplama katmışsın, çıkarılması gerekir.'], [320, 'Bu yalnız artış. Başlangıç nüfusuna ekle.']] },
    ['Türkiye\'nin sayım ve kayıt sonuçları (milyon kişi, TÜİK):' + CIZ.sutun([['1927', 13.6], ['1950', 20.9], ['1960', 27.8], ['2025', 86.1]], 'milyon', '1927 13,6 milyon, 1950 20,9 milyon, 1960 27,8 milyon, 2025 86,1 milyon') + 'Hangi yorum doğrudur?', '1950-1960 artışı 1927-1950 artışına yakındır', '1950-1960 arasında nüfus azalmıştır', 'Sütunlar arasındaki yıl farkları eşittir', '2025 nüfusu 1927\'nin yaklaşık üç katıdır', '10 yılda 6,9 milyon, önceki 23 yılda 7,3 milyon. Yani 1950\'lerde artış çok hızlanmış.', '20,9\'dan 27,8\'e çıkmış, artmış.~Aralıklar 23, 10 ve 65 yıl. Eşit değil.~86,1 : 13,6 yaklaşık 6,3 eder.', 'yoi']
  ],
  acik: [
    ['<p>Dünya nüfusunun milyar basamakları (BM tahminleri):</p>' + CIZ.tablo(['Nüfus', 'Yıl'], ['1 milyar', '1804'], ['2 milyar', '1927'], ['3 milyar', '1960'], ['7 milyar', '2011'], ['8 milyar', '2022']) + '<p>a) 1\'den 2 milyara ve 7\'den 8 milyara geçiş kaçar yıl sürmüştür?</p><p>b) Aradaki farkın iki nedenini yazınız.</p>',
      '<p>a) 1927 − 1804 = <b>123 yıl</b>, 2022 − 2011 = <b>11 yıl</b></p><p>b) Aşı ve antibiyotikle <b>ölümler azaldı</b>. Temiz su, temizlik ve <b>tarımsal üretim</b> gelişti. (Nüfus büyüdükçe aynı oranla daha çok kişi eklenmesi de yazılabilir.)</p>',
      [[3, '123 yılı buldum', 0], [3, '11 yılı buldum', 1], [4, 'İki neden yazdım (her biri 2 puan)']], [['1 → 2 milyar (yıl)', 123], ['7 → 8 milyar (yıl)', 11]]]
  ],
  uret: [
    ['artis', 'Doğal nüfus artışı ve hızı', r => {
      const n = r(2, 50) * 10000, d = r(8, 30), o = r(4, 14);
      if (d <= o) return null;
      const b = n / 1000;
      return { s: `Nüfusu ${n.toLocaleString('tr-TR')} olan bir ilçede bir yılda ${(d * b).toLocaleString('tr-TR')} doğum, ${(o * b).toLocaleString('tr-TR')} ölüm oluyor. Doğal artış kaç kişidir? Doğal artış hızı binde kaçtır?`, c: [['kişi', (d - o) * b], ['binde', d - o]], coz: [`Doğal artış = doğum − ölüm = ${(d * b).toLocaleString('tr-TR')} − ${(o * b).toLocaleString('tr-TR')} = ${((d - o) * b).toLocaleString('tr-TR')}`, `Hız = artış : nüfus × 1000 = ${d - o}`], y: [[(d + o) * b, 'Ölümler toplanmaz, çıkarılır.'], [(d - o) / 10, 'Bu yüzde değeri. Binde istendiği için 1000 ile çarp.'], [d, 'Bu yalnız doğum hızı. Ölüm hızını çıkar.']] };
    }]
  ]
});

B2('cog', { kod: '9.4.2', konu: 'Nüfusun dağılışı ve hareketleri', hafta: 22, ad: 'Işıklı kıyı, karanlık dağ', merak: 'Gece haritasında ışıklar neden kıyıda toplanır, içeride seyrekleşir?',
  gorev: 'Haritadaki yoğun ve seyrek yerlerin nedenini söyle, göçün nedenini itici ve çekici diye ayır.',
  sahne: 'U: Kimse durduk yere yola çıkmaz. Bir şey iter, bir şey çeker.',
  etiket: [['G', '2025\'te İstanbul\'da kilometrekareye 2943, Tunceli\'de 11 kişi düştü.', 'TÜİK, Adrese Dayalı Nüfus Kayıt Sistemi, 2025.'], ['G', 'İstanbul 2025\'te hem en çok göç alan hem en çok göç veren ildi.', 'TÜİK, İç Göç İstatistikleri, 2025.']],
  adim: [
    sohbet('R: gece yoldayız. sahilde ışık bitmiyor, dağa dönünce kapkara', 'V: dağda kimse yaşamak istemiyor mu', 'P: isteyen var ama tarım zor, yol zor, iş az. ışık haritası aslında nüfus haritası', 'U: Benzinliği de ona göre planla. Dağda az var.'),
    kart('Yoğunluk nedir?', '<p class="f">nüfus yoğunluğu = nüfus : yüzölçümü</p><p>Birimi kişi/km². Türkiye ortalaması 2025\'te <b>112</b>, İstanbul 2943, Tunceli 11 (TÜİK).</p><p>Nüfusu çok olan yer yoğun olmayabilir. Yüzölçümü büyükse yoğunluk düşük çıkar.</p>'),
    kart('İnsan nereye yerleşir?', '<p><b>Doğal etkenler:</b> iklim, yer şekilleri, su, verimli toprak. Ova ve kıyılar yoğundur. Yüksek dağlar, çöller, kutuplar seyrektir.</p><p><b>Beşerî etkenler:</b> sanayi, ulaşım, ticaret, turizm, eğitim, madenler.</p><p>Dünyada Güney ve Doğu Asya ile Batı Avrupa yoğundur. Sahra, Sibirya, Amazon ve Antarktika seyrektir.</p>'),
    ayir('Hangi tür etken?', { 'Doğal': ['Ilıman iklim', 'Verimli ova', 'Yüksek ve engebeli arazi'], 'Beşerî': ['Liman ve otoyol', 'Fabrikalar', 'Üniversite'] }),
    kart('Göç: iten ve çeken', '<p><b>İtici:</b> işsizlik, kuraklık, savaş, deprem, yetersiz okul ve hastane.<br><b>Çekici:</b> iş, eğitim, sağlık, güvenlik, yakınlara kavuşma.</p><p><b>İç göç</b> ülke sınırları içindedir, ülke toplamını değiştirmez. <b>Dış göç</b> ülkeler arasındadır, toplamı değiştirir.</p><p class="f">net göç = alınan göç − verilen göç</p>'),
    tahmin('İstanbul 2025\'te yaklaşık 330 bin göç aldı, 371 bin verdi. İç göçle nüfusu ne oldu?', 'Azaldı', 'Arttı', 'Değişmedi', '330 − 371 = −41 bin. Net göç eksi. Toplam nüfus yine de artabilir, çünkü doğum ve dış göç de vardır.'),
    esle('Yer ve nedeni', [['Çukurova: yoğun', 'Verimli ova, sanayi'], ['Doğu Karadeniz\'in içi: seyrek', 'Dik ve engebeli arazi'], ['Kocaeli: yoğun', 'Sanayi ve ulaşım'], ['Tuz Gölü çevresi: seyrek', 'Kuraklık']]),
    ozet('Yoğunluk = nüfus : yüzölçümü.', 'Doğal ve beşerî etkenler birlikte çalışır.', 'Net göç = alınan − verilen.')
  ],
  test: [
    ['Hangisi nüfusun dağılışını etkileyen <u>beşerî</u> bir etkendir?', 'Sanayi', 'İklim', 'Yer şekilleri', 'Su kaynakları', 'Sanayiyi insan kurar.', 'İklim doğal bir etkendir.~Dağ ve ovalar doğal etkendir.~Akarsu ve göller doğal etkendir.', 'k', 1],
    ['Tuz Gölü çevresinin seyrek nüfuslu olmasının başlıca nedeni hangisidir?', 'Kuraklık', 'Yüksek dağlar', 'Aşırı yağış', 'Sanayinin yoğunluğu', 'Yıllık yağış çok azdır, tarım sınırlıdır.', 'Yöre düz bir arazidir.~Türkiye\'nin en az yağış alan yerlerindendir.~Yoğun sanayi nüfusu artırır, azaltmaz.', 'y', 1],
    ['Bir il yılda 24 000 göç alıyor, 31 000 göç veriyor. Net göç kaçtır?', '−7000', '+7000', '55 000', '−55 000', '24 000 − 31 000 = −7000.', 'Verilen göç alınandan fazla, sonuç eksi olmalı.~Net göç toplam değil, farktır.~Toplayıp eksi işareti koymuşsun. Fark alınmalı.', 'iri', 1],
    ['A ilinin nüfusu 2 milyon, yüzölçümü 40 000 km². B ilinin nüfusu 600 000, yüzölçümü 3000 km². Hangisi doğrudur?', 'B daha yoğun nüfusludur', 'A daha yoğun nüfusludur', 'İki ilin yoğunluğu eşittir', 'B\'nin nüfusu daha fazladır', 'A: 50 kişi/km², B: 200 kişi/km².', 'A\'nın nüfusu çok ama alanı da çok büyük.~50 ile 200 eşit değildir.~B\'nin nüfusu 600 bin, A\'nınki 2 milyondur.', 'kio', 2],
    ['Hangisi göçün <u>çekici</u> nedenlerindendir?', 'İş olanakları', 'Kuraklık', 'Güvenlik sorunu', 'Okulların yetersizliği', 'Gidilen yerdeki olanaklar çekicidir.', 'Kuraklık insanı bulunduğu yerden iter.~Güvenlik sorunu iter.~Yetersiz okul iter.', 'k', 1]
  ],
  ek: [
    { s: 'Turnede geçtiğimiz ilçenin nüfusu 54 000, yüzölçümü 450 km² (örnek veri). Nüfus yoğunluğu kaç kişi/km²\'dir?', c: [['kişi/km²', 120]], x: '54 000 : 450 = 120 kişi/km². 2025 Türkiye ortalamasının (112) biraz üstünde.', y: [[12, 'Bir sıfır eksik. Bölmeyi kontrol et.'], [1200, 'Bir sıfır fazla. Bölmeyi kontrol et.']] },
    ['Üç yerin özellikleri: <b>K</b> alçak kıyı ovası, liman, fabrikalar. <b>L</b> 2500 m yükseklikte dağlık alan. <b>M</b> yıllık yağışı çok az olan, sulanmayan düzlük. Yoğun nüfus beklenen yer ve gerekçesi hangisidir?', 'K, çünkü ulaşım ve iş olanağı var', 'L, çünkü hava temiz ve serindir', 'M, çünkü arazi düzdür', 'M, çünkü yağış azdır', 'Doğal ve beşerî koşulların ikisi de elverişlidir.', 'Yükseklik ve engebe tarımı ve ulaşımı zorlaştırır.~Düzlük tek başına yetmez, su da gerekir.~Kuraklık nüfusu seyreltir.', 'y']
  ],
  acik: [
    ['<p>2025 yılında üç ilin iller arası göç verileri düşünülüyor (İstanbul değerleri TÜİK\'ten yuvarlanmıştır, öbürleri örnek veridir).</p>' + CIZ.tablo(['İl', 'Aldığı göç', 'Verdiği göç'], ['İstanbul', '330 000', '371 000'], ['P', '45 000', '30 000'], ['R', '9000', '16 000']) + '<p>a) Her ilin net göçünü hesaplayınız.</p><p>b) R ilinden göçün iki itici nedenini tahmin ediniz.</p><p>c) İç göç Türkiye\'nin toplam nüfusunu değiştirir mi? Neden?</p>',
      '<p>a) İstanbul: <b>−41 000</b>, P: <b>+15 000</b>, R: <b>−7000</b></p><p>b) Örneğin <b>iş olanaklarının azlığı</b> ve <b>üniversite ya da hastane yetersizliği</b>. (Kuraklık, engebeli arazi de yazılabilir.)</p><p>c) <b>Değiştirmez</b>. İnsanlar ülke içinde yer değiştirir.</p>',
      [[2, 'İstanbul için −41 000 buldum', 0], [1, 'P için 15 000 buldum', 1], [1, 'R için −7000 buldum', 2], [4, 'İki itici neden yazdım (her biri 2 puan)'], [2, 'Değiştirmediğini nedeniyle yazdım']], [['İstanbul', -41000], ['P', 15000], ['R', -7000]]]
  ],
  uret: [
    ['yogunluk', 'Nüfus yoğunluğu', r => {
      const a = r(2, 60) * 50, y = r(3, 80) * 5, n = a * y;
      return { s: `Yüzölçümü ${a.toLocaleString('tr-TR')} km², nüfusu ${n.toLocaleString('tr-TR')} olan bir ilçenin nüfus yoğunluğu kaç kişi/km²'dir?`, c: [['kişi/km²', y]], coz: ['Yoğunluk = nüfus : yüzölçümü', `${n.toLocaleString('tr-TR')} : ${a.toLocaleString('tr-TR')} = ${y}`], y: [[y * 10, 'Bir sıfır fazla, bölmeyi kontrol et.'], [y / 10, 'Bir sıfır eksik, bölmeyi kontrol et.'], [n - a, 'Çıkarma değil, bölme yapılır.']] };
    }],
    ['netgoc', 'Göçle birlikte nüfus değişimi', r => {
      const d = r(20, 90) * 100, o = r(8, 60) * 100, g = r(10, 120) * 100, v = r(10, 120) * 100;
      if (g === v || d - o + g - v === 0) return null;
      const t = x => x.toLocaleString('tr-TR').replace('-', '−');
      return { s: `Bir ilde bir yılda ${t(d)} doğum, ${t(o)} ölüm oluyor. İl ${t(g)} göç alıyor, ${t(v)} göç veriyor. Net göç ve toplam nüfus değişimi kaçtır? (Azalma için eksi yaz.)`, c: [['net göç', g - v], ['toplam değişim', d - o + g - v]], coz: [`Net göç = ${t(g)} − ${t(v)} = ${t(g - v)}`, `Doğal değişim = ${t(d)} − ${t(o)} = ${t(d - o)}`, `Toplam = ${t(d - o)} + (${t(g - v)}) = ${t(d - o + g - v)}`], y: [[v - g, 'Net göç = alınan − verilen. İşareti ters buldun.'], [g + v, 'Net göç toplam değil, farktır.']] };
    }]
  ]
});

B2('cog', { kod: '9.4.3', konu: 'Demografik dönüşüm ve nüfus piramitleri', hafta: 24, ad: 'Bir ülkenin yaşı', merak: 'Üçgen mi, varil mi? Bir çizim ülkenin geleceğini nasıl anlatır?',
  gorev: 'Bir piramide bakıp ülkenin hangi aşamada olduğunu söyle.',
  sahne: 'U: Gençken üçgendik, şimdi varil olduk. Ülkeden söz ediyorum.',
  etiket: [['G', 'Türkiye\'de 65 yaş ve üstünün payı 2007\'de %7,1, 2025\'te %11,1 oldu.', 'TÜİK, Adrese Dayalı Nüfus Kayıt Sistemi.'], ['G', 'Japonya\'da 2025 sayımında nüfusun %29,4\'ü 65 yaş ve üstündeydi.', 'Japonya nüfus sayımı, 2025.']],
  adim: [
    sohbet('R: dünkü köyde seyircinin çoğu dedeydi', 'V: bugünkü şehirde herkes öğrenci', 'P: iki yerin nüfus piramidini çizsen bambaşka çıkar', 'V: piramit?', 'P: yaşlar üst üste dizilir. solda erkek, sağda kadın'),
    kart('Piramit nasıl okunur?', '<p>Altta çocuklar, üstte yaşlılar vardır. Bir yanda erkek, öbür yanda kadın nüfus gösterilir.</p><p><b>Geniş taban:</b> doğum oranı yüksek.<br><b>Hızla daralan kenar:</b> ölümler yüksek, ömür kısa.<br><b>Daralan taban:</b> doğumlar azalıyor.<br><b>Geniş tepe:</b> yaşlı nüfus çok.</p>'),
    oyun('piramit', 'Doğumu ve ölümü ayarla', 'Doğum ve ölüm hızını değiştir, piramidin biçimini izle. Önce geniş tabanlı bir üçgen, sonra tabanı dar bir biçim elde et.'),
    kart('Demografik dönüşümün aşamaları', '<p><b>1.</b> Doğum yüksek, ölüm yüksek: artış çok az.<br><b>2.</b> Ölüm hızla düşer, doğum yüksek kalır: <b>nüfus hızla artar</b>.<br><b>3.</b> Doğum da düşer: artış yavaşlar.<br><b>4.</b> İkisi de düşük: artış çok az.</p><p>Bazı kaynaklar 5. aşamayı ekler: doğum ölümün altına iner, nüfus azalır.</p>'),
    tahmin('Nüfus en hızlı hangi aşamada artar?', '2. aşama', '1. aşama', '4. aşama', 'Hızı belirleyen doğum ile ölüm arasındaki farktır. 2. aşamada ölüm düşmüş, doğum henüz düşmemiştir. Makas en açık hâlindedir.'),
    kart('Üç ülke', '<p><b>Nijer:</b> 2025\'te ortanca yaş 15,6 (BM tahmini). Nüfusun yarısı bu yaştan küçük. Taban çok geniş.</p><p><b>Türkiye:</b> 2025\'te ortanca yaş 34,9. Taban daralıyor.</p><p><b>Japonya:</b> 2025\'te nüfusun %29,4\'ü 65 yaş ve üstünde. Taban dar, üst bölüm geniş.</p>'),
    sirala('Dönüşümün sırası', ['Doğum ve ölüm yüksek', 'Ölüm hızla düşer', 'Doğum da düşmeye başlar', 'Doğum ve ölüm düşük']),
    ozet('Taban doğumu, tepe yaşlı nüfusu anlatır.', 'En hızlı artış: ölüm düşmüş, doğum yüksek.', 'Türkiye\'de çocuk payı azalıyor, yaşlı payı artıyor.')
  ],
  test: [
    ['Tabanı çok geniş, yukarı doğru hızla daralan bir piramit neyi gösterir?', 'Doğum oranının yüksek olduğunu', 'Yaşlı nüfusun çoğunlukta olduğunu', 'Nüfusun azalmaya başladığını', 'Ortalama ömrün çok uzun olduğunu', 'Taban çocuk nüfusu, yani doğumları gösterir.', 'Yaşlılar piramidin tepesindedir, tepe dar.~Geniş taban artan nüfusa işarettir.~Hızla daralan kenar, ömrün kısa olduğunu gösterir.', 'k', 1],
    ['Demografik dönüşümün 2. aşamasında nüfus neden hızla artar?', 'Ölüm düşer, doğum yüksek kalır', 'Doğum düşer, ölüm yüksek kalır', 'Doğum da ölüm de yüksektir', 'Doğum da ölüm de düşüktür', 'Doğum ile ölüm arasındaki fark en büyüktür.', 'Bu durumda nüfus azalırdı.~Bu 1. aşamadır, artış çok azdır.~Bu 4. aşamadır, artış çok azdır.', 'k', 1],
    ['Bir ülkede doğum hızı binde 9, ölüm hızı binde 8. Bu ülke hangi aşamaya yakındır?', '4. aşama', '1. aşama', '2. aşama', '3. aşamanın başı', 'İkisi de düşük ve birbirine yakın.', '1. aşamada ikisi de yüksektir.~2. aşamada doğum ölümden çok daha yüksektir.~3. aşamanın başında doğum hâlâ yüksektir.', 'y', 2],
    ['Bir piramitte 20-34 yaş basamakları erkek tarafında belirgin biçimde uzun. En olası neden hangisidir?', 'Çalışmak için gelen erkek göçü', 'Doğum oranının son yıl düşmesi', 'Kadınların daha uzun yaşaması', 'Yaşlı nüfusun artması', 'Belli bir yaşta ve cinsiyette yığılma genellikle göçle açıklanır.', 'Son yılın doğumu yalnız en alt basamağı etkiler.~Bu etki en üst basamaklarda görülür.~Yaşlı nüfus üst basamaklardadır.', 'y', 2],
    ['Türkiye\'nin piramidinde son yıllarda gözlenen değişim hangisidir?', 'Taban daralmakta, tepe genişlemekte', 'Taban genişlemekte, tepe daralmakta', 'Bütün basamaklar aynı kalmakta', 'Yalnız erkek tarafı uzamakta', '0-14 yaş payı azalırken 65 yaş üstü payı artıyor.', 'Çocukların payı artmıyor, azalıyor.~Yaş gruplarının payları değişiyor.~Değişim iki cinsiyette de görülür.', 'y', 1]
  ],
  ek: [
    ['Bir belediye, ilçe piramidinin tabanının hızla daraldığını, tepesinin genişlediğini görüyor. Önümüzdeki yıllar için hangi plan bu veriye en uygundur?', 'Yaşlı bakım hizmetlerini artırmak', 'İlkokul sayısını iki katına çıkarmak', 'Çocuk hastanesini büyütmek', 'Var olan yaşlı evlerini kapatmak', 'Yaşlı nüfus artıyor, çocuk nüfus azalıyor.', 'Taban daraldığı için öğrenci sayısı azalacaktır.~Çocuk sayısı azalıyor.~Yaşlı nüfus artarken gereksinim de artar.', 'y'],
    ['Yaş gruplarının payı (%):' + CIZ.tablo(['Yıl', '0-14', '15-64', '65+'], ['Türkiye 2007', '26,4', '66,5', '7,1'], ['Türkiye 2025', '20,4', '68,5', '11,1']) + 'Hangisi bu tablodan <u>çıkarılamaz</u>?', '2025\'te toplam nüfus azalmıştır', '65 yaş ve üstünün payı artmıştır', 'Çocukların payı 6 puan azalmıştır', '15-64 yaşın payı 2 puan artmıştır', 'Tablo payları verir, toplam nüfusu vermez.', 'Çıkarılır: 7,1\'den 11,1\'e çıkmış.~Çıkarılır: 26,4 − 20,4 = 6.~Çıkarılır: 68,5 − 66,5 = 2.', 'o']
  ],
  acik: [
    ['<p>Üç ülkenin verileri (örnek veri):</p>' + CIZ.tablo(['Ülke', 'Doğum hızı', 'Ölüm hızı', '0-14 yaş payı'], ['K', 'binde 42', 'binde 10', '%47'], ['L', 'binde 17', 'binde 6', '%26'], ['M', 'binde 7', 'binde 11', '%12']) + '<p>a) Her ülkenin doğal artış hızını hesaplayınız.</p><p>b) Hangisinin piramidi geniş tabanlı üçgene, hangisininki dar tabanlı biçime benzer?</p><p>c) K ülkesini demografik dönüşümün hangi aşamasına yerleştirirsiniz? Gerekçe yazınız.</p>',
      '<p>a) K: <b>binde 32</b>, L: <b>binde 11</b>, M: <b>binde −4</b></p><p>b) Geniş taban: <b>K</b>. Dar taban: <b>M</b>.</p><p>c) <b>2. aşama</b>. Ölüm hızı düşmüş, doğum hızı hâlâ çok yüksek. Aradaki fark büyük.</p>',
      [[1, 'K için 32 buldum', 0], [1, 'L için 11 buldum', 1], [2, 'M için −4 buldum', 2], [3, 'K ve M\'nin piramitlerini doğru yazdım'], [3, '2. aşamayı gerekçesiyle yazdım']], [['K (binde)', 32], ['L (binde)', 11], ['M (binde)', -4]]]
  ]
});

B2('cog', { kod: '9.4.4', konu: 'Nüfus politikaları', hafta: 26, ad: 'Çok mu, az mı?', merak: 'Aynı ülke bir dönem doğumu azaltmaya, başka bir dönem artırmaya neden çalışır?',
  gorev: 'Bir ülkenin nüfus verisine bakıp hangi sorunla karşılaştığını ve hangi politikayı seçebileceğini söyle.',
  sahne: 'U: Masada herkes ayrı konuştu, veriler aynıydı. İyi tartışma böyle olur.',
  etiket: [['G', 'Türkiye 1965\'te 557, 1983\'te 2827 sayılı Nüfus Planlaması Hakkında Kanun\'u çıkardı.', 'İkinci kanun birincinin yerine geçti.'], ['G', 'Çin 2016\'da tek çocuk uygulamasını bitirdi, 2021\'de üç çocuğa izin verdi.', 'Uygulama 1979-1980\'de başlamıştı.']],
  adim: [
    sohbet('V: girdiğimiz köyün okulu kapanmış. bahçesinde prova yaptık', 'R: çocuk kalmamış', 'P: bir önceki şehirde okullar iki vardiyaydı', 'U: Biri çocuk arıyor, biri sıra. Aynı çözüm ikisine de olmaz.'),
    kart('Hızlı artış: fırsat ve sorun', '<p><b>Fırsat:</b> genç iş gücü, büyüyen pazar.</p><p><b>Sorun:</b> okul, konut ve hastane yetişmez. İş bulmak zorlaşır, kaynaklara baskı artar, kente göç hızlanır.</p><p>Hangisinin ağır basacağı eğitime, üretime ve planlamaya bağlıdır.</p>'),
    kart('Yavaş artış: fırsat ve sorun', '<p><b>Fırsat:</b> kişi başına düşen hizmet artabilir. Çalışma çağının payı yüksekse <b>demografik fırsat penceresi</b> açılır.</p><p><b>Sorun:</b> zamanla iş gücü azalır, emeklilik ve sağlık harcamaları artar, bazı okullar boşalır.</p><p>Türkiye\'de 15-64 yaşın payı 2025\'te %68,5\'ti (TÜİK).</p>'),
    kart('Üç tür politika', '<p><b>Artışı hızlandıran:</b> doğum yardımı, ebeveyn izni, kreş desteği.<br><b>Artışı yavaşlatan:</b> aile planlaması, bilgilendirme. Bazı ülkelerde sınırlama da uygulandı.<br><b>Niteliği geliştiren:</b> eğitim, sağlık, meslek edindirme.</p><p>Ülkeler göç kurallarını da nüfus politikası olarak kullanır.</p>'),
    tahmin('Toplam doğurganlık hızı Türkiye\'de 2025\'te 1,42. Nüfusun kendini yenilemesi için kaç gerekir?', 'Yaklaşık 2,1', 'Yaklaşık 1,0', 'Yaklaşık 3,5', 'Buna yenilenme düzeyi denir: iki ebeveynin yerine iki çocuk ve küçük bir pay. 1,42 bunun altında. Nüfus yine de bir süre artabilir, çünkü genç yaşta çok insan vardır.'),
    kart('Türkiye\'nin değişen politikası', '<p><b>Cumhuriyet\'in ilk yılları:</b> savaşlardan sonra nüfusun artması desteklendi.<br><b>1965:</b> 557 sayılı kanunla nüfus planlaması dönemi başladı.<br><b>1983:</b> 2827 sayılı kanun onun yerine geçti.<br><b>Son yıllar:</b> doğurganlık düşünce doğumu destekleyen uygulamalar öne çıktı.</p>'),
    ayir('Hangi politika?', { 'Artışı hızlandırma': ['Doğum yardımı', 'Kreş desteği'], 'Artışı yavaşlatma': ['Aile planlaması hizmeti', 'Az çocuğu özendirme'], 'Niteliği geliştirme': ['Meslek eğitimi', 'Okul süresini uzatma'] }),
    ozet('Politika, eldeki soruna göre değişir.', 'Yenilenme düzeyi yaklaşık 2,1 çocuk.', 'Veri aynı olsa da çözüm tartışılır. Gerekçeni veriye bağla.')
  ],
  test: [
    ['Hangisi nüfus artış hızını <u>yükseltmeye</u> yönelik bir uygulamadır?', 'Doğum yardımı yapmak', 'Aile planlamasını yaygınlaştırmak', 'Çocuk sayısını sınırlamak', 'Az çocuklu aileleri özendirmek', 'Çocuk sahibi olmanın maliyetini azaltmayı amaçlar.', 'Aile planlaması genellikle artışı yavaşlatmak için kullanılır.~Sınırlama artışı yavaşlatır.~Az çocuğu özendirmek artışı yavaşlatır.', 'k', 1],
    ['Hızla artan bir nüfusun kısa sürede yol açabileceği sorun hangisidir?', 'Okul ve konut yetersizliği', 'Çalışacak genç bulunamaması', 'Okulların öğrencisiz kalması', 'Yaşlı nüfusun payının artması', 'Hizmetler nüfusla aynı hızda büyümeyebilir.', 'Hızlı artışta genç nüfus çoktur.~Öğrenci sayısı artar, okullar dolar.~Hızlı artan nüfusta payı artan yaşlılar değil, çocuklardır.', 'k', 1],
    ['Çalışma çağındaki nüfusun payının yüksek olduğu dönem neden "fırsat penceresi" diye adlandırılır?', 'Üreten sayısı, bakılana göre çoktur', 'Çocukların payı en yüksek düzeydedir', 'Yaşlıların payı en yüksek düzeydedir', 'Nüfus artış hızı en yüksek düzeydedir', 'Fırsat kendiliğinden değerlendirilmez. İş ve eğitim gerekir.', 'Çocuk payı yüksekse çalışana düşen yük artar.~Yaşlı payı yüksekse çalışana düşen yük artar.~Hızlı artış daha erken bir aşamada görülür.', 'k', 2],
    ['Bir ülkede doğurganlık hızı uzun süredir 2,1\'in altında. Göç yoksa uzun vadede ne beklenir?', 'Nüfusun yaşlanması ve azalması', 'Nüfusun gençleşip hızla artması', 'Nüfusun yapısının hiç değişmemesi', 'Okul gereksiniminin sürekli artması', 'Her kuşak bir öncekinden küçük olur.', 'Gençleşme için doğumların artması gerekir.~Doğum azaldıkça yaş yapısı değişir.~Çocuk sayısı azaldıkça okul gereksinimi azalır.', 'k', 2],
    ['Çin\'in tek çocuk uygulamasından önce iki, sonra üç çocuğa geçmesi neyi gösterir?', 'Politikaların koşullara göre değiştiğini', 'Nüfus politikalarının hiç etkisi olmadığını', 'Bütün ülkelerin aynı politikayı uyguladığını', 'Nüfusun yalnız göçle değiştiğini', 'Başta hızlı artış, sonra yaşlanma ve düşük doğum gündemdeydi.', 'Etki yok demek için veri gerekir. Örnek yalnız politikanın değiştiğini gösterir.~Örnek tek bir ülkeyi anlatıyor.~Söz konusu uygulama göçle değil, doğumla ilgilidir.', 'y', 2]
  ],
  ek: [
    ['Bir kasabada beş yılda öğrenci sayısı 900\'den 540\'a inmiş, 65 yaş üstü iki katına çıkmış (örnek veri). Gençlerin çoğu iş için gitmiş. Hangi öneri sorunun <u>nedenine</u> yöneliktir?', 'Kasabada iş olanağı oluşturmak', 'Boşalan sınıfları başka işte kullanmak', 'Öğrencileri tek binada toplamak', 'Sağlık ocağına yatak eklemek', 'Gençler iş için gidiyor. Göçün nedeni iş eksikliğidir.', 'Bu, sonucu yönetir. Göçü durdurmaz.~Bu da boşalmanın sonucuna uyum sağlamaktır.~Yaşlılar için yararlıdır ama göçün nedenini değiştirmez.', 'o'],
    { s: 'Türkiye\'de 2025\'te çalışma çağındaki 100 kişiye 29,7 çocuk ve 16,2 yaşlı düşüyordu (TÜİK). Toplam bağımlı kişi sayısı kaçtır?', c: [['100 kişiye düşen', 45.9]], x: '29,7 + 16,2 = 45,9. Buna toplam yaş bağımlılık oranı denir.', y: [[13.5, 'Fark aldın. İki grup birlikte bağımlı nüfusu oluşturur, toplanır.'], [29.7, 'Bu yalnız çocuklar. Yaşlıları da ekle.'], [54.1, '100\'den çıkarmışsın. İstenen, 100 çalışma çağı kişisine düşen bağımlı sayısı.']] }
  ],
  acik: [
    ['<p>İki ülkenin verileri (örnek veri):</p>' + CIZ.tablo(['Ülke', 'Doğurganlık hızı', '0-14 yaş', '65+ yaş'], ['X', '5,1', '%43', '%3'], ['Y', '1,3', '%12', '%27']) + '<p>a) Her ülkenin karşılaşabileceği birer sorunu yazınız.</p><p>b) Her ülke için bir politika öneriniz ve veriyle gerekçelendiriniz.</p><p>c) İki ülke için de yararlı olabilecek, niteliğe yönelik bir politika yazınız.</p>',
      '<p>a) X: <b>okul, konut ve iş yetersizliği</b>. Y: <b>iş gücünün azalması</b>, emeklilik ve sağlık harcamalarının artması.</p><p>b) X: aile planlaması ve kız çocukların eğitimi, çünkü doğurganlık 5,1 ile yenilenme düzeyinin çok üstünde. Y: kreş desteği ve ebeveyn izni ya da planlı göç, çünkü doğurganlık 1,3 ve nüfusun %27\'si yaşlı.</p><p>c) <b>Eğitim ve meslek edindirme</b> (sağlık hizmetlerini geliştirme de olur). Veriye dayanan başka öneriler de kabul edilir.</p>',
      [[3, 'İki ülkenin sorununu doğru yazdım'], [5, 'İki politikayı tablodaki veriyle gerekçelendirdim'], [2, 'Niteliğe yönelik bir politika yazdım']]],
    ['<p>"Nüfus artış hızı düşen her ülkenin nüfusu azalır."</p><p>a) Bu ifade doğru mudur? Gerekçenizi yazınız.</p><p>b) Türkiye\'nin nüfusu 2025\'te binde 5 artmıştır, 2025 doğurganlık hızı 1,42\'dir. Doğurganlık yenilenme düzeyinin altındayken nüfus nasıl artabilir?</p>',
      '<p>a) <b>Yanlıştır</b>. Hız düşse de sıfırın üstündeyse nüfus artar, yalnız daha yavaş artar.</p><p>b) Geçmişteki yüksek doğumlar nedeniyle <b>genç ve doğurgan yaşta çok insan</b> vardır, doğum sayısı ölümden fazla kalır. <b>Dış göç</b> de nüfusu artırabilir.</p>',
      [[2, 'İfadenin yanlış olduğunu yazdım'], [3, 'Hız artıyken nüfusun arttığını açıkladım'], [5, 'Nedenini genç yaş yapısı, doğum-ölüm farkı ya da dış göçle açıkladım']]]
  ]
});
