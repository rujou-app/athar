/* أثر — preview build */
const BOOKS = [
  {
    id: "phone",
    title: "على الجانب الآخر من الهاتف",
    genre: "رواية",
    cover: "cover-phone.webp",
    line: "جمانة وكريم، ومكالمة في نص الليل، واعتذار اتأخر.",
    desc: "حكاية رومانسية بتبدأ من مكالمة متأخرة بالليل، ومن اعتذار واحد ممكن يغيّر حاجات كتير. رواية عن الحب اللي بيوصل متأخر، وعن الكلام اللي بنقوله في التليفون بس.",
    extra: "الرواية اتعملت منها نسخة صوتية وسلسلة قصيرة."
  },
  {
    id: "curse",
    title: "لعنة الحياة",
    genre: "رعب وغموض",
    cover: "cover-curse.webp",
    line: "بيت قديم، وليلى وإيان ونورا، وظل بيحكي أكتر من الكلام.",
    desc: "قصة رعب وغموض، الجو فيها مبني على الظل والنور. ليلى وإيان ونورا بيدخلوا حكاية البيت القديم، وكل حاجة فيها ليها وش تاني.",
    extra: "اتعملت منها نسخة فيلم صوتي بالعامية."
  },
  {
    id: "rujoui",
    title: "رجوعي كان بداية",
    genre: "رواية",
    cover: "cover-rujoui.webp",
    line: "الرواية اللي وصلت لمعرض الكتاب.",
    desc: "رواية عن الرجوع: إنك ترجعي لمكان بدأتِ منه، وتلاقي إن الرجوع نفسه هو البداية الحقيقية.",
    extra: "من أعمالها اللي اتعرضت في معرض الكتاب."
  },
  {
    id: "omr",
    title: "العمر اللي عيشته معاك",
    genre: "رواية",
    cover: "cover-omr.webp",
    line: "حكاية عمر كامل، من أول لقاء لآخر ذكرى.",
    desc: "رواية عن العمر اللي بيمشي مع حد واحد: الذكريات، والصور القديمة، والحاجات الصغيرة اللي بتفضل بعد الناس.",
    extra: ""
  },
  {
    id: "janna",
    title: "جنة في مملكة الذئاب",
    genre: "خيال",
    cover: "cover-janna.webp",
    line: "مملكة للذئاب، وجنة مستخبية جواها.",
    desc: "خيال: عالم فيه مملكة بتحكمها الذئاب، وجنة مستخبية في نصه، وبطلة لازم تختار بين إنها تفضل مستخبية أو ترجع.",
    extra: ""
  },
  {
    id: "samit",
    title: "مدينة الصمت",
    genre: "غموض",
    cover: "cover-samit.webp",
    line: "مدينة كل شبابيكها مقفولة، إلا شباك واحد.",
    desc: "غموض في مدينة هادية زيادة عن اللزوم: شوارع فاضية، وشبابيك مقفولة، ونور واحد شغال في حتة مش المفروض يكون فيها حد.",
    extra: ""
  }
];

/* ---------- helpers ---------- */
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }

function toast(msg) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(window.__tt);
  window.__tt = setTimeout(() => t.classList.remove("on"), 3200);
}

function modal(title, body, cta) {
  let m = $(".modal");
  if (!m) {
    m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = '<div class="veil"></div><div class="card" role="dialog" aria-modal="true">' +
      '<button class="x" aria-label="إغلاق">×</button><h3></h3><p></p><button class="btn btn-dark ok"></button></div>';
    document.body.appendChild(m);
    m.addEventListener("click", e => {
      if (e.target.classList.contains("veil") || e.target.classList.contains("x") || e.target.classList.contains("ok")) m.classList.remove("open");
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") m.classList.remove("open"); });
  }
  $("h3", m).textContent = title;
  $("p", m).textContent = body;
  $(".ok", m).textContent = cta || "تمام";
  m.classList.add("open");
  $(".ok", m).focus();
}

function ar(n) {
  return String(n).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
}

function bookCard(b) {
  return '<a class="book reveal" href="book.html?id=' + b.id + '">' +
    '<div class="cover-wrap"><img src="' + b.cover + '" alt="غلاف ' + b.title + '" loading="lazy" width="800" height="1200">' +
    '<span class="tag">' + b.genre + '</span></div>' +
    '<h3>' + b.title + '</h3><div class="meta">' + b.line + '</div></a>';
}

/* ---------- library ---------- */
function initLibrary() {
  const grid = $("#library-grid");
  if (!grid) return;
  const chipsBox = $("#chips");
  const genres = ["الكل"].concat(Array.from(new Set(BOOKS.map(b => b.genre))));
  if (chipsBox) {
    chipsBox.innerHTML = genres.map((g, i) =>
      '<button class="chip' + (i === 0 ? " on" : "") + '" data-g="' + g + '">' + g +
      '<span style="opacity:.5"> · ' + ar(g === "الكل" ? BOOKS.length : BOOKS.filter(b => b.genre === g).length) + '</span></button>'
    ).join("");
    chipsBox.addEventListener("click", e => {
      const c = e.target.closest(".chip");
      if (!c) return;
      $$(".chip", chipsBox).forEach(x => x.classList.toggle("on", x === c));
      const g = c.dataset.g;
      const list = g === "الكل" ? BOOKS : BOOKS.filter(b => b.genre === g);
      grid.innerHTML = list.map(bookCard).join("");
      revealNow();
    });
  }
  grid.innerHTML = BOOKS.map(bookCard).join("");
}

/* ---------- book page ---------- */
function initBookPage() {
  const root = $("#book-root");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const b = BOOKS.find(x => x.id === id) || BOOKS[0];
  document.title = b.title + " — أثر";
  $("#book-cover").src = b.cover;
  $("#book-cover").alt = "غلاف " + b.title;
  $("#book-title").textContent = b.title;
  $("#book-genre").textContent = b.genre;
  $("#book-desc").textContent = b.desc;
  $("#book-extra").textContent = b.extra || "";
  const others = BOOKS.filter(x => x.id !== b.id).slice(0, 4);
  const og = $("#more-grid");
  if (og) { og.innerHTML = others.map(bookCard).join(""); revealNow(); }
}

/* ---------- reveal on scroll ---------- */
let io;
function revealNow() {
  if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("in")); return; }
  if (!io) {
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
  }
  $$(".reveal:not(.in)").forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96 && r.bottom > 0) { e.classList.add("in"); return; }
    io.observe(e);
  });
}

/* safety net: nothing stays invisible */
window.addEventListener("load", () => setTimeout(() => $$(".reveal:not(.in)").forEach(e => {
  const r = e.getBoundingClientRect();
  if (r.top < window.innerHeight) e.classList.add("in");
}), 400));
setTimeout(() => $$(".reveal:not(.in)").forEach(e => {
  if (e.getBoundingClientRect().top < window.innerHeight * 1.2) e.classList.add("in");
}), 2200);

/* ---------- global actions ---------- */
document.addEventListener("click", e => {
  const soon = e.target.closest("[data-soon]");
  if (soon) {
    e.preventDefault();
    modal(soon.dataset.title || "هيتفتح قريب", soon.dataset.soon);
    return;
  }
  const act = e.target.closest("[data-act]");
  if (act) {
    e.preventDefault();
    toast("التفاعل هيتفتح مع النسخة الكاملة");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  initLibrary();
  initBookPage();
  revealNow();
});
