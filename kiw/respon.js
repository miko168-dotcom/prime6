// ==========================================
// PRIM6 FITNESS - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        // Tutup menu setelah link diklik
        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }


    // ======================================
    // ======================================
// 2. KALKULATOR BMI + REKOMENDASI PROGRAM
// ======================================

const bmiButton = document.getElementById("calculateBmi");

if (bmiButton) {
    bmiButton.addEventListener("click", function () {

        const weightInput = document.getElementById("weight");
        const heightInput = document.getElementById("height");
        const result = document.getElementById("bmiResult");

        const weight = parseFloat(weightInput.value.replace(",", "."));
        const height = parseFloat(heightInput.value.replace(",", "."));

        if (!weightInput.value || !heightInput.value ||
            !Number.isFinite(weight) || !Number.isFinite(height) ||
            weight <= 0 || height <= 0) {

            result.innerHTML = "Masukkan berat dan tinggi badan dengan benar.";
            return;
        }

        const heightMeter = height / 100;
        const bmi = weight / (heightMeter * heightMeter);

        let category = "";
        let advice = "";
        let programs = [];

        if (bmi < 18.5) {

            category = "Berat Badan Kurang";
            advice = "Fokus pada peningkatan massa otot dan asupan nutrisi.";

            programs = [
                {
                    name: "Strength Training",
                    description: "Latihan kekuatan untuk membantu meningkatkan massa otot."
                },
                {
                    name: "Personal Training",
                    description: "Pendampingan latihan sesuai kondisi dan target tubuh."
                }
            ];

        } else if (bmi < 25) {

            category = "Normal";
            advice = "Pertahankan pola hidup sehat dan tingkatkan kebugaran.";

            programs = [
                {
                    name: "Strength Training",
                    description: "Meningkatkan kekuatan dan membentuk otot."
                },
                {
                    name: "Cardio Training",
                    description: "Menjaga stamina dan kesehatan jantung."
                }
            ];

        } else if (bmi < 30) {

            category = "Berat Badan Berlebih";
            advice = "Kombinasikan aktivitas kardio dan latihan kekuatan.";

            programs = [
                {
                    name: "Fat Burning",
                    description: "Program aktivitas kardio dan latihan kebugaran."
                },
                {
                    name: "Cardio Training",
                    description: "Membantu meningkatkan stamina dan aktivitas fisik."
                }
            ];

        } else {

            category = "Obesitas";
            advice = "Mulailah dengan aktivitas ringan dan pertimbangkan konsultasi tenaga kesehatan.";

            programs = [
                {
                    name: "Beginner Fitness",
                    description: "Latihan dasar dengan intensitas bertahap."
                },
                {
                    name: "Personal Training",
                    description: "Pendampingan untuk menyusun latihan yang sesuai."
                }
            ];
        }

        let programHTML = "";

        programs.forEach(function (program) {
            programHTML += `
                <div class="recommended-program">
                    <h3>${program.name}</h3>
                    <p>${program.description}</p>
                    <a href="daftar.html?program=${encodeURIComponent(program.name)}"
                       class="button button-primary">
                       PILIH PROGRAM
                    </a>
                </div>
            `;
        });

        result.innerHTML = `
            <div class="bmi-result-content">
                <h3>Hasil BMI: ${bmi.toFixed(1)}</h3>
                <p>Kategori: <strong>${category}</strong></p>
                <p>${advice}</p>

                <hr>

                <h3>Rekomendasi Program PRIM6 FITNESS</h3>
                ${programHTML}

                <small>
                    Catatan: BMI merupakan alat skrining sederhana,
                    bukan diagnosis kesehatan atau penentu program medis.
                </small>
            </div>
        `;

    });
}
    // Mengambil program dari URL
const selectedProgram = new URLSearchParams(window.location.search)
    .get("program");

const programInput = document.getElementById("program");

if (selectedProgram && programInput) {
    programInput.value = selectedProgram;
}


    // ======================================
    // 3. FORMULIR PENDAFTARAN
    // ======================================

    const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        // GANTI DENGAN NOMOR WHATSAPP KAMU
        const nomorWA = "6281538721465";

        if (!name || !email || !phone) {
            alert("Mohon lengkapi semua data!");
            return;
        }

        const pesan = `
Halo PRIM6 FITNESS!

Saya ingin mendaftar membership.

Nama: ${name}
Email: ${email}
Nomor Telepon: ${phone}

Mohon informasi lebih lanjut. Terima kasih.
        `;

        const url = "https://wa.me/" + nomorWA +
                    "?text=" + encodeURIComponent(pesan);

        window.open(url, "_blank");
    });
}

    // ======================================
    // 4. TAHUN OTOMATIS DI FOOTER
    // ======================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ======================================
    // 5. TOMBOL KEMBALI KE ATAS
    // ======================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // ======================================
    // 6. EFEK TAHUN DAN TOMBOL SELESAI
    // ======================================

    console.log("PRIM6 FITNESS JavaScript berhasil dijalankan!");

});