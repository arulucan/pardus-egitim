const _K2 = [
['ETAP 23 Oturum Açma Yöntemleri ve Yapılandırma (resmî belge, PDF)', 'https://indir.pardus.org.tr/ETAP/ETAP23/ETAP23-Oturum-Acma-Yontemleri-ve-Yapilandirma.pdf', 'Karekod, USB ve parola ile giriş; Etap Yetkili ve Sınırlı Erişim'],
['Pardus ETAP Rehber – Sık sorulan sorular', 'https://rehber.etap.org.tr/sikca-sorulan-sorular', 'Tahtadaki ETA Yardım › Rehber ile aynı'],
['Pardus Belgeler – Bilgi Bankası', 'https://belge.pardus.org.tr/', 'Arama kutusuna “USB” yazın'],
['Pardus Forum – ETAP', 'https://forum.pardus.org.tr/c/projeler/etap/29', 'Benzer sorunu yaşayanların çözümleri']
];
const _V2 = { baslik: 'Pardus ETAP 23 resmî tanıtım videoları', kanal: 'Pardus (bulut.pardus.org.tr)', url: 'https://bulut.pardus.org.tr/s/MSSsLqRc2aY56om', not: 'Karekod ve USB ile oturum açma, ETA Kayıt, Sınırlı Erişim videoları. ETAP 23 sürümünde çekildi; ETAP 25’te ekranlar biraz farklı olabilir.' };

const _G2D3 = [
{ id:'k1', ad:'İnternet yoksa tahtaya nasıl girerim?', slayt:[9],
soru:'İnternet gitti, ders başlıyor ve bu tahtada daha önce hiç oturum açmadınız. Ne yaparsınız?',
cevap:'USB anahtarınız varsa onunla girersiniz. Yoksa son çare olarak ortak Öğretmen hesabını kullanırsınız; kişisel dosya bırakmazsınız.',
icerik:`
<p>Karekod girişi internet ister. İnternet yoksa üç yol vardır:</p>
<ul class="agacg">
<li><b>Yerel parola</b> – bu tahtada daha önce karekodla girdiyseniz belirlediğiniz parola</li>
<li><b>USB anahtar</b> – ETA USB Kaydedici ile EBA hesabınıza bağladığınız bellek; takınca giriş yapılır</li>
<li><b>Ortak Öğretmen hesabı</b> – son çare; dosyalar herkese açık</li>
</ul>
<h2>Hangi yolu seçerim?</h2>
<div class="karar">
<div class="kd">İnternet var mı?</div>
<div class="dal">
<div><div class="ok"><span>Evet</span></div><div class="kd son">Karekodla gir</div></div>
<div><div class="ok"><span>Hayır</span></div><div class="kd">Bu tahtada daha önce karekodla girdin mi?</div>
<div class="dal">
<div><div class="ok"><span>Evet</span></div><div class="kd son">Yerel parolanla gir</div></div>
<div><div class="ok"><span>Hayır</span></div><div class="kd">USB anahtarın var mı?</div>
<div class="dal">
<div><div class="ok"><span>Evet</span></div><div class="kd son">Belleği tak, gir</div></div>
<div><div class="ok"><span>Hayır</span></div><div class="kd cere">Ortak Öğretmen hesabı<br><span style="font-weight:400;font-size:14px">dosya bırakma, derste çık</span></div></div>
</div></div>
</div></div>
</div>
</div>
<div class="ipucu"><b>İPUCU</b>USB anahtar her tahtada çalışır ve bir kez hazırlanır. İnternetin sık kesildiği okullarda ilk iş budur.</div>
<div class="win"><b>WINDOWS'TA</b>Windows tahtalarda ortak bir yerel hesap vardı; Pardus'ta her öğretmenin kendi hesabı olması bu yüzden önemlidir.</div>`,
video:true,
sorular:[
{tip:'coktan', s:'İnternet yok, bu tahtada daha önce hiç girmediniz ve USB anahtarınız yok. Hangisi doğru?', c:['Yerel parolayla girerim','Ortak Öğretmen hesabını kullanır, dosya bırakmam','Etap Yetkili parolasını sorarım','Ders yapmam'], d:1, a:'Yerel parola yalnızca daha önce karekodla girilen tahtada vardır. Etap Yetkili parolası öğretmene verilmez.'},
{tip:'eslestir', s:'Giriş yolunu doğru durumla eşleştirin.', sol:['Karekod','Yerel parola','USB anahtar'], sag:['İnternet var','Bu tahtada daha önce karekodla girdim','İnternet yok, hazırladığım bellek yanımda'], d:[0,1,2], a:'Karekod internet ister; yerel parola o tahtaya özgüdür; USB anahtar her tahtada çalışır.'},
{tip:'acik', s:'Okulunuzda internet sık kesiliyorsa öğretmenlere hangi hazırlığı önerirsiniz? Neden?'}
]},
{ id:'k2', ad:'USB anahtar nasıl hazırlanır?', slayt:[10,11],
soru:'Bir USB belleği EBA hesabınıza bağlarsanız internet olmadan nasıl giriş yapılabilir?',
cevap:'Bellek bir kez, internet varken EBA hesabınızla eşleştirilir. Sonra giriş ekranında takınca tahta sizi tanır; internet gerekmez.',
icerik:`
<ul class="m"><li><b>Ne zaman internet gerekir?</b> Yalnızca kayıt sırasında. Sonraki girişlerde gerekmez.</li>
<li><b>Kim yapar?</b> Öğretmenin kendisi; EBA bilgilerini kendisi yazar.</li></ul>
<h2>Adım adım</h2>
<div class="adim"><div class="n">1</div><div>Menüde <b>usb</b> ya da <b>eba</b> yazın, <b>ETA USB Kaydedici</b>'yi açın.<img src="/img/g2/usbk-ara.webp" alt="Menüde eba araması: EBA Anasayfa ve ETA USB Kaydedici" loading="lazy"></div></div>
<div class="adim"><div class="n">2</div><div><b>USB'yi EBA'ya Kaydet ve Hesap Oluştur</b> düğmesine basın. Kırmızı düğme belleğin hesapla bağını kaldırır.<img src="/img/g2/usbk-1.webp" alt="ETA USB Kaydedici: USB'yi EBA Hesabından Sil ve USB'yi EBA'ya Kaydet ve Hesap Oluştur" loading="lazy"></div></div>
<div class="adim"><div class="n">3</div><div>Belleği boyutundan tanıyıp seçin, <b>Seç</b>'e basın.<img src="/img/g2/usbk-2.webp" alt="USB Bellek Seçiniz: /dev/sdb1 30.8 GB" loading="lazy"></div></div>
<div class="adim"><div class="n">4</div><div>EBA girişi: <b>e-Devlet</b> ya da <b>MEBBİS</b>.<img src="/img/g2/usbk-3.webp" alt="EBA Girişi: e-Devlet, MEBBİS, yurt dışı, akademik, Piktes girişi" loading="lazy"></div></div>
<div class="adim"><div class="n">5</div><div>Bilgilerinizi kendiniz girin; kayıt tamamlanır. Oturumu kapatıp giriş ekranında belleği takarak deneyin.<img src="/img/g2/usbk-4.webp" alt="MEBBİS kullanıcı girişi: güvenlik kodu, kullanıcı adı, şifre" loading="lazy"></div></div>
<div class="uyari"><b>BELLEK KAYBOLURSA</b>ETA USB Kaydedici'de kırmızı <b>USB'yi EBA Hesabından Sil</b> düğmesiyle bağı hemen kaldırın. Bulan kişi o bellekle sizin hesabınızla giriş yapabilir.</div>`,
video:true, kilavuz:'usb-anahtar',
sorular:[
{tip:'sirala', s:'USB anahtar hazırlama adımlarını sıraya koyun.', ogeler:['ETA USB Kaydedici\'yi aç','“USB\'yi EBA\'ya Kaydet” düğmesine bas','Belleği seç','e-Devlet ya da MEBBİS ile giriş yap','Oturumu kapatıp belleği takarak dene'], a:'Kayıt internetle bir kez yapılır; son adımda girişin çalıştığı denenir.'},
{tip:'coktan', s:'USB anahtarla giriş yaparken internet gerekir mi?', c:['Her girişte gerekir','Yalnızca kayıt sırasında gerekir','Hiç gerekmez, kayıt da internetsiz yapılır','Yalnızca ilk girişte gerekir'], d:1, a:'Kayıt EBA ile eşleştirme yaptığı için internet ister; sonraki girişler internetsizdir.'},
{tip:'coktan', s:'USB anahtarınızı kaybettiniz. İlk ne yaparsınız?', c:['Yeni bellek alırım, başka bir şey gerekmez','ETA USB Kaydedici\'de bağı kaldırırım','Tahtayı biçimlendiririm','EBA şifremi paylaşırım'], d:1, a:'Kırmızı düğme kaybolan belleğin hesapla bağını koparır.'}
]},
{ id:'k3', ad:'USB anahtar hataları', slayt:[12],
soru:'Kayıt sırasında hata aldınız. Sorunun bellekte mi, EBA sunucusunda mı olduğunu nasıl anlarsınız?',
cevap:'Hata mesajını okuyarak. “Bölümlendirilmemiş veya bağlı değil” bellekten, “502” EBA sunucusundan kaynaklanır.',
icerik:`
<div class="ikili">
<div class="kart" style="margin:0"><b>Bellekte sorun</b>
<figure class="gorsel" style="margin:6px 0"><img src="/img/g2/usbk-hata-bolum.webp" alt="Uyarı: seçili USB bellek bölümlendirilmemiş veya bölümleri sistemde bağlı değil" loading="lazy"></figure>
<ul class="m"><li>Bellek boş, biçimsiz ya da bağlanmamış</li><li>Çıkarıp yeniden takın</li><li>Olmazsa <b>USB Biçimlendirici</b> (veri silinir)</li></ul></div>
<div class="kart" style="margin:0"><b>Sunucuda sorun</b>
<figure class="gorsel" style="margin:6px 0"><img src="/img/g2/usbk-hata502.webp" alt="Hata: EBA sunucusu hatalı kod döndürdü, Kod 502 Bad Gateway" loading="lazy"></figure>
<ul class="m"><li>EBA o an yanıt vermiyor</li><li>Sorun sizde ya da bellekte değil</li><li>Birkaç dakika sonra tekrar deneyin</li></ul></div>
</div>
<div class="ipucu"><b>HATA MESAJINI OKUYUN</b>Mesajdaki ipucu, sorunun kimde olduğunu söyler. Bu alışkanlık 5. günde terminalde sorun çözerken de işe yarar.</div>`,
sorular:[
{tip:'eslestir', s:'Hata mesajını doğru çözümle eşleştirin.', sol:['“Bölümlendirilmemiş veya bağlı değil”','“EBA sunucusu hatalı kod döndürdü, 502”'], sag:['Belleği çıkarıp tak, olmazsa biçimlendir','Birkaç dakika bekleyip tekrar dene'], d:[0,1], a:'İlki bellekten, ikincisi sunucudan kaynaklanır.'},
{tip:'coktan', s:'502 hatası aldınız. Hangisi yanlış olur?', c:['Birkaç dakika beklemek','Belleği hemen biçimlendirmek','Daha sonra tekrar denemek','Başka bir tahtada da aynı hatayı görmek'], d:1, a:'502 sunucu hatasıdır; belleği biçimlendirmek veriyi boşuna siler.'}
]},
{ id:'k4', ad:'USB bellekle güvenli çalışmak', slayt:[13],
soru:'Ders bitti, belleği hemen çektiniz. Bir sonraki tahtada bellek açılmadı. Neden olabilir?',
cevap:'Güvenli çıkarmadan çekilen bellek, özellikle NTFS ise, “kirli” işaretlenir ve başka cihazda açılmayabilir.',
icerik:`
<ul class="agacg"><li><b>Sıra:</b> önce oturum, sonra USB</li><li><b>Bellek kişiye özeldir:</b> kişisel hesapta takılan bellek yalnızca o hesapta görünür</li><li><b>İş bitince:</b> güvenli çıkar, sonra çek</li></ul>
<div class="adim"><div class="n">1</div><div>Oturumu açtıktan sonra takın; masaüstünde simgesi çıkar.<img src="/img/g2/ana-ekran-usb.webp" alt="Masaüstünde USB bellek simgesi" loading="lazy"></div></div>
<div class="adim"><div class="n">2</div><div><b>Bilgisayar › Çıkarılabilir Diskler</b>. Yol: <code>/media/kullanıcı/bellek</code><img src="/img/g2/bilgisayarim.webp" alt="Bilgisayarım penceresi: Ev, Kök Dizin ve Çıkarılabilir Diskler" loading="lazy"></div></div>
<div class="adim"><div class="n">3</div><div><b>Çıkar (⏏)</b> düğmesine basın, sonra çekin.<img src="/img/g2/usb-guvenli.webp" alt="Çıkarılabilir diskler satırında durdur, çıkar ve bilgi düğmeleri" loading="lazy"></div></div>
<div class="win"><b>WINDOWS'TA</b>Görev çubuğundaki “Donanımı güvenle kaldır” simgesinin karşılığıdır.</div>`,
kilavuz:'usb-sorun',
sorular:[
{tip:'sirala', s:'Belleği doğru kullanma sırası hangisi?', ogeler:['Oturumu aç','Belleği tak','Dosyayı aç ve kapat','Çıkar (⏏) düğmesine bas','Belleği çek'], a:'Önce oturum, en son güvenli çıkarma ve çekme.'},
{tip:'coktan', s:'Ortak Öğretmen hesabında açtığınız belleği kimler görebilir?', c:['Yalnızca ben','Bu hesabı kullanan herkes, bellek takılıyken','Hiç kimse','Yalnızca Etap Yetkili'], d:1, a:'Bellek, takıldığı hesabın oturumunda görünür; ortak hesapta herkes erişebilir.'},
{tip:'acik', s:'Öğretmenlerin belleklerinin sık bozulduğunu gördünüz. Onlara iki öneriniz ne olur?'}
]},
{ id:'k5', ad:'USB araçları ve Biçimlendirici', slayt:[14,15],
soru:'Menüde “usb” yazınca dört araç çıkıyor. Bozuk bir belleği silmeden önce hangisini denersiniz?',
cevap:'ETA USB Onarıcı. Biçimlendirme en son çaredir, çünkü bellekteki her şeyi siler.',
icerik:`
<figure class="gorsel"><img src="/img/g2/usb-araclar.webp" alt="Menüde usb araması: ETA USB Kaydedici, ETA USB Onarıcı, Pardus Disk Kalıbı Yazıcı, Pardus USB Biçimlendirici" loading="lazy"><figcaption>Menü › “usb”</figcaption></figure>
<table><tr><th>Araç</th><th>Ne yapar?</th></tr>
<tr><td><b>ETA USB Kaydedici</b></td><td>Belleği EBA hesabına bağlar (USB anahtar)</td></tr>
<tr><td><b>ETA USB Onarıcı</b></td><td>Açılmayan, hatalı belleği onarmayı dener</td></tr>
<tr><td><b>Pardus Disk Kalıbı Yazıcı</b></td><td>ISO dosyasını belleğe yazar (kurulum belleği, 1. gün)</td></tr>
<tr><td><b>Pardus USB Biçimlendirici</b></td><td>Belleği siler, yeni biçimde hazırlar</td></tr></table>
<h2>USB Biçimlendirici</h2>
<div class="ikili">
<figure class="gorsel"><img src="/img/g2/bicim-1.webp" alt="Pardus USB Biçimlendirici: bellek, dosya sistemi, cihaz ismi, yavaş biçimlendir, diski şifrele, Başlat" loading="lazy"><figcaption>Belleği ve biçimi seçin, Başlat</figcaption></figure>
<figure class="gorsel"><img src="/img/g2/bicim-2.webp" alt="Dosya sistemi listesi: FAT32, EXT4, NTFS, EXFAT, BTRFS" loading="lazy"><figcaption>Dosya sistemi seçenekleri</figcaption></figure>
</div>
<table><tr><th>Biçim</th><th>Dosya sınırı</th><th>Ne zaman?</th></tr>
<tr><td><b>exFAT</b></td><td>Pratikte yok</td><td>Öğretmen belleği için ilk tercih</td></tr>
<tr><td>FAT32</td><td>4 GB</td><td>Eski cihazlar</td></tr>
<tr><td>NTFS</td><td>Pratikte yok</td><td>Güvenli çıkarılmazsa sorun çıkarır</td></tr>
<tr><td>EXT4 · BTRFS</td><td>–</td><td>Yalnızca Linux; Windows okuyamaz</td></tr></table>
<div class="uyari"><b>DİKKAT</b>Biçimlendirme bellekteki her şeyi siler. <b>Yavaş biçimlendir</b> tüm baytları sıfırlar, uzun sürer. <b>Diski şifrele</b> seçilirse bellek parolasız açılmaz.</div>
<div class="win"><b>WINDOWS'TA</b>Dosya Gezgini › belleğe sağ tık › Biçimlendir. Komutla: <code>format E: /FS:exFAT /Q</code></div>`,
kilavuz:'usb-bicimlendirici',
sorular:[
{tip:'eslestir', s:'Aracı yaptığı işle eşleştirin.', sol:['ETA USB Kaydedici','ETA USB Onarıcı','Pardus Disk Kalıbı Yazıcı','Pardus USB Biçimlendirici'], sag:['Belleği EBA hesabına bağlar','Hatalı belleği onarmayı dener','ISO\'yu belleğe yazar','Belleği siler, yeniden hazırlar'], d:[0,1,2,3], a:'Sıra: anahtar, onarım, kurulum belleği, biçimlendirme.'},
{tip:'coktan', s:'Hem Windows hem Pardus\'ta kullanılacak öğretmen belleği için en uygun biçim hangisi?', c:['EXT4','exFAT','BTRFS','FAT32 (4 GB üstü dosyalar için)'], d:1, a:'exFAT iki sistemde de açılır ve 4 GB sınırı yoktur.'},
{tip:'coktan', s:'“USB görünmüyor” dendiğinde ilk ne yapılır?', c:['Hemen biçimlendirmek','Başka porta, sonra başka bilgisayara takmak','Tahtayı yeniden kurmak','Belleği atmak'], d:1, a:'Sıra: başka port → başka bilgisayar → ETA USB Onarıcı → en son biçimlendirme.'}
]}
];


const _G2D1 = [
{ id: 'k1', ad: 'Açılış ekranı', slayt: [3],
soru: 'Tahtanın giriş ekranında parolanızı yazdınız ama kabul edilmiyor. İlk neye bakarsınız?',
cevap: 'Caps Lock’a. Sonra o tahtada daha önce karekodla girip girmediğinize: yerel parola yalnızca o tahtada geçerlidir.',
icerik: `
<p>Giriş ekranında iki yol vardır: <b>karekod</b> ya da <b>parola</b>.</p>
<ul class="agacg"><li><b>Sol alt:</b> karekod simgesi karekod ekranına geçer; orada aynı köşede anahtar çıkar, parolaya döner.</li>
<li><b>Orta:</b> kullanıcı adı ve parola; göz simgesi yazdığınız parolayı gösterir.</li>
<li><b>Sağ alt:</b> Sınırlı Erişim, <b>ekran klavyesi</b>, kablosuz ağ, kullanıcı değiştir, kapat ve menü (☰).</li>
<li><b>Num Lock göstergesi:</b> köşede “1” simgesi; rakamlı parolada açık olsun.</li></ul>
<p class="kucuk">Giriş kutusu ve simgeler tahtaya göre ekranın solunda ya da sağında görünebilir (23.12.2026, Vestel tahtada görüldü). Menü (☰) › Oturum'da <b>Cinnamon</b> seçili kalır; “Cinnamon (Software Rendering)” yalnızca ekran kartı sorununda BT sorumlusunun denediği yedek oturumdur.</p>
<div class="ipucu"><b>İPUCU</b>Fiziksel klavyesi olmayan tahtada parolayı ekran klavyesiyle yazın. Rakamlar çıkmıyorsa Num Lock'a, harfler büyükse Caps Lock'a bakın.</div>`,
sorular: [
{ tip: 'coktan', s: 'Giriş ekranında karekod ile parola arasında nasıl geçilir?', c: ['Tahtayı yeniden başlatarak', 'Sol alttaki simgeyle', 'Ses düğmesiyle', 'Geçilemez'], d: 1, a: 'Parola ekranında karekod, karekod ekranında anahtar simgesi görünür.' },
{ tip: 'coktan', s: 'Parola kabul edilmiyor. İlk bakılacak yer neresidir?', c: ['İnternet', 'Caps Lock', 'Ses ayarı', 'Ekran parlaklığı'], d: 1, a: 'Büyük harf açıkken parola yanlış yazılır.' },
{ tip: 'coktan', s: 'Parolanızdaki rakamlar ekranda çıkmıyor. Hangi tuşa bakılır?', c: ['Caps Lock', 'Num Lock', 'Shift', 'Esc'], d: 1, a: 'Num Lock kapalıyken sağdaki sayı tuşları rakam yazmaz.' }
]},
{ id: 'k2', ad: 'Kullanıcı türleri', slayt: [4, 5],
soru: 'Teneffüste tahtayı öğrencilere bırakacaksınız. Hangi hesap açık kalmalı?',
cevap: 'Sınırlı Erişim. Bu hesapta tarayıcı ve EBA yoktur; öğrenci sizin dosyalarınıza ulaşamaz.',
icerik: `
<table><tr><th>Hesap</th><th>Kim?</th><th>Dosyaları kim görür?</th><th>Ne zaman?</th></tr>
<tr><td><b>Kişisel hesap</b></td><td>İlk karekod girişinde oluşur</td><td>Yalnızca siz</td><td>Her ders, ilk tercih</td></tr>
<tr><td><b>Öğretmen</b> (ogretmen)</td><td>Okuldaki tüm öğretmenler</td><td>Bu hesabı kullanan herkes</td><td>Karekod çalışmazsa, geçici</td></tr>
<tr><td><b>Sınırlı Erişim</b> (ogrenci)</td><td>Öğrenciler</td><td>Kalıcı değil</td><td>Tahtayı öğrenciye bırakırken</td></tr>
<tr><td><b>Etap Yetkili</b> (etapadmin)</td><td>Yalnızca BT sorumlusu</td><td>Sistem ve tüm dosyalar</td><td>Kurulum, ayar, parola</td></tr></table>
<p>Sınırlı Erişim masaüstünde yalnızca Çöp ve Ev Dizini, panelde Kalem, Dosyalar ve ekran klavyesi vardır.</p>
<div class="uyari"><b>UNUTMAYIN</b>Ders bitince oturumu kapatın. Açık kalan kişisel hesap, öğrencinin dosyalarınıza ve EBA'nıza erişmesi demektir.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Durumu doğru hesapla eşleştirin.', sol: ['Her gün kendi dersim', 'Karekod çalışmadı, ders başlıyor', 'Teneffüste tahta öğrencide', 'Program kurulacak'], sag: ['Kişisel hesap', 'Ortak Öğretmen hesabı', 'Sınırlı Erişim', 'Etap Yetkili (BT sorumlusu)'], d: [0, 1, 2, 3], a: 'Etap Yetkili parolası yalnızca BT sorumlusunda olur.' },
{ tip: 'coktan', s: 'Ortak Öğretmen hesabına kaydettiğiniz dosyayı kimler görebilir?', c: ['Yalnızca siz', 'Bu hesabı kullanan herkes', 'Hiç kimse', 'Yalnızca öğrenciler'], d: 1, a: 'Ortak hesaba sınav, not, öğrenci bilgisi konmaz.' },
{ tip: 'acik', s: 'Okulunuzda ders bitince oturumu kapatmayan bir öğretmene ne söylersiniz?' }
]}
];
const _G2D2 = [
{ id: 'k1', ad: 'Karekod ile giriş', slayt: [6, 7],
soru: 'Karekodla giriş yaptınız ve ekranda “parolanızı değiştirin” penceresi çıktı. Bu parola nerede geçerli olacak?',
cevap: 'Yalnızca bu tahtada. İnternet kesildiğinde bu tahtaya o parolayla girersiniz; başka tahtada yeniden karekod okutursunuz.',
icerik: `
<div class="adim"><div class="n">1</div><div>Telefonda EBA uygulamasına öğretmen hesabınızla girin.</div></div>
<div class="adim"><div class="n">2</div><div>Menü › <b>Karekod</b>.</div></div>
<div class="adim"><div class="n">3</div><div>Tahtadaki karekodu okutun. Alttaki yeşil çubuk dolmadan okutun; dolarsa kod yenilenir.</div></div>
<div class="adim"><div class="n">4</div><div><b>İlk girişte</b> tahta sizin için hesap açar ve yeni parola ister. İki kez yazın, Tamam.</div></div>
<div class="ipucu"><b>HAZIRLIK</b>Telefonda EBA uygulaması güncel, saat otomatik, mobil veri açık olsun. Tahta da internete bağlı olmalı.</div>
<div class="win"><b>ETAP 23'TEN FARK</b>Parola her seferinde değil, ilk girişte bir kez istenir. ETAP 25'e temiz kurulumla geçen tahtalarda yeniden karekod okutulur.</div>`,
sorular: [
{ tip: 'sirala', s: 'Karekodla giriş adımlarını sıraya koyun.', ogeler: ['EBA uygulamasına gir', 'Menü › Karekod', 'Tahtadaki kodu okut', 'İlk girişte yeni parolayı belirle'], a: 'Parola yalnızca ilk girişte istenir.' },
{ tip: 'coktan', s: 'İlk girişte belirlediğiniz parola nerede geçerlidir?', c: ['Bütün tahtalarda', 'Yalnızca bu tahtada', 'EBA’da', 'MEBBİS’te'], d: 1, a: 'Yerel hesap parolasıdır.' }
]},
{ id: 'k2', ad: 'Karekod çalışmazsa', slayt: [8],
soru: 'Tahtada karekod yerine boş bir daire ve “Qr verisi alınıyor” yazısı var. Sorun nerede?',
cevap: 'Tahtanın internetinde. Karekod sunucudan gelir; internet yoksa gelmez. Parola ya da USB anahtarla girin.',
icerik: `
<table><tr><th>Belirti</th><th>Olası neden</th><th>İlk çözüm</th></tr>
<tr><td>Karekod gelmiyor, “Qr verisi alınıyor”</td><td>Tahtanın interneti yok</td><td>Ağ simgesine bakın; parola ya da USB anahtarla girin</td></tr>
<tr><td>Telefon okumuyor</td><td>Uygulama eski, kamera izni yok, yansıma</td><td>Güncelleyin, izin verin, açıyı değiştirin</td></tr>
<tr><td>Okuyor ama giriş olmuyor</td><td>Telefonun saati yanlış, mobil veri kapalı</td><td>Saati otomatiğe alın, veriyi açın</td></tr>
<tr><td>Eski Android'de hiç olmuyor</td><td>Uygulama desteği dışında</td><td>Başka telefon ya da yerel parola</td></tr>
<tr><td>Parola kabul edilmiyor</td><td>Caps Lock, başka tahtanın parolası</td><td>Caps Lock; bu tahtada ilk kez ise karekod</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'Belirtiyi ilk çözümle eşleştirin.', sol: ['“Qr verisi alınıyor”', 'Okuyor ama giriş olmuyor', 'Telefon kodu okumuyor'], sag: ['Tahtanın ağ bağlantısına bak', 'Telefonun saatini otomatiğe al', 'Uygulamayı güncelle, kamera izni ver'], d: [0, 1, 2], a: 'Sorunun kimde olduğunu belirti söyler.' },
{ tip: 'coktan', s: 'Derste karekodla giremeyen bir öğretmene en uygun öneri hangisidir?', c: ['Dersi iptal etmesi', 'Ortak hesapla devam edip sorunu teneffüste çözmesi', 'Etap Yetkili parolasını istemesi', 'Tahtayı yeniden başlatıp beklemesi'], d: 1, a: 'Ders aksamamalı; ortak hesapta kişisel dosya bırakılmaz.' }
]}
];
const _G2D4 = [
{ id: 'k1', ad: 'Cinnamon masaüstü ve panel', slayt: [16, 17, 22],
soru: 'Windows’taki Başlat menüsünün ve görev çubuğunun Pardus’taki karşılığı nedir?',
cevap: 'Sol alttaki PARDUS menüsü ve alttaki panel. Programı menüde adını yazarak bulur, sağ tıkla panele sabitlersiniz.',
icerik: `
<ul class="agacg"><li><b>Simgeler:</b> Bilgisayar, Çöp, Ev Dizini, Pardus Uyumlu Uygulamalar, Yazılım Merkezi</li>
<li><b>Panel (sol):</b> PARDUS menüsü, Kalem, EBA, Dosyalar, Chrome, Firefox, ekran klavyesi</li>
<li><b>Tepsi (sağ):</b> çalışma alanları, Bluetooth, klavye dili, çözünürlük, karekod okuyucu, güncelleyici, bildirimler, Wi-Fi, <b>USB kaldırma</b>, ses, saat</li></ul>
<table><tr><th>Pardus</th><th>Windows</th></tr><tr><td>Menü</td><td>Başlat menüsü</td></tr><tr><td>Panel</td><td>Görev çubuğu</td></tr>
<tr><td>Nemo</td><td>Dosya Gezgini</td></tr><tr><td>Sistem Ayarları</td><td>Ayarlar / Denetim Masası</td></tr></table>
<div class="ipucu"><b>TAHTADA SAĞ TIK</b>Parmağınızı basılı tutmaktır. Panel yanlış kenara kaydıysa: panelde sağ tık › Taşı.</div>
<div class="uyari"><b>EN BÜYÜK FARK</b>Sürücü harfi yoktur. USB bellek E: olmaz, /media altında klasör olarak görünür.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Pardus’taki adı Windows’taki karşılığıyla eşleştirin.', sol: ['Menü', 'Panel', 'Nemo', 'Sistem Ayarları'], sag: ['Başlat menüsü', 'Görev çubuğu', 'Dosya Gezgini', 'Denetim Masası'], d: [0, 1, 2, 3], a: 'Adlar farklı, işler aynı.' },
{ tip: 'coktan', s: 'Tahtada sağ tık nasıl yapılır?', c: ['İki kez dokunarak', 'Parmağı basılı tutarak', 'Üç parmakla dokunarak', 'Yapılamaz'], d: 1, a: 'Basılı tutunca sağ tık menüsü açılır.' }
]},
{ id: 'k2', ad: 'ETA Karşılayıcı', slayt: [18, 19],
soru: 'Tahtada ses gelmiyor ve yazılar çok küçük. Karşılayıcıda hangi adımlara bakarsınız?',
cevap: 'Ses çıkışı adımına ve çözünürlük adımına. Yazılar küçükse 4K %200 deneyin.',
icerik: `
<p>ETA Karşılayıcı her açılışta gelir; “Sonraki açılışta göster” işaretini kaldırarak kapatılır.</p>
<div class="adim"><div class="n">1</div><div>Hoş geldiniz</div></div>
<div class="adim"><div class="n">2</div><div><b>Çözünürlük</b>: 4K ya da FullHD</div></div>
<div class="adim"><div class="n">3</div><div><b>Ses çıkışı</b>: hoparlör seçimi ve deneme</div></div>
<div class="adim"><div class="n">4</div><div>Tema ve duvar kâğıdı</div></div>
<div class="adim"><div class="n">5</div><div>Gece Işığı (göz koruması)</div></div>
<div class="adim"><div class="n">6</div><div>Parola değiştir: <b>yalnızca BT sorumlusu</b></div></div>
<div class="adim"><div class="n">7</div><div>Uygulamalar ve destek: Pardus destek hattı 444 5 773</div></div>`,
sorular: [
{ tip: 'coktan', s: 'Ses gelmiyor. Karşılayıcının hangi adımı işe yarar?', c: ['Tema', 'Ses çıkışı', 'Duvar kâğıdı', 'Uygulamalar'], d: 1, a: 'Yanlış çıkış seçiliyse ses gelmez.' },
{ tip: 'coktan', s: 'Karşılayıcıdaki parola değiştirme adımını kim yapar?', c: ['Her öğretmen', 'BT sorumlusu', 'Öğrenciler', 'Okul müdürü'], d: 1, a: 'etapadmin ve ortak hesap parolaları yazılı materyale girmez.' }
]},
{ id: 'k3', ad: 'Uygulamacıklar ve çalışma alanları', slayt: [20, 21],
soru: 'Bir ekranda sunumunuz, ötekinde EBA açık dursun istiyorsunuz. Hangi özelliği kullanırsınız?',
cevap: 'Çalışma alanlarını. Ctrl+Alt+↑ ile hepsini görür, Ctrl+Alt+← → ile geçersiniz.',
icerik: `
<h2>Uygulamacık</h2>
<div class="adim"><div class="n">1</div><div>Panelin boş yerinde sağ tık › <b>Uygulamacıklar</b>.</div></div>
<div class="adim"><div class="n">2</div><div>Listeden seçin, alttaki <b>+</b> ile ekleyin. İndir sekmesinde yenileri var.</div></div>
<div class="uyari"><b>DİKKAT</b>Sağ tık menüsündeki Sil paneli kaldırır. Yanlışlıkla silinirse sağ tık › Sorun giderme.</div>
<h2>Çalışma alanları</h2>
<ul class="m"><li><b>Ctrl+Alt+↑</b> tüm alanlar · <b>Ctrl+Alt+← →</b> alanlar arası geçiş.</li>
<li>Sağ kenardaki + ile yeni alan; pencereyi sürükleyerek alan değiştirin.</li></ul>
<div class="win"><b>WINDOWS'TA</b>Görev görünümü ve sanal masaüstü (Win+Tab).</div>`,
sorular: [
{ tip: 'coktan', s: 'Bütün çalışma alanlarını gösteren kısayol hangisidir?', c: ['Ctrl+Alt+↑', 'Ctrl+C', 'Alt+F4', 'Ctrl+H'], d: 0, a: 'Ctrl+Alt+← → ile de alanlar arasında geçilir.' },
{ tip: 'acik', s: 'Kendi dersinizde çalışma alanlarını nasıl kullanırsınız? Bir örnek yazın.' }
]}
];
const _G2D5 = [
{ id: 'k1', ad: 'Dosyalarım (Nemo)', slayt: [23, 24, 25],
soru: 'Bir dosyayı sildiniz ama Çöp’te yok. Hangi tuşa basmış olabilirsiniz?',
cevap: 'Shift+Delete. Bu kısayol dosyayı çöpe göndermeden kalıcı siler; geri gelmez.',
icerik: `
<ul class="m"><li><b>Ev Dizini:</b> Belgeler, İndirilenler, Masaüstü, Resimler, Videolar… Yol: <code>/home/kullanıcı</code>.</li>
<li><b>Sol kenar:</b> yer imleri; Aygıtlar altında takılı USB ve ⏏ çıkar düğmesi.</li>
<li><b>Şablonlar:</b> buraya konan dosya sağ tık › Yeni belge menüsünde çıkar.</li>
<li><b>Gizli dosyalar:</b> adı noktayla başlar (<code>.config</code>, <code>.cache</code>); Ctrl+H ile görünür. Bilin, silmeyin.</li></ul>
<table><tr><th>İş</th><th>Kısayol</th></tr>
<tr><td>Yeni klasör</td><td>Ctrl+Shift+N</td></tr><tr><td>Yeniden adlandır</td><td>F2</td></tr>
<tr><td>Çöpe gönder</td><td>Delete</td></tr><tr><td>Kalıcı sil (geri gelmez)</td><td>Shift+Delete</td></tr>
<tr><td>Gizli dosyalar</td><td>Ctrl+H</td></tr><tr><td>Ek panel (iki pencere)</td><td>F3</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'İşi kısayolla eşleştirin.', sol: ['Yeni klasör', 'Yeniden adlandır', 'Gizli dosyaları göster', 'İki pencereli görünüm'], sag: ['Ctrl+Shift+N', 'F2', 'Ctrl+H', 'F3'], d: [0, 1, 2, 3], a: 'Kısayolların çoğu Windows ile aynıdır.' },
{ tip: 'coktan', s: 'Adı noktayla başlayan klasörler nedir?', c: ['Virüs', 'Programların ayarlarını tutan gizli klasörler', 'Silinmiş dosyalar', 'USB bellekler'], d: 1, a: 'Silinirse programın ayarı sıfırlanır.' }
]},
{ id: 'k2', ad: 'Kimin dosyası?', slayt: [26],
soru: 'Sınav sorularını ortak Öğretmen hesabının masaüstüne kaydettiniz. Kimler görebilir?',
cevap: 'Bu hesabı kullanan herkes. Sınav, not ve öğrenci bilgisi ortak hesapta tutulmaz; asıl kopya USB’de ya da EBA’da durur.',
icerik: `
<table><tr><th>Kaydettiğiniz yer</th><th>Kim görür?</th></tr>
<tr><td><code>/home/sizin-adınız</code> (kişisel hesap)</td><td>Yalnızca siz</td></tr>
<tr><td><code>/home/ogretmen</code> (ortak hesap)</td><td>Bu hesabı kullanan herkes</td></tr>
<tr><td>Hepsi</td><td>Etap Yetkili</td></tr></table>
<div class="uyari"><b>KURAL</b>Tahta yeniden kurulursa tahtadaki dosyalar silinir. Asıl kopya her zaman USB'de ya da EBA'da olsun.</div>`,
sorular: [
{ tip: 'coktan', s: 'Tahta yeniden kurulursa tahtadaki dosyalara ne olur?', c: ['Korunur', 'Silinir', 'EBA’ya taşınır', 'USB’ye taşınır'], d: 1, a: 'Bu yüzden asıl kopya USB’de ya da EBA’da durur.' },
{ tip: 'coktan', s: 'Sınav soruları için en doğru yer hangisidir?', c: ['Ortak hesabın masaüstü', 'Kişisel hesap ve asıl kopya USB ya da EBA’da', 'Sınırlı Erişim hesabı', 'Tahtanın Çöp kutusu'], d: 1, a: 'Ortak hesapta herkes görebilir.' },
{ tip: 'acik', s: 'Okulunuzdaki öğretmenlere dosyalarını nerede tutmalarını önerirsiniz? Neden?' }
]}
];

var GUN = {
no: 2, ad: 'Tahtaya Giriş ve Oturum',
sunum: 'https://claude.ai/artifact/Sg4e8Ky9g5MSX5AFjwshDc',
kaynak: _K2, video: _V2,
dersler: [
{ no: 1, ad: 'Açılış ekranı ve kullanıcı türleri', konular: _G2D1 },
{ no: 2, ad: 'EBA karekodu ile giriş', konular: _G2D2 },
{ no: 3, ad: 'İnternet yoksa: USB anahtar ve USB ile çalışma', konular: _G2D3 },
{ no: 4, ad: 'Cinnamon masaüstü', konular: _G2D4 },
{ no: 5, ad: 'Dosyalarım (Nemo)', konular: _G2D5 }
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
