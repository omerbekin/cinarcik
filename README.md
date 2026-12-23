# Garaj 9

9. sınıf (Anadolu Lisesi) 1. dönem dersleri için hikâyeli, oyunlu çalışma sitesi. 9 ders, 64 bölüm, 320 test sorusu; yazılılar için 107 açık uçlu soru ve 21 işlem türü.

`index.html` dosyasını tarayıcıda açmak yeterli; derleme adımı yok.

- `data/`: ders içerikleri. Test sorusu biçimi: `[soru, doğru, yanlış, yanlış, yanlış, açıklama]`; şıklar ekranda karıştırılır.
- `data/yazili/`: yazılı hazırlığı. Biçimler `00-yardimci.js` başında anlatılır. Her açık uçlu sorunun puanlama maddeleri toplam 10 eder. Yeni soru dersin listesinin sonuna eklenir; araya eklemek kayıtlı puanları kaydırır.
- `js/oyunlar.js`: simülasyonlar, `js/ses.js`: gitar sesi, `js/kayit.js`: kayıt ve yedek, `js/yazili.js`: yazılı ekranları, `js/uygulama.js`: sayfalar.
- İlerleme yalnızca tarayıcıda, `garaj9` anahtarıyla saklanır; hiçbir yere gönderilmez. Bölüm kimlikleri (`mat-1` gibi) değişirse kayıt kaybolur.
- Sınav tarihleri `js/yazili.js` içindeki `TAKVIM` nesnesindedir (MEB duyurusu, 22 Aralık 2026).
