/* Fizik, 28-35. hafta: enerji. Suyun öz ısısı 4200 J/kg·°C alınır, diğer değerler soruda verilir. Biçim: 00-yardimci.js */
{
  const v = x => String(Math.round(x * 1e4) / 1e4).replace('.', ',').replace('-', '−');
  const sek = (w, h, ic, ad) => `<div class="cizim sekil"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad}">${ic}</svg></div>`;
  const yol = d => `<path class="cizgi" fill="none" style="stroke-width:3" d="${d}"/>`, yz = (x, y, s, ek = '') => `<text x="${x}" y="${y}" ${ek}>${s}</text>`;
  /* Isıtma grafiği: noktalar [ısı, sıcaklık]; yatay ve dik eksen yazıları */
  const isitma = (n, xm, y0, y1, xler, yler, xad, ad) => {
    const X = q => 44 + q / xm * 250, Y = t => 170 - (t - y0) / (y1 - y0) * 140;
    return sek(320, 206, yler.map(t => `<path class="izgara" d="M44 ${Y(t)}H296"/>` + yz(38, Y(t) + 4, v(t), 'class="kucuk" text-anchor="end"')).join('') + xler.map(q => `<path class="izgara" d="M${X(q)} 30V170"/>` + yz(X(q), 186, v(q), 'class="kucuk" text-anchor="middle"')).join('') + '<path class="eksen" d="M44 22V170H302"/>' + `<path class="cizgi" fill="none" style="stroke-width:4" d="M${n.map(([q, t]) => X(q) + ' ' + Y(t)).join('L')}"/>` + yz(6, 14, 'sıcaklık (°C)', 'class="kucuk"') + yz(302, 202, xad, 'class="kucuk" text-anchor="end"'), ad);
  };

  B2('fiz', {
    kod: '9.4.2', konu: 'Isı, öz ısı ve sıcaklık farkı', hafta: 28, ad: 'Kum yakar, deniz serin', merak: 'Aynı güneşin altında kum ile deniz neden aynı sıcaklıkta değil?',
    gorev: 'Aynı ocakta ısıtılan suyla yağın verilerini karşılaştır, gereken ısının nelere bağlı olduğunu bul.',
    sahne: 'V: Terlik almadan kuma çıkmayın. Denizle aynı güneş, ayağım farkı onaylıyor.',
    etiket: [['G', "Suyun öz ısısı 4200 J/kg·°C'ye yakındır, kuru kumunki bunun yaklaşık beşte biridir.", 'Bu değerler yaklaşık değerlerdir; kumun türüne ve nemine göre değişir. Kumun yalnız ince üst tabakasının ısınması da farkı büyütür.']],
    adim: [
      sohbet('V: Kumda yürünmüyor, ayağım yandı. Deniz buz gibi.', 'R: Güneş denize daha mı az vuruyor?', 'P: Aynı vuruyor. Suyu bir derece ısıtmak daha çok enerji ister.', 'U: Radyatöre su koymamızın bir nedeni de bu.'),
      kart('Sıcaklık ölçekleri', '<p><b>Celsius (°C):</b> su, deniz düzeyinde 0\'da donar, 100\'de kaynar. Günlük hayatta kullanılır.</p><p><b>Fahrenheit (°F):</b> suyun donması 32, kaynaması 212. ABD\'de yaygındır.</p><p><b>Kelvin (K):</b> bilimde kullanılır, SI birimidir. En düşük değeri 0\'dır, su 273 K civarında donar.</p><p>Celsius ile kelvinde bir derecelik aralık eşit büyüklüktedir.</p>'),
      kart('Verilerden modele', CIZ.tablo(['madde', 'kütle', 'ısı', 'ΔT'], ['su', '1 kg', '42 kJ', '10 °C'], ['su', '2 kg', '84 kJ', '10 °C'], ['su', '1 kg', '84 kJ', '20 °C'], ['yağ', '1 kg', '20 kJ', '10 °C']) + '<p class="f">Q = m · c · ΔT</p><p>Q: ısı (J), m: kütle (kg), ΔT: sıcaklık farkı (°C), c: <b>öz ısı</b> (J/kg·°C). Öz ısı, 1 kg maddeyi 1 °C ısıtmak için gereken ısıdır ve maddenin cinsine bağlıdır.</p>'),
      oyun('isitma', 'Aynı ısı, farklı sıcaklık', 'Maddenin cinsini, kütlesini ve verdiğin ısıyı değiştir. Sıcaklığı tam 40 °C artır.'),
      tahmin('Eşit kütleli su ve demire aynı ısı veriliyor. Hangisi daha çok ısınır?', 'Demir', 'Su', 'İkisi eşit', 'Demirin öz ısısı suyunkinin yaklaşık dokuzda biri. Aynı ısıyla sıcaklığı daha çok artar.'),
      kart('Çözümlü örnek', '<p>20 °C\'deki 0,5 kg suyu 80 °C\'ye çıkarmak için kaç kJ ısı gerekir? (c = 4200 J/kg·°C)</p><p><b>1.</b> ΔT = 80 − 20 = 60 °C<br><b>2.</b> Q = 0,5 · 4200 · 60<br><b>3.</b> Q = 126 000 J = 126 kJ</p><p>Kabın ısınması ve çevreye giden ısı hesaba katılmadı. Gerçekte ocak daha çok enerji harcar.</p>'),
      ayir('Gereken ısıyı artırır mı?', { 'Artırır': ['Kütlenin büyümesi', 'Sıcaklık farkının büyümesi', 'Öz ısısı büyük madde seçmek'], 'Artırmaz': ['Kabın rengini değiştirmek', 'Termometreyi büyütmek', 'Suyu iki kaba eşit bölüp aynı sıcaklığa ısıtmak'] }),
      ozet('Q = m · c · ΔT', 'Öz ısı maddenin cinsine bağlıdır, kütleye değil.', 'Öz ısısı büyük madde zor ısınır, zor soğur.')
    ],
    test: [
      ['Öz ısı neye bağlıdır?', 'Maddenin cinsine', 'Maddenin kütlesine', 'Verilen ısı miktarına', 'Maddenin bulunduğu kaba', 'Öz ısı, saf maddenin belirli bir hâli için ayırt edici özelliktir.', 'Bir bardak suyla bir kova suyun öz ısısı aynıdır.~Isı artınca sıcaklık artar, öz ısı değişmez.~Kap maddenin özelliğini değiştirmez.', 'k', 1],
      ["2 kg suyun sıcaklığını 5 °C artırmak için kaç kJ ısı gerekir? (c = 4200 J/kg·°C)", '42', '8,4', '21', '42 000', '2 · 4200 · 5 = 42 000 J = 42 kJ.', "Sıcaklık farkını kullanmadın.~Kütleyi kullanmadın.~Joule cinsinden sonucu yazdın, kJ isteniyor.", 'ooi', 1],
      ['Eşit kütleli K ve L sıvılarına eşit ısı veriliyor. K 10 °C, L 20 °C ısınıyor. Hangisi doğrudur?', "K'nin öz ısısı L'ninkinin 2 katıdır", "L'nin öz ısısı K'ninkinin 2 katıdır", 'İkisinin öz ısıları eşittir', 'Öz ısılar kütle olmadan bulunamaz', 'Q ve m aynıysa c ile ΔT ters orantılıdır.', 'Daha çok ısınanın öz ısısı küçüktür.~Eşit olsaydı ikisi de aynı kadar ısınırdı.~Kütlelerin eşit olduğu verilmiş, oran bulunabilir.', 'rko', 1],
      ['Araç motorlarında soğutucu olarak su bazlı sıvı kullanılmasının önemli bir nedeni nedir?', 'Az ısınarak çok ısı taşıyabilmesi', 'Motorla temas edince hiç ısınmaması', 'Öz ısısının metallerden küçük olması', 'Motorun ürettiği ısıyı yok etmesi', 'Suyun öz ısısı büyüktür, bir kilogramı çok ısı alır.', 'Su da ısınır, ama aynı ısıyla daha az.~Tersine, metallerinkinden büyüktür.~Isı yok olmaz, radyatörde havaya aktarılır.', 'k', 2],
      [isitma([[0, 20], [60, 60]], 80, 0, 80, [0, 20, 40, 60], [0, 20, 40, 60], 'ısı (kJ)', 'Sıcaklık ısı grafiği. 0 kJ iken 20 derece, 60 kJ iken 60 derece') + 'Grafik 1 kg\'lık bir sıvıya aittir. Sıvının öz ısısı kaç J/kg·°C\'dir?', '1500', '1000', '60', '2400', 'ΔT = 40 °C. c = 60 000 ÷ (1 · 40) = 1500.', 'Son sıcaklığı kullandın, fark 40 °C.~Verilen ısıyı kJ olarak yazdın.~Çarptın. Isı, kütle ve sıcaklık farkına bölünür.', 'rir', 2]
    ],
    ek: [
      { s: "0,4 kg yağa 24 kJ ısı veriliyor ve sıcaklığı 20 °C'den 50 °C'ye çıkıyor. Yağın öz ısısı kaç J/kg·°C'dir?", c: [['öz ısı (J/kg·°C)', 2000]], x: 'ΔT = 30 °C. c = 24 000 ÷ (0,4 · 30) = 2000.', y: [[1200, 'Son sıcaklığı kullandın. Sıcaklık farkı 30 °C.'], [2, 'kJ değerini joule cinsine çevirmedin.']] },
      ['Deniz kıyısındaki bir kentle aynı enlemdeki iç kesim kentinde gece-gündüz sıcaklık farkı neden farklıdır?', 'Denizin sıcaklığı yavaş değiştiği için kıyıda fark azdır', 'Deniz suyu ısınmadığı için kıyıda fark hiç olmaz', 'Kara daha çok ısı depoladığı için iç kesimde fark azdır', 'Güneş kıyıya daha az ışın gönderdiği için fark azdır', 'Suyun öz ısısı büyüktür, sıcaklığı yavaş değişir ve çevresini dengeler.', 'Deniz de ısınır, yalnız yavaş ısınır.~İç kesimde gece-gündüz farkı daha büyüktür.~Aynı enlemde gelen ışınlar benzerdir.', 'kky']
    ],
    acik: [[
      '<p>Özdeş iki ısıtıcıyla 1 kg su ve 1 kg X sıvısı aynı süre ısıtılıyor. Suyun sıcaklığı 20 °C\'den 35 °C\'ye, X\'inki 20 °C\'den 50 °C\'ye çıkıyor. (c<sub>su</sub> = 4200 J/kg·°C, ısı kayıpları önemsiz)</p><p>a) Suya verilen ısıyı kJ olarak bulunuz.</p><p>b) X\'in öz ısısını bulunuz.</p><p>c) Hangisi aynı sıcaklıktan daha yavaş soğur? Nedenini yazınız.</p>',
      "<p>a) Q = 1 · 4200 · 15 = 63 000 J = <b>63 kJ</b></p><p>b) Isıtıcılar özdeş, süre aynı: X de 63 000 J aldı. c = 63 000 ÷ (1 · 30) = <b>2100 J/kg·°C</b></p><p>c) <b>Su.</b> Öz ısısı büyük olduğundan 1 °C soğumak için daha çok ısı vermesi gerekir. Aynı koşullarda sıcaklığı daha yavaş düşer.</p>",
      [[3, '63 kJ buldum', 0], [4, "X'in öz ısısını 2100 buldum", 1], [3, 'Suyun daha yavaş soğuduğunu öz ısıyla açıkladım']],
      [['suya verilen ısı (kJ)', 63], ["X'in öz ısısı (J/kg·°C)", 2100]]
    ]],
    uret: [['isimcdt', 'Q = m · c · ΔT', r => {
      const [ad, c] = [['su', 4200], ['zeytinyağı', 2000], ['alüminyum', 900], ['demir', 450]][r(0, 3)], m = r(1, 8) / 2, a = r(10, 30), d = r(2, 12) * 5, q = m * c * d / 1000;
      return { s: `Öz ısısı ${c} J/kg·°C olan ${v(m)} kg ${ad} ${a} °C'den ${a + d} °C'ye ısıtılıyor. Gereken ısı kaç kJ'dür?`, c: [['ısı (kJ)', q]], coz: [`ΔT = ${a + d} − ${a} = ${d} °C`, `Q = ${v(m)} · ${c} · ${d} = ${v(q * 1000)} J`, `${v(q)} kJ`], y: [[m * c * (a + d) / 1000, 'Son sıcaklığı kullandın. Sıcaklık farkını almalısın.'], [q * 1000, 'Joule cinsinden yazdın. Birimi kJ yapmak için 1000\'e böl.']] };
    }]]
  });

  B2('fiz', {
    kod: '9.4.2 ısı sığası', konu: 'Isı sığası', hafta: 29, ad: 'Bir bardak, bir göl', merak: 'Kaynar bir bardak su ile ılık bir göl ayrı ayrı 1 °C soğusa, hangisi daha çok ısı verir?',
    gorev: 'Aynı maddeden yapılmış büyük ve küçük cisimlerin neden farklı hızda ısındığını ısı sığasıyla açıkla.',
    sahne: 'U: Büyük motor geç ısınır, geç soğur. Öz ısısı aynı, sığası farklı.',
    etiket: [['G', "Joule'ün 1840'larda yaptığı deneyler ısının bir enerji aktarımı olduğunu gösterdi; enerji birimi onun adını taşır.", "James Prescott Joule'ün düşen ağırlıklarla suyu karıştırdığı deney 1845'te yayımlandı."]],
    adim: [
      sohbet('R: Küçük çaydanlık iki dakikada fokurdadı, büyüğü on dakikadır bekliyor.', 'V: İkisinde de su var. Öz ısı aynı, değil mi?', 'P: Öz ısı aynı. Ama büyükte daha çok su var.', 'U: Onun adı ısı sığası. Kimi kitapta ısı kapasitesi yazar.'),
      kart('Isı sığası', '<p>Bir <b>cismin tamamını</b> 1 °C ısıtmak için gereken ısıdır.</p><p class="f">C = m · c &nbsp; ve &nbsp; Q = C · ΔT</p><p>Birimi J/°C. <b>Öz ısı</b> maddeye, <b>ısı sığası</b> o cisme aittir. Aynı maddenin kütlesi iki katına çıkarsa ısı sığası iki katına çıkar, öz ısısı değişmez.</p>'),
      kart('Karşılaştır', CIZ.tablo(['cisim', 'm (kg)', 'c', 'C (J/°C)'], ['bardak su', '0,2', '4200', '840'], ['kova su', '10', '4200', '42 000'], ['demir tava', '2', '450', '900'], ['motor bloğu', '100', '450', '45 000']) + '<p>2 kg demir tava ile bir bardak suyun ısı sığaları neredeyse eşit. Aynı ısıyla yaklaşık aynı kadar ısınırlar.</p>'),
      tahmin('Bir demir çubuk ortadan ikiye kesiliyor. Bir parçasının öz ısısı ve ısı sığası nasıl değişir?', 'Öz ısı aynı, ısı sığası yarıya iner', 'İkisi de yarıya iner', 'Öz ısı yarıya iner, ısı sığası aynı kalır', 'Madde hâlâ demir: öz ısı değişmez. Kütle yarıya indi: C = m · c de yarıya iner.'),
      kart('Çözümlü örnek', '<p>Isı sığası 1800 J/°C olan metal bir parça 90 kJ ısı alıyor. İlk sıcaklığı 25 °C ise son sıcaklığı kaçtır?</p><p><b>1.</b> ΔT = Q ÷ C<br><b>2.</b> 90 000 ÷ 1800 = 50 °C<br><b>3.</b> Son sıcaklık 25 + 50 = 75 °C</p><p>50 °C sonuç değil <b>artıştır</b>. İlk sıcaklığı eklemeyi unutma.</p>'),
      ayir('Hangisine ait?', { 'Öz ısı (madde)': ['Birimi J/kg·°C', 'Kütle değişince aynı kalır', 'Ayırt edici özelliktir'], 'Isı sığası (cisim)': ['Birimi J/°C', 'Kütleyle doğru orantılıdır', 'm · c çarpımıdır'] }),
      kart('Günlük hayatta', '<p><b>Döküm tava:</b> Ağırdır, ısı sığası büyüktür. Soğuk et konunca sıcaklığı az düşer.</p><p><b>Termometre:</b> Isı sığası küçük olmalıdır. Yoksa ölçtüğü şeyin sıcaklığını kendisi değiştirir.</p><p><b>Okyanuslar:</b> Çok büyük ısı sığaları vardır, iklim sistemindeki fazla ısının çoğunu depolarlar.</p>'),
      ozet('Isı sığası C = m · c, birimi J/°C.', 'Kesince ya da ekleyince öz ısı değişmez, ısı sığası değişir.', 'Son sıcaklık = ilk sıcaklık + ΔT.')
    ],
    test: [
      ['5 kg suyun ısı sığası kaç J/°C\'dir? (c = 4200 J/kg·°C)', '21 000', '4200', '840', '4205', 'C = m · c = 5 · 4200.', 'Bu öz ısıdır.~Kütleye böldün, çarpman gerekir.~Topladın, kütle ile öz ısı çarpılır.', 'krr', 1],
      ['Bir sürahi suyun yarısı dökülüyor. Kalan su için hangisi doğrudur?', 'Isı sığası yarıya iner', 'Öz ısısı yarıya iner', 'Isı sığası iki katına çıkar', 'İkisi de değişmez', 'Kütle yarıya indi, madde değişmedi.', 'Öz ısı maddenin cinsine bağlıdır.~Kütle azaldı, sığa da azalır.~Isı sığası kütleye bağlıdır.', 'k', 1],
      ['Isı sığaları 200 J/°C ve 800 J/°C olan iki cisme eşit ısı veriliyor. Sıcaklık artışlarının oranı nedir? (birinci : ikinci)', '4 : 1', '1 : 4', '1 : 1', '2 : 1', 'ΔT = Q ÷ C. Sığa dörtte biri, artış dört katı.', 'Ters orantıyı düz kullandın.~Eşit ısı eşit sıcaklık artışı demek değildir.~800, 200\'ün 4 katıdır.', 'rki', 1],
      ['Sıcaklığı 80 °C olan bir bardak su ile 20 °C olan bir göl için hangisi doğrudur?', 'Gölün ısı sığası daha büyüktür', 'Bardaktaki suyun öz ısısı daha büyüktür', 'Gölün sıcaklığı daha yüksektir', 'Bardağın ısı sığası daha büyüktür', 'Kütlesi çok büyük olduğundan C = m · c çok büyüktür.', 'İkisi de su, öz ısıları aynı sayılır.~Bardak daha sıcak: 80 °C.~Bardaktaki suyun kütlesi çok küçüktür.', 'k', 1],
      ['İyi bir termometrenin haznesi neden küçük yapılır?', 'Ölçtüğü şeyin sıcaklığını az değiştirsin diye', 'Haznenin öz ısısı büyük olsun diye', 'Termometre daha çok ısı alsın diye', 'Cam daha geç ısınıp daha geç soğusun diye', 'Küçük kütle küçük ısı sığası demektir; az ısı alarak ölçülen sıcaklığa ulaşır.', 'Öz ısı boyuta bağlı değildir.~Çok ısı alırsa ölçtüğü şeyi soğutur.~Hızlı ve doğru okuma için çabuk ısınması istenir.', 'kyy', 2]
    ],
    ek: [
      { s: "Kütlesi 0,5 kg, öz ısısı 900 J/kg·°C olan alüminyum tencereye 0,5 kg su konuyor (c = 4200 J/kg·°C). Tencere ile suyun toplam ısı sığası kaç J/°C'dir? İkisini birlikte 10 °C ısıtmak için kaç kJ gerekir?", c: [['toplam ısı sığası (J/°C)', 2550], ['ısı (kJ)', 25.5]], x: '0,5 · 900 = 450. 0,5 · 4200 = 2100. Toplam 2550 J/°C. 2550 · 10 = 25 500 J.', y: [[2100, 'Tencerenin ısı sığasını katmadın.'], [5100, 'Öz ısıları topladın. Önce her birini kütleyle çarp.'], [21, 'Tencereyi ısıtmak için gereken ısıyı katmadın.']] },
      [isitma([[0, 10], [30, 40]], 40, 0, 60, [0, 10, 20, 30], [0, 20, 40], 'ısı (kJ)', 'Grafik, 0 kJ iken 10 derece, 30 kJ iken 40 derece') + 'Grafiği verilen cismin kütlesi iki katına çıkarılırsa 30 kJ ile kaç °C ısınır?', '15 °C', '30 °C', '60 °C', '20 °C', 'C = 30 000 ÷ 30 = 1000 J/°C. Kütle iki katı: 2000 J/°C. ΔT = 15 °C.', 'Kütle değişmeden önceki artışı yazdın.~Kütle artınca aynı ısıyla daha az ısınır.~Son sıcaklığı ikiye böldün, artış 30 °C idi.', 'orr']
    ],
    acik: [[
      '<p>Aynı maddeden yapılmış K ve L küplerinin kütleleri 1 kg ve 3 kg\'dır. İkisi de 20 °C\'dedir. K\'ye 18 kJ ısı verilince sıcaklığı 60 °C oluyor.</p><p>a) K\'nin ısı sığasını ve maddenin öz ısısını bulunuz.</p><p>b) L\'nin ısı sığasını bulunuz.</p><p>c) L\'ye de 18 kJ verilirse son sıcaklığı kaç °C olur?</p>',
      '<p>a) ΔT = 40 °C. C<sub>K</sub> = 18 000 ÷ 40 = <b>450 J/°C</b>. c = 450 ÷ 1 = <b>450 J/kg·°C</b></p><p>b) C<sub>L</sub> = 3 · 450 = <b>1350 J/°C</b></p><p>c) ΔT = 18 000 ÷ 1350 ≈ <b>13,3 °C</b>, son sıcaklık ≈ <b>33,3 °C</b></p>',
      [[4, "K'nin ısı sığasını ve öz ısıyı 450 buldum", 0], [3, "L'nin ısı sığasını 1350 buldum", 1], [3, 'Son sıcaklığı yaklaşık 33,3 °C buldum', 2]],
      [["K'nin ısı sığası (J/°C)", 450], ["L'nin ısı sığası (J/°C)", 1350], ["L'nin son sıcaklığı (°C)", 33.3]]
    ]],
    uret: [['isisigasi', 'Isı sığası ve son sıcaklık', r => {
      const C = r(4, 30) * 100, d = r(2, 12) * 5, a = r(10, 30), q = C * d / 1000;
      return { s: `Isı sığası ${C} J/°C olan bir cisim ${a} °C'dedir. ${v(q)} kJ ısı alırsa sıcaklığı kaç °C artar, son sıcaklığı kaç °C olur? (Hâl değişimi olmuyor.)`, c: [['artış (°C)', d], ['son sıcaklık (°C)', a + d]], coz: [`Q = ${v(q)} kJ = ${v(q * 1000)} J`, `ΔT = ${v(q * 1000)} ÷ ${C} = ${d} °C`, `Son sıcaklık: ${a} + ${d} = ${a + d} °C`], y: [[d - a, 'İlk sıcaklığı artıştan çıkardın. Isı alan cisim ısınır, eklemelisin.'], [d / 1000, "kJ değerini joule cinsine çevirmeyi unuttun."]] };
    }]]
  });

  const erime = isitma([[0, -20], [40, 0], [240, 0], [320, 40]], 340, -20, 50, [0, 40, 240, 320], [-20, 0, 20, 40], 'ısı (kJ)', 'Saf bir maddenin ısınma grafiği. Eksi 20 dereceden 0 dereceye 40 kJ, 0 derecede 240 kJ\'e kadar yatay, sonra 40 dereceye 320 kJ');
  B2('fiz', {
    kod: '9.4.3', konu: 'Hâl değişimi ve ısı', hafta: 30, ad: 'Isıtıyorsun, ısınmıyor', merak: 'Buzlu suyun altını yakıyorsun, termometre neden kıpırdamıyor?',
    gorev: 'Isıtma grafiğindeki düz kısmın ne anlattığını çöz ve buzun erimesi için gereken ısıyı hesapla.',
    sahne: 'U: Termometre kıpırdamıyor diye bir şey olmuyor sanma. Bazı işler içeriden yürür.',
    etiket: [['G', 'Yüzen deniz buzunun erimesi deniz düzeyini doğrudan çok az etkiler; karadaki buzulların erimesi ise deniz düzeyini yükseltir.', 'Yüzen buz zaten kendi ağırlığı kadar su taşırır. Küçük etki, erime suyunun daha tatlı olmasından gelir. Açık buz yüzeyi azalınca denizin daha çok ısı soğurması ayrı bir etkidir.']],
    adim: [
      sohbet('V: Kutudaki buzun yarısı eridi ama su hâlâ sıfır derece. Termometre bozuk mu?', 'P: Değil. İçinde buz kaldığı sürece sıfırda bekler.', 'R: Güneşin altında duruyor. O ısı nereye gidiyor?', 'P: Buzu çözmeye.'),
      kart('Grafiği oku', erime + '<p>Düz olmayan yerde ısı <b>sıcaklığı</b> artırır. Yatay yerde sıcaklık sabittir, ısı <b>hâl değiştirmeye</b> gider: tanecikler arasındaki etkileşim aşılır.</p>'),
      kart('Hâl değişimi ısısı', '<p class="f">Q = m · L</p><p>m: hâl değiştiren kütle (kg)<br>L: hâl değişim ısısı (J/kg), maddenin cinsine ve hangi hâl değişimi olduğuna bağlıdır.</p><p>Buzun erime ısısı yaklaşık 334 kJ/kg, suyun buharlaşma ısısı 100 °C\'de yaklaşık 2260 kJ/kg. Donarken ve yoğuşurken aynı miktarda ısı <b>dışarı verilir</b>.</p>'),
      tahmin('0 °C\'deki 1 kg buz mu, 0 °C\'deki 1 kg su mu içeceği daha çok soğutur?', 'Buz', 'Su', 'İkisi eşit', 'Buz önce erimek için ısı alır, sonra oluşan su ısınırken de ısı alır. Su yalnız ikincisini yapar.'),
      kart('Çözümlü örnek', '<p>−10 °C\'deki 2 kg buzu 0 °C\'de su yapmak için gereken ısı? (c<sub>buz</sub> = 2100 J/kg·°C, L = 334 kJ/kg)</p><p><b>1.</b> Isınma: 2 · 2100 · 10 = 42 000 J = 42 kJ<br><b>2.</b> Erime: 2 · 334 = 668 kJ<br><b>3.</b> Toplam: 42 + 668 = 710 kJ</p><p>İki aşama ayrı hesaplanır. Birinde ΔT var, ötekinde yok.</p>'),
      sirala('−15 °C\'deki buz ısıtılıyor', ['Buzun sıcaklığı 0 °C\'ye yükselir', 'Buz, 0 °C\'de sabit sıcaklıkta erir', 'Suyun sıcaklığı 100 °C\'ye yükselir', 'Su, 100 °C\'de sabit sıcaklıkta kaynar', 'Buharın sıcaklığı yükselir']),
      kart('Ne değiştirir?', '<p><b>Kütle:</b> Artarsa gereken ısı artar, erime sıcaklığı değişmez.<br><b>Saflık:</b> Tuz eklenince buz 0 °C\'nin altında erir. Kışın yollar bu yüzden tuzlanır.<br><b>Basınç:</b> Azalınca kaynama sıcaklığı düşer.</p><p>Saf maddede hâl değişimi sırasında sıcaklık sabit kalır. Karışımlarda sabit kalmayabilir.</p>'),
      ozet('Sıcaklık değişiyorsa Q = m · c · ΔT.', 'Hâl değişiyorsa Q = m · L, sıcaklık sabit.', 'Kütle artarsa ısı artar, erime sıcaklığı aynı kalır.')
    ],
    test: [
      ['Saf bir madde erirken aldığı ısı neye harcanır?', 'Tanecikler arası etkileşimi aşmaya', 'Maddenin sıcaklığını artırmaya', 'Maddenin kütlesini artırmaya', 'Maddenin öz ısısını değiştirmeye', 'Sıcaklık sabitken iç enerji yine de artar.', 'Erime boyunca sıcaklık sabittir.~Isı kütleye eklenmez.~Öz ısı ısı verilerek "doldurulan" bir şey değildir.', 'k', 1],
      ['Erime ısısı 100 kJ/kg olan maddenin erime sıcaklığındaki 4 kg\'ı tamamen eriyor. Kaç kJ ısı almıştır?', '400', '25', '104', '100', 'Q = m · L = 4 · 100.', 'Böldün, çarpman gerekir.~Topladın, çarpman gerekir.~1 kg için gereken ısıyı yazdın.', 'rro', 1],
      [erime + 'Grafik 0,6 kg saf bir maddeye aittir. Madde erirken kaç kJ ısı almıştır?', '200', '240', '320', '40', 'Yatay kısım 40 ile 240 kJ arasında: 240 − 40.', 'Erimenin bittiği noktayı okudun, başlangıcı çıkarmadın.~Toplam ısıyı yazdın.~Katının ısınması için gereken ısıyı yazdın.', 'o', 1],
      ['Özdeş kaplarda aynı sıcaklıkta 1 kg ve 3 kg buz var. Erirken hangisi doğrudur?', 'Erime sıcaklıkları eşit, gereken ısılar farklıdır', 'Erime sıcaklıkları farklı, gereken ısılar eşittir', 'Hem erime sıcaklıkları hem ısılar eşittir', 'Hem erime sıcaklıkları hem ısılar farklıdır', 'Erime sıcaklığı maddeye, gereken ısı kütleye de bağlıdır.', 'İki bilgiyi ters yazdın.~3 kg buz 3 kat ısı ister.~Kütle erime sıcaklığını değiştirmez.', 'k', 1],
      ['Kışın yollara tuz dökülmesinin nedeni hangisidir?', 'Buzun erime sıcaklığını düşürmesi', 'Buzun erime sıcaklığını yükseltmesi', 'Tuzun buza kendi ısısını vermesi', 'Buzun kütlesini azaltması', 'Tuzlu su 0 °C\'nin altında da sıvı kalabilir.', 'Yükselseydi buz daha zor erirdi.~Tuz sıcak bir madde değildir, etkisi saflığı bozmasıdır.~Tuz buzun kütlesini azaltmaz.', 'k', 2]
    ],
    ek: [
      { s: '0 °C\'deki 0,5 kg buz tamamen eriyor ve oluşan suyun sıcaklığı 20 °C\'ye çıkıyor. (L = 334 kJ/kg, c = 4200 J/kg·°C) Erime için ve suyun ısınması için gereken ısıları kJ olarak bulunuz.', c: [['erime (kJ)', 167], ['ısınma (kJ)', 42]], x: 'Erime 0,5 · 334 = 167 kJ. Isınma 0,5 · 4200 · 20 = 42 000 J = 42 kJ. Toplam 209 kJ.', y: [[334, '1 kg buz için hesapladın.'], [84, '1 kg su için hesapladın.'], [42000, 'Joule cinsinden yazdın.']] },
      ['Kaynayan suyun altı daha çok açılıyor. Makarna daha çabuk pişer mi? (Kapak açık, basınç sabit)', 'Hayır, su yine aynı sıcaklıkta kaynar', 'Evet, suyun sıcaklığı 100 °C\'yi aşar', 'Evet, suyun öz ısısı küçülür', 'Hayır, çünkü su artık ısı almaz', 'Fazla ısı yalnız suyun daha hızlı buharlaşmasına yarar.', 'Sabit basınçta kaynama sıcaklığı değişmez.~Öz ısı ocağın ayarına bağlı değildir.~Su ısı alır ama bu ısı buharlaşmaya gider.', 'k']
    ],
    acik: [[
      '<p>Saf bir katının 2 kg\'ı eşit sürede eşit ısı veren bir ısıtıcıyla ısıtılıyor.</p>' + isitma([[0, 20], [60, 80], [180, 80], [240, 110]], 260, 0, 120, [0, 60, 180, 240], [20, 80, 110], 'ısı (kJ)', 'Isıtma grafiği. 0 kJ 20 derece, 60 kJ 80 derece, 180 kJ 80 derece, 240 kJ 110 derece') + '<p>a) Maddenin erime sıcaklığı kaç °C\'dir?</p><p>b) Katı hâlinin öz ısısını (J/kg·°C) bulunuz.</p><p>c) Erime ısısını (kJ/kg) bulunuz.</p><p>ç) 60 kJ ile 180 kJ arasında sıcaklığın neden değişmediğini açıklayınız.</p>',
      '<p>a) Yatay kısım: <b>80 °C</b></p><p>b) c = 60 000 ÷ (2 · 60) = <b>500 J/kg·°C</b></p><p>c) L = (180 − 60) ÷ 2 = <b>60 kJ/kg</b></p><p>ç) Verilen ısı, katı taneciklerini bir arada tutan <b>etkileşimleri aşmaya</b> harcanır, bu yüzden sıcaklık artmaz.</p>',
      [[2, '80 °C yazdım'], [3, 'Öz ısıyı 500 buldum', 0], [3, 'Erime ısısını 60 kJ/kg buldum', 1], [2, 'Isının hâl değişimine gittiğini açıkladım']],
      [['öz ısı (J/kg·°C)', 500], ['erime ısısı (kJ/kg)', 60]]
    ]],
    uret: [['erimeisisi', 'Isıt, sonra erit', r => {
      const m = r(1, 8) / 2, d = r(1, 6) * 5, L = r(2, 9) * 20, c = [500, 800, 1000, 2000][r(0, 3)], T = r(5, 12) * 10, a = m * c * d / 1000, b = m * L;
      return { s: `${T - d} °C'deki ${v(m)} kg saf katı, erime sıcaklığı olan ${T} °C'ye ısıtılıp tamamen eritiliyor. (c = ${c} J/kg·°C, L = ${L} kJ/kg) Isınma ve erime için gereken ısıları kJ olarak bulunuz.`, c: [['ısınma (kJ)', a], ['erime (kJ)', b]], coz: [`Isınma: ${v(m)} · ${c} · ${d} = ${v(a * 1000)} J = ${v(a)} kJ`, `Erime: ${v(m)} · ${L} = ${v(b)} kJ`, `Toplam ${v(a + b)} kJ`], y: [[m * c * T / 1000, 'Son sıcaklığı kullandın. Sıcaklık farkı gerekir.'], [b * d, 'Erime hesabına sıcaklık farkı kattın. Erirken sıcaklık sabittir.'], [a + b, 'İkisinin toplamını yazdın, ayrı ayrı isteniyor.']] };
    }]]
  });

  B2('fiz', {
    kod: '9.4.4', konu: 'Isıl denge', hafta: 32, ad: 'Ilık çayın hesabı', merak: 'Çaya soğuk su katınca neden ikisinin tam ortasında bir sıcaklık çıkmıyor?',
    gorev: 'Sıcak ve soğuk suyu karıştır, denge sıcaklığını önce tahmin et, sonra ölçümle karşılaştır.',
    sahne: 'U: Sıcak olan verir, soğuk olan alır, bir yerde anlaşırlar. Grupta da aşağı yukarı böyle oldu.',
    etiket: [['G', 'Termodinamiğin sıfırıncı yasası ısıl denge üzerinedir: iki cisim ayrı ayrı üçüncüyle ısıl dengedeyse birbiriyle de dengededir.', "Yasa, birinci ve ikinci yasadan sonra adlandırıldığı için 'sıfırıncı' diye anılır. Termometreyle ölçüm bu ilkeye dayanır."]],
    adim: [
      sohbet('R: Çay çok sıcak, bir parmak soğuk su kattım.', 'V: Tam ortası olmadı ama. Hâlâ sıcak.', 'P: Eşit miktarda katmadın ki.', 'U: Beklersen kendisi de soğur, oda kadar olur. Orada durur.'),
      kart('Isıl denge', '<p>Farklı sıcaklıktaki iki madde temas edince ısı <b>sıcaktan soğuğa</b> akar. Sıcaklıklar eşitlenince net ısı akışı durur: <b>ısıl denge</b>.</p><p>Çevreye ısı gitmezse:</p><p class="f">verilen ısı = alınan ısı</p><p>Eşitlenen <b>sıcaklıktır</b>. Isı ya da iç enerji eşitlenmez.</p>'),
      oyun('denge', 'İki suyu karıştır', 'Sıcak ve soğuk suyun kütlesini ayarla. Denge sıcaklığını 40 °C yap. Bunu birden çok yolla başarabiliyor musun?'),
      tahmin('80 °C\'deki 1 kg su, 20 °C\'deki 3 kg suyla karışıyor. Denge sıcaklığı nerede olur?', '20 ile 50 arasında', 'Tam 50 °C', '50 ile 80 arasında', 'Kütlesi büyük olan tarafa yakın çıkar. Hesap 35 °C verir.'),
      kart('Çözümlü örnek', '<p>90 °C\'de 2 kg su ile 30 °C\'de 4 kg su karışıyor. Denge sıcaklığı T?</p><p><b>1.</b> Verilen: 2 · c · (90 − T)<br><b>2.</b> Alınan: 4 · c · (T − 30)<br><b>3.</b> İkisi de su, c sadeleşir: 180 − 2T = 4T − 120<br><b>4.</b> 6T = 300, T = 50 °C</p><p>Denetle: sonuç 30 ile 90 arasında ve kütlesi büyük olana yakın.</p>'),
      ayir('Isıl dengede eşit midir?', { 'Eşittir': ['Sıcaklıkları', 'Alınan ve verilen ısı (yalıtılmış kapta)'], 'Eşit olmayabilir': ['İç enerjileri', 'Isı sığaları', 'Öz ısıları', 'Sıcaklık değişimleri'] }),
      kart('Ölçüm neden hesaptan farklı?', '<p>Sınıfta 35 °C beklerken 33 °C ölçebilirsin:</p><p>Bardak da ısı alır. Yüzeyden havaya ısı gider. Su iyi karışmadıysa her yeri aynı sıcaklıkta değildir. Termometrenin bir hata payı vardır.</p><p>Isı kaybını azaltmak için <b>yalıtımlı ve kapaklı</b> kap kullanılır: kalorimetre bunun içindir.</p>'),
      ozet('Isı sıcaktan soğuğa akar, sıcaklıklar eşitlenince denge kurulur.', 'Denge sıcaklığı iki ilk sıcaklığın arasındadır (hâl değişimi yoksa).', 'Isı sığası büyük olanın sıcaklığı daha az değişir.')
    ],
    test: [
      ['Isıl dengeye ulaşan iki cismin hangisi kesinlikle eşittir?', 'Sıcaklıkları', 'İç enerjileri', 'Isı sığaları', 'Kütleleri', 'Denge sıcaklıkların eşitlenmesidir.', 'İç enerji kütleye ve cinse de bağlıdır.~Cisimler farklıysa sığalar da farklı olabilir.~Denge kurulunca kütleler değişmez.', 'k', 1],
      ['60 °C\'de 1 kg su ile 20 °C\'de 1 kg su yalıtılmış kapta karıştırılıyor. Denge sıcaklığı kaç °C\'dir?', '40', '80', '20', '30', 'Kütle ve öz ısılar eşit, tam ortası olur.', 'Sıcaklıklar toplanmaz.~Sıcaklık farkını yarıya böldün ya da soğuk suyu değişmez saydın.~Ortası 40, (60 + 20) ÷ 2.', 'rri', 1],
      ['Bir metal parça, sıcaklığı daha düşük olan suya atılıyor. Yalıtılmış kapta hangisi doğrudur?', 'Metalin verdiği ısı suyun aldığına eşittir', 'Metalin soğuma miktarı suyun ısınmasına eşittir', 'Metal soğurken su da ısı kaybeder', 'Denge sıcaklığı suyun ilk sıcaklığından düşüktür', 'Çevreye ısı gitmiyor.', 'Sıcaklık değişimleri ısı sığalarına bağlıdır, eşit olmak zorunda değildir.~Su ısı alır, sıcaklığı yükselir.~Denge sıcaklığı iki ilk değerin arasındadır.', 'k', 1],
      ['Eşit kütleli sıcak demir ile soğuk su karşılaştırılıyor: demir 90 °C, su 20 °C. (Demirin öz ısısı suyunkinden küçük.) Denge sıcaklığı için hangisi beklenir?', "20'ye yakın", 'Tam 55', "90'a yakın", "20'den küçük", 'Suyun ısı sığası büyüktür, sıcaklığı az değişir.', "Eşit kütle yetmez, öz ısılar farklı.~Isı sığası küçük olan demirin sıcaklığı çok değişir.~Isı alan suyun sıcaklığı düşmez.", 'k', 2],
      [CIZ.tablo(['dakika', '0', '5', '10', '20', '40'], ['çay (°C)', '80', '58', '45', '31', '24']) + 'Çayın bulunduğu odanın sıcaklığı için en uygun tahmin hangisidir?', '24 °C ya da biraz altı', '80 °C ya da biraz altı', '0 °C ya da biraz üstü', '52 °C dolayında', 'Çay oda sıcaklığına yaklaşır ve soğuması yavaşlar.', 'Bu çayın başlangıç sıcaklığı.~Soğuma 24 civarında yavaşlamış, sıfıra gitmiyor.~Çay 52\'nin altına inmiş; oda daha soğuk olmalı.', 'y', 2]
    ],
    ek: [
      { s: '70 °C\'deki 3 kg su ile 10 °C\'deki 1 kg su yalıtılmış kapta karıştırılıyor. Denge sıcaklığı kaç °C olur?', c: [['denge (°C)', 55]], x: '3 · (70 − T) = 1 · (T − 10). 210 − 3T = T − 10, 4T = 220, T = 55.', y: [[40, 'Ortasını aldın. Kütleler eşit değil.'], [25, 'Kütleleri ters kullandın. Sonuç kütlesi büyük olana yakın olmalı.']] },
      ['Küçük bir çivi 200 °C, büyük bir kova su 25 °C. Çivi suya atılıyor. Neden suyun sıcaklığı belirgin değişmez?', 'Çivinin ısı sığası çok küçük olduğundan', 'Çivinin sıcaklığı yüksek olmadığından', 'Suyun öz ısısı çok küçük olduğundan', 'Isı soğuktan sıcağa aktığından', 'Çivinin verebileceği ısı, kovanın sığasının yanında çok azdır.', '200 °C yüksektir. Önemli olan taşıdığı ısının azlığıdır.~Suyun öz ısısı büyüktür.~Isı kendiliğinden sıcaktan soğuğa akar.', 'k']
    ],
    acik: [[
      '<p>Bir öğrenci 80 °C\'deki 200 g suyu 20 °C\'deki 200 g suya ekliyor ve son sıcaklığı 47 °C ölçüyor.</p><p>a) Isı kaybı olmasaydı denge sıcaklığı kaç °C olurdu?</p><p>b) Ölçümün farklı çıkmasına iki neden yazınız.</p><p>c) Deneyin sonucunu hesaba yaklaştırmak için bir öneri yazınız.</p>',
      '<p>a) Kütle ve öz ısı eşit: (80 + 20) ÷ 2 = <b>50 °C</b></p><p>b) Isının bir kısmını <b>kap</b> aldı. Yüzeyden <b>havaya</b> ısı gitti. (Termometre hatası ya da iyi karıştırmama da yazılabilir.)</p><p>c) <b>Kapaklı ve yalıtımlı bir kap</b> kullanmak, hızlı karıştırıp hemen ölçmek.</p>',
      [[4, '50 °C buldum', 0], [4, 'İki geçerli neden yazdım (her biri 2 puan)'], [2, 'Isı kaybını azaltan bir öneri yazdım']],
      [['denge sıcaklığı (°C)', 50]]
    ]],
    uret: [['dengesu', 'Karışan iki suyun denge sıcaklığı', r => {
      const a = r(1, 6), b = r(1, 6), T1 = r(6, 9) * 10, T2 = r(1, 4) * 10, T = (a * T1 + b * T2) / (a + b); if (a === b || T * 10 % 1) return null;
      return { s: `${T1} °C'deki ${a} kg su ile ${T2} °C'deki ${b} kg su yalıtılmış kapta karıştırılıyor. Denge sıcaklığı kaç °C'dir?`, c: [['denge (°C)', T]], coz: [`${a} · (${T1} − T) = ${b} · (T − ${T2})`, `${a * T1} + ${b * T2} = ${a + b}T`, `T = ${a * T1 + b * T2} ÷ ${a + b} = ${v(T)} °C`], y: [[(T1 + T2) / 2, 'Ortasını aldın. Bu yalnız kütleler eşitken doğrudur.'], [(b * T1 + a * T2) / (a + b), 'Kütleleri ters eşledin. Sonuç kütlesi büyük olana yakın çıkar.']] };
    }]]
  });

  B2('fiz', {
    kod: '9.4.5', konu: 'Isı aktarım yolları', hafta: 33, ad: 'Ateşin üç yolu', merak: 'Boşlukta hiçbir şey yokken Güneş bizi nasıl ısıtıyor?',
    gorev: 'Kamp ateşinin çevresindeki ısınmaları üç yola ayır ve termosun üçünü birden nasıl engellediğini göster.',
    sahne: 'V: Yüzüm ışımayla, elim iletimle yandı. Üçüncüsünü denemeyeceğim.',
    etiket: [['G', "Termos, James Dewar'ın 1892'de laboratuvar için yaptığı çift çeperli, havası boşaltılmış şişeden geliştirildi.", 'Günlük kullanım için satışı sonradan Alman bir firma başlattı.']],
    adim: [
      sohbet('V: Ateşe iki metre uzaktayım, yüzüm yanıyor, sırtım donuyor.', 'R: Demir maşayı bırakma, sapı da ısınıyor.', 'P: Duman da yukarı gidiyor, üstteki dal ısındı. Üçü ayrı yol.', 'U: Uzaktan ısının, yakında durmayın.'),
      kart('Üç yol', '<p><b>İletim:</b> Tanecikler titreşimi komşusuna aktarır, kendileri yer değiştirmez. En çok katılarda. <i>Maşanın sapı.</i></p><p><b>Konveksiyon (taşınım):</b> Isınan akışkan genleşir, yükselir, yerine soğuğu gelir. Sıvı ve gazlarda. <i>Yükselen duman.</i></p><p><b>Işıma:</b> Isı elektromanyetik dalgalarla yayılır. Madde <b>gerekmez</b>. <i>Yüzünü yakan ateş, Güneş.</i></p>'),
      ayir('Hangi yol?', { 'İletim': ['Çorbadaki metal kaşığın sapının ısınması', 'Soğuk banka oturunca üşümek'], 'Konveksiyon': ['Kaloriferin odadaki havayı dolaştırarak ısıtması', 'Tencerede suyun dönerek ısınması', 'Pencere açılınca sıcak havanın üstten çıkması'], 'Işıma': ["Güneş'in Dünya'yı ısıtması", 'Izgaranın yan tarafında elin ısınması'] }),
      tahmin('Havası tamamen boşaltılmış bir odada akkor hâlde bir tel var. Karşıdaki cisim ısınır mı?', 'Evet, ışımayla ısınır', 'Hayır, hava olmadan ısı geçmez', 'Evet, konveksiyonla ısınır', 'Işıma için madde gerekmez. İletim ve konveksiyon ise boşlukta gerçekleşmez.'),
      kart('Madde gerekir mi?', CIZ.tablo(['', 'Madde', 'Tanecik yer değiştirir mi?'], ['İletim', 'gerekir', 'hayır, titreşir'], ['Konveksiyon', 'gerekir, akışkan', 'evet'], ['Işıma', 'gerekmez', '-']) + '<p>Koyu ve mat yüzeyler ışımayı iyi soğurur ve iyi yayar. Parlak yüzeyler çoğunu yansıtır.</p>'),
      kart('Termos ve sera etkisi', '<p><b>Termos:</b> Çift çeperin arası boşluktur: iletim ve konveksiyon zorlaşır. Parlak kaplama ışımayı yansıtır. Kapak, konveksiyonu ve buharlaşmayı azaltır.</p><p><b>Sera etkisi:</b> Güneş\'ten gelen ışınlarla ısınan yeryüzü kızılötesi ışıma yayar. Karbondioksit, su buharı ve metan bunun bir kısmını soğurup yeniden yayar.</p>'),
      ozet('İletim: tanecikten taneciğe. Konveksiyon: akışkanın hareketiyle. Işıma: dalgayla.', 'Boşlukta yalnız ışıma olur.', 'Gerçek olaylarda üç yol çoğu zaman birlikte görülür.')
    ],
    test: [
      ['Hangisinde ısı, madde olmadan da aktarılabilir?', 'Işıma', 'İletim', 'Konveksiyon', 'Hiçbiri', "Güneş'in ısısı uzay boşluğunu bu yolla geçer.", 'İletimde komşu tanecikler gerekir.~Konveksiyonda akışkan gerekir.~Işıma boşlukta da yayılır.', 'k', 1],
      ['Soba yanan odada tavanın tabandan daha sıcak olması hangi yolla açıklanır?', 'Konveksiyon', 'İletim', 'Işıma', 'Isıl denge', 'Isınan hava genleşip yükselir.', 'Hava iyi bir iletken değildir, asıl neden hareketidir.~Işıma her yöne yayılır, tavanı seçmez.~Denge olsaydı tavan ile taban aynı sıcaklıkta olurdu.', 'k', 1],
      ['Termosun çift çeperi arasındaki havanın boşaltılması hangi aktarımları azaltır?', 'İletim ve konveksiyonu', 'Yalnız ışımayı', 'İletim ve ışımayı', 'Üçünü de aynı ölçüde', 'İkisi de madde ister.', 'Işıma boşluktan geçer, onu parlak yüzey azaltır.~Işıma boşlukta da yayılır.~Işıma boşluktan etkilenmez.', 'k', 1],
      ['Klima iç ünitesi neden genellikle duvarın üst kısmına takılır?', 'Soğuk hava aşağı ineceği için', 'Soğuk hava yukarı çıkacağı için', 'Işıma yalnız yukarıdan yayıldığı için', 'Üst kısımda iletim hızlandığı için', 'Soğuk hava daha yoğundur, alçalır ve odada dolaşım başlatır.', 'Soğuk hava yoğundur, yükselmez.~Işıma her yöne yayılır.~Yükseklik havanın iletkenliğini belirlemez.', 'y', 1],
      ['Biri mat siyah, öteki parlak iki özdeş kutu güneşte bekletiliyor. Hangi sonuç beklenir?', 'Siyah kutu daha çabuk ısınır', 'Parlak kutu daha çabuk ısınır', 'İkisi aynı hızda ısınır', 'Güneşte ikisi de ısınmaz', 'Koyu ve mat yüzey ışımayı daha çok soğurur.', 'Parlak yüzey ışımanın çoğunu yansıtır.~Yüzeyin rengi ve parlaklığı soğurmayı değiştirir.~İkisi de ışımayla ısı alır.', 'k', 2]
    ],
    ek: [
      ['Suyu üstten ısıtan bir düzenekte dipteki su uzun süre soğuk kalıyor. Neden?', 'Isınan su üstte kalır, konveksiyon başlamaz', 'Su ısıyı hiçbir yolla iletmez', 'Dipteki suyun öz ısısı daha büyüktür', 'Işıma suyun içinde yukarı doğru yayılır', 'Sıcak su daha az yoğundur, zaten üsttedir. Su iyi bir iletken de değildir.', 'Su iletir, ama yavaş.~Aynı maddenin öz ısısı aynıdır.~Işımanın böyle bir yönü yoktur.', 'k'],
      ['Alüminyum folyoya sarılan sıcak sandviç daha geç soğuyor. Folyonun asıl katkısı nedir?', 'Işımayı yansıtıp hava akımını keser', 'Isıyı çok kötü ilettiği için geçirmez', 'Kendisi ısı üretip sandviçe verir', 'Sandviçin öz ısısını büyütür', 'Alüminyum iyi iletkendir; koruması parlaklığından ve havayı tutmasından gelir.', 'Metaller iyi iletkendir.~Folyo ısı kaynağı değildir.~Öz ısı ambalajla değişmez.', 'k']
    ],
    acik: [[
      '<p>Şekilde çift çeperli bir termosun kesiti var: iki cam çeper arasında boşluk, çeperlerin iç yüzünde parlak kaplama, üstte tıpa.</p>' + sek(300, 190, yol('M90 30V160Q90 176 106 176H194Q210 176 210 160V30M108 30V150Q108 158 116 158H184Q192 158 192 150V30') + '<path d="M108 60H192V150Q192 158 184 158H116Q108 158 108 150z" fill="var(--kirmizi)" opacity=".3"/><rect x="106" y="14" width="88" height="22" fill="var(--sari)" stroke="var(--murekkep)" stroke-width="2"/>' + yz(136, 114, 'çay') + yz(222, 28, 'tıpa') + yz(222, 90, 'boşluk') + '<path class="kesik ince" d="M201 86H218"/>' + yz(6, 90, 'parlak') + yz(6, 108, 'kaplama') + '<path class="kesik ince" d="M66 98H88"/>', 'Termos kesiti: tıpa, boşluk, parlak kaplama ve içinde çay') + '<p>a) Boşluk, parlak kaplama ve tıpanın hangi ısı aktarım yolunu azalttığını yazınız.</p><p>b) Termos soğuk içeceği de soğuk tutar mı? Açıklayınız.</p>',
      '<p>a) <b>Boşluk:</b> iletim ve konveksiyon. <b>Parlak kaplama:</b> ışıma. <b>Tıpa:</b> konveksiyon (ve buharlaşma).</p><p>b) <b>Tutar.</b> Termos ısı üretmez, ısı geçişini yavaşlatır. Dışarıdan içeceğe ısı girişini de aynı yollarla azaltır.</p>',
      [[6, 'Üç parçayı doğru yolla eşledim (her biri 2 puan)'], [4, 'Isı geçişinin iki yönde de yavaşladığını açıkladım']]
    ]]
  });

  B2('fiz', {
    kod: '9.4.6', konu: 'Isı iletim hızı', hafta: 35, ad: 'Metal bank, tahta bank', merak: 'İki bank da aynı sıcaklıkta. Neden biri üşütüyor?',
    gorev: 'Katıda ısının ne kadar hızlı geçtiğini belirleyen etmenleri bul ve karavan duvarı için yalıtım öner.',
    sahne: 'U: Kışın bankı değil, minderi seçin. Yalıtım dediğiniz budur.',
    etiket: [['G', 'Aynı ortamda uzun süre kalan metal ve tahta aynı sıcaklıktadır; metal, elden ısıyı daha hızlı aldığı için daha soğuk hissedilir.', 'Dokunma duyusu sıcaklığı değil, daha çok derinin ısı kaybetme hızını hissettirir.']],
    adim: [
      sohbet('R: Metal bank buz gibi. Tahta olan fena değil.', 'P: İkisi de bütün gece dışarıdaydı, sıcaklıkları aynı.', 'V: Bacağım öyle demiyor.', 'P: Bacağın sıcaklığı değil, ısıyı ne hızla kaybettiğini söylüyor.'),
      tahmin('Kışın dışarıda kalmış demir ile tahtayı termometreyle ölçüyorsun. Ne okursun?', 'Aynı sıcaklığı', 'Demirde daha düşük', 'Tahtada daha düşük', 'İkisi de havayla ısıl dengededir. Demir ısıyı daha hızlı iletir, elinden daha hızlı ısı alır.'),
      kart('Dört etmen', '<p>Bir katıdan birim zamanda geçen ısı:</p><p><b>Maddenin cinsi:</b> Metaller hızlı, tahta ve plastik köpük yavaş iletir.<br><b>Sıcaklık farkı:</b> Büyükse hızlı.<br><b>Kesit alanı:</b> Büyükse hızlı.<br><b>Kalınlık (uzunluk):</b> Büyükse <b>yavaş</b>.</p><p>İlk üçü artınca iletim artar, dördüncüsü artınca azalır.</p>'),
      oyun('iletim', 'Karavanın duvarı', 'Duvarın malzemesini, kalınlığını ve dışarıdaki sıcaklığı değiştir. Isı kaybını 100 W altına indir.'),
      kart('Yalıtım', '<p>Durgun <b>hava</b> kötü bir iletkendir. Yün kazak, köpük, çift cam ve kuş tüyü havayı küçük boşluklarda <b>hapseder</b>.</p><p>Hava serbestçe dolaşırsa konveksiyon başlar ve yalıtım zayıflar. Bu yüzden boşluklar küçük tutulur.</p><p>Kazak ısı üretmez. Vücudunun ürettiği ısının kaçışını yavaşlatır.</p>'),
      kart('Isı yalıtımı neden önemli?', '<p>Isı kaybı en çok <b>çatı, dış duvar ve pencerelerden</b> olur. Kapı ve pencere aralıkları da havayı kaçırır.</p><p>Mantolama duvarı kalınlaştırır ve iletimi yavaş bir katman ekler. Evde kışın ısı içeride, yazın dışarıda kalır. Daha az yakıt, daha az fatura ve daha az karbondioksit demektir.</p>'),
      ayir('Isı iletim hızını ne yapar?', { 'Artırır': ['Duvarı inceltmek', 'Pencereyi büyütmek', 'İçerisi ile dışarısı arasındaki farkın artması'], 'Azaltır': ['Duvara köpük levha eklemek', 'Tek camı çift cam yapmak', 'Kaşığın sapını tahta yapmak'] }),
      ozet('Alan ve sıcaklık farkı artarsa hız artar, kalınlık artarsa azalır.', 'Metal soğuk değildir, ısıyı hızlı alır.', 'Yalıtım ısı üretmez, geçişi yavaşlatır.')
    ],
    test: [
      ['Aynı odada duran metal ve tahta kaşığa dokununca metal daha soğuk hissedilir. Neden?', 'Metal elden ısıyı daha hızlı alır', 'Metalin sıcaklığı odadan düşüktür', 'Tahta sürekli ısı üretir', 'Metalin kütlesi daha küçüktür', 'Sıcaklıkları eşittir, iletim hızları farklıdır.', 'İkisi de odayla ısıl dengededir.~Tahta ısı kaynağı değildir.~Kütle bu hissi açıklamaz.', 'k', 1],
      ['Hangisi duvardan geçen ısıyı azaltır?', 'Duvarı kalınlaştırmak', 'Pencereyi büyütmek', 'Oda sıcaklığını yükseltmek', 'Duvarı metalden yapmak', 'Kalınlık artınca iletim hızı azalır.', 'Alan artarsa kayıp artar, cam da iyi yalıtkan değildir.~Sıcaklık farkı büyür, kayıp artar.~Metal ısıyı hızlı iletir.', 'k', 1],
      ['Çift camda iki cam arasındaki ince hava ya da gaz tabakası ne işe yarar?', 'Isı iletimini yavaşlatır', 'Odaya ısı üretip verir', 'Camların ışımasını hızlandırır', 'Dışarıdaki havayı ısıtır', 'Durgun gaz kötü bir iletkendir.', 'Tabaka ısı kaynağı değildir.~Işımayı artırmaz.~Amaç dışarıyı ısıtmamaktır.', 'k', 1],
      ['Aynı malzemeden dört duvar var. İç-dış sıcaklık farkı aynıysa hangisinden birim zamanda en çok ısı geçer?', 'Alan 12 m², kalınlık 10 cm', 'Alan 12 m², kalınlık 30 cm', 'Alan 6 m², kalınlık 10 cm', 'Alan 6 m², kalınlık 30 cm', 'Alanı en büyük, kalınlığı en küçük olan.', 'Kalınlık üç katı, geçiş azalır.~Alan yarısı, geçiş azalır.~Hem alan küçük hem duvar kalın.', 'r', 2],
      ['İki kat ince kazak çoğu zaman tek kalın kazaktan daha iyi korur. En iyi açıklama hangisidir?', 'Aralarında durgun hava tabakası kalır', 'İki kazak iki kat ısı üretir', 'İnce yün ısıyı daha hızlı iletir', 'İki kazak rüzgârı içeri çeker', 'Hapsolan hava iletimi yavaşlatır.', 'Kazak ısı üretmez, vücut üretir.~Hızlı iletseydi daha çok üşütürdü.~Rüzgârın girmesi yalıtımı bozar.', 'k', 2]
    ],
    ek: [
      ['Tencerenin tabanı metal, sapı plastiktir. Bu seçimin nedeni hangisidir?', 'Taban hızlı, sap yavaş iletsin diye', 'Taban yavaş, sap hızlı iletsin diye', 'İkisi de aynı hızda iletsin diye', 'Sap ışımayla ısıyı yansıtsın diye', 'Isının yemeğe hızlı, ele yavaş geçmesi istenir.', 'Yemek geç pişer, el yanardı.~Farklı malzeme seçilmesinin anlamı kalmazdı.~Sapın işi iletimi yavaşlatmaktır.', 'k'],
      ['Dört malzemeyle yapılan ölçüm (aynı alan, kalınlık ve sıcaklık farkı; örnek veri): ' + CIZ.tablo(['Malzeme', 'Geçen ısı (J/s)'], ['K', '800'], ['L', '4'], ['M', '30'], ['N', '16']) + 'Kamp buzluğunun çeperi için en uygun malzeme hangisidir?', 'L', 'K', 'M', 'N', 'Isı geçişi en yavaş olan malzeme aranır.', "K ısıyı en hızlı ileten malzeme, buz çabuk erir.~M, L'den yaklaşık yedi kat hızlı iletir.~N, L'den dört kat hızlı iletir.", 'y']
    ],
    acik: [[
      '<p>Bir ailenin evinde kışın ısı kaybı fazladır. Evde tek camlı büyük pencereler, ince tuğla duvar ve yalıtımsız çatı vardır.</p><p>a) Katılarda ısı iletim hızını etkileyen dört etmeni yazınız.</p><p>b) Ev için iki yalıtım önerisi yazıp her birini bir etmenle ilişkilendiriniz.</p><p>c) Yalıtımın aile bütçesine ve çevreye birer yararını yazınız.</p>',
      '<p>a) Maddenin <b>cinsi</b>, <b>kalınlığı</b>, <b>kesit alanı</b>, iki yüz arasındaki <b>sıcaklık farkı</b>.</p><p>b) <b>Çift cam:</b> araya kötü iletken gaz tabakası girer (cins). <b>Dış cepheye ya da çatıya yalıtım levhası:</b> kalınlık artar ve iletimi yavaş malzeme eklenir (kalınlık, cins).</p><p>c) Daha az yakıt harcanır, <b>fatura düşer</b>. Daha az karbondioksit salınır.</p>',
      [[4, 'Dört etmeni yazdım (her biri 1 puan)'], [4, 'İki öneriyi etmenle ilişkilendirdim (her biri 2 puan)'], [2, 'Bütçe ve çevre için birer yarar yazdım']]
    ]]
  });
}
