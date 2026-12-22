// 5. gün: Terminal ve Sorun Çözme
const _K5 = [
  ['Pardus Belgeler', 'https://belge.pardus.org.tr/', 'Komutlar ve sistem yönetimi belgeleri'],
  ['Pardus Forum – ETAP', 'https://forum.pardus.org.tr/c/projeler/etap/29', 'Hata mesajıyla arayınca çoğu zaman çözüm çıkar'],
  ['FATİH PYS', 'https://fatihpys.eba.gov.tr', 'Çözülemeyen arızanın resmî kaydı']
];
const _G5D1 = [
{ id: 'k1', ad: 'Uçbirimi açmak ve istemi okumak', slayt: [3, 4],
soru: 'Uçbirimde “ogretmen@etap:~/Masaüstü $” yazıyor. Bu satır size ne söylüyor?',
cevap: 'Kullanıcı ogretmen, bilgisayarın adı etap, bulunduğunuz klasör ev klasöründeki Masaüstü; $ sıradan kullanıcı demek (# yönetici olurdu).',
icerik: `
<h2>Üç yol</h2>
<ul class="m"><li>Masaüstünde sağ tık › <b>Burada Uçbirimi Aç</b> (o klasörde açılır)</li>
<li>Menü › “uçbirim”</li><li>Klavye: <b>Ctrl + Alt + T</b></li></ul>
<h2>İstem</h2>
<table><tr><th>Parça</th><th>Anlamı</th></tr>
<tr><td><code>ogretmen</code></td><td>Kullanıcı</td></tr>
<tr><td><code>etap</code></td><td>Bilgisayarın adı</td></tr>
<tr><td><code>~/Masaüstü</code></td><td>Bulunduğunuz klasör; <code>~</code> ev klasörü (/home/ogretmen)</td></tr>
<tr><td><code>$</code> / <code>#</code></td><td>Sıradan kullanıcı / yönetici (root)</td></tr></table>
<p>Komut yapısı: <b>komut + seçenek + hedef</b>, ör. <code>ls -la Masaüstü</code>.</p>
<div class="ipucu"><b>DENEYİN</b><code>whoami</code> kim · <code>pwd</code> nerede · <code>cat /etc/os-release</code> hangi sürüm</div>`,
sorular: [
{ tip: 'eslestir', s: 'Komutu yanıtladığı soruyla eşleştirin.', sol: ['whoami', 'pwd', 'cat /etc/os-release'], sag: ['Hangi kullanıcıyım?', 'Hangi klasördeyim?', 'Hangi Pardus sürümü?'], d: [0, 1, 2], a: 'Windows’ta whoami, cd ve winver.' },
{ tip: 'coktan', s: 'İstemin sonunda # görürseniz ne anlarsınız?', c: ['Hata var', 'Yönetici (root) olarak çalışıyorsunuz', 'İnternet yok', 'Ev klasöründesiniz'], d: 1, a: '$ sıradan kullanıcıdır.' }
]},
{ id: 'k2', ad: 'sudo ve hata mesajı', slayt: [5, 6],
soru: 'Öğretmen hesabında “sudo apt install vlc” yazdınız. Ne olur, tahta bozulur mu?',
cevap: 'Bozulmaz. “ogretmen is not in the sudoers file” yanıtı gelir: yetki yoktur ve deneme saatiyle sistem günlüğüne yazılır.',
icerik: `
<ul class="m"><li><b>sudo</b> “yönetici olarak çalıştır” demektir; öğretmen hesabında yoktur.</li>
<li>sudo parola sorduğunda yazdığınız <b>ekranda görünmez</b>, yıldız da çıkmaz: normaldir.</li>
<li>Yönetici işleri BT sorumlusunun hesabıyla yapılır.</li></ul>
<div class="ipucu"><b>ALIŞKANLIK</b>Hata çıkınca önce son satırı okuyun: dosya yok, izin yok, komut bulunamadı, kilit var… Sorunun adı çoğu zaman oradadır.</div>
<p class="kucuk">Örnek: iki komut arasında Enter'a basılmazsa “Böyle bir dosya ya da dizin yok” çıkar. Her komut ayrı satırda ya da <code>whoami; pwd</code>.</p>`,
sorular: [
{ tip: 'coktan', s: 'sudo parola sorduğunda ekranda yıldız bile çıkmıyor. Neden?', c: ['Klavye bozuk', 'Bu normaldir; parola gizli yazılır', 'Parola yanlış', 'Uçbirim donmuş'], d: 1, a: 'Yazmaya devam edip Enter’a basılır.' },
{ tip: 'coktan', s: 'Hata mesajı çıkınca ilk ne yapılır?', c: ['Tahta yeniden başlatılır', 'Son satır okunur ve not edilir', 'Uçbirim kapatılır', 'Komut tekrar tekrar yazılır'], d: 1, a: 'Sorunun adı çoğu zaman son satırdadır.' }
]},
{ id: 'k3', ad: 'İlk komut kartı', slayt: [7],
soru: 'Uzun bir klasör adını yazarken hata yapmamak için hangi tuş yardım eder?',
cevap: 'Tab: adı tamamlar. ↑ önceki komutu getirir, Ctrl+C çalışan komutu durdurur.',
icerik: `
<table><tr><th>Komut</th><th>Ne yapar</th><th>Windows</th></tr>
<tr><td><code>clear</code></td><td>Ekranı temizler</td><td><code>cls</code></td></tr>
<tr><td><code>history</code></td><td>Yazılan komutlar</td><td><code>doskey /history</code></td></tr>
<tr><td><code>man ls</code> · <code>ls --help</code></td><td>Yardım (q ile çık)</td><td><code>help</code></td></tr>
<tr><td><code>passwd</code></td><td>Kendi parolamı değiştir</td><td><code>net user ad *</code></td></tr></table>
<div class="ipucu"><b>KOLAYLIKLAR</b>Tab tamamlar · ↑ önceki komut · Ctrl+C durdurur</div>`,
sorular: [
{ tip: 'eslestir', s: 'Tuşu işiyle eşleştirin.', sol: ['Tab', '↑', 'Ctrl+C'], sag: ['Adı tamamlar', 'Önceki komutu getirir', 'Çalışan komutu durdurur'], d: [0, 1, 2], a: 'Yazım hatalarını en çok Tab ve ↑ önler.' }
]}
];
const _G5D2 = [
{ id: 'k1', ad: 'Klasör ağacı ve dosya işleri', slayt: [8, 13],
soru: 'Pardus’ta C: ya da E: sürücüsü yok. USB bellek nerede görünür?',
cevap: '/media/ogretmen/BELLEK altında. Her şey / (kök) altındadır; ev klasörü /home/ogretmen (~).',
icerik: `
<table><tr><th>Yer</th><th>Yol</th><th>Windows</th></tr>
<tr><td>Ev</td><td><code>/home/ogretmen</code> (<code>~</code>)</td><td>C:\\Users\\ad</td></tr>
<tr><td>USB</td><td><code>/media/ogretmen/BELLEK</code></td><td>E:, F:</td></tr>
<tr><td>Sistem</td><td><code>/etc</code> · <code>/usr</code></td><td>C:\\Windows</td></tr></table>
<table><tr><th>Komut</th><th>Ne yapar</th><th>Windows</th></tr>
<tr><td><code>cd Masaüstü</code> · <code>cd ..</code> · <code>cd ~</code></td><td>Gir · üste çık · eve dön</td><td><code>cd</code></td></tr>
<tr><td><code>mkdir ders</code> · <code>touch not.txt</code></td><td>Klasör · boş dosya</td><td><code>mkdir</code></td></tr>
<tr><td><code>cp</code> · <code>mv</code> · <code>rm</code></td><td>Kopyala · taşı/adlandır · sil</td><td><code>copy</code> · <code>move</code> · <code>del</code></td></tr>
<tr><td><code>find ~ -name "*.pdf"</code></td><td>Dosya ara</td><td><code>dir /s *.pdf</code></td></tr>
<tr><td><code>df -h</code> · <code>du -sh klasor</code></td><td>Disk doluluğu, klasör boyutu</td><td>Bu Bilgisayar</td></tr>
<tr><td><code>xdg-open dosya.pdf</code></td><td>Varsayılan programla aç</td><td><code>start dosya.pdf</code></td></tr></table>
<div class="uyari"><b>DİKKAT</b><code>rm</code> ile silinen dosya çöpe gitmez, geri gelmez. Büyük-küçük harf farklıdır; boşluklu adlar tırnak içinde yazılır.</div>`,
sorular: [
{ tip: 'coktan', s: 'rm ile silinen dosya nereye gider?', c: ['Çöp kutusuna', 'Hiçbir yere; geri gelmez', 'USB’ye', 'Ev klasörüne'], d: 1, a: 'Bu yüzden rm dikkatle kullanılır.' },
{ tip: 'eslestir', s: 'Komutu Windows karşılığıyla eşleştirin.', sol: ['cp', 'mv', 'ls'], sag: ['copy', 'move', 'dir'], d: [0, 1, 2], a: 'mv adlandırmak için de kullanılır.' },
{ tip: 'coktan', s: '“Masaüstü” ile “masaüstü” Pardus’ta aynı klasör müdür?', c: ['Evet', 'Hayır, büyük-küçük harf farklıdır', 'Yalnız USB’de aynıdır', 'Yalnız root için aynıdır'], d: 1, a: 'Linux harf büyüklüğünü ayırır.' }
]},
{ id: 'k2', ad: 'İzinler ve nano', slayt: [9, 10],
soru: '“-rwxr-xr-x” ne anlatıyor? Bir betik çalışmıyorsa hangi harf eksiktir?',
cevap: 'İlk üçlü sahibin, sonra grubun, sonra herkesin izni: r oku, w yaz, x çalıştır. Betik çalışmıyorsa x eksiktir: chmod +x dosya.',
icerik: `
<ul class="m"><li><code>ls</code> yalnız adları, <code>ls -la</code> izin, sahip, boyut, tarih ve gizli dosyaları gösterir.</li>
<li>Windows'ta dosyayı uzantısı çalıştırır, Linux'ta <b>izni</b>.</li></ul>
<h2>nano</h2>
<div class="adim"><div class="n">1</div><div><code>nano deneme.sh</code> ile açın, yazın. <b>^</b> işareti Ctrl demektir.</div></div>
<div class="adim"><div class="n">2</div><div>Kaydet: <b>Ctrl + O</b>, Enter.</div></div>
<div class="adim"><div class="n">3</div><div>Çık: <b>Ctrl + X</b>.</div></div>
<div class="ipucu"><b>.save</b>Uçbirim kaydetmeden kapatılırsa nano deneme.sh.save kopyası bırakır.</div>`,
sorular: [
{ tip: 'sirala', s: 'nano’da kaydedip çıkma sırası?', ogeler: ['Ctrl + O', 'Enter (adı onayla)', 'Ctrl + X'], a: 'Önce kaydet, sonra çık.' },
{ tip: 'coktan', s: 'Bir AppImage ya da betik çalışmıyor. Hangi komut izin verir?', c: ['chmod +x dosya', 'rm dosya', 'cd dosya', 'cat dosya'], d: 0, a: 'x çalıştırma iznidir.' }
]},
{ id: 'k3', ad: 'Betik yazmak', slayt: [11, 12],
soru: 'Bir betiğe sudo parolasını yazarsanız ne olur?',
cevap: 'Parola dosyada açık durur; dosyayı gören herkes yönetici olur. Betiğe parola yazılmaz; sudo ./betik.sh ile parola bir kez sorulur.',
icerik: `
<p><b>Betik (.sh)</b>, sırayla çalışacak komutların listesidir: Windows'taki .bat gibi.</p>
<pre><code>#!/bin/bash
cp -r ~/Masaüstü/ders /media/$USER/*/</code></pre>
<div class="adim"><div class="n">1</div><div>Yaz: <code>nano yedek.sh</code>, Ctrl+O, Ctrl+X.</div></div>
<div class="adim"><div class="n">2</div><div>İzin ver: <code>chmod +x yedek.sh</code>.</div></div>
<div class="adim"><div class="n">3</div><div>Çalıştır: <code>./yedek.sh</code> (<code>./</code> “bu klasördeki” demek).</div></div>
<h2>Toplu iş (BT sorumlusu)</h2>
<table><tr><th>Satır</th><th>Ne yapar</th></tr>
<tr><td><code>sudo apt update</code></td><td>Paket listesini yeniler</td></tr>
<tr><td><code>sudo apt upgrade -y</code></td><td>Güncellemeleri sormadan kurar</td></tr>
<tr><td><code>sudo systemctl restart lightdm</code></td><td>Giriş ekranını yeniden başlatır</td></tr>
<tr><td><code>sudo shutdown +120</code></td><td>120 dakika sonra kapatır; <code>shutdown -c</code> iptal</td></tr></table>
<div class="uyari"><b>YASAK</b><code>rm -rf</code> ve <code>chmod 777</code> kullanılmaz; betiğe parola yazılmaz (SIFRE=… ve sudo -S yöntemi tahtada kullanılmaz).</div>`,
sorular: [
{ tip: 'sirala', s: 'İlk betiğin adımlarını sıraya koyun.', ogeler: ['nano ile yaz ve kaydet', 'chmod +x ile izin ver', './ ile çalıştır'], a: '#!/bin/bash ilk satırdır.' },
{ tip: 'coktan', s: 'Hangisi betikte kullanılmaz?', c: ['cp -r', 'Parolayı dosyaya yazmak', '#!/bin/bash', 'echo'], d: 1, a: 'Dosyayı gören herkes yönetici olur.' },
{ tip: 'acik', s: 'Sınıfta işinize yarayacak iki satırlık bir betik fikri yazın (parola ve rm -rf olmadan).' }
]}
];
const _G5D3 = [
{ id: 'k1', ad: 'apt: paket ve depo', slayt: [14, 15, 16],
soru: '“Could not get lock” hatası aldınız. Kilit dosyasını hemen silmeli misiniz?',
cevap: 'Hayır. Başka bir paket programı (Mağaza, Synaptic, güncelleme) çalışıyordur: beklenir ya da kapatılır. Yarıda kaldıysa sudo dpkg --configure -a.',
icerik: `
<table><tr><th>Komut</th><th>Ne yapar</th><th>Yetki</th></tr>
<tr><td><code>apt search geogebra</code> · <code>apt show vlc</code></td><td>Ara · künye</td><td>Gerekmez</td></tr>
<tr><td><code>sudo apt update</code> → <code>sudo apt install vlc</code></td><td>Listeyi yenile, sonra kur</td><td>BT</td></tr>
<tr><td><code>sudo apt remove vlc</code> · <code>sudo apt upgrade</code></td><td>Kaldır · güncelle</td><td>BT</td></tr>
<tr><td><code>sudo apt install ./paket.deb</code></td><td>.deb'i bağımlılıklarıyla kurar</td><td>BT</td></tr>
<tr><td><code>sudo apt --fix-broken install</code></td><td>Eksik bağımlılığı onarır</td><td>BT</td></tr>
<tr><td><code>sudo apt full-upgrade</code></td><td>Paket ekleyip kaldıran güncellemeler</td><td>BT</td></tr></table>
<div class="uyari"><b>KİLİT</b>Kim tutuyor: <code>ps aux | grep -E "apt|dpkg"</code>. Kilit dosyası yalnızca hiçbir süreç görünmüyorsa, en son çare olarak silinir; ardından mutlaka <code>sudo dpkg --configure -a</code>.</div>
<p class="kucuk">Windows karşılığı: winget search, winget install. Mağaza, Synaptic ve apt aynı depoya bakar.</p>`,
sorular: [
{ tip: 'sirala', s: 'Program kurmanın doğru sırası?', ogeler: ['sudo apt update', 'sudo apt install paket'], a: 'Önce liste yenilenir.' },
{ tip: 'coktan', s: 'Öğretmen hesabında hangisi çalışır?', c: ['sudo apt install vlc', 'apt search geogebra', 'sudo apt upgrade', 'sudo apt remove vlc'], d: 1, a: 'Arama ve künye yetki istemez.' },
{ tip: 'coktan', s: '“Could not get lock” hatasında ilk yapılacak?', c: ['Kilit dosyasını silmek', 'Mağaza ya da Synaptic’i kapatıp beklemek', 'Tahtayı formatlamak', 'chmod 777'], d: 1, a: 'Aynı anda tek paket programı çalışır.' }
]},
{ id: 'k2', ad: 'Diskler ve USB', slayt: [17, 18],
soru: 'fstab’a yazılan tek hatalı satır ne yapar?',
cevap: 'Tahtayı açılmaz yapabilir. Önce yedek alınır (sudo cp /etc/fstab /etc/fstab.yedek), sudo mount -a ile denenir; yalnız sanal makinede.',
icerik: `
<table><tr><th>Komut</th><th>Ne yapar</th></tr>
<tr><td><code>lsblk</code></td><td>Diskler: sda bilgisayarın diski, sdb USB</td></tr>
<tr><td><code>sudo blkid</code></td><td>Bölümün kimliği (UUID) ve biçimi</td></tr>
<tr><td><code>sudo mount /dev/sdb1 /mnt</code> · <code>sudo umount /mnt</code></td><td>Elle bağla · ayır</td></tr>
<tr><td><code>sudo nano /etc/fstab</code></td><td>Kalıcı bağlama: <code>UUID=… /media/veri ntfs defaults 0 2</code></td></tr>
<tr><td><code>sudo apt install ntfs-3g</code></td><td>NTFS disklere yazma</td></tr></table>
<div class="ipucu"><b>NEDEN UUID?</b>sdb1 gibi adlar takılış sırasına göre değişebilir; UUID değişmez.</div>
<p class="kucuk">FAT32 bellek etiketlerinde Türkçe karakter sorun çıkarır (PARDUS_I_LE); etiketi İngilizce harflerle verin.</p>`,
sorular: [
{ tip: 'coktan', s: 'fstab’da disk adı yerine neden UUID kullanılır?', c: ['Daha kısa olduğu için', 'Takılış sırasına göre değişmediği için', 'Zorunlu olduğu için', 'Daha hızlı olduğu için'], d: 1, a: 'UUID diskin değişmeyen kimliğidir.' },
{ tip: 'coktan', s: 'Takılı diskleri hangi komut gösterir?', c: ['lsblk', 'pwd', 'whoami', 'clear'], d: 0, a: 'USB bellek genelde sdb olarak görünür.' }
]},
{ id: 'k3', ad: 'Yazıcı hizmeti', slayt: [19],
soru: 'Yazdırma kuyruğunda takılı işler var. Hangi komut temizler?',
cevap: 'cancel -a bekleyen işleri siler; lpstat -p durumu gösterir. Hizmet yeniden başlatma BT’de: sudo systemctl restart cups.',
icerik: `
<table><tr><th>Komut</th><th>Ne yapar</th></tr>
<tr><td><code>lpstat -p</code></td><td>Yazıcıların durumu</td></tr>
<tr><td><code>cancel -a</code></td><td>Bekleyen işleri siler</td></tr>
<tr><td><code>sudo systemctl restart cups</code></td><td>Yazdırma hizmetini yeniden başlatır</td></tr>
<tr><td><code>sudo cp /usr/share/cups/cupsd.conf.default /etc/cups/cupsd.conf</code></td><td>Güncellemeden sonra bozulan ayarı varsayılana döndürür</td></tr></table>
<p>Tarayıcıdan yönetim: <code>localhost:631</code>. Sürücüler: <code>sudo apt install cups hplip printer-driver-all</code>.</p>`,
sorular: [
{ tip: 'eslestir', s: 'Komutu işiyle eşleştirin.', sol: ['lpstat -p', 'cancel -a', 'systemctl restart cups'], sag: ['Yazıcı durumu', 'Bekleyen işleri sil', 'Hizmeti yeniden başlat'], d: [0, 1, 2], a: 'Sonuncusu sudo ister.' }
]}
];
const _G5D4 = [
{ id: 'k1', ad: 'Altı adımlı sorun çözme', slayt: [20],
soru: 'Tahtada Bluetooth çalışmıyor. Yeniden başlatmadan önce neye bakarsınız?',
cevap: 'Altı adım: belirti, hata mesajı, bilgi topla (systemctl status bluetooth), tek değişiklik, sına, olmadıysa geri al ve bildir.',
icerik: `
<div class="adim"><div class="n">1</div><div><b>Belirti:</b> ne çalışmıyor, ne zamandan beri, başka tahtada da var mı?</div></div>
<div class="adim"><div class="n">2</div><div><b>Hata mesajı:</b> olduğu gibi okuyun, not edin.</div></div>
<div class="adim"><div class="n">3</div><div><b>Bilgi topla:</b> status, ip a, lsblk…</div></div>
<div class="adim"><div class="n">4</div><div><b>Tek değişiklik:</b> aynı anda birden çok şeyi değiştirmeyin.</div></div>
<div class="adim"><div class="n">5</div><div><b>Sına:</b> sorun geçti mi?</div></div>
<div class="adim"><div class="n">6</div><div><b>Geri al, bildir:</b> FATİH PYS'ye denediklerinizi yazın.</div></div>`,
sorular: [
{ tip: 'sirala', s: 'Altı adımı sıraya koyun.', ogeler: ['Belirti', 'Hata mesajı', 'Bilgi topla', 'Tek değişiklik', 'Sına', 'Geri al, bildir'], a: 'Yeniden başlatmadan önce bakılır.' },
{ tip: 'coktan', s: 'Neden aynı anda tek değişiklik yapılır?', c: ['Daha hızlı olduğu için', 'Hangi değişikliğin işe yaradığı bilinsin diye', 'Kural olduğu için', 'Tahta yorulmasın diye'], d: 1, a: 'Geri almak da kolaylaşır.' }
]},
{ id: 'k2', ad: 'Hizmetler, sürücüler, ağ, bellek', slayt: [21, 22, 23, 24, 25],
soru: 'Giriş ekranı dondu. Tahtayı kapatıp açmak yerine ne yapılabilir?',
cevap: 'Yalnızca giriş ekranı hizmeti yeniden başlatılır: sudo systemctl restart lightdm (BT). Açık oturumlar kapanır.',
icerik: `
<table><tr><th>Konu</th><th>Bak</th><th>Dene (BT)</th></tr>
<tr><td>Hizmet</td><td><code>systemctl status display-manager</code></td><td><code>sudo systemctl restart lightdm</code></td></tr>
<tr><td>Sürücü</td><td><code>lspci -k</code> · <code>lsmod | grep -i btusb</code></td><td><code>sudo modprobe -r btusb</code> · <code>sudo modprobe btusb</code></td></tr>
<tr><td>Ağ</td><td><code>nmcli device status</code> · <code>ip a</code> · <code>ping -c 4 eba.gov.tr</code></td><td><code>nmcli radio wifi on</code> · <code>sudo systemctl restart NetworkManager</code></td></tr>
<tr><td>Bellek</td><td><code>free -h</code> · <code>top</code> (q ile çık)</td><td><code>pkill programadı</code></td></tr>
<tr><td>Dokunmatik</td><td><code>xinput list</code></td><td>Modül: <code>usbtouchscreen</code>; paket: <code>eta-touchdrv</code></td></tr></table>
<p class="kucuk">Windows karşılıkları: services.msc, Aygıt Yöneticisi, ipconfig, Görev Yöneticisi / taskkill.</p>
<div class="uyari"><b>DOKUNMATİK SIRASI</b>Önce dokunmatik anahtarı ve çerçeve temizliği, sonra kalibrasyon, en son sürücü. eta-touchdrv kaldırılınca dokunmatik tamamen gider: fare ve klavye hazır olsun.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Belirtiyi ilk bakış komutuyla eşleştirin.', sol: ['İnternet yok', 'Tahta yavaşladı', 'Giriş ekranı dondu'], sag: ['nmcli device status', 'free -h ve top', 'systemctl status display-manager'], d: [0, 1, 2], a: 'Önce bak, sonra dene.' },
{ tip: 'coktan', s: 'Windows’taki ipconfig’in Pardus karşılığı?', c: ['ip a', 'ls -la', 'pwd', 'lsblk'], d: 0, a: 'inet satırı adresi gösterir.' },
{ tip: 'coktan', s: 'Dokunmatik hiç çalışmıyor. İlk adım?', c: ['eta-touchdrv’yi kaldırmak', 'Dokunmatik anahtarı ve çerçeve temizliği', 'GRUB’u yeniden kurmak', 'Tahtayı formatlamak'], d: 1, a: 'Sürücü en son, BT sorumlusunca.' }
]},
{ id: 'k3', ad: 'Günlükler ve “komut bulunamadı”', slayt: [26, 27, 28],
soru: '“xinput komutu bulunamadı, ama şununla kurulabilir: apt install xinput” mesajı ne söylüyor?',
cevap: 'Program kurulu değil ve hangi paketin kurulacağını söylüyor. Kurulumu BT sorumlusu yapar.',
icerik: `
<ul class="m"><li><code>journalctl -b -p err</code>: bu açılıştan beri yalnızca hatalar (Windows: Olay Görüntüleyicisi).</li>
<li><code>sudo dmesg | tail</code>: takılan USB, dokunmatik gibi aygıtların son olayları.</li>
<li>Başlangıç Onarma'daki “Sistem günlüklerini çıkart” da bu kayıtları toplar.</li></ul>
<table><tr><th>Belirti</th><th>Bak</th><th>Dene</th></tr>
<tr><td>USB görünmüyor</td><td><code>lsblk</code> · <code>lsusb</code></td><td>Başka port; <code>sudo dmesg | tail</code></td></tr>
<tr><td>Yazıcı yazdırmıyor</td><td><code>lpstat -p</code></td><td><code>cancel -a</code></td></tr>
<tr><td>Program dondu</td><td><code>top</code> · <code>free -h</code></td><td><code>pkill ad</code></td></tr></table>`,
sorular: [
{ tip: 'coktan', s: 'Bu açılıştaki hataları hangi komut gösterir?', c: ['journalctl -b -p err', 'pwd', 'ls', 'nano'], d: 0, a: 'Hatanın adı arıza kaydına yazılır.' },
{ tip: 'acik', s: 'Altı adımı kullanarak bir vakayı (ör. internet yok) tek cümlelik arıza kaydına dönüştürün.' }
]},
{ id: 'k4', ad: 'GRUB ve grub rescue (gösterim)', slayt: [29, 30],
soru: 'Tahta “grub rescue>” ekranında. Okulda öğretmen terminalle mi onarır?',
cevap: 'Hayır. Kolay ve güvenli yol kurulum USB’si › Başlangıç Onarma › GRUB onar. Terminal yolu BT sorumlusu içindir; sanal makinede gösterilir.',
icerik: `
<table><tr><th>Komut</th><th>Ne yapar</th></tr>
<tr><td><code>sudo update-grub</code></td><td>Açılış menüsünü yeniden oluşturur</td></tr>
<tr><td><code>sudo grub-install /dev/sda</code></td><td>GRUB'u diske yeniden yazar</td></tr>
<tr><td><code>sudo grub-install --removable</code></td><td>Yedek yola yazar: Vestel Faz 2, pili zayıf tahtalar</td></tr>
<tr><td><code>sudo fsck -y /dev/sda1</code></td><td>Dosya sistemini onarır (bölüm bağlı değilken)</td></tr></table>
<h2>grub rescue></h2>
<pre><code>ls
set root=(hd0,gpt2)
set prefix=(hd0,gpt2)/boot/grub
insmod normal
normal</code></pre>
<p>Açılınca <code>sudo grub-install /dev/sda</code> ve <code>sudo update-grub</code>. Windows menüde yoksa <code>/etc/default/grub</code> içine <code>GRUB_DISABLE_OS_PROBER=false</code>, sonra <code>sudo update-grub</code>.</p>
<p class="kucuk">gpt2 örnektir; ls çıktısında /boot/grub'u içeren bölüm seçilir.</p>`,
sorular: [
{ tip: 'coktan', s: 'Okulda grub ekranında kalan tahta için öğretmene önerilen yol?', c: ['grub rescue komutları', 'Kurulum USB’si › Başlangıç Onarma', 'Format', 'BIOS’u sıfırlamak'], d: 1, a: 'Terminal yolu uzman içindir.' },
{ tip: 'coktan', s: 'Windows açılış menüsünde görünmüyorsa /etc/default/grub’a ne yazılır?', c: ['GRUB_DISABLE_OS_PROBER=false', 'OS_Prober=TRUE', 'WINDOWS=on', 'grub=windows'], d: 0, a: 'Ardından sudo update-grub.' }
]}
];
const _G5D5 = [
{ id: 'k1', ad: 'Terminalde dört kural', slayt: [31],
soru: 'Bir PDF’ten kopyaladığınız komut doğru göründüğü hâlde çalışmıyor. Neden olabilir?',
cevap: 'Belgeler -- işaretini uzun tireye, düz tırnağı kıvrık tırnağa çevirebilir. Komutu elle yazmak en güvenlisi.',
icerik: `
<div class="adim"><div class="n">1</div><div><b>Önce okuyun:</b> PDF, Word, WhatsApp tire ve tırnağı değiştirebilir.</div></div>
<div class="adim"><div class="n">2</div><div><b>Tehlikeli komut yok:</b> rm -rf, chmod 777 kullanılmaz; betiğe parola yazılmaz.</div></div>
<div class="adim"><div class="n">3</div><div><b>sudo yalnız gerekince:</b> parola paylaşılmaz; slayta, nota, ekran görüntüsüne girmez.</div></div>
<div class="adim"><div class="n">4</div><div><b>Önce sanal makine:</b> fstab, GRUB ve sürücü değişiklikleri okul tahtasında denenmez.</div></div>`,
sorular: [
{ tip: 'coktan', s: 'fstab, GRUB ve sürücü değişiklikleri nerede denenir?', c: ['Okul tahtasında', 'Sanal makinede', 'Öğrenci bilgisayarında', 'Hiçbir yerde'], d: 1, a: 'Hatalı değişiklik tahtayı açılmaz yapabilir.' },
{ tip: 'coktan', s: 'Hangisi terminal kurallarına aykırıdır?', c: ['Komutu elle yazmak', 'chmod 777 ile her şeye izin vermek', 'Hata mesajını okumak', 'Önce sanal makinede denemek'], d: 1, a: 'Doğru izin chmod +x ya da 755.' }
]},
{ id: 'k2', ad: 'Değerlendirme', slayt: [32],
soru: 'Kurstan başarılı sayılmak için ne gerekir?',
cevap: 'Toplam puanın en az 70, final sınavının en az 50 olması. Konu soruları %40, tamamlama %20, final %40.',
icerik: `
<table><tr><th>Bileşen</th><th>Ağırlık</th></tr>
<tr><td>Konu sonu soruları (ilk deneme)</td><td>%40</td></tr>
<tr><td>Tamamlama, açık uçlu cevaplar</td><td>%20</td></tr>
<tr><td>Final sınavı (sitede ya da basılı)</td><td>%40</td></tr></table>
<ul class="m"><li><b>Başarı:</b> toplam 70 ve finalde en az 50.</li>
<li>Tahtadaki uygulamalar puanlanmaz: sınıfta her kursiyere tahta düşmez.</li>
<li>Basılı final kâğıdını eğitmen siteye işler. Ön test puana girmez, son testle karşılaştırılır.</li>
<li>Karnenizi <a href="/karne">Karnem</a> sayfasından izleyin.</li></ul>`,
sorular: [
{ tip: 'coktan', s: 'Final sınavının ağırlığı nedir?', c: ['%20', '%40', '%50', '%100'], d: 1, a: 'Konu soruları da %40’tır.' },
{ tip: 'acik', s: 'Bu beş günde öğrendiğiniz ve sınıfta ilk kullanacağınız şey nedir? Neden?' }
]}
];

var GUN = {
no: 5, ad: 'Terminal ve Sorun Çözme',
sunum: 'https://claude.ai/artifact/PWS3yEdpwJBVqbVZ4GSQdu',
kaynak: _K5, video: null,
dersler: [
{ no: 1, ad: 'Terminalin mantığı', konular: _G5D1 },
{ no: 2, ad: 'Dosyalar ve betikler', konular: _G5D2 },
{ no: 3, ad: 'Programlar ve diskler', konular: _G5D3 },
{ no: 4, ad: 'Sorun çözme', konular: _G5D4 },
{ no: 5, ad: 'Değerlendirme ve kapanış', konular: _G5D5 }
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
