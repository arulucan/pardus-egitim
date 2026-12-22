// Ortak: Supabase bağlantısı, oturum, üst menü
const SB_URL = 'https://oxgiwtrblzylfifjdkrk.supabase.co';
const SB_KEY = 'sb_publishable_28Q7F3Sk_vyI7zffpLVduQ_5xkf9Rud';
const sb = window.supabase.createClient(SB_URL, SB_KEY);

const SUNUM = {
  g1: 'https://claude.ai/artifact/MXE86EkibU7NdYmnfvEn4P'
};

const GUN1_ICERIK = ['g1-on', 'g1-d1', 'g1-d2', 'g1-d3', 'g1-d4', 'g1-d5', 'g1-son'];

async function oturum(zorunlu = true) {
  const { data: { session } } = await sb.auth.getSession();
  if (!session && zorunlu) { location.href = '/'; return null; }
  return session;
}

async function profilGetir() {
  const s = await oturum();
  if (!s) return null;
  const { data } = await sb.from('profiller')
    .select('*, grup:gruplar!profiller_grup_id_fkey(ad)')
    .eq('id', s.user.id).single();
  return data;
}

async function ilerlemem() {
  const { data } = await sb.from('ilerleme').select('icerik_kodu');
  return new Set((data || []).map(r => r.icerik_kodu));
}

async function tamamla(kod) {
  return sb.from('ilerleme').upsert({ icerik_kodu: kod }, { onConflict: 'kullanici_id,icerik_kodu', ignoreDuplicates: true });
}
async function geriAl(kod) {
  const s = await oturum();
  return sb.from('ilerleme').delete().eq('icerik_kodu', kod).eq('kullanici_id', s.user.id);
}

function yuzde(set, liste) {
  return Math.round(100 * liste.filter(k => set.has(k)).length / liste.length);
}

async function ustMenu(aktif) {
  const p = await profilGetir();
  const linkler = [
    ['panel', 'Panelim'], ['hazirlik', 'Hazırlık'], ['kilavuzlar', 'Kılavuzlar'],
    ['kaynaklar', 'Kaynaklar'], ['asistan', 'Asistan']
  ];
  if (p && (p.rol === 'egitmen' || p.rol === 'yonetici')) linkler.push(['egitmen', 'Eğitmen']);
  const h = document.createElement('header');
  h.innerHTML = `<div class="ust"><b>Pardus <span>Öğretmen Eğitimi</span></b><nav>${
    linkler.map(([u, t]) => `<a href="/${u}" class="${u === aktif ? 'aktif' : ''}">${t}</a>`).join('')
  }<a href="#" id="cikis">Çıkış</a></nav></div>`;
  document.body.prepend(h);
  document.getElementById('cikis').onclick = async e => { e.preventDefault(); await sb.auth.signOut(); location.href = '/'; };
  const f = document.createElement('footer');
  f.textContent = 'Beylikdüzü İlçe Millî Eğitim Müdürlüğü · FATİH Projesi · Pardus Öğretmen Eğitimi';
  document.body.append(f);
  return p;
}

function kacis(t) { return String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
