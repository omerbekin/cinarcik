# Garaj 9

9. sınıf (Anadolu Lisesi) için hikâyeli, oyunlu çalışma sitesi: yılın tamamı, iki dönem (36 hafta). 9 ders, 161 bölüm, 805 test sorusu ve yalnız tekrarda gelen 322 soru; yazılılar için 223 açık uçlu soru ve 51 işlem türü.

`index.html` dosyasını tarayıcıda açmak yeterli; derleme adımı yok.

- `data/`: ders içerikleri. Test sorusu biçimi: `[soru, doğru, yanlış, yanlış, yanlış, açıklama]`; şıklar ekranda karıştırılır.
- `data/yazili/`: yazılı hazırlığı. Biçimler `00-yardimci.js` başında anlatılır. Her açık uçlu sorunun puanlama maddeleri toplam 10 eder. Yeni soru dersin listesinin sonuna eklenir; araya eklemek kayıtlı puanları kaydırır.
- `data/ogren/`: her yanlış şıkkın arkasındaki hata, soruların zorluk düzeyi ve tekrar soruları. Biçim `00-yardimci.js` başında. Yanlışların sırası test dizisindeki sırayla aynıdır; şık değişirse nedeni de değiştirilir.
- `data/donem2/`: 2. dönem içeriği (19. hafta ve sonrası). Burada bir bölümün anlatımı, testi, tekrar ve yazılı soruları, etiketi ve hikâye satırları tek nesnede durur; biçim `00-yardimci.js` başında. Yeni bölüm dersin dosyasının sonuna eklenir.
- `js/motor.js`: öğrenme durumları (boya bekliyor, öğrenildi, kalıcı), 1-3-7-16-35 günlük tekrar, sınava göre kısalma, zorluk ayarı ve günün en fazla 3 görevi. Ekran çizmez. `js/tamirhane.js`: tekrar ekranları.
- `data/ogren/konular.js`: bölümlerin gerçek konu adı; okul ayarı ve rapor bunu yazar.
- `data/ogren/turler.js`: her yanlış şıkkın türü (kavram, kural, işlem, eksik okuma, yorum). Haftalık rapor bunları sayar; şık değişirse harfi de değiştirilir.
- `js/okul.js`: okul ayarı (sınıfın bulunduğu konu, öğretmenin sırası, sınav tarihi). `js/rapor.js`: haftalık rapor. Otomatik puanlanan sorular ile öğrencinin kendi puanladıkları ayrı tutulur. Günlük kayıt 120 gün saklanır.
- `data/hikaye/etiket.js`: bölümlerdeki iddialar, gerçek mi rivayet mi, kaynak notuyla. Yeni bir tarih ya da bilim olayı eklenirse buraya da satır eklenir.
- `data/hikaye/sezon1.js`: 1. sezonun görevleri, kararları ve perdeleri. Perdeler biten bölüm sayısıyla açılır; hiçbir karar bölüm kapatmaz. Karar ve şık sırası değişirse kayıtlı seçimler kayar.
- `data/hikaye/sezon2.js`: 2. sezonun kararları ve perdeleri. Yalnız 2. dönem bölümlerinin sayısıyla açılır; 1. sezonun sayımını değiştirmez.
- `js/hikaye.js`: hikâye ekranları ve konser afişi. `js/araba.js`: tuğla otomobil; motor, jant, lastik, logo ve sponsor kararları çizime yansır; 2. sezonda rota, yük ve rüzgârlık da. Her sezonun kendi afişi vardır.
- `js/oyunlar.js`: simülasyonlar, `js/ses.js`: gitar sesi, `js/kayit.js`: kayıt ve yedek, `js/yazili.js`: yazılı ekranları, `js/uygulama.js`: sayfalar.
- İlerleme yalnızca tarayıcıda, `garaj9` anahtarıyla saklanır; hiçbir yere gönderilmez. Bölüm kimlikleri (`mat-1` gibi) değişirse kayıt kaybolur.
- Sınav tarihleri `js/yazili.js` içindeki `TAKVIMLER` nesnesindedir (MEB duyurusu, 22 Aralık 2026). 2. dönemde yalnız ülke geneli edebiyat sınavının günü (7 Nisan 2027) bellidir; diğerlerini öğrenci girer. 26 Nisan 2027'den sonra ekranlar 2. dönemin 2. yazılılarına geçer (`js/okul.js` içindeki `sinav`). Hafta numaraları ve tatiller `js/okul.js` başındadır.
