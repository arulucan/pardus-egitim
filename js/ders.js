// Konu sayfası motoru: /ders?g=2&d=3#k1
// İçerik: /js/icerik/gN.js → GUN = { no, ad, sunum, kaynak:[], video:{}, dersler:[{ no, ad, konular:[...] }] }
const P = new URLSearchParams(location.search);
const GNO = +P.get('g') || 1, DNO = +P.get('d') || 1;
let DERS, KONULAR, KAYITLI = {}, YEREL = {}, UID = null;

function kod(k) { return `g${GNO}-d${DNO}-${k.id}`; }
function yerelKaydet() { try { localStorage.setItem('konu-' + UID, JSON.stringify(YEREL)); } catch (e) {} }

function agacCiz(aktif) {
const h = `<h3>${GNO}. gün · ${DNO}. ders</h3><p style="margin:0 0 8px;font-weight:700">${DERS.ad}</p><ul>${KONULAR.map((k, i) =>
`<li><a href="#${k.id}" class="${k.id === aktif ? 'aktif' : ''}"><span class="tik">${KAYITLI[kod(k)] ? '✔' : (i + 1) + '.'}</span><span>${k.ad}</span></a></li>`).join('')}</ul>
<p style="margin:12px 0 0"><a href="/gun?no=${GNO}">← ${GNO}. güne dön</a></p>`;
document.getElementById('agac1').innerHTML = h;
document.getElementById('agac2').innerHTML = h;
}

function soruHTML(q, i, k) {
const n = `${k.id}-${i}`;
let govde = '';
if (q.tip === 'coktan') govde = q.c.map((c, j) => `<label><input type="radio" name="${n}" value="${j}"><span>${c}</span></label>`).join('');
if (q.tip === 'eslestir') {
const kar = q.sag.map((s, j) => j).sort(() => Math.random() - .5);
govde = q.sol.map((s, j) => `<div class="es"><b>${s}</b><select data-n="${n}" data-j="${j}"><option value="">Seçin…</option>${kar.map(x => `<option value="${x}">${q.sag[x]}</option>`).join('')}</select></div>`).join('');
}
if (q.tip === 'sirala') {
let kar = q.ogeler.map((s, j) => j).sort(() => Math.random() - .5);
if (kar.every((v, j) => v === j)) kar.reverse();
govde = `<div id="sr-${n}">${kar.map(x => `<div class="sr" data-k="${x}"><span>${q.ogeler[x]}</span><button type="button" aria-label="Yukarı" onclick="tasi(this,-1)">▲</button><button type="button" aria-label="Aşağı" onclick="tasi(this,1)">▼</button></div>`).join('')}</div>`;
}
if (q.tip === 'acik') govde = `<textarea id="ac-${n}" placeholder="Cevabınızı yazın…">${kacis((YEREL.acik || {})[kod(k) + ':' + i] || '')}</textarea>`;
const etiket = { coktan: 'Çoktan seçmeli', eslestir: 'Eşleştirme', sirala: 'Sıralama', acik: 'Açık uçlu' }[q.tip];
return `<div class="s" id="s-${n}"><div class="kucuk">${i + 1}. soru · ${etiket}</div><div class="st">${q.s}</div>${govde}
<button class="btn cizgi" style="margin-top:8px" onclick="kontrol('${k.id}',${i})">${q.tip === 'acik' ? 'Kaydet' : 'Kontrol et'}</button><div class="geri" id="g-${n}"></div></div>`;
}
function tasi(b, y) {
const el = b.parentElement, p = el.parentElement;
if (y < 0 && el.previousElementSibling) p.insertBefore(el, el.previousElementSibling);
if (y > 0 && el.nextElementSibling) p.insertBefore(el.nextElementSibling, el);
}
function uyar(g, t) { g.className = 'geri y'; g.textContent = t || 'Önce cevabınızı seçin.'; }

async function kontrol(kid, i) {
const k = KONULAR.find(x => x.id === kid), q = k.sorular[i], n = `${kid}-${i}`, g = document.getElementById('g-' + n);
const kk = kod(k), anahtar = kk + ':' + i;
let dogru = null;
if (q.tip === 'coktan') { const v = document.querySelector(`input[name="${n}"]:checked`); if (!v) return uyar(g); dogru = +v.value === q.d; }
if (q.tip === 'eslestir') { const s = [...document.querySelectorAll(`select[data-n="${n}"]`)]; if (s.some(x => x.value === '')) return uyar(g); dogru = s.every(x => +x.value === q.d[+x.dataset.j]); }
if (q.tip === 'sirala') { const s = [...document.querySelectorAll(`#sr-${n} .sr`)].map(x => +x.dataset.k); dogru = s.every((v, j) => v === j); }
if (q.tip === 'acik') { const t = document.getElementById('ac-' + n).value.trim(); if (t.length < 10) return uyar(g, 'Biraz daha ayrıntılı yazın.'); (YEREL.acik ||= {})[anahtar] = t; dogru = true; }
g.className = 'geri ' + (dogru ? 'd' : 'y');
g.innerHTML = q.tip === 'acik' ? '<b>Kaydedildi.</b> Eğitmeniniz cevabınızı görebilir.'
: (dogru ? '<b>Doğru.</b> ' : '<b>Tekrar bakın.</b> ') + (q.a || '');
YEREL.ilk ||= {};
if (YEREL.ilk[anahtar] === undefined) YEREL.ilk[anahtar] = dogru; // puana ilk deneme girer
yerelKaydet();
await bittiyseKaydet(k);
}

async function bittiyseKaydet(k) {
const kk = kod(k);
if (KAYITLI[kk]) return;
if (!k.sorular.every((_, j) => YEREL.ilk && YEREL.ilk[kk + ':' + j] !== undefined)) return;
const kapali = k.sorular.map((q, j) => [q, j]).filter(([q]) => q.tip !== 'acik');
const puan = kapali.filter(([, j]) => YEREL.ilk[kk + ':' + j]).length;
const acik = {}; k.sorular.forEach((q, j) => { if (q.tip === 'acik') acik[j] = (YEREL.acik || {})[kk + ':' + j]; });
const { error } = await sb.from('test_sonuclari').insert({ test_kodu: 'konu-' + kk, puan, toplam: kapali.length,
cevaplar: { ilk: Object.fromEntries(kapali.map(([, j]) => [j, YEREL.ilk[kk + ':' + j]])), acik } });
if (!error) { KAYITLI[kk] = { puan, toplam: kapali.length }; await tamamla(kk); agacCiz(k.id); durumYaz(k); }
}

function durumYaz(k) {
const d = document.getElementById('konuDurum'); if (!d) return;
const r = KAYITLI[kod(k)];
d.innerHTML = r ? `<span class="rozet ok">Konu tamamlandı · ilk denemede ${r.puan}/${r.toplam} doğru</span>`
: '<span class="kucuk">Bütün soruları cevaplayınca konu tamamlanır. Puana ilk denemeniz girer.</span>';
}

function sayfaCiz() {
const id = (location.hash || '#' + KONULAR[0].id).slice(1);
const i = Math.max(0, KONULAR.findIndex(k => k.id === id)), k = KONULAR[i];
agacCiz(k.id);
const slayt = (k.slayt || []).map(s => `<a href="${GUN.sunum}#slide-${s}" target="_blank" rel="noopener">${s}. slayt</a>`).join(', ');
const kaynak = (k.kaynak || GUN.kaynak || []).map(([a, u, n]) => `<li><a href="${u}" target="_blank" rel="noopener">${a}</a>${n ? `<br><span class="kucuk">${n}</span>` : ''}</li>`).join('');
const v = k.video === true ? GUN.video : k.video;
document.getElementById('sayfa').innerHTML = `
<div class="yol">${GNO}. Gün › ${DNO}. ders › Konu ${i + 1}/${KONULAR.length}</div>
<h1>${k.ad}</h1>
<div class="kart soru-bas"><div class="et">DÜŞÜNEREK BAŞLAYALIM</div><p>${k.soru}</p>
<details><summary>Cevabımı düşündüm, kısa cevabı göster</summary><div>${k.cevap}</div></details></div>
<div class="kart">${k.icerik}</div>
${v ? `<div class="kart video"><div class="oy">▶</div><div><b>Video:</b> <a href="${v.url}" target="_blank" rel="noopener">${v.baslik}</a><br><span class="kucuk">${v.not || ''}</span></div></div>` : ''}
<div class="kart kaynak"><h2 style="margin-top:0">Kaynaklar</h2><ul class="m">
${slayt ? `<li><b>Sunumda:</b> ${slayt}</li>` : ''}
${k.kilavuz ? `<li><b>Sitedeki kılavuz:</b> <a href="/kilavuz?id=${k.kilavuz}">adım adım kılavuz</a></li>` : ''}
${kaynak}</ul></div>
<div class="kart"><h2 style="margin-top:0">Konuyu pekiştirelim</h2><p id="konuDurum"></p>${k.sorular.map((q, j) => soruHTML(q, j, k)).join('')}</div>
<div class="alt-nav">
${i > 0 ? `<a class="btn cizgi" href="#${KONULAR[i - 1].id}">← Önceki konu</a>` : '<span></span>'}
${i < KONULAR.length - 1 ? `<a class="btn" href="#${KONULAR[i + 1].id}">Sonraki konu →</a>` : `<a class="btn" href="/gun?no=${GNO}">Ders bitti · güne dön</a>`}
</div>`;
durumYaz(k);
asistanHazirla(k);
window.scrollTo(0, 0);
document.querySelectorAll('.mob-agac details').forEach(d => d.open = false);
}

/* asistan: /api/asistan, konu bağlamıyla */
let asGecmis = [];
function asistanHazirla(k) {
asGecmis = [];
const oneriler = [`“${k.ad}” konusunu bir cümleyle özetler misin?`, 'Bunu öğrencilere nasıl anlatırım?', 'Windows’taki karşılığı ne?'];
document.getElementById('asIc').innerHTML = `<p style="margin-top:0">Yalnızca <b>${k.ad}</b> ve Pardus ETAP hakkındaki sorularınızı yanıtlarım. Günde 15 soru hakkınız var.</p>
<div class="oneri">${oneriler.map(o => `<button onclick="asSor(this.textContent)">${o}</button>`).join('')}</div><div id="asCevap"></div>
<p class="kucuk">Parola, TC kimlik no gibi kişisel bilgi yazmayın. Asistan yanılabilir.</p>`;
document.getElementById('as').dataset.konu = k.ad;
}
function konuMetni() {
const k = KONULAR.find(x => x.ad === document.getElementById('as').dataset.konu); if (!k) return '';
const d = document.createElement('div'); d.innerHTML = k.icerik;
return (k.soru + ' ' + k.cevap + '\n' + d.textContent).replace(/\s+/g, ' ').slice(0, 3000);
}
async function asSor(t) {
const kutu = document.getElementById('asSoru');
t = (t || kutu.value).trim(); if (!t) return;
const s = await oturum(); if (!s) return;
const yer = document.getElementById('asCevap'), konu = document.getElementById('as').dataset.konu;
yer.insertAdjacentHTML('beforeend', `<div style="background:var(--zemin);border-radius:10px;padding:10px;margin:8px 0"><b>Siz:</b> ${kacis(t)}</div>`);
const c = document.createElement('div'); c.style.cssText = 'background:#fdecee;border-radius:10px;padding:10px;white-space:pre-wrap'; c.textContent = 'Yanıt hazırlanıyor…'; yer.append(c);
kutu.value = '';
try {
const r = await fetch('/api/asistan', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token },
body: JSON.stringify({ soru: t, konuBaslik: `${GNO}. gün, ${DNO}. ders – ${konu}`, konuMetin: konuMetni(), gecmis: asGecmis }) });
const j = await r.json();
if (j.cevap) { c.textContent = j.cevap.replace(/\*\*(.+?)\*\*/g, '$1'); asGecmis.push({ rol: 'user', metin: t }, { rol: 'assistant', metin: j.cevap }); }
else c.textContent = j.hata || 'Bir sorun oluştu.';
if (typeof j.kalan === 'number') c.insertAdjacentHTML('afterend', `<p class="kucuk">Bugün kalan: ${j.kalan}</p>`);
} catch { c.textContent = 'Bağlantı kurulamadı.'; }
c.scrollIntoView({ block: 'nearest' });
}

(async () => {
const p = await ustMenu('panel'); if (!p) return;
DERS = (GUN.dersler || []).find(d => d.no === DNO);
if (!DERS || !DERS.konular || !DERS.konular.length) { document.getElementById('sayfa').innerHTML = '<div class="kart">Bu ders hazırlanıyor.</div>'; return; }
KONULAR = DERS.konular;
document.title = `${DERS.ad} – ${GNO}. Gün`;
const s = await oturum(); UID = s.user.id;
try { YEREL = JSON.parse(localStorage.getItem('konu-' + UID) || '{}'); } catch (e) { YEREL = {}; }
const { data } = await sb.from('test_sonuclari').select('test_kodu, puan, toplam').eq('kullanici_id', UID).like('test_kodu', `konu-g${GNO}-d${DNO}-%`);
(data || []).forEach(r => { KAYITLI[r.test_kodu.slice(5)] = { puan: r.puan, toplam: r.toplam }; });
document.getElementById('asBtn').onclick = () => document.getElementById('as').classList.toggle('acik');
document.getElementById('asGonder').onclick = () => asSor();
document.getElementById('asSoru').onkeydown = e => { if (e.key === 'Enter') asSor(); };
window.addEventListener('hashchange', sayfaCiz);
sayfaCiz();
})();
