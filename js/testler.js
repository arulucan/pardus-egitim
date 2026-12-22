// Gün testleri: ön ve son değerlendirmede aynı sorular, karışık sırayla
const TESTLER = {
  g1: {
    baslik: '1. Gün – Tanı ve Kur',
    sorular: [
      { s: 'Pardus hangi dağıtımı temel alır?', c: ['Ubuntu', 'Debian', 'Fedora', 'Arch Linux'], d: 1,
        a: 'Pardus Debian tabanlıdır; ETAP 25, Debian 13 Trixie üzerine kuruludur.' },
      { s: 'Etkileşimli tahtalar için geliştirilen Pardus sürümü hangisidir?', c: ['Pardus XFCE', 'MEB İdari', 'Pardus ETAP', 'Pardus Sunucu'], d: 2,
        a: 'ETAP, etkileşimli tahta ve sınıf kullanımı için hazırlanmıştır. MEB İdari öğretmen ve idare bilgisayarları içindir.' },
      { s: 'İndirilen Pardus ISO dosyasının bozulmadığını nasıl doğrularız?', c: ['Dosya boyutuna bakarak', 'MD5 özetini md5sum.txt ile karşılaştırarak', 'ISO’yu açıp içine bakarak', 'Antivirüsle tarayarak'], d: 1,
        a: 'Pardus deposu md5sum.txt sunar. Pardus: md5sum dosya.iso · Windows: certutil -hashfile dosya.iso MD5' },
      { s: 'Rufus, Pardus ISO’su için ISO/DD sorusu sorduğunda hangisi seçilmelidir?', c: ['ISO kipi', 'DD kipi', 'Fark etmez', 'İkisini de iptal'], d: 1,
        a: 'Rufus ISO kipini önerse de Pardus için DD kipi seçilir; yansı birebir yazılır.' },
      { s: 'Ventoy’un Rufus’tan temel farkı nedir?', c: ['Sadece Windows ISO’su yazar', 'Birden fazla ISO’yu aynı USB’ye kopyalayıp seçerek açtırır', 'USB’yi salt okunur yapar', 'İnternetten ISO indirir'], d: 1,
        a: 'Ventoy bir kez kurulur; ISO dosyaları USB’ye kopyalanır ve açılışta menüden seçilir.' },
      { s: 'ETAP menüsünde "Yükle (Tüm Diski Siler)" seçilirse ne olur?', c: ['Sadece boş alana kurar', 'Diskteki tüm veriler silinir, kurulum otomatik ilerler', 'Windows’un yanına kurar', 'Kurmadan canlı açar'], d: 1,
        a: 'Onaydan sonra disk tamamen silinir ve kurulum kendiliğinden tamamlanır; önemli veriler önceden yedeklenmelidir.' },
      { s: 'Windows, Pardus’un kök (/) bölümünü neden göremez?', c: ['Bölüm gizlidir', 'Windows ext4 dosya sistemini okuyamaz', 'Pardus diski şifreler', 'Sürücü harfi yoktur'], d: 1,
        a: 'Windows ext4’ü tanımaz ve biçimlendirmeyi önerir; bu öneriye asla evet denmemelidir.' },
      { s: 'Öğretmenin USB belleği tahtada görünmüyor. Önce ne denenmelidir?', c: ['Tahtayı yeniden kurmak', 'Başka porta takmak, sonra başka bilgisayarda denemek', 'USB’yi hemen biçimlendirmek', 'BIOS’u sıfırlamak'], d: 1,
        a: 'Tanı sırası: başka port → başka bilgisayar → Diskler uygulaması. Biçimlendirme son çaredir.' },
      { s: '"Güvenli kaldır" yapılmadan çıkarılan NTFS USB’yi Pardus’ta onaran komut hangisidir?', c: ['sudo ntfsfix /dev/sdb1', 'sudo rm -rf /dev/sdb1', 'sudo apt update', 'lsusb -fix'], d: 0,
        a: 'lsblk ile aygıt bulunur, umount ile ayrılır, ntfsfix ile onarılır. Windows: chkdsk E: /f' },
      { s: 'GRUB menüsünde sistem açılmıyorsa hangi seçenek kullanılır?', c: ['e ile rastgele satır silmek', 'Kurtarma kipi (recovery mode)', 'Fişten çekmek', 'BIOS’tan diski kapatmak'], d: 1,
        a: 'Kurtarma kipi en az hizmetle açar. e ve c yalnızca teknisyen içindir.' }
    ]
  }
};
