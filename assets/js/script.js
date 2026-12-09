const themeToggle = document.querySelector("#theme-toggle");
const languageToggle = document.querySelector("#language-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");
const navigationLinks = document.querySelectorAll(".nav-link");
const capabilityTabs = document.querySelectorAll(".capability-tab");
const capabilityPanels = document.querySelectorAll(".capability-panel");
const showcaseTabs = document.querySelectorAll(".showcase-tab");
const showcaseTabList = document.querySelector(".showcase-tabs");
const showcaseGrid = document.querySelector(".showcase-grid");
const showcaseFilterLinks = document.querySelectorAll("[data-showcase-filter]");
const showcaseItems = document.querySelectorAll(".showcase-item");
const showcaseEmptyState = document.querySelector("#showcase-empty");
const heroVisual = document.querySelector(".hero-visual");
const heroWorkbench = document.querySelector(".hero-workbench");
const workbenchTabs = [...document.querySelectorAll("[data-workbench-tab]")];
const workbenchPanels = [...document.querySelectorAll("[data-workbench-panel]")];
const workbenchIndex = document.querySelector(".workbench-index");
const workbenchRotationToggle = document.querySelector("[data-workbench-rotation]");
const workflowSteps = [...document.querySelectorAll("[data-workflow-step]")];
const workflowResult = document.querySelector("[data-workflow-result]");
const spotlightTargets = document.querySelectorAll(".project-card, .capability-panel");
const magneticControls = document.querySelectorAll("[data-magnetic]");
const showcaseFilterTimeouts = new WeakMap();
const showcaseFlipTimeouts = new WeakMap();
const showcaseAnimationVersions = new WeakMap();
const capabilityPanelTimeouts = new WeakMap();
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const contactEmailLink = document.querySelector("#contact-email-link");
const guestbookForm = document.querySelector("#guestbook-form");
const guestbookStatus = document.querySelector("#guestbook-status");
const guestbookAvatarInput = document.querySelector("#guestbook-avatar");
const guestbookAvatarPreview = document.querySelector("#guestbook-avatar-preview");
const guestbookAvatarPlaceholder = document.querySelector("#guestbook-avatar-placeholder");
const guestbookComments = document.querySelector("#guestbook-comments");
const experienceCards = document.querySelectorAll(".experience-card");
const lightbox = document.querySelector("#experience-lightbox");
const lightboxContent = document.querySelector(".lightbox-content");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");
const scrollProgressBar = document.querySelector("#scroll-progress-bar");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerMotionQuery = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);
const themeStorageKey = "andre-ilyas-theme";
const languageStorageKey = "andre-ilyas-language";
const themeMeta = document.querySelector('meta[name="theme-color"]');
const descriptionMeta = document.querySelector('meta[name="description"]');
const root = document.documentElement;

// Tabel ini menjaga satu markup tetap bisa ditampilkan dalam dua bahasa.
const localizedCopy = {
    id: {
        "Home": "Beranda",
        "About": "Tentang",
        "Portfolio": "Portofolio",
        "Contact": "Kontak",
        "SYSTEM WORKBENCH": "MEJA KERJA SISTEM",
        "AI Workflow": "Alur AI",
        "Web System": "Sistem Web",
        "Diagnostics": "Diagnostik",
        "AI & Software Engineering": "Rekayasa AI & Perangkat Lunak",
        "Web Development": "Pengembangan Web",
        "Software & Hardware Troubleshooting": "Pemecahan Masalah Software & Hardware",
        "Semantic HTML5": "HTML5 Semantik",
        "Native CSS3": "CSS3 Native",
        "Vanilla JavaScript": "JavaScript Murni",
        "Live project": "Proyek aktif",
        "Stack & showcase": "Teknologi & karya",
        "Tools for turning ideas into reality": "Perangkat untuk mewujudkan ide",
        "Projects": "Proyek",
        "Certificates": "Sertifikat",
        "Experience": "Pengalaman",
        "Tech Stack": "Teknologi",
        "Semantic structure": "Struktur semantik",
        "Responsive interface": "Antarmuka responsif",
        "Interactive experience": "Pengalaman interaktif",
        "Utility-first styling": "Gaya utility-first",
        "Component thinking": "Pola pikir komponen",
        "Backend foundation": "Dasar backend",
        "Automation & logic": "Otomasi & logika",
        "Version control": "Kontrol versi",
        "Code collaboration": "Kolaborasi kode",
        "Service integration": "Integrasi layanan",
        "Relational database": "Basis data relasional",
        "Application programming": "Pemrograman aplikasi",
        "Systems programming": "Pemrograman sistem",
        "Visual design": "Desain visual",
        "Live Demo": "Demo Langsung",
        "GitHub Repository": "Repositori GitHub",
        "Pratinjau gambar Experience": "Pratinjau gambar Pengalaman",
        "Experience 01": "Pengalaman 01",
        "Experience 02": "Pengalaman 02",
        "Experience 03": "Pengalaman 03"
    },
    en: {
        "Lewati ke konten": "Skip to content",
        "Beralih ke bahasa Inggris": "Switch language to English",
        "Beralih ke bahasa Indonesia": "Switch language to Indonesian",
        "Ganti bahasa": "Change language",
        "Ganti tema": "Change theme",
        "Andre Ilyas, beranda": "Andre Ilyas, home",
        "Navigasi utama": "Main navigation",
        "Workbench interaktif untuk AI, sistem web, dan diagnostik": "Interactive workbench for AI, web systems, and diagnostics",
        "Tahapan alur AI": "AI workflow steps",
        "Urutan diagnostik": "Diagnostic sequence",
        "Filter showcase": "Showcase filters",
        "Aktifkan tema terang": "Enable light theme",
        "Aktifkan tema gelap": "Enable dark theme",
        "Beralih ke tema terang": "Switch to light theme",
        "Beralih ke tema gelap": "Switch to dark theme",
        "Buka navigasi": "Open navigation",
        "Tutup navigasi": "Close navigation",
        "Andre Ilyas / Rekayasa software & troubleshooting": "Andre Ilyas / Software engineering & troubleshooting",
        "Rekayasa software & troubleshooting": "Software engineering & troubleshooting",
        "Rekayasa web,": "Web,",
        "software, dan AI.": "software, and AI engineering.",
        "Saya menekuni pengembangan web dan perangkat lunak dengan tujuan berkarier di bidang AI Engineering. Saya juga menelusuri masalah software maupun hardware untuk menemukan penyebab dan langkah perbaikannya.": "I build web and software projects while working toward a career in AI engineering. I also investigate software and hardware issues to identify their causes and determine practical fixes.",
        "Lihat karya": "View my work",
        "Tentang saya": "About me",
        "Profil sosial Andre Ilyas": "Andre Ilyas's social profiles",
        "Contoh alur kerja, bukan proses live": "Workflow example, not a live process",
        "Pilih bidang kerja": "Choose a work area",
        "ALUR AI": "AI WORKFLOW",
        "Data masuk, hasil terstruktur": "Structured output from incoming data",
        "Simulasi": "Simulation",
        "Input data": "Data input",
        "Teks dari formulir contoh": "Text from a sample form",
        "Menunggu": "Waiting",
        "Pemrosesan & validasi": "Processing & validation",
        "Pemeriksaan format dan field": "Format and field checks",
        "Output terstruktur": "Structured output",
        "Field disusun untuk respons": "Fields prepared for a response",
        "Contoh keluaran": "Sample output",
        "Menunggu simulasi": "Waiting for simulation",
        "Selesai": "Complete",
        "Contoh output siap": "Example output ready",
        "Berjalan": "In progress",
        "ARSITEKTUR WEB": "WEB ARCHITECTURE",
        "Lapisan yang mudah ditelusuri": "Layers that are easy to trace",
        "Tanpa library": "No libraries",
        "Struktur": "Structure",
        "Tampilan": "Presentation",
        "Interaksi": "Interaction",
        "Skor performa": "Performance score",
        "Belum diukur": "Not measured",
        "Skor aksesibilitas": "Accessibility score",
        "DIAGNOSTIK SISTEM": "SYSTEM DIAGNOSTICS",
        "Telusuri sebab sebelum memperbaiki": "Find the cause before fixing it",
        "Software & hardware": "Software & hardware",
        "Deteksi gejala": "Identify symptoms",
        "Catat masalah dan kondisi sistem": "Record the issue and system condition",
        "Analisis akar masalah": "Root-cause analysis",
        "Periksa software, konfigurasi, dan komponen": "Inspect software, configuration, and components",
        "Perbaikan & verifikasi sistem": "Fix & verify the system",
        "Uji kembali fungsi setelah perbaikan": "Retest functionality after the fix",
        "Metode kerja, bukan klaim hasil terukur": "Working method, not a claim of measured results",
        "Rotasi otomatis: nonaktif": "Auto-rotation: off",
        "Rotasi otomatis: aktif": "Auto-rotation: on",
        "Rotasi otomatis: jeda": "Auto-rotation: paused",
        "Jeda perpindahan tab otomatis": "Pause automatic tab switching",
        "Lanjutkan perpindahan tab otomatis": "Resume automatic tab switching",
        "Rotasi otomatis dinonaktifkan oleh preferensi gerak": "Auto-rotation is disabled by your motion preference",
        "Bidang yang saya tekuni": "Areas I work in",
        "Rekayasa dan pemecahan masalah": "Engineering and problem-solving",
        "Pilih bidang untuk melihat hal yang saya pelajari dan cara saya mendekati pekerjaan teknis.": "Choose an area to see what I am learning and how I approach technical work.",
        "Bidang keahlian": "Areas of expertise",
        "AI & perangkat lunak": "AI & software",
        "Menghubungkan model dengan kebutuhan nyata.": "Connecting models to real-world needs.",
        "Saya menyiapkan diri untuk berkarier di bidang AI Engineering dengan mempelajari cara mengintegrasikan model dan menyusun alur kerja yang jelas.": "I am working toward a career in AI engineering by learning to integrate models and build clear workflows.",
        "Fokus belajar dan praktik": "Learning and practice focus",
        "Integrasi model ke dalam aplikasi": "Integrating models into applications",
        "Otomasi alur kerja dan logika program": "Workflow automation and programming logic",
        "Struktur kode yang mudah dipahami": "Clear, easy-to-follow code",
        "Pengembangan web": "Web development",
        "Menyusun antarmuka yang mudah digunakan.": "Building interfaces that are easy to use.",
        "Saya membuat halaman web dengan struktur yang jelas, tampilan yang menyesuaikan layar, dan interaksi yang bekerja sesuai tujuan.": "I build web pages with clear structure, responsive layouts, and interactions designed around their purpose.",
        "HTML semantik untuk struktur halaman": "Semantic HTML for page structure",
        "CSS responsif untuk beragam ukuran layar": "Responsive CSS for different screen sizes",
        "JavaScript untuk interaksi antarmuka": "JavaScript for interface interactions",
        "Diagnosis dan perbaikan": "Diagnostics and repair",
        "Memeriksa penyebab sebelum memilih perbaikan.": "Finding the cause before choosing a fix.",
        "Saat menghadapi kendala, saya mulai dari gejala dan kondisi perangkat, lalu menelusuri penyebabnya sebelum menentukan langkah penanganan.": "When something goes wrong, I start with the symptoms and device conditions, trace the cause, and then choose a fix.",
        "Diagnosis masalah software dan sistem operasi": "Diagnosing software and operating-system issues",
        "Pemeriksaan komponen perangkat keras": "Inspecting hardware components",
        "Pengujian ulang setelah perbaikan": "Retesting after a repair",
        "Tentang saya": "About me",
        "Saya": "I",
        "Saya mengembangkan web dan perangkat lunak, serta menyiapkan diri untuk berkarier di bidang AI Engineering. Saya juga menelusuri masalah software dan hardware untuk memahami penyebabnya sebelum mencari perbaikan.": "I build web and software projects while preparing for a career in AI engineering. I also investigate software and hardware issues to understand their causes before finding a fix.",
        "Hubungi saya": "Contact me",
        "Foto Andre Ilyas": "Photo of Andre Ilyas",
        "Terbuka untuk kolaborasi": "Open to collaboration",
        "Cara saya bekerja": "How I work",
        "Saya mulai dengan memahami kebutuhan atau gejala, lalu memeriksa kemungkinan penyebab sebelum memilih langkah perbaikan. Cara ini saya terapkan saat mengembangkan web maupun menangani kendala perangkat.": "I start by understanding the need or symptoms, then check possible causes before choosing a fix. I apply this approach to both web development and device troubleshooting.",
        "Lihat proyek": "View projects",
        "Pendidikan": "Education",
        "Riwayat pendidikan": "Education",
        "Pendidikan menengah": "Secondary education",
        "Pendidikan tinggi": "Higher education",
        "Kontak": "Contact",
        "Pengalaman": "Experience",
        "Proyek web, kolaborasi tim, dan troubleshooting yang pernah saya kerjakan ditampilkan di bagian pengalaman portofolio.": "My web projects, team collaborations, and troubleshooting work are featured in the portfolio's experience section.",
        "Lihat pengalaman": "View experience",
        "Teknologi, proyek, dan pencapaian yang sedang saya kembangkan dalam perjalanan belajar dan membangun solusi digital.": "Technologies, projects, and achievements from my ongoing journey of learning and building digital solutions.",
        "Teknologi proyek": "Project technologies",
        "Pratinjau website edukasi demam berdarah": "Preview of the dengue education website",
        "Web Kesehatan: Demam Berdarah": "Health Website: Dengue Fever",
        "Kesehatan": "Health",
        "DBD": "Dengue",
        "Website edukasi responsif tentang gejala, penyebab, dampak, dan pencegahan demam berdarah, lengkap dengan form sosialisasi.": "A responsive educational website about dengue symptoms, causes, impacts, and prevention, with a community outreach form.",
        "Lihat studi kasus": "View case study",
        "Masalah": "Challenge",
        "Informasi tentang gejala, penyebab, dampak, dan pencegahan demam berdarah perlu disajikan dalam satu situs.": "Information about dengue symptoms, causes, impacts, and prevention needed to be brought together in one website.",
        "Langkah solusi": "Approach",
        "Menyusun materi edukasi pada website responsif dan menambahkan form sosialisasi.": "Organized educational content in a responsive website and added a community outreach form.",
        "Hasil": "Outcome",
        "Website edukasi demam berdarah dengan informasi terstruktur dan form sosialisasi.": "A dengue education website with structured information and a community outreach form.",
        "Belum ada sertifikat yang ditampilkan.": "No certificates to display yet.",
        "Buka gambar Web Project Collaboration": "Open Web Project Collaboration image",
        "Presentasi proyek web bersama tim": "Presenting a web project with the team",
        "Berlatih membangun dan mempresentasikan solusi web melalui kolaborasi tim dan proses pengembangan yang terarah.": "Practiced building and presenting web solutions through team collaboration and a structured development process.",
        "Kolaborasi & pengembangan web": "Collaboration & web development",
        "Buka gambar Network Troubleshooting": "Open Network Troubleshooting image",
        "Praktik crimping kabel jaringan bersama tim": "Practicing network cable crimping with the team",
        "Mempraktikkan pemasangan dan penanganan kabel jaringan untuk memahami kebutuhan teknis secara langsung.": "Practiced installing and handling network cables to gain hands-on experience with technical requirements.",
        "Praktik & troubleshooting": "Hands-on practice & troubleshooting",
        "Buka gambar Arduino Project": "Open Arduino Project image",
        "Kolaborasi proyek perangkat Arduino": "Collaborating on an Arduino project",
        "Mengeksplorasi perangkat dan rangkaian Arduino bersama tim untuk menghubungkan ide dengan prototipe nyata.": "Explored Arduino devices and circuits with a team, turning ideas into working prototypes.",
        "Eksperimen & prototyping": "Experimentation & prototyping",
        "Belum ada item pada kategori ini.": "No items in this category yet.",
        "Pratinjau gambar Experience": "Experience image preview",
        "Tutup gambar": "Close image",
        "Ada proyek yang ingin dibahas?": "Have a project to discuss?",
        "Saya terbuka untuk berdiskusi tentang pengembangan web dan software, AI, atau troubleshooting sistem. Ceritakan kebutuhan Anda melalui formulir atau hubungi saya lewat profil berikut.": "I am open to discussing web and software development, AI, or system troubleshooting. Share your needs through the form or reach out through one of these profiles.",
        "Nama": "Name",
        "Nama Anda": "Your name",
        "Pesan": "Message",
        "Ceritakan ide atau kebutuhan Anda...": "Tell me about your idea or requirements...",
        "Kirim Pesan": "Send Message",
        "Profil dan kontak": "Profiles and contact",
        "Terhubung lewat kanal berikut": "Connect through these channels",
        "Profil profesional": "Professional profile",
        "Aktivitas dan keseharian": "Updates and everyday life",
        "Repositori dan proyek": "Repositories and projects",
        "Buku tamu": "Guestbook",
        "Tinggalkan pesan": "Leave a message",
        "Tersimpan di browser ini": "Saved in this browser",
        "Pilih foto profil": "Choose a profile photo",
        "Tulis nama Anda": "Enter your name",
        "Tinggalkan pesan positif...": "Leave a kind message...",
        "Tambahkan pesan": "Add message",
        "Komentar publik": "Public comments",
        "Portofolio karya Andre Ilyas": "Andre Ilyas's portfolio",
        "Kembali ke atas": "Back to top",
        "Selamat datang di ruang kecil ini. Tinggalkan pesan dan mari saling terhubung.": "Welcome to this little corner. Leave a message and let's connect.",
        "Lengkapi nama, email, dan pesan sebelum mengirim.": "Please complete your name, email, and message before sending.",
        "Gunakan JPG, PNG, atau WebP dengan ukuran maksimal 2 MB.": "Use a JPG, PNG, or WebP image no larger than 2 MB.",
        "Foto profil tidak dapat dibaca.": "The profile photo could not be read.",
        "Nama dan pesan wajib diisi.": "Name and message are required.",
        "Pesan berhasil ditambahkan ke guestbook.": "Your message has been added to the guestbook."
    }
};

const localeTextNodeSources = new WeakMap();
const localeAttributeSources = new WeakMap();
let currentLanguage = "id";

const normalizeCopy = (value) => value.trim().replace(/\s+/g, " ");
const localizeCopy = (source) =>
    localizedCopy[currentLanguage][normalizeCopy(source)] || source;

const setLocalizedText = (element, sourceId, sourceEn) => {
    const englishText =
        sourceEn || localizedCopy.en[normalizeCopy(sourceId)] || sourceId;
    element.dataset.localeId = sourceId;
    element.dataset.localeEn = englishText;
    element.textContent = currentLanguage === "en" ? englishText : sourceId;
};

const setLocalizedAttribute = (element, name, sourceId, sourceEn) => {
    let sources = localeAttributeSources.get(element);
    if (!sources) {
        sources = new Map();
        localeAttributeSources.set(element, sources);
    }

    const englishText =
        sourceEn || localizedCopy.en[normalizeCopy(sourceId)] || sourceId;
    sources.set(name, { id: sourceId, en: englishText });
    element.setAttribute(name, currentLanguage === "en" ? englishText : sourceId);
};

const getLocalizedAttributeSource = (element, name) =>
    localeAttributeSources.get(element)?.get(name);

// Sumber teks disimpan sekali agar perpindahan bahasa tidak menerjemahkan hasil terjemahan.
const setLanguage = (language, persist = false) => {
    currentLanguage = language === "en" ? "en" : "id";
    root.lang = currentLanguage;

    const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (textWalker.nextNode()) {
        const textNode = textWalker.currentNode;
        if (
            textNode.parentElement.closest(".guestbook-comments, [data-locale-id]")
        ) {
            continue;
        }

        if (!localeTextNodeSources.has(textNode)) {
            localeTextNodeSources.set(textNode, textNode.nodeValue);
        }

        const source = localeTextNodeSources.get(textNode);
        const leadingWhitespace = source.match(/^\s*/)[0];
        const trailingWhitespace = source.match(/\s*$/)[0];
        const content = source.slice(
            leadingWhitespace.length,
            source.length - trailingWhitespace.length
        );
        textNode.nodeValue =
            `${leadingWhitespace}${localizeCopy(content)}${trailingWhitespace}`;
    }

    document.querySelectorAll("[data-locale-id]").forEach((element) => {
        element.textContent =
            currentLanguage === "en"
                ? element.dataset.localeEn
                : element.dataset.localeId;
    });

    document.body.querySelectorAll("*").forEach((element) => {
        ["aria-label", "title", "placeholder", "alt"].forEach((name) => {
            let sources = localeAttributeSources.get(element);
            let source = sources?.get(name);
            if (!source) {
                const currentValue = element.getAttribute(name);
                if (currentValue === null) {
                    return;
                }

                setLocalizedAttribute(element, name, currentValue);
                return;
            }

            element.setAttribute(
                name,
                currentLanguage === "en" ? source.en : source.id
            );
        });
    });

    document.title =
        currentLanguage === "en"
            ? "Andre Ilyas | Portfolio"
            : "Andre Ilyas | Portofolio";
    descriptionMeta?.setAttribute(
        "content",
        currentLanguage === "en"
            ? "Andre Ilyas's portfolio: web and software development, troubleshooting, and IT support."
            : "Portofolio Andre Ilyas: pengembangan web dan software, troubleshooting, serta IT support."
    );
    languageToggle.textContent = currentLanguage.toUpperCase();
    languageToggle.setAttribute("aria-pressed", String(currentLanguage === "en"));
    setLocalizedAttribute(
        languageToggle,
        "aria-label",
        currentLanguage === "id"
            ? "Beralih ke bahasa Inggris"
            : "Beralih ke bahasa Indonesia"
    );
    setLocalizedAttribute(languageToggle, "title", "Ganti bahasa");

    if (persist) {
        try {
            window.localStorage.setItem(languageStorageKey, currentLanguage);
        } catch (error) {
            console.warn("Preferensi bahasa tidak dapat disimpan:", error);
        }
    }
};

let initialLanguage = "id";
try {
    const savedLanguage = window.localStorage.getItem(languageStorageKey);
    if (savedLanguage === "id" || savedLanguage === "en") {
        initialLanguage = savedLanguage;
    }
} catch (error) {
    console.warn("Preferensi bahasa tidak dapat dibaca:", error);
}
setLanguage(initialLanguage);

// Pesan guestbook hanya tersimpan di browser ini, bukan dikirim ke server.
const guestbookStorageKey = "andre-ilyas-guestbook";
const defaultGuestbookComments = [
    {
        name: "Andre",
        message: "Selamat datang di ruang kecil ini. Tinggalkan pesan dan mari saling terhubung.",
        avatar: "",
        createdAt: "2026-10-20T00:00:00.000Z"
    },
];

let scrollProgressFrame = 0;
let showcaseFilterGeneration = 0;
let activeWorkbenchIndex = -1;
let workbenchRotationEnabled = !reducedMotionQuery.matches;
let workbenchRotationTimeout = 0;
let workbenchPanelAnimationTimeout = 0;
let workflowSimulationVersion = 0;
const workflowSimulationTimeouts = [];

const updateScrollProgress = () => {
    const scrollableHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

    scrollProgressBar?.style.setProperty(
        "--scroll-progress",
        `${Math.min(1, Math.max(0, progress))}`
    );
};

const updateHeroParallax = () => {
    const parallaxOffset = finePointerMotionQuery.matches
        ? Math.min(20, Math.max(0, window.scrollY * 0.045))
        : 0;

    heroVisual?.style.setProperty("--hero-parallax-y", `${parallaxOffset}px`);
};

window.addEventListener(
    "scroll",
    () => {
        if (scrollProgressFrame) {
            return;
        }

        scrollProgressFrame = window.requestAnimationFrame(() => {
            updateScrollProgress();
            updateHeroParallax();
            scrollProgressFrame = 0;
        });
    },
    { passive: true }
);
window.addEventListener(
    "resize",
    () => {
        updateScrollProgress();
        updateHeroParallax();
    },
    { passive: true }
);
updateScrollProgress();
updateHeroParallax();

if (!reducedMotionQuery.matches) {
    document.body.classList.add("hero-entrance-ready");
}

if (!reducedMotionQuery.matches && "IntersectionObserver" in window) {
    document.body.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            rootMargin: "0px 0px -6% 0px",
            threshold: 0.12
        }
    );
    const revealTargets = document.querySelectorAll(
        ".section-heading, .capability-matrix, .about-intro, .about-portrait, .about-bio, " +
        ".credential-card, .tech-card, .project-card, .achievement-card, " +
        ".experience-card, .contact-form, .social-links-card, .guestbook-panel"
    );

    const revealStaggerCounts = new Map();

    revealTargets.forEach((element) => {
        const group = element.closest("[data-nav-section]") || document.body;
        const staggerIndex = revealStaggerCounts.get(group) || 0;

        revealStaggerCounts.set(group, staggerIndex + 1);
        element.classList.add("reveal-on-scroll");
        element.style.setProperty("--reveal-delay", `${staggerIndex * 70}ms`);
        revealObserver.observe(element);
    });
}

const spotlightFrames = new WeakMap();
const spotlightPositions = new WeakMap();

spotlightTargets.forEach((target) => {
    target.addEventListener("pointermove", (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = target.getBoundingClientRect();
        const position = {
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top
        };
        const pendingFrame = spotlightFrames.get(target);

        target.classList.add("has-pointer");
        spotlightPositions.set(target, position);
        if (pendingFrame) {
            return;
        }
        spotlightFrames.set(target, window.requestAnimationFrame(() => {
            const latestPosition = spotlightPositions.get(target);
            if (latestPosition) {
                target.style.setProperty("--spotlight-x", `${latestPosition.x}px`);
                target.style.setProperty("--spotlight-y", `${latestPosition.y}px`);
            }
            spotlightFrames.delete(target);
        }));
    });

    target.addEventListener("pointerleave", () => target.classList.remove("has-pointer"));
});

const magneticStates = [];
let resetHeroTilt = () => {};

magneticControls.forEach((control) => {
    const content = control.querySelector(".magnetic-content");
    const state = {
        control,
        content,
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
        frame: 0
    };

    magneticStates.push(state);

    const animateMagnet = () => {
        state.currentX += (state.targetX - state.currentX) * 0.22;
        state.currentY += (state.targetY - state.currentY) * 0.22;
        control.style.setProperty("--magnetic-x", `${state.currentX.toFixed(2)}px`);
        control.style.setProperty("--magnetic-y", `${state.currentY.toFixed(2)}px`);
        content?.style.setProperty("--magnetic-inner-x", `${(state.currentX * 0.55).toFixed(2)}px`);
        content?.style.setProperty("--magnetic-inner-y", `${(state.currentY * 0.55).toFixed(2)}px`);

        if (
            Math.abs(state.targetX - state.currentX) > 0.05 ||
            Math.abs(state.targetY - state.currentY) > 0.05
        ) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        } else {
            state.currentX = state.targetX;
            state.currentY = state.targetY;
            state.frame = 0;
        }
    };

    const moveMagnet = (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = control.getBoundingClientRect();
        state.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 3.2;
        state.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 3.2;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        }
    };

    const resetMagnet = () => {
        state.targetX = 0;
        state.targetY = 0;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(animateMagnet);
        }
    };

    control.addEventListener("pointermove", moveMagnet);
    control.addEventListener("pointerleave", resetMagnet);
});

const resetPointerMotion = () => {
    if (finePointerMotionQuery.matches) {
        return;
    }

    magneticStates.forEach((state) => {
        state.targetX = 0;
        state.targetY = 0;
        if (!state.frame) {
            state.frame = window.requestAnimationFrame(() => {
                state.currentX = 0;
                state.currentY = 0;
                state.control.style.setProperty("--magnetic-x", "0px");
                state.control.style.setProperty("--magnetic-y", "0px");
                state.content?.style.setProperty("--magnetic-inner-x", "0px");
                state.content?.style.setProperty("--magnetic-inner-y", "0px");
                state.frame = 0;
            });
        }
    });
    resetHeroTilt();
    heroVisual?.style.setProperty("--hero-parallax-y", "0px");
    heroWorkbench?.classList.remove("has-pointer");
    spotlightTargets.forEach((target) => target.classList.remove("has-pointer"));
};

finePointerMotionQuery.addEventListener("change", resetPointerMotion);

if (heroWorkbench) {
    const tilt = {
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0,
        pointerX: 0,
        pointerY: 0,
        frame: 0
    };

    const animateTilt = () => {
        tilt.x += (tilt.targetX - tilt.x) * 0.16;
        tilt.y += (tilt.targetY - tilt.y) * 0.16;
        heroWorkbench.style.setProperty("--tilt-x", `${tilt.x.toFixed(2)}deg`);
        heroWorkbench.style.setProperty("--tilt-y", `${tilt.y.toFixed(2)}deg`);
        heroWorkbench.style.setProperty("--spotlight-x", `${tilt.pointerX}px`);
        heroWorkbench.style.setProperty("--spotlight-y", `${tilt.pointerY}px`);

        if (
            Math.abs(tilt.targetX - tilt.x) > 0.03 ||
            Math.abs(tilt.targetY - tilt.y) > 0.03
        ) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        } else {
            tilt.x = tilt.targetX;
            tilt.y = tilt.targetY;
            tilt.frame = 0;
        }
    };

    resetHeroTilt = () => {
        tilt.targetX = 0;
        tilt.targetY = 0;
        if (!tilt.frame) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        }
    };

    heroWorkbench.addEventListener("pointermove", (event) => {
        if (!finePointerMotionQuery.matches) {
            return;
        }

        const bounds = heroWorkbench.getBoundingClientRect();
        const horizontal = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        const vertical = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

        tilt.pointerX = event.clientX - bounds.left;
        tilt.pointerY = event.clientY - bounds.top;
        tilt.targetX = vertical * -3;
        tilt.targetY = horizontal * 3;
        heroWorkbench.classList.add("has-pointer");
        if (!tilt.frame) {
            tilt.frame = window.requestAnimationFrame(animateTilt);
        }
    });

    heroWorkbench.addEventListener("pointerleave", () => {
        heroWorkbench.classList.remove("has-pointer");
        resetHeroTilt();
    });
}

const clearWorkflowSimulation = () => {
    workflowSimulationVersion += 1;
    workflowSimulationTimeouts.forEach((timeout) => window.clearTimeout(timeout));
    workflowSimulationTimeouts.length = 0;
    workflowResult?.setAttribute("aria-live", "off");

    workflowSteps.forEach((step) => {
        step.classList.remove("is-current", "is-complete");
        setLocalizedText(step.querySelector("[data-workflow-status]"), "Menunggu");
    });
    if (workflowResult) {
        setLocalizedText(workflowResult, "Menunggu simulasi");
    }
};

const runWorkflowSimulation = (announce = false) => {
    clearWorkflowSimulation();
    workflowResult?.setAttribute("aria-live", announce ? "polite" : "off");
    const simulationVersion = workflowSimulationVersion;

    const advanceWorkflow = (stepIndex) => {
        if (simulationVersion !== workflowSimulationVersion) {
            return;
        }

        if (stepIndex > 0) {
            const completedStep = workflowSteps[stepIndex - 1];
            completedStep.classList.remove("is-current");
            completedStep.classList.add("is-complete");
            setLocalizedText(
                completedStep.querySelector("[data-workflow-status]"),
                "Selesai"
            );
        }

        const currentStep = workflowSteps[stepIndex];
        if (!currentStep) {
            if (workflowResult) {
                setLocalizedText(workflowResult, "Contoh output siap");
            }
            return;
        }

        currentStep.classList.add("is-current");
        setLocalizedText(
            currentStep.querySelector("[data-workflow-status]"),
            "Berjalan"
        );
        workflowSimulationTimeouts.push(
            window.setTimeout(() => advanceWorkflow(stepIndex + 1), 420)
        );
    };

    advanceWorkflow(0);
};

const clearWorkbenchRotation = () => {
    window.clearTimeout(workbenchRotationTimeout);
    workbenchRotationTimeout = 0;
};

const updateWorkbenchRotationControl = () => {
    if (!workbenchRotationToggle) {
        return;
    }

    const reducedMotion = reducedMotionQuery.matches;
    workbenchRotationToggle.disabled = reducedMotion;
    workbenchRotationToggle.setAttribute(
        "aria-pressed",
        String(workbenchRotationEnabled && !reducedMotion)
    );

    if (reducedMotion) {
        setLocalizedText(workbenchRotationToggle, "Rotasi otomatis: nonaktif");
        setLocalizedAttribute(
            workbenchRotationToggle,
            "aria-label",
            "Rotasi otomatis dinonaktifkan oleh preferensi gerak"
        );
        return;
    }

    const state = workbenchRotationEnabled ? "aktif" : "jeda";
    setLocalizedText(
        workbenchRotationToggle,
        `Rotasi otomatis: ${state}`,
        `Auto-rotation: ${workbenchRotationEnabled ? "on" : "paused"}`
    );
    setLocalizedAttribute(
        workbenchRotationToggle,
        "aria-label",
        workbenchRotationEnabled
            ? "Jeda perpindahan tab otomatis"
            : "Lanjutkan perpindahan tab otomatis"
    );
};

// Rotasi berhenti saat kartu digunakan, tab browser disembunyikan, atau reduced motion aktif.
const scheduleWorkbenchRotation = () => {
    clearWorkbenchRotation();
    updateWorkbenchRotationControl();

    if (
        !heroWorkbench ||
        !workbenchRotationEnabled ||
        reducedMotionQuery.matches ||
        document.hidden ||
        heroWorkbench.matches(":hover") ||
        heroWorkbench.contains(document.activeElement)
    ) {
        return;
    }

    workbenchRotationTimeout = window.setTimeout(() => {
        activateWorkbenchTab((activeWorkbenchIndex + 1) % workbenchTabs.length, false);
    }, 5000);
};

const activateWorkbenchTab = (nextIndex, manual = true) => {
    if (manual) {
        workbenchRotationEnabled = false;
        clearWorkbenchRotation();
        updateWorkbenchRotationControl();
    }

    if (
        nextIndex < 0 ||
        nextIndex >= workbenchTabs.length ||
        nextIndex >= workbenchPanels.length
    ) {
        return;
    }

    if (activeWorkbenchIndex === nextIndex) {
        if (!manual) {
            scheduleWorkbenchRotation();
        }
        return;
    }

    const previousIndex = activeWorkbenchIndex;
    activeWorkbenchIndex = nextIndex;
    workbenchTabs.forEach((tab, index) => {
        const isActive = index === nextIndex;
        tab.setAttribute("aria-selected", String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
    });
    workbenchPanels.forEach((panel, index) => {
        panel.hidden = index !== nextIndex;
        panel.classList.remove("is-entering", "is-visible");
    });

    const activePanel = workbenchPanels[nextIndex];
    heroWorkbench.style.setProperty("--active-workbench-tab", String(nextIndex));
    activePanel.style.setProperty(
        "--panel-enter-x",
        nextIndex >= previousIndex ? "1.2rem" : "-1.2rem"
    );
    activePanel.classList.add("is-entering");
    workbenchIndex.textContent = `${String(nextIndex + 1).padStart(2, "0")} / 03`;

    window.clearTimeout(workbenchPanelAnimationTimeout);
    window.requestAnimationFrame(() => {
        if (activeWorkbenchIndex === nextIndex) {
            activePanel.classList.add("is-visible");
        }
    });
    workbenchPanelAnimationTimeout = window.setTimeout(() => {
        activePanel.classList.remove("is-entering", "is-visible");
    }, 400);

    if (nextIndex === 0) {
        runWorkflowSimulation(manual);
    } else {
        clearWorkflowSimulation();
    }

    if (!manual) {
        scheduleWorkbenchRotation();
    }
};

workbenchTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateWorkbenchTab(index));
    tab.addEventListener("keydown", (event) => {
        const keyTargets = {
            ArrowRight: (index + 1) % workbenchTabs.length,
            ArrowLeft: (index - 1 + workbenchTabs.length) % workbenchTabs.length,
            Home: 0,
            End: workbenchTabs.length - 1
        };
        const nextIndex = keyTargets[event.key];

        if (nextIndex === undefined) {
            return;
        }

        event.preventDefault();
        workbenchTabs[nextIndex].focus();
        activateWorkbenchTab(nextIndex);
    });
});

workbenchRotationToggle?.addEventListener("click", () => {
    workbenchRotationEnabled = !workbenchRotationEnabled;
    if (workbenchRotationEnabled) {
        scheduleWorkbenchRotation();
    } else {
        clearWorkbenchRotation();
        updateWorkbenchRotationControl();
    }
});

heroWorkbench?.addEventListener("pointerenter", clearWorkbenchRotation);
heroWorkbench?.addEventListener("pointerleave", scheduleWorkbenchRotation);
heroWorkbench?.addEventListener("focusin", clearWorkbenchRotation);
heroWorkbench?.addEventListener("focusout", (event) => {
    if (!heroWorkbench.contains(event.relatedTarget)) {
        scheduleWorkbenchRotation();
    }
});
document.addEventListener("visibilitychange", scheduleWorkbenchRotation);
reducedMotionQuery.addEventListener("change", scheduleWorkbenchRotation);

if (workbenchTabs.length > 0) {
    activateWorkbenchTab(0, false);
    scheduleWorkbenchRotation();
}

const setTheme = (theme, persist = false) => {
    const activeTheme = theme === "light" ? "light" : "dark";
    const isLightTheme = activeTheme === "light";

    root.dataset.theme = activeTheme;
    setLocalizedAttribute(
        themeToggle,
        "aria-label",
        `Aktifkan tema ${isLightTheme ? "gelap" : "terang"}`
    );
    setLocalizedAttribute(
        themeToggle,
        "title",
        `Beralih ke tema ${isLightTheme ? "gelap" : "terang"}`
    );
    themeToggle?.setAttribute("aria-pressed", String(isLightTheme));
    themeMeta?.setAttribute("content", isLightTheme ? "#FAF8F5" : "#111214");

    if (persist) {
        try {
            window.localStorage.setItem(themeStorageKey, activeTheme);
        } catch (error) {
            console.warn("Preferensi tema tidak dapat disimpan:", error);
        }
    }
};

let initialTheme = root.dataset.theme === "light" ? "light" : "dark";

try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    if (savedTheme === "dark" || savedTheme === "light") {
        initialTheme = savedTheme;
    }
} catch (error) {
    console.warn("Preferensi tema tidak dapat dibaca:", error);
}

setTheme(initialTheme);

themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
});

const closeNavigation = () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    setLocalizedAttribute(menuToggle, "aria-label", "Buka navigasi");
};

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") !== "true";

    navigation.classList.toggle("open", isExpanded);
    menuToggle.setAttribute("aria-expanded", String(isExpanded));
    setLocalizedAttribute(
        menuToggle,
        "aria-label",
        isExpanded ? "Tutup navigasi" : "Buka navigasi"
    );
});

navigationLinks.forEach((link) => {
    link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeNavigation();
    }
});

const closeLightbox = () => {
    if (!(lightbox instanceof HTMLElement) || lightbox.hidden) {
        return;
    }

    lightbox.hidden = true;
    document.body.style.overflow = "";
};

const openLightbox = (image) => {
    if (
        !(lightbox instanceof HTMLElement) ||
        !(lightboxImage instanceof HTMLImageElement)
    ) {
        return;
    }

    lightboxImage.width = image.naturalWidth || Number(image.getAttribute("width"));
    lightboxImage.height = image.naturalHeight || Number(image.getAttribute("height"));
    lightboxImage.src = image.currentSrc || image.src;
    setLocalizedAttribute(
        lightboxImage,
        "alt",
        getLocalizedAttributeSource(image, "alt")?.id || image.alt
    );
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
};

experienceCards.forEach((card) => {
    const image = card.querySelector(".experience-image-wrap img");

    if (!(image instanceof HTMLImageElement)) {
        return;
    }

    card.addEventListener("click", (event) => {
        event.preventDefault();
        openLightbox(image);
    });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target === lightboxContent) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

const sections = document.querySelectorAll("[data-nav-section]");
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            navigationLinks.forEach((link) => {
                const isCurrent = link.hash === `#${entry.target.id}`;

                link.classList.toggle("active", isCurrent);
                if (isCurrent) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach((section) => sectionObserver.observe(section));

const selectCapabilityTab = (selectedTab, moveFocus = false) => {
    const previousTab = [...capabilityTabs].find(
        (tab) => tab.getAttribute("aria-selected") === "true"
    );
    const selectedPanel = document.getElementById(selectedTab.getAttribute("aria-controls"));
    const shouldAnimate =
        previousTab !== selectedTab &&
        !reducedMotionQuery.matches &&
        selectedPanel instanceof HTMLElement;

    capabilityTabs.forEach((tab) => {
        const isSelected = tab === selectedTab;

        tab.classList.toggle("active", isSelected);
        tab.setAttribute("aria-selected", String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
    });

    capabilityPanels.forEach((panel) => {
        const isSelected = panel === selectedPanel;
        const pendingTimeout = capabilityPanelTimeouts.get(panel);

        if (pendingTimeout !== undefined) {
            window.clearTimeout(pendingTimeout);
            capabilityPanelTimeouts.delete(panel);
        }

        if (isSelected) {
            panel.hidden = false;
            panel.inert = false;
            panel.removeAttribute("aria-hidden");

            if (shouldAnimate) {
                panel.classList.add("is-entering");
                window.requestAnimationFrame(() => panel.classList.remove("is-entering"));
            } else {
                panel.classList.remove("is-entering");
            }
            return;
        }

        panel.inert = true;
        panel.setAttribute("aria-hidden", "true");

        if (!panel.hidden && shouldAnimate) {
            const timeout = window.setTimeout(() => {
                if (panel.getAttribute("aria-hidden") === "true") {
                    panel.hidden = true;
                    panel.classList.remove("is-entering");
                }
                capabilityPanelTimeouts.delete(panel);
            }, 240);
            capabilityPanelTimeouts.set(panel, timeout);
        } else {
            panel.hidden = true;
        }
    });

    if (moveFocus) {
        selectedTab.focus();
    }
};

capabilityTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCapabilityTab(tab));
    tab.addEventListener("keydown", (event) => {
        let nextIndex = index;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % capabilityTabs.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + capabilityTabs.length) % capabilityTabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = capabilityTabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        selectCapabilityTab(capabilityTabs[nextIndex], true);
    });
});

const initialCapabilityTab = [...capabilityTabs].find(
    (tab) => tab.getAttribute("aria-selected") === "true"
);
if (initialCapabilityTab) {
    selectCapabilityTab(initialCapabilityTab);
}

const updateShowcaseIndicator = (selectedTab) => {
    if (!showcaseTabList || !selectedTab) {
        return;
    }

    const tabListBounds = showcaseTabList.getBoundingClientRect();
    const tabBounds = selectedTab.getBoundingClientRect();
    const tabListStyle = getComputedStyle(showcaseTabList);
    const borderLeft = Number.parseFloat(tabListStyle.borderLeftWidth) || 0;
    const borderRight = Number.parseFloat(tabListStyle.borderRightWidth) || 0;
    const borderTop = Number.parseFloat(tabListStyle.borderTopWidth) || 0;
    const borderBottom = Number.parseFloat(tabListStyle.borderBottomWidth) || 0;
    const paddingLeft = Number.parseFloat(tabListStyle.paddingLeft) || 0;
    const paddingRight = Number.parseFloat(tabListStyle.paddingRight) || 0;
    const paddingTop = Number.parseFloat(tabListStyle.paddingTop) || 0;
    const paddingBottom = Number.parseFloat(tabListStyle.paddingBottom) || 0;
    const indicatorBaseWidth =
        tabListBounds.width - borderLeft - borderRight - paddingLeft - paddingRight;
    const indicatorBaseHeight =
        tabListBounds.height - borderTop - borderBottom - paddingTop - paddingBottom;

    showcaseTabList.style.setProperty(
        "--filter-indicator-x",
        `${tabBounds.left - tabListBounds.left - borderLeft - paddingLeft}px`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-y",
        `${tabBounds.top - tabListBounds.top - borderTop - paddingTop}px`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-scale-x",
        `${tabBounds.width / indicatorBaseWidth}`
    );
    showcaseTabList.style.setProperty(
        "--filter-indicator-scale-y",
        `${tabBounds.height / indicatorBaseHeight}`
    );
};

const animateShowcaseFlip = (previousPositions, filterVersion) => {
    const movedItems = [...showcaseItems].filter((item) => {
        const previous = previousPositions.get(item);
        return previous && !item.hidden;
    });

    movedItems.forEach((item) => {
        const previous = previousPositions.get(item);
        const current = item.getBoundingClientRect();
        const offsetX = previous.left - current.left;
        const offsetY = previous.top - current.top;

        item.style.setProperty("--flip-x", `${offsetX}px`);
        item.style.setProperty("--flip-y", `${offsetY}px`);
        item.classList.add("is-flipping");
    });

    showcaseGrid?.getBoundingClientRect();
    window.requestAnimationFrame(() => {
        if (filterVersion !== showcaseFilterGeneration) {
            return;
        }

        movedItems.forEach((item) => {
            item.style.setProperty("--flip-x", "0px");
            item.style.setProperty("--flip-y", "0px");

            const pendingTimeout = showcaseFlipTimeouts.get(item);
            if (pendingTimeout !== undefined) {
                window.clearTimeout(pendingTimeout);
            }
            showcaseFlipTimeouts.set(
                item,
                window.setTimeout(() => {
                    if (filterVersion === showcaseFilterGeneration) {
                        item.classList.remove("is-flipping");
                        item.style.removeProperty("--flip-x");
                        item.style.removeProperty("--flip-y");
                    }
                    showcaseFlipTimeouts.delete(item);
                }, 300)
            );
        });
    });
};

// Versi transisi mencegah klik filter cepat menjalankan callback animasi yang sudah usang.
const applyShowcaseFilter = (selectedTab, animate = true) => {
    if (!selectedTab?.dataset.filter) {
        return;
    }

    const selectedFilter = selectedTab.dataset.filter;
    const shouldAnimate =
        animate &&
        !reducedMotionQuery.matches &&
        selectedTab.getAttribute("aria-pressed") !== "true";
    const filterVersion = ++showcaseFilterGeneration;
    const matchingShowcaseItems = [...showcaseItems].filter(
        (item) => item.dataset.showcaseCategory === selectedFilter
    );
    const layoutBeforeRemoval = new Map();
    let matchingItems = 0;

    showcaseTabs.forEach((tab) => {
        const isSelected = tab === selectedTab;

        tab.classList.toggle("active", isSelected);
        tab.setAttribute("aria-pressed", String(isSelected));
    });
    showcaseGrid?.classList.toggle("has-filtered", shouldAnimate);
    showcaseGrid?.classList.toggle("experience-active", selectedFilter === "experience");
    updateShowcaseIndicator(selectedTab);

    showcaseItems.forEach((item) => {
        const matchesFilter = item.dataset.showcaseCategory === selectedFilter;
        const pendingTimeout = showcaseFilterTimeouts.get(item);
        const pendingFlipTimeout = showcaseFlipTimeouts.get(item);
        const transitionVersion = (showcaseAnimationVersions.get(item) || 0) + 1;

        showcaseAnimationVersions.set(item, transitionVersion);

        if (pendingTimeout !== undefined) {
            window.clearTimeout(pendingTimeout);
            showcaseFilterTimeouts.delete(item);
        }
        if (pendingFlipTimeout !== undefined) {
            window.clearTimeout(pendingFlipTimeout);
            showcaseFlipTimeouts.delete(item);
        }
        item.classList.remove("is-flipping");
        item.style.removeProperty("--flip-x");
        item.style.removeProperty("--flip-y");
        item.style.removeProperty("--filter-stagger");

        if (matchesFilter) {
            matchingItems += 1;
            const wasHidden = item.hidden;

            item.hidden = false;
            item.inert = false;
            item.removeAttribute("aria-hidden");
            item.classList.remove("is-filtering-out");
            if (shouldAnimate) {
                item.classList.add("is-visible");
            }

            if (shouldAnimate && wasHidden) {
                item.style.setProperty(
                    "--filter-stagger",
                    `${(matchingItems - 1) * 18}ms`
                );
                item.classList.add("is-filtering-in");
                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                        if (
                            showcaseAnimationVersions.get(item) === transitionVersion &&
                            !item.hidden &&
                            item.classList.contains("is-filtering-in")
                        ) {
                            item.classList.remove("is-filtering-in");
                        }
                    });
                });
            } else {
                item.classList.remove("is-filtering-in");
            }

            return;
        }

        item.inert = true;
        item.setAttribute("aria-hidden", "true");
        item.classList.remove("is-filtering-in");

        if (item.hidden) {
            item.classList.remove("is-filtering-out");
            return;
        }

        if (!shouldAnimate) {
            item.hidden = true;
            item.classList.remove("is-filtering-out");
            return;
        }

        item.classList.add("is-filtering-out");

        const timeout = window.setTimeout(() => {
            if (
                showcaseAnimationVersions.get(item) === transitionVersion &&
                item.classList.contains("is-filtering-out")
            ) {
                item.hidden = true;
                item.classList.remove("is-filtering-out");

                const hasPendingExits = [...showcaseItems].some(
                    (candidate) =>
                        candidate.dataset.showcaseCategory !== selectedFilter &&
                        !candidate.hidden
                );
                if (!hasPendingExits) {
                    animateShowcaseFlip(layoutBeforeRemoval, filterVersion);
                }
            }
            showcaseFilterTimeouts.delete(item);
        }, 220);
        showcaseFilterTimeouts.set(item, timeout);
    });

    if (shouldAnimate) {
        matchingShowcaseItems.forEach((item) => {
            layoutBeforeRemoval.set(item, item.getBoundingClientRect());
        });
        if (![...showcaseItems].some(
            (item) =>
                item.dataset.showcaseCategory !== selectedFilter &&
                !item.hidden &&
                item.classList.contains("is-filtering-out")
        )) {
            animateShowcaseFlip(layoutBeforeRemoval, filterVersion);
        }
    }

    showcaseEmptyState.hidden = matchingItems > 0;
};

showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => applyShowcaseFilter(tab));
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") {
        return;
    }

    const selectedTab = [...showcaseTabs].find((tab) => tab.getAttribute("aria-pressed") === "true");
    applyShowcaseFilter(selectedTab, false);
});

window.addEventListener("resize", () => {
    const selectedTab = [...showcaseTabs].find((tab) => tab.getAttribute("aria-pressed") === "true");
    updateShowcaseIndicator(selectedTab);
});

showcaseFilterLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const targetTab = [...showcaseTabs].find(
            (tab) => tab.dataset.filter === link.dataset.showcaseFilter
        );

        targetTab?.click();
    });
});

const initialShowcaseTab = [...showcaseTabs].find((tab) => tab.dataset.filter === "projects");
applyShowcaseFilter(initialShowcaseTab, false);

const setFormStatus = (element, message, type = "", messageEn) => {
    setLocalizedText(element, message, messageEn);
    element.classList.toggle("is-success", type === "success");
    element.classList.toggle("is-error", type === "error");
};

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();

    if (!name || !email || !message) {
        setFormStatus(contactStatus, "Lengkapi nama, email, dan pesan sebelum mengirim.", "error");
        return;
    }

    const recipient = contactEmailLink.getAttribute("href").replace(/^mailto:/, "");
    const subject = encodeURIComponent(
        currentLanguage === "en"
            ? `Portfolio inquiry from ${name}`
            : `Pesan portofolio dari ${name}`
    );
    const body = encodeURIComponent(
        currentLanguage === "en"
            ? `Name: ${name}\nEmail: ${email}\n\n${message}`
            : `Nama: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setFormStatus(
        contactStatus,
        `Periksa aplikasi email Anda untuk meninjau dan mengirim pesan. Jika tidak terbuka, kirim langsung ke ${recipient}.`,
        "",
        `Check your email app to review and send the message. If it does not open, email ${recipient} directly.`
    );
});

const getGuestbookComments = () => {
    const storedComments = window.localStorage.getItem(guestbookStorageKey);

    if (!storedComments) {
        return defaultGuestbookComments;
    }

    try {
        const parsedComments = JSON.parse(storedComments);
        if (!Array.isArray(parsedComments)) {
            return defaultGuestbookComments;
        }

        const comments = parsedComments.filter(
            (comment) => String(comment?.name || "").trim().toLowerCase() !== "you"
        );

        if (comments.length !== parsedComments.length) {
            saveGuestbookComments(comments);
        }

        return comments;
    } catch (error) {
        console.warn("Data guestbook tidak dapat dibaca:", error);
        return defaultGuestbookComments;
    }
};

const saveGuestbookComments = (comments) => {
    try {
        window.localStorage.setItem(guestbookStorageKey, JSON.stringify(comments));
    } catch (error) {
        console.warn("Data guestbook tidak dapat disimpan:", error);
    }
};

const createCommentElement = ({ name, message, avatar, createdAt }) => {
    const article = document.createElement("article");
    article.className = "guestbook-comment";

        const avatarElement = document.createElement("span");
        avatarElement.className = "comment-avatar";

        if (avatar) {
            const image = document.createElement("img");
            image.src = avatar;
            setLocalizedAttribute(
                image,
                "alt",
                `Avatar ${name}`,
                `${name}'s avatar`
            );
            avatarElement.append(image);
        } else {
            avatarElement.textContent = name.slice(0, 1).toUpperCase();
        }

        const content = document.createElement("div");
        const meta = document.createElement("div");
        meta.className = "comment-meta";

        const author = document.createElement("strong");
        author.textContent = name;

        const date = document.createElement("time");
        date.dateTime = createdAt;
        date.textContent = new Intl.DateTimeFormat(
            currentLanguage === "en" ? "en-US" : "id-ID",
            {
            day: "numeric",
            month: "short"
            }
        ).format(new Date(createdAt));

        const body = document.createElement("p");
        body.className = "comment-body";
        if (message === defaultGuestbookComments[0].message) {
            setLocalizedText(body, message);
        } else {
            body.textContent = message;
        }

        meta.append(author, date);
        content.append(meta, body);
        article.append(avatarElement, content);

    return article;
};

const renderGuestbookComments = () => {
    const comments = getGuestbookComments();
    guestbookComments.replaceChildren();

    if (comments.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.className = "guestbook-empty";
        setLocalizedText(
            emptyState,
            "Belum ada pesan. Jadilah yang pertama meninggalkan catatan.",
            "No messages yet. Be the first to leave a note."
        );
        guestbookComments.append(emptyState);
        return;
    }

    comments.forEach((comment) => {
        guestbookComments.append(createCommentElement(comment));
    });
};

guestbookAvatarInput.addEventListener("change", () => {
    const [file] = guestbookAvatarInput.files;

    if (!file) {
        return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) {
        setFormStatus(guestbookStatus, "Gunakan JPG, PNG, atau WebP dengan ukuran maksimal 2 MB.", "error");
        guestbookAvatarInput.value = "";
        return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
        guestbookAvatarPreview.src = reader.result;
        guestbookAvatarPreview.hidden = false;
        guestbookAvatarPlaceholder.hidden = true;
        setFormStatus(guestbookStatus, "");
    });
    reader.addEventListener("error", () => {
        setFormStatus(guestbookStatus, "Foto profil tidak dapat dibaca.", "error");
    });
    reader.readAsDataURL(file);
});

guestbookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(guestbookForm);
    const name = String(formData.get("name")).trim();
    const message = String(formData.get("message")).trim();

    if (!name || !message) {
        setFormStatus(guestbookStatus, "Nama dan pesan wajib diisi.", "error");
        return;
    }

    const comments = getGuestbookComments();
    comments.unshift({
        name,
        message,
        avatar: guestbookAvatarPreview.hidden ? "" : guestbookAvatarPreview.src,
        createdAt: new Date().toISOString()
    });

    saveGuestbookComments(comments.slice(0, 20));
    renderGuestbookComments();
    guestbookForm.reset();
    guestbookAvatarPreview.hidden = true;
    guestbookAvatarPreview.removeAttribute("src");
    guestbookAvatarPlaceholder.hidden = false;
    setFormStatus(guestbookStatus, "Pesan berhasil ditambahkan ke guestbook.", "success");
});

renderGuestbookComments();

languageToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "id" ? "en" : "id", true);
    renderGuestbookComments();

    const selectedShowcaseTab = [...showcaseTabs].find(
        (tab) => tab.getAttribute("aria-pressed") === "true"
    );
    updateShowcaseIndicator(selectedShowcaseTab);
    updateScrollProgress();
});
