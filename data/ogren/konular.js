/* Bölümlerin ders kitabındaki karşılığı. Okul ayarı ve haftalık rapor bölüm adı yerine bunu yazar. */
`mat-1 Üslü ifadeler ve bilimsel gösterim
mat-2 Köklü ifadeler
mat-3 Sayı aralıkları
mat-4 Sayı kümeleri ve özellikleri
mat-5 Özdeşlikler
mat-6 Doğrusal fonksiyonlar
mat-7 Mutlak değer fonksiyonları
mat-8 Denklem ve eşitsizlik problemleri
mat-9 Üçgende açı ve kenar özellikleri
mat-10 Geometrik dönüşümler
mat-11 Üçgende eşlik ve benzerlik
fiz-1 Fizik bilimi ve alt dalları
fiz-2 Fiziğe yön verenler ve kariyer
fiz-3 Temel ve türetilmiş nicelikler
fiz-4 Vektörler
fiz-5 Doğadaki temel kuvvetler
fiz-6 Yol, yer değiştirme, sürat ve hız
fiz-7 Hareketin türleri
fiz-8 Katı basıncı
kim-1 Kimya bilimi ve alt disiplinleri
kim-2 Laboratuvar güvenliği
kim-3 Atom teorileri ve atomun yapısı
kim-4 Elektron dizilimi ve orbitaller
kim-5 Periyodik tablo ve yer bulma
kim-6 İyonlar ve periyodik özellikler
kim-7 Metalik ve iyonik bağ
kim-8 Kovalent bağ ve Lewis gösterimi
biy-1 Biyoloji tarihi ve bilimin doğası
biy-2 Bilimsel araştırma ve etik
biy-3 Canlıların ortak özellikleri ve virüsler
biy-4 Su ve mineraller
biy-5 Karbonhidratlar ve lipitler
biy-6 Proteinler ve enzimler
biy-7 Nükleik asitler ve vitaminler
ede-1 Edebî dil, imge ve sembol
ede-2 Şiirde ahenk ve söz sanatları
ede-3 Deneme ve betimleme
ede-4 Mülakat ve düşünceyi geliştirme
ede-5 Hikâye ve anlatıcı
ede-6 Anı ve İstiklal Marşı
ede-7 Ses olayları
tar-1 Tarihin doğası
tar-2 Tarih araştırması ve kaynaklar
tar-3 Dijital tarih
tar-4 Tarım devrimi ve ilk yerleşmeler
tar-5 Eski Çağ'da yönetim
tar-6 Eski Çağ'da hukuk
cog-1 Coğrafyanın konusu ve bölümleri
cog-2 Harita, ölçek ve izohips
cog-3 Türkiye'nin konumu ve yerel saat
cog-4 GPS, uzaktan algılama ve CBS
cog-5 Hava durumu ve iklim
cog-6 İklim sistemi, sıcaklık ve yağış
cog-7 İklim tipleri
cog-8 İklim değişikliği
ing-1 Countries, nationalities, to be ve can
ing-2 Daily routines, simple present
ing-3 Appearance and personality, too ve enough
ing-4 Jobs, at / in / on
din-1 İnsan, fıtrat ve bilgi yolları
din-2 Dua, tövbe ve Rum suresi
din-3 İmanın esasları
din-4 Bakara suresi 177 ve imanın faydaları
din-5 İbadetin kapsamı ve ilkeleri`.split('\n').forEach(s => { const i = s.indexOf(' '); BOLUM.find(b => b.id === s.slice(0, i)).konu = s.slice(i + 1); });
