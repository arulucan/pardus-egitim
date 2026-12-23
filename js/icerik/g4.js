// 4. gün: Kayıt, Programlar, Ayarlar ve Sorunlar
const _K4 = [
  ['Pardus Mağaza (web)', 'https://apps.pardus.org.tr', 'Mağazadaki programların web hâli; Pardus Uyumlu Uygulamalar listesi tahtanın masaüstünde'],
  ['Pardus ETAP Rehber – Sık sorulan sorular', 'https://rehber.etap.org.tr/sikca-sorulan-sorular', 'Tahtadaki ETA Yardım ile aynı'],
  ['FATİH PYS', 'https://fatihpys.eba.gov.tr', 'Resmî arıza kaydı (okul BT sorumlusu açar)']
];
const _G4D1 = [
{ id: 'k1', ad: 'ETA Kayıt neden ve nasıl?', slayt: [3, 4],
soru: 'Kayıtsız bir tahta da çalışıyor. Öyleyse kaydı neden yapıyoruz?',
cevap: 'Kayıt tahtayı okula ve merkezi yönetime bağlar: envanterde sayılır, güncellemeler ulaşır, arızada yeri bilinir.',
icerik: `
<ul class="m"><li><b>Envanter:</b> kayıtlı tahta okulun envanterinde görünür.</li>
<li><b>Güncelleme:</b> merkezi güncellemeler ve ayarlar kayıtlı tahtaya ulaşır.</li>
<li><b>Destek:</b> arızada tahtanın hangi okulda, hangi sınıfta olduğu bilinir.</li></ul>
<div class="ipucu"><b>KAVRAM · LiderAhenk</b>Pardus'un merkezi yönetim sistemi: Lider sunucu, Ahenk tahtadaki istemcidir.</div>
<h2>Beş adım</h2>
<div class="adim"><div class="n">1</div><div>Tahta internete bağlı olsun.</div></div>
<div class="adim"><div class="n">2</div><div>Menü › <b>eta kayıt</b>.</div></div>
<div class="adim"><div class="n">3</div><div>Kurumu seçin: <b>Okul Kodu ile Kaydet</b> (kurum kodu MEBBİS'ten) ya da Seçerek Kaydet (il, ilçe, kurum).</div></div>
<div class="adim"><div class="n">4</div><div>Kurum Bilgileri'nde okul adı ve kodunu kontrol edin.</div></div>
<div class="adim"><div class="n">5</div><div><b>Bu Tahtayı Kaydet</b>: yetkili hesap ister, BT sorumlusu yapar.</div></div>
<div class="uyari"><b>DİKKAT</b>Eğitimde Kaydet'e basılmaz; eğitim tahtası yanlış okula kaydolur.</div>`,
sorular: [
{ tip: 'sirala', s: 'ETA Kayıt adımlarını sıraya koyun.', ogeler: ['İnternete bağlan', 'Menüden ETA Kayıt’ı aç', 'Kurumu seç', 'Kurum bilgilerini kontrol et', 'Bu Tahtayı Kaydet (BT sorumlusu)'], a: 'Son adım yetkili hesap ister.' },
{ tip: 'coktan', s: 'ETA Kayıt’ın tahtaya en önemli katkısı hangisidir?', c: ['Tahtayı hızlandırır', 'Tahtayı okula ve merkezi yönetime bağlar', 'Virüslerden korur', 'Ekranı parlatır'], d: 1, a: 'Envanter, güncelleme ve destek bu bağla yürür.' }
]},
{ id: 'k2', ad: 'Okul listede yoksa', slayt: [5],
soru: 'ETA Kayıt’ta okulunuz listede çıkmıyor. Ne yaparsınız?',
cevap: 'İl, ilçe, okul adı ve kurum kodunu bilgi@pardus.org.tr adresine yazarsınız; okul eklenince kayıt yeniden denenir.',
icerik: `
<div class="adim"><div class="n">1</div><div>İl, ilçe, okul adı ve kurum kodunu eksiksiz hazırlayın.</div></div>
<div class="adim"><div class="n">2</div><div><b>bilgi@pardus.org.tr</b> adresine yazın; konu: ETA Kayıt okul listesi.</div></div>
<div class="adim"><div class="n">3</div><div>Okul listeye eklenince kaydı yeniden deneyin.</div></div>
<div class="ipucu"><b>İPUCU</b>E-postayı okul adına BT sorumlusu ya da okul idaresi göndersin; aynı okul için birden çok kişinin yazması işi hızlandırmaz.</div>`,
sorular: [
{ tip: 'coktan', s: 'Okul listede yoksa kime yazılır?', c: ['bilgi@pardus.org.tr', 'EBA destek', 'Tahta üreticisi', 'Okul aile birliği'], d: 0, a: 'Pardus ekibi okulu listeye ekler.' }
]}
];
const _G4D2 = [
{ id: 'k1', ad: 'Program nereden kurulur?', slayt: [6, 7, 8],
soru: 'Mağaza’da bir programın yanında “Aç” yazıyor. Ne anlama gelir?',
cevap: 'Program zaten kurulu. “Yükle” yazıyorsa kurulu değildir; yükleme yönetici parolası ister.',
icerik: `
<table><tr><th>Nereden</th><th>Kim için</th><th>Ne işe yarar</th></tr>
<tr><td>Pardus Uyumlu Uygulamalar</td><td>Herkes</td><td>MEB'in “Pardus'ta çalışır” listesi; ilk bakılacak yer</td></tr>
<tr><td><b>Pardus Mağaza</b></td><td>Herkes</td><td>İlk tercih: arama, yükleme, kaldırma</td></tr>
<tr><td>Synaptic</td><td>BT sorumlusu</td><td>Bütün paketler: yazı tipi, sürücü, kütüphane; bozuk paket onarımı</td></tr></table>
<ul class="m"><li>Mağaza ile Synaptic aynı anda açık olmaz: ikisi aynı paket kilidini kullanır.</li>
<li>Synaptic › Düzen › <b>Bozuk Paketleri Onar</b>: yarıda kalan kurulumdan sonra ilk çare.</li></ul>`,
sorular: [
{ tip: 'coktan', s: 'Program ararken önce nereye bakılır?', c: ['Rastgele bir indirme sitesi', 'Pardus Uyumlu Uygulamalar listesi ve Pardus Mağaza', 'Synaptic’te terminal', 'Windows’tan .exe'], d: 1, a: 'Sıra hep aynı: önce Pardus’un kendi kaynakları.' },
{ tip: 'coktan', s: 'Mağaza açılmıyor, “kilit” hatası veriyor. Olası neden?', c: ['Synaptic açık', 'İnternet çok hızlı', 'Ekran kalibrasyonu', 'Gece Işığı açık'], d: 0, a: 'İkisi aynı paket kilidini kullanır.' }
]},
{ id: 'k2', ad: 'Yazı tipleri: Word belgesi neden kayar?', slayt: [9, 10],
soru: 'Windows’ta hazırlanmış Word belgesi tahtada kaymış görünüyor. İlk şüpheli ne?',
cevap: 'Yazı tipi. Calibri yerine ölçüleri aynı Carlito, Cambria yerine Caladea kullanılır; Arial gibi temel yazı tipleri ttf-mscorefonts-installer ile gelir.',
icerik: `
<ul class="m"><li><b>ttf-mscorefonts-installer:</b> Arial, Times New Roman, Courier New, Verdana… ETAP 25 tahtalarda kurulu geliyor.</li>
<li><b>fonts-crosextra-carlito:</b> Calibri'nin ölçüleri aynı karşılığı; Caladea da Cambria'nın.</li>
<li>Mağaza'da “Aç”, Synaptic'te yeşil kare: kurulu demektir.</li></ul>`,
sorular: [
{ tip: 'eslestir', s: 'Microsoft yazı tipini Pardus karşılığıyla eşleştirin.', sol: ['Calibri', 'Cambria'], sag: ['Carlito', 'Caladea'], d: [0, 1], a: 'Ölçüleri aynı olduğu için sayfa düzeni kaymaz.' }
]},
{ id: 'k3', ad: 'Ofis paketleri ve ArtCraft', slayt: [11, 12, 13, 14, 15, 16, 17],
soru: 'Bir öğretmen “Pardus’ta Word yok mu?” diye soruyor. Ne cevap verirsiniz?',
cevap: 'Word’ün Linux sürümü yok. Tahtada LibreOffice hazır; ArtCraft’ın WordCraft ve GridCraft’ı .docx ve .xlsx açıp kaydediyor.',
icerik: `
<table><tr><th>Paket</th><th>Nereden</th><th>Not</th></tr>
<tr><td><b>LibreOffice</b></td><td>Hazır; Mağaza ya da libreoffice.org (Linux DEB)</td><td>Önerilen; resmî yazışmada kullanılır</td></tr>
<tr><td><b>ArtCraft</b> (WordCraft, GridCraft, DeckCraft, PdfCraft)</td><td>getartcraft.com › .deb › Paket Kurucu</td><td>0.x sürüm; .docx ve .xlsx açıp kaydediyor, yazdırma çalışıyor</td></tr>
<tr><td>WPS, ONLYOFFICE</td><td>Mağaza'da yok; yalnız Bazaar</td><td>Bilgi amaçlı; WPS “Çok Riskli”</td></tr></table>
<ul class="m"><li>LibreOffice'te paylaşılacak belge için <b>PDF olarak dışa aktar</b>.</li>
<li><b>PdfCraft:</b> doldur ve imzala, birleştir, sayfa düzenle, metin tanıma.</li>
<li><b>.deb</b> Debian ailesinin kurulum paketidir (Windows'taki .msi gibi); RPM Red Hat ailesi içindir.</li></ul>
<div class="uyari"><b>KURAL</b>Resmî ya da kişisel veri içeren belgede riskli işaretli program kullanılmaz.</div>`,
sorular: [
{ tip: 'coktan', s: 'Tahtada hazır gelen ofis paketi hangisidir?', c: ['Microsoft Office', 'LibreOffice', 'WPS Office', 'ONLYOFFICE'], d: 1, a: 'Diğerleri ihtiyaca göre ve okul kuralıyla.' },
{ tip: 'coktan', s: 'Pardus için LibreOffice indirirken hangi paket seçilir?', c: ['RPM', 'DEB', 'EXE', 'DMG'], d: 1, a: 'Pardus Debian ailesindendir.' },
{ tip: 'eslestir', s: 'ArtCraft uygulamasını karşılığıyla eşleştirin.', sol: ['WordCraft', 'GridCraft', 'DeckCraft'], sag: ['Word', 'Excel', 'PowerPoint'], d: [0, 1, 2], a: 'Hepsi ArtCraft Launcher’dan kurulur.' }
]},
{ id: 'k4', ad: 'Flathub, AppImage ve branş programları', slayt: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
soru: 'İnternetten bir .AppImage indirdiniz, çift tıklayınca açılmıyor. Neden?',
cevap: 'Çalıştırma izni yok. Sağ tık › Özellikler › İzinler › program olarak çalıştırmaya izin verin.',
icerik: `
<ul class="m"><li><b>Flathub / Bazaar:</b> Mağaza'da olmayan programlar; ilk kurulum 1 GB'ı aşabilir, yalnız yönetici kontrolünde. Bazaar'daki risk etiketini okuyun.</li>
<li><b>AppImage:</b> kurulum istemeyen tek dosyalık program. Çalıştırma izni verilir; Mağaza'daki AppImage Başlatıcı menüye ekler.</li></ul>
<h2>Branşa göre (Synaptic'te aranacak ad)</h2>
<table><tr><th>Branş</th><th>Programlar</th></tr>
<tr><td>Matematik</td><td>kig, kmplot, kbruch, kalgebra</td></tr>
<tr><td>Fen</td><td>kalzium, step, avogadro, stellarium</td></tr>
<tr><td>Sosyal, coğrafya</td><td>marble, kgeography</td></tr>
<tr><td>Türkçe, yabancı dil</td><td>ktouch, parley, anki, kwordquiz</td></tr>
<tr><td>Müzik</td><td>musescore, solfege, audacity, hydrogen</td></tr>
<tr><td>Görsel sanatlar</td><td>krita, gimp, inkscape</td></tr>
<tr><td>Okul öncesi, ilkokul</td><td>gcompris-qt, tuxpaint, tuxmath</td></tr>
<tr><td>Bilişim</td><td>kturtle, thonny, arduino</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'Programı branşıyla eşleştirin.', sol: ['Kig', 'Kalzium', 'MuseScore', 'GCompris'], sag: ['Matematik', 'Fen', 'Müzik', 'İlkokul'], d: [0, 1, 2, 3], a: 'Hepsi açık kaynak ve ücretsiz.' },
{ tip: 'coktan', s: 'AppImage dosyası açılmıyorsa ne yapılır?', c: ['Silinir', 'Program olarak çalıştırma izni verilir', 'Windows kurulur', 'USB biçimlendirilir'], d: 1, a: 'Terminal karşılığı: chmod u+x dosya.AppImage' },
{ tip: 'acik', s: 'Kendi branşınızdan bir programı derste nasıl kullanırdınız? Kısaca yazın.' }
]},
{ id: 'k5', ad: '.exe, çalıştırma izni ve terminal karşılığı', slayt: [29, 30, 31],
soru: 'Yayınevinin DVD’sindeki .exe tahtada açılmıyor. Tahtaya Windows mu kurulur?',
cevap: 'Hayır. Önce .deb sürümüne ya da Mağaza’daki karşılığına bakılır; Wine’ı BT sorumlusu dener; olmazsa yayınevinden Pardus sürümü istenir.',
icerik: `
<div class="adim"><div class="n">1</div><div>Yayınevinin sitesinde Pardus ya da Debian (.deb) sürümü var mı?</div></div>
<div class="adim"><div class="n">2</div><div>Mağaza'da aynı işi gören özgür program var mı?</div></div>
<div class="adim"><div class="n">3</div><div>Wine denensin mi? Bazı .exe'ler çalışır, garanti yoktur; BT sorumlusu dener.</div></div>
<div class="adim"><div class="n">4</div><div>Yayınevine yazıp Pardus uyumlu sürüm isteyin; Z-Kitap için de aynı yol.</div></div>
<div class="ipucu"><b>ÇALIŞTIRMA İZNİ YOK</b>Neden çoğunlukla USB'nin biçimidir: FAT32 ve NTFS izin tutmaz. Dosyayı tahtaya kopyalayıp izin verin ya da belleği EXT4 yapın (EXT4 bellek Windows'ta açılmaz).</div>
<table><tr><th>İş</th><th>Pardus (Uçbirim)</th><th>Windows</th></tr>
<tr><td>Güncelleme</td><td><code>sudo apt update</code> · <code>sudo apt upgrade</code></td><td><code>winget upgrade --all</code></td></tr>
<tr><td>.deb kurmak</td><td><code>sudo apt install ./paket.deb</code></td><td><code>msiexec /i paket.msi</code></td></tr>
<tr><td>Bozuk paket</td><td><code>sudo apt --fix-broken install</code></td><td>—</td></tr></table>
<p class="kucuk">Öğretmen hesabında sudo yetkisi yoktur: “ogretmen is not in the sudoers file” yanıtı gelir.</p>`,
sorular: [
{ tip: 'sirala', s: '.exe açılmadığında izlenecek sırayı koyun.', ogeler: ['.deb sürümüne bak', 'Mağaza’da karşılık ara', 'BT sorumlusu Wine’ı dener', 'Yayınevinden Pardus sürümü iste'], a: 'Resmî olmayan sitelerden .exe indirilmez.' },
{ tip: 'coktan', s: '“Çalıştırma izni yok” uyarısının en sık nedeni?', c: ['Tahtanın eski olması', 'USB belleğin FAT32 ya da NTFS olması', 'İnternetin kesilmesi', 'Yanlış saat'], d: 1, a: 'Bu biçimler çalıştırma iznini saklamaz.' }
]},
{ id: 'k6', ad: 'Laboratuvar yönetimi: Epoptes', slayt: [32, 33, 34],
soru: 'Bilişim laboratuvarında bütün öğrenci ekranlarını tek yerden görmek istiyorsunuz. Hangi program?',
cevap: 'Epoptes: ekranları izler, öğretmen ekranını yayınlar, mesaj gönderir, ekranları kilitler.',
icerik: `
<ul class="m"><li><b>Sunucu (öğretmen):</b> epoptes paketi; öğretmen hesabı epoptes grubuna eklenir, bilgisayar yeniden başlatılır.</li>
<li><b>İstemci (öğrenci):</b> epoptes-client; sunucu adresi gösterilir, sertifika alınır, yeniden başlatılır.</li>
<li>Kullanım: öğrencileri seçin, sağ tık: yayın, mesaj, kilit.</li></ul>
<div class="ipucu"><b>ÖĞRENCİ GÖRÜNMÜYORSA</b>Sunucu adı doğru mu (ping ogretmenpc.local)? avahi-daemon çalışıyor mu? Öğretmen epoptes grubunda mı? Güvenlik duvarı?</div>
<p class="kucuk">Kurulumu sudo yetkili hesapla BT sorumlusu yapar.</p>`,
sorular: [
{ tip: 'coktan', s: 'Epoptes’te öğretmen bilgisayarının rolü nedir?', c: ['İstemci', 'Sunucu', 'Yazıcı', 'Yönlendirici'], d: 1, a: 'Öğrenci bilgisayarları sunucuyu bulan istemcilerdir.' }
]}
];
const _G4D3 = [
{ id: 'k1', ad: 'Sistem ayarları ve tahtaya yansıtma', slayt: [35, 36],
soru: 'Dizüstünüzü HDMI ile tahtaya taktınız, görüntü yok. İlk neye bakarsınız?',
cevap: 'Tahtanın kaynağına: kumanda ya da ön panel › Source › HDMI. Sonra bilgisayarda yansıtmayı açarsınız.',
icerik: `
<table><tr><th>Ayar</th><th>Ne işe yarar</th></tr>
<tr><td>Görünüm</td><td>Arka plan, tema, yazı boyutu</td></tr>
<tr><td>Ekran</td><td>Çözünürlük, döndürme, ölçek; yansıt ya da genişlet</td></tr>
<tr><td>Ağ</td><td>Wi-Fi ve Bluetooth</td></tr>
<tr><td>Ses</td><td>Çıkış aygıtı: tahta hoparlörü mü, HDMI mı?</td></tr>
<tr><td>Saat</td><td>Otomatik saat açık kalsın</td></tr></table>
<h2>Dizüstünü yansıtmak</h2>
<div class="adim"><div class="n">1</div><div>HDMI kablosunu takın.</div></div>
<div class="adim"><div class="n">2</div><div>Tahtada Kaynak: <b>HDMI</b>.</div></div>
<div class="adim"><div class="n">3</div><div>Bilgisayarda yansıt: Windows'ta <b>Windows + P › Yinele</b>; Pardus'ta ekran ayarları.</div></div>
<div class="adim"><div class="n">4</div><div>Taşma varsa çözünürlüğü tahtaya uydurun (çoğu 1920×1080).</div></div>
<p class="kucuk">Kişisel hesapta yapılan ayar yalnızca o öğretmende kalır.</p>`,
sorular: [
{ tip: 'sirala', s: 'Dizüstünü yansıtma sırası?', ogeler: ['HDMI kablosunu tak', 'Tahtada kaynağı HDMI yap', 'Bilgisayarda yansıt', 'Gerekirse çözünürlüğü uydur'], a: 'Önce kablo, sonra tahta, en son bilgisayar.' },
{ tip: 'coktan', s: 'Ses gelmiyor. Ayarlar’da ilk neye bakılır?', c: ['Çıkış aygıtına', 'Arka plana', 'Saate', 'Bluetooth’a'], d: 0, a: 'Ses tahta hoparlörüne mi HDMI’ya mı gidiyor?' }
]}
];
const _G4D4 = [
{ id: 'k1', ad: 'Belirtiden çözüme', slayt: [37, 38, 39, 40, 41],
soru: 'Arçelik tahta ders ortasında kendiliğinden kapanıyor. Öğretmen ne yapabilir?',
cevap: 'Kumanda › Ayarlar › Ekran › Enerji Tasarruf Modu: Kapalı.',
icerik: `
<table><tr><th>Belirti</th><th>İlk bakılacak yer</th><th>Kim</th></tr>
<tr><td>Görüntü yok</td><td>Kaynak › HDMI</td><td>Öğretmen</td></tr>
<tr><td>Arçelik kapanıyor, donuyor</td><td>Kumanda › Enerji Tasarruf Modu: Kapalı</td><td>Öğretmen</td></tr>
<tr><td>Faz 3 ön panel çalışmıyor</td><td>Kumanda › Ebeveyn Kontrolü: Kapalı</td><td>Öğretmen / BT</td></tr>
<tr><td>Kalem kayıyor</td><td>Çerçeve temizliği, sonra kalibrasyon</td><td>Öğretmen / BT</td></tr>
<tr><td>Chrome'da metin seçilemiyor</td><td>Chrome Metin Seçimi eklentisi (C simgesi) ya da Firefox</td><td>Öğretmen / BT</td></tr>
<tr><td>Güncellemeden sonra yazıcı yok</td><td>CUPS ayar dosyası varsayılana döner</td><td>BT</td></tr></table>
<h2>Chrome Metin Seçimi eklentisi (23.12.2026'da denendi)</h2>
<div class="adim"><div class="n">1</div><div>chrome-metin-secimi_x.x_all.deb dosyasına çift tıklayın; <b>Pardus Paket Kurucu</b> açılır, Yükle (yönetici parolası BT'de).</div></div>
<div class="adim"><div class="n">2</div><div>“Kuruldu” penceresinden sonra tahtayı <b>yeniden başlatın</b>.</div></div>
<div class="adim"><div class="n">3</div><div>Chrome'da sağ üstteki <b>C</b> simgesine dokunun. Görünmüyorsa yapboz simgesi (Uzantılar) › Chrome Metin Seçimi › sabitle.</div></div>
<div class="adim"><div class="n">4</div><div>İlk kullanımda eklenti o siteyi okuma izni ister; simgeye dokununca açılır.</div></div>
<div class="adim"><div class="n">5</div><div>Metne dokunun: <b>Baş</b> ve <b>Son</b> tutamaçlarını sürükleyin, sağ alttaki panelden <b>Seçimi kopyala</b>. Vazgeç seçimi bırakır, Beni taşı paneli kaydırır.</div></div>
<div class="uyari"><b>“SİSTEMİNİZDE BOZUK BAĞIMLILIKLAR VAR”</b>Paket Kurucu bu uyarıyla durursa tahtada yarım kalmış güncelleme vardır. Pardus Güncelleyici'yi açıp güncellemelerin bitmesini bekleyin (o sırada “Paket yöneticisi meşgul” der), sonra paketi yeniden açın. Terminal yolu: <code>sudo apt install --fix-broken</code> (BT).</div>
<p class="kucuk">Adres çubuğunda Chrome'un kendi seçimi (Kes / Kopyala) eklentisiz de çalışır. Tahtadaki Chrome MEB tarafından yönetilir (chrome://management): bazı ayarlar ve eklentiler merkezden belirlenir. Bilgisayardaki HTML dosyalarında kullanmak için Uzantılar › Ayrıntılar › “Dosya URL'lerine erişime izin ver”.</p>`,
sorular: [
{ tip: 'eslestir', s: 'Belirtiyi ilk çözümle eşleştirin.', sol: ['Görüntü yok', 'Arçelik kendiliğinden kapanıyor', 'Chrome’da metin seçilemiyor'], sag: ['Kaynak › HDMI', 'Enerji Tasarruf Modu: Kapalı', 'Firefox ya da seçim eklentisi'], d: [0, 1, 2], a: 'İlk müdahale çoğu zaman öğretmenin elinde.' },
{ tip: 'coktan', s: 'Paket Kurucu “Sisteminizde bozuk bağımlılıklar var” diyor. İlk ne yapılır?', c: ['Tahta biçimlendirilir', 'Pardus Güncelleyici ile yarım kalan güncellemeler bitirilir', 'Paket silinip internetten başka sürüm aranır', 'Chrome kaldırılır'], d: 1, a: 'Güncelleme bitince paket kurulabildi (23.12.2026).' }
]},
{ id: 'k2', ad: 'Tahta açılmıyor: initramfs ve grub', slayt: [42, 43, 48],
soru: 'Siyah ekranda “(initramfs)” yazıyor. Bu ne demek, en sık nedeni ne?',
cevap: 'Tahta diske ulaşamıyor. En sık neden düzgün kapatılmama: elektrik kesintisi ya da fiş çekme.',
icerik: `
<div class="ikili"><div class="kart" style="margin:0"><b>(initramfs)</b><p>Disk okunamıyor; dosya sistemi bozuk. Windows'taki karşılığı chkdsk gerektiren durum.</p></div>
<div class="kart" style="margin:0"><b>grub / grub rescue</b><p>Açılış yöneticisi bozuk. Windows'ta “BOOTMGR is missing” gibi.</p></div></div>
<table><tr><th>Marka</th><th>Önyükleme menüsü</th><th>BIOS</th></tr>
<tr><td>Vestel</td><td>F7</td><td>Del</td></tr><tr><td>Arçelik</td><td>F12</td><td>F2</td></tr><tr><td>AIDATA</td><td>F7</td><td>F2</td></tr></table>
<div class="uyari"><b>FAZ 2 GRUB</b>Vestel Faz 2 (14MB57) tahtalar grub ekranında kalabilir: <code>exit</code> + Enter, bir kez daha <code>exit</code> + Enter. Kalıcı çözüm BT sorumlusunda: <code>sudo grub-install --removable</code>. grub ekranında klavye İngilizce düzendedir.</div>
<p class="kucuk">BIOS parolası hiçbir öğretmen materyaline yazılmaz.</p>`,
sorular: [
{ tip: 'eslestir', s: 'Ekrandaki yazıyı anlamıyla eşleştirin.', sol: ['(initramfs)', 'grub rescue'], sag: ['Disk okunamıyor', 'Açılış yöneticisi bozuk'], d: [0, 1], a: 'Yazı nedeni söyler.' },
{ tip: 'coktan', s: 'Arçelik tahtada önyükleme menüsü hangi tuşla açılır?', c: ['F7', 'F12', 'Del', 'Esc'], d: 1, a: 'Vestel ve AIDATA’da F7’dir.' },
{ tip: 'coktan', s: 'Faz 2 tahta grub ekranında kaldı. Öğretmenin ilk denemesi?', c: ['Tahtayı formatlamak', 'İki kez exit + Enter', 'BIOS’u sıfırlamak', 'Fişi çekmek'], d: 1, a: 'Kalıcı düzeltmeyi BT sorumlusu yapar.' }
]},
{ id: 'k3', ad: 'Pardus Başlangıç Onarma', slayt: [44, 45, 46, 47, 49, 50],
soru: 'Tahtayı formatlamadan önce hangi aracı denersiniz ve nerede bulursunuz?',
cevap: 'Pardus Başlangıç Onarma. Tahtada kurulu değildir; kurulum USB’sinin canlı oturumunda bulunur.',
icerik: `
<div class="adim"><div class="n">1</div><div>Kurulum USB'sini takın, önyükleme menüsünden USB'yi seçin.</div></div>
<div class="adim"><div class="n">2</div><div><b>Pardus ETAP Canlı</b> ile açın.</div></div>
<div class="adim"><div class="n">3</div><div>Menüde “başlangıç onarma” arayın.</div></div>
<div class="uyari"><b>ASLA</b>“Pardus ETAP Yükle (Tüm Diski Siler)” satırını seçmeyin: tahtaya format atar.</div>
<table><tr><th>Seçenek</th><th>Ne zaman</th></tr>
<tr><td>Grub Önyükleyicisini Yeniden Kur</td><td>grub ekranında kalan tahta</td></tr>
<tr><td>Gelişmiş › Dosya sistemi onar</td><td>initramfs ekranı (Pardus ETAP bölümünü seçin)</td></tr>
<tr><td>Bozuk Paketleri Onar</td><td>Yarıda kalan kurulum, güncelleme</td></tr>
<tr><td>Kullanıcı yapılandırmasını sıfırla</td><td>Panel kayboldu, masaüstü bozuldu</td></tr>
<tr><td>Gelişmiş › Sistem günlüklerini çıkart</td><td>system-log.zip arıza kaydına</td></tr>
<tr><td>Sistemi yeniden kur</td><td>Son çare; formatla aynı</td></tr></table>
<div class="ipucu"><b>GÜVENLİK</b>Kurulum USB'si olan herkes her hesabın parolasını sıfırlayabilir. USB BT sorumlusunda durur; USB'den açılış BIOS parolasıyla korunur.</div>`,
sorular: [
{ tip: 'coktan', s: 'Pardus Başlangıç Onarma nerede bulunur?', c: ['Tahtanın menüsünde', 'Kurulum USB’sinin canlı oturumunda', 'Pardus Mağaza’da', 'EBA’da'], d: 1, a: 'Tahtaya kurulu sistemde yoktur.' },
{ tip: 'eslestir', s: 'Ekranı onarma seçeneğiyle eşleştirin.', sol: ['initramfs ekranı', 'grub ekranı', 'Panel kayboldu'], sag: ['Dosya sistemi onar', 'Grub Önyükleyicisini Yeniden Kur', 'Kullanıcı yapılandırmasını sıfırla'], d: [0, 1, 2], a: 'Format en son çaredir.' },
{ tip: 'coktan', s: 'Kurulum USB’si neden sınıfta bırakılmaz?', c: ['Bozulur', 'Herkes her hesabın parolasını sıfırlayabilir', 'Virüs taşır', 'Pahalıdır'], d: 1, a: 'etapadmin dahil.' }
]}
];
const _G4D5 = [
{ id: 'k1', ad: 'Arıza bildirme', slayt: [51, 52],
soru: 'Çözemediğiniz bir arızayı bildirirken kayda neler yazılmalı?',
cevap: 'Seri numarası ve sınıf, belirti, ne zamandan beri, ne denendi, ekranın fotoğrafı (kişisel bilgi görünmeden), varsa system-log.zip.',
icerik: `
<div class="adim"><div class="n">1</div><div>Hızlı özet: belirti › ilk bakılacak yer.</div></div>
<div class="adim"><div class="n">2</div><div>ETA Yardım: Rehber, SSS, Bilgi Bankası.</div></div>
<div class="adim"><div class="n">3</div><div>Okulunuzdaki BT sorumlusu.</div></div>
<div class="adim"><div class="n">4</div><div><b>FATİH PYS</b> › Etkileşimli Tahta Arızası › Pardus İşletim Sistemi Arızası.</div></div>
<div class="ipucu"><b>İYİ KAYIT</b>Seri numarası ve sınıf · belirti · ne zamandan beri · ne denendi · ekran fotoğrafı (öğrenci adı, not, yüz görünmeden) · system-log.zip. Pardus destek: 444 5 773.</div>`,
sorular: [
{ tip: 'coktan', s: 'Hangisi iyi bir arıza kaydında YER ALMAZ?', c: ['Tahtanın seri numarası', 'Ne denendiği', 'Öğrenci adlarının göründüğü ekran fotoğrafı', 'Belirtinin ne zamandan beri sürdüğü'], d: 2, a: 'KVKK: kişisel bilgi görünmeden fotoğraf.' },
{ tip: 'acik', s: 'Sınıfınızda yaşadığınız bir arızayı iyi kayıt örneğine göre yazın (kişisel bilgi olmadan).' }
]},
{ id: 'k2', ad: 'Senaryolar', slayt: [53],
soru: 'Sabah tahta açılıyor ama ekranda “Reboot and Select Proper Boot Device” yazıyor. Ne yaparsınız?',
cevap: 'Tahta diski bulamıyor: BIOS ve disk sorunu. Öğretmen BT sorumlusuna bildirir; BT, BIOS’ta açılış sırasını ve diski kontrol eder, gerekirse arıza kaydı açılır.',
icerik: `
<p>Her senaryoda aynı dört soru: <b>belirti › ilk bakış › çözüm ya da kime › arıza kaydı.</b></p>
<table><tr><th>Senaryo</th><th>İlk bakış</th></tr>
<tr><td>“Reboot and Select Proper Boot Device”</td><td>BIOS / disk · BT sorumlusu</td></tr>
<tr><td>Arçelik tahta kapanıyor</td><td>Enerji Tasarruf Modu: Kapalı</td></tr>
<tr><td>Kalem kayıyor</td><td>Çerçeve temizliği, kalibrasyon</td></tr>
<tr><td>DVD'deki .exe açılmıyor</td><td>.deb sürümü, Mağaza karşılığı, yayınevi</td></tr>
<tr><td>HDMI takılı, görüntü yok</td><td>Kaynak › HDMI, Windows + P</td></tr>
<tr><td>“Çalıştırma izni yok”</td><td>Tahtaya kopyala, izin ver</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'Senaryoyu ilk bakışla eşleştirin.', sol: ['Kalem kayıyor', '.exe açılmıyor', 'Çalıştırma izni yok'], sag: ['Çerçeve temizliği, kalibrasyon', '.deb sürümü ya da Mağaza karşılığı', 'Tahtaya kopyala, izin ver'], d: [0, 1, 2], a: 'Önce öğretmenin yapabilecekleri.' }
]}
];

var GUN = {
no: 4, ad: 'Kayıt, Programlar, Ayarlar ve Sorunlar',
sunum: 'https://claude.ai/artifact/4HDwYmvsEqbgvsQbTC9p7p',
kaynak: _K4, video: null,
dersler: [
{ no: 1, ad: 'ETA Kayıt', konular: _G4D1 },
{ no: 2, ad: 'Program kurma', konular: _G4D2 },
{ no: 3, ad: 'Ayarlar', konular: _G4D3 },
{ no: 4, ad: 'Sık sorunlar ve Başlangıç Onarma', konular: _G4D4 },
{ no: 5, ad: 'Arıza bildirme', konular: _G4D5 }
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
