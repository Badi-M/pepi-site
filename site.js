(() => {
const KANAL = "UCz4YFRTaHJIiNeKBoH5aMpg";
const MUZIK = "https://badi-m.github.io/musics-pepi/";
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const temizLink = u => /^(https:\/\/|[\w-]+\.html)/.test(u || "") ? u : "haberler.html";
const sakin = matchMedia("(prefers-reduced-motion:reduce)").matches;
const disari = u => /^https/.test(u) ? ' target="_blank" rel="noopener"' : "";

/* ---- tarih ---- */
const tarihOku = s => new Date(/^\d{4}-\d\d-\d\d$/.test(s) ? s + "T12:00" : s);
const gunYaz = s => tarihOku(s).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
const yakin = s => {
  const g = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const fark = Math.round((g(new Date()) - g(tarihOku(s))) / 864e5);
  return fark === 0 ? "bugün" : fark === 1 ? "dün" : gunYaz(s);
};
const zaman = s => `<time datetime="${esc(s)}">${yakin(s)}</time>`;

/* ---- görseller ---- */
const kucuk = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const resimBozuksa = k => $$("img", k).forEach(i => i.addEventListener("error", () => i.remove()));
// Büyük kapak her videoda yok; varsa onu kullan.
const buyukKapak = (img, id) => {
  const t = new Image();
  t.onload = () => { if (t.naturalWidth > 400) img.src = t.src; };
  t.src = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
};
const haberResmi = h => {
  if (h.video) return `<img data-v="${esc(h.video)}" src="${kucuk(h.video)}" alt="">`;
  if (h.kare) return `<div class="cift"><img src="${esc(h.gorsel)}" alt=""><img src="${esc(h.gorsel)}" alt=""></div>`;
  return h.gorsel ? `<img src="${esc(h.gorsel)}" alt="">` : "";
};

/* ---- veri: el yazısı haberler + kanal + GitHub ---- */
let videolar = [...(window.VIDEOLAR || [])], canli = [];
const videoHaberi = v => ({
  id: "video-" + v.id, tarih: v.tarih, kaynak: "YouTube", tur: "video", video: v.id,
  baslik: v.ad, ozet: v.sure && v.sure !== "Shorts" ? `PEPI kanalında yayınlandı, ${v.sure} uzunluğunda.` : "PEPI kanalında yayınlandı.",
  link: "https://www.youtube.com/watch?v=" + v.id, yazi: "Videoyu izle"
});
const haberler = () => [...(window.HABERLER || []), ...canli, ...videolar.slice(0, 6).map(videoHaberi)]
  .sort((a, b) => tarihOku(b.tarih) - tarihOku(a.tarih));

const getir = async (anahtar, url) => {
  try { const k = JSON.parse(localStorage.getItem(anahtar)); if (k && Date.now() - k.z < 18e5) return k.v; } catch {}
  const y = await fetch(url); if (!y.ok) throw y.status;
  const v = await y.json();
  try { localStorage.setItem(anahtar, JSON.stringify({ z: Date.now(), v })); } catch {}
  return v;
};
const duzYazi = s => new DOMParser().parseFromString(String(s), "text/html").body.textContent;
const kanaldan = async () => {
  const j = await getir("pepi-kanal", "https://api.rss2json.com/v1/api.json?rss_url=" +
    encodeURIComponent("https://www.youtube.com/feeds/videos.xml?channel_id=" + KANAL));
  const var_ = new Set(videolar.map(v => v.id));
  const yeni = (j.items || []).map(i => ({
    id: String(i.guid).split(":").pop(), ad: duzYazi(i.title), tarih: String(i.pubDate).replace(" ", "T") + "Z", seri: "yeni"
  })).filter(v => /^[\w-]{11}$/.test(v.id) && !var_.has(v.id) && !isNaN(tarihOku(v.tarih)));
  videolar = [...yeni, ...videolar].sort((a, b) => tarihOku(b.tarih) - tarihOku(a.tarih));
  return yeni.length;
};
/* PEPI: Drive'ın commit başlıkları olduğu gibi gösterilmez, oyunun sonunu ele veriyorlar. Her başlık genel bir cümleye çevrilir, aynı cümle bir günde bir kere yazılır. */
const DRIVE_SON = /ending|machine|bomb|\bwell\b|limbo|nuke|colossus|out there|\bloop\b|death|search light/i, DRIVE_GEC = /^merge\b|skill|readme|copyright|source|credits/i;
const DRIVE_NOT = [
  [/\bcars?\b|engine|wiper|\bgear\b|weld|crash/i, "New cars and car updates"], [/casino|shop|hospital|depot|side road|places?\b/i, "New places along the road"],
  [/radio|sound|music|volume/i, "Better sounds and radio"], [/friends?\b|players?\b|\bsix\b|\bping\b/i, "Better multiplayer"], [/cargo|ropes?\b/i, "New cargo"],
  [/fight|shoot|guns?\b|kick|creature|gorilla/i, "Fighting and creature updates"], [/\blook\b|frames|fps|light|paint/i, "Better looks and performance"], [/menu|screen|character/i, "Menu updates"]
];
const driveNotlari = l => {
  const s = new Set();
  for (const y of l) {
    if (DRIVE_GEC.test(y)) continue;
    if (DRIVE_SON.test(y)) { s.add(/\bending\b/i.test(y) ? "New ending" : "Ending reworked"); continue; }
    const b = DRIVE_NOT.filter(([r]) => r.test(y)); if (b.length) b.forEach(([, m]) => s.add(m)); else s.add("Small fixes");
  }
  return [...s];
};
const depodan = async d => {
  const j = await getir("pepi-" + d.repo, `https://api.github.com/repos/${d.repo}/commits?per_page=30`);
  const gunler = {};
  for (const c of j) {
    const t = c.commit?.committer?.date;
    if (!t || new Date(t) <= new Date(d.son)) continue;
    if (/^(add files via upload|initial commit|(create|update|delete|rename) \S+$)/i.test(c.commit.message)) continue; // GitHub'ın kendi yazdığı başlıklar haber değil
    const g = new Date(t).toLocaleDateString("sv-SE");
    (gunler[g] ||= { t, m: [] }).m.push(c.commit.message.split("\n")[0]);
  }
  for (const g of Object.values(gunler)) if (d.repo === "yagizdas/pepi-drive") g.m = driveNotlari(g.m);
  for (const [g, { t, m }] of Object.entries(gunler)) if (m.length) canli.push({
    id: d.repo.split("/")[1] + "-" + g, tarih: t, kaynak: d.ad, tur: "yama", baslik: `${d.ad} güncellendi`,
    ozet: "Yapımcının notları:", madde: m, gorsel: d.gorsel, link: d.link, yazi: `${d.ad} oyna`
  });
  return Object.keys(gunler).length;
};

/* ---- kayan şerit ---- */
const serit = () => {
  const k = $("[data-serit]"); if (!k) return;
  const ic = haberler().slice(0, 9).map(h => `<li><a href="haberler.html#${esc(h.id)}">${esc(h.baslik)}</a></li>`).join("");
  k.innerHTML = `<ul>${ic}</ul><ul aria-hidden="true">${ic.replace(/<a /g, '<a tabindex="-1" ')}</ul>`;
  k.parentNode.style.setProperty("--sure", Math.max(30, k.firstChild.scrollWidth / 65) + "s");
};

/* ---- manşet ---- */
const manset = () => {
  const s = $("[data-sahne]"); if (!s) return;
  const kare = $(".kare", s), haber = $(".haber", s), sira = $(".sira", s);
  let liste = [], simdi = -1;
  const goster = (i, ilk) => {
    const h = liste[i]; if (!h || i === simdi) return; simdi = i;
    const eski = [...kare.children];
    kare.insertAdjacentHTML("beforeend", haberResmi(h));
    const y = kare.lastElementChild;
    if (y && !eski.includes(y)) {
      if (!ilk) y.classList.add("yeni");
      resimBozuksa(kare);
      if (h.video) buyukKapak(y, h.video);
      setTimeout(() => eski.forEach(e => e.remove()), ilk || sakin ? 0 : 900);
    }
    haber.innerHTML = `<div class="kaynak">${esc(h.kaynak)} ${zaman(h.tarih)}</div><h3>${esc(h.baslik)}</h3><p>${esc(h.ozet)}</p>
      <div class="alt-bag" style="align-items:center;margin-top:0"><a class="dugme" href="${esc(temizLink(h.link))}"${disari(h.link)}>${esc(h.yazi)}</a>${h.madde ? `<a class="bag" style="margin-top:18px" href="haberler.html#${esc(h.id)}">${h.tur === "yama" ? "Yama notlarını oku" : "Haberin tamamı"}</a>` : ""}</div>`;
    haber.classList.remove("yeni"); if (!ilk) { void haber.offsetWidth; haber.classList.add("yeni"); }
    $$("button", sira).forEach((b, n) => n === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  };
  const kur = () => {
    const gorulen = new Set(), sec = [];
    for (const h of haberler()) if (h.sahne !== false && !gorulen.has(h.kaynak)) { gorulen.add(h.kaynak); sec.push(h); }
    // En fazla altı haber; YouTube her zaman içinde.
    const yt = sec.find(h => h.kaynak === "YouTube"), yeni = sec.slice(0, 6);
    if (yt && !yeni.includes(yt)) yeni[5] = yt;
    const eskiId = liste[simdi]?.id;
    if (yeni.map(h => h.id).join() === liste.map(h => h.id).join()) return;
    const bastan = !liste.length || yeni[0].id !== liste[0].id;
    liste = yeni;
    sira.innerHTML = liste.map(h => `<li><button type="button"><small class="kaynak">${esc(h.kaynak)} ${zaman(h.tarih)}</small><span>${esc(h.baslik)}</span></button></li>`).join("");
    $$("button", sira).forEach((b, i) => {
      b.addEventListener("click", () => goster(i));
      b.addEventListener("animationend", e => { if (e.animationName === "dol") goster((i + 1) % liste.length); });
    });
    simdi = -1; goster(bastan ? 0 : Math.max(0, liste.findIndex(h => h.id === eskiId)), true);
  };
  const d = $("[data-dur]");
  d?.addEventListener("click", () => { d.textContent = document.body.classList.toggle("durdu") ? "Akışı başlat" : "Akışı durdur"; });
  if (sakin && d) d.hidden = true;
  return kur;
};

/* ---- video oynatıcı ---- */
const satir = v => `<a class="vid" data-vid="${esc(v.id)}" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">
  <div class="res"><img loading="lazy" src="${kucuk(v.id)}" alt="">${v.sure ? `<em>${esc(v.sure)}</em>` : ""}</div><div><strong>${esc(v.ad)}</strong>${zaman(v.tarih)}</div></a>`;
const tv = () => {
  const t = $("[data-tv]"); if (!t) return;
  const ekran = $(".ekran", t), simdi = $(".simdi", t), yan = $("[data-yan]", t);
  let acik = false;
  const koy = (v, cal) => {
    acik = cal;
    ekran.innerHTML = cal
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${esc(v.ad)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
      : `<button class="oynat" type="button" aria-label="Oynat: ${esc(v.ad)}"><img src="${kucuk(v.id)}" alt=""><span class="ucgen"></span></button>`;
    if (!cal) { const i = $("img", ekran); resimBozuksa(ekran); buyukKapak(i, v.id); $("button", ekran).onclick = () => koy(v, true); }
    simdi.innerHTML = `<h3>${esc(v.ad)}</h3>${zaman(v.tarih)}`;
  };
  const ciz = () => {
    if (!acik) koy(videolar[0], false);
    if (yan) yan.innerHTML = videolar.slice(1, 5).map(satir).join("");
    $$("[data-seri]").forEach(k => {
      const l = videolar.filter(v => v.seri === k.dataset.seri);
      k.closest(".seri").hidden = !l.length; k.innerHTML = l.map(satir).join("");
    });
    $$(".vid").forEach(resimBozuksa);
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-vid]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const v = videolar.find(x => x.id === a.dataset.vid); if (!v) return;
    e.preventDefault(); koy(v, true);
    const r = ekran.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) ekran.scrollIntoView({ behavior: sakin ? "auto" : "smooth", block: "center" });
  });
  return ciz;
};

/* ---- müzik: liste senin müzik sitenden gelir ---- */
const muzik = () => {
  const k = $("[data-plaklar]"); if (!k) return;
  const s = document.createElement("script"); s.src = MUZIK + "sarkilar.js"; s.async = true;
  s.onload = () => {
    const l = (window.SARKILAR || []).filter(x => /^[\w-]+\.mp3$/.test(x.dosya) && /^[\w-]+\.\w+$/.test(x.kapak)); if (l.length < 5) return;
    const eski = $$("a", k).map(a => a.hash.slice(1));
    if (l.slice(0, 5).every((x, i) => x.dosya.slice(0, -4) === eski[i])) return;
    k.innerHTML = l.slice(0, 5).map(x => `<a href="${MUZIK}#${x.dosya.slice(0, -4)}"><img src="${MUZIK}kapaklar/${x.kapak}" alt="${esc(x.ad)}"></a>`).join("");
    $("[data-yeni-sarki]").textContent = l[0].ad;
  };
  document.head.append(s);
};

/* ---- haberler sayfası ---- */
const arsiv = () => {
  const k = $("[data-arsiv]"); if (!k) return;
  let tur = "";
  const ciz = () => {
    k.innerHTML = haberler().filter(h => !tur || h.tur === tur).map(h => `<article class="yazi" id="${esc(h.id)}"><div>
      <div class="kaynak">${esc(h.kaynak)} ${zaman(h.tarih)}</div><h2>${esc(h.baslik)}</h2><p>${esc(h.ozet)}</p>
      ${h.madde ? `<ul class="oz">${h.madde.map(m => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}
      <a class="bag" href="${esc(temizLink(h.link))}"${disari(h.link)}>${esc(h.yazi)}</a></div>
      ${h.gorsel || h.video ? `<div class="kare">${haberResmi(h)}</div>` : ""}</article>`).join("");
    resimBozuksa(k);
  };
  let gidildi = false;
  const git = () => { const h = location.hash.slice(1), e = h && document.getElementById(h); if (e && !gidildi) { gidildi = true; e.scrollIntoView({ behavior: "auto" }); } };
  addEventListener("hashchange", () => { if (tur) { tur = ""; ciz(); isaret(); } gidildi = false; git(); });
  const isaret = () => $$(".suz button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tur === tur));
  $$(".suz button").forEach(b => b.addEventListener("click", () => { tur = b.dataset.tur; isaret(); ciz(); }));
  return () => { ciz(); git(); };
};

/* ---- afiş derinliği ---- */
const afis = $(".afis");
if (afis && !sakin) {
  let bekle = 0;
  const yaz = () => { bekle = 0; afis.style.setProperty("--s", Math.min(scrollY, 900) * (innerWidth < 700 ? .5 : 1)); };
  addEventListener("scroll", () => { bekle ||= requestAnimationFrame(yaz); }, { passive: true });
  if (matchMedia("(pointer:fine)").matches) {
    let hedef = 0, x = 0, calis = 0;
    const adim = () => { x += (hedef - x) * .07; afis.style.setProperty("--mx", x.toFixed(3)); calis = Math.abs(hedef - x) > .004 ? requestAnimationFrame(adim) : 0; };
    afis.addEventListener("pointermove", e => { hedef = e.clientX / innerWidth * 2 - 1; calis ||= requestAnimationFrame(adim); });
  }
}
$$("[data-bugun]").forEach(e => e.textContent = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long" }));

const cizenler = [manset(), tv(), arsiv(), serit].filter(Boolean);
const hepsi = () => cizenler.forEach(f => f());
hepsi(); muzik();
Promise.allSettled([kanaldan(), ...(window.DEPOLAR || []).map(depodan)]).then(r => { if (r.some(x => x.value)) hepsi(); });
})();
