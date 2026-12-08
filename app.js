/* Jurnal Referensi UAS — Statistika dan Probabilitas (plain JS, no build step) */

const METHODS = {
  anova: "ANOVA",
  slr: "Regresi sederhana & korelasi",
  mlr: "Regresi berganda",
  chisq: "Chi-Square",
  nonpar: "Nonparametrik",
};
const DATA_SRC = { survei: "Survei", scraping: "Scraping" };

/* Each entry: apa = [before-italic, italic part, after-italic] so the reference
   list can render APA italics; plain text joins the three for copying. */
const JOURNALS = [
  {
    id: "gunawan2026",
    featured: "Untuk kelompok scraping",
    title: "Implementasi Data Mining dalam Analisis dan Prediksi Harga Rumah Wilayah Jakarta Menggunakan Regresi Linear Berganda",
    authors: "Gunawan, Khotijah & Astuti",
    year: 2026,
    venue: "JRIIN: Jurnal Riset Informatika dan Inovasi, 4(7)",
    url: "https://jurnalmahasiswa.com/index.php/jriin/article/download/4410/3027/9367",
    methods: ["mlr"],
    data: "scraping",
    sample: "750 baris dari Rumah123.com → 692 setelah preprocessing",
    points: [
      "Scraping dengan Python (BeautifulSoup dan Requests), 8 atribut per rumah.",
      "Missing value dicek dan outlier dibuang dengan metode IQR.",
      "Regresi linear berganda (OLS) di SPSS: R² = 0,550; Adjusted R² = 0,543; F = 83,185 (Sig. < 0,001).",
      "Uji asumsi lengkap: normalitas residual, heteroskedastisitas, multikolinearitas, Durbin-Watson = 2,017.",
    ],
    learn: "Alur lengkap dari scraping sampai uji t per variabel, termasuk melaporkan variabel yang tidak signifikan (kamar tidur, garasi, jumlah lantai).",
    apa: ["Gunawan, A. R., Khotijah, S., & Astuti, S. P. (2026). Implementasi data mining dalam analisis dan prediksi harga rumah wilayah Jakarta menggunakan regresi linear berganda. ", "JRIIN: Jurnal Riset Informatika dan Inovasi, 4", "(7), 1905–1912. https://jurnalmahasiswa.com/index.php/jriin/article/download/4410/3027/9367"],
  },
  {
    id: "mohdrazali2024",
    featured: "Untuk kelompok survei",
    title: "The Role of Social Media in Shaping Academic Performance: A Case Study using Multiple Linear Regression Analysis",
    authors: "Mohd Razali et al.",
    year: 2024,
    venue: "Journal of Mathematics and Computing Science, 10(1)",
    url: "https://doi.org/10.24191/jmcs.v10i1.3744",
    methods: ["mlr"],
    data: "survei",
    sample: "363 mahasiswa, convenience sampling",
    points: [
      "Instrumen baku: Social Media Addiction Questionnaire (SMAQ) dan Social Media Engagement Questionnaire (SMEQ).",
      "Variabel terikat: IPK (CGPA).",
      "Durasi media sosial per hari, tolerance, dan intense desire berpengaruh signifikan terhadap IPK.",
      "Impaired control, harmful use, dan engagement tidak signifikan.",
    ],
    learn: "Cara memakai kuesioner baku yang sudah ada. Topiknya mirip contoh pada soal UAS (media sosial dan IPK).",
    apa: ["Mohd Razali, N., Azizul Rahman, N. A., Hashim, N. A., Abdul Hadi, A., Azid @ Maarof, N. N. N., & Azlan, N. (2024). The role of social media in shaping academic performance: A case study using multiple linear regression analysis. ", "Journal of Mathematics and Computing Science, 10", "(1), 26–32. https://doi.org/10.24191/jmcs.v10i1.3744"],
  },
  {
    id: "wijaya2023",
    title: "Dampak Harga, Ulasan Online, dan Rating terhadap Keputusan Pembelian pada E-Commerce Tokopedia",
    authors: "Wijaya, The, Santoso, Chandra & Suyono",
    year: 2023,
    venue: "Procuratio: Jurnal Ilmiah Manajemen, 11(2)",
    url: "https://ejournal.pelitaindonesia.ac.id/index.php/PROCURATIO/article/download/3461/1256/11511",
    methods: ["mlr"],
    data: "survei",
    sample: "150 responden pembeli Tokopedia, accidental sampling",
    points: [
      "Regresi linear berganda dengan tiga variabel bebas.",
      "Harga berpengaruh positif signifikan terhadap keputusan pembelian.",
      "Ulasan online dan rating tidak signifikan.",
    ],
    learn: "Penulisnya dari Batam (Institut Bisnis dan Teknologi Pelita Indonesia), jadi konteksnya dekat. Bandingkan: survei persepsi seperti ini bisa diganti data scraping rating dan ulasan asli.",
    apa: ["Wijaya, E., The, S., Santoso, P. H., Chandra, J., & Suyono. (2023). Dampak harga, ulasan online, dan rating terhadap keputusan pembelian pada e-commerce Tokopedia. ", "Procuratio: Jurnal Ilmiah Manajemen, 11", "(2), 225–233. https://ejournal.pelitaindonesia.ac.id/index.php/PROCURATIO/article/download/3461/1256/11511"],
  },
  {
    id: "dewi2023",
    title: "Pengaruh Online Adversiting terhadap Pencarian Kerja di Indonesia (Studi Kasus: jobs.id dan Google Trends)",
    authors: "Dewi & Nursiyono",
    year: 2023,
    venue: "Jurnal Sains, Nalar, dan Aplikasi Teknologi Informasi (SNATI), 3(1)",
    url: "https://doi.org/10.20885/snati.v3i1.26",
    methods: ["slr"],
    data: "scraping",
    sample: "Data lowongan dari jobs.id dan indeks pencarian Google Trends",
    points: [
      "Korelasi Pearson dan regresi linear sederhana.",
      "Jumlah lowongan berpengaruh positif signifikan terhadap indeks pencarian kerja di Google Trends.",
      "Korelasi antara keduanya positif sedang.",
    ],
    learn: "Contoh menggabungkan data scraping dengan data publik lain (Google Trends). Judul aslinya memang tertulis \"Adversiting\".",
    apa: ["Dewi, D. M., & Nursiyono, J. A. (2023). Pengaruh online adversiting terhadap pencarian kerja di Indonesia (Studi kasus: jobs.id dan Google Trends). ", "Jurnal Sains, Nalar, dan Aplikasi Teknologi Informasi, 3", "(1), 8–15. https://doi.org/10.20885/snati.v3i1.26"],
  },
  {
    id: "handani2024",
    title: "Prediksi Harga Rumah di Karawang Menggunakan Algoritma Multiple Linear Regression dan Support Vector Regression",
    authors: "Handani, Siregar & Al Mudzakir",
    year: 2024,
    venue: "Scientific Student Journal for Information, Technology and Science, 5(2)",
    url: "https://journal.ubpkarawang.ac.id/mahasiswa/index.php/ssj/article/download/1004/706",
    methods: ["mlr"],
    data: "scraping",
    sample: "1.732 data dari beberapa situs jual beli rumah",
    points: [
      "Variabel: alamat, luas tanah, luas bangunan, kamar tidur, kamar mandi.",
      "Membandingkan MLR (akurasi 0,5439; RMSE 148,36) dengan SVR (0,5104; 153,76).",
    ],
    learn: "Contoh membandingkan dua model. Hati-hati: evaluasinya gaya machine learning, belum ada uji hipotesis dan uji asumsi seperti yang diminta UAS.",
    critique: "Evaluasi hanya akurasi dan RMSE. Untuk UAS, tambahkan uji F, uji t per koefisien, selang kepercayaan, dan uji asumsi (normalitas residual, VIF).",
    apa: ["Handani, A. A., Siregar, A. M., & Al Mudzakir, T. (2024). Prediksi harga rumah di Karawang menggunakan algoritma multiple linear regression dan support vector regression. ", "Scientific Student Journal for Information, Technology and Science, 5", "(2), 33–40. https://journal.ubpkarawang.ac.id/mahasiswa/index.php/ssj/article/download/1004/706"],
  },
  {
    id: "annisty2020",
    title: "The Effect of Duration of Social Media Usage on Emotional Stability in Undergraduate Students",
    authors: "Annisty & Agustina",
    year: 2020,
    venue: "Proceedings of TICASH 2020, Atlantis Press",
    url: "https://doi.org/10.2991/assehr.k.201209.176",
    methods: ["anova"],
    data: "survei",
    sample: "135 mahasiswa di Jakarta (18–21 tahun), purposive sampling",
    points: [
      "Kuesioner kestabilan emosi 21 butir, dianalisis dengan SPSS 23.",
      "One-way ANOVA lintas kategori durasi media sosial per hari.",
      "Tidak ada perbedaan signifikan. Mean tertinggi pada < 2 jam/hari, terendah pada > 8 jam/hari.",
    ],
    learn: "Contoh ANOVA dengan lebih dari dua kelompok durasi. Hasil yang tidak signifikan tetap layak dilaporkan dan dibahas.",
    apa: ["Annisty, M. A., & Agustina. (2020). The effect of duration of social media usage on emotional stability in undergraduate students. In ", "Proceedings of the 2nd Tarumanagara International Conference on the Applications of Social Sciences and Humanities (TICASH 2020)", ". Atlantis Press. https://doi.org/10.2991/assehr.k.201209.176"],
  },
  {
    id: "alidrus2024",
    title: "Analisis Dampak Penggunaan Media Sosial terhadap Indeks Prestasi Kumulatif (IPK) Mahasiswa Prodi Pendidikan Kimia FKIP Unram",
    authors: "Al Idrus",
    year: 2024,
    venue: "Jurnal Ilmiah Profesi Pendidikan, 9(2)",
    url: "https://doi.org/10.29303/jipp.v9i2.2304",
    methods: ["anova"],
    data: "survei",
    sample: "31 mahasiswa semester IV",
    points: [
      "One-way ANOVA durasi media sosial (< 4 jam vs ≥ 4 jam) terhadap IPK.",
      "Sig. 0,908 > 0,05: tidak ada pengaruh durasi media sosial terhadap IPK.",
      "Rata-rata IPK 3,23 (< 4 jam) dan 3,21 (≥ 4 jam).",
    ],
    learn: "Topiknya sama persis dengan contoh di soal UAS, jadi cocok untuk pembanding di Discussion.",
    critique: "Sampel 31 orang, di bawah minimal 50 responden UAS. ANOVA dipakai untuk hanya dua kelompok, padahal itu setara uji t dua sampel. Uji asumsi tidak dilaporkan di abstrak.",
    apa: ["Al Idrus, S. W. (2024). Analisis dampak penggunaan media sosial terhadap indeks prestasi kumulatif (IPK) mahasiswa prodi pendidikan kimia FKIP Unram. ", "Jurnal Ilmiah Profesi Pendidikan, 9", "(2), 1327–1332. https://doi.org/10.29303/jipp.v9i2.2304"],
  },
  {
    id: "rifat2022",
    title: "Hubungan Smartphone Addiction dengan Jenis Kelamin pada Mahasiswa Fakultas Kedokteran Universitas Yarsi Angkatan 2020",
    authors: "Rifat, Donanti & Mahmud",
    year: 2022,
    venue: "Junior Medical Journal, 1(4)",
    url: "https://doi.org/10.33476/jmj.v1i4.3011",
    methods: ["chisq"],
    data: "survei",
    sample: "143 responden lewat Google Form, desain cross-sectional",
    points: [
      "Uji Chi-Square independensi: smartphone addiction × jenis kelamin.",
      "p = 0,568 > 0,05: tidak ada hubungan bermakna.",
    ],
    learn: "Contoh sederhana tabel kontingensi dua variabel kategorikal dari survei Google Form, persis format yang bisa dipakai di UAS.",
    apa: ["Rifat, M. J., Donanti, E., & Mahmud, A. (2022). Hubungan smartphone addiction dengan jenis kelamin pada mahasiswa Fakultas Kedokteran Universitas Yarsi angkatan 2020 dan tinjauannya menurut Islam. ", "Junior Medical Journal, 1", "(4), 383–389. https://doi.org/10.33476/jmj.v1i4.3011"],
  },
  {
    id: "saputri2026",
    title: "Gambaran Stres Akademik pada Mahasiswa Teknik",
    authors: "Saputri & Saraswati",
    year: 2026,
    venue: "Provitae: Jurnal Psikologi Pendidikan, 19(1)",
    url: "https://journal.untar.ac.id/index.php/provitae/article/download/36959/22514",
    methods: ["nonpar"],
    data: "survei",
    sample: "150 mahasiswa teknik dari berbagai kampus, convenience sampling",
    points: [
      "Instrumen Perceived Academic Stress Scale (PASS), Cronbach's α = 0,834.",
      "Uji normalitas Kolmogorov-Smirnov, lalu Mann-Whitney U (2 kelompok) dan Kruskal-Wallis (> 2 kelompok).",
      "Tidak berbeda menurut jenis kelamin dan usia; berbeda signifikan menurut tingkat semester pada beberapa dimensi.",
    ],
    learn: "Alur yang dinilai di rubrik: data tidak normal, lalu beralih ke uji nonparametrik yang tepat. Juga contoh melaporkan reliabilitas kuesioner.",
    apa: ["Saputri, M., & Saraswati, K. D. H. (2026). Gambaran stres akademik pada mahasiswa teknik. ", "Provitae: Jurnal Psikologi Pendidikan, 19", "(1), 43–57. https://journal.untar.ac.id/index.php/provitae/article/download/36959/22514"],
  },
  {
    id: "selpia2024",
    title: "Penerapan Uji Mann-Whitney dalam Perbandingan Prestasi Akademik Mahasiswa Statistika Universitas Hamzanwadi Angkatan 2022 dan 2023",
    authors: "Selpia et al.",
    year: 2024,
    venue: "Jurnal Eksbar, 1(2)",
    url: "https://e-journal.hamzanwadi.ac.id/index.php/eksbar/article/download/28811/6386/182838",
    methods: ["nonpar"],
    data: "survei",
    sample: "20 mahasiswa lewat Google Form (disebar via WhatsApp)",
    points: [
      "Uji normalitas dan homogenitas, lalu Mann-Whitney U.",
      "U hitung 50 > U tabel 23 dan p > 0,05: tidak ada perbedaan IP angkatan 2022 dan 2023.",
    ],
    learn: "Ditulis mahasiswa statistika; perhitungan manual U-nya mudah diikuti.",
    critique: "Sampel hanya 20 orang (UAS minimal 50). Nomor volume di PDF tidak konsisten. Gunakan untuk memahami langkah uji, bukan sebagai standar ukuran sampel.",
    apa: ["Selpia, D., Fathurrahman, M., Susilawati, M., Pratiwi, N., & Purnami, R. (2024). Penerapan uji Mann-Whitney dalam perbandingan prestasi akademik mahasiswa statistika Universitas Hamzanwadi angkatan 2022 dan 2023. ", "Jurnal Eksbar, 1", "(2), 19–28. https://e-journal.hamzanwadi.ac.id/index.php/eksbar/article/download/28811/6386/182838"],
  },
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const apaText = (j) => j.apa.join("");
const apaHtml = (j) => {
  const linked = esc(j.apa[2]).replace(/(https?:\/\/\S+)/, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  return `${esc(j.apa[0])}<i>${esc(j.apa[1])}</i>${linked}`;
};
const sortKey = (j) => j.apa[0].toLowerCase();

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 1800);
}
async function copy(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  toast(msg);
}

function tags(j) {
  const m = j.methods.map((k) => `<span class="tag m-${k}">${METHODS[k]}</span>`).join("");
  return `${m}<span class="tag d-${j.data}">${DATA_SRC[j.data]}</span>`;
}

function card(j, opts = {}) {
  return `
  <article class="jcard${opts.featured ? " big" : ""}" id="j-${j.id}">
    ${opts.featured ? `<p class="mini-label accent">${esc(j.featured)}</p>` : ""}
    <div class="tags">${tags(j)}</div>
    <h3><a href="${j.url}" target="_blank" rel="noopener">${esc(j.title)}</a></h3>
    <p class="meta">${esc(j.authors)} (${j.year}) · <i>${esc(j.venue)}</i></p>
    <p class="sample"><b>Data:</b> ${esc(j.sample)}</p>
    <ul class="points">${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    <p class="learn"><b>Yang bisa dipelajari:</b> ${esc(j.learn)}</p>
    <div class="btn-row">
      <a class="btn" href="${j.url}" target="_blank" rel="noopener">Buka artikel ↗</a>
      <button class="btn" data-copy="${j.id}">Salin APA</button>
    </div>
  </article>`;
}

/* ---------- render ---------- */
function renderHero() {
  const counts = Object.keys(METHODS).map((k) => [k, JOURNALS.filter((j) => j.methods.includes(k)).length]);
  $("#heroStats").innerHTML = counts
    .map(([k, n]) => `<a class="stat m-${k}" href="#semua" data-jump="${k}"><b>${n}</b><span>${METHODS[k]}</span></a>`)
    .join("");
}

function renderFeatured() {
  $("#featured").innerHTML = JOURNALS.filter((j) => j.featured).map((j) => card(j, { featured: true })).join("");
}

const state = { method: "all", data: "all", q: "" };

function renderChips() {
  const mk = (group, entries, cur, allLabel) =>
    [["all", allLabel], ...entries]
      .map(([k, label]) => `<button class="chip${cur === k ? " on" : ""}" data-group="${group}" data-key="${k}" aria-pressed="${cur === k}">${label}</button>`)
      .join("");
  $("#methodChips").innerHTML = mk("method", Object.entries(METHODS), state.method, "Semua metode");
  $("#dataChips").innerHTML = mk("data", Object.entries(DATA_SRC), state.data, "Semua sumber data");
}

function renderList() {
  const q = state.q.trim().toLowerCase();
  const rows = JOURNALS.filter(
    (j) =>
      (state.method === "all" || j.methods.includes(state.method)) &&
      (state.data === "all" || j.data === state.data) &&
      (!q || [j.title, j.authors, j.venue, j.sample, ...j.points, j.learn].join(" ").toLowerCase().includes(q))
  );
  $("#list").innerHTML = rows.length
    ? rows.map((j) => card(j)).join("")
    : `<p class="muted">Tidak ada jurnal yang cocok dengan saringan ini.</p>`;
  $("#countLine").textContent = `Menampilkan ${rows.length} dari ${JOURNALS.length} jurnal`;
}

function renderCritique() {
  $("#critList").innerHTML = JOURNALS.filter((j) => j.critique)
    .map(
      (j) => `
    <div class="crit">
      <p class="crit-title"><a href="#j-${j.id}" data-show="${j.id}">${esc(j.authors)} (${j.year})</a> · <span class="muted">${j.methods.map((k) => METHODS[k]).join(", ")}</span></p>
      <p>${esc(j.critique)}</p>
    </div>`
    )
    .join("");
}

function renderRefs() {
  $("#refs").innerHTML = [...JOURNALS]
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b), "id"))
    .map((j) => `<li>${apaHtml(j)}</li>`)
    .join("");
}

/* ---------- interactions ---------- */
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-copy]");
  if (c) {
    const j = JOURNALS.find((x) => x.id === c.dataset.copy);
    copy(apaText(j), "Sitasi APA disalin");
    return;
  }
  const chip = e.target.closest(".chip");
  if (chip) {
    state[chip.dataset.group] = chip.dataset.key;
    renderChips(); renderList();
    return;
  }
  const jump = e.target.closest("[data-jump]");
  if (jump) {
    state.method = jump.dataset.jump; state.data = "all"; state.q = ""; $("#search").value = "";
    renderChips(); renderList();
    return;
  }
  const show = e.target.closest("[data-show]");
  if (show) {
    // make sure the card is visible in the filtered list before jumping to it
    state.method = "all"; state.data = "all"; state.q = ""; $("#search").value = "";
    renderChips(); renderList();
  }
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value; renderList(); });
$("#copyAll").addEventListener("click", () => {
  const text = [...JOURNALS].sort((a, b) => sortKey(a).localeCompare(sortKey(b), "id")).map(apaText).join("\n\n");
  copy(text, "Semua sitasi disalin");
});

/* theme (shared behaviour with the module sites) */
const THEME_KEY = "jurnal-ref-theme";
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
$("#themeBtn").addEventListener("click", () => {
  const cur = document.documentElement.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem(THEME_KEY, next);
});

/* mobile sidebar */
const sidebar = $("#sidebar"), scrim = $("#scrim"), menuBtn = $("#menuBtn");
const setMenu = (open) => {
  sidebar.classList.toggle("open", open); scrim.classList.toggle("show", open);
  menuBtn.setAttribute("aria-expanded", open);
};
menuBtn.addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
scrim.addEventListener("click", () => setMenu(false));
sidebar.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

/* reading progress + active TOC link */
const links = [...document.querySelectorAll(".toc a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  const h = document.documentElement;
  const pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
  $("#readBar").style.width = pct + "%";
  let idx = 0;
  sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 120) idx = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === idx));
}
addEventListener("scroll", onScroll, { passive: true });

renderHero(); renderFeatured(); renderChips(); renderList(); renderCritique(); renderRefs(); onScroll();
