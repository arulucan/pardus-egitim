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


var GUN = {
no: 2, ad: 'Tahtaya Giriş ve Oturum',
sunum: 'https://claude.ai/artifact/Sg4e8Ky9g5MSX5AFjwshDc',
kaynak: _K2, video: _V2,
dersler: [
{ no: 1, ad: 'Kullanıcı türleri ve oturum', konular: [] },
{ no: 2, ad: 'EBA karekodu ile giriş', konular: [] },
{ no: 3, ad: 'İnternet yoksa: USB anahtar ve USB ile çalışma', konular: _G2D3 },
{ no: 4, ad: 'Masaüstü', konular: [] },
{ no: 5, ad: 'Dosyalarım', konular: [] }
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
