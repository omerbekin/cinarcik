/* Matematik, 28-36. hafta: istatistiksel araştırma ve olasılık. Biçim: 00-yardimci.js
   Çeyrekler: veri sıralanır, ortanca alt ve üst yarıya katılmaz, her yarının ortancası çeyrektir. */
{
  const v = x => String(Math.round(x * 1e4) / 1e4).replace('.', ',').replace('-', '−');
  const sek = (w, h, ic, ad) => `<div class="cizim sekil"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad}">${ic}</svg></div>`;
  /* Kutu grafiği: satırlar [ad, en küçük, alt çeyrek, ortanca, üst çeyrek, en büyük]; eksen a'dan b'ye, k aralıkla */
  const kutu = (l, a, b, k, birim) => {
    const X = x => 30 + (x - a) / (b - a) * 266, alt = 20 + l.length * 62; let s = '';
    for (let i = a; i <= b; i += k) s += `<path class="izgara" d="M${X(i)} 14V${alt}"/><text class="kucuk" text-anchor="middle" x="${X(i)}" y="${alt + 16}">${i}</text>`;
    l.forEach(([ad, e, q1, m, q3, u], i) => { const y = 46 + i * 62; s += `<path class="cizgi" style="stroke-width:3" d="M${X(e)} ${y}H${X(q1)}M${X(q3)} ${y}H${X(u)}M${X(e)} ${y - 8}v16M${X(u)} ${y - 8}v16"/><rect x="${X(q1)}" y="${y - 14}" width="${X(q3) - X(q1)}" height="28" fill="var(--mavi)" opacity=".35"/><path class="cizgi" fill="none" style="stroke-width:3" d="M${X(q1)} ${y - 14}H${X(q3)}V${y + 14}H${X(q1)}zM${X(m)} ${y - 14}v28"/><text x="4" y="${y - 20}">${ad}</text>`; });
    return sek(310, alt + 36, s + `<text class="kucuk" text-anchor="end" x="300" y="${alt + 32}">${birim}</text>`, 'Kutu grafiği. ' + l.map(([ad, ...x]) => `${ad || 'Veri'}: en küçük ${x[0]}, alt çeyrek ${x[1]}, ortanca ${x[2]}, üst çeyrek ${x[3]}, en büyük ${x[4]}`).join('. '));
  };
  /* Nokta grafiği: [[değer, adet], …] */
  const nokta = (l, birim) => sek(310, 156, '<path class="eksen" d="M14 116H296"/>' + l.map(([x, n], i) => { const c = 14 + (i + .5) * 282 / l.length; return `<text text-anchor="middle" x="${c}" y="135">${x}</text>` + Array.from({ length: n }, (_, j) => `<circle class="kirmizi" cx="${c}" cy="${104 - j * 17}" r="6.500"/>`).join(''); }).join('') + `<text class="kucuk" text-anchor="end" x="296" y="152">${birim}</text>`, 'Nokta grafiği. ' + l.map(([x, n]) => `${x}: ${n}`).join(', '));
  /* Histogram: ilk sınır, grup genişliği, sıklıklar */
  const hist = (a, g, f, birim) => { const m = Math.max(...f), w = 270 / f.length; return sek(310, 196, '<path class="eksen" d="M24 150H300M24 150V10"/>' + f.map((n, i) => `<rect x="${24 + i * w}" y="${150 - n / m * 118}" width="${w}" height="${n / m * 118}" fill="var(--mavi)" stroke="var(--murekkep)" stroke-width="1.500"/><text class="kucuk" text-anchor="middle" x="${24 + (i + .5) * w}" y="${145 - n / m * 118}">${n}</text>`).join('') + Array.from({ length: f.length + 1 }, (_, i) => `<text class="kucuk" text-anchor="middle" x="${24 + i * w}" y="167">${a + i * g}</text>`).join('') + `<text class="kucuk" text-anchor="end" x="300" y="188">${birim}</text>`, 'Histogram. ' + f.map((n, i) => `${a + i * g} ile ${a + (i + 1) * g} arası ${n}`).join(', ')); };
  const sirali = l => [...l].sort((a, b) => a - b), ort = l => l.reduce((a, b) => a + b, 0) / l.length;
  const med = l => { const s = sirali(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const ceyrek = l => { const s = sirali(l), k = Math.floor(s.length / 2); return [med(s.slice(0, k)), med(s.slice(s.length - k))]; };

  B2('mat', {
    kod: '9.6.1', konu: 'Araştırma sorusu ve veri toplama', hafta: 28, ad: 'Kaç kişi gelir?', merak: 'Üç bin kişinin ne istediğini üç bin kişiye sormadan öğrenebilir misin?',
    gorev: 'Festivale hazırlık için cevabı veriyle bulunacak bir soru yaz ve kime, nasıl sorulacağını planla.',
    sahne: 'U: Doğru kişiye sormadıysan, çok kişiye sormuş olman bir işe yaramaz.',
    etiket: [['G', "1936 ABD seçiminde Literary Digest dergisi 2 milyondan fazla cevap topladı ama kazananı yanlış tahmin etti.", 'Dergi, telefon rehberi ve araç kaydı gibi listelerden adres seçmişti; cevaplayanlar da seçmenin tamamını yansıtmıyordu. İstatistik derslerinin bilinen örneğidir.']],
    adim: [
      sohbet('P: Festivalde kırk dakikamız var. İnsanlar hangi uzunlukta şarkı seviyor, bilmiyoruz.', 'V: Dün konserde üç kişiye sordum, üçü de uzun dedi.', 'R: Üçü de senin arkadaşın, Volta.', 'U: Soru iyi, sorulan kişiler olmamış. Baştan planlayın.'),
      kart('İstatistiksel araştırma sorusu', '<p>Cevabı <b>veri toplanarak</b> bulunur ve veriler <b>değişir</b>, yani herkesten aynı cevap gelmez.</p><p>"Riff kaç yaşında?" tek cevaplıdır, araştırma sorusu değildir.</p><p>"Okulumuzdaki 9. sınıflar günde kaç dakika müzik dinliyor?" araştırma sorusudur: grup belli, değişken belli (süre, dakika), cevaplar değişir.</p>'),
      ayir('İstatistiksel araştırma sorusu mu?', { 'Evet': ['Bu ilçedeki öğrenciler haftada kaç saat spor yapıyor?', 'Festivale gelenler kaç kilometre yol geldi?', 'Aynı telin on ölçümde frekansı ne kadar değişiyor?'], 'Hayır': ['Festival hangi tarihte başlıyor?', "Volta'nın davulu kaç kilogram?", 'Bir saat kaç dakikadır?'] }),
      kart('Evren ve örneklem', '<p><b>Evren:</b> hakkında bilgi edinmek istediğin grubun tamamı. Burada festivale gelecek 3000 kişi.</p><p><b>Örneklem:</b> evrenden seçilip veri toplanan parça. Örneğin 150 kişi.</p><p>Örneklem <b>rastgele</b> seçilmelidir: evrendeki herkesin seçilme şansı eşit olmalı. Yalnız ön sıradakilere sorarsan <b>yanlı</b> bir örneklem elde edersin.</p>'),
      tahmin('150 kişilik iki örneklem ayrı ayrı rastgele seçildi. Ortalama müzik süreleri nasıl çıkar?', 'Yakın ama büyük olasılıkla farklı', 'Tam olarak aynı', 'Birbiriyle ilgisiz', 'Aynı evrenden alınan iki örneklemde farklı kişiler vardır. Ortalamalar biraz oynar. Buna örneklem değişebilirliği denir.'),
      kart('Veriler neden değişir?', '<p><b>Doğal:</b> İnsanların boyu farklıdır.<br><b>Ölçümden:</b> İki kişi kronometreye farklı anda basar.<br><b>Müdahaleden:</b> Bitkilere bilerek farklı süre ışık verirsin.<br><b>Örneklemden:</b> Aynı evrenden başka kişiler seçilir.</p><p>Veri toplarken ad, telefon gibi kişisel bilgiler gerekmiyorsa istenmez.</p>'),
      sirala('Araştırmanın sırası', ['Araştırma sorusunu yaz', 'Evreni ve örneklemi belirle', 'Veri toplama aracını ve zamanını planla', 'Verileri topla ve düzenle', 'Verileri grafik ve sayılarla çözümle', 'Soruya dönüp sonucu yorumla']),
      ozet('Araştırma sorusu veriyle cevaplanır ve cevapları değişir.', 'Örneklem rastgele seçilir, evreni temsil etmelidir.', 'Büyük ama yanlı bir örneklem, küçük ve rastgele olandan daha kötü sonuç verebilir.')
    ],
    test: [
      ['Hangisi istatistiksel bir araştırma sorusudur?', 'Okuldaki öğrenciler gece kaç saat uyuyor?', 'Okulun kaç katı ve kaç dersliği var?', 'Müdür yardımcısının odası kaçıncı katta?', 'Dün okul saat kaçta kapandı?', 'Uyku süresi kişiden kişiye değişir ve veri toplanarak cevaplanır.', 'Bina sayılır, tek cevap çıkar.~Tek ve değişmeyen bir cevabı var.~Tek bir olayın saati soruluyor, değişken yok.', 'k', 1],
      ['Bir ildeki 12 000 lise öğrencisi hakkında bilgi edinmek için 400 öğrenciye anket yapılıyor. Örneklem hangisidir?', 'Anket yapılan 400 öğrenci', 'İldeki 12 000 lise öğrencisi', 'Anketteki soruların tamamı', 'Anketi hazırlayan ekip', 'Örneklem, evrenden seçilip veri toplanan gruptur.', 'Bu evrendir.~Sorular veri toplama aracıdır.~Ekip araştırmayı yapan taraftır.', 'k', 1],
      ['"Okulda en sevilen spor" araştırması için hangi örneklem en uygundur?', 'Okul listesinden kurayla seçilen 80 öğrenci', 'Basketbol takımının antrenmanındaki 80 öğrenci', 'Aynı sınıfta oturan 30 öğrenci', 'Gönüllü olup ankete ilk gelen 80 öğrenci', 'Kurada herkesin seçilme şansı eşittir.', 'Takımdakiler büyük olasılıkla basketbol der, sonuç yanlı olur.~Tek sınıf bütün okulu temsil etmeyebilir.~Spora ilgi duyanlar daha çok gönüllü olur.', 'y', 1],
      ['Aynı topun düşme süresini iki kişi kronometreyle ölçüyor ve farklı değerler buluyor. Bu değişebilirlik nereden kaynaklanır?', 'Ölçümden', 'Örneklemden', 'Müdahaleden', 'Evrenin büyüklüğünden', 'Top aynı, düşüş aynı; fark ölçen kişilerden gelir.', 'Farklı örneklemler seçilmedi, aynı top ölçüldü.~Kimse koşulları bilerek değiştirmedi.~Burada bir evren seçimi yok.', 'k', 2],
      ['Bir dergi 2 milyon okurundan cevap alıp ülke geneli için tahmin yapıyor ve yanılıyor. En olası neden nedir?', 'Okurlar ülkeyi temsil etmiyordur', 'Cevap sayısı ülke için azdır', 'Cevaplar birbirinden farklıdır', 'Cevaplar anketle toplanmıştır', 'Örneklem ne kadar büyük olursa olsun yanlıysa sonuç da yanlı olur.', '2 milyon cevap çok büyük bir sayıdır, sorun sayı değil.~Cevapların değişmesi araştırmada beklenen durumdur.~Veri toplamak hatanın nedeni değildir.', 'y', 2]
    ],
    ek: [
      ['Festivale gelenlerin yaş ortalamasını tahmin edeceksin. Hangi plan yanlılığı en çok azaltır?', 'Gün boyu her girişten her 20. kişiye sormak', 'Sabah ilk giren 150 kişiye sormak', 'Çocuk alanında bekleyen 150 kişiye sormak', 'Sosyal medyada anket açıp cevap beklemek', 'Farklı saat ve girişlerden düzenli aralıkla seçim yapmak evreni daha iyi yansıtır.', 'Erken gelenler belirli bir yaş grubundan olabilir.~Çocuk alanında aileler çoğunluktadır.~Yalnız o hesabı görenler ve isteyenler cevap verir.', 'y'],
      { s: "Bir okulda 1200 öğrenci var. Rastgele seçilen 80 öğrencinin 28'i bisikletle geliyor. Örnekleme dayanarak okulda bisikletle gelen öğrenci sayısını tahmin ediniz.", c: [['öğrenci', 420]], x: '28/80 = 0,35. 1200 · 0,35 = 420. Bu bir tahmindir, başka bir örneklem biraz farklı sonuç verebilir.', y: [[336, '28 ile 12 çarpıldı. Örneklem 100 değil 80 kişi.'], [780, 'Bisikletle gelmeyenleri buldun.']] }
    ],
    acik: [[
      '<p>Bir grup öğrenci "Okulumuzdaki öğrenciler günde kaç dakika telefon kullanıyor?" sorusunu araştıracaktır. Okulda 900 öğrenci vardır. Öğrenciler teneffüste kantinde sıra bekleyen 40 kişiye sormayı planlıyor.</p><p>a) Evreni ve değişkeni yazınız.</p><p>b) Planlanan örneklemin neden yanlı olabileceğini açıklayınız.</p><p>c) Aynı sayıda kişiyle daha uygun bir örneklem planı yazınız.</p>',
      '<p>a) Evren: okuldaki <b>900 öğrenci</b>. Değişken: <b>günlük telefon kullanma süresi</b> (dakika).</p><p>b) Kantine gitmeyen öğrencilerin seçilme şansı yoktur. Sırada bekleyenler okulun tamamını temsil etmeyebilir.</p><p>c) Okul listesindeki 900 öğrenciye numara verilir, <b>kurayla ya da bilgisayarla rastgele 40 numara</b> seçilir.</p>',
      [[3, 'Evreni ve değişkeni doğru yazdım'], [3, 'Herkesin seçilme şansının eşit olmadığını açıkladım'], [4, 'Rastgeleliği sağlayan, uygulanabilir bir plan yazdım']]
    ]]
  });

  B2('mat', {
    kod: '9.6.1 merkez', konu: 'Ortalama, ortanca ve tepe değer', hafta: 29, ad: 'Ortalamayı bozan sayı', merak: 'Odaya bir milyarder girince herkes zengin mi olur?',
    gorev: 'Yolda harcanan paranın dökümünü çıkar ve günlük harcamayı hangi sayının dürüst anlattığına karar ver.',
    sahne: 'U: Kayışın koptuğu günü ortalamaya kattınız. Hesap doğru, ama hiçbir gün o kadar harcamadık.',
    etiket: [['G', 'Gelir gibi birkaç çok büyük değer içeren verilerde ortancanın da verilmesi yaygındır.', 'Çok büyük değerler ortalamayı yükseltir, ortancayı ise çok az etkiler. İstatistik kurumlarının gelir bültenlerinde iki değer birlikte yer alır.']],
    adim: [
      sohbet('P: Günlük harcamalar: 300, 320, 280, 300 ve 1800 lira.', 'V: 1800 mü? O gün ne yedik?', 'U: Kayış yedik. Araba yedi.', 'P: Ortalama 600 çıkıyor. Ama 600 harcadığımız tek gün yok.'),
      kart('Üç merkez ölçüsü', '<p><b>Aritmetik ortalama:</b> toplam ÷ veri sayısı.</p><p><b>Ortanca (medyan):</b> küçükten büyüğe sıralayınca ortadaki değer. Veri sayısı çiftse ortadaki ikisinin ortalaması.</p><p><b>Tepe değer (mod):</b> en çok tekrar eden değer.</p><p>280, 300, 300, 320, 1800: ortalama 600, ortanca 300, tepe değer 300.</p>'),
      oyun('kutu', 'Son sayıyı oynat', 'Veride altı değer sabit, yedincisi senin elinde. Onu büyüttükçe ortalama ile ortancadan hangisi yerinde duruyor? Ortalamayı ortancadan en az 5 fazla yap.'),
      tahmin('Beş kişinin geliri 20, 22, 25, 27, 30 bin lira. Beşinci kişinin geliri 30 yerine 300 bin olursa ortanca ne olur?', '25 bin kalır', '79 bin civarına çıkar', '300 bin olur', 'Ortadaki değer hâlâ üçüncü sıradaki 25. Ortalama ise 24,8 binden 78,8 bine fırlar.'),
      kart('Çözümlü örnek', '<p>7 konserin seyirci sayısı: 40, 25, 60, 25, 35, 50, 45</p><p><b>1.</b> Sırala: 25, 25, 35, <b>40</b>, 45, 50, 60<br><b>2.</b> Ortanca: 4. değer, 40<br><b>3.</b> Tepe değer: 25<br><b>4.</b> Toplam 280, ortalama 280 ÷ 7 = 40</p><p>Ortalama ile ortanca eşit çıktı. Bu dağılımda uçta duran bir değer yok.</p>'),
      kart('Hangisini seçmeli?', '<p>Veriler birbirine yakınsa <b>ortalama</b> iyi iş görür, çünkü bütün değerleri kullanır.</p><p>Uçta duran bir iki değer varsa <b>ortanca</b> daha dürüst bir özet verir.</p><p>En sık istenen ayakkabı numarası gibi sorularda <b>tepe değer</b> işe yarar.</p>'),
      esle('Soru, uygun ölçü', [['Dükkân en çok hangi bedenden sipariş vermeli?', 'Tepe değer'], ['Birkaç çok zengin ailenin olduğu mahallede tipik gelir ne?', 'Ortanca'], ['Araba yol boyunca 100 kilometrede kaç litre yakıt harcıyor?', 'Ortalama']]),
      ozet('Ortancayı bulmadan önce verileri sırala.', 'Uç değer ortalamayı çeker, ortancayı çok az oynatır.', 'Veri sayısı çiftse ortanca, ortadaki iki değerin ortalamasıdır.')
    ],
    test: [
      ['12, 5, 9, 7, 5 verilerinin ortancası kaçtır?', '7', '9', '5', '7,6', 'Sıralı: 5, 5, 7, 9, 12. Ortadaki 7.', 'Sıralamadan ortadaki sayıyı aldın.~Bu tepe değerdir.~Bu aritmetik ortalamadır.', 'rkk', 1],
      ['4, 8, 10, 14 verilerinin ortancası kaçtır?', '9', '8', '10', '18', 'Ortadaki iki değer 8 ve 10; ortalamaları 9.', 'İki orta değerden yalnız küçüğünü aldın.~İki orta değerden yalnız büyüğünü aldın.~Topladın ama 2\'ye bölmedin.', 'rri', 1],
      ['5 sınavın ortalaması 70. İlk dördü 60, 65, 75, 80 ise beşinci kaçtır?', '70', '350', '75', '80', 'Toplam 5 · 70 = 350. İlk dördün toplamı 280. 350 − 280 = 70.', 'Bu beş sınavın toplamıdır.~Bu notla toplam 355 olur, ortalama 71 çıkar.~Toplam 360 olur, ortalama 72 çıkar.', 'oii', 1],
      ['Bir veri kümesinde en büyük değer iki katına çıkarılıyor. Hangisi kesinlikle değişmez? (7 farklı pozitif veri var.)', 'Ortanca', 'Ortalama', 'Açıklık', 'Verilerin toplamı', 'Sıralamada 4. değer yerinde kalır.', 'Toplam arttığı için ortalama artar.~En büyük değer büyüdü, açıklık da büyür.~En büyük değerin artışı toplama eklenir.', 'k', 2],
      ['Bir şirkette 9 çalışanın her biri 25 bin, patron 475 bin lira alıyor. İlanda "ortalama maaş 70 bin" yazıyor. En doğru yorum hangisidir?', 'Hesap doğru ama tipik maaşı anlatmıyor', 'Hesap yanlış, ortalama 25 bin olmalı', 'Çalışanların yarısı 70 binden fazla alıyor', 'Ortanca 70 bin olduğundan ilan doğru', '(9 · 25 + 475) ÷ 10 = 70. Ama on kişiden dokuzu 25 bin alıyor.', '25 bin ortanca ve tepe değerdir.~70 binden fazla alan yalnız bir kişi var.~Ortanca 25 bindir.', 'y', 2]
    ],
    ek: [
      { s: '3, 7, 7, 8, 11, 12 verilerinin aritmetik ortalamasını ve ortancasını bulunuz.', c: [['ortalama', 8], ['ortanca', 7.5]], x: 'Toplam 48, 48 ÷ 6 = 8. Ortadaki iki değer 7 ve 8, ortalamaları 7,5.', y: [[7, 'Tepe değeri ya da tek bir orta değeri yazdın.'], [9.6, "Toplamı 5'e böldün. 6 veri var."]] },
      ['Bir ayakkabı dükkânında bir haftada satılan numaralar: ' + nokta([[38, 2], [39, 3], [40, 6], [41, 4], [42, 1]], 'numara') + 'Hangi sonuç doğrudur?', 'Tepe değer de ortanca da 40', 'Tepe değer 6, ortanca 40', 'Tepe değer 40, ortanca 41', 'Tepe değer 42, ortanca 40', '16 satış var. Sıralamada 8. ve 9. değerler 40. En çok satılan da 40.', '6, numaranın kendisi değil kaç kez satıldığıdır.~8. ve 9. değerleri saymak gerekir, ikisi de 40.~42 en büyük değerdir, en çok tekrar eden değil.', 'kik']
    ],
    acik: [[
      '<p>Bir grubun 8 konserindeki seyirci sayıları: 30, 45, 40, 35, 50, 40, 45, 435</p><p>a) Aritmetik ortalamayı ve ortancayı bulunuz.</p><p>b) Festival yönetimi "tipik bir konserinize kaç kişi geliyor?" diye soruyor. Hangi ölçüyü verirsiniz? Nedenini yazınız.</p>',
      '<p>a) Toplam 720, ortalama 720 ÷ 8 = <b>90</b>. Sıralı: 30, 35, 40, 40, 45, 45, 50, 435. Ortadaki iki değer 40 ve 45, ortanca <b>42,5</b>.</p><p>b) <b>Ortanca</b>. 435 uçta duran bir değerdir ve ortalamayı yükseltir. Sekiz konserin yedisine en çok 50 kişi gelmiştir, 90 tipik değildir.</p>',
      [[3, 'Ortalamayı 90 buldum', 0], [3, 'Ortancayı 42,5 buldum', 1], [4, 'Ortancayı seçtim ve uç değerin etkisini açıkladım']],
      [['ortalama', 90], ['ortanca', 42.5]]
    ]],
    uret: [['merkez', 'Ortalama ve ortanca', r => {
      const n = [5, 6, 7][r(0, 2)], l = Array.from({ length: n - 1 }, () => r(4, 30)), t = l.reduce((a, b) => a + b, 0), k = r(12, 24), son = k * n - t;
      if (son < 1 || son > 60) return null; l.push(son); const m = med(l), s = sirali(l), h = n % 2 ? l[(n - 1) / 2] : (l[n / 2 - 1] + l[n / 2]) / 2; if (m === k || h === m) return null;
      return { s: `${l.join(', ')} verilerinin aritmetik ortalamasını ve ortancasını bulunuz.`, c: [['ortalama', k], ['ortanca', m]], coz: [`Toplam ${k * n}, veri sayısı ${n}.`, `Ortalama ${k * n} ÷ ${n} = ${k}`, `Sıralı: ${s.join(', ')}`, `Ortanca ${v(m)}`], y: [[h, 'Verileri sıralamadan ortaya baktın. Önce küçükten büyüğe sırala.']] };
    }], ['eksikveri', 'Ortalamadan eksik veri', r => {
      const n = r(4, 6), k = r(50, 80), l = Array.from({ length: n - 1 }, () => k + r(-15, 15)), t = l.reduce((a, b) => a + b, 0), x = k * n - t; if (x < 20 || x > 100 || x === k) return null;
      return { s: `${n} sınavın ortalaması ${k}. Bilinen ${n - 1} not: ${l.join(', ')}. Kalan not kaçtır?`, c: [['not', x]], coz: [`Toplam: ${n} · ${k} = ${n * k}`, `Bilinenlerin toplamı: ${t}`, `${n * k} − ${t} = ${x}`], y: [[k, 'Ortalamayı yazdın. Eksik not, toplamı tamamlayan sayıdır.'], [n * k, 'Bütün notların toplamını buldun.']] };
    }]]
  });

  B2('mat', {
    kod: '9.6.1 yayılım', konu: 'Açıklık, çeyrekler ve kutu grafiği', hafta: 30, ad: 'Aynı ortalama, başka hikâye', merak: 'İki yol da ortalama 40 dakika sürüyor. Neden biri güvenilir, öteki değil?',
    gorev: 'İki yolun süre verilerini kutu grafiğiyle karşılaştır ve sahneye geç kalmama olasılığı yüksek olanı seç.',
    sahne: 'U: Ortalaması iyi olana değil, sizi yarı yolda bırakmayana güvenin. Yedek parçada da böyledir.',
    etiket: [['G', "Kutu grafiği, John Tukey'nin 1970'lerde yaygınlaştırdığı bir gösterimdir.", "Tukey'nin 1977 tarihli Exploratory Data Analysis kitabı bu tür hızlı veri özetlerini tanıttı."]],
    adim: [
      sohbet('P: Festival alanına iki yol var. İkisinin de ortalaması 40 dakika.', 'V: O zaman yazı tura atalım.', 'P: Birinde süreler 38 ile 43 arasında. Öbüründe 20 de var, 75 de.', 'U: Sahne saatimiz belliyse o yazı turayı attırmam.'),
      kart('Yayılımı ölçmek', '<p><b>Açıklık:</b> en büyük − en küçük.</p><p><b>Çeyrekler:</b> Veriyi sırala, ortancayı bul. Alt yarının ortancası <b>alt çeyrek (Q₁)</b>, üst yarının ortancası <b>üst çeyrek (Q₃)</b>. Veri sayısı tekse ortancayı yarılara katma.</p><p><b>Çeyrekler açıklığı:</b> Q₃ − Q₁. Ortadaki yaklaşık yarının ne kadar yayıldığını gösterir.</p>'),
      kart('Kutu grafiği', kutu([['', 20, 26, 32, 40, 50]], 10, 60, 10, 'dakika') + '<p>Beş sayı: en küçük 20, Q₁ 26, ortanca 32, Q₃ 40, en büyük 50.</p><p>Her parçada verilerin yaklaşık <b>dörtte biri</b> vardır. Parçanın uzun olması çok veri olduğunu değil, verilerin <b>yayıldığını</b> gösterir.</p>'),
      kart('Çözümlü örnek', '<p>12, 15, 15, 18, 20, 23, 24, 29</p><p><b>1.</b> Ortanca: (18 + 20) ÷ 2 = 19<br><b>2.</b> Alt yarı 12, 15, 15, 18: Q₁ = 15<br><b>3.</b> Üst yarı 20, 23, 24, 29: Q₃ = (23 + 24) ÷ 2 = 23,5<br><b>4.</b> Açıklık 29 − 12 = 17<br><b>5.</b> Çeyrekler açıklığı 23,5 − 15 = 8,5</p>'),
      tahmin('Kutu grafiğinde sağdaki çizgi soldakinden çok uzun. Bu ne anlatır?', 'En büyük dörtte birlik bölüm daha yayılmış', 'En büyük dörtte birlik bölümde daha çok veri var', 'Ortalama hesabında hata var', 'Dört parçanın her birinde aşağı yukarı eşit sayıda veri bulunur. Uzunluk sayıyı değil yayılımı gösterir.'),
      sirala('Kutu grafiği çizmek', ['Verileri küçükten büyüğe sırala', 'Ortancayı bul', 'Alt ve üst yarının ortancalarını bul', 'Sayı doğrusuna beş değeri işaretle', "Q₁ ile Q₃ arasına kutuyu çiz, ortancaya çizgi koy", 'Kutudan en küçük ve en büyük değere çizgi uzat']),
      kart('Standart sapma: tek sayıyla yayılım', '<p>Verilerin <b>ortalamadan</b> genel olarak ne kadar uzaklaştığını anlatır. Hepsi aynıysa sıfırdır, yayıldıkça büyür.</p><p>A: 39, 40, 40, 41<br>B: 10, 30, 50, 70</p><p>İkisinin de ortalaması 40, ama B\'nin standart sapması çok daha büyüktür. Değeri hesap tablosu ya da istatistik yazılımı bulur. Senden beklenen, iki dağılımı yorumlamaktır.</p>'),
      ozet('Açıklık yalnız iki uca bakar, tek uç değerden etkilenir.', 'Çeyrekler açıklığı ortadaki yarının yayılımıdır.', 'Ortalamalar eşitken standart sapması küçük olan daha tutarlıdır.')
    ],
    test: [
      ['3, 5, 8, 10, 14, 17, 21 verilerinin çeyrekler açıklığı kaçtır?', '12', '18', '10', '7', 'Ortanca 10. Alt yarı 3, 5, 8: Q₁ = 5. Üst yarı 14, 17, 21: Q₃ = 17. Fark 12.', 'Bu açıklıktır: 21 − 3.~Bu ortancadır.~Q₃ ile ortancanın farkını aldın.', 'kkr', 1],
      ['Kutu grafiğinde kutunun içindeki çizgi neyi gösterir?', 'Ortancayı', 'Ortalamayı', 'Tepe değeri', 'Açıklığı', 'Çizgi, sıralı verinin ortasındaki değerdir.', 'Ortalama bu çizgiyle aynı yerde olmak zorunda değildir.~Tepe değer kutu grafiğinden okunmaz.~Açıklık iki uç arasındaki farktır.', 'k', 1],
      ['Ortalaması 50 olan hangi verinin standart sapması en küçüktür?', '49, 50, 50, 51', '40, 50, 50, 60', '20, 40, 60, 80', '0, 50, 50, 100', 'Değerler ortalamaya en yakın olan küme budur.', 'Uçlar ortalamadan 10 uzakta.~Bütün değerler ortalamadan en az 10 uzakta.~Uçlar ortalamadan 50 uzakta.', 'y', 1],
      ['İki yolun süreleri:' + kutu([['K yolu', 30, 36, 40, 44, 48], ['L yolu', 20, 28, 38, 56, 75]], 10, 80, 10, 'dakika') + '50 dakika sonra sahnede olman gerekiyor. Hangi yorum doğrudur?', 'K yolunda bütün ölçümler 50 dakikanın altında', 'L yolunun ortancası küçük, geç kalma olmaz', "L yolunda ölçümlerin hepsi K'den uzun", "K yolunda ölçümlerin yarısı 50'nin üstünde", "K'nin en büyük değeri 48. L'de ölçümlerin yaklaşık dörtte biri 56 ve üstünde.", "Ortanca küçük ama üst çeyrek 56, geç kalma sık görülür.~L'nin en kısa süresi 20, K'ninki 30.~K'nin en büyüğü 48.", 'y', 2],
      ['Bir veri kümesine çok büyük tek bir değer ekleniyor. Hangi ölçü en çok değişir?', 'Açıklık', 'Ortanca', 'Çeyrekler açıklığı', 'Tepe değer', 'Açıklık doğrudan en büyük değere bağlıdır.', 'Ortanca en fazla komşu değere kayar.~Çeyrekler ortadaki yarıya bakar, az etkilenir.~Tek kez görülen değer tepe değer olmaz.', 'k', 2]
    ],
    ek: [
      { s: '6, 9, 11, 14, 16, 20, 25, 31 verilerinin açıklığını ve çeyrekler açıklığını bulunuz.', c: [['açıklık', 25], ['çeyrekler açıklığı', 12.5]], x: 'Açıklık 31 − 6 = 25. Q₁ = (9 + 11) ÷ 2 = 10, Q₃ = (20 + 25) ÷ 2 = 22,5. Fark 12,5.', y: [[15, 'Ortancayı yazdın. Yayılım için fark alınır.'], [11, 'Çeyrek için iki orta değerden yalnız birini kullandın.']] },
      ['Kutu grafiği şöyle olan 40 kişilik bir sınıfta (puan)' + kutu([['', 30, 50, 65, 80, 100]], 20, 100, 10, 'puan') + 'yaklaşık kaç öğrenci 80 ve üstünde almıştır?', '10', '20', '30', '5', "80 üst çeyrektir. Üstünde verilerin yaklaşık dörtte biri vardır: 40 ÷ 4 = 10.", "Yarısı 65'in üstündedir, 80'in değil.~30 öğrenci 80'in altındadır.~Çizginin uzunluğuna bakma, her parça dörtte birdir.", 'rry']
    ],
    acik: [[
      '<p>Bir basçının parçayı bitirme süreleri (saniye) iki hafta boyunca ölçülmüştür.</p>' + kutu([['1. hafta', 180, 190, 204, 222, 240], ['2. hafta', 194, 198, 202, 206, 212]], 170, 250, 10, 'saniye') + '<p>a) Her hafta için çeyrekler açıklığını bulunuz.</p><p>b) İki haftanın ortancalarını karşılaştırınız.</p><p>c) "İkinci hafta çalışma işe yaramamış, ortanca neredeyse aynı." yorumunu değerlendiriniz.</p>',
      '<p>a) 1. hafta 222 − 190 = <b>32</b>, 2. hafta 206 − 198 = <b>8</b> saniye.</p><p>b) 204 ve 202 saniye, <b>birbirine çok yakın</b>.</p><p>c) Yorum eksiktir. Ortanca aynı kalsa da çeyrekler açıklığı ve açıklık küçülmüştür. İkinci hafta süreler <b>daha tutarlıdır</b>.</p>',
      [[2, "1. hafta için 32 buldum", 0], [2, '2. hafta için 8 buldum', 1], [2, 'Ortancaların yakın olduğunu yazdım'], [4, 'Yayılımın azaldığını, tutarlılığın arttığını açıkladım']],
      [['1. hafta çeyrekler açıklığı', 32], ['2. hafta çeyrekler açıklığı', 8]]
    ]],
    uret: [['ceyrekler', 'Açıklık ve çeyrekler açıklığı', r => {
      const n = r(7, 10), l = Array.from({ length: n }, () => r(5, 50)), s = sirali(l), [a, b] = ceyrek(l), ac = s[n - 1] - s[0], ca = b - a; if (ca === 0 || ca === ac) return null;
      return { s: `${l.join(', ')} verilerinin açıklığını ve çeyrekler açıklığını bulunuz.${n % 2 ? ' (Ortancayı yarılara katmayınız.)' : ''}`, c: [['açıklık', ac], ['çeyrekler açıklığı', ca]], coz: [`Sıralı: ${s.join(', ')}`, `Açıklık ${s[n - 1]} − ${s[0]} = ${ac}`, `Q₁ = ${v(a)}, Q₃ = ${v(b)}`, `${v(b)} − ${v(a)} = ${v(ca)}`], y: [[med(l), 'Ortancayı buldun. Yayılım için fark alınır.'], [b, 'Üst çeyreği buldun ama alt çeyreği çıkarmayı unuttun.']] };
    }]]
  });

  B2('mat', {
    kod: '9.6.1 karar', konu: 'Histogram, dağılım karşılaştırma ve karar', hafta: 31, ad: 'Hangi amfi, hangi sahne?', merak: 'Aynı veriden iki farklı grafik çizilirse hangisine inanmalı?',
    gorev: 'İki amfinin ses ölçümlerini uygun grafikle karşılaştır, festivale hangisinin gideceğine veriye dayanarak karar ver.',
    sahne: 'P: Kararı yazdım: ortalama, yayılım, bir de emin olmadığımız kısım. Üçü de aynı sayfada.',
    etiket: [['G', 'Histogramda grup genişliği değişince aynı verinin görüntüsü de değişir.', 'Bu yüzden grafik okurken önce eksene ve grup genişliğine bakılır.']],
    adim: [
      sohbet('V: Eski amfi bazen çok güçlü, bazen kısık. Yenisi hep aynı.', 'R: Eskinin sesini seviyorum.', 'P: Yirmişer ölçüm aldım. Bakıp karar verelim.', 'U: Karar verin ama üç bin kişinin önünde "bazen" istemem.'),
      kart('Histogram', hist(80, 5, [2, 5, 9, 3, 1], 'desibel') + '<p>Veriler eşit genişlikte gruplara ayrılır. Sınırdaki değer sağdaki gruba yazılır: 85, 85-90 grubundadır. Sütun yüksekliği, o gruptaki veri sayısıdır.</p><p>Sütunlar <b>bitişiktir</b>, çünkü eksen sayı doğrusudur. Sütun grafiğinde ise "gitar, davul" gibi ayrı gruplar vardır.</p>'),
      tahmin('Histogramdan verilerin tam ortalamasını bulabilir misin?', 'Hayır, yalnız yaklaşık tahmin edilir', 'Evet, sütunlar toplanır', 'Evet, en uzun sütuna bakılır', 'Grupta kaç veri olduğunu görürsün ama tek tek değerleri göremezsin.'),
      kart('Hangi soruya hangi grafik?', '<p><b>Nokta grafiği:</b> Az veri varsa. Her değer görünür.</p><p><b>Histogram:</b> Çok veri varsa. Dağılımın biçimini, yığılmayı ve boşlukları gösterir.</p><p><b>Kutu grafiği:</b> İki ya da daha çok grubu karşılaştırırken. Ortanca ve yayılım yan yana görülür.</p>'),
      esle('Ne görmek istiyorsun?', [['8 ölçümün her birini tek tek', 'Nokta grafiği'], ['500 kişinin yaş dağılımının biçimini', 'Histogram'], ['Dört şehrin sürelerini yan yana, ortancalarıyla', 'Kutu grafiği']]),
      kart('Veriden karara', '<p>Eski amfi: ortalama 94, standart sapma 7<br>Yeni amfi: ortalama 92, standart sapma 2</p><p><b>1.</b> Merkez: eski biraz daha güçlü.<br><b>2.</b> Yayılım: yeni çok daha tutarlı.<br><b>3.</b> Soru neydi? "Festivalde güvenilir ses."<br><b>4.</b> Karar: yeni amfi.<br><b>5.</b> Belirsizlik: 20 ölçüm garajda alındı, açık havada sonuç değişebilir.</p>'),
      kart('Emin konuşmanın ölçüsü', '<p>Örneklem evreni tam olarak anlatmaz. Sonuç cümlesinde bunu göster:</p><p><b>Aşırı kesin:</b> "Herkes hızlı şarkı ister."<br><b>Uygun:</b> "150 kişilik örneklemde ortanca süre 4 dakika. Festival seyircisinin büyük bölümünün de buna yakın olmasını bekleriz."</p>'),
      ozet('Histogramda sütunlar bitişiktir, yükseklik veri sayısıdır.', 'Karşılaştırmada merkeze ve yayılıma birlikte bak.', 'Sonucu araştırma sorusuna döndürerek ve belirsizliği belirterek yaz.')
    ],
    test: [
      ['Histogramda en uzun sütun neyi gösterir?', 'En çok veri bulunan aralığı', 'En büyük veri değerini', 'Verilerin tam ortalamasını', 'En geniş ölçüm aralığını', 'Yükseklik, o aralıktaki veri sayısıdır.', 'En büyük değer en sağdaki grupta aranır.~Tek tek değerler görünmediği için ortalama okunamaz.~Bütün aralıklar eşit genişliktedir.', 'k', 1],
      [hist(0, 10, [4, 8, 10, 6, 2], 'dakika') + 'Histogramda 30 öğrencinin okula geliş süreleri var. Süresi 20 dakikadan az olan kaç öğrenci vardır?', '12', '8', '22', '18', 'İlk iki grup: 4 + 8 = 12.', 'Yalnız ikinci grubu saydın.~20-30 grubunu da ekledin.~20 dakika ve üstünü saydın.', 'o', 1],
      ['Beş okulun sınav puanları ortanca ve yayılım bakımından tek bakışta karşılaştırılacak. En uygun grafik hangisidir?', 'Yan yana kutu grafikleri', 'Tek bir nokta grafiği', 'Tek bir histogram', 'Tek bir daire grafiği', 'Kutu grafiği ortancayı ve çeyrekleri doğrudan gösterir.', 'Beş okulun verisi tek nokta grafiğinde karışır.~Tek histogram okulları ayırmaz.~Daire grafiği bütünün parçalarını gösterir, yayılımı göstermez.', 'k', 1],
      ['A bataryası ortalama 10 saat (standart sapma 0,5), B bataryası ortalama 11 saat (standart sapma 4) dayanıyor. 9 saatlik kesintisiz çekim için hangi karar daha güvenlidir?', 'A, çünkü süreleri 10 saate yakın toplanıyor', 'B, çünkü ortalaması daha yüksek', 'B, çünkü standart sapması daha büyük', 'Fark etmez, ikisinin ortalaması da 9 üstünde', "B'nin süreleri çok yayılmış, 9 saatin altına düşmesi sık görülebilir.", 'Ortalama yüksek ama süreler çok değişken.~Büyük standart sapma tutarsızlık demektir.~Ortalama tek başına yetmez, yayılım farklı.', 'y', 2],
      ['100 kişilik rastgele örneklemde günlük uyku ortancası 7 saat bulundu. Evren için en uygun ifade hangisidir?', 'Evrenin ortancası 7 saate yakın olabilir', 'Evrendeki herkes tam 7 saat uyuyor', 'Evrenin ortancası kesinlikle 7 saattir', 'Örneklem evren hakkında bilgi vermez', 'Örneklem fikir verir ama belirsizlik kalır.', 'Ortanca herkesin değeri değildir.~Başka bir örneklemde biraz farklı değer çıkabilir.~Rastgele örneklem evren hakkında fikir verir.', 'y', 2]
    ],
    ek: [
      [hist(10, 5, [3, 6, 8, 5, 2, 1], 'yaş') + 'Bir atölyeye katılan 25 kişinin yaşları verilmiştir. Ortanca hangi aralıktadır?', '20-25', '15-20', '25-30', '35-40', '13. kişi aranır. İlk iki grupta 9, üçüncüyle 17 kişi var. 13. kişi 20-25 grubunda.', 'İlk iki grupta 9 kişi var, 13. kişiye ulaşılmadı.~13. kişi bu gruptan önce gelir.~Eksenin sonuna baktın, kişileri saymadın.', 'r'],
      { s: hist(140, 10, [3, 7, 12, 6, 2], 'cm') + 'Bir takımdaki oyuncuların boyları gruplanmıştır. Boyu 160 cm ve üstünde olanlar takımın yüzde kaçıdır? (Yaklaşık değeri tam sayıya yuvarlayınız.)', c: [['yüzde', 67]], x: 'Toplam 30 kişi. 160 ve üstü 12 + 6 + 2 = 20. 20 ÷ 30 ≈ 0,667, yani %67.', y: [[20, 'Kişi sayısını buldun. Yüzde soruluyor.'], [40, '160-170 grubunu tek başına aldın.'], [27, '160-170 grubunu saymadın.']] }
    ],
    acik: [[
      '<p>İki gitar teli markasının kopmadan dayandığı süreler (saat) ölçülmüştür. Her markadan 20 tel denenmiştir.</p>' + CIZ.tablo(['', 'Ortalama', 'Ortanca', 'Standart sapma'], ['K', '42', '42', '3'], ['L', '45', '40', '14']) + '<p>a) Hangi markanın dayanma süresi daha tutarlıdır? Dayanağınızı yazınız.</p><p>b) L\'nin ortalamasının ortancasından büyük olması neyi düşündürür?</p><p>c) 35 saatlik turneye tel seçeceksiniz. Kararınızı yazınız ve bir belirsizlik belirtiniz.</p>',
      "<p>a) <b>K</b>. Standart sapması 3, L'ninki 14.</p><p>b) Birkaç telin <b>çok uzun dayandığını</b>, bu değerlerin ortalamayı yukarı çektiğini düşündürür.</p><p>c) <b>K</b> seçilir, çünkü süreler 42 saatin çevresinde toplanır. L'de 35 saatten önce kopma daha olasıdır. Belirsizlik: yalnız 20 tel denendi, çalma biçimi ve hava koşulları sonucu değiştirebilir.</p>",
      [[3, "K'yi standart sapmayla gerekçelendirdim"], [3, 'Uç değerlerin ortalamayı çektiğini yazdım'], [4, 'Veriye dayalı karar verdim ve bir belirsizlik belirttim']]
    ]]
  });

  B2('mat', {
    kod: '9.6.2', konu: 'Başkalarının verisini sorgulama', hafta: 33, ad: 'Afişteki yalan grafik', merak: 'Bütün sayılar doğruyken bir grafik nasıl yanıltır?',
    gorev: 'Rakip bir markanın afişindeki grafiği incele, hatasını bul ve doğru yorumu yaz.',
    sahne: 'R: Afişin sayıları doğruymuş, ekseni yalancı. Böylesini ilk kez gördüm.',
    etiket: [['G', "Darrell Huff'ın How to Lie with Statistics kitabı 1954'te yayımlandı ve kırpılmış eksen gibi yöntemleri anlattı.", 'Kitap, grafik okumayı halka anlatan en bilinen eserlerdendir. Bölümdeki afiş kurgudur.']],
    adim: [
      sohbet('R: Şu afişe bakın: "Bizim tel iki kat dayanıklı!"', 'V: Sütun da iki kat uzun. Alalım.', 'P: Eksenin başına bakın. Sıfırdan başlamıyor.', 'U: Satıcı grafiği güzelse iki kere bakacaksın.'),
      kart('Kırpılmış eksen', '<p>Afişte A teli 98, B teli 100 saat. Eksen <b>96</b>\'dan başlıyor.</p><p>Görünen sütunlar: 98 − 96 = 2 ve 100 − 96 = 4. Çizimde B iki kat uzun.</p><p>Gerçek oran: 100 ÷ 98 ≈ 1,02. Fark yalnız %2.</p><p>Eksen sıfırdan başlamıyorsa sütun boyları oranlanamaz.</p>'),
      kart('Sorulacak beş soru', '<p><b>1.</b> Eksen nereden başlıyor, aralıklar eşit mi?<br><b>2.</b> Kaç kişi ya da kaç ölçüm var?<br><b>3.</b> Örneklem nasıl seçilmiş?<br><b>4.</b> Hangi ölçü verilmiş: ortalama mı, ortanca mı? Yayılım yazılmış mı?<br><b>5.</b> Sonucu kim yayımlıyor, çıkarı var mı?</p>'),
      tahmin('"Kullananların %90\'ı memnun!" Bu cümlede ilk neyi sorarsın?', 'Kaç kişiye, nasıl sorulmuş?', 'Ürün hangi renkte satılıyor?', 'Yüzde kesirle nasıl yazılır?', '10 kişiye sorulduysa %90, dokuz kişi demektir. Yalnız ürünü geri getirmeyenlere sorulduysa sonuç zaten yanlıdır.'),
      ayir('Sorun nerede?', { 'Örneklemde': ['Yalnız kendi mağazasından çıkanlara sorulmuş', 'Toplam 6 kişi denemiş', 'Ankete isteyen katılmış'], 'Gösterimde': ['Eksen 90 değerinden başlıyor', 'Grup genişlikleri birbirinden farklı', 'Eksende birim yazmıyor'] }),
      kart('İddiayı çürütmek ya da kabul etmek', '<p><b>İddia:</b> "Bizim yöntemle çalışanlar ortalama 78 aldı, siz de alırsınız."</p><p><b>İnceleme:</b> 12 gönüllü denenmiş. Ortalama 78, ortanca 72. İki kişi 100 almış.</p><p><b>Sonuç:</b> Örneklem küçük ve gönüllülerden oluşuyor. Ortanca ortalamadan düşük. İddia bu veriyle <b>desteklenmiyor</b>. Bu, yöntemin kesin işe yaramadığı anlamına da gelmez.</p>'),
      ozet('Önce eksene, sonra örnekleme, sonra ölçüye bak.', 'Doğru sayılar yanıltıcı çizilebilir.', 'İddiayı reddederken de dayanağını yaz.')
    ],
    test: [
      ['Ekseni 50\'den başlayan sütun grafiğinde değerler 60 ve 70. Çizimde ikinci sütun kaç kat uzun görünür?', '2 kat', '1,17 kat', '1,4 kat', '10 kat', 'Görünen boylar 10 ve 20.', 'Bu gerçek orandır: 70 ÷ 60. Çizimdeki soruluyor.~70 değerini 50\'ye böldün.~Farkı yazdın, oranı değil.', 'orr', 1],
      ['"10 diş hekiminden 9\'u önerdi" iddiası için en önemli eksik bilgi hangisidir?', 'Hekimlerin nasıl seçildiği', 'Hekimlerin hangi şehirde doğduğu', 'Macunun kaç gram olduğu', 'Reklamın hangi saatte yayımlandığı', 'Seçim yanlıysa ya da birçok onluktan biri seçilip verildiyse sonuç genellenemez.', 'Doğum yeri önerinin geçerliliğini açıklamaz.~Ürünün gramajı iddiayı sınamaz.~Yayın saati veriyi değiştirmez.', 'y', 1],
      ['Bir haber sitesi "Ortalama ev fiyatı 6 milyon" yazıyor. Satılan 10 evden biri 42 milyon, dokuzu 2 milyon. En iyi eleştiri hangisidir?', 'Tek uç değer ortalamayı yükseltmiş, ortanca da verilmeli', 'Ortalama yanlış hesaplanmış, 2 milyon olmalı', 'Evlerin yarısı 6 milyonun üstünde satılmış', 'Ortalama hiçbir veride kullanılmamalı', '(42 + 18) ÷ 10 = 6. Hesap doğru, ama ortanca 2 milyon.', 'Hesap doğru, 2 milyon ortancadır.~Yalnız bir ev 6 milyonun üstünde.~Yakın değerlerde ortalama iyi bir özettir.', 'y', 2],
      ['İki sınıfın ortalaması 70 ve 72. Başlık: "B sınıfı çok daha başarılı!" Hangi bilgi bu yorumu sınamaya en çok yardım eder?', 'Puanların nasıl yayıldığı', 'Sınıfların hangi katta olduğu', 'Sınavın hangi gün yapıldığı', 'Öğretmenin kaç yaşında olduğu', 'Puanlar 40 ile 100 arasında yayılıyorsa 2 puanlık fark küçük kalır.', 'Kat bilgisi puan farkını açıklamaz.~Aynı sınavsa gün tek başına farkı yorumlatmaz.~Bu bilgi dağılım hakkında bir şey söylemez.', 'y', 1],
      ['"Bu uygulamayı kullananlar daha yüksek not alıyor, demek ki notu uygulama yükseltiyor." Akıl yürütmedeki sorun nedir?', 'Zaten çok çalışanlar uygulamayı seçmiş olabilir', 'Not sayısal bir veri değildir', 'Uygulama kullananların notu bilinemez', 'Yüksek not ile uygulama arasında ilişki olamaz', 'Birlikte görülmek, birinin ötekine neden olduğunu göstermez.', 'Not ortalaması alınabilen sayısal bir veridir.~Öğrencilere sorulup karşılaştırılabilir.~İlişki olabilir, neden olduğu gösterilmemiştir.', 'y', 2]
    ],
    ek: [
      { s: 'Afişte iki pilin ömrü 190 ve 200 saat. Eksen 180\'den başlıyor. Çizimde ikinci sütun birincinin kaç katı uzunluktadır? Gerçekte ikinci pil yüzde kaç uzun dayanır? (Yüzdeyi ondalık bir basamakla yazınız.)', c: [['çizimdeki kat', 2], ['gerçek fark (%)', 5.3]], x: 'Çizim: 20 ÷ 10 = 2 kat. Gerçek: 10 ÷ 190 ≈ 0,0526, yani %5,3.', y: [[5, 'Farkı 200\'e böldün. Birinci pile göre karşılaştırılıyor.'], [10, 'Saat farkını yazdın, yüzdeyi değil.']] },
      ['Bir okul müdürlüğü "Öğrenciler yemekten memnun: ortalama 4/5" diyor. Aynı veride puanlar: 1 veren 20, 5 veren 60 kişi. Hangi yorum veriye daha uygundur?', 'Dört kişiden biri hiç memnun değil', 'Öğrencilerin çoğu tam 4 puan vermiş', 'Öğrencilerin tamamı memnun', 'Ortalama yanlış, 3 olmalı', '(20 + 300) ÷ 80 = 4. Ama kimse 4 vermemiş; 80 kişinin 20\'si en düşük puanı seçmiş.', '4 veren kimse yok, 4 yalnız ortalamadır.~20 kişi 1 vermiş.~320 ÷ 80 = 4, hesap doğru.', 'yyi']
    ],
    acik: [[
      '<p>Bir içecek firması şu afişi yayımlıyor: "İçenler sınavda ortalama 78, içmeyenler 74 aldı. Başarı için bizi seçin!" Küçük yazıda: "Veri, kampanyaya katılan 15 gönüllüden ve onların içmeyen 15 arkadaşından alınmıştır." Grafiğin ekseni 72\'den başlamaktadır.</p><p>a) Gösterimdeki sorunu açıklayınız.</p><p>b) Örneklemle ilgili iki sorun yazınız.</p><p>c) İddiayı kabul eder misiniz? Gerekçenizi yazınız.</p>',
      "<p>a) Eksen 72'den başlıyor. Görünen boylar 6 ve 2, yani <b>biri ötekinin 3 katıymış gibi</b> görünüyor. Gerçek fark 4 puan.</p><p>b) Örneklem <b>küçük</b> (on beşer kişi) ve <b>rastgele değil</b> (gönüllüler ve arkadaşları).</p><p>c) <b>Kabul edilmez.</b> Puanların yayılımı verilmemiş, gruplar başka yönlerden farklı olabilir. Birlikte görülmesi içeceğin neden olduğunu göstermez.</p>",
      [[3, 'Kırpılmış eksenin farkı büyüttüğünü yazdım'], [4, 'Örneklemle ilgili iki sorun yazdım (her biri 2 puan)'], [3, 'Kararımı gerekçeyle yazdım']]
    ]]
  });

  B2('mat', {
    kod: '9.7.1', konu: 'Deneysel olasılık', hafta: 34, ad: 'Pena hangi yüzüne düşer?', merak: 'On atışta yedi tura geldi. Para hileli mi?',
    gorev: 'Penayı çok kez at, sonuçları kaydet ve atış sayısı arttıkça oranın ne yaptığını gözle.',
    sahne: 'V: Beş yüz kere attık. Parmağım nasır tuttu ama oran artık yerinden kıpırdamıyor.',
    etiket: [['G', "Matematikçi John Kerrich 1940'larda bir madenî parayı 10 000 kez attı ve 5067 tura buldu.", 'Kerrich bu deneyi İkinci Dünya Savaşı sırasında Danimarka\'da gözaltındayken yaptı ve sonra yayımladı.']],
    adim: [
      sohbet('R: Penayı atalım, logo üste gelirse ilk şarkıyı ben seçerim.', 'V: Penanın iki yüzü aynı değil ki. Biri çukur.', 'P: O zaman yarı yarıya diyemeyiz. Deneyip saymamız gerekir.', 'U: Kaç kere atacaksınız?', 'P: Çok.'),
      kart('Göreli sıklık', '<p>Bir <b>deney</b> yaparsın: penayı atmak. Her sonuç bir <b>çıktı</b>dır. İlgilendiğin sonuç <b>olay</b>dır.</p><p class="f">göreli sıklık = olayın görülme sayısı ÷ deneme sayısı</p><p>50 atışta logo 32 kez üste geldiyse 32 ÷ 50 = 0,64. Bu değere <b>deneysel olasılık</b> denir. Tahmindir, deney yinelenince biraz değişir.</p>'),
      oyun('zar', 'Zarı çok kez at', 'Atış sayısını artır ve 6 gelme oranını izle. Aynı sayıda yeniden atınca oran ne kadar oynuyor? En az 1000 atışa çık.'),
      tahmin('Hilesiz para 10 kez atıldı, 7 tura geldi. En doğru yorum hangisi?', '10 atış için olağan bir sonuç', 'Para kesinlikle hileli', 'Sıradaki atış yazı gelmek zorunda', 'Az atışta oran çok oynar. Paranın belleği yoktur; sonraki atış öncekileri bilmez.'),
      kart('Tekrar sayısı artınca', CIZ.tablo(['Atış', 'Tura', 'Oran'], ['10', '7', '0,70'], ['100', '56', '0,56'], ['1000', '512', '0,512'], ['5000', '2515', '0,503']) + '<p>Oran gittikçe daha az oynar ve bir değere yaklaşır. Buna <b>büyük sayılar yasası</b> denir. Yaklaşma adım adım düzgün olmak zorunda değildir.</p>'),
      sirala('Deneysel olasılığı bulmak', ['Deneyi ve olayı belirle', 'Denemeleri aynı koşulda yinele', 'Sonuçları çetele ile kaydet', 'Olayın sayısını deneme sayısına böl', 'Tekrar sayısını artırıp oranı yeniden bul']),
      ozet('Göreli sıklık = olay sayısı ÷ deneme sayısı.', 'Tekrar arttıkça oranın değişebilirliği azalır.', 'Önceki atışlar sonraki atışı etkilemez.')
    ],
    test: [
      ['Bir çark 80 kez çevriliyor, 28 kez kırmızı geliyor. Kırmızının deneysel olasılığı kaçtır?', '0,35', '0,28', '0,65', '2,86', '28 ÷ 80 = 0,35.', "100 çevirme olsaydı böyle olurdu.~Kırmızı gelmeme oranını buldun.~Ters böldün. Olasılık 1'den büyük olamaz.", 'ior', 1],
      ['Hilesiz zar 20 kez ve 2000 kez atılıyor. 6 gelme oranı için hangisi beklenir?', "2000 atışta 1/6'ya daha yakın olması", "20 atışta 1/6'ya daha yakın olması", "İkisinde de tam 1/6 olması", "2000 atışta oranın 1'e yaklaşması", 'Tekrar arttıkça göreli sıklık daha az oynar.', "Az atışta oran daha çok oynar.~Tam eşitlik garanti değildir.~Oran kendi olasılığına yaklaşır, 1'e değil.", 'k', 1],
      ['Hilesiz para art arda 5 kez tura geldi. 6. atışta tura gelme olasılığı kaçtır?', '1/2', '1/64', '5/6', '0', 'Atışlar birbirini etkilemez.', 'Baştan altı atışın hepsinin tura gelmesini hesapladın.~Gelen 5 turayı 6 atışa böldün. Soru yalnız 6. atışı soruyor.~Sıranın yazıya geldiğini düşündün, paranın belleği yok.', 'k', 1],
      ['Penada logo yüzünün gelme olasılığı aranıyor. Hangi sonuç en güvenilir tahmini verir?', '1000 atışta 610 logo', '10 atışta 7 logo', '50 atışta 32 logo', '100 atışta 59 logo', 'En çok tekrarın yapıldığı deneyin oranı en az oynar: 0,61.', '10 atış çok azdır.~50 atışta oran hâlâ belirgin oynar.~100 atış 1000\'den daha az güvenilirdir.', 'y', 2],
      ['İki grup aynı zarı altmışar kez attı. Birinde 13, ötekinde 8 kez 6 geldi. En uygun açıklama hangisidir?', 'Sonuçlar deneyden deneye değişebilir', 'Gruplardan biri yanlış saymıştır', 'Zar ikinci grupta hileli hâle gelmiştir', 'Deneysel olasılık her zaman 10/60 çıkar', '10 civarında beklenir, ama her deneyde biraz farklı çıkması olağandır.', 'Bu fark sayım hatası olmadan da görülür.~Aynı zar kullanıldı, farkı değişebilirlik açıklar.~Beklenen değer 10\'dur, ama her deneyde çıkmaz.', 'y', 2]
    ],
    ek: [
      { s: 'Bir pena 250 kez atılıyor, 155 kez logo üste geliyor. Logo gelme olasılığını tahmin ediniz. Bu tahmine göre 600 atışta kaç logo beklenir?', c: [['olasılık', .62], ['beklenen logo', 372]], x: '155 ÷ 250 = 0,62. 600 · 0,62 = 372. Gerçek sonuç buna yakın çıkar, tam eşit olması gerekmez.', y: [[300, 'Yarı yarıya kabul ettin. Penanın iki yüzü eş değil.'], [.38, 'Logo gelmeme oranını buldun.']] },
      ['Göreli sıklık tablosu:' + CIZ.tablo(['Atış', '50', '200', '800', '2000'], ['Mavi oranı', '0,34', '0,22', '0,26', '0,25']) + 'Çarkın mavi bölümü için en uygun tahmin hangisidir?', 'Çarkın yaklaşık dörtte biri', 'Çarkın yaklaşık üçte biri', 'Çarkın yaklaşık yarısı', 'Çarkın yaklaşık beşte biri', '2000 atıştaki oran 0,25 civarında durulmuş.', 'İlk 50 atışa baktın, oran o zaman çok oynuyordu.~Hiçbir satır 0,5\'e yakın değil.~200 atıştaki değere takıldın, sonrakiler 0,25 çevresinde.', 'y']
    ],
    acik: [[
      '<p>Öğrenciler bir raptiyeyi atıp sivri ucunun yukarı gelme sayısını kaydediyor.</p>' + CIZ.tablo(['Atış', '20', '100', '500', '1000'], ['Uç yukarı', '15', '58', '310', '620']) + '<p>a) Her satır için göreli sıklığı bulunuz.</p><p>b) Atış sayısı arttıkça oranın nasıl değiştiğini yazınız.</p><p>c) Olasılığın 1/2 olduğu baştan söylenebilir miydi? Neden?</p>',
      "<p>a) 0,75 · 0,58 · 0,62 · 0,62</p><p>b) Oran başta çok oynuyor, sonra <b>0,62 çevresinde duruluyor</b>.</p><p>c) <b>Söylenemezdi.</b> İki sonuç olması eş olasılıklı oldukları anlamına gelmez. Raptiye simetrik değildir, olasılık deneyle tahmin edilir.</p>",
      [[4, 'Dört oranı doğru buldum'], [3, 'Oranın 0,62 civarında durulduğunu yazdım'], [3, 'Çıktıların eş olasılıklı olmadığını açıkladım']]
    ]],
    uret: [['gorelisiklik', 'Göreli sıklık ve beklenen sayı', r => {
      const n = [50, 80, 100, 200, 250, 400][r(0, 5)], p = r(3, 16) / 20, k = n * p, m = n * r(2, 5); if (k % 1 || p === .5) return null; const b = Math.round(m * p); if (Math.abs(b - m * p) > 1e-9) return null;
      return { s: `Bir çark ${n} kez çevrildi, ${k} kez sarı geldi. Sarının deneysel olasılığını bulunuz. Bu tahmine göre ${m} çevirmede kaç sarı beklenir?`, c: [['olasılık', p], ['beklenen sarı', b]], coz: [`${k} ÷ ${n} = ${v(p)}`, `${m} · ${v(p)} = ${b}`], y: [[Math.round((1 - p) * 100) / 100, 'Sarı gelmeme oranını buldun.'], [m / 2, 'Yarı yarıya kabul ettin. Deneydeki oranı kullan.']] };
    }]]
  });

  const agac = sek(320, 190, [['Y', 50], ['T', 140]].map(([a, y]) => `<path class="cizgi" style="stroke-width:3" d="M20 95L100 ${y}"/><text x="108" y="${y + 6}">${a}</text>` + [['Y', y - 24], ['T', y + 24]].map(([b, z]) => `<path class="cizgi" style="stroke-width:3" d="M126 ${y}L200 ${z}"/><text x="208" y="${z + 6}">${b}</text><text x="256" y="${z + 6}">${a}${b}</text>`).join('')).join('') + '<text class="kucuk" x="84" y="18">1. atış</text><text class="kucuk" x="186" y="18">2. atış</text>', 'Ağaç şeması: iki para atışı, YY, YT, TY, TT');
  B2('mat', {
    kod: '9.7.2', konu: 'Örnek uzay ve teorik olasılık', hafta: 35, ad: 'İki zarda yedi', merak: 'İki zarın toplamında neden 7, 12\'den daha sık gelir?',
    gorev: 'Sahne sırasını belirleyecek zar oyununun bütün çıktılarını listele ve oyunun adil olup olmadığını göster.',
    sahne: 'P: Otuz altı çıktıyı yazınca tartışma bitti. Yedi, altı ayrı yoldan geliyormuş.',
    etiket: [['G', "Kindî, 9. yüzyılda şifreli metinleri çözmek için harflerin görülme sıklığını kullandı.", 'Şifre çözümü üzerine yazdığı risalede sıklık çözümlemesini anlatır; bu, bilinen en eski örneklerden sayılır. MEB programı da olasılık konusunda Kindî\'nin çalışmalarına yer verir.']],
    adim: [
      sohbet('V: İki zar atalım. Toplam 7 gelirse önce biz, 12 gelirse öbür grup.', 'R: Birer sayı işte, adil görünüyor.', 'P: Adil mi, bir listeleyelim.', 'U: Zar atmadan önce liste yapan grubu ilk kez görüyorum.'),
      kart('Örnek uzay', '<p>Bir deneyin bütün çıktılarının kümesidir.</p>' + agac + '<p>İki para atışında örnek uzay: YY, YT, TY, TT. Dört çıktı vardır. <b>YT ile TY ayrı</b> çıktılardır.</p>'),
      kart('Teorik olasılık', '<p>Çıktılar <b>eş olasılıklıysa</b>:</p><p class="f">P(A) = A\'nın çıktı sayısı ÷ bütün çıktıların sayısı</p><p>İki parada bir yazı bir tura: YT ve TY. Olasılık 2 ÷ 4 = 1/2.</p><p>Olasılık 0 ile 1 arasındadır. 0 imkânsız, 1 kesin olaydır.</p>'),
      tahmin('İki para atılıyor. "Bir yazı bir tura" ile "iki tura" olasılıkları nasıldır?', 'Birincisi ikincisinin 2 katıdır', 'İkisi de 1/3', 'İkisi de 1/4', 'Bir yazı bir tura iki yoldan gelir: YT ve TY. İki tura tek yoldan.'),
      kart('İki zarın toplamı', '<p>Her zar 6 sonuç verir: 6 · 6 = 36 eş olasılıklı çıktı.</p><p><b>Toplam 7:</b> (1,6) (2,5) (3,4) (4,3) (5,2) (6,1). Olasılık 6/36 = 1/6.<br><b>Toplam 12:</b> yalnız (6,6). Olasılık 1/36.</p><p>Oyun adil değil: 7, 12\'den altı kat olasıdır.</p>'),
      sirala('Olasılık sorusunu çözmek', ['Deneyi ve olayı yaz', 'Bütün çıktıları liste, tablo ya da ağaçla göster', 'Çıktıların eş olasılıklı olduğunu denetle', 'Olaya ait çıktıları say', 'Olayın sayısını toplam çıktı sayısına böl']),
      kart('Teorik ile deneysel', '<p>Para için teorik olasılık 1/2 = 0,5. Yirmi atışta 0,65 bulabilirsin, 2000 atışta 0,5\'e çok yakın bir değer beklersin.</p><p>Tekrar sayısı arttıkça <b>deneysel olasılık teorik olasılığa yaklaşır</b>. Uzun denemeden sonra fark hâlâ büyükse "çıktılar gerçekten eş olasılıklı mı?" diye sormak gerekir.</p>'),
      ozet('Önce bütün çıktıları listele: YT ile TY ayrı sayılır.', 'P(A) = olayın çıktıları ÷ bütün çıktılar, çıktılar eş olasılıklıysa.', 'Tekrar arttıkça deneysel değer teorik değere yaklaşır.')
    ],
    test: [
      ['Üç madenî para atıldığında örnek uzayda kaç çıktı vardır?', '8', '6', '3', '9', '2 · 2 · 2 = 8.', 'Topladın: 2 + 2 + 2. Her atış öncekini ikiye katlar.~Para sayısını yazdın.~3 · 3 aldın. Her paranın 2 yüzü var.', 'r', 1],
      ['İki zar atılıyor. Toplamın 5 olma olasılığı kaçtır?', '1/9', '1/18', '5/36', '1/6', '(1,4) (2,3) (3,2) (4,1): 4/36 = 1/9.', '(1,4) ile (4,1) ayrı çıktılardır, iki kez sayılmalı.~Toplamı pay olarak yazdın. Çıktıları say.~Bu, toplamın 7 olma olasılığıdır.', 'rro', 1],
      ['Hangi sayı bir olayın olasılığı olamaz?', '1,2', '0', '0,07', '1', 'Olasılık 0 ile 1 arasındadır.', '0 imkânsız olayın olasılığıdır.~0,07 küçük ama geçerli bir olasılıktır.~1 kesin olayın olasılığıdır.', 'k', 1],
      ['Üç para atılıyor. Tam iki tura gelme olasılığı kaçtır?', '3/8', '2/3', '1/2', '1/8', 'TTY, TYT, YTT: 8 çıktının 3\'ü.', 'Üç paranın ikisi diye düşündün. Çıktıları say.~En az iki tura gelmesini hesapladın: TTT de eklenmiş.~Yalnız bir sıralamayı saydın.', 'ror', 2],
      ['Bir torbada 3 kırmızı, 5 mavi özdeş bilye var. Bir öğrenci "İki renk var, kırmızı olasılığı 1/2" diyor. Hata nedir?', 'Renkler eş olasılıklı değildir', 'Olasılık 1/3 olmalıdır', 'Torbada bilye sayısı azdır', 'Mavi bilye hiç çıkmayabilir', 'Eş olasılıklı olan 8 bilyedir. Kırmızı olasılığı 3/8.', '3 bilye var diye 1/3 olmaz, toplam 8.~Sayının azlığı hesabı bozmaz.~Mavinin çıkıp çıkmaması bu hatayı açıklamaz.', 'k', 2]
    ],
    ek: [
      { s: "1'den 4'e kadar numaralı 4 eş parçalı bir çark iki kez çevriliyor. Örnek uzayda kaç çıktı vardır? Sayıların toplamının 6 olma olasılığını ondalık yazınız.", c: [['çıktı sayısı', 16], ['olasılık', .1875]], x: '4 · 4 = 16. Toplam 6: (2,4) (3,3) (4,2). 3/16 = 0,1875.', y: [[8, 'Topladın. Her çevirmenin 4 sonucu var, çarpılır.'], [.125, '(2,4) ile (4,2) çıktılarını tek saydın.']] },
      ['Teorik olasılığı 0,25 olan bir olay 40 denemede 16 kez, 4000 denemede 1012 kez görülüyor. En uygun yorum hangisidir?', 'Çok tekrarda oran teorik değere yaklaşmış', 'İlk deneyde hesap yanlış yapılmış', 'Teorik olasılık 0,40 olarak düzeltilmeli', 'Oranın ikinci deneyde uzaklaştığı görülüyor', '16/40 = 0,40; 1012/4000 = 0,253.', '40 denemede böyle bir sapma görülebilir.~4000 denemedeki sonuç 0,25\'i destekliyor.~0,253 değeri 0,25\'e çok yakın.', 'y']
    ],
    acik: [[
      '<p>İki hilesiz zar atılıyor. Toplam 8 gelirse A, toplam 5 gelirse B kazanıyor.</p><p>a) Örnek uzayda kaç çıktı vardır?</p><p>b) A ve B\'nin kazandığı çıktıları listeleyip olasılıklarını bulunuz.</p><p>c) Oyun adil midir? Değilse adil bir kural öneriniz.</p>',
      "<p>a) 6 · 6 = <b>36</b></p><p>b) Toplam 8: (2,6) (3,5) (4,4) (5,3) (6,2), <b>5/36</b>. Toplam 5: (1,4) (2,3) (3,2) (4,1), <b>4/36</b>.</p><p>c) <b>Adil değildir</b>, A'nın olasılığı daha büyüktür. Örneğin toplam 5 gelirse B, toplam 9 gelirse A kazansın: ikisi de 4/36.</p>",
      [[2, '36 çıktı buldum', 0], [5, 'İki olayı listeleyip 5/36 ve 4/36 buldum'], [3, 'Adil olmadığını yazıp eşit olasılıklı bir kural önerdim']],
      [['çıktı sayısı', 36]]
    ]],
    uret: [['ikizar', 'İki zarın toplamı', r => {
      const t = r(2, 12), n = 6 - Math.abs(7 - t); if (t === 7) return null; const l = []; for (let a = 1; a <= 6; a++) if (t - a >= 1 && t - a <= 6) l.push(`(${a},${t - a})`);
      return { s: `İki hilesiz zar atılıyor. Toplamın ${t} olduğu kaç çıktı vardır? Örnek uzayda toplam kaç çıktı vardır?`, c: [['olayın çıktı sayısı', n], ['bütün çıktılar', 36]], coz: ['Bütün çıktılar: 6 · 6 = 36', `Toplam ${t}: ${l.join(' ')}`, `Olasılık ${n}/36`], y: [[12, 'Yüzleri topladın. İki zarın sonuçları eşleşir: 6 · 6.'], ...(n > 1 ? [[Math.ceil(n / 2), 'Sırası farklı çıktıları tek saydın. (1,4) ile (4,1) ayrıdır.']] : [[2, 'Aynı çıktıyı iki kez saydın.']])] };
    }]]
  });

  const venn = (a, b, o, d) => sek(300, 170, `<rect x="6" y="6" width="288" height="158" fill="none" stroke="var(--murekkep)" stroke-width="2"/><circle cx="115" cy="88" r="58" fill="var(--mavi)" opacity=".3"/><circle cx="185" cy="88" r="58" fill="var(--kirmizi)" opacity=".3"/><text x="60" y="34">A</text><text x="230" y="34">B</text><text text-anchor="middle" x="88" y="94">${a}</text><text text-anchor="middle" x="150" y="94">${o}</text><text text-anchor="middle" x="212" y="94">${b}</text><text x="18" y="156">${d}</text>`, `Venn şeması. Yalnız A ${a}, ortak ${o}, yalnız B ${b}, ikisi de değil ${d}`);
  B2('mat', {
    kod: '9.7.2 ayrık', konu: 'Ayrık olan ve olmayan olaylar', hafta: 36, ad: 'Ya biri ya öteki', merak: '"Çift ya da 3\'ün katı" derken 6\'yı kaç kez sayarsın?',
    gorev: 'Kura çekiminde "ya da" ile bağlanan olayların olasılığını, hiçbir çıktıyı iki kez saymadan bul.',
    sahne: 'U: Hesabı sona sakladınız, iyi ettiniz. Kurada kaçıncı çıkarsak çıkalım, çalacağımız şarkı belli.',
    etiket: [['G', "Olasılık hesabının gelişiminde Pascal ile Fermat'nın 1654'teki mektuplaşması dönüm noktası sayılır.", 'Mektuplarda yarıda kalan bir oyunda ortadaki paranın nasıl bölüşüleceği tartışılır.']],
    adim: [
      sohbet('P: Kura topları 1\'den 12\'ye kadar. Çift ya da 3\'ün katı çıkarsa akşam çalıyoruz.', 'V: Altı çift var, dört tane de 3\'ün katı. On. On bölü on iki!', 'P: 6 ile 12\'yi iki kere saydın.', 'R: Demek ki akşam çalma şansımız biraz daha az.'),
      kart('Ayrık olaylar', '<p>Ortak çıktısı olmayan olaylardır. Tek zarda "2 gelmesi" ile "5 gelmesi" aynı anda olamaz.</p><p class="f">P(A veya B) = P(A) + P(B)</p><p>2 ya da 5 gelmesi: 1/6 + 1/6 = 1/3.</p>'),
      kart('Ayrık olmayan olaylar', venn('2, 4, 8, 10', '3, 9', '6, 12', '1, 5, 7, 11') + '<p>A: çift, B: 3\'ün katı. 6 ve 12 ikisinde de var. Toplarsan iki kez sayılır, bir kez çıkarırsın.</p><p class="f">P(A veya B) = P(A) + P(B) − P(A ve B)</p><p>6/12 + 4/12 − 2/12 = 8/12 = 2/3</p>'),
      ayir('Bir zar atılıyor. Olaylar ayrık mı?', { 'Ayrık': ['Tek gelmesi, 4 gelmesi', "3'ten küçük, 5'ten büyük", 'Çift gelmesi, tek gelmesi'], 'Ayrık değil': ['Çift gelmesi, asal gelmesi', "4'ten küçük, tek gelmesi", "3'ten büyük, 6 gelmesi"] }),
      tahmin('"A veya B" derken matematikte ikisinin birlikte olduğu çıktı sayılır mı?', 'Evet, bir kez sayılır', 'Hayır, dışarıda bırakılır', 'Evet, iki kez sayılır', 'Matematikte "veya", en az biri demektir. Ortak çıktı olayın içindedir ama tek çıktıdır.'),
      kart('Çözümlü örnek', '<p>30 öğrenciden 14\'ü gitar, 10\'u davul çalıyor, 4\'ü ikisini de. Rastgele seçilen öğrencinin gitar ya da davul çalma olasılığı?</p><p><b>1.</b> Ortak var, ayrık değil.<br><b>2.</b> 14 + 10 − 4 = 20 öğrenci<br><b>3.</b> 20/30 = 2/3<br><b>4.</b> Hiçbirini çalmama: 30 − 20 = 10, yani 1/3</p>'),
      kart('Olmama olasılığı', '<p>Bir olay ya olur ya olmaz. İkisinin olasılıkları toplamı 1\'dir.</p><p class="f">P(A olmaz) = 1 − P(A)</p><p>Üç para atışında "en az bir tura"yı saymak yerine tersini bul: hiç tura yok, yalnız YYY, 1/8. Cevap 1 − 1/8 = 7/8.</p>'),
      ozet('Ortak çıktı yoksa topla.', 'Ortak çıktı varsa topla ve ortağı bir kez çıkar.', '"En az bir" görünce tersini saymayı dene.')
    ],
    test: [
      ['Bir zar atılıyor. 2 ya da tek sayı gelme olasılığı kaçtır?', '2/3', '1/2', '1/3', '1/12', 'Ayrık olaylar: 1/6 + 3/6 = 4/6.', 'Yalnız tek sayıları aldın, 2\'yi eklemedin.~Olayın olmama olasılığını buldun.~Olasılıkları çarptın.', 'oor', 1],
      ['Hangi iki olay ayrıktır? (Bir zar atılıyor.)', '1 gelmesi ile çift gelmesi', 'Asal gelmesi ile çift gelmesi', "4'ten büyük ile tek gelmesi", "3'ün katı ile çift gelmesi", 'Ortak çıktıları yok.', '2 hem asal hem çifttir.~5 iki olayda da var.~6 iki olayda da var.', 'k', 1],
      ["1'den 10'a kadar numaralı kartlardan biri çekiliyor. Çift ya da 7'den büyük gelme olasılığı kaçtır?", '3/5', '4/5', '1/5', '3/20', 'Çift: 5 kart. 7\'den büyük: 8, 9, 10. Ortak: 8, 10. 5 + 3 − 2 = 6; 6/10.', 'Ortak olan 8 ve 10\'u iki kez saydın.~Yalnız ortak kartları aldın.~Olasılıkları çarptın.', 'ror', 1],
      ['P(A) = 0,5, P(B) = 0,4 ve P(A veya B) = 0,7 ise hangisi doğrudur?', 'A ile B ayrık değildir, ortak olasılık 0,2', 'A ile B ayrıktır, ortak olasılık 0', 'A ile B ayrık değildir, ortak olasılık 0,9', 'Böyle olaylar bulunamaz', '0,5 + 0,4 − x = 0,7 olduğundan x = 0,2.', 'Ayrık olsalardı 0,9 çıkardı.~0,9 toplamdır, ortak kısım 0,2.~0,7 geçerli bir değerdir, ortak çıktıyla açıklanır.', 'r', 2],
      ['Üç para atılıyor. En az bir yazı gelme olasılığı kaçtır?', '7/8', '3/8', '1/8', '1/2', 'Hiç yazı gelmemesi yalnız TTT: 1/8. 1 − 1/8 = 7/8.', 'Tam bir yazı gelmesini hesapladın.~Hiç yazı gelmemesini buldun.~"En az bir" yarısı demek değildir, çıktıları say.', 'oor', 2]
    ],
    ek: [
      { s: '40 kişilik bir grupta 22 kişi çay, 15 kişi kahve, 6 kişi ikisini de içiyor. Rastgele seçilen birinin çay ya da kahve içme olasılığını ondalık yazınız. Hiçbirini içmeyen kaç kişi vardır?', c: [['olasılık', .775], ['içmeyen kişi', 9]], x: '22 + 15 − 6 = 31. 31/40 = 0,775. 40 − 31 = 9.', y: [[.925, 'İkisini de içenleri iki kez saydın.'], [3, 'Ortak 6 kişiyi çıkarmadan hesapladın.']] },
      ['İki zar atılıyor. Toplamın 7 ya da 11 olma olasılığı kaçtır?', '2/9', '1/6', '1/18', '1/108', 'Ayrık: 6/36 + 2/36 = 8/36 = 2/9.', 'Yalnız 7\'yi saydın.~Yalnız 11\'i saydın.~Olasılıkları çarptın.', 'oor']
    ],
    acik: [[
      "<p>1'den 20'ye kadar numaralı özdeş toplardan biri çekiliyor. A: 4'ün katı gelmesi, B: 10'dan büyük gelmesi.</p><p>a) A ve B'nin çıktılarını listeleyiniz.</p><p>b) Olaylar ayrık mıdır? Nedenini yazınız.</p><p>c) A veya B'nin olasılığını bulunuz.</p>",
      '<p>a) A = {4, 8, 12, 16, 20}, B = {11, 12, …, 20}</p><p>b) <b>Ayrık değildir.</b> 12, 16 ve 20 ikisinde de vardır.</p><p>c) 5/20 + 10/20 − 3/20 = <b>12/20 = 0,6</b></p>',
      [[3, 'İki olayı doğru listeledim'], [3, 'Ortak çıktıları göstererek ayrık olmadığını yazdım'], [4, 'Olasılığı 12/20 = 0,6 buldum', 0]],
      [['P(A veya B)', .6]]
    ], [
      '<p>Bir çark 5 eş parçaya bölünmüş, parçalara 1, 2, 3, 4, 5 yazılmıştır. Çark iki kez çevriliyor.</p><p>a) Örnek uzaydaki çıktı sayısını bulunuz.</p><p>b) İki sayının aynı gelme olasılığını bulunuz.</p><p>c) Toplamın 9 ya da daha büyük gelme olasılığını bulunuz.</p><p>ç) (b) ve (c) olayları ayrık mıdır?</p>',
      '<p>a) 5 · 5 = <b>25</b></p><p>b) (1,1) … (5,5): 5/25 = <b>0,2</b></p><p>c) (4,5) (5,4) (5,5): 3/25 = <b>0,12</b></p><p>ç) <b>Ayrık değildir</b>, (5,5) ortaktır.</p>',
      [[2, '25 çıktı buldum', 0], [3, 'Aynı gelme olasılığını 0,2 buldum', 1], [3, 'Toplamın en az 9 olma olasılığını 0,12 buldum', 2], [2, '(5,5) çıktısını göstererek ayrık olmadığını yazdım']],
      [['çıktı sayısı', 25], ['aynı gelme', .2], ['toplam en az 9', .12]]
    ]],
    uret: [['veyaolasilik', 'Ayrık olmayan olaylar', r => {
      const n = [20, 25, 40, 50][r(0, 3)], a = r(8, Math.floor(n * .55)), b = r(6, Math.floor(n * .45)), o = r(2, Math.min(a, b) - 2), u = a + b - o; if (u >= n) return null;
      return { s: `${n} kişilik bir grupta ${a} kişi gitar, ${b} kişi davul, ${o} kişi ikisini de çalıyor. Rastgele seçilen birinin gitar ya da davul çalma olasılığını ondalık yazınız. Hiçbirini çalmayan kaç kişi vardır?`, c: [['olasılık', u / n], ['çalmayan', n - u]], coz: [`${a} + ${b} − ${o} = ${u} kişi`, `${u} ÷ ${n} = ${v(u / n)}`, `${n} − ${u} = ${n - u}`], y: [[(a + b) / n, 'İkisini de çalanları iki kez saydın.'], [(a + b - 2 * o) / n, 'İkisini de çalanları bütünüyle çıkardın. Bir kez sayılmalılar.']] };
    }]]
  });
}
