/* Kimya, 2. dönem: molekül polarlığından kaynama sıcaklığına. Biçim: 00-yardimci.js */

B2('kim', { kod: '9.2.5', konu: 'Molekül polarlığı', hafta: 19, ad: 'Camdaki yağ, camdaki su', merak: 'Yağmur ön camdaki yağ lekesini neden alıp götürmez?',
  gorev: 'Bir moleküle bakıp polar mı, apolar mı olduğunu gerekçesiyle söyle.',
  sahne: 'U: Cam temizlendi, yol göründü. Yağı su değil, molekülün yapısını bilmek çıkardı.',
  etiket: [['G', 'CO₂\'nin bağları polar, molekülü apolardır.', 'Molekül doğrusaldır, iki bağın etkisi birbirini götürür.'], ['G', 'Bulaşık deterjanı molekülünün bir ucu suyla, öbür ucu yağla etkileşir.', 'Yağın suyla birlikte uzaklaşmasını sağlayan budur.']],
  adim: [
    sohbet('R: yağmur yağıyor ama camdaki yağ izi duruyor', 'V: silecek de yaydı. artık iki kat bulanık', 'P: su polar, yağ apolar. birbirlerine karışmazlar', 'V: polar dediğin ne', 'P: molekülün bir ucu biraz eksi, öbür ucu biraz artı'),
    kart('Bağdan moleküle', '<p>İki atomun <b>elektronegatifliği</b> farklıysa bağ polardır: ortak elektronlar bir yana kayar.</p><p>Molekülün polarlığı ayrı bir sorudur. Bağların etkileri birbirini götürüyorsa molekül <b>apolar</b>, götürmüyorsa <b>polar</b> olur.</p><p>Polar molekülün iki kutbu vardır. Buna <b>dipol</b> denir.</p>'),
    kart('İki ölçüt', '<p><b>İki atomlu molekül:</b> atomlar aynıysa apolar (O₂), farklıysa polar (HCl).</p><p><b>Çok atomlu molekül:</b> merkez atoma bak.</p><p>1. Üzerinde ortaklanmamış elektron çifti varsa çoğunlukla polar (H₂O, NH₃).<br>2. Çift yoksa ve çevresindeki atomların hepsi aynıysa apolar (CH₄, CO₂).<br>3. Çift yok ama çevredeki atomlar farklıysa polar (CH₃Cl).</p>'),
    tahmin('CO₂\'de C=O bağları polar. Molekül nasıldır?', 'Apolar', 'Polar', 'İyonik', 'Molekül O=C=O biçiminde düz durur. İki oksijen elektronları ters yönlere, eşit güçle çeker. Sonuç sıfırdır.'),
    ayir('Polar mı, apolar mı?', { 'Polar': ['H₂O', 'NH₃', 'HF', 'CH₃Cl'], 'Apolar': ['N₂', 'CO₂', 'CH₄', 'CCl₄'] }),
    kart('Su neden bükük?', '<p>Suda oksijenin üzerinde <b>2 ortaklanmamış çift</b> vardır. Bu çiftler bağları iter, molekül bükülür.</p><p>Bükük molekülde iki O–H bağının etkisi birbirini götürmez. Oksijen tarafı kısmen eksi (δ−), hidrojen tarafı kısmen artı (δ+) kalır.</p>'),
    esle('Gerekçesini bul', [['Cl₂ apolar', 'Atomlar aynı'], ['HCl polar', 'İki atom farklı'], ['NH₃ polar', 'Merkezde 1 çift var'], ['CCl₄ apolar', 'Çift yok, dört uç aynı']]),
    ozet('Polar bağ, polar molekül demek değildir.', 'Merkez atomda çift varsa: çoğunlukla polar.', 'Çift yok, uçlar aynı: apolar.')
  ],
  test: [
    ['Hangisi apolar bir moleküldür?', 'CH₄', 'NH₃', 'H₂O', 'HCl', 'Karbonda ortaklanmamış çift yok ve dört uçta da aynı atom var.', 'Azotun üzerinde bir ortaklanmamış çift var, molekül polardır.~Oksijenin üzerinde iki ortaklanmamış çift var, molekül polardır.~İki farklı atomdan oluşan molekül polardır.', 'k', 1],
    ['Hangi molekülde hem bağ hem molekül apolardır?', 'O₂', 'CO₂', 'CCl₄', 'HF', 'Aynı iki atom elektronları eşit çeker. Bağ da molekül de apolardır.', 'Molekül apolar ama C=O bağları polardır.~Molekül apolar ama C–Cl bağları polardır.~Bağ da molekül de polardır.', 'okk', 2],
    ['Bir molekülde merkez atomun üzerinde ortaklanmamış çift yok, çevresinde dört özdeş atom var. Bu molekül için ne söylenir?', 'Apolardır', 'Polardır', 'İyoniktir', 'Bağları kesinlikle apolardır', 'Özdeş dört bağın etkisi birbirini götürür.', 'Etkiler birbirini götürdüğü için kutup oluşmaz.~Elektron alışverişi yok, atomlar molekül oluşturmuş.~Bağlar polar olabilir. CCl₄ böyledir.', 'k', 1],
    ['CH₄ apolar, CH₃Cl polardır. Bu farkın nedeni nedir?', 'Çevredeki atomların aynı olmaması', 'Karbonda ortaklanmamış çift bulunması', 'CH₃Cl\'nin iyonik bağlı olması', 'CH₄\'ün daha az bağ içermesi', 'Bir uca klor gelince çekişler eşit olmaz ve etki sıfırlanmaz.', 'İki molekülde de karbonun dört değerlik elektronu bağdadır, çift yoktur.~Karbon, hidrojen ve klor ametaldir. Bağlar kovalenttir.~İki molekülde de dört bağ vardır.', 'yko', 2],
    ['Hangi ifade <u>yanlıştır</u>?', 'Polar bağ içeren her molekül polardır', 'Farklı iki atomlu moleküller polardır', 'NH₃ molekülünde azotun bir ortaklanmamış çifti vardır', 'Aynı iki atomdan oluşan molekül apolardır', 'CO₂ ve CCl₄ polar bağ içerir ama apolardır.', 'Bu ifade doğrudur, örneği HCl.~Bu ifade doğrudur, NH₃ bu yüzden polardır.~Bu ifade doğrudur, örneği O₂.', 'o', 2]
  ],
  ek: [
    ['Ön camdaki yağ lekesi suyla çıkmıyor, deterjanlı suyla çıkıyor. En uygun açıklama hangisidir?', 'Deterjan hem suyla hem yağla etkileşir', 'Deterjan yağ moleküllerini suya dönüştürür', 'Deterjan suyu apolar yapar', 'Su yalnız soğukken polardır', 'Deterjan molekülünün bir ucu suya, bir ucu yağa tutunur.', 'Yağ molekülleri suya dönüşmez, yalnız yüzeyden ayrılır.~Su molekülü değişmez, polar kalır.~Polarlık molekülün yapısından gelir, soğuklukla ilgisi yoktur.', 'y'],
    ['X molekülü iki atomludur ve apolardır. Y molekülünün merkez atomunda iki ortaklanmamış çift vardır, molekül büküktür. X ve Y hangisi olabilir?', 'X: N₂, Y: H₂O', 'X: HCl, Y: H₂O', 'X: N₂, Y: CO₂', 'X: H₂O, Y: N₂', 'N₂ aynı iki atomdan oluşur. H₂O\'da oksijenin iki ortaklanmamış çifti vardır.', 'HCl iki atomlu ama polardır.~CO₂\'de karbonun üzerinde çift yoktur, molekül düzdür.~İki tanımı ters yerleştirdin.', 'kko']
  ],
  acik: [
    ['<p>Bir öğrenci dört molekülü inceleyip şu tabloyu hazırlıyor.</p>' + CIZ.tablo(['Molekül', 'Merkez atomda çift', 'Çevredeki atomlar'], ['BF₃', '0', 'aynı'], ['H₂O', '2', 'aynı'], ['CH₃Cl', '0', 'farklı'], ['CCl₄', '0', 'aynı']) + '<p>a) Her molekülü polar ya da apolar olarak sınıflandırınız.</p><p>b) "Bağları polar olan molekül polardır." iddiasını tablodan bir örnekle çürütünüz.</p>',
      '<p>a) BF₃ <b>apolar</b>, H₂O <b>polar</b>, CH₃Cl <b>polar</b>, CCl₄ <b>apolar</b></p><p>b) CCl₄: C–Cl bağları polardır ama dört özdeş bağın etkisi birbirini götürür, molekül <b>apolardır</b>. (BF₃ de örnek olur.)</p>',
      [[4, 'Dört molekülü de doğru sınıflandırdım (her biri 1 puan)'], [3, 'Uygun bir örnek seçtim: CCl₄ ya da BF₃'], [3, 'Etkilerin birbirini götürdüğünü yazdım']]]
  ]
});

B2('kim', { kod: '9.2.6', konu: 'Bileşiklerin adlandırılması', hafta: 20, ad: 'Etiketi silinmiş kutular', merak: 'Demir oksit dersen usta neden "hangisi?" diye sorar?',
  gorev: 'Formülden ada, addan formüle hatasız geç.',
  sahne: 'U: Artık her kutunun üstünde adı yazıyor. Etiketsiz kutuyu açmayız.',
  etiket: [['G', 'N₂O bazı yarış motorlarında ek güç için kullanılır.', 'Adı diazot monoksittir, ısınınca parçalanıp oksijen verir.'], ['G', 'Yollara buzlanmaya karşı kalsiyum klorür de atılır.', 'Formülü CaCl₂.']],
  adim: [
    sohbet('V: depoda üç kutu var. etiketlerin yarısı silinmiş', 'R: birinde "demir ... klorür" yazıyor. ortası yok', 'U: Ortası olmadan işe yaramaz. O maddeden iki tane var.', 'P: demir +2 de olabilir +3 de. adı ikisini ayırıyor', 'V: yani bir sayı eksik diye kutu çöp', 'U: Bilmediğimiz kutuyu açmayız. Teslim ederiz.'),
    kart('Metal + ametal: tek yüklü metaller', '<p class="f">metalin adı + ametalin adı + -ür</p><p>NaCl: sodyum klorür. MgF₂: magnezyum florür. K₂S: potasyum sülfür. CaO: kalsiyum oksit. Li₃N: lityum nitrür.</p><p>Oksijen, kükürt ve azotta ad biraz değişir: O <b>oksit</b>, S <b>sülfür</b>, N <b>nitrür</b>.</p><p>İyonik bileşikte atom sayısı ada <b>yazılmaz</b>.</p>'),
    kart('Birden çok yük alan metaller', '<p>Fe, Cu, Sn, Pb, Cr, Mn, Co farklı yükler alabilir. Yük, parantez içinde Romen rakamıyla yazılır.</p><p>FeCl₂: demir(II) klorür. FeCl₃: demir(III) klorür.</p><p>Yükü ametalden bul. Fe₂O₃: üç O<sup>2−</sup> toplam −6 eder. İki demir +6\'yı paylaşır, her biri +3. Adı <b>demir(III) oksit</b>.</p>'),
    tahmin('Cu₂O\'nun adı hangisidir?', 'bakır(I) oksit', 'bakır(II) oksit', 'dibakır oksit', 'Bir oksijen −2 eder. İki bakır +2\'yi paylaşır: her biri +1. Romen rakamı atom sayısını değil, yükü gösterir.'),
    kart('Ametal + ametal: sayılar yazılır', '<p>1 mono, 2 di, 3 tri, 4 tetra, 5 penta, 6 heksa</p><p>CO: karbon monoksit. CO₂: karbon dioksit. N₂O₅: diazot pentaoksit. PCl₃: fosfor triklorür.</p><p>İlk element tek atomsa başına "mono" gelmez. İkinci elementte gelir.</p>'),
    ayir('Hangi kural?', { 'Yalnız iyon adları': ['MgO', 'NaF', 'CaCl₂'], 'Romen rakamı': ['FeO', 'CuCl₂', 'PbO₂'], 'Sayı ön eki': ['SO₃', 'N₂O₄', 'CCl₄'] }),
    esle('Adıyla eşleştir', [['Al₂O₃', 'alüminyum oksit'], ['SnCl₄', 'kalay(IV) klorür'], ['N₂O', 'diazot monoksit'], ['SF₆', 'kükürt heksaflorür']]),
    ozet('Önce sor: metal var mı?', 'Romen rakamı yüktür, atom sayısı değil.', 'Ön ekler yalnız ametal + ametal bileşiklerinde.')
  ],
  test: [
    ['MgCl₂ bileşiğinin adı nedir?', 'magnezyum klorür', 'magnezyum diklorür', 'magnezyum(II) klorür', 'monomagnezyum klorür', 'Magnezyum her zaman +2 olur. Ne ön ek ne Romen rakamı gerekir.', 'Ön ekler yalnız iki ametalin bileşiğinde kullanılır.~Magnezyumun tek yükü var, belirtmeye gerek yok.~İyonik bileşikte atom sayısı ada yazılmaz.', 'r', 1],
    ['FeCl₃ bileşiğinin adı nedir?', 'demir(III) klorür', 'demir triklorür', 'demir(I) klorür', 'demir klorür', 'Üç Cl⁻ toplam −3 eder, demir +3\'tür.', 'Demir metaldir. Metal bileşiklerinde ön ek kullanılmaz.~Romen rakamı demir atomunun sayısını değil, yükünü gösterir.~Demirin birden çok yükü var, hangisi olduğu yazılmalı.', 'r', 1],
    ['N₂O₄ bileşiğinin adı nedir?', 'diazot tetraoksit', 'azot(IV) oksit', 'azot oksit', 'tetraazot dioksit', 'İki azot: diazot. Dört oksijen: tetraoksit.', 'İki ametalin bileşiğinde ön ek kullanılır.~Atom sayıları yazılmazsa azotun öbür oksitleriyle karışır.~Ön ekleri ters yazdın.', 'rro', 1],
    ['Kalsiyum (Ca²⁺) ile azot (N³⁻) iyonlarının oluşturduğu bileşiğin formülü hangisidir?', 'Ca₃N₂', 'Ca₂N₃', 'CaN', 'Ca₃N', 'Üç Ca²⁺ +6, iki N³⁻ −6 eder. Toplam sıfırdır.', 'Bu durumda toplam yük +4 − 9 = −5 olur.~Yükler eşit değil, bire bir birleşemezler.~+6 ile −3 birbirini götürmez.', 'rki', 2],
    ['Hangi formül ve ad eşleştirmesi <u>yanlıştır</u>?', 'PbO₂ – kurşun(II) oksit', 'CuO – bakır(II) oksit', 'K₂O – potasyum oksit', 'CO – karbon monoksit', 'İki oksijen −4 eder, kurşun +4\'tür. Doğrusu kurşun(IV) oksit.', 'Doğru: bir oksijen −2, bakır +2.~Doğru: potasyum yalnız +1 olur.~Doğru: iki ametal, birer atom.', 'o', 2]
  ],
  ek: [
    { s: 'Pasın yapısında bulunan Fe₂O₃ bileşiğinde bir demir iyonunun yükü kaçtır? (Oksijen −2)', c: [['demirin yükü, artı', 3]], x: 'Üç oksijen −6 eder. İki demir +6\'yı paylaşır: 6 : 2 = 3. Bileşiğin adı demir(III) oksit.', y: [[2, 'Bu, demir atomunun sayısı. Yükü oksijenlerden hesapla.'], [6, 'Bu, iki demirin toplam yükü. Demir sayısına böl.']] },
    ['Depoda üç etiket var: "demir(II) klorür", "kükürt dioksit", "sodyum sülfür". Formüller sırasıyla hangisidir?', 'FeCl₂, SO₂, Na₂S', 'Fe₂Cl, SO₂, NaS', 'FeCl₂, S₂O, Na₂S', 'FeCl₂, SO₂, NaS₂', 'Demir +2: iki klor gerekir. Dioksit: iki oksijen. Sodyum +1, kükürt −2: iki sodyum gerekir.', 'Romen rakamı demirin sayısı değil, yüküdür.~"Di" ön eki oksijenin önünde, yani iki oksijen var.~Sodyum +1, kükürt −2. Yükler bu hâliyle sıfırlanmaz.', 'r']
  ],
  acik: [
    ['<p>Tablodaki boş yerleri düşününüz. (O: −2, Cl: −1, Al: +3)</p>' + CIZ.tablo(['Formül', 'Ad'], ['Al₂O₃', '?'], ['CuCl₂', '?'], ['P₂O₅', '?'], ['?', 'demir(II) oksit']) + '<p>a) Dört boşluğu doldurunuz.</p><p>b) CuCl₂ adlandırılırken Romen rakamı yazılıyor, Al₂O₃ adlandırılırken yazılmıyor. Nedenini açıklayınız.</p>',
      '<p>a) <b>alüminyum oksit</b>, <b>bakır(II) klorür</b>, <b>difosfor pentaoksit</b>, <b>FeO</b></p><p>b) Bakır +1 ve +2 yüklü olabilir, adın hangisi olduğunu göstermesi gerekir. Alüminyum bileşiklerinde yalnız <b>+3</b> yüklüdür, karışıklık olmaz.</p>',
      [[6, 'Dört boşluğu doğru doldurdum (her biri 1,5 puan)'], [2, 'Bakırın birden çok yükü olduğunu yazdım'], [2, 'Alüminyumun tek yükü olduğunu yazdım']]]
  ],
  uret: [
    ['formul', 'Yüklerden formül yazma', r => {
      const M = [['Na', 1], ['K', 1], ['Li', 1], ['Mg', 2], ['Ca', 2], ['Ba', 2], ['Al', 3]], A = [['Cl', 1], ['F', 1], ['O', 2], ['S', 2], ['N', 3]];
      const [m, p] = M[r(0, M.length - 1)], [a, n] = A[r(0, A.length - 1)];
      if (p === n) return null;
      const g = (x, y) => y ? g(y, x % y) : x, o = p * n / g(p, n), x = o / p, y = o / n;
      return { s: `${m}<sup>${p > 1 ? p : ''}+</sup> ve ${a}<sup>${n > 1 ? n : ''}−</sup> iyonlarının oluşturduğu bileşiğin formülünde kaç ${m}, kaç ${a} atomu vardır?`, c: [[m, x], [a, y]], coz: ['Artı ve eksi yüklerin toplamı sıfır olmalı.', `En küçük ortak yük: ${o}`, `${m} sayısı: ${o} : ${p} = ${x}`, `${a} sayısı: ${o} : ${n} = ${y}`], y: [[x === p ? y + x : p, 'Kendi yükünü kendi altına yazma. Yükler çapraz geçer.']] };
    }],
    ['romen', 'Metalin yükünü (Romen rakamını) bulma', r => {
      const L = [['Fe', 'Cl', 1, 1, 2, 2], ['Fe', 'Cl', 1, 1, 3, 3], ['Fe', 'O', 2, 1, 1, 2], ['Fe', 'O', 2, 2, 3, 3], ['Cu', 'O', 2, 2, 1, 1], ['Cu', 'O', 2, 1, 1, 2], ['Cu', 'Cl', 1, 1, 2, 2], ['Sn', 'Cl', 1, 1, 4, 4], ['Sn', 'O', 2, 1, 2, 4], ['Pb', 'O', 2, 1, 2, 4], ['Pb', 'Cl', 1, 1, 2, 2], ['Cr', 'O', 2, 2, 3, 3], ['Cr', 'Cl', 1, 1, 3, 3], ['Mn', 'O', 2, 1, 2, 4], ['Co', 'Cl', 1, 1, 2, 2], ['Cu', 'S', 2, 2, 1, 1], ['Fe', 'S', 2, 1, 1, 2]];
      const [m, a, q, x, y, z] = L[r(0, L.length - 1)], alt = n => n > 1 ? `<sub>${n}</sub>` : '';
      return { s: `${m}${alt(x)}${a}${alt(y)} bileşiği adlandırılırken parantez içine yazılacak sayı kaçtır? (${a}: −${q}. Sayıyı rakamla yaz.)`, c: [['metalin yükü', z]], coz: [`${y} tane ${a}: toplam −${q * y}`, `Metallerin toplam yükü: +${q * y}`, `${x} metal atomuna bölünür: ${q * y} : ${x} = ${z}`], y: [[q * y === z ? z + 1 : q * y, 'Toplam yükü metal atomu sayısına bölmeyi kontrol et.'], [x === z ? z + 2 : x, 'Bu metal atomu sayısı. İstenen, bir metal iyonunun yükü.']] };
    }]
  ]
});

B2('kim', { kod: '9.2.7', konu: 'Moleküller arası etkileşimler', hafta: 21, ad: 'Tavandaki geko', merak: 'Bir kertenkele yapıştırıcı kullanmadan camda nasıl yürür?',
  gorev: 'İki taneciğe bak, aralarındaki etkileşimin adını koy.',
  sahne: 'U: Bir tanesi zayıf olur. Milyonlarcası bir araya gelince kertenkeleyi tavanda tutar.',
  etiket: [['G', '2002\'de yayımlanan bir çalışma, gekonun tutunmasını van der Waals kuvvetleriyle açıkladı.', 'Autumn ve arkadaşları, PNAS, 2002. Nemin payı sonraki çalışmalarda da tartışıldı.'], ['G', 'DNA\'nın iki zincirini hidrojen bağları bir arada tutar.', 'Tek tek zayıf, çok sayıda olunca kararlıdırlar.']],
  adim: [
    sohbet('V: tavanda bir kertenkele var. düşmüyor', 'R: ayağında yapıştırıcı mı var', 'P: yok. ayağındaki çok ince kılların molekülleri duvarın molekülleriyle etkileşiyor', 'V: o kadar küçük bir şey hayvanı nasıl taşıyor', 'P: tek başına taşımaz. sayısı çok fazla'),
    kart('Bağ içeride, etkileşim dışarıda', '<p>Molekülün <b>içindeki</b> atomları kovalent bağ tutar. Güçlüdür.</p><p>Moleküllerin <b>birbirine</b> uyguladığı çekim moleküller arası etkileşimdir. Zayıftır.</p><p>Su kaynarken H–O bağları kopmaz. Moleküller birbirinden ayrılır, su yine H₂O kalır.</p>'),
    kart('Önce tanecikleri tanı', '<p><b>Polar – polar:</b> dipol-dipol (HCl – HCl)<br><b>Polar – apolar:</b> dipol-indüklenmiş dipol (H₂O – O₂)<br><b>İyon – polar:</b> iyon-dipol (Na⁺ – H₂O)<br><b>İyon – apolar:</b> iyon-indüklenmiş dipol (Na⁺ – N₂)<br><b>Apolar – apolar:</b> London (N₂ – N₂, He – He)</p><p>İndüklenmiş: komşusunun etkisiyle geçici olarak kutuplanmış.</p>'),
    tahmin('Helyum atomları birbirini çeker mi?', 'Evet, çok zayıf', 'Hayır, hiç', 'Evet, kovalent bağla', 'Elektronlar bir an bir yana yığılır, geçici kutup oluşur ve komşuyu etkiler. Buna London kuvveti denir. Bütün taneciklerde vardır.'),
    kart('Hidrojen bağı', '<p>H atomu <b>F, O ya da N</b>\'ye bağlıysa molekül çok belirgin kutuplanır. Bu H, komşu moleküldeki F, O ya da N\'nin ortaklanmamış çiftini çeker.</p><p>Dipol-dipol etkileşiminin güçlü bir türüdür. H₂O, NH₃ ve HF molekülleri kendi aralarında hidrojen bağı kurar.</p><p>Adında bağ geçse de kovalent bağdan çok daha zayıftır.</p>'),
    ayir('Kendi arasında hidrojen bağı kurar mı?', { 'Kurar': ['H₂O', 'NH₃', 'HF'], 'Kurmaz': ['CH₄', 'HCl', 'H₂S', 'CO₂'] }),
    esle('Etkileşimi adlandır', [['K⁺ – H₂O', 'İyon-dipol'], ['HCl – HCl', 'Dipol-dipol'], ['Ne – Ne', 'London'], ['H₂O – CO₂', 'Dipol-indüklenmiş dipol']]),
    ozet('Önce tanecik: iyon, polar, apolar.', 'H bağı için H, F–O–N\'den birine bağlı olmalı.', 'London her yerde vardır, apolarda tek başınadır.')
  ],
  test: [
    ['Tuzlu suda Na⁺ iyonu ile H₂O molekülü arasındaki etkileşim hangisidir?', 'iyon-dipol', 'dipol-dipol', 'London', 'iyonik bağ', 'Na⁺ bir iyon, su polar bir moleküldür.', 'Dipol-dipol için iki taraf da polar molekül olmalı.~London, apolar tanecikler arasında tek başına görülür.~İyonik bağ zıt yüklü iki iyon arasındadır. Su iyon değildir.', 'k', 1],
    ['Hangi maddenin molekülleri arasında yalnız London kuvveti vardır?', 'Cl₂', 'HF', 'NH₃', 'HCl', 'Cl₂ apolardır.', 'HF polar ve hidrojen bağı da kurar.~NH₃ polar ve hidrojen bağı da kurar.~HCl polardır, dipol-dipol etkileşimi de vardır.', 'k', 1],
    ['CH₄ molekülünde hidrojen bulunur ama CH₄ molekülleri arasında hidrojen bağı yoktur. Neden?', 'H, karbona bağlıdır', 'CH₄ bir iyonik bileşiktir', 'CH₄\'te yeterince H yoktur', 'CH₄ polar bir moleküldür', 'H\'nin F, O ya da N\'ye bağlı olması gerekir.', 'Karbon ve hidrojen ametaldir, bağlar kovalenttir.~Sayı ölçüt değildir. HF\'de tek H vardır ve hidrojen bağı kurar.~CH₄ apolardır.', 'kyk', 2],
    ['Su kaynarken hangi etkileşimler yenilir?', 'Moleküller arasındaki hidrojen bağları', 'Molekül içindeki O–H kovalent bağları', 'Hidrojen ile oksijen iyonları arasındaki bağlar', 'Oksijen atomlarının içindeki çekirdek kuvvetleri', 'Kaynama hâl değişimidir. Molekül bozulmaz.', 'Bu bağlar kopsaydı hidrojen ve oksijen oluşurdu.~Su moleküldür, iyonlardan oluşmaz.~Çekirdek hâl değişiminde etkilenmez.', 'k', 2],
    ['Hangi eşleştirme <u>yanlıştır</u>?', 'O₂ – O₂: dipol-dipol', 'HCl – HCl: dipol-dipol', 'H₂O – H₂O: hidrojen bağı', 'Cl⁻ – H₂O: iyon-dipol', 'O₂ apolardır, molekülleri arasında London kuvveti vardır.', 'Doğru: HCl polardır.~Doğru: H, oksijene bağlıdır.~Doğru: biri iyon, biri polar molekül.', 'o', 2]
  ],
  ek: [
    ['Balıklar suda çözünmüş oksijeni kullanır. H₂O ile O₂ arasındaki etkileşim hangisidir?', 'dipol-indüklenmiş dipol', 'dipol-dipol', 'hidrojen bağı', 'iyon-indüklenmiş dipol', 'Su polar, O₂ apolardır. Su, O₂\'yi geçici olarak kutuplar. Zayıf olduğu için O₂ suda az çözünür.', 'O₂ polar değildir.~Hidrojen bağı için iki tarafın da uygun olması gerekir. O₂ apolardır.~Burada iyon yoktur.', 'k'],
    ['X: apolar molekül, Y: polar molekül ve H atomu azota bağlı, Z: +1 yüklü iyon. Hangisi doğrudur?', 'Y – Y arasında hidrojen bağı vardır', 'X – X arasında hiçbir çekim kuvveti yoktur', 'Z – Y etkileşimi London\'dır', 'X – Y arasında iyonik bağ vardır', 'H\'nin azota bağlı olması hidrojen bağı için yeterli koşuldur.', 'Apolar moleküller arasında London kuvveti vardır.~İyon ile polar molekül arasında iyon-dipol etkileşimi vardır.~İkisi de moleküldür. Aralarında dipol-indüklenmiş dipol vardır.', 'k']
  ],
  acik: [
    ['<p>Aşağıdaki tanecik çiftleri veriliyor: <b>I.</b> Mg²⁺ – H₂O, <b>II.</b> CH₄ – CH₄, <b>III.</b> NH₃ – NH₃, <b>IV.</b> HCl – N₂</p><p>a) Her çiftteki en belirgin etkileşimin adını yazınız.</p><p>b) II ile III arasındaki farkı molekül yapısıyla açıklayınız.</p>',
      '<p>a) I: <b>iyon-dipol</b>, II: <b>London</b>, III: <b>hidrojen bağı</b>, IV: <b>dipol-indüklenmiş dipol</b></p><p>b) CH₄ <b>apolardır</b> ve H karbona bağlıdır, yalnız London kuvveti vardır. NH₃ <b>polardır</b> ve H, elektronegatifliği yüksek <b>azota</b> bağlıdır, bu yüzden hidrojen bağı kurar.</p>',
      [[6, 'Dört etkileşimi doğru yazdım (her biri 1,5 puan)'], [2, 'CH₄\'ün apolar olduğunu yazdım'], [2, 'NH₃\'te H\'nin azota bağlı olduğunu yazdım']]]
  ]
});

B2('kim', { kod: '9.2.8', konu: 'Amorf ve kristal katılar', hafta: 23, ad: 'Cam ile tuz arasındaki fark', merak: 'Tuz da cam da saydam ve kırılgan. Neden biri kristal, öbürü değil?',
  gorev: 'Bir katının sertliğine, erimesine ve iletkenliğine bakıp türünü bul.',
  sahne: 'U: Taş cama geldi, kristale değil. Camı değiştiririz, dersini de cebimize koyarız.',
  etiket: [['R', 'Eski pencere camları alttan kalındır, çünkü cam yavaşça akar.', 'Yaygın bir söylenti. Fark, eski üretim yöntemlerinden gelir.'], ['G', 'Elmas da grafit de yalnız karbon atomlarından oluşur.', 'Farkı atomların dizilişi yaratır.']],
  adim: [
    sohbet('R: ön cama taş sıçradı. küçük bir çatlak var', 'V: cam kristal değil mi zaten. kristal bardak diyorlar', 'P: değil. camın tanecikleri düzensiz dizilir. amorf', 'U: Kristal bardak da camdır. Adı seni kandırmasın.'),
    kart('Düzen var mı?', '<p><b>Kristal katı:</b> tanecikler düzenli ve tekrar eden biçimde dizilir. Belirli bir erime noktası vardır. Tuz, buz, elmas, demir.</p><p><b>Amorf katı:</b> dizilişte uzun süren düzen yoktur. Belirli bir erime noktası yoktur, ısındıkça <b>yumuşar</b>. Cam, plastik, lastik.</p>'),
    kart('Dört kristal türü', '<p><b>İyonik</b> (NaCl): sert ve kırılgan. Katıyken iletmez, eriyince iletir.<br><b>Moleküler</b> (buz, kuru buz, iyot): yumuşak, düşük erime noktası, iletmez.<br><b>Kovalent</b> (elmas, kuvars): çok sert, çok yüksek erime noktası. Çoğu iletmez.<br><b>Metalik</b> (demir, bakır): işlenebilir, katıyken de iletir.</p>'),
    tahmin('Cam ustası camı neden üfleyerek biçimlendirebilir?', 'Isındıkça yavaşça yumuşadığı için', 'Bir anda sıvıya döndüğü için', 'Metal gibi dövülebildiği için', 'Amorf katının belirli bir erime noktası yoktur. Geniş bir sıcaklık aralığında hamur gibi kalır. Buz ise 0 °C\'de doğrudan erir.'),
    ayir('Kristal mi, amorf mu?', { 'Kristal': ['Sofra tuzu', 'Kar tanesi', 'Elmas', 'Çelik kaşık'], 'Amorf': ['Pencere camı', 'Araba lastiği', 'Plastik şişe'] }),
    kart('Aynı karbon, farklı sonuç', '<p><b>Elmasta</b> her karbon dört karbona kovalent bağla bağlıdır. Her yönde sağlam bir ağ oluşur.</p><p><b>Grafitte</b> karbonlar tabakalar hâlindedir. Tabakaların arasında zayıf London kuvvetleri vardır, tabakalar kayar. Kalem ucu bu yüzden iz bırakır. Grafit elektriği iletir.</p>'),
    esle('Taneciği bir arada tutan ne?', [['NaCl', 'Zıt yüklü iyonların çekimi'], ['Buz', 'Hidrojen bağları'], ['Elmas', 'Kovalent bağ ağı'], ['Bakır', 'Metalik bağ']]),
    ozet('Kristal: düzenli, belirli erime noktası.', 'Amorf: düzensiz, ısındıkça yumuşar.', 'Etkileşim güçlüyse katı sert, erime noktası yüksek.')
  ],
  test: [
    ['Hangisi amorf bir katıdır?', 'Cam', 'Kuvars', 'Buz', 'Bakır', 'Camın taneciklerinde uzun aralıklı bir düzen yoktur.', 'Kuvars kovalent kristaldir.~Buz moleküler kristaldir.~Bakır metalik kristaldir.', 'k', 1],
    ['Amorf katıları kristal katılardan ayıran özellik hangisidir?', 'Belirli erime noktalarının olmaması', 'Oda sıcaklığında yavaşça akmaları', 'Her zaman saydam ve sert olmaları', 'Yapılarında metal atomu içermeleri', 'Düzensiz yapı ısındıkça kademeli olarak yumuşar.', 'Oda sıcaklığında katıdırlar, akmazlar.~Lastik amorftur ama saydam da sert de değildir.~Cam ve plastiği amorf yapan içindeki element değil, dizilişidir.', 'k', 1],
    ['Bir katı katıyken elektriği iletmiyor, eritilince iletiyor. Sert ve kırılgan. Hangi tür kristaldir?', 'İyonik', 'Metalik', 'Moleküler', 'Kovalent', 'Eriyince iyonlar serbest kalır.', 'Metaller katıyken de iletir.~Moleküler kristaller eriyince de iletmez.~Kovalent kristaller eriyince iyon vermez.', 'k', 1],
    ['Kuru buz (katı CO₂) neden düşük sıcaklıkta bile kolayca gaza dönüşür?', 'Molekülleri arasındaki çekim zayıftır', 'C=O kovalent bağları kolayca kopar', 'Yapısında kolayca ayrılan serbest elektronlar vardır', 'İyonları arasındaki çekim zayıftır', 'CO₂ apolardır, molekülleri London kuvveti tutar.', 'C=O bağları kopmaz, gaz da CO₂\'dir.~Serbest elektron metallerde bulunur.~CO₂ molekül yapılıdır, iyonu yoktur.', 'k', 2],
    ['Elmas çok sert, grafit yumuşaktır. İkisi de karbondur. Fark neden kaynaklanır?', 'Atomların dizilişinden', 'Atom numaralarından', 'Grafitin iyonik olmasından', 'Elmasın metal olmasından', 'Elmasta her yönde ağ, grafitte kayabilen tabakalar vardır.', 'İkisi de karbon, atom numaraları aynıdır.~Grafitte iyon yoktur, tek tür ametal atomu vardır.~Karbon ametaldir.', 'k', 2]
  ],
  ek: [
    ['Kışın yola dökülen tuzun taneleri çekiçle vurulunca dağılıyor, demir çivi ise eğiliyor. En uygun açıklama hangisidir?', 'Tuzda aynı yüklü iyonlar yan yana gelip itişir', 'Tuz amorf olduğu için vurulunca düzensiz dağılır', 'Demirdeki bağlar tuzdakinden zayıf olduğu için eğilir', 'Tuzun molekülleri arasında London kuvveti vardır', 'Tabakalar kayınca benzer yükler yan yana gelir. Metalde serbest elektronlar yapıyı bir arada tutar.', 'Tuz kristaldir, tanecikleri düzenlidir.~Eğilmenin nedeni zayıflık değil, tabakaların kopmadan kayabilmesidir.~Tuz moleküllerden değil, iyonlardan oluşur.', 'k'],
    ['Bir öğrenci dört katının ölçümlerini inceliyor (örnek veri).' + CIZ.tablo(['Katı', 'Erime', 'Katıyken iletkenlik', 'Sıvıyken iletkenlik'], ['K', '801 °C', 'yok', 'var'], ['L', '114 °C', 'yok', 'yok'], ['M', '1538 °C', 'var', 'var'], ['N', '600-900 °C arası yumuşuyor', 'yok', '–']) + 'Hangisi doğrudur?', 'N amorf bir katıdır', 'K metalik kristaldir', 'L iyonik kristaldir', 'M moleküler kristaldir', 'Belirli bir erime noktası yok, bir aralıkta yumuşuyor.', 'K yalnız sıvıyken iletiyor. İyoniktir.~L sıvıyken de iletmiyor ve düşük sıcaklıkta eriyor. Molekülerdir.~M katıyken de iletiyor. Metaliktir.', 'y']
  ],
  acik: [
    ['<p>Üç kristal katı inceleniyor.</p>' + CIZ.tablo(['Katı', 'Sertlik', 'Erime noktası', 'Katıyken iletkenlik'], ['A', 'çok sert', 'çok yüksek', 'yok'], ['B', 'yumuşak', '0 °C', 'yok'], ['C', 'işlenebilir', '1085 °C', 'var']) + '<p>a) Bu katılar elmas, buz ve bakırdır. Harfleri eşleştiriniz.</p><p>b) A ile B arasındaki erime noktası farkını etkileşimlerle açıklayınız.</p><p>c) Camı bu tabloya eklerken erime noktası sütununa neden tek bir sayı yazılamaz?</p>',
      '<p>a) A: <b>elmas</b>, B: <b>buz</b>, C: <b>bakır</b></p><p>b) Elmas eritilirken güçlü <b>kovalent bağların</b> kopması gerekir. Buzda yalnız moleküller arasındaki <b>hidrojen bağları</b> yenilir, bunlar çok daha zayıftır.</p><p>c) Cam <b>amorftur</b>. Belirli bir erime noktası yoktur, bir sıcaklık aralığında yumuşar.</p>',
      [[3, 'Üç eşleştirmeyi doğru yaptım'], [2, 'Elmasta kovalent bağları yazdım'], [2, 'Buzda moleküller arası çekimi yazdım'], [3, 'Camın amorf olduğunu ve yumuşadığını yazdım']]]
  ]
});

B2('kim', { kod: '9.2.9', konu: 'Buhar basıncı', hafta: 24, ad: 'Buğulanan camlar', merak: 'Kolonya elinde saniyeler içinde kurur, su neden bekler?',
  gorev: 'Buhar basıncını neyin değiştirdiğini, tek değişkenli bir deneyle göster.',
  sahne: 'U: Camı aralayın, buğu gider. Bidonların kapağı kapalı kalacak, o başka mesele.',
  etiket: [['G', 'Kapalı kaptaki sıvının miktarı, denge buhar basıncını değiştirmez.', 'Kapta sıvı kaldığı sürece geçerlidir.'], ['G', '25 °C\'de asetonun buhar basıncı suyunkinin yaklaşık on katıdır.', 'Yaklaşık 30 kPa ve 3 kPa.']],
  adim: [
    sohbet('R: camlar içeriden buğulandı', 'V: dört kişi nefes alıyoruz. ıslak montlar da var', 'P: montlardaki su buharlaşıp soğuk cama yoğuşuyor', 'V: kolonya döktüm, hemen kurudu. montum iki saattir ıslak', 'P: işte konu o. her sıvı aynı kolaylıkla buharlaşmaz'),
    kart('Buhar basıncı', '<p>Kapalı kapta sıvının yüzeyinden kaçan tanecikler buhar oluşturur. Bir kısmı geri döner.</p><p>Buharlaşma ve yoğuşma hızları <b>eşitlenince</b> denge kurulur. Buharın bu andaki basıncı <b>denge buhar basıncıdır</b>.</p><p>Buhar basıncı yüksek sıvılara <b>uçucu</b> denir.</p>'),
    kart('Neye bağlı?', '<p><b>Sıcaklık:</b> artarsa buhar basıncı artar. Daha çok tanecik kaçacak enerjiye ulaşır.</p><p><b>Sıvının türü:</b> moleküller arası çekim zayıfsa buhar basıncı yüksektir.</p><p><b>Bağlı değil:</b> sıvının miktarı, yüzey alanı, kabın biçimi.</p><p>Yüzey alanı <b>buharlaşma hızını</b> artırır, denge basıncını değil.</p>'),
    tahmin('Aynı sıcaklıkta 100 mL ve 500 mL su iki kapalı kapta. Denge buhar basınçları?', 'Eşit', '500 mL\'de büyük', '100 mL\'de büyük', 'Denge basıncını sıcaklık ve sıvının türü belirler. Çok su, daha yüksek basınç demek değildir.'),
    sirala('25 °C\'de buhar basıncı: küçükten büyüğe', ['Su (yaklaşık 3 kPa)', 'Etanol (yaklaşık 8 kPa)', 'Aseton (yaklaşık 30 kPa)']),
    kart('Hipotezi kur, değişkenleri ayır', '<p>Hipotez: "Sıcaklık artarsa suyun buhar basıncı artar."</p><p><b>Bağımsız:</b> sıcaklık<br><b>Bağımlı:</b> buhar basıncı<br><b>Kontrol:</b> sıvının türü, kap, ölçme aracı</p><p>Aseton ve etanol yanıcıdır. Bu deney okulda, öğretmenle ve ateşten uzakta yapılır.</p>'),
    ayir('Denge buhar basıncını değiştirir mi?', { 'Değiştirir': ['Sıcaklığı artırmak', 'Su yerine etanol koymak'], 'Değiştirmez': ['Sıvı miktarını artırmak', 'Daha geniş kap seçmek', 'Kabın biçimini değiştirmek'] }),
    ozet('Sıcaklık artar, buhar basıncı artar.', 'Zayıf çekim: uçucu sıvı, yüksek basınç.', 'Yüzey ve miktar hız işidir, denge basıncı işi değil.')
  ],
  test: [
    ['Bir sıvının denge buhar basıncını hangisi artırır?', 'Sıcaklığını artırmak', 'Miktarını iki katına çıkarmak', 'Daha geniş bir kaba koymak', 'Sıvıyı soğutmak', 'Yüksek sıcaklıkta daha çok tanecik sıvıdan ayrılabilir.', 'Miktar denge basıncını etkilemez.~Yüzey yalnız buharlaşma hızını etkiler.~Soğutmak buhar basıncını düşürür.', 'kkr', 1],
    ['Aynı sıcaklıkta X\'in buhar basıncı Y\'ninkinden büyüktür. Ne söylenebilir?', 'X\'te moleküller arası çekim zayıftır', 'X\'in kaptaki miktarı Y\'den daha çoktur', 'Y, X\'ten daha uçucu bir sıvıdır', 'X\'in kabının ağzı daha geniştir', 'Zayıf çekim, taneciklerin daha kolay kaçması demektir.', 'Miktar buhar basıncını etkilemez.~Uçucu olan, buhar basıncı yüksek olandır.~Kabın genişliği denge basıncını değiştirmez.', 'kok', 1],
    ['"Sıvının türü buhar basıncını etkiler" hipotezi sınanacak. Hangi değişken sabit tutulmalıdır?', 'Sıcaklık', 'Sıvının türü', 'Ölçülen buhar basıncı', 'Hiçbiri', 'Sıcaklık da değişirse farkın hangisinden geldiği bilinmez.', 'Bu bağımsız değişken, onu sen değiştirirsin.~Bu bağımlı değişken, onu ölçersin.~Kontrol değişkeni olmadan sonuç yorumlanamaz.', 'r', 1],
    ['Kapalı bir kapta denge kurulduğunda ne olur?', 'Buharlaşma ve yoğuşma eşit hızda sürer', 'Buharlaşma da yoğuşma da tamamen durur', 'Kaptaki sıvının tamamı buharlaşıp biter', 'Yoğuşma buharlaşmadan hızlı olur', 'Olaylar durmaz, birbirini dengeler.', 'Denge hareketlidir. Tanecikler kaçmayı sürdürür.~Denge için kapta sıvı kalmış olmalıdır.~Böyle olsaydı buhar miktarı azalırdı.', 'k', 2],
    ['Aynı miktar su, aynı odada bir tabağa ve bir bardağa konuyor. Tabaktaki daha önce bitiyor. Neden?', 'Yüzeyi geniş olduğu için hızlı buharlaşır', 'Tabaktaki suyun buhar basıncı daha büyüktür', 'Bardaktaki suyun molekülleri daha ağırdır', 'Tabaktaki suda hidrojen bağı yoktur', 'Yüzey, buharlaşma hızını artırır. Aynı sıcaklıktaki suyun buhar basıncı ise aynıdır.', 'İkisi de aynı sıcaklıkta su, buhar basınçları eşittir.~İki kapta da aynı madde vardır.~Hidrojen bağı iki kapta da vardır.', 'k', 2]
  ],
  ek: [
    ['Yazın güneşte kalan yakıt bidonu şişiyor. En uygun açıklama hangisidir?', 'Sıcaklıkla yakıtın buhar basıncı arttı', 'Kapalı bidondaki yakıtın miktarı arttı', 'Bidonun yüzeyi yakıtı hızlandırdı', 'Yakıtta yeni bir madde oluştu', 'Kapalı kapta ısınan sıvının buharı daha çok basınç yapar. Bu yüzden yakıt güneşte bırakılmaz.', 'Kapalı kapta madde miktarı değişmez.~Yüzey denge basıncını değiştirmez.~Olay fizikseldir, hâl değişimidir.', 'y'],
    ['Bir sıvının farklı sıcaklıklardaki buhar basıncı ölçülüyor (örnek veri).' + CIZ.tablo(['Deney', 'Sıvı', 'Sıcaklık', 'Hacim'], ['1', 'su', '20 °C', '100 mL'], ['2', 'su', '40 °C', '100 mL'], ['3', 'etanol', '20 °C', '100 mL'], ['4', 'su', '20 °C', '300 mL']) + 'Sıvı türünün etkisini görmek için hangi iki deney karşılaştırılır?', '1 ve 3', '1 ve 2', '1 ve 4', '2 ve 3', 'Yalnız tür değişiyor, sıcaklık ve hacim aynı kalıyor.', 'Burada değişen sıcaklıktır.~Burada değişen hacimdir.~Burada hem tür hem sıcaklık değişiyor.', 'rrr']
  ],
  acik: [
    ['<p>25 °C\'de üç sıvının yaklaşık buhar basınçları grafikte verilmiştir.</p>' + CIZ.sutun([['Su', 3], ['Etanol', 8], ['Aseton', 30]], 'kPa', '25 derecede su 3, etanol 8, aseton 30 kilopaskal') + '<p>a) En uçucu sıvı hangisidir?</p><p>b) Su ile asetonun farkını moleküller arası etkileşimlerle açıklayınız.</p><p>c) Suyun buhar basıncının sıcaklıkla değişimini araştıran bir deneyin bağımsız, bağımlı ve bir kontrol değişkenini yazınız.</p>',
      '<p>a) <b>Aseton</b>: buhar basıncı en yüksek.</p><p>b) Su molekülleri arasında güçlü <b>hidrojen bağları</b> vardır, tanecikler zor ayrılır. Aseton moleküllerinde H, F–O–N\'ye bağlı değildir. Kendi aralarında hidrojen bağı kurmazlar, çekim <b>daha zayıftır</b>.</p><p>c) Bağımsız: <b>sıcaklık</b>. Bağımlı: <b>buhar basıncı</b>. Kontrol: <b>sıvının türü</b> (ya da kap, ölçme aracı).</p>',
      [[2, 'Asetonu yazdım'], [2, 'Sudaki hidrojen bağlarını yazdım'], [2, 'Asetondaki çekimin daha zayıf olduğunu yazdım'], [4, 'Üç değişkeni doğru ayırdım']]]
  ]
});

B2('kim', { kod: '9.2.10', konu: 'Kaynama sıcaklığı', hafta: 26, ad: 'Dağda demlenmeyen çay', merak: 'Zirvede su fokurduyor ama makarna pişmiyor. Neden?',
  gorev: 'Bir sıvının kaç derecede kaynayacağını etkileyen iki şeyi verilerle göster.',
  sahne: 'U: Sıcak motorda radyatör kapağı açılmaz. Bugünkü dersin yarısı bu cümle.',
  etiket: [['G', 'Yaklaşık 2000 metrede su 93 °C dolayında kaynar.', 'Yaklaşık değer. Hava durumuna göre biraz değişir.'], ['G', 'Sıcak motorun radyatör kapağını açmak ağır yanığa yol açabilir.', 'Basınç birden düşer, soğutma suyu fışkırarak kaynar.']],
  adim: [
    sohbet('V: su kaynıyor ama makarna hâlâ sert', 'R: ocağı açalım, daha çok kaynasın', 'P: işe yaramaz. burada su 93 derecede kaynıyor. ateşi açsan da orada kalır', 'V: 100 değil miydi', 'P: deniz kıyısında. burada hava basıncı düşük'),
    kart('Kaynama anı', '<p class="f">buhar basıncı = dış basınç</p><p>Isıttıkça sıvının buhar basıncı artar. Dış basınca <b>eşitlendiği</b> anda sıvının her yerinde kabarcık oluşur. Bu sıcaklık kaynama sıcaklığıdır.</p><p>Buharlaşma her sıcaklıkta ve yalnız yüzeyde olur. Kaynama belirli sıcaklıkta ve sıvının her yerinde olur.</p>'),
    kart('Birinci etken: dış basınç', '<p>Yükseldikçe hava basıncı azalır. Buhar basıncı ona daha erken yetişir, sıvı <b>daha düşük</b> sıcaklıkta kaynar.</p><p>Düdüklü tencerede ve araba radyatöründe basınç yüksektir. Su 100 °C\'nin <b>üstünde</b> kaynar.</p>'),
    tahmin('Kaynayan suyun altını sonuna kadar açtın. Suyun sıcaklığı ne olur?', 'Değişmez', 'Artar', 'Azalır', 'Saf sıvı kaynarken sıcaklığı sabittir. Fazla ısı yalnız daha hızlı buharlaştırır.'),
    kart('İkinci etken: moleküller arası çekim', '<p>Çekim güçlüyse molekülleri ayırmak için daha yüksek sıcaklık gerekir. Aynı dış basınçta:</p><p>H₂O 100 °C · HF yaklaşık 20 °C · NH₃ −33 °C<br>H₂S −60 °C · HCl −85 °C</p><p>İlk üçü <b>hidrojen bağı</b> kurar. HF\'nin tek bağı daha güçlüdür ama su, molekül başına <b>daha çok</b> hidrojen bağı kurar.</p>'),
    sirala('Kaynama sıcaklığı: düşükten yükseğe (1 atm)', ['HCl', 'NH₃', 'HF', 'H₂O']),
    ayir('Su kaç derecede kaynar?', { '100 °C\'den düşük': ['Dağ kampında', 'Havası boşaltılan kapta'], '100 °C\'den yüksek': ['Düdüklü tencerede', 'Kapağı kapalı sıcak radyatörde'] }),
    ozet('Kaynama: buhar basıncı dış basınca eşit.', 'Dış basınç düşer, kaynama sıcaklığı düşer.', 'Güçlü çekim, yüksek kaynama sıcaklığı.')
  ],
  test: [
    ['Bir sıvı ne zaman kaynar?', 'Buhar basıncı dış basınca eşit olunca', 'Sıcaklığı tam 100 °C\'ye ulaşınca', 'Yüzeyindeki tanecikler ayrılmaya başlayınca', 'Molekülleri atomlarına ayrılınca', 'Kaynama koşulu iki basıncın eşitlenmesidir.', '100 °C yalnız su için, 1 atm basınçta geçerlidir.~Buharlaşma her sıcaklıkta olur, kaynama değildir.~Moleküller bozulmaz, birbirinden uzaklaşır.', 'k', 1],
    ['Dağın tepesinde su neden 100 °C\'nin altında kaynar?', 'Hava basıncı daha düşüktür', 'Hava sıcaklığı daha düşüktür', 'Suyun yapısı orada değişir', 'Ocağın alevi daha zayıftır', 'Dış basınç küçülünce buhar basıncı ona daha düşük sıcaklıkta yetişir.', 'Havanın soğukluğu kaynama sıcaklığını belirlemez.~Su her yükseklikte H₂O\'dur.~Alev kaynamaya kadar geçen süreyi etkiler.', 'k', 1],
    ['H₂S ile H₂O benzer yapıdadır ama su çok daha yüksek sıcaklıkta kaynar. Neden?', 'Su molekülleri hidrojen bağı kurar', 'Su molekülü daha ağırdır', 'H₂S iyonik bir bileşiktir', 'Suyun buhar basıncı daha yüksektir', 'H oksijene bağlı olduğu için güçlü hidrojen bağları oluşur.', 'H₂S molekülü sudan ağırdır, yine de düşük sıcaklıkta kaynar.~H₂S de moleküler bir maddedir.~Tersi: aynı sıcaklıkta H₂S\'nin buhar basıncı yüksektir.', 'yko', 2],
    ['Düdüklü tencerede yemek neden daha çabuk pişer?', 'Su daha yüksek sıcaklıkta kaynar', 'Su daha düşük sıcaklıkta kaynar', 'Kapak kapalı olduğu için su buharlaşmaz', 'Yemek pişerken suyun miktarı artar', 'İçerideki basınç yüksektir, su 100 °C\'nin üstüne çıkabilir.', 'Bu, basıncın düşük olduğu dağ için doğrudur.~Buharlaşır. Basıncı artıran da o buhardır.~Kapalı kapta su miktarı artmaz.', 'okk', 1],
    ['Aynı ortamda K sıvısı 35 °C\'de, L sıvısı 78 °C\'de kaynıyor. 25 °C\'de hangisi doğrudur?', 'K\'nin buhar basıncı daha büyüktür', 'L\'nin buhar basıncı daha büyüktür', 'İkisinin buhar basıncı eşittir', 'K\'de moleküller arası çekim daha güçlüdür', 'Düşük sıcaklıkta kaynayan sıvı, dış basınca daha erken yetişir. Yani daha uçucudur.', 'Yüksek sıcaklıkta kaynayan sıvının buhar basıncı düşüktür.~Eşit olsaydı aynı sıcaklıkta kaynarlardı.~K kolay kaynıyor, çekimi daha zayıftır.', 'k', 2]
  ],
  ek: [
    ['Motor ısındı, su göstergesi kırmızıda. Radyatör kapağı neden hemen açılmaz?', 'Basınç birden düşer, su kaynayıp fışkırır', 'Basınç birden artar ve su donmaya başlar', 'Su havayla tepkimeye girip yanmaya başlar', 'Kapak açılınca suyun kaynama sıcaklığı yükselir', 'Kapalıyken su 100 °C\'nin üstünde sıvı kalabilir. Basınç düşünce kaynama sıcaklığı da düşer. Motorun soğuması beklenir.', 'Kapak açılınca basınç artmaz, düşer.~Su yanmaz. Tehlike sıcak su ve buhardır.~Basınç düşünce kaynama sıcaklığı yükselmez, düşer.', 'r'],
    ['Suyun kaynama sıcaklığı farklı yüksekliklerde ölçülüyor.' + CIZ.tablo(['Yükseklik', 'Kaynama sıcaklığı (yaklaşık)'], ['0 m', '100 °C'], ['1000 m', '97 °C'], ['2000 m', '93 °C'], ['3000 m', '90 °C']) + 'Su 95 °C dolayında kaynıyorsa bulunulan yer hangisi olabilir?', '1500 m\'lik bir yayla', 'Deniz kıyısı', '3500 m\'lik bir zirve', '500 m\'deki bir ova', '95 °C, 1000 m ile 2000 m değerlerinin arasındadır.', 'Deniz kıyısında yaklaşık 100 °C\'de kaynar.~3000 m\'nin üstünde 90 °C\'den de düşüktür.~0 ile 1000 m arasında 97 °C\'nin üstündedir.', 'y']
  ],
  acik: [
    ['<p>1 atm basınçta dört maddenin yaklaşık kaynama sıcaklıkları:</p>' + CIZ.tablo(['Madde', 'Kaynama sıcaklığı'], ['H₂O', '100 °C'], ['HF', '20 °C'], ['H₂S', '−60 °C'], ['HCl', '−85 °C']) + '<p>a) Verilere bakarak hidrojen bağının kaynama sıcaklığına etkisi hakkında bir iddia yazınız ve iki kanıt gösteriniz.</p><p>b) F, O\'dan daha elektronegatif olduğu hâlde H₂O neden HF\'den yüksek sıcaklıkta kaynar?</p><p>c) Bu ölçümler 2000 m yükseklikte yapılsaydı suyun değeri nasıl değişirdi? Nedenini yazınız.</p>',
      '<p>a) İddia: Hidrojen bağı kaynama sıcaklığını <b>yükseltir</b>. Kanıt: H₂O (100 °C), H₂S\'den (−60 °C); HF (20 °C), HCl\'den (−85 °C) çok daha yüksekte kaynar.</p><p>b) Su, molekül başına <b>daha çok sayıda</b> hidrojen bağı kurar.</p><p>c) <b>Düşerdi</b> (yaklaşık 93 °C). Yükseklerde dış basınç azdır, buhar basıncı ona daha düşük sıcaklıkta eşitlenir.</p>',
      [[2, 'Açık bir iddia yazdım'], [3, 'İki kanıtı sayılarla gösterdim'], [2, 'Hidrojen bağı sayısını yazdım'], [3, 'Düşeceğini ve nedenini yazdım']]]
  ]
});
