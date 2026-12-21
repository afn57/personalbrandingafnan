/* ════════════════════════════════════════════════
   PERSONAL BRANDING — PROFESSIONAL ELEGANT THEME
   script.js  |  applies to all pages
   Source language: ENGLISH (translate to ID)
════════════════════════════════════════════════ */

/* ══════════════════════════════════════
   1. SUBTLE PARTICLE BACKGROUND
   — Elegant floating particles
══════════════════════════════════════ */
(function () {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H;
  const particles = [];
  const PARTICLE_COUNT = 40;

  const PALETTES = {
    light: [
      'rgba(184,134,11,0.1)',
      'rgba(184,134,11,0.05)',
      'rgba(74,122,155,0.06)',
      'rgba(61,139,139,0.05)',
      'rgba(123,107,170,0.04)',
      'rgba(0,0,0,0.03)',
    ],
    dark: [
      'rgba(212,168,67,0.18)',
      'rgba(212,168,67,0.10)',
      'rgba(138,184,216,0.10)',
      'rgba(126,200,200,0.09)',
      'rgba(176,160,216,0.08)',
      'rgba(255,255,255,0.06)',
    ],
  };
  const CONN_RGB = { light: '184,134,11', dark: '212,168,67' };

  let palette = PALETTES.light;
  let connRgb = CONN_RGB.light;

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyPalette() {
    const t = currentTheme();
    palette = PALETTES[t];
    connRgb = CONN_RGB[t];
    particles.forEach(p => {
      p.color = palette[Math.floor(Math.random() * palette.length)];
    });
  }

  window.addEventListener('themechange', applyPalette);

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      color: palette[Math.floor(Math.random() * palette.length)],
      opacity: Math.random() * 0.5 + 0.1,
    };
  }

  function init() {
    resize();
    palette = PALETTES[currentTheme()];
    connRgb = CONN_RGB[currentTheme()];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${connRgb},${0.025 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });

    drawConnections();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
  requestAnimationFrame(animate);
})();


/* ══════════════════════════════════════
   2. NAVBAR — hamburger + scroll effect
══════════════════════════════════════ */
(function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navbar    = document.getElementById('navbar');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    }
  }, { passive: true });
})();


/* ══════════════════════════════════════
   3. SKILL BARS ANIMATION
══════════════════════════════════════ */
(function () {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;
  setTimeout(() => {
    fills.forEach(fill => {
      fill.style.width = (fill.dataset.level || 0) + '%';
    });
  }, 500);
})();


/* ══════════════════════════════════════
   4. FADE-IN SCROLL ANIMATION
══════════════════════════════════════ */
(function () {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  els.forEach(el => observer.observe(el));
})();


/* ══════════════════════════════════════
   5. IMAGE ERROR FALLBACK
══════════════════════════════════════ */
(function () {
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => { img.style.display = 'none'; });
  });
})();


/* ══════════════════════════════════════
   6. SMOOTH PAGE SCROLL
══════════════════════════════════════ */
(function () {
  const links = document.querySelectorAll('.nav-link');

  links.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId.startsWith('#')) return;

      e.preventDefault();

      const target = document.querySelector(targetId);
      if (!target) return;

      const offset = 72;
      const top = target.offsetTop - offset;

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    });
  });
})();


/* ══════════════════════════════════════
   7. PAGE TRANSITION (SECTION REVEAL)
══════════════════════════════════════ */
(function () {
  const pages = document.querySelectorAll('.page');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.05 });

  pages.forEach(p => observer.observe(p));
})();


/* ══════════════════════════════════════
   8. THEME TOGGLE (LIGHT / DARK)
══════════════════════════════════════ */
(function () {
  const root = document.documentElement;
  const btn  = document.getElementById('themeToggle');

  function current() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function readStored() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function store(mode) {
    try { localStorage.setItem('theme', mode); } catch (e) {}
  }

  let animTimer = null;

  function setTheme(mode, save) {
    // Smooth transition: briefly enable the animation class on theme switch
    root.classList.add('theme-anim');
    if (animTimer) clearTimeout(animTimer);
    animTimer = setTimeout(() => root.classList.remove('theme-anim'), 750);

    root.setAttribute('data-theme', mode);
    if (save) store(mode);
    window.dispatchEvent(new Event('themechange'));
  }

  if (btn) {
    btn.addEventListener('click', () => {
      setTheme(current() === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow system changes only if user has not chosen manually
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = e => {
    if (!readStored()) setTheme(e.matches ? 'dark' : 'light', false);
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);
})();


/* ══════════════════════════════════════
   9. LANGUAGE TOGGLE (EN ⇄ ID)
   — Static dictionary: key = normalized
     English text (source), value = Indonesian HTML
   — Default language: ENGLISH
══════════════════════════════════════ */
(function () {
  const I18N = {
    /* ── index.html ── */
    'Aspiring Web Developer | Passionate about Technology, Web Development & IoT': 'Calon Web Developer &nbsp;|&nbsp; Tertarik pada Teknologi, Web Development &amp; IoT',
    'I am a passionate student in the world of information technology and web development. I believe that every line of code is a step towards meaningful solutions. Currently, I am continuously learning and growing to become a professional ready to contribute in the workplace.': 'Saya adalah seorang pelajar yang bersemangat dalam dunia teknologi informasi dan pengembangan web. Saya percaya bahwa setiap baris kode adalah langkah menuju solusi yang bermakna. Saat ini saya terus belajar dan berkembang untuk menjadi profesional yang siap berkontribusi di dunia kerja.',
    'View My Work': 'Lihat Karya',
    'View CV': 'Lihat CV',
    'YOUR PHOTO': '<span>FOTO</span> <span>KAMU</span>',

    /* ── about.html ── */
    'FAMILY': 'KELUARGA',
    'EDUCATION': 'PENDIDIKAN',
    'HOBBIES': 'HOBI',
    'INTERESTS': 'MINAT',
    'AMBITIONS': 'CITA-CITA',
    'STRENGTHS': 'KELEBIHAN',
    'I was born in Semarang on August 9, 2008, as the first of two siblings.': 'Saya lahir di Semarang, 9 Agustus 2008 sebagai anak ke-1 dari 2 bersaudara.',
    'My father works in the private sector and my mother is a homemaker.': 'Ayah saya bekerja sebagai pegawai swasta dan ibu saya sebagai ibu rumah tangga.',
    'Family is my greatest motivation to keep growing and achieving.': 'Keluarga adalah motivasi terbesar saya untuk terus berkembang dan berprestasi.',
    '2024 – Present': '2024 – Sekarang',
    'State Vocational High School 7 Semarang': 'SMK NEGERI 7 SEMARANG',
    'Majoring in SIJA (Network and Application Information Systems)': 'Jurusan SIJA (Sistem Informasi Jaringan dan Aplikasi)',
    'State Junior High School 27 Semarang': 'SMP NEGERI 27 SEMARANG',
    'State Elementary School Sumurboto Semarang': 'SD NEGERI SUMURBOTO SEMARANG',
    'Kindergarten PGRI 33 Sumurboto Semarang': 'TK PGRI 33 SUMURBOTO SEMARANG',
    'Design': 'Desain',
    'Cooking': 'Memasak',
    'Music': 'Musik',
    'Foodie': 'Kulineran',
    'Computer Networking': 'Jaringan Komputer',
    'To become a professional Web Developer capable of creating web applications that positively impact society.': 'Menjadi seorang <strong>Web Developer</strong> profesional yang mampu menciptakan aplikasi web yang berdampak positif bagi masyarakat.',
    'I hope to work at a leading technology company and one day build my own startup.': 'Saya berharap dapat bekerja di perusahaan teknologi terkemuka dan suatu hari membangun startup sendiri.',
    'Communicative': 'Komunikatif',
    'Analytical': 'Analitik',
    'Adaptive': 'Adaptif',
    'Highly Curious': 'Keingintahuan Tinggi',

    /* ── skills.html ── */
    'Basic CSS': 'CSS Dasar',
    'Basic JavaScript': 'JavaScript Dasar',
    'Graphic Design (Canva)': 'Desain Grafis (Canva)',
    'Leadership': 'Kepemimpinan',
    'Communication': 'Komunikasi',
    'SCROLL TO SEE ALL': 'SCROLL UNTUK LIHAT SEMUA',

    /* ── portfolio.html ── */
    'PROJECTS': 'PROYEK',
    'COMPETITIONS & SEMINARS': 'LOMBA DAN SEMINAR',
    'CERTIFICATES': 'SERTIFIKAT',
    'VIEW': 'LIHAT',
    'View Work →': 'Lihat Karya →',
    'Competition': 'Lomba',
    'Certificate': 'Sertifikat',
    'Documentation': 'Dokumentasi',
    'Math': 'Matematika',
    'Online Store': 'Toko Online',
    'Social Media Link': 'Link Sosial Media',
    'KIK Project': 'Proyek KIK',
    'Poster Project': 'Projek Poster',
    'Brand Logo Project': 'Projek Brand Logo',
    'Bawanggedon Packaging Design': 'Desain Packaging Bawanggedon',
    'Tugu Muda History Website': 'Web Sejarah Tugu Muda',
    'Reform Era History Website': 'Web Sejarah Reformasi',
    'History Google Site': 'Google Site Sejarah',
    'Inverse Function Website': 'Web Fungsi Invers',
    'KIK Subject Google Site': 'Google Site Matpel KIK',
    'PPKn SWOT Analysis Website': 'Web PPKn Analisis SWOT',
    'THE AFN STUDIO Online Store': 'Toko Online THE AFN STUDIO',
    'Social Media Link (s.id/afn57)': 'Link Sosial Media (s.id/afn57)',
    'Lawphoria USM 2026 Documentation': 'Dokumentasi Lawphoria USM 2026',
    'Cisco Certificate': 'Sertifikat Cisco',
    'Senopati Academy AI Training Certificate': 'Sertifikat Pelatihan AI Senopati Academy',
    'Hours of Code Certificate': 'Sertifikat Hours of Code',
    'DIGIForward 2026 Hackathon Certificate': 'Sertifikat Hackathon DIGIForward 2026',
    'Lawphoria USM 2026 Participant Certificate': 'Sertifikat Peserta Lawphoria USM 2026',
    'Save the Children x RevoU Certificate': 'Sertifikat Save the Children x RevoU',
    'A custom-made goods project with the hope of turning it into a profitable business.': 'Projek pembuatan barang custom dengan harapan menjadi bisnis yang menghasilkan.',
    'A poster project depicting the spirit of the struggle to defend independence.': 'Projek poster yang menggambarkan semangat perjuangan mempertahankan kemerdekaan.',
    'A custom logo project with the hope of turning it into a business.': 'Projek custom logo dengan harapan dapat dijadikan bisnis.',
    'An IoT project: an automatic fish feeder integrated with Blynk.': 'Projek IoT pemberi pakan ikan otomatis yang terintegrasi dengan Blynk.',
    'An IoT project: a smart parking system integrated with Blynk.': 'Projek IoT sistem parkir cerdas yang terintegrasi dengan Blynk.',
    'Bawanggedon box packaging design with the tagline Good Smell Good Taste — from die-cut layout to the finished box mockup.': 'Desain kemasan box Bawanggedon dengan tagline Good Smell Good Taste — dari layout die-cut hingga mockup box jadi.',
    'A website about car history, engines, and futuristic technology.': 'Projek web yang berisi mengenai sejarah mobil, mesin, dan teknologi futuristik.',
    'A Tugu Muda history website that provides information to the public.': 'Web sejarah Tugu Muda yang dapat memberikan informasi kepada masyarakat.',
    'A website that provides information about Javanese culture.': 'Sebuah web yang memberikan informasi mengenai budaya Jawa.',
    'A website presenting the history of presidents within political and economic dynamics.': 'Web yang menampilkan sejarah mengenai presiden dalam dinamika politik dan ekonominya.',
    'A history article about one of the presidents in Indonesia.': 'Artikel sejarah mengenai salah satu presiden di Indonesia.',
    'A learning website for inverse function material.': 'Web pembelajaran materi fungsi invers.',
    'A Google Site for the KIK subject containing home, evaluation & targets, assignment submission, and about me.': 'Google Site mata pelajaran KIK berisi beranda, evaluasi &amp; target, pengumpulan tugas, dan tentang saya.',
    'A PPKn assignment website containing the SWOT analysis "Indonesia in the Global Era" (Group 2).': 'Web tugas PPKn berisi analisis SWOT "Indonesia di Era Global" (Kelompok 2).',
    'An online store for custom products — a creative studio that turns everyday items into personal identity.': 'Toko online produk custom — studio kreasi yang mengubah barang harian menjadi identitas diri.',
    'A personal social media link page — TikTok, Instagram, YouTube, Spotify, WhatsApp, and email in one link.': 'Halaman tautan sosial media pribadi — TikTok, Instagram, YouTube, Spotify, WhatsApp, dan email dalam satu link.',
    'A competition for developing software-based solutions with Cognitive Automation and AI.': 'Lomba pengembangan solusi berbasis software dengan Cognitive Automation dan AI.',
    'Documentation of participation in the Lawphoria USM 2026 event.': 'Dokumentasi keikutsertaan pada acara Lawphoria USM 2026.',
    'A computer networking proficiency certificate from Cisco.': 'Sertifikat keahlian jaringan komputer dari Cisco.',
    'An AI training certificate from the Semarang Regional Police.': 'Sertifikat pelatihan AI dari Kepolisian Daerah Semarang.',
    'Oracle Academy Java Fundamentals training certificate.': 'Sertifikat Pelatihan Java Fundamentals Oracle Academy.',
    'Certificate of completion of the Hours of Code activity.': 'Sertifikat penyelesaian kegiatan Hours of Code.',
    'Certificate for the DIGIForward 2026 Hackathon — photo and link coming soon.': 'Sertifikat lomba Hackathon DIGIForward 2026 — foto dan link menyusul.',
    'Certificate of participation as a participant in Lawphoria USM 2026.': 'Sertifikat keikutsertaan sebagai peserta Lawphoria USM 2026.',
    'Completion certificate for the Digital Skill & AI Training Program by Save the Children Indonesia x RevoU.': 'Sertifikat penyelesaian Digital Skill &amp; AI Training Program dari Save the Children Indonesia x RevoU.',

    /* ── portfolio.html — tabs & STAR details ── */
    'All': 'Semua',
    'Details ▾': 'Detail ▾',
    'Situation / Task': 'Situasi / Tugas',
    'Role': 'Peran',
    'Tools': 'Alat',
    'Result': 'Hasil',
    'A school assignment required a live website about car history, engines, and futuristic technology.': 'Tugas sekolah yang mengharuskan sebuah website live tentang sejarah mobil, mesin, dan teknologi futuristik.',
    'Sole developer and content author — I planned the structure, wrote every section, and edited all the articles.': 'Developer sekaligus penulis konten — saya merancang struktur, menulis setiap bagian, dan menyunting semua artikel.',
    'HTML for the page structure, CSS for the futuristic dark theme, and JavaScript for the navigation and scroll effects — keeping the animations smooth on different screen sizes was the hardest part.': 'HTML untuk struktur halaman, CSS untuk tema gelap futuristik, dan JavaScript untuk navigasi serta efek scroll — menjaga animasi tetap halus di berbagai ukuran layar adalah bagian tersulitnya.',
    'A published responsive site that I could demo live to my teacher and classmates.': 'Website responsif yang sudah terpublikasi dan bisa saya demokan langsung kepada guru dan teman sekelas.',
    'A team assignment needed a public website explaining the history of Tugu Muda.': 'Tugas kelompok yang membutuhkan website publik untuk menjelaskan sejarah Tugu Muda.',
    'Front-end developer responsible for the layout and page structure, and I also collected and organized the historical material.': 'Front-end developer yang menangani layout dan struktur halaman, sekaligus mengumpulkan serta mengorganisir materi sejarah.',
    'HTML and CSS for the layout and typography, JavaScript for the gallery — building a navigation menu that works on mobile screens was the most challenging part.': 'HTML dan CSS untuk layout serta tipografi, JavaScript untuk galeri — membangun menu navigasi yang berfungsi di layar ponsel adalah bagian paling menantang.',
    'A complete site that presents Tugu Muda history clearly and was submitted on time as our team deliverable.': 'Website lengkap yang menyajikan sejarah Tugu Muda dengan jelas dan dikumpulkan tepat waktu sebagai hasil kerja kelompok.',
    'A culture assignment needed to reach readers beyond the classroom.': 'Tugas budaya yang perlu menjangkau pembaca di luar kelas.',
    'Content designer — I curated the Javanese culture material, arranged the sections, and chose the visual flow.': 'Content designer — saya memilih materi budaya Jawa, menyusun bagian-bagiannya, dan menentukan alur visual.',
    'Microsoft Sway — controlling the auto layout so images and text stayed balanced was the trickiest part.': 'Microsoft Sway — mengontrol auto layout agar gambar dan teks tetap seimbang adalah bagian paling rumit.',
    'A shareable online story about Javanese culture that opens through a single link.': 'Cerita online tentang budaya Jawa yang bisa dibagikan dan terbuka lewat satu link.',
    'A history assignment required a website presenting Indonesian presidents during the reform era.': 'Tugas sejarah yang mengharuskan sebuah website yang menampilkan presiden-presiden Indonesia pada masa reformasi.',
    'Developer and researcher — I built the site from scratch and wrote the political and economic narrative of each period.': 'Developer sekaligus peneliti — saya membangun website dari nol dan menulis narasi politik serta ekonomi setiap periode.',
    'HTML, CSS, and JavaScript — linking the timeline navigation between each president\'s section was the most challenging part.': 'HTML, CSS, dan JavaScript — menghubungkan navigasi timeline antar bagian setiap presiden adalah bagian paling menantang.',
    'A chronological site that makes the reform era easy to follow from the homepage.': 'Website kronologis yang memudahkan pembaca mengikuti masa reformasi sejak halaman utama.',
    'An individual assignment required publishing an article about one of Indonesia\'s presidents.': 'Tugas individu yang mengharuskan publikasi artikel tentang salah satu presiden Indonesia.',
    'Solo author and site editor — I wrote the article and set up every page myself.': 'Penulis sekaligus editor situs — saya menulis artikel dan menyusun setiap halaman sendiri.',
    'Google Sites — arranging the article into clean sections without writing custom code was the tricky part.': 'Google Sites — menata artikel ke dalam bagian-bagian rapi tanpa menulis kode custom adalah bagian yang rumit.',
    'A published site containing the profile, article, and conclusion, accessible to anyone through a link.': 'Website terpublikasi berisi profil, artikel, dan kesimpulan yang bisa diakses siapa saja lewat link.',
    'A math assignment required interactive learning media for inverse function material.': 'Tugas matematika yang mengharuskan media pembelajaran interaktif untuk materi fungsi invers.',
    'Developer and material author — I designed the examples and built the practice exercises.': 'Developer sekaligus penyusun materi — saya mendesain contoh soal dan membangun latihan interaktifnya.',
    'HTML, CSS, and JavaScript — writing the JavaScript that validates each step of the student\'s answer was the most challenging part.': 'HTML, CSS, dan JavaScript — menulis JavaScript yang memvalidasi setiap langkah jawaban siswa adalah bagian paling menantang.',
    'An interactive site where students can practice inverse functions and get instant feedback.': 'Website interaktif tempat siswa berlatih fungsi invers dan mendapat umpan balik langsung.',
    'The KIK subject needed a portal containing evaluation targets, assignment submission, and an about-me page.': 'Mata pelajaran KIK membutuhkan portal berisi target evaluasi, pengumpulan tugas, dan halaman tentang saya.',
    'Site administrator and designer — I set up every page and the assignment submission flow.': 'Administrator dan desainer situs — saya menyiapkan setiap halaman serta alur pengumpulan tugasnya.',
    'Google Sites with embedded Drive forms — keeping navigation and layout consistent across all pages was the main challenge.': 'Google Sites dengan form Drive yang disematkan — menjaga navigasi dan layout tetap konsisten di semua halaman adalah tantangan utamanya.',
    'A single-link portal my classmates use to check targets and submit assignments.': 'Portal satu link yang dipakai teman sekelas untuk melihat target dan mengumpulkan tugas.',
    'My group had to publish a SWOT analysis titled "Indonesia in the Global Era" online.': 'Kelompok saya harus mempublikasikan analisis SWOT berjudul "Indonesia di Era Global" secara online.',
    'Web developer for the group — I implemented the pages and deployed the site while collaborating on the content with my team.': 'Web developer untuk kelompok — saya mengimplementasikan halaman dan mendeploy website sambil berkolaborasi menyusun materi bersama tim.',
    'HTML and CSS hosted on GitHub Pages — setting up the repository and deployment was the most challenging part.': 'HTML dan CSS yang dihosting di GitHub Pages — menyiapkan repository dan proses deployment adalah bagian paling menantang.',
    'A live website at afn57.github.io/web-ppkn that our group submitted as a single link.': 'Website live di afn57.github.io/web-ppkn yang kelompok kami jadikan satu link tugas.',
    'A personal project needed an online storefront for my custom products.': 'Proyek pribadi yang membutuhkan etalase online untuk produk custom saya.',
    'Founder and sole developer — I created the brand concept, arranged the catalog, and built the page.': 'Pendiri sekaligus developer — saya membuat konsep brand, menyusun katalog, dan membangun halamannya.',
    'A landing page with the s.id short link — keeping the product catalog clean on mobile screens was the challenge.': 'Landing page dengan short link s.id — menjaga katalog produk tetap rapi di layar ponsel adalah tantangannya.',
    'A live store reachable from one link, s.id/afn57shop.': 'Toko live yang bisa diakses dari satu link, s.id/afn57shop.',
    'All of my social profiles needed to be reachable from a single shareable page.': 'Semua profil sosial media saya perlu bisa diakses dari satu halaman yang bisa dibagikan.',
    'Creator and maintainer of the page — I selected the platforms and designed the layout.': 'Pembuat dan perawat halaman — saya memilih platform-platformnya dan mendesain layoutnya.',
    'A link-in-bio page with the s.id shortener — organizing six platforms into one clean mobile layout was the tricky part.': 'Halaman link-in-bio dengan pemendek link s.id — menata enam platform dalam satu layout ponsel yang rapi adalah bagian yang rumit.',
    'One link, s.id/afn57, that opens TikTok, Instagram, YouTube, Spotify, WhatsApp, and email.': 'Satu link, s.id/afn57, yang membuka TikTok, Instagram, YouTube, Spotify, WhatsApp, dan email.',

    /* ── portfolio.html — fast search hint + short STAR (all cards) ── */
    '⚡ FAST SEARCH — click a tab below to filter projects instantly': '⚡ FAST SEARCH — klik tab di bawah untuk langsung menyaring proyek',
    'A school KIK project to create custom goods as a potential business.': 'Proyek KIK sekolah untuk membuat barang custom sebagai potensi usaha.',
    'Product and design creator — I developed the concept, visuals, and product catalog.': 'Kreator produk dan desainer — saya mengembangkan konsep, visual, dan katalog produk.',
    'Canva for the designs and Pinterest for references — keeping one consistent style across products was the tricky part.': 'Canva untuk desain dan Pinterest sebagai referensi — menjaga satu gaya konsisten di semua produk adalah bagian yang rumit.',
    'A small product catalog ready to be promoted as a business.': 'Katalog produk kecil yang siap dipromosikan sebagai usaha.',
    'A poster assignment about the spirit of defending Indonesia\'s independence.': 'Tugas poster tentang semangat mempertahankan kemerdekaan Indonesia.',
    'Sole graphic designer — from concept to final artwork.': 'Desainer grafis tunggal — dari konsep hingga karya akhir.',
    'Adobe Illustrator — balancing typography with the illustration was the hardest part.': 'Adobe Illustrator — menyeimbangkan tipografi dengan ilustrasi adalah bagian tersulitnya.',
    'A print-ready poster with a strong, readable message.': 'Poster siap cetak dengan pesan yang kuat dan mudah dibaca.',
    'A brand identity project that needed a custom logo.': 'Proyek identitas brand yang membutuhkan logo custom.',
    'Logo designer — I sketched, refined, and delivered the final files.': 'Desainer logo — saya menggambar sketsa, menyempurnakan, dan menyerahkan file akhir.',
    'Canva — keeping the mark simple yet recognizable at small sizes was the challenge.': 'Canva — menjaga simbol tetap sederhana namun mudah dikenali di ukuran kecil adalah tantangannya.',
    'A usable logo ready for branding and merchandise.': 'Logo yang siap dipakai untuk branding dan merchandise.',
    'An automatic fish feeder was needed that can be controlled remotely.': 'Dibutuhkan pemberi pakan ikan otomatis yang bisa dikontrol dari jarak jauh.',
    'IoT developer — I wired the hardware, wrote the firmware, and set up the Blynk dashboard.': 'Developer IoT — saya merangkai hardware, menulis firmware, dan menyiapkan dashboard Blynk.',
    'Arduino IDE for the firmware and Blynk for mobile control — timing the motor precisely was the hardest part.': 'Arduino IDE untuk firmware dan Blynk untuk kontrol HP — mengatur waktu motor dengan tepat adalah bagian tersulitnya.',
    'A working prototype that feeds fish on schedule from a phone.': 'Prototipe yang berfungsi memberi pakan ikan sesuai jadwal dari HP.',
    'A smart parking system was needed to show occupied slots in real time.': 'Dibutuhkan sistem parkir cerdas yang menampilkan slot terisi secara real time.',
    'IoT developer — sensor setup, firmware, and the Blynk app dashboard.': 'Developer IoT — pemasangan sensor, firmware, dan dashboard aplikasi Blynk.',
    'Arduino IDE and Blynk — detecting vehicles reliably was the most challenging part.': 'Arduino IDE dan Blynk — mendeteksi kendaraan secara andal adalah bagian paling menantang.',
    'A prototype that shows free and occupied slots live on a phone.': 'Prototipe yang menampilkan slot kosong dan terisi secara langsung di HP.',
    'Box packaging for Bawanggedon with the tagline Good Smell Good Taste.': 'Kemasan box untuk Bawanggedon dengan tagline Good Smell Good Taste.',
    'Packaging designer — from die-cut layout to the finished box mockup.': 'Desainer kemasan — dari layout die-cut hingga mockup box jadi.',
    'Canva — making the die-cut layout fold correctly was the trickiest part.': 'Canva — membuat layout die-cut terlipat dengan benar adalah bagian paling rumit.',
    'A print-ready box design with a finished mockup.': 'Desain box siap cetak dengan mockup jadi.',

    /* ── cv.html ── */
    'Print / Save PDF': 'Cetak / Simpan PDF',
    'Contact': 'Kontak',
    '📍 Semarang City, Central Java': '<span class="cvp-ci">📍</span> Kota Semarang, <br> Jawa Tengah',
    'Skills': 'Keahlian',
    'Able to create semantic and well-organized web page structures.': 'Mampu membuat struktur halaman web yang semantik dan terorganisir.',
    'Applying styling, responsive layouts, and simple animations.': 'Menerapkan styling, layout responsif, dan animasi sederhana.',
    'Basic programming logic, DOM manipulation, and user interaction.': 'Logika pemrograman dasar, manipasi DOM, dan interaksi pengguna.',
    'Designing and simulating computer network topologies.': 'Merancang dan mensimulasikan topologi jaringan komputer.',
    'Creating visual content, posters, and presentation materials.': 'Membuat konten visual, poster, dan materi presentasi.',
    'Languages': 'Bahasa',
    'Indonesian': 'Bahasa Indonesia',
    'English': 'Bahasa Inggris',
    'Fluent — native language, spoken and written.': 'Fasih — bahasa ibu, lisan dan tulisan.',
    'Passive — able to read technical documentation.': 'Pasif — mampu membaca dokumentasi teknis.',
    'Aspiring Web Developer & IT Enthusiast': 'Calon Web Developer &amp; IT Enthusiast',
    'Profile Summary': 'Profil Singkat',
    'Vocational high school student majoring in SIJA (Network and Application Information Systems) with a deep interest in web development and computer networking. Accustomed to working independently and in teams with discipline and responsibility, while continuously sharpening technical skills to make a real contribution.': 'Pelajar SMK jurusan SIJA yang tertarik mendalam pada pengembangan web dan jaringan komputer. Terbiasa bekerja mandiri maupun dalam tim dengan disiplin dan tanggung jawab, serta terus mengasah kemampuan teknis untuk memberikan kontribusi nyata.',
    'Personal Data': 'Data Pribadi',
    'Full Name': 'Nama Lengkap',
    'Place, Date of Birth': 'Tempat, Tgl. Lahir',
    'Gender': 'Jenis Kelamin',
    'Address': 'Alamat',
    ': Semarang, August 9, 2008': ': Kota Semarang, 09 Agustus 2008',
    ': Male': ': Laki-laki',
    ': Tanjung Sari VIII Street, RT 001/RW 002, Sumurboto Village, Banyumanik District, Semarang City': ': Jl. Tanjung Sari VIII, RT 001/RW 002, Kel. Sumurboto, Kec. Banyumanik, Kota Semarang',
    'Education': 'Riwayat Pendidikan',
    '2024 –Present': '2024 –<br/>Sekarang',
    'SIJA (Network and Application Information Systems) — Semarang City': 'Jurusan SIJA — Kota Semarang',
    'Semarang City': 'Kota Semarang',
    'State Vocational High School 7': 'SMK Negeri 7',
    'State Junior High School 27': 'SMP Negeri 27',
    'Experience & Organizations': 'Pengalaman &amp; Organisasi',
    '2nd Place, DIGIForward 2026 Hackathon': 'Juara 2 Hackathon DIGIForward 2026',
    'A competition for developing software-based solutions with Cognitive Architecture and AI.': 'Lomba pengembangan solusi berbasis software dengan Cognitive Architecture dan AI.',
    'Student Council (MPK) — Commission A Member': 'Anggota Komisi A',
    'State Vocational High School 7 — Semarang City': 'MPK SMK Negeri 7 — Kota Semarang',
    'Responsible for revising and adjusting school regulations to keep up with the times.': 'Bertanggung jawab merevisi dan menyesuaikan aturan sekolah dengan perkembangan zaman.',
    'Mother Tongue Sprout Festival': 'Festival Tunas Bahasa Ibu',
    'State Junior High School 33 — Semarang City': 'SMP Negeri 33 — Kota Semarang',
    'City-level competition in writing and reading Javanese script.': 'Lomba menulis dan membaca aksara Jawa tingkat kota.'
  };

  const TITLE_SWAP = {
    'Afnan Fauzi Prakoso — Home': 'Afnan Fauzi Prakoso — Beranda'
  };

  const norm = s => (s || '').replace(/\s+/g, ' ').trim();
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  const pairs = [];
  document.body.querySelectorAll('*').forEach(el => {
    if (el.closest && el.closest('#langToggle')) return;
    const key = norm(el.textContent);
    if (!key || !has(I18N, key)) return;
    pairs.push({ el: el, key: key, orig: el.innerHTML });
  });
  const targets = pairs.filter(p => !pairs.some(q => q.el !== p.el && p.el.contains(q.el)));

  let lang = 'en';
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'id') lang = saved;
  } catch (e) {}

  const origTitle = document.title;

  function apply(l) {
    targets.forEach(p => {
      p.el.innerHTML = l === 'id' ? I18N[p.key] : p.orig;
    });
    document.documentElement.lang = l;
    if (has(TITLE_SWAP, origTitle)) {
      document.title = l === 'id' ? TITLE_SWAP[origTitle] : origTitle;
    }
    const label = document.getElementById('langLabel');
    if (label) label.textContent = (l === 'id') ? 'EN' : 'ID';
    const btn = document.getElementById('langToggle');
    if (btn) {
      btn.title = (l === 'id') ? 'Switch to English' : 'Ganti ke Bahasa Indonesia';
      btn.setAttribute('aria-label', btn.title);
    }
  }

  apply(lang);

  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      lang = (lang === 'id') ? 'en' : 'id';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      apply(lang);
    });
  }
})();


/* ══════════════════════════════════════
   10. PORTFOLIO CAROUSEL (COVERFLOW)
   — Arrows + swipe + dots + keyboard
══════════════════════════════════════ */
(function () {
  const roots = document.querySelectorAll('[data-carousel]');
  if (!roots.length) return;

  const filterSubs = [];

  roots.forEach(root => {
    const viewport = root.querySelector('.carousel-viewport');
    const track    = root.querySelector('.carousel-track');
    if (!viewport || !track) return;

    const allCards = Array.from(track.children);
    if (!allCards.length) return;

    const prevBtn = root.querySelector('.carousel-btn.prev');
    const nextBtn = root.querySelector('.carousel-btn.next');
    const dotsWrap = root.querySelector('.carousel-dots');
    const counter  = root.querySelector('.carousel-counter');

    let cards = [];
    let dots  = [];
    let index = 0;
    let step  = 0;

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      dots = cards.map((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel-dot';
        b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        b.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(b);
        return b;
      });
    }

    function refresh() {
      cards = allCards.filter(c => !c.classList.contains('is-filtered-out'));
      allCards.forEach(c => {
        const out = c.classList.contains('is-filtered-out');
        c.setAttribute('aria-hidden', out ? 'true' : 'false');
        c.style.pointerEvents = out ? 'none' : '';
      });
      index = 0;
      buildDots();

      // show/hide the whole section (header + carousel) FIRST — layout()
      // must measure clientWidth while the section is actually visible,
      // otherwise a re-shown section gets translateX(0) and sits left
      const header = root.previousElementSibling;
      const hide = cards.length === 0;
      root.style.display = hide ? 'none' : '';
      if (header && header.classList.contains('section-header') && header.nextElementSibling === root) {
        header.style.display = hide ? 'none' : '';
      }

      if (cards.length) layout();
      else if (counter) counter.textContent = '';
    }

    filterSubs.push(function (filter) {
      closeOpenDetails();
      allCards.forEach(card => {
        const match = filter === 'all' || (card.dataset.category || '') === filter;
        card.classList.toggle('is-filtered-out', !match);
      });
      refresh();
    });

    function closeOpenDetails() {
      let changed = false;
      root.querySelectorAll('.port-star').forEach(star => {
        if (!star.hasAttribute('hidden')) {
          star.setAttribute('hidden', '');
          const btn = star.parentElement ? star.parentElement.querySelector('.port-details-btn') : null;
          if (btn) btn.setAttribute('aria-expanded', 'false');
          changed = true;
        }
      });
      if (changed && typeof syncDetailsLabels === 'function') syncDetailsLabels();
    }

    // keep every non-expanded card at the same height; the card with an
    // open Details block is left free to grow on its own
    function equalize() {
      const openIdx = cards.findIndex(c => {
        const s = c.querySelector('.port-star');
        return s && !s.hasAttribute('hidden');
      });
      cards.forEach(c => { c.style.height = ''; });
      let max = 0;
      cards.forEach((c, i) => { if (i !== openIdx) max = Math.max(max, c.offsetHeight); });
      if (max > 0) cards.forEach((c, i) => { if (i !== openIdx) c.style.height = max + 'px'; });
    }

    function measure() {
      const cs = getComputedStyle(track);
      const gap = parseFloat(cs.columnGap || cs.gap) || 0;
      // offsetWidth: layout width, unaffected by CSS transforms
      step = cards[0].offsetWidth + gap;
    }

    function layout() {
      if (!cards.length) return;
      measure();
      const cardW = cards[0].offsetWidth;
      const vw = viewport.clientWidth;
      const flat = vw <= 640; // mobile: no 3D rotation (GPU-heavy)
      // while the section is display:none (e.g. a resize fires while it is
      // filtered out) keep the previous transform instead of writing 0
      if (vw > 0) {
        const tx = (vw - cardW) / 2 - index * step;
        track.style.transform = 'translateX(' + tx + 'px)';
      }

      cards.forEach((card, i) => {
        const d  = i - index;
        const ad = Math.abs(d);
        let sc, ty, ry, op, z;
        if (ad === 0)      { sc = 1.06; ty = -10; ry = 0;              op = 1;    z = 5; }
        else if (ad === 1) { sc = 0.86; ty = 0;   ry = flat ? 0 : (d > 0 ? -30 : 30); op = 0.55; z = 4; }
        else if (ad === 2) { sc = 0.76; ty = 0;   ry = flat ? 0 : (d > 0 ? -40 : 40); op = 0.35; z = 3; }
        else               { sc = 0.7;  ty = 0;   ry = 0;              op = 0;    z = 0; }

        card.style.setProperty('--tx', '0px');
        card.style.setProperty('--ty', ty + 'px');
        card.style.setProperty('--sc', sc);
        card.style.setProperty('--ry', ry + 'deg');
        card.style.setProperty('--op', op);
        card.style.setProperty('--z', z);
        card.classList.toggle('is-active', ad === 0);
        card.setAttribute('aria-hidden', ad > 2 ? 'true' : 'false');
        card.style.pointerEvents = ad > 2 ? 'none' : '';
      });

      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === cards.length - 1;
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      if (counter) counter.textContent = (index + 1) + ' / ' + cards.length;
      equalize();
    }

    function goTo(i) {
      const next = Math.max(0, Math.min(cards.length - 1, i));
      if (next !== index) closeOpenDetails();
      index = next;
      layout();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

    viewport.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')       { e.preventDefault(); goTo(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
    });

    let dragging = false, startX = 0, baseTx = 0, moved = false;
    viewport.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      const m = /translateX\((-?[\d.]+)px\)/.exec(track.style.transform);
      baseTx = m ? parseFloat(m[1]) : 0;
      track.style.transition = 'none';
      try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
    });
    viewport.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 10) moved = true;
      if (moved) track.style.transform = 'translateX(' + (baseTx + dx) + 'px)';
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      track.style.transition = '';
      const dx = e.clientX - startX;
      if (dx < -40)      goTo(index + 1);
      else if (dx > 40)  goTo(index - 1);
      else               layout(); // snap back to current slide
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    track.addEventListener('click', e => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    }, true);

    window.addEventListener('resize', layout);
    allCards.forEach(card => {
      const img = card.querySelector('img');
      if (img && !img.complete) {
        img.addEventListener('load', layout, { once: true });
      }
    });

    refresh();

    // re-equalize once webfonts finish loading (text reflow changes heights)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (cards.length) layout(); });
    }
  });

  /* ══════════════════════════════
     GLOBAL FAST SEARCH (tab bar)
  ══════════════════════════════ */
  const globalTabs = document.getElementById('globalTabs');
  if (globalTabs) {
    globalTabs.addEventListener('click', e => {
      const chip = e.target.closest('.tab-chip');
      if (!chip) return;
      const filter = chip.dataset.filter || 'all';
      globalTabs.querySelectorAll('.tab-chip').forEach(c => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      filterSubs.forEach(fn => fn(filter));
    });
  }

  /* ══════════════════════════════
     STAR DETAILS TOGGLE (per card)
  ══════════════════════════════ */
  const LABEL = {
    en: { open: 'Hide ▴', closed: 'Details ▾' },
    id: { open: 'Tutup ▴', closed: 'Detail ▾' }
  };

  function syncDetailsLabels() {
    const dict = LABEL[document.documentElement.lang === 'id' ? 'id' : 'en'];
    document.querySelectorAll('.port-details-btn').forEach(btn => {
      const star = btn.parentElement ? btn.parentElement.querySelector('.port-star') : null;
      const open = star && !star.hasAttribute('hidden');
      btn.textContent = dict[open ? 'open' : 'closed'];
    });
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('.port-details-btn');
    if (!btn) return;
    const star = btn.parentElement ? btn.parentElement.querySelector('.port-star') : null;
    if (!star) return;
    const willOpen = star.hasAttribute('hidden');
    if (willOpen) star.removeAttribute('hidden');
    else star.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    syncDetailsLabels();
    window.dispatchEvent(new Event('resize'));
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.addEventListener('click', syncDetailsLabels);
})();
