// Karne hesabı. Ağırlıklar: konu soruları %40, tamamlama ve açık uçlu %20, final %40.
// Başarı: toplam en az 70 ve final en az 50. Tahtada uygulama puanlanmaz.
const AGIRLIK = { konu: 40, tamamlama: 20, final: 40 };
const BASARI = { toplam: 70, final: 50 };

function tumKonular() {
const I = window.ICERIK || {};
return Object.values(I).sort((a, b) => a.no - b.no).flatMap(g =>
g.dersler.flatMap(d => (d.konular || []).map(k => ({ kod: `g${g.no}-d${d.no}-${k.id}`, gun: g.no, ders: d.no, ad: k.ad,
acikSayisi: k.sorular.filter(q => q.tip === 'acik').length }))));
}

// satirlar: test_sonuclari satırları (bir kişinin)
function karneHesapla(satirlar) {
const konular = tumKonular();
const ilk = {};
satirlar.filter(r => r.test_kodu.startsWith('konu-')).sort((a, b) => (a.olusturma || '').localeCompare(b.olusturma || ''))
.forEach(r => { const k = r.test_kodu.slice(5); if (!ilk[k]) ilk[k] = r; });
const n = konular.length || 1;
const konuOran = konular.reduce((t, k) => t + (ilk[k.kod] && ilk[k.kod].toplam ? ilk[k.kod].puan / ilk[k.kod].toplam : 0), 0) / n;
const bitenSayisi = konular.filter(k => ilk[k.kod]).length;
const finalSatir = satirlar.filter(r => r.test_kodu === 'final' || r.test_kodu === 'final-basili')
.sort((a, b) => (b.olusturma || '').localeCompare(a.olusturma || ''))[0];
const finalYuzde = finalSatir && finalSatir.toplam ? 100 * finalSatir.puan / finalSatir.toplam : null;
const p = {
konu: AGIRLIK.konu * konuOran,
tamamlama: AGIRLIK.tamamlama * bitenSayisi / n,
final: finalYuzde === null ? 0 : AGIRLIK.final * finalYuzde / 100
};
const toplam = p.konu + p.tamamlama + p.final;
return {
konular, ilk, bitenSayisi, konuSayisi: konular.length, finalSatir, finalYuzde, p,
toplam: Math.round(toplam * 10) / 10,
basarili: finalYuzde !== null && toplam >= BASARI.toplam && finalYuzde >= BASARI.final
};
}
