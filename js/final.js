// Final sınavı: 25 soru, beş günden 5'er. Sitede ve basılı kitapçıkta aynı sorular.
// d: doğru seçeneğin sırası (0'dan). Sitede seçenekler karıştırılmaz; soru sırası karıştırılır.
const FINAL = {
baslik: 'Pardus Öğretmen Eğitimi – Final Sınavı',
sure: 40, // dakika
sorular: [
// 1. gün
{ g: 1, s: 'Özgür yazılımın dört özgürlüğünden biri hangisidir?', c: ['Programı yalnızca kurumda kullanmak', 'Programın kaynak kodunu inceleyip değiştirebilmek', 'Programı ücretsiz indirmek', 'Programı reklamsız kullanmak'], d: 1 },
{ g: 1, s: 'Okullardaki etkileşimli tahtalarda kurulu olan Pardus sürümü hangisidir?', c: ['Pardus ETAP', 'Pardus Sunucu', 'Pardus MEB LAB', 'Pardus Ahtapot'], d: 0 },
{ g: 1, s: 'İndirilen ISO dosyasının bozuk olmadığını nasıl anlarız?', c: ['Dosya boyutuna bakarak', 'MD5 (sağlama) değerini depodaki değerle karşılaştırarak', 'Dosyayı açıp içine bakarak', 'Dosya adını kontrol ederek'], d: 1 },
{ g: 1, s: 'Rufus ile Pardus kurulum belleği hazırlarken hangi yazma kipi seçilmelidir?', c: ['ISO kipi', 'DD kipi', 'FAT32 kipi', 'Hızlı biçimlendirme'], d: 1 },
{ g: 1, s: 'Kurulum belleği takılı olmasına rağmen bilgisayar bellekten açılmıyorsa önce neye bakılır?', c: ['BIOS/UEFI’de açılış sırası ve Secure Boot ayarlarına', 'Ekran kartı sürücüsüne', 'İnternet bağlantısına', 'Klavye diline'], d: 0 },
// 2. gün
{ g: 2, s: 'İnternet varken öğretmenin tahtaya en hızlı giriş yolu hangisidir?', c: ['Ortak Öğretmen hesabı', 'EBA mobil uygulamasıyla karekod okutmak', 'Etap Yetkili hesabı', 'Misafir hesabı'], d: 1 },
{ g: 2, s: 'USB anahtar hazırlanırken internet ne zaman gerekir?', c: ['Her girişte', 'Yalnızca kayıt sırasında', 'Hiçbir zaman', 'Yalnızca belleği çıkarırken'], d: 1 },
{ g: 2, s: 'USB anahtarınızı kaybettiniz. İlk ne yapmalısınız?', c: ['Tahtayı biçimlendirmek', 'ETA USB Kaydedici’de belleğin hesapla bağını kaldırmak', 'Yeni bellek almak, başka bir şey yapmamak', 'EBA şifremi arkadaşıma vermek'], d: 1 },
{ g: 2, s: 'Hem Windows hem Pardus’ta kullanılacak, 4 GB’tan büyük dosya taşıyacak bellek için en uygun biçim hangisidir?', c: ['EXT4', 'FAT32', 'exFAT', 'BTRFS'], d: 2 },
{ g: 2, s: 'Bellek işi bitince doğru davranış hangisidir?', c: ['Belleği hemen çekmek', 'Çıkar (⏏) düğmesine basıp sonra çekmek', 'Tahtayı kapatıp çekmek', 'Belleği biçimlendirip çekmek'], d: 1 },
// 3. gün
{ g: 3, s: 'Pardus Kalem’de PDF üzerine yazılanlar hangi uzantıyla kaydedilir?', c: ['.pdf', '.pen', '.docx', '.png'], d: 1 },
{ g: 3, s: 'Pardus Kalem’de PDF’in sayfaları arasında oklarla geçince önceki sayfanın çizimi ne olur?', c: ['Silinir', 'O sayfada kalır', 'Yeni sayfaya taşınır', 'Kalem kapanır'], d: 1 },
{ g: 3, s: 'Tahtada dokunulan yer ile işaretin yeri kayıyorsa ne yapılır?', c: ['Tahta yeniden kurulur', 'Kalibrasyon yeniden yapılır', 'Ekran parlaklığı azaltılır', 'Kalem değiştirilir'], d: 1 },
{ g: 3, s: 'Sınav sırasında öğrencilerin YouTube’u açmasını engellemek için hangi araç kullanılır?', c: ['Gece Işığı', 'Sınırlı Erişim', 'Ekran Karartma', 'Sayaç'], d: 1 },
{ g: 3, s: 'Öğrencilerin telefonlarını tahta üzerinden internete bağlamak için tahtada hangisi açılır?', c: ['Bluetooth', 'Kablosuz Erişim Noktası', 'Sınırlı Erişim', 'Ekran paylaşımı'], d: 1 },
// 4. gün
{ g: 4, s: 'ETA Kayıt’ın görevi nedir?', c: ['Öğrenci yoklaması almak', 'Tahtayı okula ve merkezî yönetime (LiderAhenk) kaydetmek', 'EBA şifresini sıfırlamak', 'Yazıcı kurmak'], d: 1 },
{ g: 4, s: 'Pardus’ta program kurarken ilk tercih hangisi olmalıdır?', c: ['İnternetten bulunan .exe dosyası', 'Pardus Mağaza (resmî depo)', 'Tanımadığımız bir sitedeki kurulum betiği', 'Windows CD’si'], d: 1 },
{ g: 4, s: 'Microsoft Office’in Calibri yazı tipiyle aynı genişlikteki özgür karşılığı hangisidir?', c: ['Carlito', 'Arial', 'Comic Sans', 'Ubuntu'], d: 0 },
{ g: 4, s: 'Yayınevinin .exe programı tahtada açılmıyor. Doğru yol hangisidir?', c: ['Tahtaya Windows kurmak', 'Yayınevinden Pardus (.deb) sürümünü istemek ya da Mağaza’da karşılığını aramak', 'Programı başka bir tahtadan kopyalamak', 'Tahtayı fabrika ayarlarına döndürmek'], d: 1 },
{ g: 4, s: 'Tahta açılmıyor ve GRUB ekranında kalıyor. Kurulum belleğindeki hangi araç kullanılır?', c: ['Başlangıç Onarma', 'Disk Kalıbı Yazıcı', 'ETA USB Kaydedici', 'Pardus Mağaza'], d: 0 },
// 5. gün
{ g: 5, s: 'Terminalde “ogretmen is not in the sudoers file” hatası ne anlama gelir?', c: ['Komut yanlış yazıldı', 'Öğretmen hesabının yönetici (sudo) yetkisi yok', 'İnternet bağlantısı yok', 'Disk dolu'], d: 1 },
{ g: 5, s: 'Bir program ekranda donduğunda terminalden kapatmak için hangisi kullanılır?', c: ['pkill', 'mkdir', 'ls', 'pwd'], d: 0 },
{ g: 5, s: '“Komut bulunamadı” mesajı genellikle neyi gösterir?', c: ['Bilgisayar bozuldu', 'O program bilgisayarda kurulu değil', 'İnternet yok', 'Tahta kayıtlı değil'], d: 1 },
{ g: 5, s: 'Bir .sh betiğini çalıştırabilmek için önce ne yapılır?', c: ['chmod +x ile çalıştırma izni verilir', 'Dosya adı değiştirilir', 'Dosya silinip yeniden oluşturulur', 'Bilgisayar yeniden başlatılır'], d: 0 },
{ g: 5, s: 'Sorun çözmede ilk adım hangisidir?', c: ['Hemen yeniden kurmak', 'Belirtiyi ve hata mesajını dikkatle okuyup not etmek', 'Rastgele ayarları değiştirmek', 'Diski biçimlendirmek'], d: 1 }
]
};
