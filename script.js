const MENU = [
  { n: "إسبريسو", c: "hot", p: 45, e: "☕", d: "شوت مركّز من بن محمّص طازة." },
  { n: "كابتشينو", c: "hot", p: 65, e: "🥛", d: "إسبريسو وحليب مبخّر وفوم كثيف." },
  { n: "لاتيه بالبندق", c: "hot", p: 75, e: "🌰", d: "ناعم وخفيف بنكهة البندق." },
  { n: "قهوة تركي", c: "hot", p: 40, e: "🫖", d: "على الرمل زي زمان، سادة أو مظبوط." },
  { n: "آيس لاتيه", c: "cold", p: 70, e: "🧊", d: "إسبريسو مع حليب وتلج." },
  { n: "كولد برو", c: "cold", p: 80, e: "🥤", d: "متخمّر ١٢ ساعة، طعم ناعم من غير مرارة." },
  { n: "ليمون بالنعناع", c: "cold", p: 50, e: "🍋", d: "منعش وطبيعي." },
  { n: "كروسون زبدة", c: "sweet", p: 55, e: "🥐", d: "متخبّز الصبح، مقرمش من بره." },
  { n: "تشيز كيك", c: "sweet", p: 90, e: "🍰", d: "بصوص التوت الطبيعي." },
  { n: "كوكيز شوكولاتة", c: "sweet", p: 40, e: "🍪", d: "دافية وقطع الشوكولاتة سايحة." },
];
const grid = document.getElementById("menuGrid");
function render(cat) {
  grid.innerHTML = "";
  MENU.filter(i => cat === "all" || i.c === cat).forEach(i => {
    const el = document.createElement("article");
    el.className = "item";
    el.innerHTML = `<span class="emoji">${i.e}</span><h3>${i.n}</h3><p>${i.d}</p><span class="price">${i.p} جنيه</span>`;
    grid.appendChild(el);
  });
}
document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  document.querySelectorAll(".chip").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); render(b.dataset.cat);
});
render("all");

document.getElementById("burger").onclick = () => document.getElementById("menuNav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.getElementById("menuNav").classList.remove("open")));

const form = document.getElementById("bookForm"), err = document.getElementById("err"), toast = document.getElementById("toast");
form.date.min = new Date().toISOString().split("T")[0];
function showToast(t) { toast.textContent = t; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 3500); }
form.addEventListener("submit", e => {
  e.preventDefault();
  form.querySelectorAll("input").forEach(i => i.classList.remove("bad"));
  const phone = form.phone.value.trim();
  let msg = "";
  if (form.name.value.trim().length < 3) { msg = "اكتب اسمك (٣ حروف على الأقل)."; form.name.classList.add("bad"); }
  else if (!/^01[0125][0-9]{8}$/.test(phone)) { msg = "رقم الموبايل لازم يبقى مصري ١١ رقم، زي 01012345678."; form.phone.classList.add("bad"); }
  else if (!form.date.value) { msg = "اختار التاريخ."; form.date.classList.add("bad"); }
  else if (!form.time.value || form.time.value < "08:00" || form.time.value > "23:30") { msg = "الساعة لازم تبقى بين ٨ صباحًا و١١:٣٠ بالليل."; form.time.classList.add("bad"); }
  err.textContent = msg;
  if (msg) return;
  let bookings = [];
  try {
    const raw = JSON.parse(localStorage.getItem("bookings") || "[]");
    if (Array.isArray(raw)) bookings = raw;
  } catch { bookings = []; }
  bookings.push({ name: form.name.value.trim(), phone, date: form.date.value, time: form.time.value, people: form.people.value, place: form.place.value });
  localStorage.setItem("bookings", JSON.stringify(bookings));
  showToast(`تم حجز طاولة (${form.place.value}) لـ ${form.people.value} أفراد يوم ${form.date.value} الساعة ${form.time.value}`);
  form.reset(); setPlace("الصالة");
});

// place selection: gallery tiles <-> form select
const placeSel = form.place;
function setPlace(p) {
  document.querySelectorAll(".g").forEach(b => {
    const on = b.dataset.place === p;
    b.classList.toggle("active", on); b.setAttribute("aria-checked", on);
  });
  placeSel.value = p;
}
document.getElementById("gallery").addEventListener("click", e => {
  const b = e.target.closest(".g"); if (!b) return;
  setPlace(b.dataset.place);
  showToast(`اخترت: ${b.dataset.place}`);
});
placeSel.addEventListener("change", () => setPlace(placeSel.value));
