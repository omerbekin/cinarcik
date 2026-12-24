/* Okuma metinleri site için yazılmıştır. Yazım İngiliz İngilizcesidir; Amerikan karşılıkları parantezle verilir. */
{
const metin = t => `<div class="okuma" lang="en">${t}</div>`;

B2('ing', {
  kod: 'ENG.9.7', konu: 'Endangered animals and their habitats', hafta: 29, ad: 'Lights off on the beach',
  merak: 'Sahildeki bir konser ışığı, bir deniz kaplumbağasının yolunu nasıl değiştirir?',
  gorev: 'Grup sahilde bir tabela görüyor. Hayvanları yaşam alanlarıyla eşle, tabelayı oku, sahne için karar ver.',
  sahne: 'P: No lights, no noise, no van on the sand. We are the visitors here.',
  etiket: [['G', "Türkiye'nin Akdeniz kıyıları iki deniz kaplumbağası türünün, Caretta caretta ve Chelonia mydas'ın yuvalama alanıdır.", 'Yavrular denize ışığa yönelerek ulaşır; yapay ışık onları karaya çevirebilir.'], ['G', 'Doğadaki kaplan sayısının sabit kaldığı ya da arttığı düşünülüyor; tür hâlâ tehlike altındadır.', 'IUCN Kırmızı Listesi (2022 değerlendirmesi). Sayının önceki tahminden yüksek çıkmasında daha iyi izleme de etkilidir.']],
  adim: [
    sohbet('R: Look at this sign. "Turn off your lights."', 'V: Neden? Burada ev bile yok.', 'P: Sea turtles live here. They lay their eggs on this beach.', 'V: So no concert on the beach?', 'U: Kaplumbağanın sahnesi orası. Biz ötede çalarız.'),
    kart('Animals', '<p><b>polar bear</b> kutup ayısı<br><b>sea turtle</b> deniz kaplumbağası<br><b>Asian elephant</b> Asya fili<br><b>great white shark</b> büyük beyaz köpek balığı<br><b>whale</b> balina, <b>dolphin</b> yunus<br><b>cheetah</b> çita, <b>tiger</b> kaplan<br><b>chimpanzee</b> şempanze, <b>penguin</b>, <b>panda</b></p><p><b>endangered:</b> nesli tehlike altında<br><b>extinct:</b> nesli tükenmiş<br><b>vulnerable:</b> hassas; kutup ayısı, panda ve çita bugün bu sınıfta</p>'),
    kart('Habitats', '<p><b>habitat</b> yaşam alanı<br><b>grasslands</b> otlaklar, <b>woodlands</b> ağaçlık alan<br><b>rainforest</b> yağmur ormanı<br><b>ocean</b> okyanus, <b>coast</b> kıyı<br><b>polar regions</b> kutup bölgeleri<br><b>desert</b> çöl, <b>wetlands</b> sulak alan</p><p>Cheetahs live <b>in</b> grasslands. Whales live <b>in</b> the ocean. Turtles nest <b>on</b> beaches.</p>'),
    esle('Who lives where?', [['polar bear', 'Arctic sea ice'], ['cheetah', 'African grasslands'], ['giant panda', 'bamboo forests in China'], ['chimpanzee', 'African forests'], ['whale', 'the ocean']]),
    kart('Facts: Simple Present', '<p>Hayvanlarla ilgili genel bilgiler <b>Simple Present</b> ile anlatılır.</p><p>A cheetah <b>runs</b> very fast. (he/she/it: -s)<br>Pandas <b>eat</b> bamboo.<br>Penguins <b>don\'t fly</b>.<br><b>Do</b> tigers <b>swim</b>? Yes, they <b>do</b>.<br>Where <b>does</b> a polar bear <b>live</b>?</p><p>Tekil: a whale. Çoğul: two whale<b>s</b>.</p>'),
    tahmin('"There are no dodos in the world today." Dodo hangisi?', 'extinct', 'endangered', 'dangerous', '"No dodos": hiç kalmadı, extinct. Endangered: az kaldı ama hâlâ var. Dangerous ise "tehlikeli" demek; endangered ile karıştırma.'),
    kart('The sign', metin('<b>TURTLE BEACH</b><br>Sea turtles come here at night from May to September. They lay about 80 to 100 eggs in the sand. After about two months, baby turtles leave the nest and go to the sea. They follow the light on the water.<br><b>Turn off</b> your lights. <b>Don\'t</b> leave rubbish. <b>Don\'t</b> touch the nests.')),
    ayir('Which habitat?', { 'ocean': ['dolphin', 'great white shark', 'whale'], 'forest': ['panda', 'chimpanzee'], 'grassland': ['cheetah'] }),
    ozet('endangered: az kaldı; extinct: hiç kalmadı; dangerous: tehlikeli.', 'A cheetah <b>runs</b>. Pandas <b>eat</b>. Penguins <b>don\'t</b> fly.', 'live <b>in</b> the ocean, <b>in</b> grasslands, nest <b>on</b> beaches.')
  ],
  test: [
    ['There are very few of these animals and we may lose them. They are ____.', 'endangered', 'extinct', 'dangerous', 'different', 'Few: az var, ama hâlâ var.', 'Extinct olsaydı hiç kalmazdı.~Dangerous "tehlikeli" demek, sayıyla ilgisi yok.~Different "farklı" demek.', 'k', 1],
    ['Where ____ a polar bear live?', 'does', 'do', 'is', 'are', 'A polar bear = it, soru "does" ister.', '"Do" çoğul öznelerle kullanılır.~"Live" fiil; "is" ile yalın kullanılmaz.~Özne tekil ve fiil var.', 'r', 1],
    ['Penguins ____ fly, but they swim very well.', "don't", "doesn't", "isn't", "aren't", 'Penguins = they, Simple Present olumsuz: don\'t.', "Doesn't tekil özneyle kullanılır.~Fly bir fiil; isn't ile kullanılmaz.~Fly bir fiil; aren't ile yalın fiil gelmez.", 'r', 1],
    [metin('Baby turtles follow the light on the water. A bright hotel light can lead them the wrong way.') + 'Why are hotel lights a problem?', 'They lead turtles away from the sea.', 'They help the turtles to fall asleep.', 'The lights make the water very hot.', 'Tourists cannot see the baby turtles.', '"The wrong way": denizin tersine.', 'Uyuduklarından söz edilmiyor.~Suyun ısısından söz edilmiyor.~Turistlerin ne gördüğü yazmıyor.', 'o', 1],
    ['Which sentence is <b>correct</b>?', 'A cheetah lives in grasslands.', 'A cheetah live in grasslands.', 'Cheetahs lives in grasslands.', 'A cheetah is live in grasslands.', 'A cheetah = it: live<b>s</b>.', 'Tekil öznede fiile -s gerekir.~Çoğul öznede -s olmaz.~"Is" ile "live" bu biçimde birlikte kullanılmaz.', 'r', 1]
  ],
  ek: [
    [metin('Asian elephants live in forests and grasslands. They eat grass, leaves and fruit, up to 150 kilos a day. People build roads and farms in their forests, so elephants lose their home and their food.') + 'What is the main problem for the elephants?', 'They are losing their habitat.', 'They eat too much fruit every day.', 'They live only in very cold places.', 'They do not like grass and leaves.', 'Roads and farms: yaşam alanı küçülüyor.', 'Çok yemeleri bir sorun olarak verilmemiş.~Orman ve otlaklarda yaşıyorlar.~Metin ot ve yaprak yediklerini söylüyor.', 'o'],
    ['The band wants to play near Turtle Beach in July. Which plan is the best?', 'Play in the village square, far from the beach', 'Play on the beach, but only at midnight', 'Play on the beach with very bright lights', 'Play next to the nests, very quietly', 'Temmuz yuvalama dönemi: ışık ve ses sahilden uzak olmalı.', 'Kaplumbağalar gece geliyor.~Işık yavruların yolunu şaşırtır.~Yuvaların yanına gidilmez.', 'y']
  ],
  acik: [[
    metin('The chimpanzee lives in the forests of Africa. It is very intelligent. It uses sticks and stones as tools. Chimpanzees live in groups and they communicate with sounds and facial expressions. People cut down the trees, so chimpanzees have less space.') + '<p>a) Answer in full sentences: Where do chimpanzees live? How do they communicate?</p><p>b) Find two facts that show they are intelligent or social.</p><p>c) Write three sentences about another endangered animal. Use one negative sentence.</p>',
    '<p>a) <b>They live in the forests of Africa. They communicate with sounds and facial expressions.</b></p><p>b) <b>It uses sticks and stones as tools. Chimpanzees live in groups.</b></p><p>c) Örnek: <b>The tiger lives in the forests of Asia. It hunts deer. It doesn\'t live in Africa.</b></p>',
    [[4, 'İki soruya tam cümleyle cevap verdim (her biri 2 puan)'], [2, 'İki bilgiyi metinden buldum'], [4, 'Üç cümle yazdım, birinde doğru olumsuz kullandım']]
  ]]
});

B2('ing', {
  kod: 'ENG.9.7 protection', konu: 'Protecting nature: problems and solutions', hafta: 31, ad: 'What can we do?',
  merak: '"You should" ile "you must" arasındaki fark, bir tabelada neyi değiştirir?',
  gorev: 'Sahilden ayrılmadan önce grubun kendi kural listesini yaz: öneri mi, zorunluluk mu, yasak mı?',
  sahne: 'V: We should take our rubbish home. Usta says "must".',
  etiket: [['K', 'Metindeki "Blue Bay" kulübü kurgudur.', 'Okuma parçası site için yazıldı.'], ['G', 'Balinaların ticari avına 1986\'da uluslararası düzeyde ara verildi.', 'Uluslararası Balinacılık Komisyonu 1982\'de karar aldı, uygulama 1986\'da başladı. Bazı ülkeler karara itiraz etti ya da komisyondan ayrıldı.']],
  adim: [
    sohbet('P: Kulüp bizden bir poster istiyor. "How can we protect animals?"', 'R: "Don\'t be bad." Bitti.', 'P: We need real solutions.', 'V: Should mu must mı?', 'U: Yasaksa must not. Öğütse should.'),
    kart('Problems', '<p><b>habitat loss</b> yaşam alanı kaybı<br><b>deforestation</b> ormansızlaşma<br><b>pollution</b> kirlilik<br><b>plastic waste</b> plastik atık<br><b>illegal hunting (poaching)</b> kaçak avlanma<br><b>climate change</b> iklim değişikliği<br><b>overfishing</b> aşırı balık avı</p><p><b>cause:</b> neden; <b>effect:</b> sonuç; <b>solution:</b> çözüm</p>'),
    kart('Should, must, mustn\'t', '<p><b>should + yalın fiil:</b> öğüt. We <b>should use</b> less plastic.<br><b>shouldn\'t:</b> yapmasan iyi olur.</p><p><b>must + yalın fiil:</b> zorunluluk. Visitors <b>must stay</b> on the path.<br><b>mustn\'t:</b> yasak. You <b>mustn\'t touch</b> the nests.</p><p>"To" gelmez, -s almaz: She <b>should help</b>. (shoulds, should to help değil)</p>'),
    esle('Problem → solution', [['plastic waste in the sea', 'We should use reusable bottles.'], ['illegal hunting', 'Rangers must protect the parks.'], ['deforestation', 'People should plant trees and use less paper.'], ['lights on turtle beaches', 'Hotels must turn off their lights at night.']]),
    kart('Because / so', '<p><b>because + neden:</b> Turtles die <b>because</b> they eat plastic bags.<br><b>so + sonuç:</b> Turtles eat plastic bags, <b>so</b> they die.</p><p>Aynı bilgi, iki yön. Aynı cümlede ikisini birden kullanma.</p><p><b>protect</b> korumak, <b>save</b> kurtarmak, <b>adopt</b> sahiplenmek, <b>donate</b> bağışlamak, <b>recycle</b> geri dönüştürmek, <b>reusable</b> yeniden kullanılabilir, <b>ranger</b> korucu, <b>ivory</b> fildişi, <b>jellyfish</b> denizanası, <b>straw</b> pipet</p>'),
    tahmin('Tabelada: "You mustn\'t swim here." Ne anlama gelir?', 'Yüzmek yasak', 'Yüzmek zorunda değilsin', 'Yüzmesen iyi olur', 'Mustn\'t yasak bildirir. "Zorunda değilsin" don\'t have to, "yapmasan iyi olur" shouldn\'t ile söylenir.'),
    ayir('Which one?', { 'Advice (öğüt)': ['You should take a reusable bag.', "You shouldn't buy ivory souvenirs."], 'Obligation (zorunluluk)': ['Boats must slow down near dolphins.', 'Visitors must buy a ticket.'], 'Prohibition (yasak)': ["You mustn't feed the bears.", "You mustn't make a fire here."] }),
    ozet('<b>should</b>: öğüt. <b>must</b>: zorunluluk. <b>mustn\'t</b>: yasak.', 'Ardından yalın fiil: should <b>help</b>.', '<b>because</b> + neden, <b>so</b> + sonuç.')
  ],
  test: [
    ['Look at the sign: NO FISHING. You ____ fish here.', "mustn't", 'should', 'must', "don't", 'Yasak: mustn\'t.', '"Should" öğüttür, balık tutmayı önerir.~"Must" zorunlu kılar, anlam tersine döner.~Simple Present olumsuzu yasağı değil, alışkanlığı anlatır.', 'k', 1],
    ['Turtles eat plastic bags ____ they look like jellyfish.', 'because', 'so', 'but', 'or', 'Neden bildiriyor: denizanasına benzedikleri için.', '"So" sonuç getirir.~"But" zıtlık kurar.~"Or" seçenek sunar.', 'r', 1],
    ['Which sentence is <b>correct</b>?', 'She should use less plastic.', 'She should to use less plastic.', 'She shoulds use less plastic.', 'She should uses less plastic.', 'Should + yalın fiil.', 'Should\'dan sonra "to" gelmez.~Should -s almaz.~Fiil yalın kalır, -s almaz.', 'r', 1],
    [metin('Blue Bay Club has twelve members. Every Saturday they collect rubbish on the beach. Last month they found 300 plastic bottles. Now they ask the cafés: "Please don\'t give plastic straws."') + 'What does the club want from the cafés?', 'To stop giving plastic straws', 'To clean the beach every Saturday', 'To sell 300 bottles every month', 'To close at the weekend', '"Please don\'t give plastic straws."', 'Bunu kulüp üyeleri kendisi yapıyor.~300, bulunan şişe sayısı.~Kapanmaktan söz edilmiyor.', 'o', 1],
    ['Problem: "People cut down trees, so animals lose their homes." Which is the best solution?', 'We should protect the forests.', 'We should build zoos in the city.', 'Animals should find new homes.', 'We must cut down the trees faster.', 'Nedeni ortadan kaldırır.', 'Hayvanat bahçesi yaşam alanını geri getirmez.~Çözümü hayvana bırakıyor.~Sorunu büyütür.', 'y', 1]
  ],
  ek: [
    [metin('A: I want to buy this necklace. It is ivory.<br>B: ____ Ivory comes from elephants. People kill them for it.<br>A: Oh, I didn\'t know that.')  + 'Which sentence fits best?', "You shouldn't buy it.", 'You should buy two of them.', 'It is cheap, so take it.', "You mustn't wear a jacket.", 'Fildişi filler öldürülerek elde ediliyor; ardından gelen gerekçe bunu gösteriyor.', 'Gerekçeyle çelişiyor.~Fiyattan söz edilmiyor, gerekçeyle de uyuşmuyor.~Ceketten söz edilmiyor.', 'o'],
    ['Riff writes: "Dolphins die because fishing nets." What is the correct sentence?', 'Dolphins die because of fishing nets.', 'Dolphins die so fishing nets.', 'Dolphins die because of there are fishing nets.', 'Dolphins dies because fishing nets.', 'Because + cümle, because of + isim.', '"So"dan sonra sonuç cümlesi gerekir.~Because of\'tan sonra cümle değil isim gelir.~Dolphins çoğul, die; ayrıca "of" eksik.', 'r']
  ],
  acik: [[
    '<p>Your school wants a poster about sea turtles.</p><p>a) Write one problem and its cause. Use "because".</p><p>b) Write two pieces of advice (should / shouldn\'t) and two rules (must / mustn\'t).</p><p>c) Write a short slogan in English (maximum 8 words).</p>',
    '<p>a) Örnek: <b>Baby turtles go the wrong way because hotel lights are very bright.</b></p><p>b) Örnek: <b>We should use less plastic. You shouldn\'t walk on the beach at night. Hotels must turn off their lights. You mustn\'t touch the nests.</b></p><p>c) Örnek: <b>Lights off! Let the turtles find the sea.</b></p>',
    [[3, 'Sorunu ve nedenini because ile yazdım'], [5, 'İki öğüt ve iki kural yazdım, fiiller yalın'], [2, 'En çok sekiz sözcüklük bir slogan yazdım']]
  ]]
});

B2('ing', {
  kod: 'ENG.9.8', konu: 'Films and film genres', hafta: 32, ad: 'Four people, one film',
  merak: 'Aynı filme biri "thriller", öteki "comedy" diyor. İkisi de haklı olabilir mi?',
  gorev: 'Dört kişi tek film seçecek. Türleri tanı, tercihini söyle, ortak bir karar çıkar.',
  sahne: 'R: We watched a silent film. Volta talked for ninety minutes.',
  etiket: [['K', 'Bölümdeki film adları ve özetler uydurmadır.', 'Gerçek bir filme ait değildir.'], ['G', 'İngiliz İngilizcesinde "film" ve "cinema", Amerikan İngilizcesinde "movie" ve "movie theater" yaygındır.', 'MEB 2026-2027 9. sınıf İngilizce çerçeve planı, Tema 8 sözcük listesi.']],
  adim: [
    sohbet('P: Film night. What kind of films do you like?', 'V: Action. Things must explode.', 'R: I prefer documentaries about bands.', 'P: I like science fiction.', 'U: Eski polisiye varsa ben buradayım.'),
    kart('Film genres', '<p><b>comedy</b> komedi, <b>action</b> aksiyon<br><b>cartoon</b> (animated) çizgi film<br><b>romantic</b> romantik, <b>adventure</b> macera<br><b>science fiction</b> bilim kurgu<br><b>detective film</b> polisiye, <b>crime</b> suç<br><b>historical film</b> tarihî film<br><b>thriller</b> gerilim, <b>horror</b> korku<br><b>musical</b>, <b>documentary</b> belgesel<br><b>biographical</b> yaşam öyküsü<br><b>martial arts</b> dövüş sanatları</p>'),
    kart('Preferences', '<p><b>What kind of</b> films do you like?<br>I like <b>watching</b> comedies.<br>I <b>prefer</b> thrillers <b>to</b> comedies. (gerilimi komediye yeğlerim)<br>I\'<b>d rather watch</b> a documentary.</p><p><b>exciting</b> heyecan verici, <b>boring</b> sıkıcı, <b>scary</b> korkutucu, <b>funny</b> komik, <b>moving</b> dokunaklı</p><p>Film <b>boring</b>, izleyen <b>bored</b>: The film is boring. I am bored.</p>'),
    esle('Which genre?', [['A robot travels to Mars in 2090.', 'science fiction'], ['A detective looks for a thief.', 'detective film'], ['The real life of a singer.', 'biographical film'], ['A master teaches karate to a girl.', 'martial arts'], ['Actors sing and dance.', 'musical']]),
    kart('The poster', metin('<b>THE LAST BRIDGE</b> (2024) 104 minutes. Age 13+<br>Mira is a young engineer. One night she finds an old letter under a bridge. Somebody wants to destroy the bridge, and she has only six hours. Who can she trust?<br><i>"You won\'t look at your phone once." Daily Reel</i><br>Tonight: 19.30 and 21.45')),
    tahmin('"The Last Bridge" için en uygun tür?', 'thriller', 'musical', 'documentary', '"Only six hours", "Who can she trust?" gerilim kurar. Şarkı yok, gerçek bir olayı belgelemiyor.'),
    ayir('Film or viewer?', { 'The film is…': ['boring', 'exciting', 'interesting'], 'I am…': ['bored', 'excited', 'interested'] }),
    sirala('Making a plan', ['What kind of films do you like?', 'I prefer thrillers. What about you?', 'Me too. There is one at 19.30.', 'Great. Shall we meet at seven?', 'OK, see you there!']),
    ozet('I prefer A <b>to</b> B. I\'d rather <b>watch</b>…', 'The film is bor<b>ing</b>, I am bor<b>ed</b>.', 'film (BrE), movie (AmE).')
  ],
  test: [
    ['I prefer documentaries ____ musicals.', 'to', 'than', 'from', 'with', 'Prefer A to B kalıbı.', '"Than" karşılaştırma sıfatıyla kullanılır: better than.~Prefer "from" almaz.~Prefer "with" almaz.', 'r', 1],
    ['The film was two hours long and nothing happened. I was really ____.', 'bored', 'boring', 'excited', 'funny', 'Kişinin duygusu: -ed.', 'Boring filmi anlatır, kişiyi değil.~Excited "heyecanlı", anlam uymuyor.~Funny "komik", anlam uymuyor.', 'r', 1],
    [metin('This film shows the life of penguins in Antarctica. There are no actors. A scientist tells the story.') + 'What kind of film is it?', 'A documentary', 'A horror film', 'A cartoon', 'A crime film', 'Oyuncu yok, gerçek yaşam anlatılıyor.', 'Korkutucu bir öge yok.~Çizim ya da canlandırmadan söz edilmiyor.~Suç öyküsü yok.', 'o', 1],
    ['A: ____<br>B: I like science fiction and adventure films.', 'What kind of films do you like?', 'What time does the film start?', 'Do you like comedies or not?', 'Who is your favourite actor?', 'Yanıt türleri sayıyor.', 'Saat sorusuna saatle yanıt verilir.~Bu soruya yes/no ile yanıt verilir.~Oyuncu adı beklenir.', 'r', 1],
    ['The poster says "Age 13+, 104 minutes, 21.45". When does the film finish?', 'At 23.29', 'At 22.49', 'At 23.04', 'At 21.58', '104 minutes = 1 hour 44 minutes. 21.45 + 1.44 = 23.29.', '104 dakikayı 1 saat 4 dakika saydın.~104 dakika 1 saat 44 dakikadır, 1 saat 19 değil.~21.45\'e 13 dakika ekledin; 13 yaş sınırıdır.', 'ooo', 2]
  ],
  ek: [
    [metin('Volta: I love action films. I hate sad endings.<br>Piksel: No horror, please. I like clever stories.<br>Riff: Anything with good music.<br>Usta: Not longer than two hours.') + 'Which film is best for everybody?', 'A clever action film with great music, 100 minutes', 'A horror musical with an old band, 90 minutes', 'A slow love story with a sad ending, 110 minutes', 'A clever action film with great music, 170 minutes', 'Dört koşula da uyan tek film.', 'Piksel korku filmi istemiyor.~Volta hüzünlü sondan nefret ediyor.~Usta iki saatten uzun istemiyor.', 'o'],
    ['Which sentence is <b>wrong</b>?', "I'd rather to watch a comedy.", "I'd rather watch a comedy.", 'I like watching comedies.', 'I prefer comedies to thrillers.', 'I\'d rather + yalın fiil, "to" gelmez.', 'Doğru: rather watch.~Doğru: like + -ing.~Doğru: prefer A to B.', 'r']
  ],
  acik: [[
    '<p>Choose a film you know, or invent one.</p><p>a) Write its genre, time and place, and main character in two or three sentences. Use the Simple Present.</p><p>b) Say why you like or don\'t like it. Use "because" and one adjective ending in -ing.</p><p>c) Invite a friend to watch it (one question).</p>',
    '<p>a) Örnek: <b>"Night Bus" is a mystery film. It takes place in Ankara in 1985. A driver finds an empty suitcase with a map in it.</b></p><p>b) Örnek: <b>I like it because the ending is surprising.</b></p><p>c) Örnek: <b>Would you like to watch it with me on Friday?</b></p>',
    [[4, 'Tür, yer-zaman ve kişiyi Simple Present ile yazdım'], [4, 'Because ve -ing sıfatıyla neden yazdım'], [2, 'Doğru bir davet sorusu yazdım']]
  ]]
});

B2('ing', {
  kod: 'ENG.9.8 future', konu: 'Futuristic films and technology', hafta: 34, ad: 'In 2076',
  merak: 'Elli yıl sonra konsere kim gider: sen mi, hologramın mı?',
  gorev: 'Grup kısa bir bilim kurgu sahnesi yazacak. Tahmin kur, kanıt ekle, abartıyı ayıkla.',
  sahne: 'P: In fifty years, robots will tune the guitars. Riff will still be late.',
  etiket: [['K', '"Garage 2076" adlı senaryo ve içindeki aletler kurgudur.', 'Gelecekle ilgili cümleler tahmindir, bilgi değildir.']],
  adim: [
    sohbet('P: Let\'s write a film. The year is 2076.', 'V: Will there be drums?', 'P: Maybe. Robots will play them.', 'V: No, they won\'t. Bu filmde oynamıyorum.', 'U: Araba tamir eden biri olacak mı, onu yazın.'),
    kart('Technology words', '<p><b>artificial intelligence (AI)</b> yapay zekâ<br><b>robot</b>, <b>drone</b>, <b>hologram</b><br><b>self-driving car</b> sürücüsüz araba<br><b>virtual reality (VR)</b> sanal gerçeklik<br><b>time machine</b> zaman makinesi<br><b>spaceship</b> uzay gemisi<br><b>device</b> aygıt, <b>screen</b> ekran<br><b>invent</b> icat etmek, <b>control</b> denetlemek</p>'),
    kart('Predictions: will', '<p><b>will + yalın fiil:</b> tahmin.<br>Cars <b>will fly</b>. People <b>won\'t need</b> keys.<br><b>Will</b> robots <b>cook</b>? Yes, they <b>will</b>. / No, they <b>won\'t</b>.</p><p>Kesinlik derecesi:<br><b>will definitely</b> kesinlikle<br><b>will probably</b> büyük olasılıkla<br><b>may / might</b> olabilir</p><p>I <b>think</b> people <b>will live</b> on Mars.</p>'),
    kart('The script', metin('<b>GARAGE 2076</b><br>Night. A small garage. Rain.<br><b>ADA:</b> The car says it doesn\'t want to go.<br><b>ROBOT:</b> It is raining. Driving is 12% more dangerous.<br><b>ADA:</b> My grandfather drove in the rain.<br><b>ROBOT:</b> Your grandfather didn\'t have me.<br><b>ADA:</b> <i>(takes an old key)</i> Tonight I will drive.')),
    tahmin('Ada neden "eski bir anahtar" alıyor?', 'Arabayı kendisi sürmek istiyor', 'Garajı satmak istiyor', 'Robotu tamir etmek istiyor', '"Tonight I will drive." Anahtar, denetimin yeniden insana geçmesini simgeliyor.'),
    ayir('How sure?', { 'Kesin': ['Robots will definitely work in hospitals.'], 'Büyük olasılıkla': ['We will probably use less paper.', "People probably won't carry cash."], 'Olabilir': ['People might live on Mars.', 'Cars may fly one day.'] }),
    sirala('Writing a short script', ['Choose a time and a place', 'Decide on the main character and the problem', 'Add one futuristic idea to the problem', 'Write six lines of dialogue', 'Add actions in brackets', 'Read it aloud and correct it']),
    ozet('<b>will</b> + yalın fiil, olumsuz <b>won\'t</b>.', 'will definitely > will probably > may / might.', 'Bilim kurgu tahmin kurar, bilgi vermez.')
  ],
  test: [
    ['In 2076, people ____ flying cars.', 'will drive', 'drove', 'are drive', 'will driving', 'Gelecek tahmini: will + yalın fiil.', '"Drove" geçmiş zamandır.~"Are" ile yalın fiil gelmez.~Will\'den sonra -ing gelmez.', 'r', 1],
    ['Which speaker is the <b>least</b> sure?', 'Robots might write songs one day.', 'Robots will definitely write songs.', 'Robots will write songs very soon.', 'Robots will probably write songs.', '"Might" en düşük kesinliği bildirir.', '"Definitely" en yüksek kesinliktir.~Yalın "will" güçlü bir tahmindir.~"Probably" büyük olasılık bildirir.', 'k', 1],
    ['A: Will there be teachers in 2076?<br>B: No, ____.', "there won't", "they don't", "there isn't", "it won't", '"Will there be…?" sorusunun kısa yanıtı: there will / there won\'t.', 'Soru "they" ile ya da Simple Present ile kurulmamış.~Soru gelecek zamanda.~Soruda "it" yok, "there" var.', 'r', 1],
    [metin('<b>ROBOT:</b> It is raining. Driving is 12% more dangerous.<br><b>ADA:</b> Tonight I will drive.') + 'What does Ada decide?', 'To drive the car herself', 'To wait for better weather', 'To buy a safer robot', 'To walk home in the rain', '"I will drive": konuşma anında verilen karar.', 'Beklemekten söz etmiyor.~Robot satın almaktan söz edilmiyor.~Yürümek değil, sürmek.', 'o', 1],
    ['Which one is a <b>fact</b>, not a prediction?', 'Some cars can park themselves today.', 'Everybody will have a robot.', 'People might live under the sea.', 'Schools will probably close.', '"Today" ve "can": bugün denetlenebilen bir bilgi.', '"Will" gelecek tahminidir.~"Might" olasılıktır.~"Will probably" tahmindir.', 'k', 2]
  ],
  ek: [
    ['Which film is <b>futuristic</b>?', 'Two friends fix a spaceship in 2140.', 'A king builds a castle in 1240.', 'A family drives to the sea in 1995.', 'A band plays in a garage today.', 'Uzay gemisi ve 2140 yılı gelecekte geçtiğini gösterir.', '1240: tarihî film.~1995 geçmişte kaldı.~Bugün geçiyor.', 'k'],
    ['Riff: "In the future, guitars will not exist." Piksel wants to disagree politely. What does Piksel say?', "I'm not sure. I think people will still play guitars.", 'You are wrong and you know nothing about it.', 'Yes, I agree with you, guitars will not exist.', 'Guitars were very cheap in the old days.', '"I\'m not sure. I think…" kibar bir karşı görüş kalıbıdır.', 'Kibar değil.~Katılıyor, karşı çıkmıyor.~Gelecekle ilgili bir görüş değil.', 'y']
  ],
  acik: [[
    '<p>Write a mini film script set in the future.</p><p>a) Write the title, the year and the place.</p><p>b) Write at least six lines of dialogue. Use "will" or "won\'t" at least twice and "might" once.</p><p>c) Add at least one action in brackets.</p>',
    '<p>Örnek:</p><p lang="en"><b>THE LAST TICKET</b>, 2076, an old concert hall.<br>LEO: Will the band come?<br>GUARD: Their holograms will come.<br>LEO: I don\'t want holograms.<br>GUARD: People won\'t leave their homes in this rain.<br>LEO: <i>(sits on the floor)</i> I will wait.<br>GUARD: They might be late.<br>LEO: They are always late.</p>',
    [[2, 'Başlık, yıl ve yer yazdım'], [6, 'En az altı replik, iki will/won\'t ve bir might kullandım'], [2, 'Ayraç içinde bir hareket yazdım']]
  ]]
});
}
