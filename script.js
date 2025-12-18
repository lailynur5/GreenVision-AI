// --- SISTEM LOGIN & LOGOUT ---
const loginForm = document.getElementById('login-form');
const loginSec = document.getElementById('login-section');
const mainSec = document.getElementById('main-section');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;

    if (u === "admin" && p === "123") {
        loginSec.classList.add('hidden');
        mainSec.classList.remove('hidden');
    } else {
        document.getElementById('error-msg').classList.remove('hidden');
    }
});

function logout() {
    location.reload(); // Paling efektif untuk kembali ke login dan reset data
}

// --- SISTEM UPLOAD & PREVIEW ---
const fileIn = document.getElementById('file-input');
const dropZone = document.getElementById('drop-zone');
const preview = document.getElementById('preview');
const placeholder = document.getElementById('placeholder');
const btnScan = document.getElementById('btn-scan');

dropZone.addEventListener('click', () => fileIn.click());

fileIn.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.src = e.target.result;
            preview.classList.remove('hidden');
            placeholder.classList.add('hidden');
            btnScan.classList.remove('hidden');
        }
        reader.readAsDataURL(file);
    }
});

// --- SISTEM AI SIMULASI ---
function processAI() {
    document.getElementById('ai-idle').classList.add('hidden');
    document.getElementById('ai-result').classList.add('hidden');
    document.getElementById('ai-loading').classList.remove('hidden');
    btnScan.disabled = true;

    setTimeout(() => {
        document.getElementById('ai-loading').classList.add('hidden');
        document.getElementById('ai-result').classList.remove('hidden');
        btnScan.disabled = false;

        const results = [
            { 
                label: "Organik", 
                icon: "🍏", 
                edu: "Limbah sisa makanan terdeteksi! Siswa SMA Dharma Wanita 1 Pare, mari masukkan ini ke komposter sekolah untuk menyuburkan kebun hidroponik kita." 
            },
            { 
                label: "Anorganik", 
                icon: "🥤", 
                edu: "Material plastik/logam terdeteksi. Material ini mencemari tanah Pare selama ratusan tahun. Harap serahkan ke Bank Sampah sekolah untuk didaur ulang." 
            },
            { 
                label: "Kertas", 
                icon: "📰", 
                edu: "Limbah kertas terdeteksi. Menghemat kertas berarti menyelamatkan hutan dunia. Mari gunakan kembali sisi kosongnya sebelum dibuang." 
            }
        ];

        const pick = results[Math.floor(Math.random() * results.length)];
        document.getElementById('res-label').innerText = pick.label;
        document.getElementById('res-icon').innerText = pick.icon;
        document.getElementById('res-edu').innerText = pick.edu;
    }, 2500);
}
