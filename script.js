document.addEventListener('DOMContentLoaded', () => {
  // --- Welcome Modal (Popup) ---
  const welcomeModal = document.getElementById("welcomeModal");
  const closeModalButton = document.getElementById("closeModal");

  if (welcomeModal && closeModalButton) {
    // Tampilkan modal setelah sedikit delay agar efek transisi terlihat
    setTimeout(() => {
      welcomeModal.classList.add("show");
    }, 500);

    closeModalButton.addEventListener("click", () => {
      welcomeModal.classList.remove("show");
    });

    // Tutup modal jika klik di area overlay di luar konten
    welcomeModal.addEventListener("click", (e) => {
      if (e.target === welcomeModal) {
        welcomeModal.classList.remove("show");
      }
    });
  }

  // --- Theme Toggle (Light/Dark Mode) ---
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    // Cek preferensi user atau simpan di localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light-mode') {
      document.body.classList.add('light-mode');
      themeToggle.textContent = "Ubah ke Gelap";
    } else {
      themeToggle.textContent = "Ubah ke Terang";
    }

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "Ubah ke Gelap";
        localStorage.setItem('theme', 'light-mode');
      } else {
        themeToggle.textContent = "Ubah ke Terang";
        localStorage.setItem('theme', 'dark-mode');
      }
    });
  }

  // --- Smooth Scroll untuk Navigasi ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetElement = document.querySelector(this.getAttribute('href'));
      if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth'
        });
      }

      // Tutup menu mobile setelah klik link
      const navLinks = document.querySelector('.nav-links');
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        // Juga ubah ikon toggle kembali ke bars
        const menuToggleIcon = document.querySelector('.menu-toggle i');
        if (menuToggleIcon) {
            menuToggleIcon.classList.remove('fa-times');
            menuToggleIcon.classList.add('fa-bars');
        }
      }
    });
  });

  // --- Animasi Scroll (Fade-In Sections) ---
  const fadeInSections = document.querySelectorAll(".fade-in");

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // Berhenti mengamati setelah muncul
      }
    });
  }, {
    threshold: 0.1, // Trigger saat 10% section terlihat
  });

  fadeInSections.forEach(section => {
    sectionObserver.observe(section);
  });

  // --- Active Nav Link (Saat Scrolling) ---
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  const updateActiveNavLink = () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 100) { // 100px offset
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(a => {
      a.classList.remove("active");
      if (a.getAttribute("href").includes(current)) {
        a.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", updateActiveNavLink);
  updateActiveNavLink(); // Panggil saat halaman dimuat

  // --- Mobile Navigation Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-links');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Ganti ikon antara bars (menu) dan times (x)
      menuToggle.querySelector('i').classList.toggle('fa-bars');
      menuToggle.querySelector('i').classList.toggle('fa-times');
    });
  }

});