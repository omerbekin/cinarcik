/* Matematik, 2. dönem: eşlik ve benzerliğin devamı, algoritma ve bilişim. Biçim: 00-yardimci.js */
{
  const v = x => String(Math.round(x * 1e4) / 1e4).replace('.', ',').replace('-', '−');
  const sek = (w, h, ic, ad) => `<div class="cizim sekil"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad}">${ic}</svg></div>`;
  const yol = d => `<path class="cizgi" fill="none" style="stroke-width:3" d="${d}"/>`, yz = (x, y, s) => `<text x="${x}" y="${y}">${s}</text>`;
  const kod = (...l) => '<p class="f">' + l.join('<br>') + '</p>';
  const UCLU = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

  B2('mat', {
    kod: '9.4.3', konu: 'Benzer üçgen oluşturma', hafta: 20, ad: 'Küçük şablon, büyük flama', merak: 'Bir üçgeni bozmadan büyütmenin kaç yolu var?',
    gorev: 'Elindeki küçük şablondan, biçimi aynı kalan büyük bir sahne flaması çıkar.',
    sahne: 'U: Flama şablonun aynısı, yalnız daha büyük. Ölçüyü çarptığın için biçim bozulmadı.',
    etiket: [['G', 'Benzer üçgenlerde karşılıklı kenarların oranı sabittir.', 'Benzerliğin tanımından gelir. Flama ve ölçüleri ise kurgudur.']],
    adim: [
      sohbet('P: Sahnenin arkasına üçgen flama asacağız. Şablonun kenarları 30, 40 ve 45 cm.', 'R: Küçük kalır. Her kenara 20 cm ekleyelim.', 'V: Eklersek aynı üçgen mi olur?', 'U: Eklemeyi de çarpmayı da hesaplayın. Hangisi biçimi koruyor, görürsünüz.'),
      tahmin('Kenarları 30, 40 ve 45 cm olan üçgenin her kenarına 20 cm eklenirse yeni üçgen eskisine benzer mi?', 'Hayır, kenarların oranı değişir', 'Evet, her kenara aynı sayı eklendi', 'Evet, açılar kendiliğinden korunur', '50/30 yaklaşık 1,67, 60/40 ise 1,5 eder. Oranlar eşit değil, üçgenler benzer değil.'),
      kart('Benzer üçgen çizmenin üç yolu', '<p><b>1. Kenarları çarp:</b> Üç kenarı da aynı sayıyla çarp.</p><p><b>2. Paralel çiz:</b> Bir kenara paralel çizilen doğru, diğer iki kenarı kesince içeride benzer bir üçgen oluşur.</p><p><b>3. İki açıyı kopyala:</b> Yeni bir kenarın iki ucuna aynı iki açıyı çiz. Üçüncü açı da eşit olur.</p>'),
      kart('Çözümlü örnek', "<p>ABC üçgeninde AB = 12, AC = 18, BC = 15 cm. D, AB üzerinde ve AD = 8 cm. DE, BC'ye paralel.</p><p><b>1.</b> Paralellikten açılar eşit: ADE ile ABC benzer.<br><b>2.</b> Oran: AD/AB = 8/12 = 2/3<br><b>3.</b> AE = 18 · 2/3 = 12 cm<br><b>4.</b> DE = 15 · 2/3 = 10 cm</p>"),
      ayir('6, 8, 10 üçgenine benzer mi?', { 'Benzer': ['3, 4, 5', '9, 12, 15', '12, 16, 20'], 'Benzer değil': ['7, 9, 11', '6, 8, 12', '5, 7, 9'] }),
      sirala('Şablondan 1,5 kat büyük flama', ['Şablonun üç kenarını ölç', 'Her kenarı 1,5 ile çarp', 'En uzun yeni kenarı kumaşa çiz', 'Diğer iki kenarı pergelle uçlardan işaretle', 'Yayların kesiştiği noktayı uçlarla birleştir', 'Açıları şablonla karşılaştırıp kontrol et']),
      kart('Gözden geçir', '<p>Benzerlik oranı k, yeni kenarın eski kenara bölümüdür.</p><p>k > 1 ise üçgen büyür. 0 < k < 1 ise küçülür. k = 1 ise üçgenler <b>eştir</b>.</p><p>Çevre de k katına çıkar, çünkü bütün kenarlar k ile çarpılmıştır. <b>Açılar ise değişmez.</b> Kenar 2 katına çıkınca 50°\'lik açı 100° olmaz.</p>'),
      ozet('Benzer üçgen için kenarlar çarpılır, sayı eklenmez.', 'Bir kenara paralel doğru, benzer bir üçgen oluşturur.', 'Açılar aynı kalır, kenarlar ve çevre k katına çıkar.')
    ],
    test: [
      ['Kenarları 4, 6 ve 8 cm olan üçgene hangisi benzerdir?', '10, 15, 20 cm', '8, 10, 12 cm', '5, 7, 9 cm', '6, 9, 16 cm', '10/4 = 15/6 = 20/8 = 2,5. Üç oran da eşit.', "Her kenara 4 eklenmiş. Benzerlikte oran sabit olmalı.~Her kenara 1 eklenmiş. Oranlar eşit değil.~İlk iki oran 1,5 ama 16/8 = 2. Üç kenara da bak.", 'rro', 1],
      ["Bir üçgenin bütün kenarları 3 katına çıkarılıyor. Eski üçgendeki 50°'lik açının karşılığı kaç derecedir?", '50°', '150°', '53°', '130°', 'Benzer üçgenlerde karşılıklı açılar eşittir. Yalnız kenarlar çarpılır.', "Açıyı da 3 ile çarptın. Oran yalnız uzunluklara uygulanır.~Açıya 3 ekledin. Açılar değişmez.~Bütünleyenini aldın. Karşılıklı açılar eşittir.", 'k', 1],
      ["ABC üçgeninde D, AB üzerinde; E, AC üzerinde ve DE, BC'ye paraleldir. AD = 6, DB = 3, BC = 12 cm ise DE kaç cm'dir?", '8 cm', '6 cm', '4 cm', '18 cm', 'AB = 9. Oran AD/AB = 6/9 = 2/3 ve DE = 12 · 2/3 = 8 cm.', "DB/AD oranını aldın. Küçük üçgenin kenarı AD, büyüğünki AB'dir.~DB/AB oranını aldın. Küçük üçgenin kenarı AD'dir.~Oranı ters çevirdin. Küçük üçgenin kenarı büyükten kısa olmalı.", 'r', 2],
      ['Bir üçgene benzer üçgen çizmek için asıl üçgenin hangi bilgisi tek başına yetmez?', 'Yalnız bir açısı', 'İki açısı', 'Üç kenarı', 'İki kenarı ve aralarındaki açı', 'Aynı açıya sahip çok farklı biçimde üçgen çizilebilir.', "İki açı üçüncüyü de belirler, bu yeterlidir.~Üç kenar aynı sayıyla çarpılarak benzer üçgen çizilir.~Bu bilgi üçgenin biçimini belirler, yeterlidir.", 'k', 1],
      ["Kenarları 6, 9 ve 12 cm olan üçgene benzer bir üçgenin en uzun kenarı 8 cm'dir. Bu üçgenin çevresi kaç cm'dir?", '18 cm', '27 cm', '23 cm', '15 cm', 'k = 8/12 = 2/3. Eski çevre 27 cm, yeni çevre 27 · 2/3 = 18 cm.', "Bu eski üçgenin çevresi. Yeni üçgen küçültülmüş.~Çevreden yalnız 4 çıkardın. Bütün kenarlar küçülür.~Her kenardan 4 çıkardın. Benzerlikte çarpılır.", 'orr', 2]
    ],
    ek: [
      { s: "Şablonun kenarları 25, 30 ve 35 cm. Benzer bir flamanın en kısa kenarı 75 cm olacak. Diğer iki kenar kaç cm'dir?", c: [['orta kenar (cm)', 90], ['uzun kenar (cm)', 105]], x: 'k = 75/25 = 3. Orta kenar 30 · 3 = 90 cm, uzun kenar 35 · 3 = 105 cm.', y: [[80, 'Kenara 50 ekledin. Benzerlikte bütün kenarlar aynı sayıyla çarpılır.'], [85, 'Kenara 50 ekledin. Benzerlikte bütün kenarlar aynı sayıyla çarpılır.']] },
      ['Kenarları 10, 15 ve 20 cm olan üçgenin her kenarından 5 cm çıkarılıyor. Hangisi doğrudur?', 'Yeni uzunluklarla üçgen çizilemez', 'Yeni üçgen benzerdir, çünkü hepsi 5 azaldı', 'Yeni üçgen benzerdir, oran 1/2 olur', 'Yeni üçgen eskisine eştir', '5 + 10 = 15 olduğundan üçgen eşitsizliği sağlanmaz. Üç nokta aynı doğru üzerinde kalır.', "Eşit miktarda azalma oranı korumaz.~Yalnız 5/10 = 1/2 olur. 10/15 ve 15/20 farklıdır.~Eş üçgenlerde kenarlar değişmez.", 'y']
    ],
    acik: [[
      "<p>Şekilde DE, BC'ye paraleldir. AD = 9 cm, DB = 6 cm, AE = 12 cm ve BC = 20 cm.</p>" + sek(300, 210, yol('M150 20L30 180H270Z') + yol('M78 116H222') + yz(144, 14, 'A') + yz(12, 188, 'B') + yz(276, 188, 'C') + yz(60, 116, 'D') + yz(228, 116, 'E') + yz(92, 66, '9') + yz(34, 148, '6') + yz(194, 66, '12') + yz(140, 200, '20'), 'ABC üçgeni ve BC kenarına paralel DE doğru parçası. AD 9, DB 6, AE 12, BC 20.') + '<p>Şekil ölçekli değildir.</p><p>a) ADE ile ABC üçgenlerinin benzer olduğunu açıklayınız.</p><p>b) DE uzunluğunu bulunuz.</p><p>c) EC uzunluğunu bulunuz.</p><p>ç) DE uzunluğunu bulmak için 20 sayısını 9/6 ile çarpan bir öğrencinin hatasını açıklayınız.</p>',
      "<p>a) DE ile BC paralel olduğundan yöndeş açılar eşittir: ADE açısı ABC açısına, AED açısı ACB açısına eşittir. İki açısı eşit olan üçgenler benzerdir.</p><p>b) AB = 9 + 6 = 15 cm. Oran 9/15 = 3/5 ve DE = 20 · 3/5 = 12 cm.</p><p>c) AC = 12 : 3/5 = 20 cm. EC = 20 − 12 = 8 cm.</p><p>ç) 9/6, AD'nin DB'ye oranıdır. DB küçük üçgenin de büyük üçgenin de kenarı değildir. Karşılıklı kenarlar AD ile AB'dir.</p>",
      [[3, 'Yöndeş açıların eşitliğinden benzerliği gösterir.'], [3, 'DE = 12 cm bulur.', 0], [2, 'EC = 8 cm bulur.', 1], [2, 'Karşılıklı kenarın DB değil AB olduğunu açıklar.']],
      [['DE (cm)', 12], ['EC (cm)', 8]]
    ]],
    uret: [['benzerucgen', 'Benzer üçgenin kenarı', r => {
      const a = r(3, 9), b = a + r(1, 5), c = b + r(1, a - 1), k = [1.5, 2, 2.5, 3, 4][r(0, 4)];
      return { s: `Kenarları ${a}, ${b} ve ${c} cm olan üçgene benzer bir üçgenin en kısa kenarı ${v(a * k)} cm'dir. Bu üçgenin en uzun kenarı kaç cm'dir?`, c: [['en uzun kenar (cm)', c * k]], coz: [`Oran: k = ${v(a * k)} / ${a} = ${v(k)}`, `En uzun kenar: ${c} · ${v(k)} = ${v(c * k)} cm`], y: [[c + a * k - a, 'Kenarlara aynı sayıyı ekledin. Benzerlikte aynı sayıyla çarpılır.'], [b * k, 'Orta kenarı hesapladın, soru en uzun kenarı istiyor.'], [(a + b + c) * k, 'Çevreyi buldun, soru en uzun kenarı istiyor.']] };
    }]]
  });

  B2('mat', {
    kod: '9.4.4', konu: 'Tales teoremi', hafta: 20, ad: 'Fenerin gölgesi', merak: 'Tırmanmadan bir deniz fenerinin boyu nasıl ölçülür?',
    gorev: 'Paralel doğruların kurduğu orantıyı kanıtla ve ulaşamadığın bir yüksekliği hesapla.',
    sahne: 'U: Bir çubuk, bir metre, biraz güneş. Fenerin boyunu bulmaya yetti.',
    etiket: [['R', "Thales'in bir piramidin yüksekliğini gölgesinden bulduğu anlatılır.", 'Bu olay Thales\'ten çok sonra yazılmış antik kaynaklarda geçer. Kendi yazdığı bir metin yoktur.'], ['G', 'Paralel doğrular, kendilerini kesen doğruları orantılı parçalara ayırır.', 'Tales teoremi, bölümde kanıtlanıyor.']],
    adim: [
      sohbet('R: Şu fener kaç metredir?', 'P: Çıkıp ip sarkıtalım mı?', 'V: Kapısı kilitli. Zaten gerek yok, gölgesi önümüzde duruyor.', 'U: Yanına bir çubuk dik. Aynı güneş ikisine de aynı açıyla vuruyor.'),
      tahmin("1,5 m'lik dik çubuğun gölgesi 2 m. Aynı anda fenerin gölgesi 24 m ölçülüyor. Fener kaç metre?", '18 m', '32 m', '23,5 m', 'Boy, gölgenin 1,5/2 = 0,75 katıdır. 24 · 0,75 = 18 m.'),
      kart('Tales teoremi', '<p>Birbirine paralel en az üç doğru, kendilerini kesen iki doğru üzerinde <b>orantılı</b> parçalar ayırır.</p><p>Birinci kesen üzerinde AB ve BC, ikincisi üzerinde DE ve EF oluşuyorsa:</p><p class="f">AB / BC = DE / EF</p><p>Üçgende sonucu şudur: DE, BC\'ye paralelse</p><p class="f">AD / DB = AE / EC</p>'),
      sirala('Üçgendeki biçimini kanıtla', ['DE ile BC paraleldir', 'Yöndeş açılar eşittir', 'ADE ile ABC üçgenleri benzerdir (A.A.)', 'AB/AD = AC/AE yazılır', 'AB = AD + DB ve AC = AE + EC konur', '1 + DB/AD = 1 + EC/AE elde edilir', 'DB/AD = EC/AE kalır']),
      kart('Çözümlü örnek', '<p>Üç paralel çit, iki yolu kesiyor. Birinci yoldaki parçalar 4 m ve 6 m. İkinci yoldaki ilk parça 5 m. İkinci parça kaç metre?</p><p><b>1.</b> Aynı çitlerin arasındaki parçaları eşleştir: 4 ile 5, 6 ile x.<br><b>2.</b> Orantı: 4/6 = 5/x<br><b>3.</b> 4x = 30<br><b>4.</b> x = 7,5 m</p>'),
      esle('DE, BC\'ye paralel. Eşit oranı bul', [['AD / DB', 'AE / EC'], ['AD / AB', 'DE / BC'], ['DB / AB', 'EC / AC'], ['BC / DE', 'AC / AE']]),
      kart('En sık yapılan hata', '<p>AD/DB oranı parçaları karşılaştırır. <b>DE/BC</b> bu orana eşit değildir.</p><p>DE ve BC iki ayrı üçgenin kenarlarıdır. Bu yüzden DE\'yi ararken <b>küçük üçgen / büyük üçgen</b> oranı kullanılır:</p><p class="f">DE / BC = AD / AB</p><p>Teorem yalnız doğrular <b>paralelse</b> kullanılır.</p>'),
      ozet('Paralel doğrular, kesenleri orantılı parçalara ayırır.', 'AD/DB = AE/EC, ama DE/BC = AD/AB.', 'Kanıtın yolu: paralellik, eşit açılar, benzerlik, orantı.')
    ],
    test: [
      ['Üç paralel doğru iki keseni kesiyor. Birinci kesende parçalar 6 ve 9 cm, ikincide ilk parça 8 cm. İkinci parça kaç cm\'dir?', '12 cm', '11 cm', '13,5 cm', '6,75 cm', '6/9 = 8/x, 6x = 72, x = 12 cm.', "Aradaki 3 cm'lik farkı ekledin. Parçalar arasında oran sabittir.~9 · 9/6 yaptın. İkinci kesenin parçasını, 8'i kullan.~Eşleştirmeyi ters kurdun. 6 ile 8, 9 ile x aynı doğruların arasındadır.", 'r', 1],
      ['Tales teoreminin kullanılabilmesi için hangisi gerekir?', 'Kesilen doğruların paralel olması', 'Kesenlerin birbirine dik olması', 'Bütün parçaların eşit uzunlukta olması', 'Kesenlerin birbirine paralel olması', 'Eşit açıları sağlayan, doğruların paralelliğidir.', "Kesenler herhangi bir açıyla gelebilir.~Parçaların eşit değil orantılı olması beklenir.~Paralel olması gereken kesenler değil, onların kestiği doğrulardır.", 'k', 1],
      ["ABC üçgeninde DE, BC'ye paralel. AD = 4, DB = 2, BC = 9 cm ise DE kaç cm'dir?", '6 cm', '18 cm', '4,5 cm', '3 cm', 'AB = 6. DE = 9 · 4/6 = 6 cm.', "AD/DB oranını kullandın. DE için AD/AB gerekir.~BC'yi ikiye böldün. D, AB'nin ortası değildir.~DB/AB oranını kullandın. Küçük üçgenin kenarı AD'dir.", 'r', 2],
      ["ABC üçgeninde DE, BC'ye paralel. AD = 5, DB = 3, AE = 7,5 cm ise EC kaç cm'dir?", '4,5 cm', '5,5 cm', '12 cm', '12,5 cm', '5/3 = 7,5/EC, EC = 22,5/5 = 4,5 cm.', "Farkı kullandın: 7,5 − 2. Parçalar orantılıdır.~AC'nin tamamını buldun. Soru EC'yi istiyor.~Oranı ters kurdun: 7,5 · 5/3.", 'ror', 2],
      ['Gölgeyle yükseklik ölçerken çubuğun ve fenerin gölgesi neden aynı anda ölçülür?', 'Güneşin geliş açısı değişir', 'Fenerin boyu gün içinde değişir', 'Gölge yalnız öğle vakti oluşur', 'Çubuk fenerden uzun olmalıdır', 'Açı aynıysa üçgenler benzerdir. Saat ilerledikçe açı ve gölge boyu değişir.', "Değişen fenerin boyu değil, gölgesinin boyudur.~Gölge güneşli her saatte oluşur, boyu değişir.~Çubuğun boyu önemli değil, dik durması yeter.", 'y', 1]
    ],
    ek: [
      { s: "Dik duran 1,2 m'lik çubuğun gölgesi 1,6 m, aynı anda bir ağacın gölgesi 12 m'dir. Ağacın boyu kaç metredir?", c: [['boy (m)', 9]], x: '1,2/1,6 = 0,75. Ağacın boyu 12 · 0,75 = 9 m.', y: [[16, 'Oranı ters kurdun. Çubuğun boyu gölgesinden kısa, ağacınki de kısa olmalı.'], [11.6, 'Farkı çıkardın. Boy ile gölge arasında oran sabittir.']] },
      ["ABC üçgeninde D, AB üzerinde; E, AC üzerinde. AD = 6, DB = 4, AE = 9, EC = 5 cm. DE, BC'ye paralel midir?", 'Hayır, AD/DB ile AE/EC eşit değildir', 'Evet, AD/DB ile AE/EC birbirine eşittir', 'Evet, D ile E kenarların üzerindedir', "Hayır, çünkü DE, BC'den kısadır", '6/4 = 1,5 ve 9/5 = 1,8. Oranlar farklı olduğundan paralel değildir.', "Oranları hesapla: 1,5 ve 1,8.~Kenarların üzerinde olmak paralellik için yetmez.~Paralel olsaydı da DE daha kısa olurdu.", 'iky']
    ],
    acik: [[
      '<p>d<sub>1</sub>, d<sub>2</sub> ve d<sub>3</sub> doğruları paraleldir.</p>' + sek(320, 190, yol('M20 30H300M20 80H300M20 160H300') + yol('M90 10L40 180M210 10L280 180') + yz(302, 34, 'd₁') + yz(302, 84, 'd₂') + yz(302, 164, 'd₃') + yz(84, 60, '5') + yz(66, 126, '8') + yz(204, 62, '6') + yz(230, 126, 'x'), 'Üç paralel doğruyu kesen iki doğru. Birinci kesende parçalar 5 ve 8, ikinci kesende 6 ve x.') + "<p>a) x uzunluğunu bulunuz.</p><p>b) DE, BC'ye paralel olmak üzere AD/DB = AE/EC eşitliğini benzerlikten yararlanarak kanıtlayınız.</p><p>c) d<sub>2</sub> doğrusu paralel olmasaydı aynı orantıyı kurabilir miydiniz? Nedenini yazınız.</p>",
      '<p>a) 5/8 = 6/x olduğundan 5x = 48 ve x = 9,6 bulunur.</p><p>b) DE, BC\'ye paralel olduğundan yöndeş açılar eşittir ve ADE ile ABC üçgenleri benzerdir. AB/AD = AC/AE yazılır. AB = AD + DB, AC = AE + EC konursa 1 + DB/AD = 1 + EC/AE olur. Buradan DB/AD = EC/AE, yani AD/DB = AE/EC elde edilir.</p><p>c) Kurulamazdı. Paralellik olmayınca karşılıklı açılar eşit olmaz ve benzerlik kaybolur.</p>',
      [[3, 'x = 9,6 bulur.', 0], [2, 'Paralellikten açı eşitliğini ve benzerliği yazar.'], [3, 'Orantıyı kenarları parçalayarak sonuca taşır.'], [2, 'Paralellik olmadan benzerliğin kaybolduğunu açıklar.']],
      [['x', 9.6]]
    ]],
    uret: [['talesparca', 'Paralel doğrularda orantı', r => {
      const a = r(2, 10), b = r(2, 12), c = r(2, 15), x = b * c / a;
      if (a === b || a === c || (x * 100) % 1 || x > 60) return null;
      return { s: `Üç paralel doğru iki keseni kesiyor. Birinci kesende sırayla ${a} cm ve ${b} cm, ikinci kesende sırayla ${c} cm ve x cm'lik parçalar oluşuyor. x kaçtır?`, c: [['x (cm)', x]], coz: [`Aynı doğruların arasındaki parçalar eşleşir: ${a} / ${b} = ${c} / x`, `${a} · x = ${b} · ${c} = ${b * c}`, `x = ${v(x)} cm`], y: [[c + b - a, 'Parçaların farkını ekledin. Tales teoreminde oran sabittir.'], [a * c / b, 'Oranı ters kurdun. Aynı doğruların arasındaki parçaları eşleştir.'], [a * b / c, 'Yanlış parçaları eşleştirdin. İkinci kesendeki parça x ile aynı orana girer.']].filter(y => y[0] > 0) };
    }]]
  });

  B2('mat', {
    kod: '9.4.4 dik üçgen', konu: 'Öklid ve Pisagor teoremleri', hafta: 21, ad: 'Rampa hesabı', merak: 'Bir dik üçgenin içinde saklı iki küçük üçgen ne işe yarar?',
    gorev: 'Yükleme rampasının boyunu ve destek direğini hesapla, kullandığın teoremi kanıtla.',
    sahne: 'U: Rampa da destek de tam oturdu. Kanıtlayabildiğin formülü unutmak zordur.',
    etiket: [['G', 'Pisagor teoremi, Öklid teoreminden birkaç satırda çıkar.', 'Kanıt bölümde yapılıyor. Pisagor teoreminin bilinen çok sayıda kanıtı vardır.']],
    adim: [
      sohbet('V: Amfileri kasaya elle kaldırmak yordu. Rampa yapalım.', 'P: Kasa yerden 1 metre yüksekte. Rampanın ucu 2,4 metre geriden başlasın.', 'R: Kalasın boyu 3,4 metre olur o zaman.', 'U: Köşeyi dolanmıyorsun ki, çapraz gidiyorsun. Hesapla da öyle keselim.'),
      tahmin('Yatayda 2,4 m, dikeyde 1 m olan rampanın boyu kaç metredir?', '2,6 m', '3,4 m', '1,4 m', '2,4² + 1² = 5,76 + 1 = 6,76 ve karekökü 2,6 m.'),
      kart('Tek yükseklik, üç benzer üçgen', sek(300, 160, yol('M20 135H280L85 22Z') + yol('M85 22V135') + yz(80, 15, 'A') + yz(6, 150, 'B') + yz(282, 150, 'C') + yz(80, 153, 'H') + yz(44, 129, 'p') + yz(178, 129, 'k') + yz(92, 92, 'h') + yz(38, 76, 'c') + yz(186, 72, 'b'), 'A açısı dik olan ABC üçgeni ve hipotenüse inen AH yüksekliği') + '<p>Dik köşeden hipotenüse inen yükseklik, üçgeni ikiye böler. İki küçük üçgen hem birbirine hem büyüğe <b>benzerdir</b>, çünkü üçünün de açıları aynıdır.</p><p class="f">h² = p · k<br>c² = p · a, b² = k · a</p><p>a, hipotenüsün tamamıdır: a = p + k.</p>'),
      kart('Öklid\'den Pisagor\'a', '<p>İki dik kenar için Öklid bağıntılarını topla:</p><p class="f">b² + c² = k · a + p · a<br>= a · (k + p)<br>= a · a = a²</p><p>Yani dik kenarların kareleri toplamı, hipotenüsün karesidir. Bu, <b>Pisagor teoremidir</b>.</p><p>Tersi de doğrudur: Kenarlar a² = b² + c² eşitliğini sağlıyorsa üçgen diktir.</p>'),
      kart('Çözümlü örnek', '<p>Yükseklik hipotenüsü 9 cm ve 16 cm\'lik parçalara ayırıyor.</p><p><b>1.</b> h² = 9 · 16 = 144, h = 12 cm<br><b>2.</b> a = 9 + 16 = 25 cm<br><b>3.</b> c² = 9 · 25 = 225, c = 15 cm<br><b>4.</b> b² = 16 · 25 = 400, b = 20 cm</p><p><b>Kontrol:</b> 15² + 20² = 225 + 400 = 625 = 25²</p>'),
      esle('Bağıntıyı tamamla', [['h²', 'p · k'], ['c² (p tarafındaki kenar)', 'p · a'], ['b² (k tarafındaki kenar)', 'k · a'], ['a²', 'b² + c²']]),
      ayir('Bu kenarlarla dik üçgen olur mu?', { 'Dik üçgen': ['5, 12, 13', '8, 15, 17', '9, 12, 15'], 'Dik değil': ['4, 5, 6', '6, 8, 11', '7, 9, 12'] }),
      ozet('Pisagor: a² = b² + c². a, hipotenüstür.', 'Öklid: h² = p · k, dik kenar² = yakın parça · hipotenüs.', 'İkisinin de temeli benzer dik üçgenlerdir.')
    ],
    test: [
      ['Dik üçgende hipotenüse inen yükseklik, hipotenüsü 2 cm ve 8 cm\'ye ayırıyor. Yükseklik kaç cm\'dir?', '4 cm', '5 cm', '10 cm', '16 cm', 'h² = 2 · 8 = 16, h = 4 cm.', "Parçaların ortalamasını aldın. Çarpımın karekökü gerekir.~Parçaları topladın. Bu, hipotenüstür.~Karekök almadın. 16, h²'dir.", 'rri', 1],
      ['Dik üçgende bir dik kenarın hipotenüs üzerindeki parçası 5 cm, hipotenüs 20 cm. Bu dik kenar kaç cm\'dir?', '10 cm', '√75 cm', '15 cm', '25 cm', 'c² = 5 · 20 = 100, c = 10 cm.', "Yüksekliği buldun: h² = 5 · 15. Dik kenar için hipotenüsün tamamı kullanılır.~Diğer parçayı buldun: 20 − 5.~İki sayıyı topladın. Öklid bağıntısında çarpılır.", 'ror', 2],
      ['Hipotenüsü 25 cm, bir dik kenarı 7 cm olan dik üçgenin diğer dik kenarı kaç cm\'dir?', '24 cm', '18 cm', '32 cm', '√674 cm', '25² − 7² = 625 − 49 = 576 ve √576 = 24 cm.', "Uzunlukları çıkardın. Kareleri çıkarılır.~Uzunlukları topladın. Dik kenar hipotenüsten kısa olmalı.~Kareleri topladın. 25 zaten hipotenüs, kareler çıkarılır.", 'r', 1],
      ['h² = p · k bağıntısı hangi bilgiden elde edilir?', 'Yüksekliğin ayırdığı iki üçgenin benzerliğinden', 'Yüksekliğin hipotenüsü iki eşit parçaya bölmesinden', 'Yüksekliğin ayırdığı iki üçgenin eş olmasından', 'İki dik kenarın eşit olmasından', 'Benzerlikten h/p = k/h yazılır, buradan h² = p · k çıkar.', "Yükseklik genelde hipotenüsü ortalamaz.~Üçgenler benzerdir, eş olmaları için ikizkenarlık gerekir.~Bağıntı her dik üçgende geçerlidir.", 'k', 2],
      ['Hangi üç uzunluk bir dik üçgenin kenarları olamaz?', '6, 8, 11', '5, 12, 13', '8, 15, 17', '9, 12, 15', '6² + 8² = 100 ama 11² = 121.', "25 + 144 = 169 = 13², dik üçgendir.~64 + 225 = 289 = 17², dik üçgendir.~81 + 144 = 225 = 15², dik üçgendir.", 'i', 1]
    ],
    ek: [
      { s: 'Dik üçgende yükseklik, hipotenüsü 4 cm ve 12 cm\'lik parçalara ayırıyor. 4 cm\'lik parçanın yanındaki dik kenar ile hipotenüs kaç cm\'dir?', c: [['dik kenar (cm)', 8], ['hipotenüs (cm)', 16]], x: 'a = 4 + 12 = 16 cm. c² = 4 · 16 = 64, c = 8 cm.', y: [[64, 'Karekök almayı unuttun.'], [48, 'Parçaları çarptın. Dik kenar için parça hipotenüsün tamamıyla çarpılır, sonra karekök alınır.']] },
      ['5 m\'lik bir kalas dik duvara dayalı, alt ucu duvardan 3 m uzakta. Alt uç 1 m daha uzaklaştırılırsa üst uç ne kadar aşağı iner?', '1 m', '2 m', '3 m', '4 m', 'Önce yükseklik √(25 − 9) = 4 m, sonra √(25 − 16) = 3 m. Fark 1 m.', "Yeni yüksekliği hesapla: √(25 − 16) = 3 m.~3 m, yeni yüksekliktir. Soru inme miktarını istiyor.~4 m, eski yüksekliktir. Soru aradaki farkı istiyor.", 'ioo']
    ],
    acik: [[
      '<p>Şekilde A açısı diktir ve AH, BC kenarına diktir. BH = 3,6 cm, HC = 6,4 cm.</p>' + sek(300, 170, yol('M20 145H280L114 20Z') + yol('M114 20V145') + yz(109, 14, 'A') + yz(6, 160, 'B') + yz(282, 160, 'C') + yz(109, 163, 'H') + yz(54, 139, '3,6') + yz(178, 139, '6,4'), 'A açısı dik üçgen, hipotenüs parçaları 3,6 ve 6,4') + '<p>a) AH uzunluğunu bulunuz.</p><p>b) AB ve AC uzunluklarını bulunuz.</p><p>c) b² = k · a ve c² = p · a bağıntılarını kullanarak Pisagor teoremini kanıtlayınız.</p>',
      '<p>a) AH² = 3,6 · 6,4 = 23,04 ve AH = 4,8 cm.</p><p>b) BC = 10 cm. AB² = 3,6 · 10 = 36, AB = 6 cm. AC² = 6,4 · 10 = 64, AC = 8 cm.</p><p>c) b² + c² = k · a + p · a = a · (k + p). k + p = a olduğundan b² + c² = a² bulunur.</p>',
      [[3, 'AH = 4,8 cm bulur.', 0], [2, 'AB = 6 cm bulur.', 1], [2, 'AC = 8 cm bulur.', 2], [3, 'Bağıntıları toplayıp k + p = a yazarak kanıtı tamamlar.']],
      [['AH (cm)', 4.8], ['AB (cm)', 6], ['AC (cm)', 8]]
    ]],
    uret: [
      ['oklid', 'Öklid teoremi', r => {
        const m = r(1, 6), n = r(1, 6), t = r(1, 3), p = m * m * t, k = n * n * t, h = m * n * t;
        if (m === n || h > 60) return null;
        return { s: `Dik üçgende hipotenüse inen yükseklik, hipotenüsü ${p} cm ve ${k} cm'lik parçalara ayırıyor. Yükseklik kaç cm'dir?`, c: [['yükseklik (cm)', h]], coz: ['Öklid teoremi: h² = p · k', `h² = ${p} · ${k} = ${p * k}`, `h = ${h} cm`], y: [[p * k, 'Karekök almayı unuttun.'], [p + k, 'Parçaları topladın, bu hipotenüstür.'], [(p + k) / 2, 'Parçaların ortalamasını aldın. Çarpımlarının karekökü gerekir.']] };
      }],
      ['pisagor', 'Pisagor teoremi', r => {
        const [x, y, z] = UCLU[r(0, 3)], k = r(1, 5), t = r(0, 2), a = x * k, b = y * k, c = z * k;
        const s = t === 0 ? `Dik kenarları ${a} cm ve ${b} cm olan dik üçgenin hipotenüsü kaç cm'dir?` : `Hipotenüsü ${c} cm, bir dik kenarı ${t === 1 ? a : b} cm olan dik üçgenin diğer dik kenarı kaç cm'dir?`, q = t === 1 ? a : b, son = t === 0 ? c : t === 1 ? b : a;
        return { s, c: [['uzunluk (cm)', son]], coz: t === 0 ? ['Hipotenüs² = dik kenarların kareleri toplamı', `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}`, `Hipotenüs: ${c} cm`] : ['Dik kenar² = hipotenüs² − diğer dik kenar²', `${c}² − ${q}² = ${c * c} − ${q * q} = ${son * son}`, `Dik kenar: ${son} cm`], y: t === 0 ? [[a + b, 'Uzunlukları topladın. Kareleri toplanır.'], [c * c, 'Karekök almayı unuttun.']] : [[c - q, 'Uzunlukları çıkardın. Kareleri çıkarılır.'], [son * son, 'Karekök almayı unuttun.'], [c + q, 'Topladın. Hipotenüs en uzun kenardır, sonuç ondan kısa olmalı.']] };
      }]
    ]
  });

  B2('mat', {
    kod: '9.4.5', konu: 'Eşlik ve benzerlik problemleri', hafta: 22, ad: 'Karşıya geçmeden', merak: 'Üzerinden geçemediğin bir nehrin genişliğini nasıl ölçersin?',
    gorev: 'Nehrin genişliğini bu yakadan ölç ve sonucunu ikinci bir yolla kontrol et.',
    sahne: 'U: İyi çözüm, kontrol edilmiş çözümdür. İki yoldan aynı sayı çıktıysa içim rahat.',
    etiket: [['G', 'Nehir genişliği, bu yakada kurulan eş ya da benzer üçgenle ölçülebilir.', 'Arazi ölçümünde kullanılan bilinen bir geometri yöntemidir. Bölümdeki nehir ve sayılar kurgudur.']],
    adim: [
      sohbet('R: Köprü kapalıymış. Nehir ne kadar geniş acaba?', 'P: Haritada görünmüyor, çok dar bir kol.', 'V: Karşıda, tam kıyıda bir ağaç var. Onu hedef alabiliriz.', 'U: Suya girmek yok. Bu yakada bir üçgen kurun, gerisi hesap.'),
      kart('Önce plan', '<p>Her problemde aynı sırayı izle:</p><p><b>1.</b> Ne verilmiş, ne isteniyor?<br><b>2.</b> Şekli çiz, sayıları üstüne yaz.<br><b>3.</b> Eş, benzer ya da dik üçgen ara.<br><b>4.</b> Orantıyı ya da bağıntıyı kur, çöz.<br><b>5.</b> Sonuç mantıklı mı? Başka yolla kontrol et.</p>'),
      kart('Çözümlü örnek', sek(300, 190, `<path class="izgara" d="M10 100H290"/>` + yol('M60 20V100H180V150L60 20') + yz(44, 24, 'A') + yz(42, 114, 'B') + yz(120, 118, 'C') + yz(186, 98, 'D') + yz(186, 160, 'E') + yz(130, 56, 'nehir') + yz(74, 116, '20 m') + yz(146, 93, '5 m') + yz(188, 130, '8 m') + yz(42, 66, '?'), 'Nehrin karşısındaki A ağacı, bu yakada B, C, D ve E noktaları') + '<p>Şekil ölçekli değil. BC = 20 m, CD = 5 m, DE = 8 m. B ve D açıları dik, A, C, E aynı doğruda.</p><p><b>1.</b> C\'deki ters açılar eşit, dik açılar eşit: üçgenler benzer.<br><b>2.</b> AB/DE = BC/CD<br><b>3.</b> AB/8 = 20/5 = 4<br><b>4.</b> AB = 32 m</p>'),
      tahmin('Aynı düzenekte BC ve CD eşit seçilseydi ne değişirdi?', 'DE, nehrin genişliğine eşit olurdu', 'Üçgenler artık benzer olmazdı', 'DE, genişliğin yarısı olurdu', 'Oran 1 olunca üçgenler eş olur. Genişlik hesapsız, doğrudan DE ölçülerek bulunur.'),
      ayir('Hangi strateji?', { 'Benzerlik': ['Gölgeden direk boyu bulmak', 'Küçük plandan gerçek uzunluğu bulmak'], 'Eşlik': ['Karşı kıyıdaki üçgenin aynısını bu yakada kurmak'], 'Pisagor': ['Dikdörtgen sahnenin köşegenini bulmak', 'Yatayı ve yüksekliği bilinen rampanın boyunu bulmak'] }),
      sirala('Problemi çözme sırası', ['Verilenleri ve isteneni yaz', 'Şekli çiz, uzunlukları yerleştir', 'Benzer üçgenleri ve nedenini belirle', 'Karşılıklı kenarlarla orantıyı kur', 'Bilinmeyeni hesapla', 'Sonucu şekle bakarak kontrol et']),
      kart('Aynayla yükseklik', '<p>Yere bir ayna koy, direğin tepesini aynada görene kadar geri çekil. Işık eşit açıyla yansıdığı için iki dik üçgen benzerdir.</p><p>Göz yüksekliği 1,6 m, aynaya uzaklığın 2 m, aynanın direğe uzaklığı 10 m ise:</p><p class="f">direk / 1,6 = 10 / 2<br>direk = 8 m</p><p>Aynaya bakarken güneşi hedef alma.</p>'),
      ozet('Çiz, eşleştir, orantı kur, kontrol et.', 'Karşılıklı açılar eşitse üçgenler benzerdir. Oran 1 ise eştir.', 'Dik üçgende iki kenar biliniyorsa Pisagor yeter.')
    ],
    test: [
      ['Nehir ölçme düzeneğinde BC = 12 m, CD = 4 m, DE = 7 m. Nehrin genişliği AB kaç metredir?', '21 m', '28 m', '15 m', '2,3 m', 'AB/7 = 12/4 = 3 ve AB = 21 m.', "BD/CD = 16/4 oranını aldın. Karşılıklı kenarlar BC ile CD'dir.~Aradaki 8 m'yi ekledin. Benzerlikte çarpılır.~Oranı ters çevirdin. BC, CD'den uzun, AB de DE'den uzun olmalı.", 'r', 1],
      ['Bir benzerlik probleminde orantıyı yazmadan hemen önce ne yapılmalıdır?', 'Karşılıklı kenarlar belirlenmeli', 'Bütün uzunluklar toplanmalı', 'Sonuç yuvarlanmalı', 'En büyük sayı en küçüğe bölünmeli', 'Yanlış kenarlar eşleştirilirse orantı da yanlış olur.', "Toplam, çevre sorulmadıkça gerekmez.~Yuvarlama en sonda, gerekirse yapılır.~Hangi kenarın hangisine karşılık geldiğine bakılmadan bölme yapılmaz.", 'k', 1],
      ['6 m\'ye 8 m\'lik dikdörtgen sahnenin bir köşesinden karşı köşesine düz kablo çekilecek. En az kaç metre kablo gerekir?', '10 m', '14 m', '28 m', '7 m', '√(36 + 64) = √100 = 10 m.', "İki kenarı topladın. Kablo köşegenden gidiyor.~Çevreyi hesapladın.~İki kenarın ortalamasını aldın. Pisagor teoremi gerekir.", 'ror', 1],
      ['Dik bir çubuğun boyu gölgesinden kısadır. Aynı anda bir ağacın gölgesi 10 m ölçülüyor. Ağacın boyu için hangi sonuç hemen elenir?', '13 m', '9 m', '7,5 m', '6 m', 'Ağacın boyu da gölgesinden, yani 10 metreden kısa olmalıdır.', "10 metreden kısadır, olabilir.~10 metreden kısadır, olabilir.~10 metreden kısadır, olabilir.", 'y', 2],
      ['İki üçgenin benzerlik oranı 1 ise hangisi kesinlikle doğrudur?', 'Üçgenler eştir', 'Üçgenler eşkenardır', 'Üçgenlerin birer açısı diktir', 'Üçgenlerin bütün açıları 60°\'dir', 'Oran 1 ise karşılıklı kenarlar eşit uzunluktadır.', "Oran 1, üçgenin kendi kenarlarının eşit olduğunu söylemez.~Dik açı olması gerekmez.~Açılar karşılıklı eşittir ama 60° olmaları gerekmez.", 'k', 1]
    ],
    ek: [
      { s: 'Yerdeki aynadan 2 m uzakta duran kişinin göz yüksekliği 1,5 m. Ayna, direğin dibinden 8 m uzakta ve kişi direğin tepesini aynada görüyor. Direk kaç metredir?', c: [['direk (m)', 6]], x: 'direk/1,5 = 8/2 = 4. Direk 1,5 · 4 = 6 m.', y: [[7.5, 'Uzaklık farkını ekledin. Benzerlikte oran kullanılır.'], [0.375, 'Oranı ters çevirdin. Direk aynadan daha uzakta, boyu gözden yüksek olmalı.']] },
      ['Araç 9 km kuzeye, sonra 12 km doğuya gidiyor. Başlangıca düz bir yolla dönerse dönüş, gidişten kaç km kısa olur?', '6 km', '15 km', '21 km', '3 km', 'Gidiş 21 km. Dönüş √(81 + 144) = 15 km. Fark 6 km.', "15 km dönüş yolunun kendisi. Soru farkı istiyor.~21 km gidiş yolu. Soru farkı istiyor.~İki yolun farkını aldın. Önce köşegeni hesapla.", 'oor']
    ],
    acik: [[
      "<p>Ekip, bir derenin genişliğini ölçmek için şekildeki düzeneği kuruyor. AB ve DE, BD'ye diktir. A, C, E aynı doğru üzerindedir. BC = 15 m, CD = 6 m, DE = 10 m.</p>" + sek(300, 190, `<path class="izgara" d="M10 100H290"/>` + yol('M50 20V100H190V156L50 20') + yz(34, 24, 'A') + yz(32, 114, 'B') + yz(130, 94, 'C') + yz(196, 98, 'D') + yz(196, 166, 'E') + yz(78, 116, '15') + yz(152, 116, '6') + yz(198, 132, '10'), 'Dere ölçme düzeneği. BC 15, CD 6, DE 10 metre') + '<p>Şekil ölçekli değildir.</p><p>a) ABC ile EDC üçgenlerinin neden benzer olduğunu açıklayınız.</p><p>b) AB uzunluğunu bulunuz.</p><p>c) AC uzunluğunun yaklaşık 29,2 m olduğunu gösteren işlemi yazınız.</p><p>ç) Hesap yapmadan genişliği doğrudan ölçmek için C noktası nereye konmalıydı? Açıklayınız.</p>',
      "<p>a) B ve D açıları diktir. C'deki açılar ters açı olduğundan eşittir. İki açısı eşit üçgenler benzerdir.</p><p>b) AB/10 = 15/6 = 2,5 ve AB = 25 m.</p><p>c) AC² = 15² + 25² = 225 + 625 = 850 ve AC = √850, yaklaşık 29,2 m.</p><p>ç) C, BD'nin tam ortasında olmalıydı. BC = CD olunca üçgenler eş olur ve AB = DE ölçülerek bulunur.</p>",
      [[3, 'Dik açıları ve ters açıları gösterip benzerliği açıklar.'], [3, 'AB = 25 m bulur.', 0], [2, 'Pisagor teoremiyle √850 sonucuna ulaşır.'], [2, "C'nin orta noktada olması gerektiğini eşlikle açıklar."]],
      [['AB (m)', 25]]
    ]],
    uret: [['nehirolc', 'Nehir genişliği', r => {
      const cd = r(2, 10), k = [1.5, 2, 2.5, 3, 4, 5][r(0, 5)], bc = cd * k, de = r(3, 14);
      if (de === cd) return null;
      return { s: `Bir nehrin genişliği AB, bu yakada kurulan üçgenle ölçülüyor. B ve D açıları dik, A, C, E aynı doğru üzerinde. C noktası B ile D arasında; BC = ${v(bc)} m, CD = ${cd} m, DE = ${de} m. AB kaç metredir?`, c: [['AB (m)', de * k]], coz: ['Dik açılar ve C\'deki ters açılar eşit: üçgenler benzer.', `AB / DE = BC / CD = ${v(bc)} / ${cd} = ${v(k)}`, `AB = ${de} · ${v(k)} = ${v(de * k)} m`], y: [[de * (k + 1), 'BD uzunluğunu kullandın. DE\'nin karşılığı AB, CD\'nin karşılığı BC\'dir.'], [de / k, 'Oranı ters çevirdin. BC, CD\'den uzunsa AB de DE\'den uzundur.'], [de + bc - cd, 'Farkı ekledin. Benzerlikte oran kullanılır.']] };
    }]]
  });

  B2('mat', {
    kod: '9.5.1', konu: 'Algoritma: adımlar, sözde kod, akış şeması', hafta: 23, ad: 'Yola çıkış listesi', merak: 'Bir işi, hiç bilmeyen birine hatasız yaptırabilir misin?',
    gorev: 'Yakıt hesabını adımlara böl, sözde kodla yaz ve akış şemasını oku.',
    sahne: 'U: Listeyi kim eline alsa aynı sonucu buluyor. Algoritma dediğin bu.',
    etiket: [['G', "Algoritma sözcüğü, 9. yüzyıl bilgini Hârizmî'nin adından gelir.", "Adının Latince yazılışı Algoritmi'dir. Hint-Arap rakamlarını anlatan eserinin çevirisiyle yayılmıştır. Yakıt örneğindeki tüketim ve fiyat ise kolay sayılardır, gerçek ölçüm değildir."]],
    adim: [
      sohbet('R: Yakıt parasını kim hesaplayacak?', 'P: Ben her seferinde baştan yapmayayım. Adımlarını yazayım, kim isterse uygulasın.', 'V: O zaman biraz, yeteri kadar gibi laflar olmasın. Herkes farklı anlar.', 'U: Bir adım iki türlü anlaşılıyorsa o adım bitmemiştir.'),
      kart('Algoritma nedir?', '<p>Bir problemi çözen <b>sıralı, açık ve sonlu</b> adımlardır.</p><p><b>Girdi:</b> Başta verilen bilgi<br><b>İşlem:</b> Girdiyle yapılan hesap<br><b>Karar:</b> Cevabı evet ya da hayır olan soru<br><b>Çıktı:</b> Sonuç</p><p>Sözcük, 9. yüzyıl matematikçisi <b>Hârizmî</b>\'nin adının Latince yazılışından gelir.</p>'),
      kart('Sözde kod: çözümlü örnek', '<p>Sözde kod, programlama diline benzeyen ama günlük dille yazılan anlatımdır. Ok işareti (←), sağdaki değeri soldaki ada yazar.</p>' + kod('GİRDİ yol, tuketim, fiyat', 'litre ← yol · tuketim / 100', 'tutar ← litre · fiyat', 'YAZ tutar') + '<p><b>Dene:</b> yol 300 km, tüketim 100 km\'de 7 litre, fiyat 50 TL.<br>litre = 300 · 7 / 100 = 21<br>tutar = 21 · 50 = 1050 TL</p>'),
      tahmin('a ← 5, sonra a ← a + 3 çalışıyor. a kaç olur?', '8', '5', 'Hata olur, a = a + 3 çözülemez', 'Ok, denklem değil atamadır. Sağ taraf hesaplanır (5 + 3), sonuç a\'nın üstüne yazılır.'),
      esle('Akış şeması şekilleri', [['Elips', 'Başla ve bitir'], ['Paralelkenar', 'Girdi ve çıktı'], ['Dikdörtgen', 'İşlem'], ['Eşkenar dörtgen', 'Karar (evet / hayır)']]),
      sirala('İki sayının ortalamasını yazdır', ['BAŞLA', 'GİRDİ a, b', 'toplam ← a + b', 'ortalama ← toplam / 2', 'YAZ ortalama', 'BİTİR']),
      kart('Çizge ve şifre', '<p><b>Çizge:</b> Noktalar ve onları bağlayan çizgilerdir. Kasabalar nokta, yollar çizgi olur. En kısa rotayı bulmak için kullanılır.</p><p><b>Şifreleme:</b> Kural da bir algoritmadır. Kural: her harfi alfabede 2 ileri kaydır.</p><p class="f">SES → TGT</p><p>S\'den iki sonraki harf T, E\'den iki sonraki harf G\'dir. Çözmek için aynı kural geriye uygulanır.</p>'),
      ozet('Algoritma: sıralı, açık, sonlu adımlar.', 'Ok işareti atamadır, sağ taraf önce hesaplanır.', 'Karar eşkenar dörtgenle, işlem dikdörtgenle gösterilir.')
    ],
    test: [
      ['Akış şemasında "Yakıt 10 litreden az mı?" sorusu hangi şekle yazılır?', 'Eşkenar dörtgen', 'Dikdörtgen', 'Paralelkenar', 'Elips', 'Evet ya da hayır diye ayrılan karar adımları eşkenar dörtgenle gösterilir.', "Dikdörtgene hesap ve atama yazılır.~Paralelkenar girdi ve çıktı içindir.~Elips başlangıcı ve bitişi gösterir.", 'k', 1],
      [kod('a ← 8', 'b ← a + 4', 'a ← 2 · b', 'YAZ a') + '<p>Ekrana ne yazılır?</p>', '24', '12', '16', '20', 'b = 12 olur. Sonra a = 2 · 12 = 24.', "12, b'nin değeridir. Yazdırılan a.~2 · 8 yaptın. Son satırda b kullanılıyor.~2 · 8 + 4 yaptın. Önce b hesaplanır, sonra 2 ile çarpılır.", 'orr', 1],
      ['Hangisi bir algoritmanın adımı olacak kadar açıktır?', 'Depo 40 litre olunca dur', 'Depoya biraz yakıt koy', 'Uygun görünce pompayı kapat', 'Gerekiyorsa bir miktar daha ekle', 'Ne zaman durulacağı sayıyla bellidir, herkes aynı şeyi yapar.', "Biraz sözcüğü kişiden kişiye değişir.~Uygun olanın ölçütü yazılmamış.~Ne kadar ekleneceği belli değil.", 'k', 1],
      ['Türk alfabesinde her harf 3 ileri kaydırılıyor, sondan başa dönülüyor. YOL sözcüğünün şifresi nedir?', 'BRO', 'APN', 'BOL', 'ULİ', 'Y → Z, A, B. O → Ö, P, R. L → M, N, O. Şifre: BRO.', "Harfleri 2 kaydırdın, kural 3.~Yalnız ilk harfi kaydırdın, kural her harf için.~Harfleri geriye kaydırdın, kural ileri.", 'ior', 2],
      ['Yollar (km): A-B 20, A-C 35, B-C 10, B-D 40, C-D 15. A\'dan D\'ye en kısa rota kaç km\'dir?', '45 km', '50 km', '60 km', '85 km', 'A-B-C-D: 20 + 10 + 15 = 45 km.', "A-C-D rotası 50 km. Daha kısası var.~A-B-D rotası 60 km. B'den C'ye uğramayı dene.~A-C-B-D rotası 85 km, en uzunudur.", 'o', 2]
    ],
    ek: [
      { s: kod('GİRDİ km', 'litre ← km · 6 / 100', 'tutar ← litre · 50', 'YAZ litre, tutar') + '<p>Girdi 250 ise ekrana yazılan iki sayı nedir?</p>', c: [['litre', 15], ['tutar', 750]], x: 'litre = 250 · 6 / 100 = 15. tutar = 15 · 50 = 750.', y: [[1500, '100\'e bölmeyi atladın.'], [12500, 'Tutarı km ile hesapladın. Kodda litre ile çarpılıyor.']] },
      [kod('a ← 5', 'b ← 9', 'a ← b', 'b ← a', 'YAZ a, b') + '<p>Ekrana ne yazılır?</p>', '9, 9', '9, 5', '5, 9', '5, 5', 'Üçüncü satırda a, 9 olur ve 5 kaybolur. Dördüncü satırda b yine 9 olur.', "Değerler yer değiştirmez. Bunun için 5'i üçüncü bir ada saklamak gerekir.~Üçüncü satır a'nın değerini değiştirir.~a'ya b'nin değeri yazılıyor, tersi değil.", 'r']
    ],
    acik: [[
      '<p>Aşağıdaki akış şeması iki deneme puanını değerlendiriyor.</p>' + sek(320, 380, `<g fill="none" class="cizgi" style="stroke-width:3"><ellipse cx="160" cy="24" rx="50" ry="17"/><path d="M110 62H230L212 96H92Z"/><rect x="85" y="118" width="150" height="34"/><path d="M160 172L240 210L160 248L80 210Z"/><path d="M20 266H130L114 300H4Z"/><path d="M206 266H316L300 300H190Z"/><path d="M160 41V62M160 96V118M160 152V172M80 210H66V266M240 210H254V266"/><ellipse cx="160" cy="350" rx="50" ry="17"/><path d="M59 300V350H110M245 300V350H210"/></g>` + yz(138, 355, 'BİTİR') + yz(136, 29, 'BAŞLA') + yz(118, 85, 'GİRDİ a, b') + yz(98, 140, 'ort ← (a + b) / 2') + yz(126, 215, 'ort ≥ 50 ?') + yz(26, 204, 'Evet') + yz(262, 204, 'Hayır') + yz(30, 288, 'YAZ Geçti') + yz(212, 288, 'YAZ Tekrar'), 'Akış şeması: Başla. Girdi a ve b. ort, a ile b toplamının yarısı. ort 50 ya da daha büyük mü? Evet ise Geçti, hayır ise Tekrar yazılır. İki yol da Bitir adımında birleşir.') + '<p>a) Şemadaki girdiyi, işlemi ve karar adımını yazınız.</p><p>b) a = 42 ve b = 60 için ort değerini ve çıktıyı bulunuz.</p><p>c) Aynı algoritmayı sözde kodla yazınız.</p><p>ç) a = 38 iken Geçti yazılması için b en az kaç olmalıdır?</p>',
      '<p>a) Girdi: a ve b. İşlem: ort ← (a + b) / 2. Karar: ort ≥ 50 mi?</p><p>b) ort = 102 / 2 = 51. 51 ≥ 50 olduğundan çıktı Geçti olur.</p><p>c) GİRDİ a, b. ort ← (a + b) / 2. EĞER ort ≥ 50 İSE YAZ Geçti, DEĞİLSE YAZ Tekrar.</p><p>ç) (38 + b) / 2 ≥ 50, 38 + b ≥ 100, b ≥ 62. b en az 62 olmalıdır.</p>',
      [[3, 'Girdi, işlem ve kararı doğru ayırır.'], [2, 'ort = 51 bulur ve çıktıyı yazar.', 0], [3, 'Sözde kodu girdi, atama ve koşulla doğru sırada yazar.'], [2, 'b için en az 62 bulur.', 1]],
      [['ort', 51], ['b en az', 62]]
    ]],
    uret: [['atamaizle', 'Sözde kodu izleme', r => {
      const a = r(2, 12), m = r(2, 9), k = r(2, 5), b = a + m, son = k * b - a;
      return { s: kod(`a ← ${a}`, `b ← a + ${m}`, `c ← ${k} · b`, 'a ← c − a', 'YAZ a') + '<p>Ekrana hangi sayı yazılır?</p>', c: [['çıktı', son]], coz: [`b = ${a} + ${m} = ${b}`, `c = ${k} · ${b} = ${k * b}`, `a = ${k * b} − ${a} = ${son}`], y: [[a, 'Son atamadan önceki değeri yazdın. a güncelleniyor.'], [k * b, 'c\'nin değerini yazdın. Yazdırılan a.'], [k * a + m - a, 'c için önce b\'yi hesapla, sonra çarp.']] };
    }]]
  });

  B2('mat', {
    kod: '9.5.1 döngü', konu: 'Koşul ve döngü', hafta: 24, ad: 'Aynı işi yüz kez', merak: 'Bir satır yazıp yüz satırlık iş yaptırabilir misin?',
    gorev: 'Koşulu ve döngüyü adım adım izle, nerede duracağını önceden söyle.',
    sahne: 'U: Nerede başlayacağını biliyor, nerede duracağını da. Sağlam döngü.',
    etiket: [['G', "İki sayının en büyük ortak bölenini kalanla bulan yöntem, Öklid'in Elementler kitabında yer alır.", 'Bugün Öklid algoritması olarak bilinir. Kitapta kalan yerine art arda çıkarma anlatılır.']],
    adim: [
      sohbet('P: Kilometre tabelalarını sayan bir program yazıyorum. Yüz satır oldu.', 'V: Hepsi aynı satır, yalnız sayı değişiyor.', 'P: Kopyala yapıştır yaptım.', 'U: Aynı işi yapan satırı bir kere yaz, tekrarı makineye bırak. Nerede duracağını da söyle.'),
      kart('Koşul: EĞER', '<p>Koşul doğruysa bir yol, değilse öbürü çalışır. İkisi birden çalışmaz.</p>' + kod('EĞER sicaklik > 90 İSE', '&nbsp;&nbsp;YAZ Mola ver', 'DEĞİLSE', '&nbsp;&nbsp;YAZ Devam et') + '<p>Sıcaklık tam 90 ise? 90 > 90 yanlıştır, program <b>Devam et</b> yazar. Sınırın da dahil olması için ≥ kullanılır.</p>'),
      kart('Döngü: çözümlü örnek', kod('toplam ← 0', 'i, 1\'den 4\'e kadar 1 artarak TEKRARLA', '&nbsp;&nbsp;toplam ← toplam + i', 'YAZ toplam') + '<p>Her turu yaz:</p>' + CIZ.tablo(['tur', 'i', 'toplam'], ['1', '1', '0 + 1 = 1'], ['2', '2', '1 + 2 = 3'], ['3', '3', '3 + 3 = 6'], ['4', '4', '6 + 4 = 10']) + '<p>Çıktı: <b>10</b></p>'),
      oyun('dongu', 'Döngüyü çalıştır', 'Başlangıcı, bitişi ve adımı değiştir. Her turda ne yazıldığını ve toplamı izle.'),
      tahmin("i, 2'den 10'a kadar 2 artarak ilerliyor. Döngü kaç tur döner?", '5', '4', '8', "i sırayla 2, 4, 6, 8, 10 olur. (10 − 2) / 2 = 4 artış, ilk turla birlikte 5 tur."),
      kart('Koşul sürdükçe tekrar', '<p>Tur sayısı baştan belli değilse koşullu döngü kullanılır:</p>' + kod('n ← 20', 'n > 0 OLDUĞU SÜRECE', '&nbsp;&nbsp;n ← n − 6') + '<p>n: 20, 14, 8, 2, −4. Döngü 4 tur döner ve n = −4 iken durur.</p><p>Koşulu etkileyen değer hiç değişmezse döngü durmaz. Buna <b>sonsuz döngü</b> denir.</p>'),
      ayir('Döngü durur mu?', { 'Durur': ['i ← 1, i ≤ 5 oldukça i ← i + 1', 'n ← 16, n > 1 oldukça n ← n / 2'], 'Durmaz': ['i ← 1, i ≤ 5 oldukça i ← i − 1', 'n ← 3, n > 0 oldukça n ← n + 1'] }),
      ozet('EĞER yolu ikiye ayırır, sınır değeri mutlaka dene.', 'Tur sayısı = (bitiş − başlangıç) / adım + 1 (tam bölünüyorsa).', 'Döngüde koşulu değiştiren bir satır olmalıdır.')
    ],
    test: [
      [kod('toplam ← 0', 'i, 1\'den 4\'e kadar 1 artarak', '&nbsp;&nbsp;toplam ← toplam + i · i', 'YAZ toplam') + '<p>Çıktı nedir?</p>', '30', '10', '14', '16', '1 + 4 + 9 + 16 = 30.', "i'leri topladın, kodda i · i toplanıyor.~Son turu atladın. 4 de dahildir.~Yalnız son turu yazdın. Toplam birikir.", 'oro', 1],
      [kod('EĞER t > 90 İSE YAZ Dur', 'DEĞİLSE YAZ Devam') + '<p>t = 90 için çıktı nedir?</p>', 'Devam', 'Dur', 'Dur Devam', 'Çıktı olmaz', '90 > 90 yanlıştır, DEĞİLSE bölümü çalışır.', "Sınır dahil değil. Dahil olması için ≥ gerekirdi.~İki yoldan yalnız biri çalışır.~DEĞİLSE bölümü boşta kalan her durumu yakalar.", 'r', 1],
      [kod('n ← 17', 'n > 0 OLDUĞU SÜRECE', '&nbsp;&nbsp;n ← n − 5') + '<p>Döngü kaç tur döner?</p>', '4', '3', '5', '17', '17, 12, 7, 2, −3. n = 2 iken koşul hâlâ doğrudur, dört çıkarma yapılır.', "n = 2 iken de koşul doğrudur, bir tur daha döner.~Başlangıç değerini de tur saydın. Çıkarma sayısını say.~n'nin ilk değerini yazdın. Her turda 5 azalıyor.", 'i', 2],
      [kod('i ← 1', 'i ≤ 5 OLDUĞU SÜRECE', '&nbsp;&nbsp;YAZ i') + '<p>Bu kod ne yapar?</p>', 'Hiç durmadan 1 yazar', '1, 2, 3, 4, 5 yazıp durur', 'Bir kez 1 yazıp durur', 'Hiçbir şey yazmaz', 'i hiç artmadığından koşul hep doğru kalır.', "i'yi artıran bir satır yok.~Koşul doğru kaldıkça döngü sürer.~1 ≤ 5 doğrudur, döngüye girilir.", 'r', 1],
      [kod('i, 1\'den 5\'e kadar 1 artarak', '&nbsp;&nbsp;toplam ← 0', '&nbsp;&nbsp;toplam ← toplam + i', 'YAZ toplam') + '<p>Çıktı nedir?</p>', '5', '15', '0', '1', 'toplam her turda sıfırlanıyor. Son turda 0 + 5 = 5 kalır.', "Bu, sıfırlama döngünün dışında olsaydı çıkardı.~Son turda sıfırlamadan sonra 5 ekleniyor.~İlk turun değeri sonraki turlarda silinir.", 'o', 2]
    ],
    ek: [
      { s: "i, 3'ten 15'e kadar 4 artarak ilerliyor ve i değerleri toplanıyor. Döngü kaç tur döner, toplam kaç olur?", c: [['tur', 4], ['toplam', 36]], x: 'i: 3, 7, 11, 15. Dört tur döner. Toplam 3 + 7 + 11 + 15 = 36.', y: [[3, 'Farkı adıma böldün ama ilk turu eklemedin.'], [21, "Son turu atladın. 15 de dahildir."]] },
      [kod('a ← 48, b ← 18', 'b ≠ 0 OLDUĞU SÜRECE', '&nbsp;&nbsp;k ← a ile b\'nin bölümünden kalan', '&nbsp;&nbsp;a ← b', '&nbsp;&nbsp;b ← k', 'YAZ a') + '<p>Çıktı nedir?</p>', '6', '0', '12', '18', '(48, 18) → (18, 12) → (12, 6) → (6, 0). Çıktı 6, yani iki sayının en büyük ortak bölenidir.', "0, b'nin son değeridir. Yazdırılan a.~Döngü b = 0 olana kadar sürer, bir tur erken durdun.~Yalnız ilk turu yaptın.", 'oii']
    ],
    acik: [[
      '<p>Bir algoritma aşağıdaki gibidir:</p>' + kod('GİRDİ n', 'toplam ← 0', 'i, 1\'den n\'ye kadar 1 artarak', '&nbsp;&nbsp;EĞER i çift İSE toplam ← toplam + i', 'YAZ toplam') + '<p>n = 6 için izleme tablosunun başı:</p>' + CIZ.tablo(['i', 'çift mi?', 'toplam'], ['1', 'hayır', '0'], ['2', 'evet', '2'], ['3', '…', '…']) + '<p>a) Tabloyu i = 6 için tamamlayınız.</p><p>b) n = 6 için çıktıyı yazınız.</p><p>c) n = 7 olursa çıktı değişir mi? Açıklayınız.</p><p>ç) Aynı sonucu EĞER kullanmadan veren bir döngü yazınız.</p>',
      '<p>a) i = 3: hayır, 2. i = 4: evet, 6. i = 5: hayır, 6. i = 6: evet, 12.</p><p>b) Çıktı 12 olur.</p><p>c) Değişmez. i = 7 tek olduğu için toplama eklenmez.</p><p>ç) i, 2\'den n\'ye kadar 2 artarak: toplam ← toplam + i.</p>',
      [[3, 'Tablonun dört satırını doğru tamamlar.'], [2, 'Çıktıyı 12 bulur.', 0], [2, '7 tek olduğu için toplamın değişmediğini açıklar.'], [3, "2'den başlayıp 2 artan döngüyü yazar."]],
      [['çıktı', 12]]
    ]],
    uret: [
      ['dongutoplam', 'Döngünün toplamı', r => {
        const a = r(1, 9), d = r(2, 6), n = r(3, 6), b = a + d * (n - 1), t = n * (a + b) / 2;
        return { s: `i, ${a} değerinden ${b} değerine kadar (${b} dahil) ${d} artarak ilerliyor. Her turda i toplama ekleniyor. Döngü kaç tur döner, toplam kaç olur?`, c: [['tur', n], ['toplam', t]], coz: [`i değerleri: ${Array.from({ length: n }, (_, i) => a + d * i).join(', ')}`, `Tur sayısı: (${b} − ${a}) / ${d} + 1 = ${n}`, `Toplam: ${t}`], y: [[n - 1, 'İlk turu saymadın. Artış sayısına 1 eklenir.'], [t - b, `Son turu atladın. ${b} sayısı da dahildir.`]] };
      }],
      ['surecetur', 'Koşullu döngüde tur sayısı', r => {
        const n = r(15, 60), d = r(3, 9), t = Math.ceil(n / d), son = n - d * t;
        if (n % d === 0) return null;
        return { s: kod(`n ← ${n}`, 'n > 0 OLDUĞU SÜRECE', `&nbsp;&nbsp;n ← n − ${d}`, 'YAZ n') + '<p>Döngü kaç tur döner, ekrana ne yazılır?</p>', c: [['tur', t], ['çıktı', son]], coz: [`n: ${Array.from({ length: t + 1 }, (_, i) => v(n - d * i)).join(', ')}`, `n > 0 koşulu ${t} kez doğru olur.`, `Döngü n = ${v(son)} iken durur ve bu sayı yazılır.`], y: [[t - 1, `n = ${son + d} iken koşul hâlâ doğrudur, bir tur daha döner.`], [son + d, 'Son çıkarmayı yapmadın. Koşul o sırada hâlâ doğru.']].filter(y => y[0] !== t) };
      }]
    ]
  });

  B2('mat', {
    kod: '9.5.2', konu: 'Mantık bağlaçları ve niceleyiciler', hafta: 26, ad: 'Ve, veya, her, bazı', merak: '"Yağarsa çadır kurarız" sözü hangi durumda bozulur?',
    gorev: 'Yol kurallarını mantık bağlaçlarıyla yaz, hangisinin doğru olduğunu karar tablosuyla göster.',
    sahne: 'U: Kural net yazılınca tartışma çıkmıyor. Küçük bir ve, küçük bir veya, hepsi bu.',
    etiket: [['G', 'Mantıkta veya, iki koşulun birlikte doğru olduğu durumu da kapsar.', 'Yalnız biri doğru olsun istenirse ya da bağlacı kullanılır.']],
    adim: [
      sohbet('P: Kural yazıyorum: depo dolu ve lastikler tamamsa çıkarız.', 'R: Depo dolu, bir lastik inik. Çıkıyor muyuz?', 'V: Ve dedik. İkisi de lazım.', 'U: Bir de her lastik ile bazı lastikleri karıştırmayın. Dördüne de bakacaksınız.'),
      kart('Bağlaçlar', '<p>Önerme, doğru ya da yanlış olduğu kesin olan ifadedir. Doğru D, yanlış Y ile gösterilir.</p>' + CIZ.tablo(['p', 'q', 'p ∧ q', 'p ∨ q', 'p ⇒ q', 'p ⇔ q'], ['D', 'D', 'D', 'D', 'D', 'D'], ['D', 'Y', 'Y', 'D', 'Y', 'Y'], ['Y', 'D', 'Y', 'D', 'D', 'Y'], ['Y', 'Y', 'Y', 'Y', 'D', 'D']) + '<p>∧ <b>ve</b>, ∨ <b>veya</b>, ⇒ <b>ise</b>, ⇔ <b>ancak ve ancak</b>. <b>Değil</b>, değeri tersine çevirir.</p>'),
      tahmin('"Yağmur yağarsa çadır kurarız" dediniz. Yağmur yağmadı ama çadır kurdunuz. Söz bozuldu mu?', 'Hayır, söz bozulmadı', 'Evet, çadır boşuna kuruldu', 'Evet, yağmur şarttı', 'Söz yalnız yağmur yağıp çadır kurulmazsa bozulur. Yağmur yoksa söz bir şey yasaklamaz.'),
      esle('Simgeyi oku', [['∧', 've'], ['∨', 'veya'], ['⇒', 'ise'], ['⇔', 'ancak ve ancak'], ['∀', 'her'], ['∃', 'bazı (en az bir)']]),
      kart('Her ve bazı', '<p><b>∀ (her):</b> Tek bir ters örnek bile iddiayı yanlış yapar.<br><b>∃ (bazı, en az bir):</b> Tek bir örnek bile iddiayı doğru yapar.</p><p><b>Değilini alma:</b> "Her lastik sağlam" cümlesinin değili "Hiçbir lastik sağlam değil" değildir. Doğrusu: <b>"En az bir lastik sağlam değil."</b></p>'),
      kart('Çözümlü örnek', '<p>x = 7 için "x > 5 ∧ x çift" ve "x > 5 ∨ x çift" ifadelerini değerlendir.</p><p><b>1.</b> p: 7 > 5, doğru (D)<br><b>2.</b> q: 7 çift, yanlış (Y)<br><b>3.</b> D ∧ Y = Y. İlk ifade yanlış.<br><b>4.</b> D ∨ Y = D. İkinci ifade doğru.</p><p>Bir algoritmadaki EĞER satırı da aynen böyle değerlendirilir.</p>'),
      ayir('p doğru, q yanlış. Sonuç ne?', { 'Doğru': ['p ∨ q', 'q ⇒ p', "q'nun değili"], 'Yanlış': ['p ∧ q', 'p ⇒ q', 'p ⇔ q'] }),
      ozet('Ve: ikisi de. Veya: en az biri.', 'İse yalnız p doğru, q yanlışken bozulur.', '"Her"in değili "en az biri değil"dir.')
    ],
    test: [
      ['p doğru, q yanlış ise hangisi doğrudur?', 'p ∨ q', 'p ∧ q', 'p ⇒ q', 'p ⇔ q', 'Veya için en az birinin doğru olması yeter.', "Ve için ikisi de doğru olmalı.~Doğrudan yanlışa geçen ise yanlıştır.~Ancak ve ancak, iki değer aynıysa doğrudur.", 'r', 1],
      ['"Her amfi çalışıyor" cümlesinin değili hangisidir?', 'En az bir amfi çalışmıyor', 'Hiçbir amfi çalışmıyor', 'Bazı amfiler çalışıyor', 'Amfilerin tamamı bozuktur', 'Tek bozuk amfi bile cümleyi yanlış yapar.', "Bu çok daha güçlü bir iddia. Bir tane bozuk olması yeterli.~Bu, özgün cümleyle birlikte doğru olabilir.~Hepsinin bozuk olması gerekmez.", 'k', 1],
      ['x = 7 için hangisi doğrudur?', 'x > 5 ve x tek', 'x > 5 ve x çift', 'x < 5 veya x çift', 'x ≥ 8 veya x < 7', '7 > 5 doğru, 7 tek doğru. İkisi birlikte doğru.', "7 çift değil. Ve için ikisi de gerekir.~7 < 5 yanlış, 7 çift yanlış.~7 ≥ 8 yanlış, 7 < 7 de yanlış.", 'i', 1],
      ['A = {1, 2, 3, 4} için "∃x ∈ A, x² = 9" ifadesi nasıldır?', 'Doğru, x = 3 sağlar', 'Yanlış, x = 2 sağlamaz', 'Yanlış, x = −3 A kümesinde yok', 'Doğru, her x sağlar', '∃ için sağlayan tek bir eleman yeterlidir.', "Bir elemanın sağlamaması ∃ ifadesini bozmaz.~x = 3 kümededir ve yeterlidir.~Her x sağlamaz, ama ∃ bunu istemez.", 'kok', 2],
      ['p ⇒ q önermesi yalnız hangi durumda yanlıştır?', 'p doğru, q yanlış', 'p yanlış, q doğru', 'p yanlış, q yanlış', 'p doğru, q doğru', 'Koşul gerçekleşip sonuç gerçekleşmezse önerme yanlıştır.', "Koşul gerçekleşmediğinde önerme doğru sayılır.~Koşul gerçekleşmediğinde önerme doğru sayılır.~Koşul da sonuç da gerçekleşmiş, önerme doğrudur.", 'k', 1]
    ],
    ek: [
      { s: "1'den 10'a kadar (10 dahil) doğal sayılardan kaçı \"çift ve 4'ten büyük\", kaçı \"çift veya 4'ten büyük\" koşulunu sağlar?", c: [['ve', 3], ['veya', 8]], x: 'Çiftler: 2, 4, 6, 8, 10. 4\'ten büyükler: 5, 6, 7, 8, 9, 10. İkisi birden: 6, 8, 10. En az biri: 5 + 6 − 3 = 8.', y: [[11, 'Ortak sayıları iki kez saydın. 5 + 6 toplamından 3 çıkarılır.'], [4, '4 sayısı 4\'ten büyük değildir, sınırı kontrol et.']] },
      ['"Her gerçek x sayısı için x² ≥ x" ifadesi doğru mudur?', 'Yanlış, x = 0,5 bozar', 'Yanlış, x = 1 bozar', 'Doğru, x = 2 ve x = 3 sağlar', 'Doğru, kare her sayıyı büyütür', '0,5² = 0,25 ve 0,25 < 0,5. Tek bir ters örnek yeter.', "1² = 1, eşitlik sağlanır.~Birkaç örnek, her iddiasını kanıtlamaz.~0 ile 1 arasındaki sayıların karesi kendisinden küçüktür.", 'ikk']
    ],
    acik: [[
      '<p>Bir gezi kuralı şöyledir: "Hava açıksa ve yakıt yeterliyse yola çıkılır."</p>' + CIZ.tablo(['gün', 'hava açık', 'yakıt yeterli', 'yola çıkılır mı?'], ['1', 'D', 'D', '?'], ['2', 'D', 'Y', '?'], ['3', 'Y', 'D', '?']) + '<p>a) Kuralı p ve q önermeleriyle simgesel yazınız ve tabloyu tamamlayınız. (Yalnız kural sağlandığında yola çıkılmaktadır.)</p><p>b) Kuralda "ve" yerine "veya" kullanılsaydı hangi günlerin sonucu değişirdi?</p><p>c) "Bu üç günün her birinde hava açıktı" ifadesinin doğruluğunu belirtiniz ve değilini yazınız.</p>',
      '<p>a) p: hava açık, q: yakıt yeterli. Koşul p ∧ q biçimindedir. 1. gün D, çıkılır. 2. gün Y, çıkılmaz. 3. gün Y, çıkılmaz.</p><p>b) p ∨ q olurdu. 2. ve 3. günlerde önermelerden biri doğru olduğu için ikisinde de yola çıkılırdı.</p><p>c) Yanlıştır, çünkü 3. gün hava açık değildir. Değili: "Bu üç günün en az birinde hava açık değildi."</p>',
      [[2, 'Koşulu p ∧ q olarak yazar.'], [2, 'Üç günün sonucunu doğru bulur.'], [3, '2. ve 3. günlerin değiştiğini gerekçesiyle yazar.'], [3, 'İfadenin yanlış olduğunu belirtir ve değilini "en az bir" ile kurar.']]
    ]],
    uret: [['vevaya', 'Ve ile veya koşulunu sayma', r => {
      const n = r(10, 24), k = r(3, n - 3), A = [], B = [];
      for (let i = 1; i <= n; i++) { if (i % 2 === 0) A.push(i); if (i > k) B.push(i); }
      const ve = A.filter(x => x > k).length, vy = A.length + B.length - ve;
      return { s: `1'den ${n} sayısına kadar (${n} dahil) doğal sayılardan kaçı "çift ve ${k} sayısından büyük", kaçı "çift veya ${k} sayısından büyük" koşulunu sağlar?`, c: [['ve', ve], ['veya', vy]], coz: [`Çift olanlar: ${A.length} tane. ${k} sayısından büyükler: ${B.length} tane.`, `İkisini birden sağlayanlar (ve): ${ve} tane`, `En az birini sağlayanlar (veya): ${A.length} + ${B.length} − ${ve} = ${vy}`], y: [[A.length + B.length, 'Ortak sayıları iki kez saydın. Bir kez çıkarılmalı.'], [vy - ve, 'Ortak sayıları tamamen çıkardın. Veya, ikisinin birlikte doğru olduğu durumu da kapsar.']] };
    }]]
  });

  B2('mat', {
    kod: '9.5.3', konu: 'Bağlaçların algoritmada kullanımı', hafta: 27, ad: 'Kapıdaki kural', merak: 'Kırk örnek doğru çıktı. Kırk birincisi için söz verebilir misin?',
    gorev: 'Koşulları tek satırda birleştir, sonra bir iddiayı çürütecek örneği bul.',
    sahne: 'U: Çok örnek denemek iyidir ama kanıt değildir. Bunu bilen az hata yapar.',
    etiket: [['G', 'n² + n + 41 ifadesi, n = 0\'dan 39\'a kadar hep asal sayı verir, n = 40 için vermez.', "Euler'in adıyla bilinen bir örnektir. 40² + 40 + 41 = 1681 = 41 · 41."], ['G', 'Artık yıl kuralı 4, 100 ve 400 ile bölünmeye bakar.', 'Bugün kullandığımız miladi takvimin kuralıdır. 1900 artık yıl değildi, 2000 artık yıldı.']],
    adim: [
      sohbet('P: Kapı listesi için kural yazdım: biletin varsa ve 18 yaşındaysan veya velin yanındaysa gir.', 'V: Bileti olmayan ama velisi gelen biri de girer mi?', 'P: Girmesin tabii.', 'U: O zaman parantezi doğru yere koy. Makine niyetini değil, yazdığını okur.'),
      kart('Parantez kuralı değiştirir', kod('bilet VE (yas ≥ 18 VEYA veli)') + '<p>Bilet her durumda gerekir. Yaş veya veli koşulundan biri yeter.</p>' + kod('(bilet VE yas ≥ 18) VEYA veli') + '<p>Velisi olan, biletsiz de girer. Aynı sözcükler, farklı sonuç.</p><p>Bileti olmayan, 15 yaşında ve velisi yanında olan biri: ilk kuralda <b>giremez</b>, ikincide <b>girer</b>.</p>'),
      tahmin('x hem 0\'dan büyük hem 10\'dan küçük olsun isteniyor. "x > 0 VEYA x < 10" yazılırsa ne olur?', 'Her sayı koşulu sağlar', 'Hiçbir sayı koşulu sağlamaz', 'Doğru çalışır', '−5 sayısı 10\'dan küçük, 50 sayısı 0\'dan büyüktür. İkisi de geçer. Aralık için VE gerekir.'),
      kart('Çözümlü örnek: artık yıl', '<p>Kural: 4\'e bölünüp 100\'e bölünmeyen veya 400\'e bölünen yıllar artık yıldır.</p>' + kod('(4\'e bölünür VE 100\'e bölünmez)', 'VEYA 400\'e bölünür') + '<p><b>1900:</b> (D VE Y) VEYA Y = Y, artık yıl değil<br><b>2000:</b> (D VE Y) VEYA D = D, artık yıl<br><b>2024:</b> (D VE D) VEYA Y = D, artık yıl</p>'),
      kart('Her ve bazı, döngüde', '<p><b>Bazı (∃):</b> sonuc ← YANLIŞ ile başla. Uyan bir eleman bulunca DOĞRU yap.</p><p><b>Her (∀):</b> sonuc ← DOĞRU ile başla. Uymayan bir eleman bulunca YANLIŞ yap.</p><p>İkisinde de aranan bulununca döngüyü durdurabilirsin. Kalanlara bakmak sonucu değiştirmez.</p>'),
      kart('Örnek kanıt değildir', '<p>n² + n + 41 ifadesinde n yerine 0, 1, 2, 3 koy: 41, 43, 47, 53. Hepsi asal. 39\'a kadar da hep asal çıkar.</p><p>n = 40 için: 1600 + 40 + 41 = 1681 = 41 · 41. <b>Asal değil.</b></p><p>Tek bir <b>ters örnek</b>, "her" ile başlayan iddiayı çürütür. Kanıt ise bütün durumları kapsamalıdır.</p>'),
      sirala('"Listedeki her sayı pozitif mi?" algoritması', ['sonuc ← DOĞRU', 'Listeden sıradaki sayıyı al', 'EĞER sayı ≤ 0 İSE sonuc ← YANLIŞ yap ve döngüden çık', 'Sayı kaldıysa bir sonrakine geç', 'YAZ sonuc']),
      esle('Koşulu simgeye çevir', [["x, 3 ile 9 arasında (sınırlar hariç)", 'x > 3 VE x < 9'], ["x, 3'ten küçük veya 9'dan büyük", 'x < 3 VEYA x > 9'], ['x en az 3, en çok 9', 'x ≥ 3 VE x ≤ 9'], ["x, 3 ve 9'dan farklı", 'x ≠ 3 VE x ≠ 9']]),
      ozet('Aralık için VE, dışarıda kalanlar için VEYA.', 'Parantez, hangi koşulun önce birleşeceğini söyler.', '"Her" iddiasını tek ters örnek çürütür, çok örnek kanıtlamaz.')
    ],
    test: [
      ['Artık yıl kuralına göre hangisi artık yıl değildir?', '1900', '1996', '2000', '2024', '1900, 100\'e bölünür ama 400\'e bölünmez.', "4'e bölünür, 100'e bölünmez. Artık yıldır.~400'e bölünür. Artık yıldır.~4'e bölünür, 100'e bölünmez. Artık yıldır.", 'r', 1],
      ['x sayısının 0 ile 10 arasında olduğunu hangi koşul denetler?', 'x > 0 VE x < 10', 'x > 0 VEYA x < 10', 'x < 0 VE x > 10', 'x > 0 VE x > 10', 'İki sınır aynı anda sağlanmalıdır.', "Bu koşulu bütün sayılar sağlar.~Hiçbir sayı hem 0'dan küçük hem 10'dan büyük olamaz.~Bu, 10'dan büyük sayıları seçer.", 'kro', 1],
      [kod('sonuc ← DOĞRU', 'Listedeki her e için', '&nbsp;&nbsp;EĞER e ≤ 0 İSE sonuc ← YANLIŞ', 'YAZ sonuc') + '<p>Bu algoritma hangi cümleyi denetler?</p>', 'Her eleman pozitiftir', 'En az bir eleman pozitiftir', 'Hiçbir eleman pozitif değildir', 'En az bir eleman negatiftir', 'Pozitif olmayan tek eleman sonucu YANLIŞ yapar.', "Bunun için sonuç YANLIŞ ile başlamalıydı.~Pozitif elemanlar sonucu bozmuyor.~Negatif eleman bulununca sonuç DOĞRU değil YANLIŞ oluyor.", 'k', 2],
      ['"Her asal sayı tektir" iddiasını hangi sayı çürütür?', '2', '1', '9', '3', '2 asaldır ve çifttir.', "1 asal değildir, iddia onun hakkında bir şey söylemez.~9 asal değildir, üstelik tektir.~3 asal ve tektir, iddiaya uyar.", 'kko', 1],
      ['A doğru, B yanlış, C yanlış. "(A VEYA B) VE C" ile "A VEYA (B VE C)" ifadeleri nasıldır?', 'İlki yanlış, ikincisi doğru', 'İlki doğru, ikincisi yanlış', 'İkisi de doğru', 'İkisi de yanlış', 'İlki: D VE Y = Y. İkincisi: D VEYA Y = D.', "İşlem sırasını karıştırdın. Önce parantez içini hesapla.~İlkinde sonuç C ile VE'leniyor, C yanlış.~İkincisinde A tek başına yeterli.", 'r', 2]
    ],
    ek: [
      { s: "1'den 30'a kadar (30 dahil) sayılardan kaçı 3'e VE 5'e bölünür, kaçı 3'e VEYA 5'e bölünür?", c: [['ve', 2], ['veya', 14]], x: '3\'e bölünen 10, 5\'e bölünen 6, ikisine birden bölünen 2 sayı (15 ve 30) var. Veya: 10 + 6 − 2 = 14.', y: [[16, 'Ortak sayıları iki kez saydın. 15 ve 30 bir kez çıkarılır.'], [12, 'Ortak sayıları tamamen çıkardın. Veya onları da kapsar.']] },
      ['Kural: bilet VE (yas ≥ 18 VEYA veli). 15 yaşında, bileti olan, velisi yanında olmayan biri için sonuç nedir?', 'Giremez, parantezin içi yanlıştır', 'Giremez, bilet koşulu yanlıştır', 'Girer, bilet tek başına yeterlidir', 'Girer, VEYA olduğu için biri yeter', '15 ≥ 18 yanlış, veli yanlış. Parantez Y olur. D VE Y = Y.', "Bileti var, o koşul doğru.~VE, ikinci bölümün de doğru olmasını ister.~VEYA yalnız parantezin içinde. Orada ikisi de yanlış.", 'orr']
    ],
    acik: [[
      '<p>Aşağıdaki tabloda n² + n + 41 ifadesinin bazı değerleri verilmiştir.</p>' + CIZ.tablo(['n', 'n² + n + 41', 'asal mı?'], ['0', '41', 'evet'], ['1', '43', 'evet'], ['2', '47', 'evet'], ['40', '?', '?']) + '<p>a) n = 40 için değeri bulunuz ve çarpanlarına ayırınız.</p><p>b) "Her n doğal sayısı için n² + n + 41 asaldır" iddiası doğru mudur? Hangi niceleyiciyi, nasıl çürüttüğünüzü yazınız.</p><p>c) İlk üç satır neden kanıt sayılmaz?</p><p>ç) "Listedeki en az bir sayı asal değil mi?" sorusunu yanıtlayan bir sözde kod yazınız.</p>',
      '<p>a) 1600 + 40 + 41 = 1681 = 41 · 41.</p><p>b) Yanlıştır. İddia "her" (∀) niceleyicisiyle kurulmuştur. n = 40 ters örneği iddiayı çürütür.</p><p>c) Üç örnek yalnız o üç durumu gösterir. "Her" iddiası bütün doğal sayıları kapsar.</p><p>ç) sonuc ← YANLIŞ. Listedeki her e için: EĞER e asal değil İSE sonuc ← DOĞRU ve döngüden çık. YAZ sonuc.</p>',
      [[2, '1681 bulur.', 0], [3, 'İddianın yanlış olduğunu ters örnek ve "her" niceleyicisiyle açıklar.'], [2, 'Sınırlı örneğin bütün durumları kapsamadığını yazar.'], [3, 'YANLIŞ ile başlayıp uygun eleman bulununca DOĞRU yapan kodu yazar.']],
      [['n = 40 için değer', 1681]]
    ]],
    uret: [['bolunensay', 'Bölünenleri ve, veya ile sayma', r => {
      const [a, b] = [[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]][r(0, 5)], n = r(4, 15) * 5, x = Math.floor(n / a), y = Math.floor(n / b), o = Math.floor(n / (a * b));
      if (!o) return null;
      return { s: `Bir döngü 1'den başlayıp ${n} sayısına kadar (${n} dahil) her sayıyı deniyor. Sayılardan kaçı "${a} ile bölünür VE ${b} ile bölünür", kaçı "${a} ile bölünür VEYA ${b} ile bölünür" koşulunu sağlar?`, c: [['ve', o], ['veya', x + y - o]], coz: [`${a} ile bölünen ${x}, ${b} ile bölünen ${y} sayı var.`, `İkisine birden bölünenler ${a * b} ile bölünür: ${o} tane`, `Veya: ${x} + ${y} − ${o} = ${x + y - o}`], y: [[x + y, 'Ortak sayıları iki kez saydın. Bir kez çıkarılmalı.'], [x + y - 2 * o, 'Ortak sayıları tamamen çıkardın. Veya onları da kapsar.']] };
    }]]
  });
}
