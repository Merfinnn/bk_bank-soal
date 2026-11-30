const mainArchiveUrl = "https://drive.google.com/drive/folders/1OzJDQa1wDu1bK8OlaoqdmnY17GO0Qzqu?usp=sharing";
const archiveUrlsByCourse = {
  "Bahasa Indonesia": "https://drive.google.com/drive/folders/1KhD-cNFi_ZmJWq8Ga7JNcAjN4H8GvKwN?usp=sharing",
  "Bahasa Inggris": "https://drive.google.com/drive/folders/15-jl5NyST_FNUSGYkGoFtWLWXkkFtXOQ",
  "Pancasila": "https://drive.google.com/drive/folders/1W_56WCyVGgocGAk9pHZ2ym6LRnWy6J3P",
  "Berpikir Komputasional": "https://drive.google.com/drive/folders/13X2XRxTWwi3GbXmg7xAHri9sXhnWDUDg",
  "Kalkulus Dasar": "https://drive.google.com/drive/folders/1jZo6NRdv5sCpG_baKDl0FVIhIxkCcBKi",
  "Kewirausahaan": "https://drive.google.com/drive/folders/1H_PBDgFgnmoZ8VdehsthdUbAQJ218axJ",
  "Logika Informatika": "https://drive.google.com/drive/folders/1jFPqFm-x-KHBS0HWypFK4TKNNzTHayYJ",
  "Algoritma dan Pemrograman": "https://drive.google.com/drive/folders/1ehUoyqyUTPHwfX7IXsKWce2w8kZxbWF2",
  "Agama": "https://drive.google.com/drive/folders/1vj2YiwfAPeAMmN4FjQG6qag5hC6Hr6ZF?usp=drive_link",
  "Kewarganegaraan": "https://drive.google.com/drive/folders/1dLJ8QaMZJfBi0n73tqTEKMVmn8UgRMmO?usp=drive_link",
  "Kalkulus Lanjut": "https://drive.google.com/drive/folders/1VN9oR2fiGfREJqMssxJwu7ncPoZ9eDEK?usp=drive_link",
  "Sistem Digital": "https://drive.google.com/drive/folders/1V-yfQctdw81YdVW5Fp0FlhAb8uQ_S8TM?usp=drive_link  ",
  "Matematika Diskrit": "https://drive.google.com/drive/folders/15_hoPHE6It-RMWR_4H-WTFIog12PL2J7?usp=drive_link",
  "Basis Data": "https://drive.google.com/drive/folders/1toX8BjFZGW3zqjNSV1iu-vB_qJ_rRImI?usp=drive_link",
  "Struktur Data": "https://drive.google.com/drive/folders/1BLzQkhlMtk0-Ce7XFMlFxDZPYzNvqe_V?usp=drive_link",
  "Literasi Inteligensi Artifisial": "https://drive.google.com/drive/folders/1TbLuMw732Vf1e5xd3dGRcnwqGogDySrJ?usp=drive_link",
  "Organisasi dan Arsitektur Komputer": "https://drive.google.com/drive/folders/1lc7edP5rTic_CuqWPvKUY2hf9s8CYWub?usp=drive_link",
  "Aljabar Linier dan Matriks": "https://drive.google.com/drive/folders/1dlZIutifyatxyBxcb1RFm-iEyoK-5WbS?usp=drive_link",
  "Rekayasa Perangkat Lunak": "https://drive.google.com/drive/folders/1JKFG507JttUfk7yotDpwY60MiifZzvfj?usp=drive_link",
  "Pemrograman Berorientasi Objek": "https://drive.google.com/drive/folders/1vvBdHVI3VHk6i-2K_PIuXQ6t20SoOk9e?usp=drive_link",
  "Pemrograman Sistem": "https://drive.google.com/drive/folders/1uTDmXEqCXQhhMBRGE-jDY9APaTad27iI?usp=drive_link",
  "Probabilitas dan Statistika": "https://drive.google.com/drive/folders/1OXJJ0DF8Kq1O__BL74dQJAP2S5UC6_DF?usp=drive_link",
  "Sistem Operasi": "https://drive.google.com/drive/folders/1B_Y8YgP07tFYE3j0nennGuZP6-9s8T1s?usp=drive_link",
  "Pendidikan Anti Korupsi": "https://drive.google.com/drive/folders/1ucDqY9Aq22OHv06TGPJo55RYMWsQ-Z7C?usp=drive_link",
  "Inteligensi Artifisial": "https://drive.google.com/drive/folders/1uMIS3C7tvSpPEJ7yJrrdNLJdNkzMpAl_?usp=drive_link",
  "Komputasi Paralel dan Terdistribusi": "https://drive.google.com/drive/folders/1qlmVX4rzz4K_tCRXF2snBPH7xsNEHFa7?usp=drive_link",
  "Interaksi Manusia-Komputer": "https://drive.google.com/drive/folders/11OooHJrMn4GbcOmU0Ej58he8tY077CH8?usp=drive_link",
  "Keamanan Informasi": "https://drive.google.com/drive/folders/1K8qYSXas4pJkVgj8Aii6PMrir47hILXW?usp=drive_link",
  "Komputasi Awan": "https://drive.google.com/drive/folders/1Fq5q0WcIsNObnh2pv2U_VzvBvx8o_A_2?usp=drive_link",
  "Teori Bahasa dan Otomata": "https://drive.google.com/drive/folders/1zyDMtM8ZmKA4Q1c5vMS2w0jycp8qCW3q?usp=drive_link",
  "Pengujian dan Implementasi Sistem": "https://drive.google.com/drive/folders/1a_5-0tszhmsyZHstxb1Gbc0AiA0VpjD9?usp=drive_link",
  "Kuliah Kerja Nyata (KKN)": "https://drive.google.com/drive/folders/1bhCRayeA3kve1QahRYvCTtU13MV3Pn4S?usp=drive_link",
  "Jaringan Komputer": "https://drive.google.com/drive/folders/1RjLxHvGJCZr_TWkoF_vN_oCpWH0q3X5T?usp=sharing",
  "Pemodelan dan Simulasi": "https://drive.google.com/drive/folders/1WyUHGLuQ3M3FQdegWv1JZRT7G2laG7pF?usp=sharing",
  "Strategi Algoritma": "https://drive.google.com/drive/folders/15pKQuf50IMcnZXYkwaPvjtiWgrXPXDGN?usp=sharing",
  "Sistem Informasi": "https://drive.google.com/drive/folders/1yiWpqxGlrXh8XhmdtBSCeqFI4uoWjvGd?usp=sharing",
  "Sains Data": "https://drive.google.com/drive/folders/12M7ewIR49Vf2iZRae_0HFSiTSUSVolZH?usp=sharing",
  "Pengembangan Aplikasi Berbasis Platform": "https://drive.google.com/drive/folders/1DBq72bKMH812h0IGTpdK22I3-QYPgGFe?usp=sharing",
  "Analisis Numerik": "https://drive.google.com/drive/folders/163w2cbgqBLRDJv11Uk8cKPuc_4efA7ZI?usp=sharing",
  "Etika Profesi": "https://drive.google.com/drive/folders/1DuHikQTvELh6JBRq4Ez3QG51nRP45xsI?usp=sharing",
  "Metodologi Penelitian": "https://drive.google.com/drive/folders/1ZF8M4yNGZAaaK4hwQU9xiEhvEhb6Hw8p?usp=sharing",
  "Internet of Things (IoT)": "https://drive.google.com/drive/folders/1-U45JAfYHDG-7gMul0YceqRlZdymERfQ?usp=sharing",
  "Grafika Komputer": "https://drive.google.com/drive/folders/1JgKleToQ8fE_rr0WDGmCWzfW99-CaxmA?usp=sharing",
  "Pembelajaran Mesin": "https://drive.google.com/drive/folders/1KO6hqheSZtrPmTYfowdrMOdZdg96L_lV?usp=sharing",
  "Manajemen Proyek Perangkat Lunak": "https://drive.google.com/drive/folders/1bXnkoBHfswh0l7UkPZOmBQaNCwUI-j12?usp=sharing",
  "Pemrosesan Bahasa Alami": "https://drive.google.com/drive/folders/1JBnb6hdy6_JOWeFXMFMz3kvmlQoXgEXN?usp=sharing",
  "Representasi Pengetahuan dan Penalaran": "https://drive.google.com/drive/folders/1uITFeCpvsz8UT8LaplLl8ufeYGNxE-nT?usp=sharing",
  "Rekayasa Data": "https://drive.google.com/drive/folders/1sYk_kHBna9VVdbgEDbOMSwWT6f_oodBk?usp=sharing",
  "Digital Forensics": "https://drive.google.com/drive/folders/1UVMoq_nJYidKGEXqw76K1I1YtYIoGlfL?usp=sharing",
  "Ethical Hacking": "https://drive.google.com/drive/folders/19oPgnTY3GQBSdnP0pNkl1eb8msPiAEyA?usp=sharing",
  "Software Defined Network (SDN)": "https://drive.google.com/drive/folders/1uhxmubvZQyi2VY8gQm4qwPqrSCvHHWH3?usp=sharing",
  "Sistem Multimedia": "https://drive.google.com/drive/folders/1FgJ3x1zOGk5I-T_7_AeQhmGCNiBMyS7F?usp=sharing",
  "Animasi Komputer": "https://drive.google.com/drive/folders/1kE3LhwAGsqQS7Mv0aNvwYIWuOKbdaXD3?usp=sharing",
  "Basis Data Multimedia": "https://drive.google.com/drive/folders/13RT7HqPyHMnZbH4_Xd6O-pkldPX7-K4e?usp=sharing"
};

const coursesBySemester = {
  1: [
    "Bahasa Indonesia", "Bahasa Inggris", "Pancasila", "Berpikir Komputasional",
    "Kalkulus Dasar", "Kewirausahaan", "Logika Informatika", "Algoritma dan Pemrograman"
  ],
  2: [
    "Agama", "Kewarganegaraan", "Kalkulus Lanjut", "Sistem Digital",
    "Matematika Diskrit", "Basis Data", "Struktur Data", "Literasi Inteligensi Artifisial"
  ],
  3: [
    "Organisasi dan Arsitektur Komputer", "Aljabar Linier dan Matriks",
    "Rekayasa Perangkat Lunak", "Pemrograman Berorientasi Objek",
    "Pemrograman Sistem", "Probabilitas dan Statistika", "Sistem Operasi"
  ],
  4: [
    "Pendidikan Anti Korupsi", "Jaringan Komputer", "Pemodelan dan Simulasi",
    "Strategi Algoritma", "Sistem Informasi", "Sains Data",
    "Pengembangan Aplikasi Berbasis Platform", "Analisis Numerik"
  ],
  5: [
    "Etika Profesi", "Inteligensi Artifisial", "Komputasi Paralel dan Terdistribusi",
    "Interaksi Manusia-Komputer", "Keamanan Informasi", "Komputasi Awan",
    "Teori Bahasa dan Otomata", "Pengujian dan Implementasi Sistem", "Kuliah Kerja Nyata (KKN)"
  ],
  6: [
    "Metodologi Penelitian", "Internet of Things (IoT)", "Grafika Komputer",
    "Pembelajaran Mesin", "Manajemen Proyek Perangkat Lunak", "Pemrosesan Bahasa Alami",
    "Representasi Pengetahuan dan Penalaran", "Rekayasa Data", "Digital Forensics",
    "Ethical Hacking", "Software Defined Network (SDN)", "Sistem Multimedia",
    "Animasi Komputer", "Basis Data Multimedia"
  ]
};

const tabs = [...document.querySelectorAll(".semester-tab")];
const coursePanel = document.querySelector("#course-panel");
const searchInput = document.querySelector("#course-search");
const emptyState = document.querySelector("#empty-state");
let activeSemester = "1";

document.querySelectorAll(".main-archive-link").forEach((link) => {
  link.href = mainArchiveUrl;
});

function renderCourses() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const semestersToSearch = query
    ? Object.entries(coursesBySemester)
    : [[activeSemester, coursesBySemester[activeSemester]]];
  const filteredCourses = semestersToSearch.flatMap(([semester, courses]) =>
    courses
      .filter((course) => course.toLocaleLowerCase("id").includes(query))
      .map((course) => ({ course, semester }))
  );

  coursePanel.replaceChildren(...filteredCourses.map(({ course, semester }, index) => {
    const row = document.createElement("article");
    row.className = "course-row";
    row.style.animationDelay = `${Math.min(index * 0.04, 0.35)}s`;

    const info = document.createElement("div");
    info.className = "course-info";
    
    const number = document.createElement("span");
    number.className = "course-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = String(index + 1).padStart(2, "0");

    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.className = "course-name";
    name.textContent = course;
    const type = document.createElement("p");
    type.className = "course-type";
    type.textContent = `Semester ${semester}`;
    details.append(name, type);
    info.append(number, details);

    const link = document.createElement("a");
    link.className = "folder-button";
    link.href = archiveUrlsByCourse[course];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Buka arsip ${course} di Google Drive`);
    link.innerHTML = 'BUKA ARSIP <span aria-hidden="true">↗</span>';
    row.append(info, link);
    return row;
  }));
  emptyState.hidden = filteredCourses.length > 0;
  coursePanel.hidden = filteredCourses.length === 0;
}

function selectSemester(tab) {
  activeSemester = tab.dataset.semester;
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  coursePanel.setAttribute("aria-labelledby", tab.id);
  renderCourses();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectSemester(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0
      : event.key === "End" ? tabs.length - 1
      : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    selectSemester(tabs[nextIndex]);
  });
});

searchInput.addEventListener("input", renderCourses);
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const menuLabel = menuToggle.querySelector(".sr-only");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuLabel.textContent = isExpanded ? "Buka navigasi" : "Tutup navigasi";
  mainNav.classList.toggle("is-open", !isExpanded);
});
mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuLabel.textContent = "Buka navigasi";
    mainNav.classList.remove("is-open");
  }
});

renderCourses();
const revealTargets = document.querySelectorAll(
  ".section-heading, .semester-tabs, .contribution-inner, .help-inner, .principle-card, .team-section, .academic-panel"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); 
      }
    });
  },
  {
    threshold: 0.12, 
    rootMargin: "0px 0px -30px 0px"
  }
);

revealTargets.forEach((el) => revealObserver.observe(el));
=
const heroSection = document.querySelector(".hero");
if (heroSection) {
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    heroSection.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    heroSection.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
}

const tabList = document.querySelector(".semester-tabs");
const tabIndicator = document.createElement("span");
tabIndicator.className = "tab-indicator";
tabIndicator.setAttribute("aria-hidden", "true");
tabList.prepend(tabIndicator);

function moveTabIndicator(activeTab) {
  if (!activeTab) return;
  tabIndicator.style.width = `${activeTab.offsetWidth}px`;
  tabIndicator.style.height = `${activeTab.offsetHeight}px`;
  tabIndicator.style.transform = `translate(${activeTab.offsetLeft}px, ${activeTab.offsetTop}px)`;
}

requestAnimationFrame(() => moveTabIndicator(document.querySelector(".semester-tab.is-active")));
window.addEventListener("resize", () => moveTabIndicator(document.querySelector(".semester-tab.is-active")));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => moveTabIndicator(tab));
  tab.addEventListener("keydown", () => {
    requestAnimationFrame(() => moveTabIndicator(document.querySelector(".semester-tab.is-active")));
  });
});

const searchBox = document.querySelector(".search-box");
const kbdBadge = searchBox.querySelector("kbd");
const clearBtn = document.createElement("button");
clearBtn.type = "button";
clearBtn.className = "search-clear";
clearBtn.setAttribute("aria-label", "Hapus pencarian");
clearBtn.textContent = "×";
clearBtn.hidden = true;
searchBox.insertBefore(clearBtn, kbdBadge);

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchInput.focus();
  renderCourses();
});

const originalRenderCourses = renderCourses;
renderCourses = function () {
  originalRenderCourses();
  const query = searchInput.value.trim();
  clearBtn.hidden = query.length === 0;
  if (kbdBadge) kbdBadge.hidden = query.length > 0;

  if (query) {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    document.querySelectorAll(".course-name").forEach((el) => {
      el.innerHTML = el.textContent.replace(regex, '<mark class="search-highlight">$1</mark>');
    });
  }
};

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.prepend(progressBar);

const floatingTopBtn = document.createElement("button");
floatingTopBtn.type = "button";
floatingTopBtn.className = "floating-top";
floatingTopBtn.setAttribute("aria-label", "Kembali ke atas");
floatingTopBtn.textContent = "↑";
document.body.append(floatingTopBtn);

floatingTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  floatingTopBtn.classList.toggle("is-shown", scrollTop > 420);
}, { passive: true });
