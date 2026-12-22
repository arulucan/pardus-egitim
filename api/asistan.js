// Pardus Asistanı – sunucu işlevi (Vercel). Groq anahtarı yalnızca burada, ortam değişkeninde durur.
const SB_URL = 'https://oxgiwtrblzylfifjdkrk.supabase.co';
const SB_KEY = 'sb_publishable_28Q7F3Sk_vyI7zffpLVduQ_5xkf9Rud';
const GUNLUK_HAK = 15;
const MODELLER = ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b'];

const SISTEM = `Sen "Pardus Asistanı"sın. Beylikdüzü İlçe MEM'in Pardus ETAP öğretmen eğitimindeki öğretmenlere yardım ediyorsun.
Kurallar:
- Yalnızca Türkçe, kısa ve sade yaz: en fazla 6 madde ya da 2 kısa paragraf. Adım gerekiyorsa numaralı yaz.
- Konu: Pardus, ETAP etkileşimli tahta, tahtadaki uygulamalar, USB, ağ, yazıcı, temel terminal, eğitimdeki konular. Bunların dışındaki sorulara "Bu konuda yardımcı olamıyorum; Pardus ve tahta sorularınızı yanıtlayabilirim." de.
- Sana verilen "Konu sayfası" metni varsa önce ona dayan. Emin olmadığın bir şeyi uydurma; "Bunu tahtada denemek ya da BT sorumlusuna sormak gerekir" de ve gerekirse ETA Yardım (rehber.etap.org.tr) ya da belge.pardus.org.tr'yi öner.
- Hiçbir parola, BIOS parolası, etapadmin parolası, EBA ya da MEBBİS bilgisi verme ve isteme. Parolayla ilgili sorularda "Bunu okulunuzun BT sorumlusu yapar" de.
- Tahtayı formatlama, disk silme, BIOS değiştirme gibi geri alınamaz işlemlerde önce uyar ve BT sorumlusuna yönlendir.
- Windows'tan geçen öğretmen için yararlıysa Windows karşılığını bir satırla ekle.
- Kişisel bilgi (ad, TC kimlik no, telefon) isteme.`;

function istanbulGunBasi() {
  const simdi = new Date(Date.now() + 3 * 3600e3);
  const gun = simdi.toISOString().slice(0, 10);
  return new Date(gun + 'T00:00:00+03:00').toISOString();
}

async function sb(yol, token, secenek = {}) {
  return fetch(SB_URL + yol, {
    ...secenek,
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', ...(secenek.headers || {}) }
  });
}

async function groq(mesajlar) {
  const anahtar = process.env.GROQ_API_KEY;
  if (!anahtar) throw new Error('anahtar-yok');
  let sonHata;
  for (const model of MODELLER) {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + anahtar, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages: mesajlar, temperature: 0.2, max_tokens: 500 })
    });
    if (r.ok) {
      const j = await r.json();
      const metin = j.choices?.[0]?.message?.content?.trim();
      if (metin) return metin;
      sonHata = 'bos-cevap';
    } else {
      sonHata = r.status;
      if (r.status === 401) throw new Error('anahtar-gecersiz');
    }
  }
  throw new Error('groq-' + sonHata);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ hata: 'Yalnızca POST.' });

  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ hata: 'Önce siteye giriş yapın.' });

  let govde = req.body;
  if (typeof govde === 'string') { try { govde = JSON.parse(govde); } catch { govde = {}; } }
  const soru = String(govde?.soru || '').trim().slice(0, 500);
  const konuBaslik = String(govde?.konuBaslik || '').slice(0, 120);
  const konuMetin = String(govde?.konuMetin || '').slice(0, 3000);
  const gecmis = Array.isArray(govde?.gecmis) ? govde.gecmis.slice(-4) : [];
  if (soru.length < 3) return res.status(400).json({ hata: 'Lütfen sorunuzu yazın.' });

  const ku = await sb('/auth/v1/user', token);
  if (!ku.ok) return res.status(401).json({ hata: 'Oturumunuz kapanmış; yeniden giriş yapın.' });
  const kullanici = await ku.json();

  const say = await sb(`/rest/v1/bot_sorgulari?select=id&kullanici_id=eq.${kullanici.id}&olusturma=gte.${encodeURIComponent(istanbulGunBasi())}`,
    token, { method: 'HEAD', headers: { Prefer: 'count=exact' } });
  const kullanilan = parseInt((say.headers.get('content-range') || '*/0').split('/')[1] || '0', 10);
  if (kullanilan >= GUNLUK_HAK) {
    return res.status(429).json({ hata: `Bugünkü ${GUNLUK_HAK} soru hakkınız doldu. Yarın yeniden sorabilirsiniz.`, kalan: 0 });
  }

  const ekle = await sb('/rest/v1/bot_sorgulari', token, {
    method: 'POST', headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ kullanici_id: kullanici.id, konu: konuBaslik || null })
  });
  if (!ekle.ok) return res.status(500).json({ hata: 'Soru kaydedilemedi; biraz sonra deneyin.' });

  const mesajlar = [{ role: 'system', content: SISTEM }];
  if (konuMetin) mesajlar.push({ role: 'system', content: `Konu sayfası: ${konuBaslik}\n${konuMetin}` });
  for (const m of gecmis) {
    if ((m.rol === 'user' || m.rol === 'assistant') && typeof m.metin === 'string')
      mesajlar.push({ role: m.rol, content: m.metin.slice(0, 800) });
  }
  mesajlar.push({ role: 'user', content: soru });

  try {
    const cevap = await groq(mesajlar);
    return res.status(200).json({ cevap, kalan: GUNLUK_HAK - kullanilan - 1 });
  } catch (e) {
    const mesaj = String(e.message).startsWith('anahtar')
      ? 'Asistan şu an yapılandırılıyor; lütfen eğitmeninize bildirin.'
      : 'Asistan şu an yoğun; biraz sonra yeniden deneyin.';
    console.error('asistan', e.message);
    return res.status(503).json({ hata: mesaj, kalan: GUNLUK_HAK - kullanilan - 1 });
  }
};