/* ============================================================
   FILE: script.js
   DESKRIPSI: File JavaScript untuk interaktivitas portfolio

   JavaScript adalah bahasa pemrograman yang membuat website
   menjadi interaktif dan dinamis.
   File ini menangani semua interaksi di portfolio kita.
   ============================================================ */

// ============================================================
// BAGIAN 1: EFEK TYPING (Teks yang diketik otomatis)
// ============================================================

/* 
   Array (daftar) teks yang akan ditampilkan secara bergantian
   Setiap string adalah teks yang akan "diketik" satu per satu
*/
const texts = [
    "Web Developer",
    "Frontend Developer", 
    "UI/UX Enthusiast",
    "Pembelajar Seumur Hidup"
];

/* 
   Variabel untuk mengontrol animasi typing:
   - textIndex: indeks teks yang sedang ditampilkan (0 = teks pertama)
   - charIndex: indeks huruf yang sedang diketik
   - isDeleting: apakah sedang menghapus teks (true) atau mengetik (false)
   - typingSpeed: kecepatan mengetik dalam milidetik (ms)
*/
let textIndex = 0;      // Mulai dari teks pertama
let charIndex = 0;      // Mulai dari huruf pertama
let isDeleting = false; // Awalnya sedang mengetik, bukan menghapus
let typingSpeed = 100;  // 100ms per huruf

/* 
   Fungsi typeEffect(): Fungsi utama untuk efek typing
   Fungsi adalah blok kode yang bisa dipanggil berulang kali
   Fungsi ini memanggil dirinya sendiri (recursive) untuk membuat animasi
*/
function typeEffect() {
    // Ambil elemen typing dari HTML (span dengan id="typing")
    const typingElement = document.getElementById('typing');

    // Ambil teks yang sedang aktif dari array texts
    const currentText = texts[textIndex];

    /* 
       Logika mengetik atau menghapus:
       Jika isDeleting = false: tambah huruf (slice dari awal sampai charIndex)
       Jika isDeleting = true: kurangi huruf (slice dari awal sampai charIndex)
    */
    if (isDeleting) {
        // Menghapus: ambil substring dari 0 sampai charIndex - 1
        // Contoh: "Hello" -> "Hell" -> "Hel" -> ...
        typingElement.textContent = currentText.slice(0, charIndex - 1);
        charIndex--;            // Kurangi index huruf
        typingSpeed = 50;       // Lebih cepat saat menghapus
    } else {
        // Mengetik: ambil substring dari 0 sampai charIndex + 1
        // Contoh: "H" -> "He" -> "Hel" -> ...
        typingElement.textContent = currentText.slice(0, charIndex + 1);
        charIndex++;            // Tambah index huruf
        typingSpeed = 100;      // Kecepatan normal saat mengetik
    }

    /* 
       Logika pergantian teks:
       Jika sudah selesai mengetik semua huruf (charIndex == panjang teks)
       Tunda sebentar lalu mulai menghapus
    */
    if (!isDeleting && charIndex === currentText.length) {
        // Selesai mengetik, tunggu 2 detik lalu hapus
        typingSpeed = 2000;     // Tunda 2000ms (2 detik)
        isDeleting = true;      // Mulai menghapus
    } 
    /* 
       Jika sudah selesai menghapus semua huruf (charIndex == 0)
       Pindah ke teks berikutnya dan mulai mengetik lagi
    */
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;     // Mulai mengetik lagi
        textIndex++;            // Pindah ke teks berikutnya

        // Jika sudah sampai teks terakhir, kembali ke teks pertama
        if (textIndex >= texts.length) {
            textIndex = 0;
        }
        typingSpeed = 500;      // Tunda 500ms sebelum teks baru
    }

    /* 
       setTimeout: Menjalankan fungsi setelah waktu tertentu
       Ini membuat animasi berjalan terus-menerus
       Fungsi memanggil dirinya sendiri (recursive)
    */
    setTimeout(typeEffect, typingSpeed);
}


// ============================================================
// BAGIAN 2: NAVIGASI MOBILE (Hamburger Menu)
// ============================================================

/* 
   Fungsi initMobileNav(): Mengatur tombol hamburger menu
   Saat diklik, menu akan muncul/slide di mobile
*/
function initMobileNav() {
    // Ambil elemen tombol toggle dan menu dari HTML
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    /* 
       addEventListener: Menambahkan "pendengar" event
       'click' = jika elemen diklik
       function() {...} = kode yang dijalankan saat diklik
    */
    navToggle.addEventListener('click', function() {
        /* 
           classList.toggle: Menambahkan class jika belum ada,
           menghapus class jika sudah ada
           'active' = class CSS yang menampilkan menu
        */
        navMenu.classList.toggle('active');
    });

    /* 
       Menutup menu saat link diklik (di mobile)
       Ambil semua link navigasi
    */
    const navLinks = document.querySelectorAll('.nav-link');

    // Loop (perulangan) untuk setiap link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            // Hapus class 'active' dari menu (sembunyikan)
            navMenu.classList.remove('active');
        });
    });
}


// ============================================================
// BAGIAN 3: NAVIGASI AKTIF SAAT SCROLL
// ============================================================

/* 
   Fungsi initActiveNav(): Menandai menu yang sedang aktif
   Saat scroll ke section tertentu, menu terkait akan aktif
*/
function initActiveNav() {
    // Ambil semua section yang memiliki id
    const sections = document.querySelectorAll('section[id]');
    // Ambil semua link navigasi
    const navLinks = document.querySelectorAll('.nav-link');

    /* 
       window.addEventListener('scroll', ...): 
       Event scroll terjadi saat pengguna menggulir halaman
    */
    window.addEventListener('scroll', function() {
        // Dapatkan posisi scroll saat ini (berapa pixel dari atas)
        let scrollY = window.pageYOffset;

        /* 
           Loop untuk setiap section
           Kita cek section mana yang sedang terlihat di layar
        */
        sections.forEach(function(current) {
            // Ambil tinggi section dan posisi atasnya
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Kurangi 100px untuk offset navbar
            const sectionId = current.getAttribute('id'); // Ambil id section

            /* 
               Jika posisi scroll berada di dalam section ini:
               - scrollY > sectionTop: sudah melewati atas section
               - scrollY <= sectionTop + sectionHeight: belum melewati bawah section
            */
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                // Hapus class 'active' dari semua link
                navLinks.forEach(function(link) {
                    link.classList.remove('active');

                    // Tambahkan class 'active' ke link yang sesuai
                    // link.getAttribute('href') mengembalikan seperti "#home"
                    // Jika href link mengandung id section yang aktif
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}


// ============================================================
// BAGIAN 4: ANIMASI PROGRESS BAR (Bar Keahlian)
// ============================================================

/* 
   Fungsi initProgressBars(): Mengisi bar progress saat terlihat
   Bar akan terisi dari 0% ke persentase target saat section terlihat
*/
function initProgressBars() {
    // Ambil semua elemen progress-fill
    const progressFills = document.querySelectorAll('.progress-fill');

    /* 
       IntersectionObserver: API untuk memantau elemen yang terlihat di layar
       entries: daftar elemen yang sedang diamati
       observer: objek observer itu sendiri
    */
    const observer = new IntersectionObserver(function(entries, observer) {
        // Loop untuk setiap elemen yang diamati
        entries.forEach(function(entry) {
            /* 
               entry.isIntersecting: true jika elemen terlihat di layar
               Jika terlihat, isi bar progress
            */
            if (entry.isIntersecting) {
                // Ambil nilai target dari atribut data-width
                // data-width="90" -> 90%
                const width = entry.target.getAttribute('data-width');

                // Set lebar bar ke nilai target
                entry.target.style.width = width + '%';

                // Berhenti mengamati elemen ini (hanya animasi sekali)
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Opsi: elemen dianggap terlihat jika 50% masuk layar
        threshold: 0.5
    });

    // Amati setiap bar progress
    progressFills.forEach(function(bar) {
        observer.observe(bar);
    });
}


// ============================================================
// BAGIAN 5: TOMBOL KEMBALI KE ATAS
// ============================================================

/* 
   Fungsi initBackToTop(): Menampilkan tombol saat scroll ke bawah
   Tombol akan muncul setelah scroll melewati 500px
*/
function initBackToTop() {
    // Ambil elemen tombol
    const backToTopBtn = document.getElementById('backToTop');

    // Event listener untuk scroll
    window.addEventListener('scroll', function() {
        // Jika scroll lebih dari 500px dari atas
        if (window.pageYOffset > 500) {
            // Tambahkan class 'show' (tampilkan tombol)
            backToTopBtn.classList.add('show');
        } else {
            // Hapus class 'show' (sembunyikan tombol)
            backToTopBtn.classList.remove('show');
        }
    });

    // Event listener untuk klik tombol
    backToTopBtn.addEventListener('click', function() {
        /* 
           window.scrollTo: Menggulir ke posisi tertentu
           top: 0 = ke paling atas
           behavior: 'smooth' = scroll halus (bukan langsung)
        */
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ============================================================
// BAGIAN 6: ANIMASI SAAT SCROLL (Scroll Reveal)
// ============================================================

/* 
   Fungsi initScrollReveal(): Memunculkan elemen saat scroll
   Elemen akan muncul dengan animasi fade-in dari bawah
*/
function initScrollReveal() {
    // Pilih elemen yang akan dianimasikan
    // Selector: section > div, .skill-card, .project-card, .contact-item
    const revealElements = document.querySelectorAll(
        'section > div, .skill-card, .project-card, .contact-item, .about-content'
    );

    // Set awal: sembunyikan elemen
    revealElements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
    });

    // Buat observer untuk memantau elemen
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Tampilkan elemen (opacity 1, posisi normal)
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1  // 10% elemen terlihat sudah cukup
    });

    // Amati setiap elemen
    revealElements.forEach(function(el) {
        observer.observe(el);
    });
}


// ============================================================
// BAGIAN 7: FORM KONTAK (Validasi & Feedback)
// ============================================================

/* 
   Fungsi initContactForm(): Menangani pengiriman form
   Menampilkan alert saat form dikirim
*/
function initContactForm() {
    // Ambil elemen form
    const form = document.getElementById('contactForm');

    // Event listener untuk submit form
    form.addEventListener('submit', function(event) {
        /* 
           event.preventDefault(): Mencegah form submit ke server
           Karena ini hanya demo, kita tidak mengirim ke server
        */
        event.preventDefault();

        // Ambil nilai dari input
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validasi sederhana: cek apakah semua field terisi
        if (name && email && message) {
            // Tampilkan pesan sukses
            alert('Terima kasih ' + name + '! Pesan Anda telah terkirim.\n\n' +
                  'Email: ' + email + '\n' +
                  'Pesan: ' + message);

            // Reset form (kosongkan semua field)
            form.reset();
        } else {
            // Tampilkan pesan error jika ada field yang kosong
            alert('Mohon isi semua field!');
        }
    });
}


// ============================================================
// BAGIAN 8: EFEK NAVBAR SAAT SCROLL
// ============================================================

/* 
   Fungsi initNavbarScroll(): Mengubah tampilan navbar saat scroll
   Navbar akan mendapatkan bayangan lebih besar saat scroll
*/
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        // Jika scroll lebih dari 50px
        if (window.pageYOffset > 50) {
            // Tambahkan bayangan lebih besar
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            // Kembalikan bayangan normal
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}


// ============================================================
// BAGIAN 9: PARALLAX EFFECT (Efek Paralaks)
// ============================================================

/* 
   Fungsi initParallax(): Membuat elemen background bergerak
   saat scroll dengan kecepatan berbeda (efek kedalaman)
*/
function initParallax() {
    // Ambil elemen dekorasi lingkaran di hero
    const heroCircle = document.querySelector('.hero-circle');

    // Jika elemen ada
    if (heroCircle) {
        window.addEventListener('scroll', function() {
            // Hitung posisi scroll
            const scrolled = window.pageYOffset;

            /* 
               Gerakkan lingkaran ke atas dengan kecepatan 0.5x scroll
               Jadi jika scroll 100px, lingkaran naik 50px
               Ini menciptakan efek kedalaman (parallax)
            */
            heroCircle.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
        });
    }
}


// ============================================================
// BAGIAN 10: INISIALISASI (Menjalankan semua fungsi)
// ============================================================

/* 
   DOMContentLoaded: Event yang terjadi saat HTML selesai dimuat
   Kode di dalamnya akan berjalan setelah semua elemen HTML tersedia
   Ini penting karena kita mengakses elemen HTML dengan JavaScript
*/
document.addEventListener('DOMContentLoaded', function() {
    // Panggil semua fungsi inisialisasi
    // Urutan tidak terlalu penting, tapi biasakan yang tidak bergantung dulu

    typeEffect();           // Mulai efek typing (1)
    initMobileNav();        // Atur menu mobile (2)
    initActiveNav();        // Atur navigasi aktif (3)
    initProgressBars();     // Atur animasi progress bar (4)
    initBackToTop();        // Atur tombol kembali ke atas (5)
    initScrollReveal();     // Atur animasi scroll (6)
    initContactForm();      // Atur form kontak (7)
    initNavbarScroll();     // Atur efek navbar (8)
    initParallax();         // Atur efek parallax (9)

    // Log ke console untuk debugging
    console.log('Portfolio website berhasil dimuat!');
    console.log('Semua fitur interaktif telah diinisialisasi.');
});

/* 
   PENJELASAN SINGKAT KONSEP JAVASCRIPT YANG DIGUNAKAN:

   1. document.getElementById(): Mengambil elemen HTML berdasarkan id
   2. document.querySelector(): Mengambil elemen pertama yang cocok dengan selector
   3. document.querySelectorAll(): Mengambil SEMUA elemen yang cocok
   4. addEventListener(): Menambahkan event (click, scroll, submit, dll)
   5. classList.add/remove/toggle: Mengelola class CSS
   6. setTimeout(): Menjalankan kode setelah waktu tertentu
   7. IntersectionObserver: Memantau elemen yang terlihat di layar
   8. window.pageYOffset: Posisi scroll vertikal
   9. event.preventDefault(): Mencegah aksi default browser
   10. forEach(): Melakukan loop untuk setiap item dalam array
*/