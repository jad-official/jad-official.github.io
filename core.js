// Shared by the three design options: the files, the problems with their drawn icons, the reader, the scroll reveal.
// (Each option only lays these out differently.) Images live in img/<id>-<n>.webp.
window.JAD = (() => {
  const FILES = [
    { id: "lice", t: "منتجات قمل المدارس", c: "hair", n: 3, k: "قمل صيبان شعر هرش مدرسة فلاية مشط بيرميثرين ديميثيكون هيدرين نايدا نيكس توبيميثرين اكتوميثرين", isNew: 1 },
    { id: "cold", t: "منتجات البرد والزكام", c: "body", n: 3, k: "برد زكام رشح كحة زور سخونية بخاخ مناخير باراسيتامول", isNew: 2 },
    { id: "heel", t: "علاج تشقق الكعب", c: "body", n: 2, k: "كعب شقوق رجل قدم يوريا حجر خفاف", isNew: 3 },
    { id: "constipation", t: "علاج الإمساك", c: "body", n: 2, k: "امساك ملين ألياف قولون", isNew: 4 },
    { id: "oily-skin", t: "روتين البشرة الدهنية", c: "skin", n: 4, k: "زيوت لمعة حبوب نياسيناميد سالسليك صن سكرين", isNew: 5 },
    { id: "normal-skin", t: "روتين البشرة العادية", c: "skin", n: 3, k: "غسول مرطب صن سكرين فيتامين سي" },
    { id: "goose", t: "علاج جلد الوزة", c: "skin", n: 2, k: "حبوب الدراع خشونة" },
    { id: "forehead", t: "علاج حبوب الجبهة", c: "skin", n: 2, k: "حبوب فطريات" },
    { id: "pores", t: "علاج مسام الوجه", c: "skin", n: 2, k: "مسام واسعة" },
    { id: "blackheads", t: "علاج الرؤوس السوداء", c: "skin", n: 1, k: "رؤوس سودا انف سالسليك" },
    { id: "halat", t: "علاج الهالات", c: "skin", n: 2, k: "هالات سودا تحت العين" },
    { id: "baldness", t: "علاج الصلع الوراثي", c: "hair", n: 2, k: "شعر تساقط صلع" },
    { id: "dandruff", t: "علاج القشرة", c: "hair", n: 2, k: "شعر قشرة شامبو" },
    { id: "sweat", t: "مزيلات آمنة للباط", c: "smell", n: 2, k: "عرق ريحة مزيل" },
    { id: "breath", t: "علاج ريحة البق", c: "smell", n: 2, k: "فم نفس ريحة البؤ" },
    { id: "knee", t: "علاج الركبة", c: "body", n: 2, k: "ركبة مفاصل خشونة" },
    { id: "disc", t: "علاج الانزلاق الغضروفي", c: "body", n: 2, k: "ضهر انزلاق غضروف" },
    { id: "piles", t: "علاج البواسير", c: "body", n: 2, k: "بواسير" },
  ];
  // the problems; colours from our muted palette
  const CATS = {
    new: { t: "أحدث الملفات", c: "#B9501F" },
    all: { t: "الكل", c: "#1F2A3A" },
    skin: { t: "البشرة", c: "#B5603F" },
    hair: { t: "الشعر", c: "#3F6A8C" },
    body: { t: "الجسم", c: "#7E4A33" },
    smell: { t: "الريحة", c: "#4F7656" },
  };
  // drawn icons: plain outlines in our ink manner (stroke = currentColor), no faces
  const I = (d) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    new: I(`<path d="M24 6l4.6 11.2L40 18.6l-8.8 7.6 2.8 11.8L24 31.8 14 38l2.8-11.8L8 18.6l11.4-1.4z"/><path d="M38 5v6M35 8h6" stroke-width="2"/>`),
    all: I(`<rect x="7" y="7" width="14" height="14" rx="3"/><rect x="27" y="7" width="14" height="14" rx="3"/><rect x="7" y="27" width="14" height="14" rx="3"/><rect x="27" y="27" width="14" height="14" rx="3"/>`),
    skin: I(`<path d="M24 6c-8 0-13 6-13 14 0 9 5 17 13 22 8-5 13-13 13-22 0-8-5-14-13-14z"/><path d="M30 15c2 2 3 4 3 7" stroke-width="2"/><path d="M19 27c0 2 1.5 3.4 3 3.4s3-1.4 3-3.4c0-2-3-5.4-3-5.4s-3 3.4-3 5.4z" stroke-width="2"/>`),
    hair: I(`<path d="M10 40c0-12 2-24 14-30 12 6 14 18 14 30"/><path d="M17 40c0-10 1-19 7-24M31 40c0-10-1-19-7-24M24 16v24" stroke-width="2"/>`),
    body: I(`<path d="M20 5v13c0 4-3 6-3 10s3 6 3 10v5M28 5v13c0 4 3 6 3 10s-3 6-3 10v5"/><ellipse cx="24" cy="28" rx="5" ry="4" stroke-width="2"/>`),
    smell: I(`<path d="M8 30c4-4 8 4 12 0s8 4 12 0 6-2 8 0"/><path d="M8 20c4-4 8 4 12 0s8 4 12 0 6-2 8 0" stroke-width="2"/><path d="M14 40c3-3 6 3 9 0s6 3 9 0" stroke-width="2"/>`),
  };
  const norm = (s) => s.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();
  const pick = (cat, q = "") => {
    const n = norm(q.trim());
    let list = cat === "new" ? FILES.filter((f) => f.isNew).sort((a, b) => a.isNew - b.isNew) : FILES.filter((f) => cat === "all" || f.c === cat);
    if (n) list = FILES.filter((f) => norm(f.t + " " + f.k + " " + CATS[f.c].t).includes(n));
    return list;
  };
  const img = (id, n = 1) => `img/${id}-${n}.webp`;

  // ---- the reader: the file's pages one under the other, big and clear; arrows / Esc ------------------------------------------------
  let open = null;
  const reader = document.createElement("div");
  reader.className = "jr";
  reader.innerHTML = `<div class="jr-bar"><button class="jr-x" aria-label="إقفل">✕</button><b class="jr-t"></b><span class="jr-c"></span><button class="jr-n">الملف اللي بعده ←</button></div><div class="jr-pages"></div>`;
  const css = document.createElement("style");
  css.textContent = `.jr{position:fixed;inset:0;z-index:99;background:rgba(20,26,36,.92);display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .3s}
  .jr.on{opacity:1;pointer-events:auto}.jr-bar{display:flex;gap:12px;align-items:center;padding:12px 16px;color:#F3ECDF;font-weight:700}
  .jr-bar button{font:inherit;font-weight:700;border:2px solid #F3ECDF;background:transparent;color:#F3ECDF;border-radius:12px;padding:8px 14px;cursor:pointer}
  .jr-n{margin-inline-start:auto}.jr-t{font-size:18px}.jr-pages{overflow:auto;flex:1;display:grid;gap:18px;justify-items:center;padding:8px 12px 40px;scroll-snap-type:y proximity}
  .jr-pages img{width:min(720px,100%);height:auto;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.4);scroll-snap-align:start;transform:translateY(30px);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .5s}
  .jr-pages img.in{transform:none;opacity:1}`;
  document.head.appendChild(css);
  const show = (id) => {
    const i = FILES.findIndex((f) => f.id === id); if (i < 0) return; const f = FILES[i]; open = i;
    reader.querySelector(".jr-t").textContent = f.t;
    reader.querySelector(".jr-c").textContent = CATS[f.c].t;
    const box = reader.querySelector(".jr-pages");
    box.innerHTML = Array.from({ length: f.n }, (_, k) => `<img src="${img(f.id, k + 1)}" alt="${f.t} — صفحة ${k + 1}" loading="lazy">`).join("");
    box.scrollTop = 0; reader.classList.add("on"); document.body.style.overflow = "hidden";
    box.querySelectorAll("img").forEach((im, k) => setTimeout(() => im.classList.add("in"), 80 + k * 120));
  };
  const hide = () => { reader.classList.remove("on"); document.body.style.overflow = ""; open = null; };
  reader.querySelector(".jr-x").onclick = hide;
  reader.querySelector(".jr-n").onclick = () => show(FILES[(open + 1) % FILES.length].id);
  addEventListener("keydown", (e) => { if (open === null) return; if (e.key === "Escape") hide(); if (e.key === "ArrowLeft") show(FILES[(open + 1) % FILES.length].id); if (e.key === "ArrowRight") show(FILES[(open - 1 + FILES.length) % FILES.length].id); });
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(reader));

  // ---- appear / disappear while scrolling ---------------------------------------------------------------------------------------
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  const reveal = (root = document) => root.querySelectorAll("[data-r]").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  return { FILES, CATS, ICON, pick, img, show, reveal };
})();
