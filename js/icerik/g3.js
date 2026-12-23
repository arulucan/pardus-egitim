// 3. gün: Tahtayla Ders Anlatmak
const _K3 = [
  ['Pardus ETAP Rehber – Sık sorulan sorular', 'https://rehber.etap.org.tr/sikca-sorulan-sorular', 'Tahtadaki ETA Yardım › Rehber ile aynı'],
  ['Pardus Belgeler – Bilgi Bankası', 'https://belge.pardus.org.tr/', 'Uygulama belgeleri'],
  ['Pardus Forum – ETAP', 'https://forum.pardus.org.tr/c/projeler/etap/29', 'Benzer sorun yaşayanların çözümleri']
];
const _G3D1 = [
{ id: 'k1', ad: 'Dokunma hareketleri', slayt: [3],
soru: 'Tahtada fare yok. Bir PDF’i nasıl kaydırır ve yakınlaştırırsınız?',
cevap: 'İki parmakla: yukarı aşağı kaydırma sayfayı gezdirir, parmakları açma yakınlaştırır, kısma uzaklaştırır.',
icerik: `
<div class="ikili"><div><b>Tek parmak</b><ul class="m"><li>Dokun: tıkla</li><li>İki kez dokun: aç</li><li>Sürükle: taşı</li><li>Basılı tut: <b>sağ tık</b></li></ul></div>
<div><b>İki parmak</b><ul class="m"><li>Yukarı / aşağı: sayfa kaydır</li><li>Sağa / sola: önceki ya da sonraki sayfa</li><li>Aç: yakınlaştır</li><li>Kıs: uzaklaştır</li></ul></div></div>
<p>Hareketler <b>Sistem Ayarları › Fare ve Dokunmatik Yüzey</b>'den açılıp kapatılır.</p>
<div class="ipucu"><b>NOT</b>Tahta modeline göre bazı hareketler farklı çalışabilir; kendi tahtanızda deneyin.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Hareketi işiyle eşleştirin.', sol: ['Parmağı basılı tutmak', 'İki parmağı açmak', 'İki parmakla yukarı kaydırmak'], sag: ['Sağ tık', 'Yakınlaştırma', 'Sayfayı kaydırma'], d: [0, 1, 2], a: 'Bu üçü derste en çok kullanılanlardır.' },
{ tip: 'coktan', s: 'Dokunma hareketleri nereden açılıp kapatılır?', c: ['ETA Karşılayıcı', 'Sistem Ayarları › Fare ve Dokunmatik Yüzey', 'Pardus Mağaza', 'ETA Kayıt'], d: 1, a: 'Hareketler buradan ayarlanır.' }
]},
{ id: 'k2', ad: 'Hangi kalem?', slayt: [4, 5, 6, 7, 8, 9, 10, 15],
soru: 'Öğrencilere işaretli PDF dağıtacaksınız. Pardus Kalem mi, E-Tahta mı?',
cevap: 'E-Tahta (ya da OpenBoard, Xournal++). Pardus Kalem çizimi .pen kaydeder; bu dosyayı yalnızca Pardus Kalem açar.',
icerik: `
<table><tr><th>Uygulama</th><th>Güçlü yanı</th><th>Kayıt</th></tr>
<tr><td><b>Pardus Kalem</b> (menü)</td><td>Ekranın üstüne yazar; saydam, siyah, beyaz zemin; Türkiye ve dünya haritası</td><td>.pen (yalnız Pardus Kalem açar)</td></tr>
<tr><td><b>E-Tahta</b> (masaüstü)</td><td>Sayfa şeridi, sayaç, ekran kontrolü, cetvel ve açıölçer</td><td>PDF olarak kaydet</td></tr>
<tr><td><b>OpenBoard</b> (Mağaza'dan)</td><td>Sayfa, belge, web modları</td><td>Dışa aktar › PDF</td></tr>
<tr><td><b>Xournal++</b> (menü)</td><td>Not defteri, formül aracı (Σ)</td><td>PDF olarak dışa aktar</td></tr></table>
<ul class="m"><li>Menüde “kalem” yazınca Çizim, Grafik Tablet, Pardus Kalem ve Xournal++ çıkar. Çizim ve Grafik Tablet resim programıdır.</li>
<li><b>E-Tahta'nın ekran kontrolü</b> tahtayı geçici dondurur: öğrenci dokunsa da bir şey değişmez.</li>
<li>Pardus Kalem'de sayfayı resim olarak paylaşmak için ekran görüntüsü düğmesi PNG kaydeder.</li></ul>
<div class="uyari"><b>FATİH KALEM</b>FATİH Kalem ve ETKS Plus Windows programıdır, resmî değildir; okul tahtalarında yoktur. “FATİH Kalem indir” gibi sitelerden .exe indirmeyin.</div>`,
sorular: [
{ tip: 'coktan', s: 'Pardus Kalem çizimi hangi uzantıyla kaydeder?', c: ['.pdf', '.pen', '.docx', '.xopp'], d: 1, a: '.pen dosyasını yalnızca Pardus Kalem açar.' },
{ tip: 'eslestir', s: 'Uygulamayı güçlü yanıyla eşleştirin.', sol: ['Pardus Kalem', 'E-Tahta', 'Xournal++'], sag: ['Ekranın üstüne hızlı not, harita zemini', 'Sayfa şeridi ve ekran kontrolü', 'Formül aracıyla not defteri'], d: [0, 1, 2], a: 'Ders türüne göre seçin.' },
{ tip: 'coktan', s: 'E-Tahta’daki “ekran kontrolü” ne yapar?', c: ['Ekranı kaydeder', 'Tahtayı geçici dondurur', 'Ekranı karartır', 'Kalibrasyon yapar'], d: 1, a: 'Öğrenci dokunsa da bir şey değişmez.' }
]},
{ id: 'k3', ad: 'Yazılım Merkezi ve eğitim uygulamaları', slayt: [11, 12, 13, 14, 16],
soru: 'Tahtada GeoGebra yok. Kendiniz internetten indirip kurar mısınız?',
cevap: 'Hayır. Programlar Yazılım Merkezi’nden (Pardus Mağaza) kurulur ve yönetici yetkisi ister; okulda BT sorumlusu kurar.',
icerik: `
<ul class="m"><li><b>Yazılım Merkezi / Pardus Mağaza:</b> Mağaza, Depo, Uygulamalarım, Güncellemeler sekmeleri. Ara › seç › Yükle.</li>
<li><b>OpenBoard:</b> kurulu gelmez; Mağaza'da “openb” aratılır, “OpenBoard · Etkileşimli Tahta” satırından yüklenir.</li>
<li><b>Hazır eğitim uygulamaları:</b> GeoGebra, GCompris, Kalzium, KBruch, KGeography, Kig, Gnome Satranç, Scratch, KStars, LibreOffice… Menüde adını yazarak kurulu olup olmadığına bakın.</li></ul>
<div class="uyari"><b>GÜVENLİK</b>Program yalnızca Yazılım Merkezi'nden kurulur. Kurulum yönetici parolası ister; parola yazılı materyale girmez.</div>
<div class="ipucu"><b>4. GÜN</b>Branşlara göre önerilen programları 4. günde ekran görüntüleriyle göreceğiz.</div>`,
sorular: [
{ tip: 'coktan', s: 'Tahtaya program kurmanın doğru yolu hangisidir?', c: ['İnternetten .exe indirmek', 'Yazılım Merkezi’nden, BT sorumlusunca', 'USB’den kopyalamak', 'Öğrenciye kurdurmak'], d: 1, a: 'Kurulum yönetici yetkisi ister.' },
{ tip: 'acik', s: 'Kendi branşınız için tahtada hangi uygulamayı kullanırdınız? Bir derste nasıl?' }
]}
];
const _G3D2 = [
{ id: 'k1', ad: 'PDF ile ders: iki yol', slayt: [17, 18],
soru: 'PDF’in 12. sayfasına yazdınız, 13’e geçtiniz, geri döndünüz. Yazınız durur mu?',
cevap: 'Durur. Pardus Kalem’de de E-Tahta’da da çizimler sayfa sayfa saklanır. Fark kayıtta: Pardus Kalem .pen kaydeder.',
icerik: `
<div class="ikili"><div class="kart" style="margin:0"><b>YOL 1 · Üstüne yaz</b><ul class="m"><li>PDF'i açın, Pardus Kalem'i saydam zeminde başlatın.</li><li>Paneldeki <b>Sayfa okları</b> PDF'i ileri, geri götürür.</li><li>Kayıt .pen olur, PDF değil.</li></ul></div>
<div class="kart" style="margin:0"><b>YOL 2 · İçine al</b><ul class="m"><li>PDF'i E-Tahta, OpenBoard ya da Xournal++ ile açın.</li><li>İşaretli hâli <b>PDF</b> olarak kaydedin.</li><li>Öğrenciye dağıtılabilir.</li></ul></div></div>
<div class="uyari"><b>KURAL</b>Öğrenciye dağıtılacak işaretli sayfa PDF olarak kaydedilir. .pen ve .xopp yalnızca kendi uygulamasında açılır.</div>`,
sorular: [
{ tip: 'coktan', s: 'Öğrencilere işaretli sayfayı dağıtmak için hangi yol seçilir?', c: ['Pardus Kalem ile .pen kaydetmek', 'E-Tahta ya da Xournal++ ile PDF olarak kaydetmek', 'Ekranı fotoğraflamak', 'Tahtayı kapatmak'], d: 1, a: 'PDF her cihazda açılır.' },
{ tip: 'coktan', s: 'Pardus Kalem’de PDF sayfaları nasıl değiştirilir?', c: ['Paneldeki Sayfa oklarıyla', 'Kalemi kapatıp açarak', 'Yalnızca fareyle', 'Değiştirilemez'], d: 0, a: 'Her sayfanın çizimi ayrı kalır.' }
]},
{ id: 'k2', ad: 'E-Tahta, OpenBoard, Xournal++ ile PDF', slayt: [20, 21, 22],
soru: 'Xournal++’ta “Kaydet” ile “PDF olarak dışa aktar” arasındaki fark nedir?',
cevap: 'Kaydet .xopp üretir; yalnızca Xournal++ ve yanındaki PDF ile açılır. Dışa aktar işaretli PDF üretir; herkes açar.',
icerik: `
<table><tr><th>Uygulama</th><th>Aç</th><th>İşaretli PDF</th></tr>
<tr><td>E-Tahta</td><td>Panel › <b>PDF aç</b>; sayfalar alt şeride dizilir</td><td><b>PDF olarak kaydet</b></td></tr>
<tr><td>OpenBoard</td><td>Belgeler › <b>İçe Aktar</b> › PDF</td><td><b>Dışa Aktar</b></td></tr>
<tr><td>Xournal++</td><td>Dosya › <b>PDF'e not ekle</b>; solda içindekiler</td><td>Dosya › <b>PDF olarak dışa aktar</b></td></tr></table>
<div class="ipucu"><b>EN SIK HATA</b>Kaydet ile dışa aktarı karıştırmak. Öğrenciye gidecek dosya her zaman dışa aktarılan PDF'tir.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Uygulamayı PDF’i açma yoluyla eşleştirin.', sol: ['E-Tahta', 'OpenBoard', 'Xournal++'], sag: ['Panel › PDF aç', 'Belgeler › İçe Aktar', 'Dosya › PDF’e not ekle'], d: [0, 1, 2], a: 'Üçü de işaretli PDF verir.' },
{ tip: 'coktan', s: 'Xournal++’ta Kaydet hangi dosyayı üretir?', c: ['.pdf', '.xopp', '.pen', '.png'], d: 1, a: 'Paylaşmak için PDF olarak dışa aktarın.' }
]},
{ id: 'k3', ad: 'EBA e-kitap', slayt: [19],
soru: 'EBA’daki ders kitabında bir etkinliği tahtada sınıfla nasıl yaparsınız?',
cevap: 'EBA › Kitaplar’dan kitabı açın, Pardus Kalem’i üstüne alıp sınıfla çözün; gerekirse ekran görüntüsü alın.',
icerik: `
<div class="adim"><div class="n">1</div><div>EBA'ya karekodla girin › Kitaplar › dersiniz › kitap. Sağ altta EBA'nın kendi araçları var.</div></div>
<div class="adim"><div class="n">2</div><div>Pardus Kalem'i alın, etkinliği sınıfla tahtada yapın.</div></div>
<div class="adim"><div class="n">3</div><div>Gerekirse ekran görüntüsü alın.</div></div>
<div class="ipucu"><b>İNTERNET YOKSA</b>Kitap tarayıcıda açıldığı için internet gerekir. İnternet yoksa kitabın PDF'ini önceden USB'ye alın.</div>`,
sorular: [
{ tip: 'coktan', s: 'EBA e-kitap tahtada nasıl açılır?', c: ['USB’den kurularak', 'EBA › Kitaplar’dan, internetle', 'Pardus Mağaza’dan', 'Yalnızca telefonda'], d: 1, a: 'Kitap tarayıcıda açılır.' },
{ tip: 'acik', s: 'Kendi dersinizin e-kitabından bir etkinliği tahtada nasıl işlersiniz? Kısaca yazın.' }
]}
];
const _G3D3 = [
{ id: 'k1', ad: 'Sayaç ve ekran karartma', slayt: [23, 24, 25],
soru: 'Bir çalışma kâğıdındaki soruları tek tek açarak çözdürmek istiyorsunuz. Hangi araç?',
cevap: 'Eta Ekran Karartma. Perde ekranın bir kısmını örter; oklarla adım adım açarsınız.',
icerik: `
<h2>Eta Sayaç</h2>
<ul class="m"><li><b>Kronometre</b> ve <b>Geri Sayım</b>; + / − ile basamak ayarı.</li>
<li>Ayarlar: açık tema, ilk ve ikinci başlık (“Deneme sınavı”), alarm sesi.</li>
<li><b>Küçült</b> sayacı kapatmadan başka programa döner.</li></ul>
<h2>Eta Ekran Karartma</h2>
<ul class="m"><li>Siyah perde ekranın bir kısmını örter; sol alttaki oklar perdeyi taşır.</li>
<li>Kapatmak: klavyede herhangi bir tuş ya da kırmızı ×.</li></ul>`,
sorular: [
{ tip: 'coktan', s: 'Sayacı kapatmadan derse dönmek için hangi düğme?', c: ['Çıkış', 'Küçült', 'Sıfırla', 'Ayarlar'], d: 1, a: 'Küçült sayacı arka plana alır.' },
{ tip: 'coktan', s: 'Ekran Karartma nasıl kapatılır?', c: ['Tahtayı yeniden başlatarak', 'Herhangi bir tuşa basarak ya da kırmızı ×', 'Yalnızca BT sorumlusu kapatır', 'Kapatılamaz'], d: 1, a: 'Ekran klavyesi ya da fiziksel klavye kullanılabilir.' }
]},
{ id: 'k2', ad: 'Ekran görüntüsü, Gece Işığı, zamanlı kapatma', slayt: [26, 27, 28],
soru: 'Öğrenci adlarının göründüğü bir ekranı paylaşmanız gerekiyor. Ne yaparsınız?',
cevap: 'Ekran Görüntüsü’nde “Seçim” ile yalnızca gerekli alanı alırsınız; öğrenci adı ve not görünmez (KVKK).',
icerik: `
<table><tr><th>Araç</th><th>Ne yapar?</th><th>Dikkat</th></tr>
<tr><td><b>Ekran Görüntüsü</b></td><td>Ekran, Pencere ya da Seçim; Resimler'e kaydeder ya da panoya kopyalar</td><td>KVKK: Seçim ile yalnızca gerekli alan</td></tr>
<tr><td><b>Pardus Gece Işığı</b></td><td>Ekranı sıcak renge çevirir; Düşük, Orta, Yüksek</td><td>Renk önemliyse (harita, resim) kapatın</td></tr>
<tr><td><b>ETA Zamanlı Kapatma</b> (23.4'te ETA Kapat)</td><td>Belirli saatte ya da süre sonunda kapat / uyku</td><td>Mesai sonu saatini okulca belirleyin</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'İhtiyacı araçla eşleştirin.', sol: ['Mesai bitince tahta kapansın', 'Akşam kursunda göz yorulmasın', 'Tahtadaki çözümü resim olarak sakla'], sag: ['ETA Zamanlı Kapatma', 'Pardus Gece Işığı', 'Ekran Görüntüsü'], d: [0, 1, 2], a: 'Üçü de menüde adıyla bulunur.' },
{ tip: 'coktan', s: 'Gece Işığı açıkken hangi derste sorun çıkabilir?', c: ['Renklerin önemli olduğu harita ya da resim dersinde', 'Matematik', 'Türkçe okuma', 'Hiçbirinde'], d: 0, a: 'Renkler turuncuya kayar.' }
]},
{ id: 'k3', ad: 'Ekran klavyesi ve kalibrasyon', slayt: [29, 30],
soru: 'Kalem yazdığınız yerin biraz yanına çiziyor. İlk ne yaparsınız?',
cevap: 'Çerçeve köşelerindeki tozu ve çerçeveye dokunan cisimleri temizlersiniz. Düzelmezse kalibrasyon yapılır.',
icerik: `
<h2>Ekran klavyesi</h2>
<ul class="m"><li>Paneldeki klavye simgesi; giriş ekranında köşedeki klavye.</li>
<li><b>İki parmak:</b> ekranın alt kenarına iki parmakla dokunmak klavyeyi açar. Her seferinde tutmayabilir; açılmazsa bir kez daha deneyin ya da paneldeki simgeyi kullanın (23.12.2026'da denendi).</li>
<li>Klavyenin sol üstündeki göz simgesi saydamlaştırır, kırmızı × kapatır.</li>
<li>Ayarlar: görünüm, boyut, dil (Türkçe Q / F).</li></ul>
<h2>Kalibrasyon</h2>
<div class="adim"><div class="n">1</div><div>Çerçeve köşelerindeki tozu silin; çerçeveye dokunan cisim olmasın.</div></div>
<div class="adim"><div class="n">2</div><div>Menü › <b>Calibrate Touchscreen</b> (yoksa BT sorumlusu xinput-calibrator kurar).</div></div>
<div class="adim"><div class="n">3</div><div>Sırayla çıkan artı işaretlerinin tam merkezine dokunun.</div></div>
<div class="adim"><div class="n">4</div><div>Bir çizgi çizip deneyin.</div></div>`,
sorular: [
{ tip: 'sirala', s: 'Kalem kaydığında doğru sıra hangisidir?', ogeler: ['Çerçeveyi temizle', 'Calibrate Touchscreen’i aç', 'Artı işaretlerine dokun', 'Çizgi çizerek dene'], a: 'Kaymanın çoğu çerçevedeki toz ya da cisimdendir.' },
{ tip: 'coktan', s: 'Klavyesi olmayan tahtada giriş ekranında parola nasıl yazılır?', c: ['Yazılamaz', 'Sağ alttaki ekran klavyesiyle', 'Telefonla', 'Kalemle el yazısıyla'], d: 1, a: 'Giriş ekranında da ekran klavyesi vardır.' }
]},
{ id: 'k4', ad: 'Yazıcılar', slayt: [31],
soru: 'Tahtaya USB ile bağladığınız yazıcı listede görünmüyor. Hangi yolları denersiniz?',
cevap: 'Yazıcı Ekle › Generic (CUPS) ile marka ve model; tarayıcıda localhost:631; olmazsa üreticinin Linux sürücüsü.',
icerik: `
<div class="adim"><div class="n">1</div><div>USB ile takın; <b>Yazıcılar</b>'da çıkar. Test sayfası yazdırın.</div></div>
<div class="adim"><div class="n">2</div><div>Görünmezse: Yazıcı Ekle › <b>Generic (CUPS)</b> › marka ve model.</div></div>
<div class="adim"><div class="n">3</div><div>Tarayıcıda <code>localhost:631</code> (CUPS yönetim sayfası).</div></div>
<div class="adim"><div class="n">4</div><div>Ağ yazıcısı: <code>ipp://IP-adresi:631/ipp/print</code>.</div></div>
<div class="ipucu"><b>SÜRÜCÜ</b>Hâlâ çalışmazsa üreticinin sitesinden Linux sürücüsü (.deb) ya da .ppd dosyası; BT sorumlusu kurar.</div>`,
sorular: [
{ tip: 'coktan', s: 'CUPS yönetim sayfası tarayıcıda hangi adresle açılır?', c: ['localhost:631', 'eba.gov.tr', 'pardus.org.tr', '192.168.1.1'], d: 0, a: 'CUPS yazdırma hizmetinin yönetim sayfasıdır.' },
{ tip: 'sirala', s: 'Yazıcı tanınmadığında sıralama hangisidir?', ogeler: ['USB ile tak, Yazıcılar’a bak', 'Yazıcı Ekle › Generic CUPS', 'localhost:631 ile ekle', 'Üreticinin Linux sürücüsü'], a: 'Sürücü en son, BT sorumlusunca.' }
]},
{ id: 'k5', ad: 'Güvenli Gözler ve Orage Takvim', slayt: [],
soru: 'Uzun ders günlerinde hem gözünüzü hem ders planınızı tahtaya hatırlatmak isterseniz hangi iki araca bakarsınız?',
cevap: 'Güvenli Gözler mola hatırlatır, Orage Takvim ders, toplantı ve etkinlikleri hatırlatıcılarla planlar.',
icerik: `
<table><tr><th>Araç</th><th>Ne yapar</th><th>Sınıfta</th></tr>
<tr><td><b>Güvenli Gözler</b></td><td>Ekrana uzun süre bakmayı izler; belirli aralıklarla mola ve göz egzersizi hatırlatır</td><td>Teneffüs ve uzun etkinliklerde hatırlatıcı; Gece Işığı ile birlikte göz yorgunluğunu azaltır</td></tr>
<tr><td><b>Orage Takvim</b></td><td>Ders, toplantı ve etkinlik planlama; hatırlatıcı bildirimleri</td><td>Sınav, nöbet ve toplantı hatırlatmaları</td></tr></table>
<div class="ipucu"><b>NEREDE?</b>İkisi de eğitici eğitiminin ETAP 23.4 sunumunda Yazılım Merkezi'nde gösterildi. Tahtanızda menüde adını yazarak bakın; yoksa BT sorumlusu Mağaza'dan kurar.</div>`,
sorular: [
{ tip: 'eslestir', s: 'Aracı işiyle eşleştirin.', sol: ['Güvenli Gözler', 'Orage Takvim', 'Gece Işığı'], sag: ['Mola hatırlatır', 'Etkinlik ve hatırlatıcı planlar', 'Ekranı sıcak renge çevirir'], d: [0, 1, 2], a: 'Üçü de günlük kullanım içindir.' }
]}
];
const _G3D4 = [
{ id: 'k1', ad: 'ETA Sınırlı Erişim ile filtre', slayt: [32, 33, 34],
soru: 'Sınav sırasında tahtada yalnızca EBA açılabilsin istiyorsunuz. Kısıtlılar mı, izinliler mi?',
cevap: 'İzinliler listesi: yalnızca listede olanlar açılır, geri kalan her şey kapanır.',
icerik: `
<ul class="agacg"><li><b>Kullanıcı:</b> filtrenin uygulanacağı hesap (ör. ogrenci)</li>
<li><b>Uygulama Filtresi:</b> İzinliler Listesi (yalnız bunlar açılır) · Kısıtlılar Listesi (bunlar açılmaz) · Kapalı</li>
<li><b>İnternet Filtresi:</b> aynı üç seçenek, siteler için</li>
<li><b>Etkinleştir:</b> seçimler devreye girer</li></ul>
<p>Ayar Tercihleri'nde uygulamaları ve site adreslerini (youtube.com gibi) + ile ekleyin. Etkinleştirince kısıtlı uygulama menüde bile görünmez.</p>
<div class="uyari"><b>ORTAK</b>Kaydedilen ayarlar okuldaki diğer öğretmenlerce de görülür. Filtreyi kaldırmak için Kapalı yapıp yeniden Etkinleştir.</div>`,
sorular: [
{ tip: 'coktan', s: 'Yalnızca listedeki uygulamaların açılmasını hangi seçenek sağlar?', c: ['Kısıtlılar Listesi', 'İzinliler Listesi', 'Kapalı', 'Gece Işığı'], d: 1, a: 'Küçük sınıflarda izinliler listesi daha güvenlidir.' },
{ tip: 'sirala', s: 'YouTube’u kısıtlama adımlarını sıraya koyun.', ogeler: ['ETA Sınırlı Erişim’i aç', 'Kullanıcıyı seç', 'İnternet Filtresi › Kısıtlılar Listesi', 'youtube.com’u ekle', 'Etkinleştir'], a: 'Etkinleştirmeden seçimler devreye girmez.' }
]},
{ id: 'k2', ad: 'Hesap mı, uygulama mı?', slayt: [35],
soru: '“Sınırlı Erişim” hesabı ile “ETA Sınırlı Erişim” uygulaması aynı şey mi?',
cevap: 'Hayır. Hesap bir kimliktir (hazır kısıtlı masaüstü); uygulama, seçtiğiniz hesaba uygulama ve site listesi uygulayan ayar programıdır.',
icerik: `
<table><tr><th>Ad</th><th>Nedir?</th><th>Ne yapar?</th></tr>
<tr><td>Sınırlı Erişim hesabı (ogrenci)</td><td>Kullanıcı hesabı</td><td>Hazır kısıtlı masaüstü: Kalem, Dosyalar, klavye</td></tr>
<tr><td>ETA Sınırlı Erişim uygulaması</td><td>Ayar programı</td><td>Seçtiğiniz hesaba uygulama ve site listesi uygular</td></tr></table>`,
sorular: [
{ tip: 'eslestir', s: 'Adı tanımıyla eşleştirin.', sol: ['Sınırlı Erişim hesabı', 'ETA Sınırlı Erişim uygulaması'], sag: ['Öğrencinin girdiği kısıtlı kullanıcı', 'Hesaba uygulama ve site kuralı koyan program'], d: [0, 1], a: 'Hesap kimlik, uygulama kural koyar.' },
{ tip: 'acik', s: '3. sınıf için bir izinliler listesi hazırlayın: hangi 3 uygulama, hangi 2 site? Neden?' }
]}
];
const _G3D5 = [
{ id: 'k1', ad: 'Kablosuz erişim noktası', slayt: [36, 37],
soru: 'Öğrenci tabletleri tahtanın internetini kullansın istiyorsunuz. Ne açarsınız, ders bitince ne yaparsınız?',
cevap: 'Pardus Kablosuz Erişim Noktası’nı açarsınız; ders bitince Bağlantıyı Kapat ile kapatırsınız.',
icerik: `
<div class="adim"><div class="n">1</div><div>Menü › <b>Pardus Kablosuz Erişim Noktası</b>.</div></div>
<div class="adim"><div class="n">2</div><div>Bağlantı adı (ş, ğ, ı kullanmayın) ve en az 8 karakterlik parola.</div></div>
<div class="adim"><div class="n">3</div><div><b>Kablosuz Erişim Noktası Oluştur</b>; telefonlar ekrandaki karekodu okutup bağlanır.</div></div>
<div class="adim"><div class="n">4</div><div>Bağlı cihazlar listeden izlenir, çöp ile çıkarılır. Ders bitince <b>Bağlantıyı Kapat</b>.</div></div>
<div class="uyari"><b>KVKK VE KURAL</b>Karekod ve cihaz adresleri paylaşılan görüntülerde gizlenir. Okulun ağ kurallarını BT sorumlusuna sorun.</div>`,
sorular: [
{ tip: 'coktan', s: 'Ağ adında neden ş, ğ, ı kullanılmaz?', c: ['Yasak olduğu için', 'Telefonlarda bozuk görünebilir', 'Parolayı uzatır', 'İnterneti yavaşlatır'], d: 1, a: '“pardus-paylaş” ekranda bozuk göründü.' },
{ tip: 'coktan', s: 'Ders bitince erişim noktası için ne yapılır?', c: ['Açık bırakılır', 'Bağlantıyı Kapat', 'Tahta biçimlendirilir', 'Parola paylaşılır'], d: 1, a: 'Açık kalan ağa herkes bağlanmayı dener.' }
]},
{ id: 'k2', ad: 'Takılınca: ETA Yardım', slayt: [38],
soru: 'Tahtada bir sorun yaşadınız. İlk nereye bakarsınız, çözülmezse ne olur?',
cevap: 'Önce ETA Yardım’a (Rehber, Bilgi Bankası). Çözülmezse okul BT sorumlusu FATİH PYS’ye arıza kaydı açar.',
icerik: `
<ul class="agacg"><li><b>Rehber / SSS:</b> sık sorulan sorular, adım adım rehberler</li>
<li><b>Bilgi Bankası:</b> donanım ve yazılım sorunlarına çözümler</li>
<li><b>Uzaktan Eğitim:</b> Pardus video eğitimleri</li>
<li><b>Forum ve Hata Raporu:</b> soru sorun, hatayı bildirin</li></ul>
<div class="ipucu"><b>ARIZA</b>Tahta arızası için resmî kayıt FATİH PYS'dir. Pardus destek hattı: 444 5 773.</div>`,
sorular: [
{ tip: 'sirala', s: 'Sorun çözme sırasını koyun.', ogeler: ['ETA Yardım › Rehber', 'Okul BT sorumlusu', 'FATİH PYS arıza kaydı'], a: 'Önce kendi çözümünüz, sonra resmî kayıt.' },
{ tip: 'coktan', s: 'Tahta arızasının resmî kaydı nerede açılır?', c: ['WhatsApp grubu', 'FATİH PYS', 'EBA', 'Pardus Mağaza'], d: 1, a: 'Kaydı okul BT sorumlusu açar.' }
]}
];

var GUN = {
no: 3, ad: 'Tahtayla Ders Anlatmak',
sunum: 'https://claude.ai/artifact/G9iRXJtmfzq8wZgmpb6hAq',
kaynak: _K3, video: null,
dersler: [
{ no: 1, ad: 'Dokunma ve kalemler', konular: _G3D1 },
{ no: 2, ad: 'PDF ve e-kitapla ders', konular: _G3D2 },
{ no: 3, ad: 'Sınıf araçları', konular: _G3D3 },
{ no: 4, ad: 'ETA Sınırlı Erişim', konular: _G3D4 },
{ no: 5, ad: 'Kablosuz erişim noktası ve yardım', konular: _G3D5 }
]
};
(window.ICERIK ||= {})[GUN.no] = GUN;
