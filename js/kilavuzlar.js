// Araç ve uygulama kılavuzları. Ekran görüntüleri geldikçe "gorsel" alanına eklenecek.
const KILAVUZLAR = [
  {
    id: 'iso-md5', ad: 'Pardus ISO indirme ve MD5 doğrulama', gun: 1, kisa: 'Doğru ISO’yu indirip bozulmadığını kontrol etmek',
    neden: 'Yarım ya da bozuk inen bir ISO, kurulumun ortasında anlaşılmayan hatalar verir. Doğrulama 1 dakika sürer, saatler kazandırır.',
    adimlar: [
      'Tarayıcıda <b>indir.pardus.org.tr</b> adresini açın.',
      'Tahta için <b>ETAP</b> klasörüne (ETAP25 → ETAP veya ETAP23), masaüstü için <b>PARDUS</b> klasörüne girin.',
      'En güncel tarihli <code>.iso</code> dosyasını indirin. Aynı klasördeki <code>md5sum.txt</code> dosyasını da açın.',
      'İndirilen dosyanın MD5 özetini hesaplayın (aşağıdaki komutlar).',
      'Çıkan uzun kodu <code>md5sum.txt</code> içindeki kodla karşılaştırın. <b>Birebir aynıysa</b> dosya sağlamdır; farklıysa yeniden indirin.'
    ],
    komutlar: [
      ['Pardus / Linux', 'md5sum Pardus-ETAP.iso', 'Dosyanın MD5 özetini yazdırır.'],
      ['Windows cmd', 'certutil -hashfile Pardus-ETAP.iso MD5', 'Windows’un yerleşik aracıyla aynı özeti hesaplar.'],
      ['PowerShell', 'Get-FileHash .\\Pardus-ETAP.iso -Algorithm MD5', 'PowerShell karşılığı; Hash sütununa bakın.']
    ],
    ipucu: 'Komutu, ISO’nun bulunduğu klasörde çalıştırın (genellikle İndirilenler). Büyük/küçük harf farkı önemli değildir.'
  },
  {
    id: 'rufus', ad: 'Rufus ile kurulum belleği (Windows)', gun: 1, kisa: 'Windows’ta Pardus USB belleği hazırlamak',
    neden: 'Rufus, Windows’ta ISO dosyasını açılabilir USB belleğe yazmanın en yaygın aracıdır.',
    adimlar: [
      '<b>rufus.ie</b> adresinden Rufus’u indirin; kurulum gerektirmez, doğrudan çalışır.',
      'En az 8 GB USB belleği takın. <b>Bellekteki her şey silinecek</b>; önce yedekleyin.',
      '<b>Aygıt</b> kısmında doğru belleği seçin (disk boyutuna bakarak).',
      '<b>SEÇ</b> ile Pardus ISO dosyasını gösterin.',
      '<b>BAŞLAT</b>’a basın. "ISOHybrid yansısı algılandı" penceresi çıkınca <b>DD Yansısı kipinde yaz</b> seçeneğini işaretleyip Tamam deyin.',
      'Uyarıyı onaylayın ve "HAZIR" yazısını bekleyin.'
    ],
    ipucu: 'Rufus ISO kipini önerir; Pardus için DD kipi daha güvenlidir. DD ile yazılan bellek Windows’ta "biçimlendirilsin mi?" diye sorabilir: <b>Hayır</b> deyin.'
  },
  {
    id: 'ventoy', ad: 'Ventoy ile çoklu ISO belleği', gun: 1, kisa: 'Tek bellekte birden fazla ISO taşımak',
    neden: 'Ventoy bir kez kurulur; sonra ISO dosyalarını belleğe kopyalamanız yeterlidir. Teknisyenler için ETAP, Masaüstü ve MEB İdari’yi tek bellekte taşımak pratiktir.',
    adimlar: [
      '<b>ventoy.net</b> adresinden Windows için zip dosyasını indirip klasöre çıkarın.',
      '<code>Ventoy2Disk.exe</code> dosyasını çalıştırın.',
      'Doğru belleği seçip <b>Install</b> deyin. <b>Bellek silinir.</b>',
      'Kurulumdan sonra bellek Ventoy adlı exFAT bir sürücü olarak görünür. ISO dosyalarını buraya normal dosya gibi kopyalayın.',
      'Bilgisayarı bellekten açınca Ventoy menüsünden istediğiniz ISO’yu seçin.'
    ],
    ipucu: 'Secure Boot açık bilgisayarlarda ilk açılışta anahtar kaydı (Enroll Key) istenebilir; ekrandaki adımları izleyin ya da eğitmeninize danışın.'
  },
  {
    id: 'disk-kalibi-yazici', ad: 'Pardus Disk Kalıbı Yazıcı', gun: 1, kisa: 'Pardus içinden USB belleğe ISO yazmak',
    neden: 'Pardus kullanan bir bilgisayardan başka araç kurmadan kurulum belleği hazırlamayı sağlar.',
    adimlar: [
      'Uygulamalar menüsünde <b>Disk Kalıbı Yazıcı</b>’yı açın.',
      'ISO dosyasını seçin.',
      'Hedef USB belleği seçin. <b>Bellek silinecek.</b>',
      'Başlat deyin; yönetici şifresi istenirse girin.',
      'Yazma ve doğrulama bitene kadar belleği çıkarmayın.'
    ],
    ipucu: 'Ekran görüntülü anlatım eklenecek.'
  },
  {
    id: 'virtualbox', ad: 'VirtualBox kurulumu ve sanal makine', gun: 1, kisa: 'Kendi bilgisayarınızda güvenle Pardus kurmak',
    neden: 'Sanal makine, gerçek diskinize dokunmadan Pardus kurmanızı ve denemenizi sağlar. Hata yapmaktan korkmadan pratik yaparsınız.',
    adimlar: [
      '<b>virtualbox.org</b> → Downloads → <b>Windows hosts</b> paketini indirip kurun. İstenirse Microsoft Visual C++ paketini de kurun.',
      'VirtualBox’ta <b>Yeni</b>’ye tıklayın. Ad: <code>Pardus-ETAP</code>, ISO Kalıbı: indirdiğiniz ISO.',
      'Tür: <b>Linux</b>, Sürüm: <b>Debian 13 Trixie (64-bit)</b> (ETAP 23 için Debian 12).',
      '<b>Katılımsız kurulum</b> kutusunu işaretlemeyin.',
      'Donanım: en az <b>4096 MB</b> bellek, <b>2 işlemci</b>. "EFI Kullan" işaretlenirse kurulum UEFI düzeninde yapılır.',
      'Sabit disk: en az <b>20 GB</b> (ETAP için 30 GB önerilir).',
      'Bitir, sonra <b>Başlat</b>.'
    ],
    ipucu: '"VT-x/AMD-V devre dışı" hatası alırsanız BIOS’ta sanallaştırmayı (Intel VT-x / AMD-V / SVM) açmanız gerekir. Windows’ta Hyper-V açıksa VirtualBox yavaş çalışabilir.'
  },
  {
    id: 'konuk-eklentileri', ad: 'VirtualBox Konuk Eklentileri', gun: 1, kisa: 'Tam ekran, ortak pano ve fare uyumu',
    neden: 'Konuk Eklentileri olmadan sanal makine küçük pencerede kalır, ekran boyutu uyum sağlamaz.',
    adimlar: [
      'Pardus açıkken VirtualBox menüsünden <b>Aygıtlar → Konuk Eklentileri CD Kalıbını Yerleştir</b>.',
      'Uçbirimi açıp gerekli paketleri kurun (aşağıda).',
      'CD’deki kurulum betiğini çalıştırın.',
      'Sanal makineyi yeniden başlatın.'
    ],
    komutlar: [
      ['Pardus', 'sudo apt install build-essential linux-headers-$(uname -r)', 'Eklentilerin derlenmesi için gereken araçları kurar.'],
      ['Pardus', 'sudo sh /media/$USER/VBox_GAs_*/VBoxLinuxAdditions.run', 'Konuk Eklentilerini kurar.']
    ],
    ipucu: 'Ekran görüntülü anlatım eklenecek.'
  },
  {
    id: 'bios-usb', ad: 'BIOS/UEFI’de USB’den açılış', gun: 1, kisa: 'Bilgisayarı kurulum belleğinden başlatmak',
    neden: 'Kurulum için bilgisayarın diskinden değil USB bellekten açılması gerekir.',
    adimlar: [
      'Belleği takın ve bilgisayarı yeniden başlatın.',
      'Açılırken <b>açılış menüsü tuşuna</b> art arda basın. Tuş üreticiye göre değişir (sık görülenler: F12, F11, F9, F8, Esc).',
      'Listeden USB belleği (UEFI: … yazanı) seçin.',
      'Liste çıkmazsa BIOS’a girip (Del, F2) <b>Boot</b> sekmesinde USB’yi ilk sıraya alın.'
    ],
    ipucu: 'Tahtalarda BIOS ayarları ve şifreleri teknik ekibin sorumluluğundadır; öğretmenler BIOS ayarı değiştirmemelidir.'
  },
  {
    id: 'etap-kurulum', ad: 'Pardus ETAP kurulumu', gun: 1, kisa: 'Tahtaya ETAP kurmak (otomatik kurulum)',
    neden: 'ETAP kurulumu dil, disk ya da kullanıcı sormaz; onaydan sonra kendiliğinden tamamlanır.',
    adimlar: [
      'Bilgisayarı ETAP belleğinden açın.',
      'Menüden <b>Yükle (Tüm Diski Siler)</b> seçeneğini seçin.',
      '<b>ETAP Yükle</b> penceresinde "Tüm veriler silinecek" uyarısını onaylayın.',
      'Kurulum yaklaşık 5 dakika sürer; dokunmadan bekleyin.',
      'Yeniden başlarken belleği çıkarın. Karekod ve sanal klavyeli giriş ekranı gelir.'
    ],
    ipucu: '<b>Disk tamamen silinir.</b> Tahtadaki öğretmen dosyaları önceden yedeklenmelidir.'
  },
  {
    id: 'masaustu-kurulum', ad: 'Pardus Masaüstü kurulumu', gun: 1, kisa: 'Adım adım kurulum (Masaüstü ve MEB İdari)',
    neden: 'Masaüstü ve MEB İdari sürümleri ETAP’tan farklı olarak her adımda sizden bilgi ister.',
    adimlar: [
      'Bellekten açıp kurulumu başlatın.',
      'Dil: Türkçe · Klavye: Türkçe Q · Saat dilimi: İstanbul.',
      'Disk: sanal makinede <b>Diski sil ve kur</b>. Gerçek bilgisayarda bölüm seçimine dikkat edin.',
      'Ad, kullanıcı adı ve şifre belirleyin.',
      'Özeti kontrol edip <b>Yükle</b> deyin; bitince yeniden başlatın ve belleği çıkarın.'
    ],
    ipucu: 'Ekran görüntülü anlatım eklenecek.'
  },
  {
    id: 'grub', ad: 'GRUB açılış menüsü ve kurtarma kipi', gun: 1, kisa: 'Açılış menüsünü tanımak',
    neden: 'Sistem açılmadığında ilk bakılacak yer açılış (GRUB) menüsüdür.',
    adimlar: [
      '<b>Enter</b>: Pardus normal açılır.',
      '<b>Gelişmiş seçenekler → kurtarma kipi (recovery mode)</b>: en az hizmetle açar; sorun giderme içindir.',
      '<b>e</b>: açılış satırını düzenler, <b>c</b>: komut satırı açar. <b>Yalnızca teknisyen</b> kullanmalıdır.'
    ],
    ipucu: 'GRUB ekranında <code>msdos1</code> görüyorsanız disk MBR (BIOS) düzeninde, <code>gpt</code> görüyorsanız UEFI düzenindedir.'
  },
  {
    id: 'usb-sorun', ad: 'USB bellek görünmüyorsa', gun: 1, kisa: 'Tanı sırası ve onarım komutları',
    neden: 'Öğretmenlerin en sık karşılaştığı sorundur. Çoğu zaman bellek bozuk değildir, yalnızca "kirli" işaretlenmiştir.',
    adimlar: [
      '<b>Başka bir porta</b> takın (tahtanın önü ve yanı farklı olabilir).',
      '<b>Başka bir bilgisayarda</b> deneyin.',
      'Pardus’ta <b>Diskler</b> uygulamasını açıp belleğin listede olup olmadığına bakın.',
      'Görünüyor ama açılmıyorsa aşağıdaki komutlarla onarın.',
      'Önleme: belleği her zaman <b>Güvenli kaldır</b> ile çıkarın; mümkünse <b>exFAT</b> biçimini kullanın (FAT32’de 4 GB dosya sınırı vardır).'
    ],
    komutlar: [
      ['Pardus', 'lsblk', 'Takılı diskleri listeler; belleğin adını bulun (örn. sdb1).'],
      ['Pardus', 'sudo umount /dev/sdb1', 'Onarımdan önce belleği ayırır.'],
      ['Pardus', 'sudo ntfsfix /dev/sdb1', 'NTFS bellekteki "kirli" işaretini temizler.'],
      ['Pardus', 'sudo fsck.vfat -a /dev/sdb1', 'FAT32 bellekleri onarır.'],
      ['Pardus', 'sudo fsck.exfat /dev/sdb1', 'exFAT bellekleri onarır.'],
      ['Windows cmd', 'chkdsk E: /f', 'Windows’ta E: sürücüsünü onarır.'],
      ['PowerShell', 'Repair-Volume E -OfflineScanAndFix', 'PowerShell karşılığı.']
    ],
    ipucu: '<code>sdb1</code> örnektir; kendi aygıt adınızı <code>lsblk</code> ile bulun. Yanlış aygıta komut vermeyin.'
  }
];
const KILAVUZ_ADLARI = Object.fromEntries(KILAVUZLAR.map(k => [k.id, k.ad]));
