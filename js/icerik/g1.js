// 1. gün: Tanı ve Kur
const _K1 = [
  ['pardus.org.tr – Pardus resmî sitesi', 'https://www.pardus.org.tr/', 'Sürümler, haberler, rakamlar'],
  ['indir.pardus.org.tr – ISO ve md5sum.txt', 'https://indir.pardus.org.tr/', 'Kurulum dosyaları ve doğrulama değerleri'],
  ['Pardus Belgeler – Bilgi Bankası', 'https://belge.pardus.org.tr/', 'Kurulum ve kullanım belgeleri'],
  ['Pardus Forum', 'https://forum.pardus.org.tr/', 'Benzer sorun yaşayanların çözümleri']
];

var GUN = {
no: 1, ad: 'Tanı ve Kur',
sunum: 'https://claude.ai/artifact/MXE86EkibU7NdYmnfvEn4P',
kaynak: _K1, video: null,
dersler: [
{ no: 1, ad: 'Özgür yazılım ve Linux', konular: [
{ id: 'k1', ad: 'Ücretsiz mi, özgür mü?', slayt: [9, 10],
soru: 'Bir program bedava indirilebiliyorsa özgür yazılım mıdır?',
cevap: 'Değildir. Özgür yazılımda ölçüt fiyat değil, kullanıcının haklarıdır: kaynak kodu görme, değiştirme ve paylaşma.',
icerik: `
<p>“Ücretsiz” fiyatla ilgilidir, “özgür” haklarla. Özgür yazılımın <b>dört özgürlüğü</b>:</p>
<table><tr><th>No</th><th>Özgürlük</th><th>Ne demek?</th></tr>
<tr><td>0</td><td>Çalıştırma</td><td>Programı her amaçla kullanabilirsiniz</td></tr>
<tr><td>1</td><td>İnceleme ve değiştirme</td><td>Nasıl çalıştığını görür, ihtiyacınıza göre uyarlarsınız (kaynak kod gerekir)</td></tr>
<tr><td>2</td><td>Kopyalama</td><td>Kopyasını başkalarıyla paylaşabilirsiniz</td></tr>
<tr><td>3</td><td>Geliştirilmiş sürümü paylaşma</td><td>Değiştirdiğinizi herkese dağıtabilirsiniz (kaynak kod gerekir)</td></tr></table>
<ul class="m"><li><b>Açık kaynak:</b> kaynak kodu herkese açık yazılım; özgür yazılımla büyük ölçüde örtüşür.</li>
<li><b>GPL:</b> yazılımı değiştirip dağıtan, aynı özgürlükleri sonrakilere de tanımak zorundadır.</li></ul>
<div class="ipucu"><b>ÖRNEK</b>Bir oyunun ücretsiz sürümü bedavadır ama kodunu göremez, değiştiremezsiniz: özgür değildir. LibreOffice hem ücretsiz hem özgürdür.</div>
<div class="win"><b>WINDOWS'TA</b>Windows ve Microsoft Office kapalı kaynaklıdır: lisansla kullanılır, kod görülemez.</div>`,
sorular: [
{ tip: 'coktan', s: 'Hangisi özgür yazılımın ölçütüdür?', c: ['Programın ücretsiz olması', 'Kaynak koda erişip değiştirebilme hakkı', 'Programın yerli olması', 'Reklam göstermemesi'], d: 1, a: 'Özgürlük fiyatla değil, kullanıcının haklarıyla ilgilidir.' },
{ tip: 'eslestir', s: 'Özgürlüğü açıklamasıyla eşleştirin.', sol: ['0. özgürlük', '1. özgürlük', '2. özgürlük', '3. özgürlük'], sag: ['Her amaçla çalıştırma', 'İnceleyip değiştirme', 'Kopyalayıp paylaşma', 'Geliştirilmiş sürümü dağıtma'], d: [0, 1, 2, 3], a: '1 ve 3 için kaynak koda erişim şarttır.' },
{ tip: 'acik', s: 'Okulunuzda kullandığınız bir programı düşünün. Ücretli mi, ücretsiz mi, özgür mü? Neden?' }
]},
{ id: 'k2', ad: 'Linux, dağıtım ve masaüstü', slayt: [12, 13],
soru: '“Linux” denince tam olarak ne kastedilir: bir işletim sistemi mi, bir parçası mı?',
cevap: 'Linux asıl olarak çekirdektir, yani donanımla konuşan parça. Pardus gibi dağıtımlar çekirdeğin üstüne araçları ve programları ekler.',
icerik: `
<ul class="agacg"><li><b>Çekirdek (Linux):</b> donanımla konuşan parça · arabanın motoru</li>
<li><b>Dağıtım:</b> çekirdek + araçlar + paketler (Debian, Ubuntu, Pardus) · arabanın markası ve modeli</li>
<li><b>Masaüstü ortamı:</b> gördüğümüz ekran (ETAP'ta Cinnamon, Pardus'ta GNOME ya da XFCE) · kokpit</li>
<li><b>Uygulamalar:</b> LibreOffice, Firefox, Pardus Kalem…</li></ul>
<p>Pardus <b>Debian tabanlıdır</b>: Pardus 23 Debian 12'ye, Pardus 25 Debian 13'e dayanır. Bu yüzden Debian için hazırlanmış <code>.deb</code> paketlerinin çoğu Pardus'ta da çalışır.</p>
<div class="ipucu"><b>BİLGİ</b>Kali, Ubuntu, Mint de Linux dağıtımlarıdır. Kali güvenlik testi içindir, okulda kullanılmaz.</div>`,
sorular: [
{ tip: 'coktan', s: 'Pardus hangi dağıtımı temel alır?', c: ['Ubuntu', 'Debian', 'Red Hat', 'Arch'], d: 1, a: 'Pardus 23 Debian 12, Pardus 25 Debian 13 tabanlıdır.' },
{ tip: 'eslestir', s: 'Her kartı katmanıyla eşleştirin.', sol: ['Linux', 'Pardus', 'Cinnamon', 'LibreOffice'], sag: ['Çekirdek', 'Dağıtım', 'Masaüstü ortamı', 'Uygulama'], d: [0, 1, 2, 3], a: 'Motor, araba, kokpit ve araçtaki eşyalar gibi düşünün.' },
{ tip: 'coktan', s: 'ETAP tahtalarda gördüğümüz masaüstü ortamı hangisidir?', c: ['GNOME', 'KDE', 'Cinnamon', 'XFCE'], d: 2, a: 'ETAP Cinnamon masaüstünü kullanır.' }
]}
]},
{ no: 2, ad: 'Pardus’u tanıyalım', konular: [
{ id: 'k1', ad: 'Pardus’un hikâyesi ve sürümleri', slayt: [14, 15, 16],
soru: 'Sınıftaki tahta, müdür yardımcısının bilgisayarı ve BT laboratuvarı aynı Pardus sürümünü mü kullanır?',
cevap: 'Hayır. Tahtalarda Pardus ETAP, idari bilgisayarlarda Pardus MEB İdari, laboratuvarlarda Pardus MEB LAB kullanılır.',
icerik: `
<ul class="m"><li><b>2003:</b> proje TÜBİTAK bünyesinde başladı.</li>
<li><b>27 Aralık 2005:</b> ilk sürüm Pardus 1.0. İlk sürümler kendi paket sistemiyle (PiSi) geliyordu; sonra Debian tabanına geçildi.</li>
<li><b>Bugün:</b> TÜBİTAK geliştiriyor; okullarda tahtalar Pardus ETAP ile geliyor.</li></ul>
<table><tr><th>Sürüm</th><th>Nerede?</th></tr>
<tr><td><b>Pardus 23 / 25</b></td><td>Genel masaüstü (ev, ofis)</td></tr>
<tr><td><b>Pardus ETAP 23 / 25</b></td><td>Etkileşimli tahtalar</td></tr>
<tr><td><b>Pardus MEB İdari</b></td><td>Öğretmen ve idare bilgisayarları</td></tr>
<tr><td><b>Pardus MEB LAB</b> (eski adı EDU)</td><td>Bilgisayar laboratuvarları</td></tr></table>
<p><b>Ürünler:</b> Liderahenk (merkezî yönetim; 4. günde ETA Kayıt ile), Ahtapot ve Engerek (güvenlik ve kimlik yönetimi).</p>`,
sorular: [
{ tip: 'eslestir', s: 'Yeri doğru sürümle eşleştirin.', sol: ['Sınıftaki tahta', 'İdare bilgisayarı', 'BT laboratuvarı'], sag: ['Pardus ETAP', 'Pardus MEB İdari', 'Pardus MEB LAB'], d: [0, 1, 2], a: 'Her ortam için ayrı hazırlanmış sürümler vardır.' },
{ tip: 'coktan', s: 'Pardus’u hangi kurum geliştirir?', c: ['MEB', 'TÜBİTAK', 'BTK', 'Bir özel şirket'], d: 1, a: 'Pardus TÜBİTAK tarafından geliştirilir.' },
{ tip: 'coktan', s: 'Okuldaki tahtaları merkezden yöneten Pardus ürünü hangisidir?', c: ['Ahtapot', 'Liderahenk', 'Engerek', 'Pardus Kalem'], d: 1, a: 'Liderahenk; tahta ETA Kayıt ile bu yapıya bağlanır.' }
]},
{ id: 'k2', ad: 'Okullarda Pardus', slayt: [18, 19, 20],
soru: 'Bu eğitim size yeni bir sistem mi öğretiyor, yoksa elinizdeki aracı mı?',
cevap: 'Elinizdeki aracı. Okullardaki etkileşimli tahtalar zaten Pardus ETAP ile çalışıyor.',
icerik: `
<ul class="m"><li><b>Rakamlar (pardus.org.tr, Kasım 2026):</b> 500 binden fazla tahtada ETAP kurulu, 3,6 milyonun üstünde indirme.</li>
<li><b>Geçiş:</b> tahtalar Pardus'la geliyor; idari bilgisayarlarda Pardus'a geçiş planlanıyor.</li>
<li><b>Bu eğitimin amacı:</b> tahtanın başında kimseye ihtiyaç duymadan ders anlatmak ve çözemediğiniz sorunu doğru bildirmek.</li></ul>
<div class="ipucu"><b>İPUCU</b>Güncel rakamları pardus.org.tr ana sayfasından görebilirsiniz.</div>`,
sorular: [
{ tip: 'coktan', s: 'Okuldaki etkileşimli tahtalarda hangi işletim sistemi kurulu gelir?', c: ['Windows 11', 'Pardus ETAP', 'Android', 'macOS'], d: 1, a: 'Tahtalar Pardus ETAP kurulu gönderilir.' },
{ tip: 'acik', s: 'Okulunuzda tahtayla ilgili en çok yaşanan sorun nedir? Bu eğitimden ne bekliyorsunuz?' }
]}
]},
{ no: 3, ad: 'ISO indirme ve kurulum belleği', konular: [
{ id: 'k1', ad: 'ISO ve MD5 doğrulama', slayt: [21, 22], kilavuz: 'iso-md5',
soru: 'İndirdiğiniz kurulum dosyasının yarıda kesilmediğini nasıl anlarsınız?',
cevap: 'MD5 değerini hesaplayıp indirme sitesindeki md5sum.txt dosyasındaki değerle karşılaştırarak. Bir harf bile farklıysa dosya bozuktur.',
icerik: `
<p><b>ISO</b>, işletim sisteminin tek dosyalık kopyasıdır. <code>indir.pardus.org.tr</code> adresinden indirilir.</p>
<table><tr><th>Sistem</th><th>MD5 komutu</th></tr>
<tr><td>Pardus</td><td><code>md5sum pardus.iso</code></td></tr>
<tr><td>Windows (cmd)</td><td><code>certutil -hashfile pardus.iso MD5</code></td></tr>
<tr><td>Windows (PowerShell)</td><td><code>Get-FileHash .\\pardus.iso -Algorithm MD5</code></td></tr></table>
<div class="uyari"><b>DİKKAT</b>Değer uyuşmuyorsa dosyayı yeniden indirin. Bozuk ISO ile hazırlanan bellek kurulumda yarıda kalabilir.</div>`,
sorular: [
{ tip: 'coktan', s: 'İndirilen ISO’nun bozuk olmadığını nasıl anlarız?', c: ['Dosya boyutuna bakarak', 'MD5 değerini md5sum.txt ile karşılaştırarak', 'Dosya adına bakarak', 'Dosyayı açıp içine bakarak'], d: 1, a: 'Sağlama değeri, dosyanın bitişik her baytını kontrol eder.' },
{ tip: 'eslestir', s: 'Komutu kullanıldığı yerle eşleştirin.', sol: ['md5sum', 'certutil -hashfile', 'Get-FileHash'], sag: ['Pardus uçbirimi', 'Windows komut istemi', 'Windows PowerShell'], d: [0, 1, 2], a: 'Üçü de aynı işi yapar.' }
]},
{ id: 'k2', ad: 'Kurulum belleğini hazırlamak', slayt: [23, 24, 25, 26], kilavuz: 'rufus',
soru: 'Rufus ile hazırladığınız bellek açılmıyor. İlk neyi kontrol edersiniz?',
cevap: 'Yazma kipini. Pardus için Rufus’ta DD kipi seçilmelidir; ISO kipiyle yazılan bellek açılmayabilir.',
icerik: `
<table><tr><th>Araç</th><th>Nerede?</th><th>Not</th></tr>
<tr><td><b>Pardus Disk Kalıbı Yazıcı</b></td><td>Pardus'ta hazır</td><td>İlk tercih</td></tr>
<tr><td><b>Rufus</b></td><td>Windows</td><td>Sorulduğunda <b>DD kipi</b> seçilir</td></tr>
<tr><td><b>Ventoy</b></td><td>Windows, Linux</td><td>Bir kez hazırlanır, ISO'lar dosya gibi kopyalanır; teknisyen için pratik</td></tr></table>
<div class="adim"><div class="n">1</div><div>ISO'nun MD5 değerini doğrulayın.</div></div>
<div class="adim"><div class="n">2</div><div>Belleği takın; içindeki dosyaları yedekleyin.</div></div>
<div class="adim"><div class="n">3</div><div>Araçta ISO'yu ve belleği seçin, yazdırın (Rufus'ta DD kipi).</div></div>
<div class="adim"><div class="n">4</div><div>Bitince belleği güvenle çıkarın.</div></div>
<div class="uyari"><b>DİKKAT</b>Yazdırma bellekteki <b>her şeyi siler</b>. En az 8 GB bellek kullanın.</div>`,
sorular: [
{ tip: 'coktan', s: 'Rufus ile Pardus belleği hazırlarken hangi kip seçilmelidir?', c: ['ISO kipi', 'DD kipi', 'FAT32 kipi', 'Hızlı biçimlendirme'], d: 1, a: 'DD kipi ISO’yu bellek üzerine birebir yazar.' },
{ tip: 'sirala', s: 'Kurulum belleği hazırlama sırası hangisidir?', ogeler: ['ISO’yu indir', 'MD5 değerini doğrula', 'Bellekteki dosyaları yedekle', 'Araçla belleğe yazdır', 'Belleği güvenle çıkar'], a: 'Önce doğrulama, en son güvenli çıkarma.' },
{ tip: 'coktan', s: 'Ventoy’un farkı nedir?', c: ['Yalnızca Pardus’u yazar', 'Bellek bir kez hazırlanır, birden çok ISO dosya gibi kopyalanır', 'Belleği şifreler', 'Yalnızca Windows ISO’su yazar'], d: 1, a: 'Ventoy birden çok kalıbı aynı bellekte tutar.' }
]}
]},
{ no: 4, ad: 'BIOS, diskler ve USB sorunları', konular: [
{ id: 'k1', ad: 'BIOS ve açılış menüsü', slayt: [28, 29], kilavuz: 'bios-usb',
soru: 'Kurulum belleği takılı ama bilgisayar Windows’la açılıyor. Neden?',
cevap: 'Açılış sırası bellekten önce diski gösteriyordur ya da Fast Boot USB’yi atlıyordur. Açılış menüsünden belleği seçin.',
icerik: `
<ul class="m"><li><b>BIOS'a giriş:</b> genelde F2, Del ya da F10. <b>Açılış menüsü:</b> F12, F7 ya da Esc.</li>
<li><b>Tahtalarda:</b> Vestel açılış menüsü F7, BIOS Del · Arçelik F12, BIOS F2 · AIDATA F7, BIOS F2.</li></ul>
<table><tr><th>Ayar</th><th>Ne zaman?</th></tr>
<tr><td>Secure Boot</td><td>“Secure Boot Violation” uyarısında kapatılır</td></tr>
<tr><td>Disk kipi AHCI</td><td>Kurulum diski görmüyorsa (RAID, Intel RST, VMD açık olabilir)</td></tr>
<tr><td>UEFI / Legacy</td><td>Yeni cihazlarda UEFI</td></tr>
<tr><td>Fast Boot</td><td>USB görünmüyorsa kapatılır</td></tr></table>
<div class="uyari"><b>DİKKAT</b>Kendi Windows dizüstünüzde BIOS ayarını değiştirmeyin: Secure Boot değişince BitLocker kurtarma anahtarı istenebilir. RAID'den AHCI'ye geçmek Windows'u açılmaz yapabilir.</div>`,
sorular: [
{ tip: 'coktan', s: '“Secure Boot Violation” uyarısı çıktı. Ne yapılır?', c: ['Disk biçimlendirilir', 'BIOS’ta Secure Boot kapatılır', 'Bellek atılır', 'Windows yeniden kurulur'], d: 1, a: 'Secure Boot imzasız açılışı engeller.' },
{ tip: 'coktan', s: 'Kurulum programı diski görmüyor. BIOS’ta hangi ayara bakılır?', c: ['Saat', 'Disk kipi (AHCI olmalı)', 'Fan hızı', 'Dil'], d: 1, a: 'RAID, RST ya da VMD açıksa kurulum diski göremeyebilir.' },
{ tip: 'eslestir', s: 'Tahta markasını açılış menüsü tuşuyla eşleştirin.', sol: ['Vestel', 'Arçelik', 'AIDATA'], sag: ['F7', 'F12', 'F7 (BIOS F2)'], d: [0, 1, 2], a: 'Tuşa tahta açılırken art arda basılır.' }
]},
{ id: 'k2', ad: 'Disk bölümleri', slayt: [30, 31, 32, 33],
soru: 'Pardus kurulu bir diskte Windows’taki C: ve D: gibi harfler var mı?',
cevap: 'Yok. Linux’ta her şey kök klasörden (/) başlar; diskler ve bellekler bu ağacın içinde bir klasöre bağlanır.',
icerik: `
<table><tr><th>Bölüm</th><th>Ne işe yarar?</th></tr>
<tr><td><b>EFI</b></td><td>Açılış dosyaları; küçük, FAT32</td></tr>
<tr><td><b>Kök (/)</b></td><td>Sistem ve programlar; ext4</td></tr>
<tr><td><b>Takas (swap)</b></td><td>Bellek dolunca kullanılır; yeni sürümlerde takas dosyası ya da zram olabilir</td></tr>
<tr><td>Baştaki 1 MB boşluk</td><td>Hizalama payı; normaldir</td></tr></table>
<div class="win"><b>WINDOWS'TA</b>C: sistem, D: veri. Pardus'ta karşılığı <code>/</code> ve <code>/home</code>. Windows ext4 bölümleri göremez; Pardus NTFS bölümleri okuyabilir.</div>`,
sorular: [
{ tip: 'coktan', s: 'Açılış dosyalarının bulunduğu bölüm hangisidir?', c: ['Kök (/)', 'EFI', 'Takas', '/home'], d: 1, a: 'EFI bölümü küçük ve FAT32 biçimlidir.' },
{ tip: 'coktan', s: 'Diskin başındaki 1 MB boşluk nedir?', c: ['Kurulum hatası', 'Hizalama payı, normaldir', 'Virüs belirtisi', 'Silinmiş dosya'], d: 1, a: 'Diskin verimli çalışması için bırakılır.' }
]},
{ id: 'k3', ad: 'USB görünmüyorsa', slayt: [34, 35], kilavuz: 'usb-sorun',
soru: 'Bellek bir bilgisayarda görünüyor, tahtada görünmüyor. Hemen biçimlendirir misiniz?',
cevap: 'Hayır. Önce başka port, sonra başka bilgisayar, sonra onarma aracı; biçimlendirme en son çaredir.',
icerik: `
<div class="karar"><div class="kd">Bellek görünmüyor</div><div class="ok"></div>
<div class="kd">Başka porta takın</div><div class="ok"><span>olmadı</span></div>
<div class="kd">Başka bilgisayarda deneyin</div><div class="ok"><span>orada da yok</span></div>
<div class="kd">ETA USB Onarıcı / Diskler uygulaması</div><div class="ok"><span>olmadı</span></div>
<div class="kd cere">Biçimlendirme (veri silinir)</div></div>
<div class="ipucu"><b>NEDEN OLUR?</b>Windows'ta güvenli çıkarılmadan çekilen NTFS bellek “kirli” işaretlenir; güç yetmeyen port; bozuk bölüm tablosu.</div>`,
sorular: [
{ tip: 'sirala', s: 'Görünmeyen bellekte doğru sıra hangisidir?', ogeler: ['Başka porta tak', 'Başka bilgisayarda dene', 'Onarma aracını kullan', 'En son biçimlendir'], a: 'Veriyi korumak için biçimlendirme en sondadır.' },
{ tip: 'acik', s: 'Bir öğretmen “belleğim tahtada açılmıyor” diyor. Ona hangi soruları sorarsınız?' }
]}
]},
{ no: 5, ad: 'Sanal makinede kurulum', konular: [
{ id: 'k1', ad: 'Sanal makine hazırlamak', slayt: [36, 37], kilavuz: 'virtualbox',
soru: 'Sanal makinede “diski sil ve kur” derseniz bilgisayarınızın diski silinir mi?',
cevap: 'Hayır, yalnızca sanal disk silinir. Gerçek bilgisayarda aynı seçenek bütün diski siler.',
icerik: `
<div class="adim"><div class="n">1</div><div>VirtualBox › Yeni: tür Linux, sürüm Debian (64-bit).</div></div>
<div class="adim"><div class="n">2</div><div>Bellek 4096 MB, işlemci 2, disk 25 GB.</div></div>
<div class="adim"><div class="n">3</div><div>Ayarlar › Sistem › <b>EFI'yi etkinleştir</b>.</div></div>
<div class="adim"><div class="n">4</div><div>Depolama › optik sürücüye Pardus ISO'sunu takın, başlatın.</div></div>
<div class="uyari"><b>VT-x/AMD-V HATASI</b>BIOS'ta sanallaştırma kapalı ya da Windows'ta Hyper-V açık. Eğitmeninize söyleyin, arkadaşınızla çift çalışın.</div>`,
sorular: [
{ tip: 'coktan', s: 'Sanal makinede “diski sil ve kur” neyi siler?', c: ['Bilgisayarın bütün diskini', 'Yalnızca sanal diski', 'USB belleği', 'Hiçbir şeyi'], d: 1, a: 'Gerçek bilgisayarda ise bütün diski siler; dikkat.' },
{ tip: 'coktan', s: '“VT-x/AMD-V kullanılamıyor” hatasının nedeni nedir?', c: ['ISO bozuk', 'BIOS’ta sanallaştırma kapalı ya da Hyper-V açık', 'İnternet yok', 'Bellek az'], d: 1, a: 'Sanallaştırma desteği açık olmalıdır.' }
]},
{ id: 'k2', ad: 'Kurulum adımları', slayt: [38, 39, 40, 41, 42, 46], kilavuz: 'masaustu-kurulum',
soru: 'ETAP kurulumu ile Pardus Masaüstü kurulumu arasındaki en büyük fark nedir?',
cevap: 'ETAP kurulumu büyük ölçüde otomatiktir; Pardus Masaüstü kurulumunda dil, klavye, disk ve kullanıcıyı adım adım siz seçersiniz.',
icerik: `
<div class="adim"><div class="n">1</div><div>Dil Türkçe, saat dilimi İstanbul, klavye Türkçe Q.</div></div>
<div class="adim"><div class="n">2</div><div>Disk: sanal makinede “diski sil ve kur”.</div></div>
<div class="adim"><div class="n">3</div><div>Kullanıcı adı ve parola; parolayı not edin (4. ve 5. gün aynı makine kullanılır).</div></div>
<div class="adim"><div class="n">4</div><div>Kurulum biter, yeniden başlatılır, ISO çıkarılır.</div></div>
<div class="adim"><div class="n">5</div><div>Aygıtlar › Konuk Eklentileri: ekran boyutu ve paylaşılan klasör için.</div></div>
<div class="ipucu"><b>İPUCU</b>Kurulum sırasında güncelleme indirmeyin; salon ağı yavaşlar. Güncellemeleri sonra yapın.</div>`,
sorular: [
{ tip: 'sirala', s: 'Kurulum adımlarını sıraya koyun.', ogeler: ['Dil ve klavyeyi seç', 'Disk seçeneğini belirle', 'Kullanıcı ve parola oluştur', 'Yeniden başlat ve ISO’yu çıkar', 'Konuk Eklentilerini kur'], a: 'Konuk Eklentileri kurulumdan sonra yapılır.' },
{ tip: 'acik', s: 'Kurulumda sizi en çok zorlayan adım hangisiydi? Bir öğretmene nasıl anlatırsınız?' }
]},
{ id: 'k3', ad: 'Kurulumdan sonra', slayt: [47, 48, 49, 50, 51], kilavuz: 'grub',
soru: 'Kurulumdan sonra ilk açılışta karşınıza çıkan pencere ne işe yarar?',
cevap: 'Karşılayıcı: temel ayarları ve tanıtımı gösterir. Ardından güncellemeler yapılır.',
icerik: `
<ul class="m"><li><b>Karşılayıcı:</b> ilk açılışta tanıtım ve temel ayarlar.</li>
<li><b>Güncelleme:</b> Pardus Güncelleyici ya da uçbirimde <code>sudo apt update</code> ve <code>sudo apt upgrade</code>.</li>
<li><b>GRUB menüsü:</b> açılışta işletim sistemi seçimi ve kurtarma kipi.</li></ul>
<table><tr><th>Sık hata</th><th>Çözüm</th></tr>
<tr><td>Ekran küçük kalıyor</td><td>Konuk Eklentilerini kurun, yeniden başlatın</td></tr>
<tr><td>Kurulumdan sonra yine kurulum açılıyor</td><td>ISO'yu sanal sürücüden çıkarın</td></tr>
<tr><td>Siyah ekran</td><td>EFI ayarını ve görüntü belleğini kontrol edin</td></tr></table>
<div class="win"><b>WINDOWS'TA</b>Güncelleme: Ayarlar › Windows Update. Pardus'ta Pardus Güncelleyici.</div>`,
sorular: [
{ tip: 'coktan', s: 'Kurulumdan sonra sanal makine yine kurulum ekranıyla açılıyor. Ne yapılır?', c: ['Yeniden kurulur', 'ISO sanal sürücüden çıkarılır', 'Bellek artırılır', 'İnternet kapatılır'], d: 1, a: 'Makine ISO’dan açılmaya devam ediyordur.' },
{ tip: 'coktan', s: 'Ekran çözünürlüğü küçük kalıyor. Ne kurulur?', c: ['Rufus', 'Konuk Eklentileri', 'Ventoy', 'GRUB'], d: 1, a: 'Konuk Eklentileri ekranı pencereye uydurur.' }
]}
]}
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
