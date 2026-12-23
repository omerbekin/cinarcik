/* Okuma metinleri site için yazılmıştır. Yazım İngiliz İngilizcesidir; Amerikan karşılıkları parantezle verilir. */
{
const metin = t => `<div class="okuma" lang="en">${t}</div>`;

B2('ing', {
  kod: 'ENG.9.5', konu: 'House types, rooms and furniture', hafta: 21, ad: 'A room for one night',
  merak: 'Detached mı, semi-detached mı? Bir duvar bütün farkı yaratıyor.',
  gorev: 'Grup bir gece için kalacak yer arıyor. İlanları oku, evin türünü ve odalarını ayırt et, doğru yeri seç.',
  sahne: 'U: Make yourselves at home. Ayakkabılar kapıda kalsın.',
  etiket: [['G', 'Aynı ev türünün adı İngiliz ve Amerikan İngilizcesinde değişebilir: "terraced house" ile "row house", "block of flats" ile "apartment building" gibi.', 'MEB 2026-2027 9. sınıf İngilizce çerçeve planı, Tema 5 sözcük listesi ve İngilizce sözlükler. Okuma metinleri site için yazıldı.']],
  adim: [
    sohbet('R: "Cosy cottage with a garden." Bu ne demek?', 'P: Bahçeli, küçük bir kır evi.', 'V: Can we park the van there?', 'P: It has a garage. Yes!', 'U: Kaç oda, kaç yatak, onu sorun.'),
    kart('Types of houses', '<p><b>detached house:</b> müstakil, dört yanı boş<br><b>semi-detached house:</b> tek duvarı komşuyla ortak<br><b>terraced house:</b> yan yana sıra ev<br><b>block of flats:</b> apartman<br><b>bungalow:</b> tek katlı ev<br><b>cottage:</b> küçük kır evi<br><b>villa:</b> tatil evi, villa<br><b>penthouse:</b> en üst kattaki geniş daire</p>'),
    esle('Odalar', [['kitchen', 'yemek pişirilen yer'], ['utility room', 'çamaşır makinesinin durduğu oda'], ['dining room', 'yemek yenen oda'], ['corridor', 'odaları bağlayan geçit'], ['upstairs', 'üst kat'], ['sitting room', 'oturma odası']]),
    kart('Where do you live?', '<p><b>Where do you live?</b> I live <b>in</b> a flat.<br><b>Where does she live?</b> She live<b>s</b> in a cottage.<br><b>What type of house is it?</b> It\'<b>s</b> a bungalow.</p><p>He, she, it ile soru <b>does</b> ister, fiil yalın kalır: Where <b>does</b> he <b>live</b>? (lives değil)</p><p>Olumsuz: They <b>don\'t</b> live here. It <b>isn\'t</b> a villa.</p>'),
    tahmin('"The house shares one wall with the house next door." Hangi ev?', 'a semi-detached house', 'a detached house', 'a bungalow', 'Shares one wall: tek duvar ortak. Detached evin ortak duvarı yoktur. Bungalow ise duvarla değil kat sayısıyla ilgilidir.'),
    kart('Furniture, appliances, adjectives', '<p><b>sofa, armchair, coffee table, wardrobe</b> (gardırop), <b>bedside table</b> (komodin), <b>cupboard</b> (dolap), <b>basin</b> (lavabo)</p><p><b>fridge, freezer, oven, cooker</b> (ocak), <b>dishwasher, hoover</b> (elektrikli süpürge)</p><p><b>cushion</b> kırlent, <b>pillow</b> yastık, <b>curtains</b> perde, <b>carpet</b> halı, <b>rug</b> kilim</p><p><b>spacious</b> ferah, <b>stylish</b> şık, <b>harmonious</b> uyumlu</p>'),
    ayir('Where is it?', { 'kitchen': ['oven', 'dishwasher', 'fridge'], 'bedroom': ['wardrobe', 'pillow', 'bedside table'], 'bathroom': ['basin', 'bathtub', 'shower'] }),
    kart('Useful expressions', '<p><b>Make yourself at home!</b> Kendi evin gibi rahat ol!<br><b>Home sweet home!</b> Evim evim güzel evim!<br><b>There\'s no place like home!</b> Hiçbir yer insanın kendi evi gibi değil!<br><b>What a nice house!</b> Ne güzel bir ev!</p>'),
    ozet('Where <b>does</b> she <b>live</b>? She <b>lives</b> in a flat.', 'detached: ortak duvar yok; semi-detached: bir ortak duvar.', 'pillow yatakta, cushion koltukta.')
  ],
  test: [
    ['Where ____ your grandparents live?', 'do', 'does', 'are', 'is', 'Your grandparents = they, bu yüzden "do".', '"Does" he, she, it ile kullanılır.~"Live" yalın fiil; "are" ile kullanılmaz.~Özne çoğul ve fiil yalın.', 'r', 1],
    ['"My aunt\'s house has only one floor. There are no stairs." What type of house is it?', 'A bungalow', 'A penthouse', 'A block of flats', 'A terraced house', 'One floor, no stairs: tek katlı ev.', 'Penthouse apartmanın en üst katıdır.~Apartman çok katlıdır.~Sıra evin özelliği yan duvarlarıdır.', 'k', 1],
    ['Which one is <b>different</b>?', 'wardrobe', 'dishwasher', 'cooker', 'freezer', 'Wardrobe mobilyadır; ötekiler elektrikli ya da gazlı mutfak aletidir.', 'Dishwasher mutfak aletidir.~Cooker mutfak aletidir.~Freezer mutfak aletidir.', 'k', 1],
    ['A: What type of house is it?<br>B: ____', 'It\'s a cottage near a lake.', 'It lives in a small cottage.', 'Yes, it does.', 'They are in the garden.', '"What type" sorusu türü sorar: It\'s a…', 'Ev bir yerde "yaşamaz".~"What" sorusuna yes/no ile yanıt verilmez.~Soru yer ya da kişi sormuyor.', 'r', 1],
    ['<i>"Our flat isn\'t big, but it is bright. The sitting room and the kitchen are one room. I sleep in the small bedroom and my brother sleeps on the sofa bed."</i><br><br>Which sentence is <b>true</b>?', 'The writer doesn\'t share a bedroom.', 'The flat is spacious but very dark inside.', 'The kitchen is next to the garage.', 'There is a separate dining room and a hall.', 'Biri yatak odasında, öteki çekyatta uyuyor.', '"Isn\'t big, but it is bright": küçük ama aydınlık.~Garajdan söz edilmiyor.~Böyle bir oda metinde yok.', 'o', 2]
  ],
  ek: [
    ['Dört arkadaş ve bir minibüs için bir gecelik yer lazım. Which advert is the best?', 'Cottage, 2 bedrooms, 4 beds, garage', 'Penthouse, 1 bedroom, 2 beds, stylish terrace', 'Flat, 2 bedrooms, 4 beds, no parking', 'Villa, 1 bedroom, 3 beds, big garage and garden', 'Hem dört yatak hem araç yeri yalnız burada var.', 'İki yatak yetmez.~Araç için yer yok.~Üç yatak var, biri açıkta kalır.', 'o'],
    ['Hangi cümlede yanlış <b>yoktur</b>?', 'My cousin doesn\'t live in a detached house.', 'My cousin don\'t live in a detached house.', 'My cousin doesn\'t lives in a detached house.', 'My cousin isn\'t live in a detached house.', 'Tekil özne + doesn\'t + yalın fiil.', 'My cousin tekildir: doesn\'t.~Doesn\'t varken fiile -s gelmez.~Live fiilinin olumsuzu isn\'t ile yapılmaz.', 'r']
  ],
  acik: [
    [metin('<p>Hello, I am Deniz. I live with my grandmother in a small semi-detached house near the sea. It has two floors. Downstairs, there is a kitchen, a bathroom and a sitting room. There is a blue sofa, two old armchairs and a big rug in the sitting room. My grandmother doesn\'t like carpets because they are difficult to clean. My bedroom is upstairs. It isn\'t spacious, but I can see the boats from my window. Our neighbours, the Kayas, live on the other side of the wall. They have a noisy dog. My friends say, "What a nice house!" and I always say, "There\'s no place like home!"</p>') + '<p>Metne göre soruları <b>tam cümleyle</b> yanıtlayınız.</p><p>a) What type of house does Deniz live in?</p><p>b) What is there in the sitting room?</p><p>c) Why doesn\'t the grandmother like carpets?</p><p>d) Is Deniz\'s bedroom downstairs?</p><p>e) Metinde evin türünü gösteren ipucunu Türkçe açıklayınız.</p>',
      '<p lang="en">a) Deniz lives in a (small) semi-detached house.</p><p lang="en">b) There is a blue sofa, two old armchairs and a big rug (in the sitting room).</p><p lang="en">c) She doesn\'t like carpets because they are difficult to clean.</p><p lang="en">d) No, it isn\'t. It is upstairs.</p><p>e) Komşuları "duvarın öbür tarafında" oturuyor: ev, bir duvarını komşu evle paylaşıyor.</p>',
      [[2, 'a sorusunu tam cümleyle yanıtladım'], [2, 'Oturma odasındaki eşyaları yazdım'], [2, '"Because" ile nedeni yazdım'], [2, 'd sorusunu "No, it isn\'t" ile yanıtladım'], [2, 'Duvar ipucunu açıkladım']]],
    ['<p>Aşağıdaki bilgileri kullanarak bir evi tanıtan <b>6-8 cümlelik</b> İngilizce bir paragraf yazınız. En az bir <b>there is/are</b>, bir <b>doesn\'t</b> ve bir sıfat (spacious, stylish, harmonious) kullanınız.</p>' + CIZ.tablo(['Who', 'Emma and her parents'], ['Type', 'bungalow'], ['Place', 'a village in Wales'], ['Rooms', '2 bedrooms, kitchen, sitting room'], ['Furniture', 'big sofa, coffee table, two rugs'], ['No', 'garage']),
      '<p lang="en">Örnek: <i>Emma lives with her parents in a bungalow. Their house is in a village in Wales. There are two bedrooms, a kitchen and a sitting room. The sitting room is spacious. There is a big sofa, a coffee table and two rugs in it. The house doesn\'t have a garage. Emma likes her home very much.</i></p>',
      [[3, 'Tablodaki bilgileri doğru kullandım'], [2, 'He/she/it ile fiile -s ekledim'], [2, 'There is / there are yapısını kullandım'], [1, 'Bir olumsuz cümle kurdum'], [1, 'Bir sıfat kullandım'], [1, 'Büyük harf ve noktalamayı denetledim']]]
  ]
});

B2('ing', {
  kod: 'ENG.9.5 activities', konu: 'Activities in the house', hafta: 23, ad: 'What are you doing now?',
  merak: '"I wash the dishes" ile "I am washing the dishes" arasında bulaşık kadar fark var.',
  gorev: 'Pansiyonda iş bölümü var. Kim ne yapıyor, telefonda İngilizce anlat.',
  sahne: 'V: Everybody is working. Usta çay içiyor, o da bir iş.',
  etiket: [['G', 'Present Progressive (Continuous) "am/is/are + fiil-ing" ile kurulur; şu anda ya da bu günlerde süren eylemi anlatır.', 'MEB 2026-2027 9. sınıf İngilizce çerçeve planı, Tema 5 dil yapıları. Diyaloglar ve metinler site için yazıldı.']],
  adim: [
    sohbet('P: The phone! Where are you, Volta?', 'V: I\'m in the kitchen. I\'m washing the dishes.', 'R: She isn\'t washing. She\'s drumming on the pans.', 'V: It\'s the same thing.', 'U: Bir de masayı kurun.'),
    kart('Present Progressive', '<p>I <b>am</b> / he, she, it <b>is</b> / we, you, they <b>are</b> + fiil<b>-ing</b></p><p><b>+</b> She <b>is ironing</b> her shirt.<br><b>−</b> They <b>aren\'t watching</b> TV.<br><b>?</b> <b>Are</b> you <b>cleaning</b> your room?</p><p>Yazım: mak<b>e</b> → mak<b>ing</b>, tid<b>y</b> → tid<b>ying</b>, si<b>t</b> → si<b>tting</b></p><p>Zaman: <b>now, at the moment, at present</b></p>'),
    tahmin('"Look! The cat ____ on my drum."', 'is sleeping', 'sleeps', 'sleep', '"Look!" gözünün önünde olanı gösterir, eylem şu anda sürüyor: is + sleeping.'),
    esle('Ev işleri', [['set the table', 'masayı kurmak'], ['tidy up', 'toparlamak'], ['do the laundry', 'çamaşır yıkamak'], ['wash the dishes', 'bulaşık yıkamak'], ['make the bed', 'yatağı toplamak'], ['iron a shirt', 'gömlek ütülemek']]),
    kart('Now mı, every day mi?', '<p><b>Every day:</b> She <b>makes</b> her bed every morning.<br><b>Now:</b> She <b>is making</b> her bed now.</p><p>Soru da değişir:<br>What <b>do</b> you <b>do</b> at home in the evenings?<br>What <b>are</b> you <b>doing</b> at home now?</p><p>like, want, know, need gibi durum fiilleri genellikle -ing almaz: I <b>like</b> this room.</p>'),
    kart('Possessive adjectives', '<p>I → <b>my</b>, you → <b>your</b>, he → <b>his</b>, she → <b>her</b>, it → <b>its</b>, we → <b>our</b>, they → <b>their</b></p><p>Ali is tidying up <b>his</b> room. (Ali\'nin odası)<br>Ayşe is tidying up <b>her</b> room. (Ayşe\'nin odası)</p><p>Dikkat: <b>its</b> "onun", <b>it\'s</b> "it is" demektir.</p>'),
    ayir('Which tense?', { 'Simple Present': ['every Sunday', 'usually', 'on Mondays'], 'Present Progressive': ['now', 'at the moment', 'Look!'] }),
    ozet('Şu anda: am/is/are + -ing.', 'Her gün: yalın fiil, he/she/it ile -s.', 'his erkek, her kadın, its hayvan ya da eşya için.')
  ],
  test: [
    ['My father ____ dinner in the kitchen at the moment.', 'is preparing', 'prepares', 'are preparing', 'preparing', 'At the moment + tekil özne: is + -ing.', 'Simple Present alışkanlık anlatır.~My father tekildir, "is" gerekir.~Yardımcı fiil eksik.', 'r', 1],
    ['The children are tidying up ____ bedroom.', 'their', 'his', 'its', 'they', 'The children = they → their.', 'His tek bir erkek içindir.~Its hayvan ya da eşya içindir.~They öznedir, sahiplik bildirmez.', 'k', 1],
    ['Hangi soru şu yanıta uygundur? — <i>"I\'m ironing my shirt."</i>', 'What are you doing?', 'What do you do on Sundays?', 'Where do you iron?', 'Are you ironing your shirt every day?', 'Yanıt şu anki eylemi söylüyor.', 'Bu soru alışkanlık sorar.~Bu soru yer sorar.~Every day ile Progressive bu anlamda kullanılmaz; ayrıca yanıt yes/no olurdu.', 'y', 1],
    ['Hangi cümle <b>doğrudur</b>?', 'She usually washes the dishes, but he is washing them now.', 'She is usually wash the dishes, but he washes them now.', 'She usually washing the dishes, but he is wash them now.', 'She usually wash the dishes, but he washing them now.', 'Usually + washes (alışkanlık), now + is washing (şu an).', '"Is wash" diye bir yapı yok; now ile -ing gerekir.~İlk fiilde -es, ikincide -ing eksik ya da yanlış.~He/she fiilinde -es, now ile "is" eksik.', 'r', 2],
    ['<i>"It is seven o\'clock. Mum is setting the table. My sister usually helps her, but today she is studying for an exam. I am helping Mum."</i><br><br>Who is helping Mum now?', 'The writer', 'The sister', 'Nobody', 'The sister and the writer', '"I am helping Mum": yazan kişi.', 'Kız kardeş genelde yardım eder, bugün çalışıyor.~Yazan yardım ediyor.~Kız kardeş şu anda sınava çalışıyor.', 'o', 2]
  ],
  ek: [
    ['Telefonda biri soruyor: "Can I talk to Volta?" Volta duşta. What do you say?', 'Sorry, she\'s having a shower.', 'Sorry, she has a shower every day.', 'Sorry, he\'s having a shower.', 'Sorry, she having a shower.', 'Eylem şu anda sürüyor: she is having.', 'Alışkanlığı anlatır, neden gelemediğini açıklamaz.~Volta için "she" kullanılır.~"Is" eksik.', 'y'],
    ['Boşluklar için doğru ikili hangisidir?<br><i>"Our dog is in ____ basket. ____ sleeping."</i>', 'its / It\'s', 'it\'s / Its', 'its / Its', 'it\'s / It\'s', 'Birincisi sahiplik (its), ikincisi "it is" (It\'s).', 'İkisi yer değiştirmiş.~İkinci boşlukta "is" gerekiyor.~Birinci boşlukta sahiplik gerekiyor.', 'k']
  ],
  acik: [
    [metin('<p>Hi Leyla,</p><p>I am writing from a small guest house in the mountains. It is raining, so we are all at home. Our van is in the garage. At the moment, Usta is making tea in the kitchen. He makes tea ten times a day! Piksel is reading in the armchair, and Riff is changing the strings of the guitar. I am sitting on the rug and writing to you. Usually I don\'t write letters, but there is no internet here. The owner, Mrs Aydın, is setting the table for dinner. She says, "Make yourselves at home!" The house is old but very warm.</p><p>See you soon,<br>Volta</p>') + '<p>a) Why are they all at home? (tam cümle)</p><p>b) What is Riff doing at the moment? (tam cümle)</p><p>c) How often does Usta make tea? (tam cümle)</p><p>d) Metinden bir <b>alışkanlık</b>, bir <b>şu anda süren eylem</b> cümlesi bulup neden farklı zaman kullanıldığını Türkçe açıklayınız.</p>',
      '<p lang="en">a) They are all at home because it is raining.</p><p lang="en">b) He is changing the strings of the guitar.</p><p lang="en">c) He makes tea ten times a day.</p><p>d) Alışkanlık: "He makes tea ten times a day." Şu an: "Usta is making tea in the kitchen." Birincisi her gün yinelenen, ikincisi mektup yazılırken süren eylemdir; bu yüzden biri Simple Present, öteki Present Progressive ile kurulmuştur.</p>',
      [[2, 'a sorusunu tam cümleyle yanıtladım'], [2, 'b sorusunda is + -ing kullandım'], [2, 'c sorusunda makes kullandım'], [2, 'İki örnek cümle buldum'], [2, 'Zaman farkını açıkladım']]],
    ['<p>Ailenizin ya da bir arkadaş grubunun evde olduğu bir anı hayal ediniz. Kimin nerede, ne yaptığını anlatan <b>7-8 cümlelik</b> İngilizce bir mesaj yazınız.</p><p>En az dört Present Progressive cümlesi, bir Simple Present cümlesi, iki farklı oda ve iki possessive adjective kullanınız. Gerçek ad ve adres yazmayınız.</p>',
      '<p lang="en">Örnek: <i>Hi! It is Sunday evening and everybody is at home. My mother is reading her book in the sitting room. My father is preparing dinner in the kitchen. He usually cooks on Sundays. My brother isn\'t helping him. He is playing a computer game in his bedroom. I am setting the table. What are you doing?</i></p>',
      [[4, 'En az dört am/is/are + -ing cümlesi kurdum'], [2, 'Bir alışkanlık cümlesini Simple Present ile yazdım'], [2, 'İki oda adı kullandım'], [2, 'My, his, her gibi sözcükleri doğru kullandım']]]
  ]
});

B2('ing', {
  kod: 'ENG.9.6', konu: 'Food culture', hafta: 25, ad: 'Sweet or spicy?',
  merak: 'Tarif anlatmak neden iyi bir İngilizce alıştırmasıdır? Çünkü sıra, malzeme ve fiil aynı anda gerekir.',
  gorev: 'Güneyde bir şehirdesiniz, akşam yabancı bir grupla ortak sofra kurulacak. Yemekleri İngilizce anlat.',
  sahne: 'R: I\'m full, but I can\'t stop eating.',
  etiket: [['G', 'Program, bu temada "lahmacun" için Turkish pizza karşılığını verir; İngilizcedeki kebab ve yoghurt sözcükleri Türkçe üzerinden geçmiştir.', 'MEB 2026-2027 9. sınıf İngilizce çerçeve planı, Tema 6; Oxford ve Merriam-Webster sözlükleri. Metinler site için yazıldı.']],
  adim: [
    sohbet('P: They\'re asking: "Is it spicy or sweet?"', 'V: Which one?', 'P: The red one.', 'V: Very spicy. Tell them: water is on the table.', 'U: Yoğurt da var, onu da söyle.'),
    kart('Food words', '<p><b>Meat, fish:</b> beef sığır eti, lamb chop kuzu pirzola, duck, salmon, tuna, seafood<br><b>Vegetables:</b> aubergine patlıcan, courgette kabak, spinach ıspanak, mushroom mantar, sweetcorn mısır<br><b>Fruit:</b> pineapple, coconut<br><b>Other:</b> vinegar sirke, herbs otlar, cream krema, cereal tahıl gevreği</p><p><b>cuisine:</b> mutfak kültürü; <b>dish:</b> yemek; <b>ingredient:</b> malzeme</p>'),
    ayir('How does it taste?', { 'sweet': ['honey', 'ripe pineapple'], 'sour': ['lemon', 'vinegar'], 'salty': ['sea water', 'olives'], 'bitter': ['black coffee', 'dark chocolate'] }),
    kart('Or ile seçenek sun', '<p>Is this a local <b>or</b> an international dish? It is a local dish.<br>Do you want soup <b>or</b> salad? Soup, please.</p><p>Yanıt yes/no değil, <b>seçeneklerden biridir</b>.</p><p>Diğer sıfatlar: savoury tuzlu (tatlı olmayan), juicy sulu, creamy kremamsı, tender yumuşak, hot sıcak ya da acı.</p>'),
    tahmin('A: "Is it sweet or salty?" B: "____"', 'It\'s salty.', 'Yes, it is.', 'No, it doesn\'t.', '"Or" seçim ister. "Yes, it is" dersen hangisi olduğu yine belli olmaz.'),
    kart('Wh- soruları ve tarif', '<p><b>What are the ingredients?</b> The ingredients are eggs, milk and cheese.<br><b>How do they cook it?</b> They <b>put</b> the eggs in a pan and <b>stir</b> them.<br><b>How do you serve it?</b> We serve it with salad.</p><p><b>crack</b> (the eggs) kırmak, <b>stir</b> karıştırmak, <b>taste</b> tatmak, <b>put, cook, serve</b></p>'),
    sirala('An omelette', ['Crack three eggs into a bowl', 'Put some milk and salt in the bowl', 'Stir the eggs and the milk', 'Cook them in a hot pan', 'Serve the omelette with salad']),
    kart('Useful expressions', '<p><b>This tastes amazing!</b> Tadı harika!<br><b>What a delicious meal!</b> Ne lezzetli bir yemek!<br><b>I\'m full, but I can\'t stop eating!</b> Doydum ama duramıyorum!<br><b>You\'re good at cooking!</b> Yemek yapmada iyisin!</p><p>good <b>at</b> + isim ya da -ing: good at cook<b>ing</b></p>'),
    ozet('Or sorusuna yes/no değil, seçimle yanıt ver.', 'What malzeme, how yapılış, where yer sorar.', 'good at + -ing.')
  ],
  test: [
    ['A: Is couscous a dish or a drink?<br>B: ____', 'It is a dish.', 'Yes, it is.', 'No, it isn\'t a dish.', 'It is or a drink.', 'Or sorusu seçim ister. Kuskus bir yemektir.', 'Hangisi olduğu anlaşılmaz.~Bilgi yanlış, seçim de yapılmamış.~Cümle yapısı bozuk.', 'r', 1],
    ['____ are the ingredients of this soup? — Spinach, cream and herbs.', 'What', 'Where', 'How', 'Who', 'Yanıt malzemeleri sayıyor: What.', 'Where yer sorar.~How yapılışı sorar.~Who kişi sorar.', 'k', 1],
    ['Which one is <b>not</b> a vegetable?', 'salmon', 'aubergine', 'courgette', 'spinach', 'Salmon balıktır.', 'Aubergine patlıcandır.~Courgette kabaktır.~Spinach ıspanaktır.', 'k', 1],
    ['My uncle is very good ____ kebabs.', 'at making', 'at make', 'in making', 'for make', 'Good at + fiil-ing.', '"At" sonrasında fiil -ing alır.~Doğru edat "at".~Hem edat hem fiil biçimi yanlış.', 'r', 1],
    ['<i>"First, crack two eggs. Then add some milk and cheese. Stir them well. Don\'t add salt because the cheese is salty."</i><br><br>Why don\'t we add salt?', 'There is already salt in the cheese.', 'The eggs and the milk are too salty together.', 'The cook doesn\'t like cheese.', 'Salt is not on the table.', '"Because the cheese is salty": tuz peynirden geliyor.', 'Yumurta ve süt için böyle bir bilgi yok.~Peynir tarifte var.~Tuzun nerede olduğu söylenmiyor.', 'o', 2]
  ],
  ek: [
    ['Konuk diyor ki: <i>"I don\'t eat meat or fish, and I don\'t like spicy food."</i><br>What do you serve?', 'Mushroom pasta with cream', 'Tuna salad with lemon and herbs', 'Spicy vegetable curry with rice', 'Beef stew with aubergine', 'Et, balık ve acı yok.', 'Tuna balıktır.~Curry acı olduğu belirtilmiş.~Beef ettir.', 'o'],
    ['Which question is correct for this answer? — <i>"They cook it in a stone oven for ten minutes."</i>', 'How do they cook it?', 'How they cook it?', 'What do they cook it?', 'How does they cook it?', 'How + do + they + yalın fiil.', '"Do" eksik.~What nesneyi sorar, yapılışı değil.~They ile "do" kullanılır.', 'r']
  ],
  acik: [
    [metin('<p>Antep is a city in the south-east of Türkiye and it is famous for its cuisine. Many visitors ask, "Is the food very spicy?" Some dishes are hot, but there are also mild soups and stews. People eat lahmacun with parsley and lemon. It is thin and tender. For dessert, there is baklava. The ingredients are thin pastry, pistachio nuts, butter and syrup. It is sweet, of course, but it is not heavy when the butter is good.</p><p>Aylin works in a small bakery there. She gets up at five every day. She is good at making pastry. "Do you want one piece or two?" she asks every customer. Nobody says "one".</p>') + '<p>a) What is Antep famous for?</p><p>b) Are all the dishes in Antep spicy? Metinden kanıt yazınız.</p><p>c) What are the ingredients of baklava?</p><p>d) What is Aylin good at?</p><p>e) Son cümle ne anlatmak istiyor? Türkçe açıklayınız.</p>',
      '<p lang="en">a) Antep is famous for its cuisine.</p><p lang="en">b) No, they aren\'t. There are also mild soups and stews.</p><p lang="en">c) The ingredients are thin pastry, pistachio nuts, butter and syrup.</p><p lang="en">d) She is good at making pastry.</p><p>e) Baklava o kadar lezzetli ki kimse tek dilimle yetinmiyor.</p>',
      [[2, 'a sorusunu tam cümleyle yanıtladım'], [2, 'b sorusunda metinden kanıt yazdım'], [2, 'Malzemeleri eksiksiz yazdım'], [2, 'good at + -ing kullandım'], [2, 'Son cümlenin anlamını yorumladım']]],
    ['<p>Yöresel bir yemeği tanıtan <b>7-8 cümlelik</b> İngilizce bir metin yazınız: adı, nereye ait olduğu, malzemeleri, yapılışı (en az üç adım), tadı ve neyle servis edildiği bulunsun.</p>',
      '<p lang="en">Örnek: <i>Menemen is a traditional dish from the west of Türkiye. People usually eat it for breakfast. The ingredients are eggs, tomatoes, green peppers and oil. First, cook the peppers in a pan. Then put the tomatoes in the pan and stir them. Crack two eggs into the pan and cook for three minutes. It is hot and juicy. We serve it with fresh bread.</i></p>',
      [[2, 'Yemeği ve yöresini tanıttım'], [2, 'Malzemeleri yazdım'], [3, 'En az üç adımı sırayla anlattım'], [2, 'Tadını bir sıfatla belirttim'], [1, 'Neyle servis edildiğini yazdım']]]
  ]
});

B2('ing', {
  kod: 'ENG.9.6 festivals', konu: 'Food festivals', hafta: 26, ad: 'The festival by the river',
  merak: 'Fransa\'da bir kasaba her yıl 15.000 yumurtayla tek bir omlet yapıyor. Tava ne kadar büyük olabilir?',
  gorev: 'Grup bir yemek festivalinde sahneye çıkacak. Sunucu İngilizce soruyor: What festival is this? What are you doing now?',
  sahne: 'V: We are playing between the soup and the dessert. Best place.',
  etiket: [
    ['G', 'Fransa\'nın Bessières kasabasında 1973\'ten beri Paskalya pazartesisinde yaklaşık 15.000 yumurtayla dev omlet yapılır.', 'Lonely Planet ve Time haberleri. Geleneğin Napolyon\'a bağlanan hikâyesi ise bir anlatıdır.'],
    ['G', 'Adana\'da her yıl nisan ayında Portakal Çiçeği Karnavalı düzenlenir.', 'NTV ve Wikipedia "Orange Blossom Carnival". Bölümdeki "Orange Jam Day" ise kurgudur.']
  ],
  adim: [
    sohbet('P: The presenter is asking: "What festival is this?"', 'R: It\'s... the soup festival?', 'P: It\'s a street food festival. Read the sign!', 'V: And what are we doing?', 'P: We\'re playing at eight. Now we\'re eating.'),
    kart('Festival words', '<p><b>food fair:</b> yemek fuarı<br><b>feast:</b> ziyafet<br><b>stall:</b> tezgâh<br><b>street vendor:</b> sokak satıcısı<br><b>local / regional / international:</b> yerel / bölgesel / uluslararası<br><b>giant:</b> dev</p><p>Yemekler: noodles, tacos, falafel, burger, stew, curry, omelette, barbecue, biscuit</p>'),
    kart('Ask about a festival', '<p><b>What</b> festival is this? It\'s the Orange Festival.<br><b>Where</b> is it? It\'s <b>in</b> Adana.<br><b>When</b> is it? It\'s <b>in</b> April.<br><b>What do they cook</b> there? They cook a giant omelette.<br><b>How do they serve</b> it? They serve it with bread.</p><p>Yer ve ay için <b>in</b>; gün için <b>on</b>: on Monday.</p>'),
    tahmin('"They usually serve it with bread, but today they ____ it with rice."', 'are serving', 'serve', 'serves', 'Usually genel düzeni, "but today" geçici durumu anlatır. Geçici ve şu sıralarda süren eylem: are serving.'),
    kart('Every year mı, now mı?', '<p><b>Genel bilgi, gelenek:</b> Every year they <b>cook</b> orange jam.<br><b>Şu an:</b> Look! They <b>are cooking</b> orange jam now.</p><p>Aynı metinde ikisi birlikte olabilir: "They <b>serve</b> it with salad, but we <b>are serving</b> it with green pepper now."</p><p>Sinyal: every year, usually, always / now, at the moment, today.</p>'),
    ayir('General or now?', { 'General': ['They cook jam every April.', 'Visitors usually come by train.', 'The fair starts in the morning.'], 'Now': ['The vendor is smiling at us.', 'We are tasting the soup.', 'People are dancing in the street.'] }),
    esle('Soru ve yanıt', [['What festival is this?', 'It\'s the Omelette Festival.'], ['Where is it?', 'It\'s in France.'], ['When is it?', 'It\'s in spring.'], ['What do they cook?', 'They cook a giant omelette.'], ['What are you doing now?', 'I\'m cracking the eggs.']]),
    ozet('Gelenek: Simple Present. Şu an: Present Progressive.', 'in April, in France, on Monday.', 'Soru sözcüğü yanıtın türünü belirler.')
  ],
  test: [
    ['Look! The chef ____ a giant pizza.', 'is making', 'makes', 'make', 'are making', 'Look! şu anı gösterir, özne tekil.', 'Makes alışkanlık bildirir.~Hem zaman hem özne uyumu yanlış.~The chef tekildir.', 'r', 1],
    ['The festival is ____ May and it starts ____ Saturday.', 'in / on', 'on / in', 'at / on', 'in / at', 'Ay için in, gün için on.', 'İkisi yer değiştirmiş.~Ay için at kullanılmaz.~Gün için at kullanılmaz.', 'r', 1],
    ['A person who sells food in the street is a ____.', 'street vendor', 'local dish', 'food fair', 'photographer', 'Sokakta satış yapan kişi: street vendor.', 'Local dish yemektir.~Food fair etkinliktir.~Photographer fotoğraf çeker.', 'k', 1],
    ['A: ____<br>B: They put some butter in a big pan, then they add the eggs.', 'How do they cook it?', 'Where do they cook it every spring?', 'When do they cook it?', 'Who cooks it at the festival?', 'Yanıt yapılışı anlatıyor: How.', 'Yer sorulsaydı "in the square" gibi bir yanıt gelirdi.~Zaman bilgisi yok.~Kişi bilgisi sorulmuyor.', 'y', 1],
    ['<i>"Every summer, our town has a fish festival. People usually grill the fish, but this year it is very hot, so they are making cold salads with tuna."</i><br><br>What is different this year?', 'They aren\'t grilling the fish.', 'There isn\'t a festival in the town this summer.', 'The weather is very cold.', 'They are cooking hot soup.', 'Usually grill, but this year… salads: ızgara yerine soğuk salata.', 'Festival yapılıyor, yemek değişti.~"It is very hot" deniyor.~Soğuk salata yapıyorlar.', 'o', 2]
  ],
  ek: [
    ['Leo has €5. He doesn\'t like spicy food. Which stall is good for him?' + CIZ.tablo(['Stall', 'Food', 'Taste', 'Price'], ['1', 'curry', 'spicy', '€6'], ['2', 'falafel', 'savoury', '€4'], ['3', 'lamb chop', 'juicy', '€8'], ['4', 'tacos with chilli', 'spicy', '€4']), 'Stall 2', 'Stall 1', 'Stall 3', 'Stall 4', '€4 ve acı değil: falafel.', 'Hem pahalı hem acı.~8 avro, parası yetmez.~Fiyatı uygun ama acı.', 'o'],
    ['Hangi metin <b>doğru</b> yazılmıştır?', 'They cook jam every year. Now they are washing the oranges.', 'They are cook jam every year. Now they wash the oranges at the moment.', 'They cooks jam every year. Now they are washing the oranges.', 'They cook jam every year. Now they washing the oranges.', 'Every year + cook, now + are washing.', '"Are cook" yapısı yok; at the moment -ing ister.~They ile -s kullanılmaz.~"Are" eksik.', 'r']
  ],
  acik: [
    [metin('<p>Bessières is a small town in the south-west of France. Every year, on Easter Monday, people there make a giant omelette. They use about 15,000 eggs! The volunteers wear white clothes and tall hats. First, they crack the eggs. It takes more than an hour. Then they pour the eggs into a very big pan and stir them with long wooden spoons. They serve the omelette with bread, and it is free for everybody.</p><p>This is a phone call from the festival: "Hi! I am standing near the pan. The cooks are stirring the eggs now and a band is playing. It smells amazing. Are you coming?"</p>') + '<p>a) When do people make the giant omelette?</p><p>b) How do they stir the eggs?</p><p>c) What are the cooks doing during the phone call?</p><p>d) Is the omelette expensive? Nasıl anladınız?</p><p>e) Birinci paragrafta Simple Present, ikincide Present Progressive kullanılmasının nedenini Türkçe açıklayınız.</p>',
      '<p lang="en">a) They make it (every year) on Easter Monday.</p><p lang="en">b) They stir them with long wooden spoons.</p><p lang="en">c) They are stirring the eggs.</p><p lang="en">d) No, it isn\'t. It is free for everybody.</p><p>e) Birinci paragraf her yıl yinelenen bir geleneği, ikinci paragraf telefon konuşması sırasında süren eylemleri anlatıyor.</p>',
      [[2, 'a sorusunu tam cümleyle yanıtladım'], [2, 'b sorusunu tam cümleyle yanıtladım'], [2, 'c sorusunda are + -ing kullandım'], [2, 'd sorusunda "free" ipucunu gösterdim'], [2, 'Zaman farkını açıkladım']]],
    ['<p>Tablodaki kurgu festival için <b>8 cümlelik</b> İngilizce bir tanıtım yazısı yazınız. İlk bölümde genel bilgi (Simple Present), son iki cümlede festival alanından canlı anlatım (Present Progressive) olsun.</p>' + CIZ.tablo(['Festival', 'Orange Jam Day'], ['Where', 'a small town in Türkiye'], ['When', 'April, Sunday'], ['Food', 'orange jam, orange cake'], ['Activities', 'cook, taste, listen to music']),
      '<p lang="en">Örnek: <i>Orange Jam Day is a local food festival. It is in a small town in Türkiye. It is on a Sunday in April. People cook orange jam and orange cake in the square. The ingredients of the jam are oranges, sugar and lemon. Visitors taste the jam and listen to music. Look! The children are washing the oranges now. A street vendor is giving us some cake.</i></p>',
      [[2, 'Yer ve zamanı doğru edatla yazdım'], [2, 'Yemek ve malzemeden söz ettim'], [3, 'Genel bilgiyi Simple Present ile yazdım'], [3, 'Son iki cümleyi Present Progressive ile yazdım']]]
  ]
});
}
