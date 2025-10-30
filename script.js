document.addEventListener("DOMContentLoaded", () => {
  // === MOBILE NAV ===
  const nav = document.getElementById("nav");
  document.getElementById("navToggle").addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });

  // === FORM PESAN FREELANCER ===
  const orderForm = document.getElementById("orderForm");
  const projectList = document.getElementById("projectList");
  const orderResult = document.getElementById("orderResult");
  const projects = [];

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const client = document.getElementById("clientName").value.trim();
    const type = document.getElementById("projectType").value.trim();
    const desc = document.getElementById("projectDesc").value.trim();
    const budget = document.getElementById("budget").value.trim();

    if (!client || !type || !desc || !budget) {
      alert("Lengkapi semua kolom!");
      return;
    }

    const newProj = { client, type, desc, budget };
    projects.push(newProj);

    orderResult.innerHTML = `
      <p><b>Proyek berhasil dikirim!</b><br>
      Nama: ${client}<br>
      Jenis: ${type}<br>
      Anggaran: Rp ${budget}</p>`;

    orderForm.reset();
    renderProjects();
  });

  function renderProjects() {
    projectList.innerHTML = "";
    if (projects.length === 0) {
      projectList.innerHTML = "<p>Belum ada proyek terdaftar.</p>";
      return;
    }
    projects.forEach((p, i) => {
      const div = document.createElement("div");
      div.className = "project-item scroll-anim";
      div.innerHTML = `
        <b>${p.type}</b> oleh <i>${p.client}</i><br>
        <small>Rp ${p.budget}</small>
        <p>${p.desc}</p>
        <button class='btn btn-outline' data-idx='${i}'>Tawarkan Jasa</button>`;
      projectList.appendChild(div);
    });

    // setelah render ulang, daftar proyek baru ikut di-observe
    observeAnimations();
  }

  // tombol tawarkan jasa
  projectList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const idx = e.target.dataset.idx;
      const pj = projects[idx];
      alert(`Anda menawarkan jasa untuk proyek "${pj.type}" oleh ${pj.client}. Klien akan diberi tahu.`);
    }
  });

  // === PEMBAYARAN ===
  const payForm = document.getElementById("paymentForm");
  const payResult = document.getElementById("paymentResult");

  payForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const client = document.getElementById("payClient").value.trim();
    const freelancer = document.getElementById("payFreelancer").value.trim();
    const amount = document.getElementById("payAmount").value.trim();

    if (!client || !freelancer || !amount) {
      alert("Lengkapi data pembayaran!");
      return;
    }

    payResult.innerHTML = `
      <p>💳 Pembayaran sebesar <b>Rp ${amount}</b> dari <b>${client}</b> untuk <b>${freelancer}</b> telah disimpan di sistem escrow.</p>
      <p>Uang akan diteruskan ke freelancer setelah pekerjaan disetujui.</p>`;

    payForm.reset();
  });

  // === ANIMASI SCROLL (fade-in saat muncul) ===
  function observeAnimations() {
    const animElements = document.querySelectorAll(".scroll-anim");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    animElements.forEach((el) => observer.observe(el));
  }

  // tambahkan class animasi ke section agar ikut fade-in
  document.querySelectorAll("section").forEach((sec) => sec.classList.add("scroll-anim"));
  observeAnimations();

  // === TOMBOL SCROLL KE ATAS ===
  const scrollBtn = document.createElement("button");
  scrollBtn.id = "scrollTopBtn";
  scrollBtn.innerHTML = "⬆️";
  document.body.appendChild(scrollBtn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) scrollBtn.classList.add("show");
    else scrollBtn.classList.remove("show");
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
