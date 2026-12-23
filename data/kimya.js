ders('kim', 'Kimya', '#c05f00', 'Atomlar, bağlar, periyodik tablo');

B('kim', 1, 'Garajdaki kimya laboratuvarı', 'Bugün evden çıkmadan kaç kimyasal kullandın?', [
  sohbet('V: ben kimyasal kullanmam, doğalım', 'P: su kimyasal. tuz kimyasal. sen kimyasalsın', 'V: ...metal grubu ismi: "Sen Kimyasalsın"'),
  kart('Kimya nedir?', '<p>Maddenin <b>yapısını, özelliklerini, değişimini</b> ve bu sırada olan enerji alışverişini inceler.</p><p>Garajda: motor yağı, pas, akü, boya, lastik, temizleyici. Hepsi kimya.</p>'),
  kart('Alt disiplinler', '<p><b>Organik:</b> karbon bileşikleri (ilaç, plastik)<br><b>Anorganik:</b> metaller, mineraller, tuzlar<br><b>Analitik:</b> içinde ne var, ne kadar?<br><b>Fizikokimya:</b> enerji, hız<br><b>Biyokimya:</b> canlıdaki tepkimeler</p><p>Ayrıca polimer kimyası, endüstriyel kimya…</p>'),
  esle('Hangi alt disiplin?', [['Kandaki şeker miktarını ölçmek', 'Analitik kimya'], ['Lastik için kauçuk zinciri', 'Polimer kimyası'], ['Hücredeki enzim', 'Biyokimya'], ['Tepkimenin enerjisi', 'Fizikokimya']]),
  kart('Bizden iki efsane', '<p><b>Aziz Sancar:</b> Savur\'da doğdu. Hücrenin bozulan DNA\'yı nasıl onardığını çözdü, <b>2015 Nobel Kimya Ödülü</b>nü paylaştı.</p><p><b>Oktay Sinanoğlu:</b> Kuantum kimyası çalıştı, çok genç yaşta Yale\'de profesör oldu.</p>'),
  tahmin('"İçinde hiç kimyasal yok" yazan ürün doğru mu söylüyor?', 'Hayır', 'Evet', null, 'Su bile kimyasal maddedir. Bu bir reklam cümlesi, bilim cümlesi değil.'),
  ozet('Kimya: maddenin yapısı ve değişimi.', 'Analitik: ne var, ne kadar?', 'Aziz Sancar: DNA onarımı, 2015 Nobel.')
], [
  ['Bir içecekteki kafein miktarını belirlemek hangi alt disiplinin işidir?', 'Analitik kimya', 'Polimer kimyası', 'Biyokimya', 'Anorganik kimya', '"Ne kadar var?" sorusu analitik kimyanındır.'],
  ['Hangisi kimya biliminin konusu değildir?', 'Gezegenlerin yörüngesi', 'Demirin paslanması', 'İlaç üretimi', 'Sabunun kiri çıkarması', 'Yörünge fizik ve astronominin konusudur.'],
  ['Aziz Sancar Nobel\'i hangi çalışmayla aldı?', 'DNA onarımı', 'Atomun parçalanması', 'Periyodik tablo', 'Plastik üretimi', 'Hücrelerin hasarlı DNA\'yı onarma mekanizmasını açıkladı.'],
  ['Karbon temelli bileşikleri inceleyen alt disiplin hangisidir?', 'Organik kimya', 'Anorganik kimya', 'Fizikokimya', 'Analitik kimya', 'Organik kimya karbon bileşikleriyle ilgilenir.'],
  ['Hangisi doğrudur?', 'Doğal maddeler de kimyasaldır', 'Kimyasallar yalnız laboratuvarda bulunur', 'Her kimyasal zararlıdır', 'Su kimyasal değildir', 'Zararı belirleyen doğal olup olmaması değil, maddenin kendisi ve miktarıdır.']
]);

B('kim', 2, 'Çamaşır suyu ile tuz ruhu: asla', 'İki temizlik şişesi yan yana gelince neden zehir oluyor?', [
  sohbet('V: garajı temizliyorum. ikisini karıştırdım mı süper olur', 'P: ÇIK ORADAN', 'U: pencereyi aç, dışarı çık. onlar karışınca klor gazı çıkar', 'V: şişeyi açmadım daha', 'U: açma. evlat.'),
  kart('En önemli kural', '<p>Çamaşır suyu + tuz ruhu (asit) → <b>klor gazı</b>. Boğucu ve zehirli.</p><p>Çamaşır suyu + amonyaklı temizleyici de zehirli gaz üretir.</p><p><b>Temizlik ürünleri asla karıştırılmaz.</b> Böyle bir şey olursa hemen temiz havaya çık, 112\'yi ara.</p>'),
  esle('Etiketleri tanı', [['Alev', 'Yanıcı'], ['Kurukafa', 'Zehirli'], ['Eli ve metali delen damla', 'Aşındırıcı'], ['Patlayan bomba', 'Patlayıcı'], ['Ölü balık ve ağaç', 'Çevreye zararlı'], ['Alevli daire', 'Yakıcı (oksitleyici)']]),
  tahmin('Asidi seyreltirken hangisi doğru?', 'Suyun üzerine yavaşça asit', 'Asidin üzerine su', 'İkisi aynı', 'Asidin üstüne su dökülürse açığa çıkan ısı suyu kaynatıp sıçratabilir. "Suya asit."'),
  ayir('Laboratuvarda', { 'Doğru': ['Gözlük ve eldiven', 'Etiketi okumak', 'Eli yelleyerek koklamak'], 'Yanlış': ['Tadına bakmak', 'Artığı lavaboya dökmek', 'Tek başına deney'] }),
  ozet('Temizlik ürünlerini karıştırma.', 'Suya asit, aside su değil.', 'Etiketi oku, piktogramı tanı.')
], [
  ['Çamaşır suyu ile tuz ruhu karışınca hangi gaz çıkar?', 'Klor', 'Oksijen', 'Karbondioksit', 'Azot', 'Klor gazı solunum yolunu yakar, ölümcül olabilir.'],
  ['Kurukafa sembolü ne anlama gelir?', 'Zehirli', 'Yanıcı', 'Aşındırıcı', 'Patlayıcı', 'Solunması, yutulması ya da deriye değmesi öldürücü olabilir.'],
  ['Tuz ruhunun şişesinde hangi sembolü beklersin?', 'Aşındırıcı', 'Patlayıcı', 'Radyoaktif', 'Basınçlı gaz', 'Hidroklorik asit deriyi ve metali aşındırır.'],
  ['Laboratuvarda kimyasal nasıl koklanır?', 'Elle hafifçe yelleyerek', 'Burnu şişeye dayayarak', 'Derin nefesle', 'Isıtıp koklayarak', 'Yoğun buhar solunmamış olur. Gerekmedikçe hiç koklanmaz.'],
  ['Göze kimyasal sıçrarsa ilk yapılacak nedir?', 'Bol suyla uzun süre yıkamak', 'Gözü ovmak', 'Bandajla kapatmak', 'Karşı kimyasal damlatmak', 'Hemen bol suyla yıkanır, sonra sağlık yardımı alınır.']
]);

B('kim', 3, 'Atomun değişen albüm kapakları', 'Atom modeli neden sürekli "remaster" ediliyor?', [
  sohbet('P: Dalton: atom bilye. Thomson: üzümlü kek', 'V: acıktım', 'P: Rutherford: çoğu boşluk. Bohr: yörüngeli. sonra "orbital" geldi', 'R: her seferinde yeni albüm, eskisi çöp mü', 'P: çöp değil. eksik. bilim böyle ilerler'),
  sirala('Çıkış sırası', ['Dalton: bölünmez bilye', 'Thomson: üzümlü kek', 'Rutherford: çekirdek', 'Bohr: enerji katmanları', 'Modern: orbital']),
  kart('Bohr ne dedi?', '<p>Elektron rastgele değil, belirli <b>enerji düzeylerinde</b> bulunur (n = 1, 2, 3…).</p><p>Enerji alırsa üst katmana zıplar: <b>uyarılmış hâl</b> (absorpsiyon).<br>Geri düşerken ışık yayar (emisyon). Neon tabela ve havai fişek renkleri buradan.</p>'),
  tahmin('Bohr\'un modeli en iyi hangi atomu açıklıyordu?', 'Hidrojen', 'Demir', 'Altın', 'Tek elektronlu türlerde mükemmel, çok elektronlularda tökezliyor. Bu yüzden yeni model gerekti.'),
  kart('Modern atom teorisi', '<p>Elektronun yerini ve hızını aynı anda tam bilemeyiz. O yüzden "yörünge" yerine <b>orbital</b>: elektronun bulunma <b>olasılığının yüksek</b> olduğu bölge.</p><p>Vantilatör açıkken kanat nerede? "Şu bulanık bölgede." İşte orbital.</p>'),
  kart('Atomun kimliği', '<p><b>Proton sayısı = atom numarası (Z).</b> Kimlik kartı budur.</p><p class="f">kütle no = proton + nötron</p><p class="f">elektron = proton − yük</p><p>Atomun kütlesi çekirdekte, hacmi elektronların bölgesinde.</p>'),
  ozet('Yörünge (Bohr) ≠ orbital (modern).', 'Kimliği proton belirler.', 'Modeller kanıt geldikçe değişir.')
], [
  ['"Elektronlar belirli enerji düzeylerinde bulunur." görüşü kime aittir?', 'Bohr', 'Dalton', 'Thomson', 'Rutherford', 'Bohr katmanlı enerji düzeylerini önerdi.'],
  ['Orbital nedir?', 'Elektronun bulunma olasılığının yüksek olduğu bölge', 'Elektronun çekirdek çevresinde izlediği kesin yol', 'Proton ve nötronların bulunduğu küçük, yoğun merkez', 'Protonun yörüngesi', 'Modern model kesin yol değil, olasılık söyler.'],
  ['Mg²⁺ iyonunun (Z = 12) kaç elektronu vardır?', '10', '12', '14', '2', '12 − 2 = 10.'],
  ['Kütle numarası 23, atom numarası 11 olan atomun nötron sayısı kaçtır?', '12', '11', '34', '23', '23 − 11 = 12.'],
  ['Elektron üst enerji düzeyinden alta düşerse ne olur?', 'Işık yayar', 'Işık soğurur', 'Proton olur', 'Çekirdeğe girer', 'Enerji farkı ışık olarak salınır: emisyon.']
]);

B('kim', 5, 'Elektron oteli', 'Elektronlar neden en ucuz odadan başlıyor?', [
  sohbet('V: atom bir otel olsun', 'P: olur. 1s zemin kat, 2 yatak. herkes önce alta yerleşir', 'R: tembeller', 'P: bir de kimse mecbur kalmadıkça oda paylaşmaz', 'V: ben de'),
  kart('Odalar', '<p><b>s:</b> 1 oda, 2 elektron<br><b>p:</b> 3 oda, 6 elektron<br><b>d:</b> 5 oda, 10 elektron<br><b>f:</b> 7 oda, 14 elektron</p><p>Her odada en fazla <b>2</b> elektron.</p><p>Dolma sırası:</p><p class="f">1s 2s 2p 3s 3p 4s 3d 4p</p><p>Evet, 4s, 3d\'den önce dolar: daha düşük enerjili.</p>'),
  kart('Otelin üç kuralı', '<p><b>Aufbau:</b> önce düşük enerjili orbital dolar.</p><p><b>Pauli:</b> bir orbitalde en çok 2 elektron, spinleri zıt.</p><p><b>Hund:</b> eş enerjili odalara önce teker teker yerleş, sonra eşleş.</p>'),
  oyun('kabuk', 'Atomu doldur', 'Atom numarasını artır. Hedef: son katmanı <b>8 elektronla dolu</b> bir atom bul.'),
  tahmin('N (Z = 7): 2p<sup>3</sup>. Üç p orbitalinde kaç tek elektron var?', '3', '1', '0', 'Hund: üç odaya birer kişi. Yarı dolu olunca atom ekstra kararlı: <b>küresel simetri</b>.'),
  esle('Kimin dizilimi?', [['1s² 2s¹', 'Lityum (3)'], ['1s² 2s² 2p⁴', 'Oksijen (8)'], ['1s² 2s² 2p⁶ 3s¹', 'Sodyum (11)'], ['1s² 2s² 2p⁶ 3s² 3p⁵', 'Klor (17)']]),
  ozet('Sıra: 1s 2s 2p 3s 3p 4s 3d.', 'Orbital başına en çok 2 elektron.', 'Önce teker teker, sonra eşleş.')
], [
  ['Bir orbitalde en fazla kaç elektron bulunur?', '2', '6', '8', '10', 'Pauli ilkesi: spinleri zıt 2 elektron.'],
  ['₁₁Na atomunun elektron dizilimi hangisidir?', '1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁷', '1s² 2s² 3s² 2p⁵', '1s² 2p⁶ 3s³', '2 + 2 + 6 + 1 = 11.'],
  ['₁₉K atomunun son elektronu hangi orbitale girer?', '4s', '3d', '3p', '4p', '3p\'den sonra 4s dolar.'],
  ['₈O atomunda kaç tane eşleşmemiş elektron vardır?', '2', '0', '4', '1', '2p⁴: bir çift, iki tek.'],
  ['Eş enerjili orbitallere elektronların önce birer birer yerleşmesi hangi kuraldır?', 'Hund', 'Pauli', 'Aufbau', 'Bohr', 'Hund kuralı.']
]);

B('kim', 8, 'Mendeleyev\'in boş bıraktığı koltuklar', 'Henüz bulunmamış elementlerin özelliklerini nasıl bildi?', [
  sohbet('P: Mendeleyev tabloyu yaparken boşluk bırakmış', 'R: unutmuş mu', 'P: hayır. "buraya biri gelecek, yoğunluğu şu olacak" demiş', 'V: geldi mi', 'P: galyum, 1875. germanyum, 1886. neredeyse dediği gibi 🤯'),
  kart('Tablonun adresi', '<p><b>Periyot</b> (yatay sıra): en büyük baş kuantum sayısı, yani katman sayısı. 7 tane.</p><p><b>Grup</b> (dikey sütun): benzer kimyasal özellik. 18 tane.</p><p>Aynı gruptakiler akraba gibidir: <b>valans</b> (son katman) elektronları benzer.</p>'),
  kart('Adres bulma', '<p>Na: 1s² 2s² 2p⁶ <b>3s¹</b></p><p>En büyük sayı 3 → <b>3. periyot</b>. s¹ → <b>1. grup</b>.</p><p>Cl: … <b>3s² 3p⁵</b> → 3. periyot, valans 7 → <b>17. grup</b>.</p><p>s ile bitiyorsa grup = s\'deki elektron (He hariç). p ile bitiyorsa grup = 10 + valans elektron.</p>'),
  tahmin('1s² 2s² 2p⁴ dizilimli element nerede?', '2. periyot, 16. grup', '2. periyot, 4. grup', '4. periyot, 2. grup', 'En büyük n = 2. Valans 2 + 4 = 6, grup 16. Bu oksijen.'),
  esle('Ünlü aileler', [['1. grup (H hariç)', 'Alkali metaller'], ['2. grup', 'Toprak alkali metaller'], ['17. grup', 'Halojenler'], ['18. grup', 'Soy gazlar']]),
  kart('Karakterler', '<p><b>Alkaliler:</b> suyla bile tepkimeye girer, elektron vermeye can atar.</p><p><b>Halojenler:</b> 1 elektron eksik, elektron avcısı.</p><p><b>Soy gazlar:</b> son katman dolu, kimseyle uğraşmaz.</p>'),
  ozet('Periyot = katman sayısı.', 'Grup = benzer özellik.', 'Adresi elektron dizilimi verir.')
], [
  ['Elektron dizilimi 3s² 3p³ ile biten element hangi gruptadır?', '15', '5', '13', '3', 'Valans 5, grup 10 + 5 = 15 (fosfor).'],
  ['₂₀Ca hangi periyot ve gruptadır?', '4. periyot, 2. grup', '2. periyot, 4. grup', '3. periyot, 2. grup', '4. periyot, 12. grup', 'Dizilim 4s² ile biter.'],
  ['Hangi iki element benzer kimyasal özellik gösterir?', '₃Li ve ₁₁Na', '₃Li ve ₄Be', '₈O ve ₉F', '₁₁Na ve ₁₂Mg', 'Aynı grupta: ikisi de s¹ ile biter.'],
  ['17. grup elementlerine ne ad verilir?', 'Halojenler', 'Soy gazlar', 'Alkali metaller', 'Toprak alkaliler', 'F, Cl, Br, I bu gruptadır.'],
  ['Mendeleyev\'in tablosunu inandırıcı yapan en önemli şey neydi?', 'Bulunmamış elementleri doğru öngörmesi', 'Renkli olması', 'Atom numaralarını deneyle ölçmüş olması', 'Yalnız metalleri içermesi', 'Öngörü tutunca teori güç kazanır.']
]);

B('kim', 9, 'Elektron kavgası: kim çekiyor kim veriyor?', 'Periyodik tabloda en açgözlü element kim?', [
  sohbet('P: flor var ya, tablonun en açgözlüsü', 'V: elektron görünce dayanamıyor', 'R: fransiyum tam tersi. "al abi senin olsun"', 'P: ikisi bir araya gelse çok şiddetli tepkime beklenir. ama fransiyum o kadar az ve kısa ömürlü ki kimse deneyemedi'),
  kart('İyon nasıl oluşur?', '<p>Atomlar kararlı (dolu) bir son katman ister.</p><p>Metal elektron <b>verir</b> → pozitif: <b>katyon</b>. Na → Na⁺</p><p>Ametal elektron <b>alır</b> → negatif: <b>anyon</b>. Cl → Cl⁻</p><p>Elektron sayısı ve dizilimi aynı olanlar <b>izoelektronik</b>: Na⁺, Ne, F⁻ (hepsi 10).</p>'),
  oyun('tablo', 'Tabloyu boya', 'Özelliği seç, renklere bak. Hangi köşe koyulaşıyor? Hedef: <b>elektronegatifliği en yüksek</b> elemente dokun.'),
  kart('Üç özellik, tek mantık', '<p><b>Atom yarıçapı:</b> sağa doğru küçülür, aşağı doğru büyür.</p><p><b>İyonlaşma enerjisi</b> (elektron koparma bedeli): sağa genelde artar, aşağı azalır.</p><p><b>Elektronegatiflik</b> (bağdaki elektronu çekme gücü): sağa artar, aşağı azalır.</p><p>Neden? Sağa gidince proton artar, çekim güçlenir. Aşağı inince katman artar, çekim zayıflar.</p>'),
  tahmin('Na mı büyük, Na⁺ mı?', 'Na', 'Na⁺', 'Eşit', 'Na⁺ son katmanını komple kaybetti. Katyon atomundan küçük, anyon atomundan büyüktür.'),
  sirala('Yarıçapı büyükten küçüğe', ['K', 'Na', 'Li', 'F']),
  ozet('Aşağı in: atom büyür.', 'Sağa git: atom küçülür, çekim artar.', 'Elektronegatiflik şampiyonu: flor.')
], [
  ['Elektronegatifliği en yüksek element hangisidir?', 'F', 'O', 'Na', 'Cs', 'Flor, 3,98 ile zirvede.'],
  ['Aynı periyotta soldan sağa giderken atom yarıçapı genelde nasıl değişir?', 'Azalır', 'Artar', 'Değişmez', 'Önce azalır sonra iki katına çıkar', 'Proton sayısı artar, katman sayısı aynı kalır, çekim güçlenir.'],
  ['₁₆S²⁻ iyonu hangisiyle izoelektroniktir?', '₁₈Ar', '₁₀Ne', '₁₇Cl', '₁₄Si', '16 + 2 = 18 elektron.'],
  ['Hangisinin birinci iyonlaşma enerjisi en küçüktür?', '₁₉K', '₃Li', '₁₁Na', '₁₀Ne', 'Aynı grupta aşağı indikçe elektron koparmak kolaylaşır.'],
  ['Hangi karşılaştırma doğrudur?', 'Cl⁻, Cl\'den büyüktür', 'Na⁺, Na\'dan büyüktür', 'F, Li\'den büyüktür', 'Li, K\'den büyüktür', 'Elektron alınca itme artar, iyon şişer.']
]);

B('kim', 12, 'Metal neden metaldir?', 'Gitar teli bükülüyor da tuz kristali niye çatır diye kırılıyor?', [
  sohbet('R: tel büküldü, kırılmadı', 'V: tuz kayasına çekiçle vurdum, dağıldı', 'P: metalde elektronlar özgür. tuzda iyonlar yer değiştirince kavga çıkıyor', 'U: metal her zaman kazanır 🤘'),
  kart('Metalik bağ: elektron denizi', '<p>Metal atomları valans elektronlarını ortaya bırakır. Pozitif iyonlar bu <b>serbest elektron denizinde</b> durur. Bağ: iyonlar ile deniz arasındaki çekim.</p><p>Sonuç: elektrik iletir, ısı iletir, parlar, dövülür, tel olur.</p><p>Serbest elektron ve iyon yükü arttıkça bağ güçlenir: Na &lt; Mg &lt; Al.</p>'),
  kart('İyonik bağ: al-ver', '<p>Metal elektron verir, ametal alır. Zıt yükler birbirine yapışır.</p><p class="f">Na⁺ + Cl⁻ → NaCl</p><p>Katıyken elektrik <b>iletmez</b> (iyonlar kilitli). Eriyince ya da suda çözününce <b>iletir</b>. Erime noktası yüksek, kırılgan.</p>'),
  tahmin('Tuz kristaline çekiç vurunca neden kırılır?', 'Aynı yükler yan yana gelip itişir', 'Elektronlar uçar', 'Atomlar yok olur', 'Tabaka kayınca + ile + karşı karşıya gelir. Metalde ise elektron denizi araya girip yumuşatır.'),
  kart('Formül nasıl yazılır?', '<p>Yükler toplamı sıfır olmalı. Çaprazla:</p><p>Mg²⁺ ve Cl⁻ → <b>MgCl₂</b><br>Al³⁺ ve O²⁻ → <b>Al₂O₃</b><br>Ca²⁺ ve O²⁻ → CaO (sadeleşir)</p><p>Çok atomlu iyonlar tek paket: NH₄⁺, OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻</p>'),
  ayir('Bu özellik kimin?', { 'Metal': ['Tel ve levha olur', 'Katıyken elektrik iletir', 'Parlak'], 'İyonik bileşik': ['Vurunca kırılır', 'Katıyken iletmez', 'Suda çözününce iletir'] }),
  ozet('Metalik: elektron denizi.', 'İyonik: metal verir, ametal alır.', 'Formülde toplam yük sıfır.')
], [
  ['Metallerin elektriği iletmesinin nedeni nedir?', 'Serbest valans elektronları', 'Protonların atomlar arasında hareketi', 'Nötronların fazlalığı', 'Örgüdeki iyonların akması', 'Elektron denizi akıma imkân verir.'],
  ['Al³⁺ ile S²⁻ iyonlarının oluşturduğu bileşik hangisidir?', 'Al₂S₃', 'AlS', 'Al₃S₂', 'AlS₂', '2·(+3) + 3·(−2) = 0.'],
  ['Hangisi iyonik bileşiktir?', 'KBr', 'CO₂', 'H₂O', 'Cu', 'K metal, Br ametal. Cu metaliktir, diğer ikisi kovalenttir.'],
  ['NaCl hangi durumda elektriği iletmez?', 'Katı hâldeyken', 'Suda çözünmüşken', 'Eritilmişken', 'Hepsinde iletir', 'Katıda iyonlar yerinde kilitlidir.'],
  ['Metalik bağı en güçlü olan hangisidir?', '₁₃Al', '₁₁Na', '₁₂Mg', '₁₉K', 'Al 3 valans elektronu verir, iyon yükü de en büyüktür.']
]);

B('kim', 15, 'Paylaşan kazanır: kovalent bağ', 'İki açgözlü ametal karşılaşınca ne olur?', [
  sohbet('V: ikisi de elektron istiyor. kimse vermiyor', 'R: tek kulaklıkla iki kişi müzik dinlemek gibi', 'P: aynen. ortak kullanıyorlar. kovalent bağ'),
  kart('Ortak elektron', '<p>İki ametal elektronlarını <b>ortaklaşa</b> kullanır. Çoğu atom 8\'e (<b>oktet</b>), hidrojen 2\'ye (<b>dublet</b>) tamamlar.</p><p>1 çift: tekli bağ (H–H)<br>2 çift: ikili bağ (O=O)<br>3 çift: üçlü bağ (N≡N)</p><p>Bağ sayısı arttıkça bağ kısalır ve güçlenir.</p>'),
  kart('Adil mi, değil mi?', '<p><b>Apolar kovalent:</b> iki atom aynı, çekiş eşit. H₂, Cl₂, N₂</p><p><b>Polar kovalent:</b> atomlar farklı, güçlü olan elektronu kendine çeker. H–Cl: elektron Cl tarafında daha çok.</p>'),
  tahmin('N₂ molekülünde iki azot arasında kaç bağ var?', '3', '1', '2', 'Azotun 5 valansı var, 3 eksik. Üç çift paylaşırlar. Havadaki azotun bu kadar "umursamaz" olmasının sebebi bu güçlü bağ.'),
  kart('Lewis noktaları', '<p>Sembolün çevresine valans elektron kadar nokta koy.</p><pre class="lew">    ··\nH : O : H\n    ··</pre><p>H₂O: O\'nun 6 valansı var. 2 tanesini paylaşır, geri kalan 4 tanesi <b>2 ortaklanmamış çift</b> olur.</p><p>CO₂: O=C=O. CH₄: C\'nin çevresinde dört H.</p>'),
  esle('Kaç ortaklanmamış çift?', [['H₂O\'da oksijen', '2 çift'], ['NH₃\'te azot', '1 çift'], ['CH₄\'te karbon', '0 çift'], ['HCl\'de klor', '3 çift']]),
  ayir('Hangi bağ?', { 'İyonik': ['NaF', 'CaO'], 'Polar kovalent': ['HCl', 'H₂O'], 'Apolar kovalent': ['O₂', 'Cl₂'] }),
  ozet('Ametal + ametal = kovalent.', 'Aynı atom apolar, farklı atom polar bağ.', 'Lewis: yalnız valans elektronları.')
], [
  ['Hangisinde apolar kovalent bağ vardır?', 'O₂', 'HCl', 'NaCl', 'H₂O', 'İki atom aynı, elektronlar eşit çekilir.'],
  ['₆C atomunun Lewis gösteriminde kaç nokta vardır?', '4', '6', '2', '8', 'Valans elektron sayısı 4.'],
  ['NH₃ molekülünde (₇N, ₁H) kaç ortaklanmamış elektron çifti vardır?', '1', '0', '2', '3', 'N\'nin 5 valansından 3\'ü bağda, kalan 2 elektron 1 çift.'],
  ['CO₂ molekülünün yapısı hangisidir?', 'O=C=O', 'O–C–O', 'O≡C≡O', 'C–O–O', 'İki ikili bağla hepsi oktete ulaşır.'],
  ['Hangi eşleştirme yanlıştır?', 'MgO – kovalent', 'HF – polar kovalent', 'N₂ – apolar kovalent', 'Fe – metalik', 'Mg metal, O ametal: MgO iyoniktir.']
]);
